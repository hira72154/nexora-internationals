import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Layers, Shield, Sparkles } from "lucide-react";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { CtaSection } from "@/components/sections/CtaSection";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { PinnedStorySection } from "@/components/animations/PinnedStorySection";
import { SwappingCardDeck } from "@/components/animations/SwappingCardDeck";
import { TechLatticeCanvas } from "@/components/3d/TechLatticeCanvas";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { CursorParallaxFrame } from "@/components/ui/CursorParallaxFrame";
import { GlassCard } from "@/components/ui/GlassCard";
import { TiltCard } from "@/components/ui/TiltCard";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SectionHeader } from "@/components/ui/SectionHeader";
import {
  CORPORATE_PILLARS,
  ENGINEERING_STACK_GROUPS,
  SITE_CONFIG,
} from "@/data/company";
import { SERVICES_DATA } from "@/data/services";
import { PROJECTS_DATA } from "@/data/projects";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: SITE_CONFIG.tagline,
  description:
    "Nexora Internationals delivers resilient enterprise web platforms, cloud architectures, and interactive digital engineering built for international standards.",
  path: "/",
});

export default function HomePage() {
  const featuredProjects = PROJECTS_DATA.filter((p) => p.featured);

  return (
    <>
      {/* 1. Full-Screen Interactive Hero */}
      <HeroSection />

      {/* 2. Company Introduction */}
      <section id="company-intro" className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionHeader
                eyebrow="Corporate Identity"
                title="Built for organizations demanding clarity, durability, and international execution."
                description={`${SITE_CONFIG.name} unites disciplined systems engineering with refined digital experience design—empowering modern enterprises to scale across borders with confidence.`}
              />
              <ScrollReveal staggerChildren className="mt-8 grid gap-4 sm:grid-cols-2">
                <TiltCard maxTilt={6} className="p-5">
                  <div className="flex items-center gap-2.5 text-sm font-semibold text-[#0b192c] dark:text-slate-100">
                    <Layers className="h-4.5 w-4.5 text-[#155799] dark:text-sky-400" />
                    <span>Cohesive Architecture</span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#425975] dark:text-slate-300">
                    Clean modular boundaries from user-facing interfaces down to API
                    schemas and cloud topology.
                  </p>
                </TiltCard>
                <TiltCard maxTilt={6} className="p-5">
                  <div className="flex items-center gap-2.5 text-sm font-semibold text-[#0b192c] dark:text-slate-100">
                    <Shield className="h-4.5 w-4.5 text-[#155799] dark:text-sky-400" />
                    <span>Governance by Design</span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#425975] dark:text-slate-300">
                    Privacy-aware workflows, strict validation, and verifiable
                    production quality standards.
                  </p>
                </TiltCard>
              </ScrollReveal>
              <ScrollReveal delay={0.14} className="mt-8">
                <MagneticButton href="/about" variant="secondary">
                  <span>About Nexora Internationals</span>
                  <ArrowRight className="h-4 w-4" />
                </MagneticButton>
              </ScrollReveal>
            </div>

            <ScrollReveal delay={0.12} variant="scale" className="lg:col-span-5">
              <CursorParallaxFrame intensity={7}>
                <GlassCard hoverEffect={false} className="p-8 sm:p-10">
                  <div className="flex flex-col items-center text-center">
                    <BrandLogo size="lg" linkToHome={false} />
                    <p className="font-mono-tech mt-6 text-xs uppercase tracking-[0.2em] text-[#155799] dark:text-sky-400">
                      Official Brand Mark
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#425975] dark:text-slate-300">
                      Guided by our foundational commitment—
                      <span className="font-medium text-[#0b192c] dark:text-slate-100">
                        “{SITE_CONFIG.tagline}”
                      </span>
                      —we engineer digital foundations that remain dependable long after
                      launch.
                    </p>
                  </div>
                </GlassCard>
              </CursorParallaxFrame>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 3. Services Preview with Scroll-Triggered & Interactive Swapping / Stacking Cards */}
      <section className="border-y border-[#155799]/10 bg-[#eaf2fb]/60 py-20 dark:border-sky-400/10 dark:bg-[#071124]/60 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeader
              eyebrow="Capabilities"
              title="Modular Engineering & Digital Services"
              description="Explore our configurable enterprise service tracks. Scroll or select any track to cycle through the stacked capability cards."
            />
            <ScrollReveal delay={0.1}>
              <MagneticButton href="/services" variant="secondary">
                <span>View All Services</span>
                <ArrowRight className="h-4 w-4" />
              </MagneticButton>
            </ScrollReveal>
          </div>

          <ScrollReveal delay={0.08} className="mt-14">
            <SwappingCardDeck items={SERVICES_DATA} />
          </ScrollReveal>
        </div>
      </section>

      {/* 4. Featured Projects */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeader
              eyebrow="Portfolio Blueprints"
              title="Architectural Case Study Showcase"
              description="Structured reference engagements illustrating how Nexora Internationals approaches enterprise platforms, cloud meshes, and core modernization."
            />
            <ScrollReveal delay={0.1}>
              <MagneticButton href="/projects" variant="secondary">
                <span>All Case Studies</span>
                <ArrowRight className="h-4 w-4" />
              </MagneticButton>
            </ScrollReveal>
          </div>

          <ScrollReveal
            staggerChildren
            variant="scale"
            className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3"
          >
            {featuredProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </ScrollReveal>
        </div>
      </section>

      {/* 5. Why Choose Nexora (Scroll-Driven Pinned Storytelling) */}
      <section className="border-y border-[#155799]/10 bg-[#eaf2fb]/60 py-20 dark:border-sky-400/10 dark:bg-[#071124]/60 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <PinnedStorySection
            eyebrow="Why Choose Nexora"
            title="Four Pillars of International Engineering Discipline"
            description="Instead of chasing superficial trends or inflated vanity metrics, Nexora Internationals grounds every engagement in verifiable architectural principles."
            items={CORPORATE_PILLARS}
          />
        </div>
      </section>

      {/* 6. Technology & Engineering Standards */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <ScrollReveal variant="scale" className="lg:col-span-5">
              <CursorParallaxFrame intensity={8}>
                <GlassCard hoverEffect={false} className="relative aspect-square overflow-hidden p-6">
                  <div className="pointer-events-none absolute left-5 top-5 z-10 inline-flex items-center gap-2 rounded-full border border-[#155799]/20 bg-white/80 px-3 py-1 text-[11px] font-medium text-[#155799] backdrop-blur-md dark:border-sky-400/20 dark:bg-[#050b18]/80 dark:text-sky-300">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span className="font-mono-tech">SYSTEMS LATTICE</span>
                  </div>
                  <TechLatticeCanvas />
                </GlassCard>
              </CursorParallaxFrame>
            </ScrollReveal>

            <div className="lg:col-span-7">
              <SectionHeader
                eyebrow="Technology & Expertise"
                title="Modern Web, Cloud & Interactive Engineering Stack"
                description="We select proven, strongly typed technologies that balance developer velocity, runtime speed, and long-term maintainability."
              />

              <ScrollReveal staggerChildren className="mt-8 grid gap-5 sm:grid-cols-3">
                {ENGINEERING_STACK_GROUPS.map((group) => (
                  <TiltCard key={group.category} maxTilt={6} className="p-5">
                    <h3 className="text-sm font-semibold text-[#0b192c] dark:text-slate-100">
                      {group.category}
                    </h3>
                    <ul className="mt-4 space-y-2">
                      {group.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2 text-xs text-[#425975] dark:text-slate-300"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#155799] dark:text-sky-400" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </TiltCard>
                ))}
              </ScrollReveal>

              <ScrollReveal delay={0.14} className="mt-8 flex flex-wrap items-center gap-4 text-sm">
                <Link
                  href="/faq"
                  className="font-medium text-[#155799] underline-offset-4 hover:underline dark:text-sky-300"
                >
                  Read technical &amp; delivery FAQs
                </Link>
                <span className="text-[#425975]/40 dark:text-slate-600">•</span>
                <Link
                  href="/careers"
                  className="font-medium text-[#155799] underline-offset-4 hover:underline dark:text-sky-300"
                >
                  Explore engineering talent tracks
                </Link>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Final Corporate CTA */}
      <CtaSection />
    </>
  );
}
