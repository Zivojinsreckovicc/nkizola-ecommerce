import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import Link from "next/link";
import { AddToCart } from "@/components/add-to-cart";
import { JsonLd } from "@/components/json-ld";
import { Price } from "@/components/price";
import { Reveal } from "@/components/reveal";
import { VariantSelector } from "@/components/variant-selector";
import { isLocale, localizePath } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { pageMetadata, truncateDescription } from "@/lib/i18n/seo";
import type { PrintFieldError } from "@/lib/personalization";
import { getProduct, getProducts } from "@/lib/shopify";
import type { Product } from "@/lib/shopify/types";
import { productSchema } from "@/lib/structured-data";
import { getProductPrice } from "@/lib/utils";

type Props = {
  params: Promise<{ locale: string; handle: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, handle } = await params;
  if (!isLocale(locale)) return {};

  const [dict, product, catalog] = await Promise.all([
    getDictionary(locale),
    getProduct(locale, handle),
    getProducts(locale),
  ]);
  if (!product) return {};

  // Products copied in Shopify keep the original's SEO title. One shared by
  // several products can't tell them apart, so the product title is used.
  const seoTitleIsShared =
    catalog.filter(({ seo }) => seo.title === product.seo.title).length > 1;

  return pageMetadata({
    locale,
    path: `/products/${handle}`,
    title: (!seoTitleIsShared && product.seo.title) || product.title,
    // Leading with the title keeps colourways that share a description apart.
    description:
      product.seo.description ||
      truncateDescription(
        `${product.title}: ${product.description || dict.meta.description}`
      ),
    siteName: dict.meta.siteName,
    images: product.featuredImage
      ? [
          {
            url: product.featuredImage.url,
            width: product.featuredImage.width,
            height: product.featuredImage.height,
            alt: product.featuredImage.altText ?? product.title,
          },
        ]
      : undefined,
  });
}

function resolveSelectedOptions(
  product: Product,
  searchParams: Record<string, string | string[] | undefined>
): Record<string, string> {
  const defaults =
    product.variants.find((variant) => variant.availableForSale) ??
    product.variants[0];

  const selected: Record<string, string> = {};
  for (const option of defaults?.selectedOptions ?? []) {
    const fromUrl = searchParams[option.name];
    selected[option.name] =
      typeof fromUrl === "string" ? fromUrl : option.value;
  }
  return selected;
}

export default async function ProductPage({ params, searchParams }: Props) {
  const [{ locale, handle }, resolvedSearchParams] = await Promise.all([
    params,
    searchParams,
  ]);
  if (!isLocale(locale)) notFound();

  const dict = await getDictionary(locale);
  const product = await getProduct(locale, handle);

  if (!product) notFound();

  const selectedOptions = resolveSelectedOptions(
    product,
    resolvedSearchParams
  );
  const selectedVariant =
    product.variants.find((variant) =>
      variant.selectedOptions.every(
        (option) => selectedOptions[option.name] === option.value
      )
    ) ?? null;

  // Only the two known field names are honoured, so the query string can't
  // inject arbitrary text into the page.
  const rawPrintError = resolvedSearchParams.printError;
  const printError: PrintFieldError | null =
    rawPrintError === "name" || rawPrintError === "number"
      ? rawPrintError
      : null;

  // Where a rejected submission returns to — the current variant selection,
  // minus any stale error flag.
  const returnTo = `${localizePath(locale, `/products/${handle}`)}?${new URLSearchParams(
    selectedOptions
  )}`;

  const { price, compareAtPrice } = getProductPrice(product, selectedVariant);

  return (
    <div className="shell py-10 sm:py-14">
      <JsonLd data={productSchema(product, locale)} />

      <Link
        href={localizePath(locale, "/products")}
        className="text-sm font-semibold text-sea-blue hover:text-deep-sea"
      >
        ← {dict.common.backToProducts}
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-2 lg:items-start lg:gap-16">
        <Reveal immediate className="space-y-4">
          <div className="relative aspect-square overflow-hidden rounded-xl bg-white">
            {product.featuredImage ? (
              <Image
                src={product.featuredImage.url}
                alt={product.featuredImage.altText ?? product.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            ) : (
              <div className="flex h-full items-center justify-center font-display text-4xl text-deep-sea/30">
                NK IZOLA
              </div>
            )}
          </div>

          {product.images.length > 1 && (
            <ul className="grid grid-cols-4 gap-4">
              {product.images.slice(1, 5).map((image) => (
                <li
                  key={image.url}
                  className="relative aspect-square overflow-hidden rounded-lg bg-white"
                >
                  <Image
                    src={image.url}
                    alt={image.altText ?? product.title}
                    fill
                    sizes="(max-width: 1024px) 25vw, 12vw"
                    className="object-cover"
                  />
                </li>
              ))}
            </ul>
          )}
        </Reveal>

        <Reveal immediate delay={0.1} className="lg:sticky lg:top-28">
          <h1 className="headline-md text-deep-sea">
            {product.title}
          </h1>
          <Price
            price={price}
            compareAtPrice={compareAtPrice}
            locale={locale}
            dict={dict}
            className="mt-3 text-2xl font-semibold text-ink"
          />

          <div className="mt-8">
            <VariantSelector
              product={product}
              selectedOptions={selectedOptions}
              locale={locale}
            />
          </div>

          <div className="mt-8">
            <AddToCart
              product={product}
              variant={selectedVariant}
              locale={locale}
              dict={dict}
              returnTo={returnTo}
              error={printError}
            />
          </div>

          {product.descriptionHtml && (
            <div
              className="product-description mt-10 leading-relaxed text-ink/85"
              dangerouslySetInnerHTML={{ __html: product.descriptionHtml }}
            />
          )}
        </Reveal>
      </div>
    </div>
  );
}
