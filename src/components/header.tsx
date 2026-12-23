import Image from "next/image";
import Link from "next/link";
import { cache, Suspense } from "react";
import {
  LanguageSwitcher,
  LanguageSwitcherFallback,
} from "@/components/language-switcher";
import { MobileNav } from "@/components/mobile-nav";
import { NavLinks } from "@/components/nav-links";
import { getCurrentCart } from "@/lib/cart";
import { localizePath, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";

// The header renders the cart link twice (desktop nav + mobile bar); cache the
// lookup so both badges share a single request.
const getCachedCart = cache(getCurrentCart);

function CartIcon() {
  return (
    <svg
      aria-hidden="true"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M6 8h12l1 13H5L6 8Z" />
      <path d="M9 11V7a3 3 0 0 1 6 0v4" />
    </svg>
  );
}

async function CartBadge({ locale }: { locale: Locale }) {
  const cart = await getCachedCart(locale);
  const quantity = cart?.totalQuantity ?? 0;

  if (quantity === 0) return null;

  return (
    <span className="absolute -top-2 -right-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-sun-yellow px-1 text-xs font-bold text-ink">
      {quantity}
    </span>
  );
}

function CartLink({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <Link
      href={localizePath(locale, "/cart")}
      aria-label={dict.nav.cart}
      className="relative transition-colors hover:text-sky-blue"
    >
      <CartIcon />
      <Suspense>
        <CartBadge locale={locale} />
      </Suspense>
    </Link>
  );
}

export function Header({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const links = [
    { href: "/", label: dict.nav.home },
    { href: "/products", label: dict.nav.shop },
    { href: "/about", label: dict.nav.about },
    { href: "/contact", label: dict.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-10 border-b border-sand/10 bg-deep-sea text-sand">
      <div className="shell flex items-center justify-between gap-6 py-3">
        <Link href={localizePath(locale, "/")} className="flex items-center">
          <Image
            src="/images/nk-izola-logo.webp"
            alt="NK Izola"
            width={48}
            height={56}
            priority
          />
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          <NavLinks locale={locale} links={links} />
        </nav>

        <div className="hidden items-center gap-6 md:flex">
          <Suspense
            fallback={
              <LanguageSwitcherFallback
                locale={locale}
                label={dict.nav.language}
              />
            }
          >
            <LanguageSwitcher locale={locale} label={dict.nav.language} />
          </Suspense>
          <CartLink locale={locale} dict={dict} />
        </div>

        {/* Mobile bar — cart stays one tap away, links collapse into a menu. */}
        <div className="flex items-center gap-5 md:hidden">
          <CartLink locale={locale} dict={dict} />
          <MobileNav locale={locale} dict={dict} links={links} />
        </div>
      </div>
    </header>
  );
}
