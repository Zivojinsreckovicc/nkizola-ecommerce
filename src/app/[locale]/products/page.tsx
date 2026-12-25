import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductGrid } from "@/components/product-card";
import { Reveal } from "@/components/reveal";
import { isLocale, localizePath } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { pageMetadata } from "@/lib/i18n/seo";
import { getCollections, getProducts } from "@/lib/shopify";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};

  const dict = await getDictionary(locale);
  return pageMetadata({
    locale,
    path: "/products",
    title: dict.products.metaTitle,
    description: dict.products.metaDescription,
    siteName: dict.meta.siteName,
  });
}

export default async function ProductsPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dict = await getDictionary(locale);
  const [products, collections] = await Promise.all([
    getProducts(locale),
    getCollections(locale),
  ]);

  return (
    <div className="shell py-12 sm:py-16">
      <Reveal immediate>
        <h1 className="headline-lg text-deep-sea">
          {dict.products.title}
        </h1>
      </Reveal>

      {collections.length > 0 && (
        <Reveal immediate delay={0.08}>
          <nav aria-label="Collections" className="-mx-4 mt-8 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0">
            <span className="chip chip-active">
              {dict.products.filterAll}
            </span>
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

      <div className="mt-10">
        {products.length > 0 ? (
          <ProductGrid products={products} locale={locale} dict={dict} />
        ) : (
          <p className="py-16 text-center text-deep-sea/70">
            {dict.products.empty}
          </p>
        )}
      </div>
    </div>
  );
}
