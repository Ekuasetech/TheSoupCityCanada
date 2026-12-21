"use client";

import { ChevronDown, Search, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useId } from "react";
import { sortOptions, type CatalogueQuery, type SortOption } from "./catalogue-query";

interface ProductFiltersProps {
  query: CatalogueQuery;
  search: string;
  categories: { value: string; label: string }[];
  onSearchChange: (value: string) => void;
  onChange: (patch: Partial<CatalogueQuery>) => void;
  disabled?: boolean;
}

const fieldClass =
  "h-12 w-full appearance-none rounded-full border border-line-strong bg-surface px-5 text-[0.95rem] text-foreground shadow-soft outline-none transition-colors placeholder:text-foreground-muted/70 focus:border-primary disabled:opacity-60";

const labelClass = "mb-2 block text-xs font-bold tracking-[0.14em] text-foreground-muted uppercase";

export function ProductFilters({ query, search, categories, onSearchChange, onChange, disabled }: ProductFiltersProps) {
  const t = useTranslations("menu");
  const id = useId();

  return (
    <div role="search" className="grid gap-6 md:grid-cols-12 md:items-end">
      <div className="md:col-span-6">
        <label htmlFor={`${id}-q`} className={labelClass}>
          {t("searchLabel")}
        </label>
        <div className="relative">
          <Search aria-hidden className="pointer-events-none absolute top-1/2 left-5 size-4 -translate-y-1/2 text-foreground-muted" strokeWidth={1.5} />
          <input
            id={`${id}-q`}
            type="search"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={t("searchPlaceholder")}
            maxLength={100}
            autoComplete="off"
            disabled={disabled}
            className={`${fieldClass} pr-12 pl-11 [&::-webkit-search-cancel-button]:hidden`}
          />
          {search && (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              aria-label={t("clearFilters")}
              className="absolute top-1/2 right-1 inline-flex size-10 -translate-y-1/2 items-center justify-center text-foreground-muted hover:text-foreground"
            >
              <X aria-hidden className="size-4" strokeWidth={1.5} />
            </button>
          )}
        </div>
      </div>

      {categories.length > 0 && (
        <div className="md:col-span-3">
          <label htmlFor={`${id}-cat`} className={labelClass}>
            {t("categoryLabel")}
          </label>
          <div className="relative">
            <select
              id={`${id}-cat`}
              value={query.category}
              onChange={(e) => onChange({ category: e.target.value })}
              disabled={disabled}
              className={`${fieldClass} pr-10`}
            >
              <option value="">{t("allCategories")}</option>
              {categories.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>
            <ChevronDown aria-hidden className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-foreground-muted" strokeWidth={1.5} />
          </div>
        </div>
      )}

      <div className={categories.length > 0 ? "md:col-span-3" : "md:col-span-3 md:col-start-10"}>
        <label htmlFor={`${id}-sort`} className={labelClass}>
          {t("sortLabel")}
        </label>
        <div className="relative">
          <select
            id={`${id}-sort`}
            value={query.sort}
            onChange={(e) => onChange({ sort: e.target.value as SortOption })}
            disabled={disabled}
            className={`${fieldClass} pr-10`}
          >
            {sortOptions.map((option) => (
              <option key={option} value={option}>
                {t(`sort.${option}`)}
              </option>
            ))}
          </select>
          <ChevronDown aria-hidden className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-foreground-muted" strokeWidth={1.5} />
        </div>
      </div>
    </div>
  );
}
