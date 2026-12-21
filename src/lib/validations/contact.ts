import { z } from "zod";
import { clean, emailField, nameField, optionalPhoneField, requiredText } from "./shared";

export const contactSchema = z.object({
  name: nameField,
  email: emailField,
  phone: optionalPhoneField,
  subject: requiredText(150),
  message: z
    .string({ error: "required" })
    .transform(clean)
    .pipe(
      z
        .string()
        .min(1, { error: "required" })
        .min(10, { error: "messageTooShort" })
        .max(4000, { error: "tooLong" }),
    ),
});

export type ContactInput = z.input<typeof contactSchema>;
export type ContactData = z.output<typeof contactSchema>;
