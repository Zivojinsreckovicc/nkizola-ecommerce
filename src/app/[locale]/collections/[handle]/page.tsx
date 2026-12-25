import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ProductGrid } from "@/components/product-card";
import { Reveal } from "@/components/reveal";
import { isLocale, localizePath } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { pageMetadata, truncateDescription } from "@/lib/i18n/seo";
import { getCollection, getCollectionProducts } from "@/lib/shopify";

type Props = {
  params: Promise<{ locale: string; handle: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, handle } = await params;
  if (!isLocale(locale)) return {};

  const [dict, collection] = await Promise.all([
    getDictionary(locale),
    getCollection(locale, handle),
  ]);
  if (!collection) return {};

  return pageMetadata({
    locale,
    path: `/collections/${handle}`,
    title: collection.seo.title ?? collection.title,
    description:
      collection.seo.description ||
      truncateDescription(collection.description) ||
      dict.collections.metaDescriptionTemplate.replace(
        "{title}",
        collection.title.toLowerCase()
      ),
    siteName: dict.meta.siteName,
  });
}

export default async function CollectionPage({ params }: Props) {
  const { locale, handle } = await params;
  if (!isLocale(locale)) notFound();

  const [dict, collection, products] = await Promise.all([
    getDictionary(locale),
    getCollection(locale, handle),
    getCollectionProducts(locale, handle),
  ]);

  if (!collection) notFound();

  return (
    <div className="shell py-12 sm:py-16">
      <Link
        href={localizePath(locale, "/products")}
        className="text-sm font-semibold text-sea-blue hover:text-deep-sea"
      >
        ← {dict.common.backToProducts}
      </Link>
      <Reveal immediate>
        <h1 className="headline-lg mt-4 text-deep-sea">
          {collection.title}
        </h1>
        {collection.description && (
          <p className="mt-4 max-w-2xl text-lg text-deep-sea/80">
            {collection.description}
          </p>
        )}
      </Reveal>

      <div className="mt-10">
        {products.length > 0 ? (
          <ProductGrid products={products} locale={locale} dict={dict} />
        ) : (
          <p className="py-16 text-center text-deep-sea/70">
            {dict.collections.empty}
          </p>
        )}
      </div>
    </div>
  );
}
