"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Info, Loader2 } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useId, useState, useSyncExternalStore, useTransition } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/Button";
import { isOfferingId, offerings } from "@/content/catering";
import { submitCateringRequest } from "@/lib/actions/catering";
import type { FormErrorCode } from "@/lib/actions/form-result";
import { cateringSchema, type CateringData, type CateringInput } from "@/lib/validations/catering";
import { todayInToronto } from "@/lib/validations/shared";
import { describedBy, Field, FormAlert, Honeypot, Select, TextArea, TextInput, useValidationMessage } from "./fields";
import { FormSuccess } from "./FormSuccess";
import { ontarioCities } from "./ontario-cities";

const noopSubscribe = () => () => {};

const defaults: CateringInput = {
  fullName: "",
  email: "",
  phone: "",
  offering: "" as CateringInput["offering"],
  date: "",
  time: "",
  guests: "",
  eventType: "",
  location: "",
  dishes: "",
  message: "",
  consent: false,
};

export function CateringInquiryForm() {
  const t = useTranslations();
  const locale = useLocale();
  const uid = useId();
  const vm = useValidationMessage();
  const [pending, startTransition] = useTransition();
  const [formError, setFormError] = useState<FormErrorCode | null>(null);
  const [submittedName, setSubmittedName] = useState<string | null>(null);
  const [honeypot, setHoneypot] = useState("");
  // When the visitor first interacted with the form (anti-spam timing check).
  const [startedAt, setStartedAt] = useState<number | undefined>(undefined);
  const markStarted = () => setStartedAt((value) => value ?? Date.now());
  // Today's date is only known on the client; the server renders no minimum.
  const minDate = useSyncExternalStore(noopSubscribe, todayInToronto, () => undefined);

  const {
    register,
    handleSubmit,
    setValue,
    setError,
    reset,
    formState: { errors },
  } = useForm<CateringInput, unknown, CateringData>({
    resolver: zodResolver(cateringSchema),
    defaultValues: defaults,
    mode: "onTouched",
  });

  // Prefill the catering type from ?type=… (links on offering cards).
  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("type");
    if (isOfferingId(requested)) setValue("offering", requested);
  }, [setValue]);

  const id = (name: string) => `${uid}-${name}`;

  function onSubmit(values: CateringData) {
    setFormError(null);
    startTransition(async () => {
      const result = await submitCateringRequest({ ...values, guests: String(values.guests), website: honeypot, startedAt }, locale);
      if (result.ok) {
        setSubmittedName(values.fullName);
        reset(defaults);
        document.getElementById("catering-request")?.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
      if (result.fieldErrors) {
        for (const [field, key] of Object.entries(result.fieldErrors)) {
          setError(field as keyof CateringInput, { message: key });
        }
      }
      setFormError(result.error);
      requestAnimationFrame(() =>
        document.getElementById(`${uid}-alert`)?.scrollIntoView({ behavior: "smooth", block: "center" }),
      );
    });
  }

  if (submittedName) {
    return (
      <FormSuccess
        title={t("catering.success.title")}
        body={t("catering.success.body", { name: submittedName.split(" ")[0] })}
        againLabel={t("catering.success.again")}
        onAgain={() => {
          setSubmittedName(null);
          setStartedAt(undefined);
        }}
      />
    );
  }

  const field = (name: keyof CateringInput, hint?: string) => {
    const error = vm(errors[name]?.message);
    return {
      id: id(name),
      error,
      hint,
      inputProps: {
        id: id(name),
        "aria-invalid": error ? true : undefined,
        "aria-describedby": describedBy(id(name), error, hint),
      },
    };
  };

  const f = {
    fullName: field("fullName"),
    email: field("email"),
    phone: field("phone", t("catering.form.phoneHint")),
    offering: field("offering"),
    date: field("date"),
    time: field("time"),
    guests: field("guests"),
    eventType: field("eventType"),
    location: field("location", t("catering.form.locationHint")),
    dishes: field("dishes"),
    message: field("message"),
    consent: field("consent"),
  };

  const legend = "mb-6 font-display text-2xl font-semibold";

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      onFocusCapture={markStarted}
      noValidate
      className="relative flex flex-col gap-10"
      aria-describedby={`${uid}-notice`}
    >
      <div id={`${uid}-notice`} className="flex gap-4 rounded-2xl bg-saffron-soft p-5 sm:p-6">
        <Info aria-hidden className="mt-0.5 size-5 shrink-0 text-primary-ink" strokeWidth={2} />
        <div className="flex flex-col gap-1.5">
          <p className="font-bold">{t("catering.notice.title")}</p>
          <p className="text-sm leading-relaxed text-foreground/80">{t("catering.notice.body")}</p>
        </div>
      </div>

      {formError && (
        <div id={`${uid}-alert`}>
          <FormAlert>{t(`forms.errors.${formError}`)}</FormAlert>
        </div>
      )}

      <fieldset className="flex flex-col gap-6">
        <legend className={legend}>{t("catering.form.legendContact")}</legend>
        <Field id={f.fullName.id} label={t("catering.form.fullName")} required error={f.fullName.error}>
          <TextInput {...f.fullName.inputProps} autoComplete="name" {...register("fullName")} />
        </Field>
        <div className="grid gap-6 sm:grid-cols-2">
          <Field id={f.email.id} label={t("catering.form.email")} required error={f.email.error}>
            <TextInput {...f.email.inputProps} type="email" autoComplete="email" inputMode="email" {...register("email")} />
          </Field>
          <Field id={f.phone.id} label={t("catering.form.phone")} required error={f.phone.error} hint={f.phone.hint}>
            <TextInput {...f.phone.inputProps} type="tel" autoComplete="tel" inputMode="tel" {...register("phone")} />
          </Field>
        </div>
      </fieldset>

      <fieldset className="flex flex-col gap-6">
        <legend className={legend}>{t("catering.form.legendEvent")}</legend>
        <div className="grid gap-6 sm:grid-cols-2">
          <Field id={f.offering.id} label={t("catering.form.offering")} required error={f.offering.error}>
            <Select {...f.offering.inputProps} {...register("offering")}>
              <option value="" disabled>
                {t("catering.form.offeringPlaceholder")}
              </option>
              {offerings.map((o) => (
                <option key={o.id} value={o.id}>
                  {t(`catering.offerings.${o.messageKey}.title`)}
                </option>
              ))}
            </Select>
          </Field>
          <Field id={f.guests.id} label={t("catering.form.guests")} required error={f.guests.error}>
            <TextInput {...f.guests.inputProps} type="number" inputMode="numeric" min={1} max={2000} {...register("guests")} />
          </Field>
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          <Field id={f.date.id} label={t("catering.form.date")} required error={f.date.error}>
            <TextInput {...f.date.inputProps} type="date" min={minDate} {...register("date")} />
          </Field>
          <Field id={f.time.id} label={t("catering.form.time")} required error={f.time.error}>
            <TextInput {...f.time.inputProps} type="time" step={900} {...register("time")} />
          </Field>
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          <Field id={f.eventType.id} label={t("catering.form.eventType")} required error={f.eventType.error}>
            <TextInput {...f.eventType.inputProps} placeholder={t("catering.form.eventTypePlaceholder")} {...register("eventType")} />
          </Field>
          <Field id={f.location.id} label={t("catering.form.location")} required error={f.location.error} hint={f.location.hint}>
            <TextInput {...f.location.inputProps} list={`${uid}-cities`} autoComplete="address-level2" {...register("location")} />
            <datalist id={`${uid}-cities`}>
              {ontarioCities.map((city) => (
                <option key={city} value={`${city}, ON`} />
              ))}
            </datalist>
          </Field>
        </div>
        <Field id={f.dishes.id} label={t("catering.form.dishes")} error={f.dishes.error}>
          <TextInput {...f.dishes.inputProps} placeholder={t("catering.form.dishesPlaceholder")} maxLength={500} {...register("dishes")} />
        </Field>
        <Field id={f.message.id} label={t("catering.form.message")} error={f.message.error}>
          <TextArea {...f.message.inputProps} placeholder={t("catering.form.messagePlaceholder")} maxLength={3000} {...register("message")} />
        </Field>
      </fieldset>

      <div className="flex flex-col gap-2">
        <label htmlFor={f.consent.id} className="flex cursor-pointer items-start gap-4 text-sm leading-relaxed">
          <input
            {...f.consent.inputProps}
            type="checkbox"
            className="mt-0.5 size-5 shrink-0 cursor-pointer accent-[#1f4d3a] dark:accent-[#e8a33d]"
            {...register("consent")}
          />
          <span>{t("catering.form.consent")}</span>
        </label>
        {f.consent.error && (
          <p id={`${f.consent.id}-error`} role="alert" className="pl-9 text-sm font-semibold text-pepper">
            {f.consent.error}
          </p>
        )}
      </div>

      <Honeypot value={honeypot} onChange={setHoneypot} />

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Button type="submit" size="lg" disabled={pending} aria-busy={pending} className="w-full sm:w-auto">
          {pending && <Loader2 aria-hidden className="size-4 animate-spin" />}
          {pending ? t("catering.form.submitting") : t("catering.form.submit")}
        </Button>
        <p className="text-sm text-foreground-muted sm:max-w-xs sm:text-right">{t("common.confirmNote")}</p>
      </div>
    </form>
  );
}
