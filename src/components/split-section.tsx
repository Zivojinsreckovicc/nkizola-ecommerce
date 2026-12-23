import type { ReactNode } from "react";
import { Reveal } from "@/components/reveal";

/** Edge-to-edge media on one half, story on the other. */
export function SplitSection({
  media,
  eyebrow,
  title,
  titleAccent,
  paragraphs,
  tone = "white",
  reverse = false,
  children,
}: {
  /** Fills its half; position it with `fill` or `absolute inset-0`. */
  media: ReactNode;
  eyebrow: string;
  title: string;
  titleAccent: string;
  paragraphs: string[];
  tone?: "white" | "blue";
  /** Put the media on the right on large screens. */
  reverse?: boolean;
  /** Call to action. */
  children?: ReactNode;
}) {
  const blue = tone === "blue";

  return (
    <section
      className={`grid text-deep-sea lg:grid-cols-2 ${blue ? "bg-sea-blue" : "bg-white"}`}
    >
      <div
        className={`relative aspect-[3/2] overflow-hidden lg:aspect-auto lg:min-h-160 ${
          reverse ? "lg:order-last" : ""
        }`}
      >
        {media}
      </div>
      <Reveal
        className={`flex w-full max-w-2xl flex-col items-start justify-center px-4 py-14 sm:px-8 sm:py-20 lg:px-16 ${
          reverse ? "lg:ml-auto" : ""
        }`}
      >
        <p className={`eyebrow ${blue ? "" : "text-sea-blue"}`}>{eyebrow}</p>
        <h2 className="headline-lg mt-4">
          {title}{" "}
          <span className={blue ? "text-white" : "text-sea-blue"}>
            {titleAccent}
          </span>
        </h2>
        {paragraphs.map((paragraph) => (
          <p
            key={paragraph}
            className={`mt-5 text-lg ${blue ? "" : "text-deep-sea/75"}`}
          >
            {paragraph}
          </p>
        ))}
        {children && <div className="mt-8">{children}</div>}
      </Reveal>
    </section>
  );
}
