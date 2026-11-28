"use client";

import React, { useEffect, useRef } from "react";
import { getGsap, prefersReducedMotion } from "@/lib/gsap";
import { cn } from "@/lib/utils";

interface ScrollStackListProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Applies smooth GSAP ScrollTrigger depth-stacking and reveal choreography
 * to sequential service or milestone cards as they enter the viewport.
 */
export function ScrollStackList({ children, className }: ScrollStackListProps) {
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = listRef.current;
    if (!el || prefersReducedMotion()) return;

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>(":scope > *", el);
      cards.forEach((card) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 42, scale: 0.96 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.85,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: card,
              start: "top 88%",
              once: true,
            },
          }
        );
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={listRef} className={cn(className)}>
      {children}
    </div>
  );
}
