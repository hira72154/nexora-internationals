"use client";

import { useEffect, useRef, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { getGsap, prefersReducedMotion } from "@/lib/gsap";
import type { PillarItem } from "@/types";
import { cn } from "@/lib/utils";

interface PinnedStorySectionProps {
  eyebrow: string;
  title: string;
  description: string;
  items: PillarItem[];
}

export function PinnedStorySection({
  eyebrow,
  title,
  description,
  items,
}: PinnedStorySectionProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper || prefersReducedMotion()) return;

    const { gsap, ScrollTrigger } = getGsap();
    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-story-step]", wrapper);

      // Animate each card's entrance and subtle focus scale across breakpoints
      cards.forEach((card, idx) => {
        gsap.fromTo(
          card,
          { opacity: 0.35, y: 36, scale: 0.96 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.75,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: card,
              start: "top 82%",
              end: "top 40%",
              scrub: 0.6,
            },
          }
        );

        ScrollTrigger.create({
          trigger: card,
          start: "top 58%",
          end: "bottom 42%",
          onEnter: () => setActiveIndex(idx),
          onEnterBack: () => setActiveIndex(idx),
        });
      });

      // Desktop vertical progress rail scrub
      mm.add("(min-width: 1024px)", () => {
        if (progressBarRef.current) {
          gsap.fromTo(
            progressBarRef.current,
            { scaleY: 0.08, transformOrigin: "top center" },
            {
              scaleY: 1,
              ease: "none",
              scrollTrigger: {
                trigger: wrapper,
                start: "top 35%",
                end: "bottom 65%",
                scrub: 0.35,
              },
            }
          );
        }
      });
    }, wrapper);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, [items.length]);

  return (
    <div ref={wrapperRef} className="relative grid gap-10 lg:grid-cols-12 lg:gap-12">
      {/* Pinned Left Column */}
      <div className="lg:col-span-5">
        <div className="lg:sticky lg:top-28">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#155799]/20 bg-[#155799]/5 px-3.5 py-1 text-xs font-medium uppercase tracking-widest text-[#155799] dark:border-sky-400/20 dark:bg-sky-400/10 dark:text-sky-300">
            <span className="h-1.5 w-1.5 rounded-full bg-[#155799] dark:bg-sky-400" />
            <span>{eyebrow}</span>
          </div>
          <h2 className="text-3xl font-semibold tracking-tight text-[#0b192c] dark:text-slate-50 sm:text-4xl">
            {title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#425975] dark:text-slate-300">
            {description}
          </p>

          <div className="relative mt-8 hidden pl-5 lg:block">
            {/* Scroll-Scrubbed Progress Track */}
            <div
              aria-hidden="true"
              className="absolute bottom-2 left-0 top-2 w-[2px] rounded-full bg-[#155799]/15 dark:bg-sky-400/15"
            >
              <div
                ref={progressBarRef}
                className="h-full w-full origin-top rounded-full bg-[#155799] dark:bg-sky-400"
              />
            </div>

            <div className="space-y-2.5">
              {items.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActiveIndex(idx);
                      const target = wrapperRef.current?.querySelectorAll(
                        "[data-story-step]"
                      )[idx];
                      target?.scrollIntoView({ behavior: "smooth", block: "center" });
                    }}
                    className={cn(
                      "flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left transition-all duration-300",
                      isActive
                        ? "border-[#155799]/40 bg-white/90 shadow-md dark:border-sky-400/40 dark:bg-[#0f1d36]/90"
                        : "border-transparent bg-transparent opacity-65 hover:opacity-100"
                    )}
                  >
                    <span className="font-mono-tech text-xs font-semibold text-[#155799] dark:text-sky-400">
                      {item.step}
                    </span>
                    <span className="text-sm font-medium text-[#0b192c] dark:text-slate-100">
                      {item.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Right Column Stacking Narrative Cards */}
      <div className="space-y-6 lg:col-span-7">
        {items.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <article
              key={item.id}
              data-story-step={idx}
              onMouseEnter={() => setActiveIndex(idx)}
              className={cn(
                "nx-glass rounded-2xl p-7 transition-all duration-300 sm:p-8",
                isActive
                  ? "border-[#155799]/45 shadow-xl dark:border-sky-400/45"
                  : "opacity-90 hover:opacity-100"
              )}
            >
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono-tech rounded-lg bg-[#155799]/10 px-2.5 py-1 text-xs font-semibold text-[#155799] dark:bg-sky-400/15 dark:text-sky-300">
                  PILLAR {item.step}
                </span>
                <span className="text-xs font-medium uppercase tracking-wider text-[#425975] dark:text-slate-400">
                  {item.subtitle}
                </span>
              </div>
              <h3 className="mt-4 text-xl font-semibold text-[#0b192c] dark:text-slate-50 sm:text-2xl">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#425975] dark:text-slate-300 sm:text-base">
                {item.description}
              </p>
              <ul className="mt-5 grid gap-2.5 sm:grid-cols-3">
                {item.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-2 rounded-xl border border-[#155799]/10 bg-white/55 px-3 py-2.5 text-xs font-medium text-[#0b192c] dark:border-sky-400/10 dark:bg-[#081327]/70 dark:text-slate-200"
                  >
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#155799] dark:text-sky-400" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </div>
  );
}
