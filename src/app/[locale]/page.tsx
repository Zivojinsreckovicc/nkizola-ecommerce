import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HomeContact } from "@/components/home-contact";
import { JsonLd } from "@/components/json-ld";
import { PhotoBanner } from "@/components/photo-banner";
import { ProductGrid } from "@/components/product-card";
import { Reveal, Stagger, StaggerItem } from "@/components/reveal";
import { SplitSection } from "@/components/split-section";
import { StatCounters } from "@/components/stat-counters";
import {
  defaultLocale,
  isLocale,
  localizePath,
  type Locale,
} from "@/lib/i18n/config";
import { getDictionary, type Dictionary } from "@/lib/i18n/dictionaries";
import { pageMetadata } from "@/lib/i18n/seo";
import { getCollections, getProducts } from "@/lib/shopify";
import { websiteSchema } from "@/lib/structured-data";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};

  const dict = await getDictionary(locale);
  return pageMetadata({
    locale,
    path: "/",
    title: { absolute: dict.meta.titleDefault },
    description: dict.meta.description,
    siteName: dict.meta.siteName,
  });
}

function Hero({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <PhotoBanner
      hero
      image="/images/home-page-hero-background.webp"
      eyebrow={dict.home.heroEyebrow}
      title={dict.home.heroTitle}
      titleAccent={dict.home.heroTitleAccent}
      body={dict.home.heroSubtitle}
    >
      <Link href={localizePath(locale, "/products")} className="btn btn-primary">
        {dict.common.shopNow}
      </Link>
    </PhotoBanner>
  );
}

function Matchday({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <PhotoBanner
      image="/images/image2.jpg"
      alt={dict.matchday.imageAlt}
      eyebrow={dict.matchday.eyebrow}
      title={dict.matchday.title}
      titleAccent={dict.matchday.titleAccent}
      body={dict.matchday.body}
    >
      <Link href={localizePath(locale, "/products")} className="btn btn-primary">
        {dict.matchday.cta}
      </Link>
    </PhotoBanner>
  );
}

function OnThePitch({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <SplitSection
      tone="blue"
      media={
        <Image
          src="/images/image1.webp"
          alt={dict.onThePitch.imageAlt}
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover"
        />
      }
      eyebrow={dict.onThePitch.eyebrow}
      title={dict.onThePitch.title}
      titleAccent={dict.onThePitch.titleAccent}
      paragraphs={[dict.onThePitch.body1, dict.onThePitch.body2]}
    >
      <Link href={localizePath(locale, "/products")} className="btn btn-dark">
        {dict.onThePitch.cta}
      </Link>
    </SplitSection>
  );
}

async function FeaturedProducts({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const products = await getProducts(locale, 4);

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
          {dict.home.featuredTitle}
        </h2>
        <Link
          href={localizePath(locale, "/products")}
          className="btn btn-outline"
        >
          {dict.common.viewAll} →
        </Link>
      </Reveal>
      <ProductGrid products={products} locale={locale} dict={dict} />
    </section>
  );
}

async function Collections({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const collections = await getCollections(locale, 6);

  if (collections.length === 0) return null;

  return (
    <section className="bg-deep-sea text-sand">
      <Reveal className="shell pt-16 pb-10 sm:pt-24">
        <h2 className="headline-lg text-sky-blue">
          {dict.home.collectionsTitle}
        </h2>
      </Reveal>
      {/* One edge-to-edge row on desktop, swipeable below that. */}
      <Stagger
        as="ul"
        className="flex snap-x snap-mandatory gap-px overflow-x-auto border-t border-sand/10 bg-sand/10 lg:grid lg:auto-cols-fr lg:grid-flow-col lg:overflow-visible"
      >
        {collections.map((collection) => (
          <StaggerItem
            as="li"
            key={collection.id}
            className="w-[72vw] shrink-0 snap-start sm:w-[38vw] lg:w-auto"
          >
            <Link
              href={localizePath(locale, `/collections/${collection.handle}`)}
              className="group flex h-full flex-col bg-deep-sea"
            >
              <div className="relative flex aspect-square items-center justify-center overflow-hidden">
                {collection.image ? (
                  <Image
                    src={collection.image.url}
                    alt={collection.image.altText ?? collection.title}
                    fill
                    sizes="(max-width: 640px) 72vw, (max-width: 1024px) 38vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <Image
                    src="/images/nk-izola-logo.webp"
                    alt=""
                    width={96}
                    height={112}
                    className="opacity-60"
                  />
                )}
              </div>
              <span className="flex flex-1 items-center justify-between gap-3 px-5 py-6 font-display text-xl uppercase transition-colors group-hover:text-sky-blue">
                {collection.title}
                <span aria-hidden="true">→</span>
              </span>
            </Link>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}

function ClubStory({ dict }: { dict: Dictionary }) {
  return (
    <Reveal
      as="section"
      className="shell grid gap-6 py-20 sm:py-28 lg:grid-cols-2 lg:gap-16"
    >
      <h2 className="headline-lg text-deep-sea">{dict.home.clubStoryTitle}</h2>
      <p className="font-serif text-xl leading-relaxed text-ink/85 sm:text-2xl sm:leading-relaxed">
        {dict.home.clubStoryBody}
      </p>
    </Reveal>
  );
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dict = await getDictionary(locale);

  return (
    <>
      {/* A domain has one site name, which Google reads from the root page. */}
      {locale === defaultLocale && (
        <JsonLd data={websiteSchema(dict.meta.siteName)} />
      )}
      <Hero locale={locale} dict={dict} />
      <FeaturedProducts locale={locale} dict={dict} />
      <Matchday locale={locale} dict={dict} />
      <Collections locale={locale} dict={dict} />
      <StatCounters locale={locale} stats={dict.stats} />
      <OnThePitch locale={locale} dict={dict} />
      <ClubStory dict={dict} />
      <HomeContact locale={locale} dict={dict} />
    </>
  );
}
