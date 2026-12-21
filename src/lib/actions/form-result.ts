import type { ValidationKey } from "@/lib/validations/shared";

export type FormErrorCode = "invalid" | "rateLimited" | "unavailable" | "generic";

export type FormResult =
  | { ok: true }
  | {
      ok: false;
      error: FormErrorCode;
      fieldErrors?: Record<string, ValidationKey>;
    };
