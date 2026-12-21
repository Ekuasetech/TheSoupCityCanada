"use server";

import { hasLocale } from "next-intl";
import { routing } from "@/i18n/routing";
import { deliverViaFormSubmit } from "@/lib/services/formsubmit";
import { contactSchema } from "@/lib/validations/contact";
import { isRateLimited, looksLikeSpam, toFieldErrors } from "./guard";
import type { FormResult } from "./form-result";

export async function submitContactMessage(input: unknown, locale: string): Promise<FormResult> {
  const lang = hasLocale(routing.locales, locale) ? locale : routing.defaultLocale;

  if (looksLikeSpam(input)) return { ok: true };

  const parsed = contactSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: "invalid", fieldErrors: toFieldErrors(parsed.error) };
  }

  if (await isRateLimited("contact")) return { ok: false, error: "rateLimited" };

  const data = parsed.data;
  const result = await deliverViaFormSubmit({
    subject: `Website message — ${data.subject}`,
    replyTo: data.email,
    fields: {
      Name: data.name,
      email: data.email,
      Phone: data.phone || "—",
      Subject: data.subject,
      Message: data.message,
      "Site language": lang.toUpperCase(),
    },
  });

  if (result === "sent") return { ok: true };
  return { ok: false, error: result === "not_configured" ? "unavailable" : "generic" };
}
