"use client";

import React, { useEffect, useRef } from "react";
import { getGsap, prefersReducedMotion } from "@/lib/gsap";
import { cn } from "@/lib/utils";

interface ParallaxElementProps {
  children: React.ReactNode;
  className?: string;
  yOffset?: number;
  scaleFrom?: number;
  scaleTo?: number;
}

export function ParallaxElement({
  children,
  className,
  yOffset = 36,
  scaleFrom = 1,
  scaleTo = 1,
}: ParallaxElementProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { y: -yOffset * 0.45, scale: scaleFrom },
        {
          y: yOffset * 0.45,
          scale: scaleTo,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.85,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [yOffset, scaleFrom, scaleTo]);

  return (
    <div ref={ref} className={cn("will-change-transform", className)}>
      {children}
    </div>
  );
}
