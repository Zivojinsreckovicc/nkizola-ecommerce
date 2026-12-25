import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";
import { defaultLocale, localizePath, locales, type Locale } from "./config";

const OG_LOCALE: Record<Locale, string> = {
  sl: "sl_SI",
  en: "en_GB",
  it: "it_IT",
};

/** Longest description search results reliably show in full. */
const DESCRIPTION_MAX_LENGTH = 155;

/** Absolute public URL of an app-relative path in the given locale. */
export function absoluteUrl(locale: Locale, path: string): string {
  return `${SITE_URL}${localizePath(locale, path)}`;
}

/**
 * hreflang map for a page: every locale plus `x-default` (Slovenian). Shared
 * by the page metadata and the sitemap so the two can't disagree.
 */
export function languageAlternates(path: string): Record<string, string> {
  return {
    ...Object.fromEntries(
      locales.map((locale) => [locale, absoluteUrl(locale, path)])
    ),
    "x-default": absoluteUrl(defaultLocale, path),
  };
}

/**
 * Metadata for an indexable page, given its app-relative path WITHOUT a locale
 * prefix (e.g. "/products/home-jersey", or "/" for home).
 *
 * The canonical is the page's own URL in its own language. Pointing every
 * translation at one language would drop the others from search results.
 */
export function pageMetadata({
  locale,
  path,
  title,
  description,
  siteName,
  images,
}: {
  locale: Locale;
  path: string;
  title: Metadata["title"];
  description: string;
  siteName: string;
  images?: NonNullable<Metadata["openGraph"]>["images"];
}): Metadata {
  const url = absoluteUrl(locale, path);

  return {
    title,
    description,
    alternates: { canonical: url, languages: languageAlternates(path) },
    openGraph: {
      type: "website",
      url,
      siteName,
      locale: OG_LOCALE[locale],
      alternateLocale: locales
        .filter((other) => other !== locale)
        .map((other) => OG_LOCALE[other]),
      images,
    },
  };
}

/** Shorten text to meta description length, on a word boundary. */
export function truncateDescription(text: string): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= DESCRIPTION_MAX_LENGTH) return clean;

  const cut = clean.slice(0, DESCRIPTION_MAX_LENGTH);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[\s.,;:–—-]+$/, "")}…`;
}
