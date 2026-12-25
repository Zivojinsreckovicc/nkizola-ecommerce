import type { JsonLdData } from "@/lib/structured-data";

/** Structured data for search engines. `<` is escaped so text can't close the tag. */
export function JsonLd({ data }: { data: JsonLdData }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
