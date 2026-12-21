"use client";

import { ChevronDown } from "lucide-react";
import { useTranslations } from "next-intl";
import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from "react";
import type { ValidationKey } from "@/lib/validations/shared";
import { cn } from "@/lib/utils/cn";

const validationKeys: ValidationKey[] = [
  "required", "nameTooShort", "tooLong", "email", "phone", "offering", "guests",
  "date", "datePast", "time", "messageTooShort", "consent",
];

/** Translate a validation key; unknown messages fall back to "required". */
export function useValidationMessage() {
  const t = useTranslations("validation");
  return (message?: string) => {
    if (!message) return undefined;
    return t((validationKeys as string[]).includes(message) ? (message as ValidationKey) : "required");
  };
}

export const inputClass =
  "peer w-full rounded-2xl border border-line-strong bg-surface px-4 py-3 text-base text-foreground outline-none transition-colors duration-300 placeholder:text-foreground-muted/60 hover:border-foreground/40 focus:border-primary focus:ring-2 focus:ring-primary/20 focus-visible:outline-none aria-[invalid=true]:border-pepper";

interface FieldProps {
  id: string;
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  className?: string;
  children: ReactNode;
}

export function Field({ id, label, required, hint, error, className, children }: FieldProps) {
  const t = useTranslations("common");
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label htmlFor={id} className="flex items-baseline gap-2 text-sm font-bold text-foreground">
        {label}
        {required ? (
          <span aria-hidden className="text-pepper">*</span>
        ) : (
          <span className="text-xs font-medium text-foreground-muted">
            ({t("optional")})
          </span>
        )}
        {required && <span className="sr-only">({t("required")})</span>}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="text-xs text-foreground-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} role="alert" className="text-sm font-semibold text-pepper">
          {error}
        </p>
      )}
    </div>
  );
}

export function describedBy(id: string, error?: string, hint?: string) {
  return error ? `${id}-error` : hint ? `${id}-hint` : undefined;
}

export const TextInput = forwardRef<HTMLInputElement, ComponentPropsWithoutRef<"input">>(function TextInput(
  { className, ...props },
  ref,
) {
  return <input ref={ref} className={cn(inputClass, className)} {...props} />;
});

export const TextArea = forwardRef<HTMLTextAreaElement, ComponentPropsWithoutRef<"textarea">>(function TextArea(
  { className, ...props },
  ref,
) {
  return <textarea ref={ref} rows={5} className={cn(inputClass, "resize-y", className)} {...props} />;
});

export const Select = forwardRef<HTMLSelectElement, ComponentPropsWithoutRef<"select">>(function Select(
  { className, children, ...props },
  ref,
) {
  return (
    <div className="relative">
      <select ref={ref} className={cn(inputClass, "appearance-none pr-10", className)} {...props}>
        {children}
      </select>
      <ChevronDown aria-hidden className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-foreground-muted" strokeWidth={1.5} />
    </div>
  );
});

/** Visually hidden honeypot field. Humans never see or fill it. */
export function Honeypot({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div aria-hidden className="absolute -left-[10000px] h-px w-px overflow-hidden">
      <label htmlFor="website">Website</label>
      <input
        id="website"
        name="website"
        type="text"
        tabIndex={-1}
        autoComplete="off"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}

export function FormAlert({ children }: { children: ReactNode }) {
  return (
    <div role="alert" className="rounded-2xl border border-pepper/40 bg-pepper/10 px-5 py-4 text-sm font-medium text-foreground">
      {children}
    </div>
  );
}
