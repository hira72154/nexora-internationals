import type { Metadata } from "next";
import { Eye, ShieldCheck, Target } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { CursorParallaxFrame } from "@/components/ui/CursorParallaxFrame";
import { GlassCard } from "@/components/ui/GlassCard";
import { TiltCard } from "@/components/ui/TiltCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { ScrollStackList } from "@/components/animations/ScrollStackList";
import { TechLatticeCanvas } from "@/components/3d/TechLatticeCanvas";
import { CtaSection } from "@/components/sections/CtaSection";
import { ABOUT_STORY_STAGES, CORE_VALUES, SITE_CONFIG } from "@/data/company";
import { createPageMetadata, getBreadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "About Us",
  description:
    "Discover Nexora Internationals' vision, mission, core engineering values, and disciplined delivery methodology.",
  path: "/about",
});

export default function AboutPage() {
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* Hero Header */}
      <section className="relative overflow-hidden border-b border-[#155799]/10 py-16 nx-grid-backdrop dark:border-sky-400/10 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "About Us" }]} />

          <div className="grid items-center gap-12 lg:grid-cols-12">
            <ScrollReveal variant="heading" className="lg:col-span-7">
              <p className="font-mono-tech text-xs uppercase tracking-widest text-[#155799] dark:text-sky-400">
                About {SITE_CONFIG.name}
              </p>
              <h1 className="mt-3 text-4xl font-semibold tracking-tight text-[#0b192c] dark:text-slate-50 sm:text-5xl">
                Architecting the Next Era of Enterprise Growth &amp; Innovation
              </h1>
              <p className="mt-5 text-base leading-relaxed text-[#425975] dark:text-slate-300 sm:text-lg">
                {SITE_CONFIG.name} is an international technology partner focused on
                engineering dependable software platforms, scalable cloud foundations,
                and clean interactive experiences for ambitious organizations.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.12} variant="scale" className="lg:col-span-5">
              <CursorParallaxFrame intensity={7}>
                <GlassCard hoverEffect={false} className="p-8 text-center">
                  <BrandLogo size="lg" linkToHome={false} />
                  <p className="mt-5 text-sm text-[#425975] dark:text-slate-300">
                    Our visual mark reflects forward momentum, precision targeting, and
                    structural clarity across every engagement.
                  </p>
                </GlassCard>
              </CursorParallaxFrame>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal staggerChildren className="grid gap-7 md:grid-cols-2">
            <TiltCard maxTilt={5.5} className="p-8 sm:p-10">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#155799]/10 text-[#155799] dark:bg-sky-400/15 dark:text-sky-300">
                <Eye className="h-5 w-5" />
              </div>
              <h2 className="mt-5 text-2xl font-semibold text-[#0b192c] dark:text-slate-50">
                Our Vision
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#425975] dark:text-slate-300">
                To set an international benchmark for clarity, resilience, and craft in
                corporate technology—building digital ecosystems that empower global
                organizations to operate and innovate without technical friction.
              </p>
            </TiltCard>

            <TiltCard maxTilt={5.5} className="p-8 sm:p-10">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#155799]/10 text-[#155799] dark:bg-sky-400/15 dark:text-sky-300">
                <Target className="h-5 w-5" />
              </div>
              <h2 className="mt-5 text-2xl font-semibold text-[#0b192c] dark:text-slate-50">
                Our Mission
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#425975] dark:text-slate-300">
                To deliver modular, security-conscious, and high-performing digital
                systems through rigorous architecture, transparent partnership, and
                purposeful application of modern engineering tools.
              </p>
            </TiltCard>
          </ScrollReveal>
        </div>
      </section>

      {/* Core Values */}
      <section className="border-y border-[#155799]/10 bg-[#eaf2fb]/60 py-20 dark:border-sky-400/10 dark:bg-[#071124]/60 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Core Values"
            title="Principles That Govern Every Decision"
            description="Our culture prioritizes engineering honesty, durable design choices, and measurable client readiness."
          />

          <ScrollReveal staggerChildren className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_VALUES.map((val, idx) => (
              <TiltCard key={val.title} maxTilt={6} className="p-6">
                <span className="font-mono-tech text-xs font-semibold text-[#155799] dark:text-sky-400">
                  0{idx + 1}
                </span>
                <h3 className="mt-3 text-lg font-semibold text-[#0b192c] dark:text-slate-50">
                  {val.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#425975] dark:text-slate-300">
                  {val.description}
                </p>
              </TiltCard>
            ))}
          </ScrollReveal>
        </div>
      </section>

      {/* Delivery Philosophy & Interactive Storytelling Timeline */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <SectionHeader
                eyebrow="How We Deliver"
                title="From Discovery to Global Production Readiness"
                description="A deterministic four-stage engineering lifecycle designed to minimize surprises and preserve architectural integrity."
              />
              <ScrollReveal delay={0.12} variant="scale" className="mt-8">
                <CursorParallaxFrame intensity={8}>
                  <div className="nx-glass aspect-square max-w-[360px] overflow-hidden rounded-3xl p-4">
                    <TechLatticeCanvas />
                  </div>
                </CursorParallaxFrame>
              </ScrollReveal>
            </div>

            <ScrollStackList className="space-y-5 lg:col-span-7">
              {ABOUT_STORY_STAGES.map((stage, idx) => (
                <GlassCard key={stage.phase} className="p-6 sm:p-7">
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono-tech rounded-lg bg-[#155799]/10 px-2.5 py-1 text-xs font-semibold text-[#155799] dark:bg-sky-400/15 dark:text-sky-300">
                      STAGE 0{idx + 1}
                    </span>
                    <span className="text-xs font-medium uppercase tracking-wider text-[#425975] dark:text-slate-400">
                      {stage.phase}
                    </span>
                  </div>
                  <h3 className="mt-4 text-xl font-semibold text-[#0b192c] dark:text-slate-50">
                    {stage.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#425975] dark:text-slate-300 sm:text-base">
                    {stage.summary}
                  </p>
                </GlassCard>
              ))}

              <GlassCard hoverEffect={false} className="p-6 sm:p-7">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#155799]/10 text-[#155799] dark:bg-sky-400/15 dark:text-sky-300">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-[#0b192c] dark:text-slate-50">
                      What Makes Nexora Different
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#425975] dark:text-slate-300">
                      We never separate visual polish from foundational engineering.
                      Performance budgets, accessibility semantics, security boundaries,
                      and SEO architecture are treated as first-class requirements from
                      sprint one.
                    </p>
                  </div>
                </div>
              </GlassCard>
            </ScrollStackList>
          </div>
        </div>
      </section>

      <CtaSection
        title="Partner with an engineering team built for international rigor"
        description="Tell us about your platform goals, technical roadmap, or modernization priorities."
      />
    </>
  );
}
