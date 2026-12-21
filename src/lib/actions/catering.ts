"use server";

import { getTranslations } from "next-intl/server";
import { hasLocale } from "next-intl";
import { offerings } from "@/content/catering";
import { routing } from "@/i18n/routing";
import { deliverViaFormSubmit } from "@/lib/services/formsubmit";
import { cateringSchema } from "@/lib/validations/catering";
import { isRateLimited, looksLikeSpam, toFieldErrors } from "./guard";
import type { FormResult } from "./form-result";

/**
 * Submit a catering REQUEST. Nothing is booked automatically — the kitchen
 * reviews each request and contacts the customer to confirm.
 */
export async function submitCateringRequest(input: unknown, locale: string): Promise<FormResult> {
  const lang = hasLocale(routing.locales, locale) ? locale : routing.defaultLocale;

  // Silently accept obvious bots so they get no signal to adapt.
  if (looksLikeSpam(input)) return { ok: true };

  const parsed = cateringSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: "invalid", fieldErrors: toFieldErrors(parsed.error) };
  }

  if (await isRateLimited("catering")) return { ok: false, error: "rateLimited" };

  const data = parsed.data;
  const [tCatering, tEmail] = await Promise.all([
    getTranslations({ locale: "en", namespace: "catering.offerings" }),
    getTranslations({ locale: lang, namespace: "email" }),
  ]);
  const offering = offerings.find((o) => o.id === data.offering)!;
  const offeringName = tCatering(`${offering.messageKey}.title`);

  const result = await deliverViaFormSubmit({
    subject: `New catering request — ${offeringName} — ${data.date} — ${data.guests} guests`,
    replyTo: data.email,
    autoResponse: tEmail("cateringAutoResponse"),
    fields: {
      Status: "REQUEST — not confirmed. Review and reply to the customer.",
      "Full name": data.fullName,
      email: data.email,
      Phone: data.phone,
      "Catering type": offeringName,
      "Event date": data.date,
      "Serving time": data.time,
      Guests: String(data.guests),
      "Event type": data.eventType,
      "Event location": data.location,
      "Dishes of interest": data.dishes || "—",
      "Additional information": data.message || "—",
      "Site language": lang.toUpperCase(),
    },
  });

  if (result === "sent") return { ok: true };
  return { ok: false, error: result === "not_configured" ? "unavailable" : "generic" };
}
