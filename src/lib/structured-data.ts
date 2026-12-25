import type { Locale } from "@/lib/i18n/config";
import { absoluteUrl } from "@/lib/i18n/seo";
import type { Product, ProductVariant } from "@/lib/shopify/types";
import { SITE_URL } from "@/lib/site";
import { isDiscounted } from "@/lib/utils";

export type JsonLdData = Record<string, unknown>;

/**
 * Shopify option names are free text in any of the site's languages, e.g.
 * "Velikosti" or "NK Izola Jersey - Navy (Size)".
 */
const VARIANT_PROPERTIES = [
  { property: "size", pattern: /size|velikost|tagli[ae]/i },
  { property: "color", pattern: /colou?r|barv[ae]|colore/i },
];

function variantProperty(optionName: string): string | undefined {
  return VARIANT_PROPERTIES.find(({ pattern }) => pattern.test(optionName))
    ?.property;
}

/** "gid://shopify/Product/123" -> "123" */
function numericId(gid: string): string {
  return gid.slice(gid.lastIndexOf("/") + 1);
}

function offer(variant: ProductVariant, url: string): JsonLdData {
  const { price, compareAtPrice } = variant;

  return {
    "@type": "Offer",
    url,
    price: price.amount,
    priceCurrency: price.currencyCode,
    availability: variant.availableForSale
      ? "https://schema.org/InStock"
      : "https://schema.org/OutOfStock",
    ...(isDiscounted(price, compareAtPrice) && {
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        priceType: "https://schema.org/StrikethroughPrice",
        price: compareAtPrice.amount,
        priceCurrency: compareAtPrice.currencyCode,
      },
    }),
  };
}

/**
 * Product markup for Google's product results: a `Product` for single-variant
 * products, otherwise a `ProductGroup` with one priced `Product` per variant.
 *
 * `sku` is the Shopify variant id: the SKU field in the admin isn't unique
 * across this catalog, and search engines need a stable, unique identifier.
 */
export function productSchema(product: Product, locale: Locale): JsonLdData {
  const url = absoluteUrl(locale, `/products/${product.handle}`);
  const shared = {
    description: product.description || undefined,
    image: product.images.map((image) => image.url),
    brand: { "@type": "Brand", name: product.vendor },
  };

  if (product.variants.length === 1) {
    const [variant] = product.variants;
    return {
      "@context": "https://schema.org",
      "@type": "Product",
      name: product.title,
      ...shared,
      sku: numericId(variant.id),
      offers: offer(variant, url),
    };
  }

  const variesBy = product.options
    .filter((option) => option.values.length > 1)
    .map((option) => variantProperty(option.name))
    .filter((property) => property !== undefined)
    .map((property) => `https://schema.org/${property}`);

  return {
    "@context": "https://schema.org",
    "@type": "ProductGroup",
    name: product.title,
    ...shared,
    url,
    productGroupID: numericId(product.id),
    variesBy,
    hasVariant: product.variants.map((variant) => {
      const query = new URLSearchParams(
        variant.selectedOptions.map(({ name, value }) => [name, value])
      );
      const properties = variant.selectedOptions.flatMap(({ name, value }) => {
        const property = variantProperty(name);
        return property ? [[property, value]] : [];
      });

      return {
        "@type": "Product",
        name: `${product.title} - ${variant.title}`,
        ...shared,
        sku: numericId(variant.id),
        ...Object.fromEntries(properties),
        offers: offer(variant, `${url}?${query}`),
      };
    }),
  };
}

export type FaqItem = { question: string; answer: string };

/** Only use for questions and answers that are visible on the same page. */
export function faqSchema(items: FaqItem[], locale: Locale): JsonLdData {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: locale,
    mainEntity: items.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
}

/** Tells Google which site name to show above results. Home page only. */
export function websiteSchema(name: string): JsonLdData {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name,
    alternateName: ["NK Izola", new URL(SITE_URL).hostname.replace("www.", "")],
    url: `${SITE_URL}/`,
  };
}
