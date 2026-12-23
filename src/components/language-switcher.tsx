"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import {
  localeNames,
  locales,
  localizePath,
  splitLocale,
  type Locale,
} from "@/lib/i18n/config";

function Switcher({
  locale,
  label,
  path,
  suffix,
}: {
  locale: Locale;
  label: string;
  path: string;
  suffix: string;
}) {
  return (
    <nav
      aria-label={label}
      className="flex rounded-xl border border-sand/20 p-0.5"
    >
      {locales.map((option) => {
        const isActive = option === locale;
        return (
          <Link
            key={option}
            href={`${localizePath(option, path)}${suffix}`}
            hrefLang={option}
            aria-label={localeNames[option]}
            aria-current={isActive ? "true" : undefined}
            className={`rounded-lg px-2.5 py-1 text-xs font-semibold uppercase transition-colors ${
              isActive ? "bg-sand text-deep-sea" : "hover:text-sky-blue"
            }`}
          >
            {option}
          </Link>
        );
      })}
    </nav>
  );
}

/**
 * Switches between locales while preserving the current page and query string.
 * The visible pathname (e.g. `/en/products/x`) is stripped of its locale prefix
 * and re-prefixed for the target locale, dropping the prefix for the default.
 *
 * `useSearchParams` opts the tree into client rendering, so callers wrap this in
 * a Suspense boundary with `LanguageSwitcherFallback` (which preserves the page
 * but not the query string) shown during static prerender.
 */
export function LanguageSwitcher({
  locale,
  label,
}: {
  locale: Locale;
  label: string;
}) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const { path } = splitLocale(pathname);
  const query = searchParams.toString();

  return (
    <Switcher
      locale={locale}
      label={label}
      path={path}
      suffix={query ? `?${query}` : ""}
    />
  );
}

export function LanguageSwitcherFallback({
  locale,
  label,
}: {
  locale: Locale;
  label: string;
}) {
  const pathname = usePathname();
  const { path } = splitLocale(pathname);

  return <Switcher locale={locale} label={label} path={path} suffix="" />;
}
