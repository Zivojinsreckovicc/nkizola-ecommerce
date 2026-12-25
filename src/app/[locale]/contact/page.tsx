import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContactForm } from "@/components/contact-form";
import { Faq } from "@/components/faq";
import { Reveal, Stagger, StaggerItem } from "@/components/reveal";
import { getContactDetails } from "@/lib/contact";
import { isLocale } from "@/lib/i18n/config";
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
    path: "/contact",
    title: dict.contact.metaTitle,
    description: dict.contact.metaDescription,
    siteName: dict.meta.siteName,
  });
}

function ContactHeader({ dict }: { dict: Dictionary }) {
  return (
    <section className="bg-deep-sea text-sand">
      <Stagger
        immediate
        className="shell py-16 sm:py-24"
      >
        <StaggerItem>
          <h1 className="headline-xl max-w-5xl">
            {dict.contact.headerTitle}{" "}
            <span className="text-sun-yellow">
              {dict.contact.headerTitleAccent}
            </span>
          </h1>
        </StaggerItem>
        <StaggerItem>
          <p className="mt-6 max-w-xl text-lg text-sand/85">
            {dict.contact.headerBody}
          </p>
        </StaggerItem>
      </Stagger>
    </section>
  );
}

export default async function ContactPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dict = await getDictionary(locale);
  const details = getContactDetails(dict);

  return (
    <>
      <ContactHeader dict={dict} />
      <section className="shell py-16 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          <Reveal>
            <h2 className="headline-md text-deep-sea">
              {dict.contact.reachHeading}
            </h2>
            <dl className="mt-8 space-y-6">
              {details.map((detail) => (
                <div key={detail.label}>
                  <dt className="eyebrow text-sea-blue">
                    {detail.label}
                  </dt>
                  <dd className="mt-1 text-lg text-ink/85">
                    {detail.href ? (
                      <a
                        href={detail.href}
                        className="underline-offset-2 hover:text-sea-blue hover:underline"
                      >
                        {detail.value}
                      </a>
                    ) : (
                      detail.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-10 font-serif text-lg leading-relaxed text-ink/75">
              {dict.contact.note}
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <h2 className="headline-md text-deep-sea">
              {dict.contact.sendHeading}
            </h2>
            <div className="mt-8">
              <ContactForm locale={locale} dict={dict} />
            </div>
          </Reveal>
        </div>
      </section>
      <Faq locale={locale} dict={dict} />
    </>
  );
}
