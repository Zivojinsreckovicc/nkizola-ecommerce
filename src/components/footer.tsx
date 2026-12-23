import Image from "next/image";
import Link from "next/link";
import { localizePath, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";

export function Footer({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  return (
    <footer className="border-t border-sand/15 bg-deep-sea text-sand">
      <div className="shell grid gap-12 py-14 sm:grid-cols-2 sm:py-20 lg:grid-cols-3">
        <div>
          <Image
            src="/images/nk-izola-logo.webp"
            alt="NK Izola"
            width={60}
            height={70}
          />
          <p className="mt-5 max-w-xs text-sand/80">
            {dict.footer.tagline}
          </p>
        </div>

        <nav aria-label="Footer">
          <p className="eyebrow mb-4 text-sky-blue">
            {dict.footer.storeHeading}
          </p>
          <ul className="space-y-1 font-display text-2xl uppercase">
            <li>
              <Link
                href={localizePath(locale, "/products")}
                className="hover:text-sky-blue"
              >
                {dict.common.allProducts}
              </Link>
            </li>
            <li>
              <Link
                href={localizePath(locale, "/cart")}
                className="hover:text-sky-blue"
              >
                {dict.nav.cart}
              </Link>
            </li>
            <li>
              <Link
                href={localizePath(locale, "/contact")}
                className="hover:text-sky-blue"
              >
                {dict.nav.contact}
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <p className="eyebrow mb-4 text-sky-blue">
            {dict.footer.clubHeading}
          </p>
          <p className="text-sand/80">{dict.footer.clubText}</p>
          <Link
            href={localizePath(locale, "/about")}
            className="mt-4 inline-block font-display text-2xl uppercase hover:text-sky-blue"
          >
            {dict.footer.aboutLink} →
          </Link>
        </div>
      </div>

      <div className="border-t border-sand/10">
        <p className="shell py-5 text-sm text-sand/70">
          © {new Date().getFullYear()} NK Izola. {dict.footer.copyright}
        </p>
      </div>
    </footer>
  );
}
