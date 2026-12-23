"use client";

import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";

// Illustrative club figures — confirm and update with the real numbers. Labels
// are localized and passed in (in matching order) from the dictionary.
const figures: { value: number; suffix?: string }[] = [
  { value: 100, suffix: "+" },
  { value: 38, suffix: "+" },
  { value: 1200, suffix: "+" },
  { value: 11 },
];

const DURATION_MS = 1600;

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

export function StatCounters({
  locale,
  stats,
}: {
  locale: Locale;
  stats: Dictionary["stats"];
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const [values, setValues] = useState<number[]>(() => figures.map(() => 0));

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const finalValues = figures.map((figure) => figure.value);
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let frame = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        observer.disconnect();

        // Reduced motion: jump straight to the final figures, no count-up.
        if (prefersReducedMotion) {
          setValues(finalValues);
          return;
        }

        const start = performance.now();
        const tick = (now: number) => {
          const progress = Math.min((now - start) / DURATION_MS, 1);
          const eased = easeOutCubic(progress);
          setValues(finalValues.map((value) => Math.round(value * eased)));
          if (progress < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.3 }
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section ref={sectionRef} className="bg-deep-sea text-sand">
      <div className="shell py-16 sm:py-24">
        <h2 className="headline-lg">
          {stats.heading}{" "}
          <span className="text-sun-yellow">{stats.headingAccent}</span>
        </h2>
        <dl className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-8 lg:grid-cols-4">
          {figures.map((figure, index) => (
            <div key={stats.labels[index]} className="border-t border-sand/20 pt-4">
              <dd className="headline-xl text-sky-blue tabular-nums">
                {values[index].toLocaleString(locale)}
                {figure.suffix}
              </dd>
              <dt className="mt-2 text-sm font-medium text-sand/80 sm:text-base">
                {stats.labels[index]}
              </dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
