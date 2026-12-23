import Image from "next/image";
import type { ReactNode } from "react";
import { Stagger, StaggerItem } from "@/components/reveal";

/**
 * Full-bleed photo with an oversized headline. The scrim is a gradient rather
 * than a flat wash, so the text side stays readable while the photo keeps its
 * colour. Used by the page heroes and the stadium banners.
 */
export function PhotoBanner({
  image,
  alt = "",
  eyebrow,
  title,
  titleAccent,
  body,
  hero = false,
  children,
}: {
  image: string;
  alt?: string;
  eyebrow: string;
  title: string;
  titleAccent: string;
  body: string;
  /** Page hero: renders the h1, preloads the photo and animates on mount. */
  hero?: boolean;
  /** Call to action. */
  children?: ReactNode;
}) {
  const Heading = hero ? "h1" : "h2";

  return (
    <section className="relative isolate overflow-hidden bg-deep-sea text-sand">
      <Image
        src={image}
        alt={alt}
        fill
        priority={hero}
        sizes="100vw"
        className="-z-10 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-deep-sea/60 sm:bg-transparent sm:bg-linear-to-r sm:from-deep-sea sm:via-deep-sea/70 sm:to-deep-sea/10" />
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-deep-sea/90 via-deep-sea/30 to-transparent" />
      <Stagger
        immediate={hero}
        className={`shell flex flex-col justify-end py-14 sm:py-20 ${
          hero ? "min-h-[min(80svh,48rem)]" : "min-h-[min(70svh,40rem)]"
        }`}
      >
        <StaggerItem>
          <p className="eyebrow text-sky-blue">{eyebrow}</p>
        </StaggerItem>
        <StaggerItem>
          <Heading
            className={`mt-4 max-w-5xl ${hero ? "headline-xl" : "headline-lg"}`}
          >
            {title} <span className="text-sun-yellow">{titleAccent}</span>
          </Heading>
        </StaggerItem>
        <StaggerItem>
          <p className="mt-6 max-w-xl text-lg text-sand/90">{body}</p>
        </StaggerItem>
        {children && <StaggerItem className="mt-8">{children}</StaggerItem>}
      </Stagger>
    </section>
  );
}
