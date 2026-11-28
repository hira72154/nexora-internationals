"use client";

import { useEffect, useRef } from "react";
import { ArrowDown, ArrowRight, Compass, ShieldCheck } from "lucide-react";
import { HeroCanvas } from "@/components/3d/HeroCanvas";
import { CursorParallaxFrame } from "@/components/ui/CursorParallaxFrame";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SITE_CONFIG } from "@/data/company";
import { getGsap, prefersReducedMotion } from "@/lib/gsap";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const glowTopRef = useRef<HTMLDivElement>(null);
  const glowBottomRef = useRef<HTMLDivElement>(null);
  const visualWrapRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReducedMotion()) return;

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      // Staggered Hero Entrance
      gsap.fromTo(
        "[data-hero-animate]",
        { opacity: 0, y: 26 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform",
        }
      );

      if (visualWrapRef.current) {
        gsap.fromTo(
          visualWrapRef.current,
          { opacity: 0, scale: 0.94, y: 20 },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 1.05,
            delay: 0.18,
            ease: "power3.out",
            clearProps: "transform",
          }
        );

        // Scroll-linked Hero depth parallax
        gsap.to(visualWrapRef.current, {
          y: -44,
          scale: 0.97,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: "bottom top",
            scrub: 0.9,
          },
        });
      }

      if (glowTopRef.current) {
        gsap.to(glowTopRef.current, {
          y: 90,
          x: -30,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: "bottom top",
            scrub: 1,
          },
        });
      }

      if (glowBottomRef.current) {
        gsap.to(glowBottomRef.current, {
          y: -70,
          x: 24,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: "bottom top",
            scrub: 1,
          },
        });
      }

      if (scrollIndicatorRef.current) {
        gsap.to(scrollIndicatorRef.current, {
          opacity: 0,
          y: 12,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: "25% top",
            scrub: true,
          },
        });
      }
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[calc(100vh-5rem)] items-center overflow-hidden nx-grid-backdrop"
    >
      {/* Subtle Radial Atmospheric Depth with Scroll Parallax */}
      <div
        ref={glowTopRef}
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-[540px] w-[540px] rounded-full bg-[#155799]/10 blur-3xl dark:bg-sky-500/10 will-change-transform"
      />
      <div
        ref={glowBottomRef}
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-[420px] w-[420px] rounded-full bg-sky-300/20 blur-3xl dark:bg-blue-900/20 will-change-transform"
      />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8 lg:py-20">
        {/* Left Copy */}
        <div className="lg:col-span-6">
          <div
            data-hero-animate
            className="inline-flex items-center gap-2.5 rounded-full border border-[#155799]/20 bg-white/80 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-[#155799] shadow-sm backdrop-blur-md dark:border-sky-400/25 dark:bg-[#0b162c]/80 dark:text-sky-300"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-nexora-pulse absolute inline-flex h-full w-full rounded-full bg-[#155799] dark:bg-sky-400" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#155799] dark:bg-sky-400" />
            </span>
            <span>{SITE_CONFIG.tagline}</span>
          </div>

          <h1
            data-hero-animate
            className="mt-6 text-4xl font-semibold leading-[1.08] tracking-tight text-[#0b192c] dark:text-slate-50 sm:text-5xl lg:text-[3.55rem]"
          >
            Engineering Resilient Digital Foundations for{" "}
            <span className="text-[#155799] dark:text-sky-400">
              Global Enterprises
            </span>
          </h1>

          <p
            data-hero-animate
            className="mt-6 max-w-xl text-base leading-relaxed text-[#425975] dark:text-slate-300 sm:text-lg"
          >
            <strong>{SITE_CONFIG.name}</strong> architects modern web platforms,
            scalable software infrastructure, and interactive digital systems built
            with precision, security, and international engineering discipline.
          </p>

          <div data-hero-animate className="mt-9 flex flex-wrap items-center gap-4">
            <MagneticButton href="/contact" variant="primary" size="lg">
              <span>Initiate a Project</span>
              <ArrowRight className="h-4 w-4" />
            </MagneticButton>
            <MagneticButton href="/services" variant="secondary" size="lg">
              <span>Explore Capabilities</span>
            </MagneticButton>
          </div>

          {/* Architectural Trust Highlights */}
          <div
            data-hero-animate
            className="mt-12 grid max-w-xl grid-cols-1 gap-4 border-t border-[#155799]/15 pt-7 dark:border-sky-400/15 sm:grid-cols-2"
          >
            <div className="flex items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#155799]/10 text-[#155799] dark:bg-sky-400/10 dark:text-sky-300">
                <ShieldCheck className="h-4.5 w-4.5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#0b192c] dark:text-slate-100">
                  Security-First Delivery
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-[#425975] dark:text-slate-400">
                  Typed boundaries, schema validation &amp; hardened cloud posture.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#155799]/10 text-[#155799] dark:bg-sky-400/10 dark:text-sky-300">
                <Compass className="h-4.5 w-4.5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#0b192c] dark:text-slate-100">
                  International Standards
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-[#425975] dark:text-slate-400">
                  Accessible, SEO-engineered platforms tuned for Core Web Vitals.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Interactive 3D Centerpiece with Cursor Parallax */}
        <div ref={visualWrapRef} className="relative lg:col-span-6 will-change-transform">
          <CursorParallaxFrame intensity={7}>
            <div className="nx-glass relative mx-auto aspect-square w-full max-w-[500px] overflow-hidden rounded-3xl p-4 sm:p-6">
              <div className="pointer-events-none absolute left-5 top-5 z-10 flex items-center gap-2 rounded-full border border-[#155799]/20 bg-white/75 px-3 py-1 text-[11px] font-medium text-[#0b192c] backdrop-blur-md dark:border-sky-400/20 dark:bg-[#050b18]/75 dark:text-sky-200">
                <span className="h-1.5 w-1.5 rounded-full bg-[#155799] dark:bg-sky-400" />
                <span className="font-mono-tech">NEXORA // 3D CORE</span>
              </div>

              <div className="h-full w-full">
                <HeroCanvas />
              </div>

              <div className="pointer-events-none absolute bottom-5 inset-x-5 z-10 flex items-center justify-between text-[11px] text-[#425975] dark:text-slate-400">
                <span className="font-mono-tech uppercase tracking-wider">
                  Interactive WebGL Lattice
                </span>
                <span className="font-mono-tech">Move cursor to orbit</span>
              </div>
            </div>
          </CursorParallaxFrame>
        </div>
      </div>

      {/* Scroll Indicator */}
      <a
        ref={scrollIndicatorRef}
        href="#company-intro"
        aria-label="Scroll to company introduction"
        className="group absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs font-medium text-[#425975] transition-colors hover:text-[#155799] dark:text-slate-400 dark:hover:text-sky-300 md:flex"
      >
        <span className="font-mono-tech uppercase tracking-[0.22em]">Scroll</span>
        <span className="relative h-8 w-[1px] overflow-hidden bg-[#155799]/25 dark:bg-sky-400/25">
          <span className="animate-nexora-scroll-line absolute inset-x-0 top-0 h-1/2 w-full bg-[#155799] dark:bg-sky-400" />
        </span>
        <ArrowDown className="h-3.5 w-3.5 transition-transform group-hover:translate-y-0.5" />
      </a>
    </section>
  );
}
