import { z } from "zod";
import { offeringIds } from "@/content/catering";
import { clean, emailField, nameField, phoneField, requiredText, todayInToronto } from "./shared";

const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
const TIME_PATTERN = /^([01]\d|2[0-3]):[0-5]\d$/;

function isRealDate(value: string): boolean {
  if (!DATE_PATTERN.test(value)) return false;
  const [y, m, d] = value.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  return date.getUTCFullYear() === y && date.getUTCMonth() === m - 1 && date.getUTCDate() === d;
}

export const cateringSchema = z.object({
  fullName: nameField,
  email: emailField,
  phone: phoneField,
  offering: z.enum(offeringIds, { error: "offering" }),
  date: z
    .string({ error: "required" })
    .min(1, { error: "required" })
    .refine(isRealDate, { error: "date" })
    // YYYY-MM-DD strings compare correctly as text.
    .refine((v) => !isRealDate(v) || v >= todayInToronto(), { error: "datePast" }),
  time: z.string({ error: "required" }).min(1, { error: "required" }).regex(TIME_PATTERN, { error: "time" }),
  guests: z
    .string({ error: "required" })
    .trim()
    .min(1, { error: "required" })
    .regex(/^\d{1,4}$/, { error: "guests" })
    .transform(Number)
    .pipe(z.number().int().min(1, { error: "guests" }).max(2000, { error: "guests" })),
  eventType: requiredText(120),
  location: requiredText(200),
  dishes: z.string().transform(clean).pipe(z.string().max(500, { error: "tooLong" })),
  message: z.string().transform(clean).pipe(z.string().max(3000, { error: "tooLong" })),
  consent: z.boolean().refine((v) => v === true, { error: "consent" }),
});

export type CateringInput = z.input<typeof cateringSchema>;
export type CateringData = z.output<typeof cateringSchema>;
