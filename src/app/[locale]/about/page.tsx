import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PhotoBanner } from "@/components/photo-banner";
import { Reveal } from "@/components/reveal";
import { SplitSection } from "@/components/split-section";
import { StatCounters } from "@/components/stat-counters";
import { isLocale, localizePath, type Locale } from "@/lib/i18n/config";
import { getDictionary, type Dictionary } from "@/lib/i18n/dictionaries";
import { pageMetadata } from "@/lib/i18n/seo";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};

  const dict = await getDictionary(locale);
  return pageMetadata({
    locale,
    path: "/about",
    title: dict.about.metaTitle,
    description: dict.about.metaDescription,
    siteName: dict.meta.siteName,
  });
}

function AboutHero({ dict }: { dict: Dictionary }) {
  return (
    <PhotoBanner
      hero
      image="/images/home-page-hero-background.webp"
      eyebrow={dict.about.heroEyebrow}
      title={dict.about.heroTitle}
      titleAccent={dict.about.heroTitleAccent}
      body={dict.about.heroBody}
    />
  );
}

function CrestStory({ dict }: { dict: Dictionary }) {
  return (
    <SplitSection
      media={
        <div className="absolute inset-0 flex items-center justify-center bg-deep-sea">
          <Image
            src="/images/nk-izola-logo.webp"
            alt={dict.about.crestAlt}
            width={1159}
            height={1358}
            sizes="320px"
            className="h-3/5 max-h-96 w-auto"
          />
        </div>
      }
      eyebrow={dict.about.crestEyebrow}
      title={dict.about.crestTitle}
      titleAccent={dict.about.crestTitleAccent}
      paragraphs={[dict.about.crestBody1, dict.about.crestBody2]}
    />
  );
}

function CommunitySection({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  return (
    <SplitSection
      tone="blue"
      reverse
      media={
        <Image
          src="/images/image1.webp"
          alt={dict.about.communityImageAlt}
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover"
        />
      }
      eyebrow={dict.about.communityEyebrow}
      title={dict.about.communityTitle}
      titleAccent={dict.about.communityTitleAccent}
      paragraphs={[dict.about.communityBody1, dict.about.communityBody2]}
    >
      <Link href={localizePath(locale, "/contact")} className="btn btn-dark">
        {dict.about.communityCta}
      </Link>
    </SplitSection>
  );
}

function StadiumSection({ dict }: { dict: Dictionary }) {
  return (
    <PhotoBanner
      image="/images/image2.jpg"
      alt={dict.about.stadiumImageAlt}
      eyebrow={dict.about.stadiumEyebrow}
      title={dict.about.stadiumTitle}
      titleAccent={dict.about.stadiumTitleAccent}
      body={dict.about.stadiumBody}
    />
  );
}

function ClosingCta({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <Reveal
      as="section"
      className="shell grid gap-6 py-20 sm:py-28 lg:grid-cols-2 lg:gap-16"
    >
      <h2 className="headline-lg text-deep-sea">{dict.about.closingTitle}</h2>
      <div>
        <p className="font-serif text-xl leading-relaxed text-ink/85 sm:text-2xl sm:leading-relaxed">
          {dict.about.closingBody}
        </p>
        <Link
          href={localizePath(locale, "/products")}
          className="btn btn-primary mt-8"
        >
          {dict.about.closingCta}
        </Link>
      </div>
    </Reveal>
  );
}

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dict = await getDictionary(locale);

  return (
    <>
      <AboutHero dict={dict} />
      <CrestStory dict={dict} />
      <CommunitySection locale={locale} dict={dict} />
      <StatCounters locale={locale} stats={dict.stats} />
      <StadiumSection dict={dict} />
      <ClosingCta locale={locale} dict={dict} />
    </>
  );
}
