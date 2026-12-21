import "server-only";
import { headers } from "next/headers";
import type { z } from "zod";
import { checkRateLimit } from "@/lib/utils/rate-limit";
import { antiSpamSchema, type ValidationKey } from "@/lib/validations/shared";

const MIN_FILL_MS = 2_500;

export async function clientIp(): Promise<string> {
  const h = await headers();
  return (
    h.get("x-real-ip") ??
    h.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "unknown"
  );
}

/** True when the submission looks automated (honeypot filled or submitted too fast). */
export function looksLikeSpam(input: unknown): boolean {
  const parsed = antiSpamSchema.safeParse(input);
  if (!parsed.success) return true;
  const { website, startedAt } = parsed.data;
  if (website && website.trim() !== "") return true;
  if (startedAt && Date.now() - startedAt < MIN_FILL_MS) return true;
  return false;
}

export async function isRateLimited(scope: string): Promise<boolean> {
  const ip = await clientIp();
  return !(await checkRateLimit(`${scope}:${ip}`));
}

export function toFieldErrors(error: z.ZodError): Record<string, ValidationKey> {
  const out: Record<string, ValidationKey> = {};
  for (const issue of error.issues) {
    const key = issue.path[0];
    if (typeof key === "string" && !out[key]) out[key] = issue.message as ValidationKey;
  }
  return out;
}
