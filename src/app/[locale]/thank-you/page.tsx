import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductGrid } from "@/components/product-card";
import { Reveal, Stagger, StaggerItem } from "@/components/reveal";
import { isLocale, localizePath, type Locale } from "@/lib/i18n/config";
import { getDictionary, type Dictionary } from "@/lib/i18n/dictionaries";
import { getCollections, getProducts } from "@/lib/shopify";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};

  const dict = await getDictionary(locale);
  return {
    title: dict.thankYou.metaTitle,
    description: dict.thankYou.metaDescription,
    // A confirmation page has no value in search results, and landing on one
    // from Google is confusing. Kept out of the sitemap for the same reason.
    robots: { index: false, follow: true },
  };
}

function ThankYouHero({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <section className="bg-deep-sea text-sand">
      <Stagger
        immediate
        className="shell py-16 sm:py-24"
      >
        <StaggerItem>
          <p className="eyebrow mb-4 flex items-center gap-2 text-sky-blue">
            <span
              aria-hidden="true"
              className="flex h-6 w-6 items-center justify-center rounded-full bg-sun-yellow text-sm text-ink"
            >
              ✓
            </span>
            {dict.thankYou.eyebrow}
          </p>
        </StaggerItem>
        <StaggerItem>
          <h1 className="headline-lg max-w-4xl">
            {dict.thankYou.title}{" "}
            <span className="text-sun-yellow">{dict.thankYou.titleAccent}</span>
          </h1>
        </StaggerItem>
        <StaggerItem>
          <p className="mt-6 max-w-xl text-lg text-sand/85">
            {dict.thankYou.body}
          </p>
        </StaggerItem>
        <StaggerItem>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href={localizePath(locale, "/products")}
              className="btn btn-primary"
            >
              {dict.thankYou.ctaShop}
            </Link>
            <Link
              href={localizePath(locale, "/")}
              className="btn btn-outline-light"
            >
              {dict.thankYou.ctaHome}
            </Link>
          </div>
        </StaggerItem>
      </Stagger>
    </section>
  );
}

/** The shop, inlined below the fold so the wait turns into browsing. */
async function KeepBrowsing({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const [products, collections] = await Promise.all([
    getProducts(locale, 8),
    getCollections(locale, 6),
  ]);

  if (products.length === 0) {
    return (
      <Reveal
        as="section"
        className="shell py-16 sm:py-24"
      >
        <h2 className="headline-lg text-deep-sea">
          {dict.home.featuredEmptyTitle}
        </h2>
        <p className="mt-4 max-w-md text-lg text-deep-sea/75">
          {dict.home.featuredEmptyBody}
        </p>
      </Reveal>
    );
  }

  return (
    <section className="shell py-16 sm:py-24">
      <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
        <h2 className="headline-lg text-deep-sea">
          {dict.thankYou.shopHeading}
        </h2>
        <Link
          href={localizePath(locale, "/products")}
          className="btn btn-outline"
        >
          {dict.common.viewAll} →
        </Link>
      </Reveal>

      {collections.length > 0 && (
        <Reveal delay={0.06}>
          <nav
            aria-label={dict.home.collectionsTitle}
            className="mb-10 flex flex-wrap gap-2"
          >
            {collections.map((collection) => (
              <Link
                key={collection.id}
                href={localizePath(locale, `/collections/${collection.handle}`)}
                className="chip"
              >
                {collection.title}
              </Link>
            ))}
          </nav>
        </Reveal>
      )}

      <ProductGrid products={products} locale={locale} dict={dict} />
    </section>
  );
}

export default async function ThankYouPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dict = await getDictionary(locale);

  return (
    <>
      <ThankYouHero locale={locale} dict={dict} />
      <KeepBrowsing locale={locale} dict={dict} />
    </>
  );
}
