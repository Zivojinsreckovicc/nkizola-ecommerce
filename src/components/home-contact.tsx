import { ContactForm } from "@/components/contact-form";
import { Reveal } from "@/components/reveal";
import { getContactDetails } from "@/lib/contact";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";

export function HomeContact({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const details = getContactDetails(dict);

  return (
    <section className="bg-deep-sea text-sand">
      <Reveal className="shell grid gap-12 py-16 sm:py-24 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="headline-lg">
            {dict.contact.headerTitle}{" "}
            <span className="text-sun-yellow">
              {dict.contact.headerTitleAccent}
            </span>
          </h2>
          <p className="mt-6 max-w-md text-lg text-sand/90">
            {dict.contact.headerBody}
          </p>
          <dl className="mt-8 space-y-4">
            {details.map((detail) => (
              <div key={detail.label}>
                <dt className="eyebrow text-sky-blue">
                  {detail.label}
                </dt>
                <dd className="mt-1 text-lg text-sand/90">
                  {detail.href ? (
                    <a
                      href={detail.href}
                      className="underline-offset-2 hover:text-sun-yellow hover:underline"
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
        </div>

        <div className="rounded-2xl bg-sand p-5 sm:p-8">
          <ContactForm locale={locale} dict={dict} />
        </div>
      </Reveal>
    </section>
  );
}
