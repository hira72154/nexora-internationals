"use client";

import { useEffect, useRef } from "react";
import { getGsap, prefersReducedMotion } from "@/lib/gsap";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: SectionHeaderProps) {
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = headerRef.current;
    if (!el || prefersReducedMotion()) return;

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      const items = el.querySelectorAll("[data-header-reveal]");
      gsap.fromTo(
        items,
        { opacity: 0, y: 22 },
        {
          opacity: 1,
          y: 0,
          duration: 0.78,
          stagger: 0.09,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={headerRef}
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      <div
        data-header-reveal
        className={cn(
          "mb-3 inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-medium uppercase tracking-widest",
          "border-[#155799]/20 bg-[#155799]/5 text-[#155799]",
          "dark:border-sky-400/20 dark:bg-sky-400/10 dark:text-sky-300"
        )}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#155799] dark:bg-sky-400" />
        <span>{eyebrow}</span>
      </div>
      <h2
        data-header-reveal
        className="text-3xl font-semibold tracking-tight text-[#0b192c] dark:text-slate-50 sm:text-4xl lg:text-[2.6rem] lg:leading-[1.14]"
      >
        {title}
      </h2>
      {description && (
        <p
          data-header-reveal
          className="mt-4 text-base leading-relaxed text-[#425975] dark:text-slate-300 sm:text-lg"
        >
          {description}
        </p>
      )}
    </div>
  );
}
