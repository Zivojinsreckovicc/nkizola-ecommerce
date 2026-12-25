import { JsonLd } from "@/components/json-ld";
import { Reveal } from "@/components/reveal";
import { CONTACT_EMAIL } from "@/lib/contact";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { faqSchema } from "@/lib/structured-data";

/**
 * Frequently asked questions, with matching FAQPage markup. Both render from
 * the same items, so the markup always describes what's on the page.
 */
export function Faq({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const items = dict.faq.items.map(({ question, answer }) => ({
    question,
    answer: answer.replace("{email}", CONTACT_EMAIL),
  }));

  return (
    <section className="border-t border-deep-sea/10">
      <JsonLd data={faqSchema(items, locale)} />
      <Reveal className="shell grid gap-8 py-16 sm:py-24 lg:grid-cols-[1fr_1.2fr] lg:gap-12">
        <h2 className="headline-md text-deep-sea">{dict.faq.title}</h2>
        <div className="divide-y divide-deep-sea/15 border-y border-deep-sea/15">
          {items.map(({ question, answer }) => (
            <details key={question} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-semibold text-deep-sea hover:text-sea-blue [&::-webkit-details-marker]:hidden">
                {question}
                <span
                  aria-hidden="true"
                  className="text-2xl leading-none transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="pb-6 leading-relaxed text-ink/85">{answer}</p>
            </details>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
