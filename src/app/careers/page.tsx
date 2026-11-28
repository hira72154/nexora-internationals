import type { Metadata } from "next";
import { ArrowRight, Briefcase, CheckCircle2, MapPin } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { GlassCard } from "@/components/ui/GlassCard";
import { TiltCard } from "@/components/ui/TiltCard";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { ScrollStackList } from "@/components/animations/ScrollStackList";
import { CAREERS_CULTURE_PILLARS, CAREER_ROLES } from "@/data/careers";
import { SITE_CONFIG } from "@/data/company";
import { createPageMetadata, getBreadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Careers",
  description:
    "Explore engineering and design talent tracks at Nexora Internationals. Learn about our culture of craft, clarity, and international collaboration.",
  path: "/careers",
});

export default function CareersPage() {
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Careers", path: "/careers" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="border-b border-[#155799]/10 py-16 nx-grid-backdrop dark:border-sky-400/10 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Careers" }]} />
          <ScrollReveal variant="heading" className="max-w-3xl">
            <p className="font-mono-tech text-xs uppercase tracking-widest text-[#155799] dark:text-sky-400">
              Talent &amp; Culture
            </p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight text-[#0b192c] dark:text-slate-50 sm:text-5xl">
              Build Enduring Technology with {SITE_CONFIG.name}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#425975] dark:text-slate-300 sm:text-lg">
              We welcome thoughtful engineers, architects, and designers who value
              clean abstractions, honest collaboration, and international standards.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="How We Work"
            title="An Environment Designed for Deep Engineering Work"
          />

          <ScrollReveal staggerChildren className="mt-12 grid gap-6 md:grid-cols-3">
            {CAREERS_CULTURE_PILLARS.map((pillar) => (
              <TiltCard key={pillar.title} maxTilt={6} className="p-7">
                <h2 className="text-xl font-semibold text-[#0b192c] dark:text-slate-50">
                  {pillar.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#425975] dark:text-slate-300">
                  {pillar.description}
                </p>
              </TiltCard>
            ))}
          </ScrollReveal>
        </div>
      </section>

      <section className="border-t border-[#155799]/10 bg-[#eaf2fb]/60 py-16 dark:border-sky-400/10 dark:bg-[#071124]/60 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Talent Tracks"
            title="Expressions of Interest & Editable Role Profiles"
            description="These structured role tracks can be updated with live open requisitions in src/data/careers.ts as hiring windows open."
          />

          <ScrollStackList className="mt-12 space-y-6">
            {CAREER_ROLES.map((role) => (
              <GlassCard key={role.id} className="p-7 sm:p-9">
                <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
                  <div className="max-w-3xl">
                    <div className="flex flex-wrap items-center gap-3 text-xs text-[#425975] dark:text-slate-400">
                      <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#155799]/10 px-2.5 py-1 font-medium text-[#155799] dark:bg-sky-400/15 dark:text-sky-300">
                        <Briefcase className="h-3.5 w-3.5" />
                        {role.department}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5" />
                        {role.location}
                      </span>
                      <span className="font-mono-tech">{role.type}</span>
                    </div>

                    <h3 className="mt-4 text-2xl font-semibold text-[#0b192c] dark:text-slate-50">
                      {role.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#425975] dark:text-slate-300 sm:text-base">
                      {role.summary}
                    </p>

                    <div className="mt-6 grid gap-6 sm:grid-cols-2">
                      <div>
                        <h4 className="text-xs font-semibold uppercase tracking-wider text-[#0b192c] dark:text-slate-200">
                          Focus Areas
                        </h4>
                        <ul className="mt-2.5 space-y-2">
                          {role.responsibilities.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-xs text-[#425975] dark:text-slate-300 sm:text-sm"
                            >
                              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#155799] dark:text-sky-400" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="text-xs font-semibold uppercase tracking-wider text-[#0b192c] dark:text-slate-200">
                          Core Foundations
                        </h4>
                        <ul className="mt-2.5 space-y-2">
                          {role.requirements.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-xs text-[#425975] dark:text-slate-300 sm:text-sm"
                            >
                              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#155799] dark:text-sky-400" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="shrink-0">
                    <MagneticButton
                      href={`/contact?subject=${encodeURIComponent(`Talent Inquiry: ${role.title}`)}`}
                      variant="primary"
                    >
                      <span>Submit Profile</span>
                      <ArrowRight className="h-4 w-4" />
                    </MagneticButton>
                  </div>
                </div>
              </GlassCard>
            ))}
          </ScrollStackList>
        </div>
      </section>
    </>
  );
}
