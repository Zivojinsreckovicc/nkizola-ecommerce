import type { MetadataRoute } from "next";
import { defaultLocale, locales } from "@/lib/i18n/config";
import { absoluteUrl, languageAlternates } from "@/lib/i18n/seo";
import { getCollections, getProducts } from "@/lib/shopify";

/**
 * One entry per language version of a page, each listing all its translations.
 * `lastModified` is only set where Shopify gives a real date.
 */
function entries(
  path: string,
  details: { lastModified?: string; images?: string[] } = {}
): MetadataRoute.Sitemap {
  return locales.map((locale) => ({
    url: absoluteUrl(locale, path),
    ...details,
    alternates: { languages: languageAlternates(path) },
  }));
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Don't let a Shopify outage or misconfigured credentials break the build;
  // the sitemap still ships with its static routes. Handles are locale-stable,
  // so the default locale is enough to enumerate them.
  let products: Awaited<ReturnType<typeof getProducts>> = [];
  let collections: Awaited<ReturnType<typeof getCollections>> = [];
  try {
    [products, collections] = await Promise.all([
      getProducts(defaultLocale),
      getCollections(defaultLocale),
    ]);
  } catch (error) {
    console.error("sitemap: failed to load Shopify data", error);
  }

  return [
    ...["/", "/products", "/about", "/contact"].flatMap((path) =>
      entries(path)
    ),
    ...collections.flatMap((collection) =>
      entries(`/collections/${collection.handle}`, {
        lastModified: collection.updatedAt,
      })
    ),
    ...products.flatMap((product) =>
      entries(`/products/${product.handle}`, {
        lastModified: product.updatedAt,
        images: product.images.map((image) => image.url),
      })
    ),
  ];
}
