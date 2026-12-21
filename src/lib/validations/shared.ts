import { z } from "zod";

/**
 * Validation error messages are translation keys under `validation.*` in
 * /messages, so client and server can share one schema in both languages.
 */
export type ValidationKey =
  | "required"
  | "nameTooShort"
  | "tooLong"
  | "email"
  | "phone"
  | "offering"
  | "guests"
  | "date"
  | "datePast"
  | "time"
  | "messageTooShort"
  | "consent";

/** Strip ASCII control characters (except newline/tab) from user input. */
export const clean = (value: string) =>
  value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim();

export const requiredText = (max: number) =>
  z
    .string({ error: "required" })
    .transform(clean)
    .pipe(z.string().min(1, { error: "required" }).max(max, { error: "tooLong" }));

export const nameField = z
  .string({ error: "required" })
  .transform(clean)
  .pipe(
    z
      .string()
      .min(1, { error: "required" })
      .min(2, { error: "nameTooShort" })
      .max(120, { error: "tooLong" }),
  );

export const emailField = z
  .string({ error: "required" })
  .trim()
  .min(1, { error: "required" })
  .max(254, { error: "tooLong" })
  .pipe(z.email({ error: "email" }));

const PHONE_PATTERN = /^\+?[0-9\s().-]{7,25}$/;
const hasEnoughDigits = (v: string) => {
  const digits = v.replace(/\D/g, "").length;
  return digits >= 10 && digits <= 15;
};

export const phoneField = z
  .string({ error: "required" })
  .trim()
  .min(1, { error: "required" })
  .refine((v) => PHONE_PATTERN.test(v) && hasEnoughDigits(v), { error: "phone" });

export const optionalPhoneField = z
  .string()
  .trim()
  .refine((v) => v === "" || (PHONE_PATTERN.test(v) && hasEnoughDigits(v)), {
    error: "phone",
  });

/** Today's date (YYYY-MM-DD) in Ontario's time zone. */
export function todayInToronto(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Toronto",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

/** Anti-spam fields sent alongside every form (never shown to humans). */
export const antiSpamSchema = z.object({
  /** Honeypot — must stay empty. */
  website: z.string().max(500).optional(),
  /** Epoch ms when the form was rendered. */
  startedAt: z.number().int().positive().optional(),
});
