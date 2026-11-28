"use client";

import React, { useEffect, useRef } from "react";
import { getGsap, prefersReducedMotion } from "@/lib/gsap";
import { cn } from "@/lib/utils";

export type RevealVariant = "up" | "heading" | "image" | "scale";

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  staggerChildren?: boolean;
  variant?: RevealVariant;
}

export function ScrollReveal({
  children,
  className,
  delay = 0,
  y = 26,
  staggerChildren = false,
  variant = "up",
}: ScrollRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || prefersReducedMotion()) return;

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      const targets = staggerChildren ? Array.from(el.children) : el;
      if (staggerChildren && Array.isArray(targets) && targets.length === 0) return;

      const fromVars: gsap.TweenVars = { opacity: 0 };
      const toVars: gsap.TweenVars = {
        opacity: 1,
        duration: 0.82,
        delay,
        stagger: staggerChildren ? 0.1 : 0,
        ease: "power3.out",
        clearProps: "transform,clipPath",
        scrollTrigger: {
          trigger: el,
          start: "top 90%",
          once: true,
        },
      };

      if (variant === "heading") {
        fromVars.y = 24;
        fromVars.clipPath = "inset(0 0 18% 0)";
        toVars.y = 0;
        toVars.clipPath = "inset(0 0 0% 0)";
        toVars.duration = 0.85;
      } else if (variant === "image") {
        fromVars.scale = 1.05;
        fromVars.y = 18;
        fromVars.clipPath = "inset(6% 0 6% 0 round 20px)";
        toVars.scale = 1;
        toVars.y = 0;
        toVars.clipPath = "inset(0% 0 0% 0 round 20px)";
        toVars.duration = 0.95;
      } else if (variant === "scale") {
        fromVars.scale = 0.95;
        fromVars.y = 16;
        toVars.scale = 1;
        toVars.y = 0;
      } else {
        fromVars.y = y;
        toVars.y = 0;
      }

      gsap.fromTo(targets, fromVars, toVars);
    }, el);

    return () => ctx.revert();
  }, [delay, y, staggerChildren, variant]);

  return (
    <div ref={containerRef} className={cn(className)}>
      {children}
    </div>
  );
}
