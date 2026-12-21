"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useId, useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/Button";
import { submitContactMessage } from "@/lib/actions/contact";
import type { FormErrorCode } from "@/lib/actions/form-result";
import { contactSchema, type ContactData, type ContactInput } from "@/lib/validations/contact";
import { describedBy, Field, FormAlert, Honeypot, TextArea, TextInput, useValidationMessage } from "./fields";
import { FormSuccess } from "./FormSuccess";

const defaults: ContactInput = { name: "", email: "", phone: "", subject: "", message: "" };

export function ContactForm() {
  const t = useTranslations();
  const locale = useLocale();
  const uid = useId();
  const vm = useValidationMessage();
  const [pending, startTransition] = useTransition();
  const [formError, setFormError] = useState<FormErrorCode | null>(null);
  const [sent, setSent] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  // When the visitor first interacted with the form (anti-spam timing check).
  const [startedAt, setStartedAt] = useState<number | undefined>(undefined);
  const markStarted = () => setStartedAt((value) => value ?? Date.now());

  const {
    register,
    handleSubmit,
    setError,
    reset,
    formState: { errors },
  } = useForm<ContactInput, unknown, ContactData>({
    resolver: zodResolver(contactSchema),
    defaultValues: defaults,
    mode: "onTouched",
  });

  function onSubmit(values: ContactData) {
    setFormError(null);
    startTransition(async () => {
      const result = await submitContactMessage(
        { ...values, website: honeypot, startedAt },
        locale,
      );
      if (result.ok) {
        setSent(true);
        reset(defaults);
        return;
      }
      if (result.fieldErrors) {
        for (const [field, key] of Object.entries(result.fieldErrors)) {
          setError(field as keyof ContactInput, { message: key });
        }
      }
      setFormError(result.error);
    });
  }

  if (sent) {
    return (
      <FormSuccess
        title={t("contact.success.title")}
        body={t("contact.success.body")}
        againLabel={t("contact.success.again")}
        onAgain={() => {
          setSent(false);
          setStartedAt(undefined);
        }}
      />
    );
  }

  const field = (name: keyof ContactInput) => {
    const error = vm(errors[name]?.message);
    const fid = `${uid}-${name}`;
    return {
      id: fid,
      error,
      props: { id: fid, "aria-invalid": error ? true : undefined, "aria-describedby": describedBy(fid, error) },
    };
  };
  const f = {
    name: field("name"),
    email: field("email"),
    phone: field("phone"),
    subject: field("subject"),
    message: field("message"),
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} onFocusCapture={markStarted} noValidate className="relative flex flex-col gap-8">
      {formError && <FormAlert>{t(`forms.errors.${formError}`)}</FormAlert>}
      <div className="grid gap-8 sm:grid-cols-2">
        <Field id={f.name.id} label={t("contact.form.name")} required error={f.name.error}>
          <TextInput {...f.name.props} autoComplete="name" {...register("name")} />
        </Field>
        <Field id={f.email.id} label={t("contact.form.email")} required error={f.email.error}>
          <TextInput {...f.email.props} type="email" autoComplete="email" inputMode="email" {...register("email")} />
        </Field>
      </div>
      <div className="grid gap-8 sm:grid-cols-2">
        <Field id={f.phone.id} label={t("contact.form.phone")} error={f.phone.error}>
          <TextInput {...f.phone.props} type="tel" autoComplete="tel" inputMode="tel" {...register("phone")} />
        </Field>
        <Field id={f.subject.id} label={t("contact.form.subject")} required error={f.subject.error}>
          <TextInput {...f.subject.props} {...register("subject")} />
        </Field>
      </div>
      <Field id={f.message.id} label={t("contact.form.message")} required error={f.message.error}>
        <TextArea {...f.message.props} rows={6} maxLength={4000} {...register("message")} />
      </Field>
      <Honeypot value={honeypot} onChange={setHoneypot} />
      <div>
        <Button type="submit" size="lg" disabled={pending} aria-busy={pending} className="w-full sm:w-auto">
          {pending && <Loader2 aria-hidden className="size-4 animate-spin" />}
          {pending ? t("contact.form.submitting") : t("contact.form.submit")}
        </Button>
      </div>
    </form>
  );
}
