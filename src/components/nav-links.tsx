"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { localizePath, splitLocale, type Locale } from "@/lib/i18n/config";

/** Desktop navigation links, with the current section underlined. */
export function NavLinks({
  locale,
  links,
}: {
  locale: Locale;
  links: { href: string; label: string }[];
}) {
  const { path } = splitLocale(usePathname());

  return links.map(({ href, label }) => {
    const isActive = href === "/" ? path === "/" : path.startsWith(href);
    return (
      <Link
        key={href}
        href={localizePath(locale, href)}
        aria-current={isActive ? "page" : undefined}
        className={`border-b-2 py-1.5 text-sm font-semibold tracking-wide uppercase transition-colors hover:text-sky-blue ${
          isActive ? "border-sky-blue" : "border-transparent text-sand/85"
        }`}
      >
        {label}
      </Link>
    );
  });
}
