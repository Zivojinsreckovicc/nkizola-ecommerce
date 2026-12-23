import Link from "next/link";
import { localizePath } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { getRequestLocale } from "@/lib/i18n/server";

export default async function NotFound() {
  const locale = await getRequestLocale();
  const dict = await getDictionary(locale);

  return (
    <div className="shell py-20 sm:py-28">
      <p className="headline-xl text-sky-blue">404</p>
      <h1 className="headline-lg mt-2 text-deep-sea">
        {dict.notFound.title}
      </h1>
      <p className="mt-4 text-lg text-deep-sea/75">{dict.notFound.body}</p>
      <Link
        href={localizePath(locale, "/products")}
        className="btn btn-primary mt-8"
      >
        {dict.notFound.cta}
      </Link>
    </div>
  );
}
