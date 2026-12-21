import "server-only";
import { siteUrl } from "@/content/site";

const FORMSUBMIT_BASE = "https://formsubmit.co/ajax/";
const TIMEOUT_MS = 10_000;

export type DeliveryResult = "sent" | "not_configured" | "failed";

interface DeliveryPayload {
  subject: string;
  replyTo?: string;
  /** Optional automatic reply sent to the visitor's `email` field. */
  autoResponse?: string;
  /** Ordered, human-readable fields shown in the notification email. */
  fields: Record<string, string>;
}

/**
 * Deliver a form submission to the business via FormSubmit (server-side only,
 * so the destination alias is never exposed to the browser).
 *
 * FormSubmit requires a one-time activation: the first submission sends a
 * confirmation link to the destination inbox.
 */
export async function deliverViaFormSubmit(payload: DeliveryPayload): Promise<DeliveryResult> {
  const endpoint = process.env.FORMSUBMIT_ENDPOINT?.trim();
  if (!endpoint) {
    console.error("[formsubmit] FORMSUBMIT_ENDPOINT is not configured");
    return "not_configured";
  }

  const body: Record<string, string> = {
    ...payload.fields,
    _subject: payload.subject,
    _template: "table",
    _captcha: "false",
  };
  if (payload.replyTo) body._replyto = payload.replyTo;
  if (payload.autoResponse) body._autoresponse = payload.autoResponse;

  try {
    const response = await fetch(`${FORMSUBMIT_BASE}${encodeURIComponent(endpoint)}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Origin: siteUrl,
        Referer: `${siteUrl}/`,
      },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(TIMEOUT_MS),
      cache: "no-store",
    });
    const result = (await response.json().catch(() => null)) as
      | { success?: string | boolean; message?: string }
      | null;
    const ok = response.ok && (result?.success === true || result?.success === "true");
    if (!ok) {
      console.error("[formsubmit] Delivery failed", response.status, result?.message);
      return "failed";
    }
    return "sent";
  } catch (error) {
    console.error("[formsubmit] Delivery error", error);
    return "failed";
  }
}
