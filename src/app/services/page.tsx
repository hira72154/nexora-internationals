import type { Metadata } from "next";
import { ArrowRight, CheckCircle2, Layers } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { TiltCard } from "@/components/ui/TiltCard";
import { GlassCard } from "@/components/ui/GlassCard";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { ScrollStackList } from "@/components/animations/ScrollStackList";
import { ServiceIcon } from "@/components/sections/ServiceIcon";
import { CtaSection } from "@/components/sections/CtaSection";
import { SERVICES_DATA } from "@/data/services";
import { createPageMetadata, getBreadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Services & Capabilities",
  description:
    "Explore Nexora Internationals' modular enterprise technology services, including web platforms, custom software, cloud architecture, and interactive 3D systems.",
  path: "/services",
});

export default function ServicesPage() {
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* Header */}
      <section className="border-b border-[#155799]/10 py-16 nx-grid-backdrop dark:border-sky-400/10 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Services" }]} />
          <ScrollReveal variant="heading" className="max-w-3xl">
            <p className="font-mono-tech text-xs uppercase tracking-widest text-[#155799] dark:text-sky-400">
              Capabilities &amp; Practice Areas
            </p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight text-[#0b192c] dark:text-slate-50 sm:text-5xl">
              Structured Technology Services Built for Enterprise Scale
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#425975] dark:text-slate-300 sm:text-lg">
              Each capability block below is structured as a modular engagement track
              and clearly marked as an editable service template ready to align with
              your organization&apos;s exact requirements.
            </p>
          </ScrollReveal>

          {/* Quick Jump Index */}
          <ScrollReveal staggerChildren className="mt-10 flex flex-wrap gap-2.5">
            {SERVICES_DATA.map((service) => (
              <a
                key={service.id}
                href={`#${service.slug}`}
                className="inline-flex items-center gap-2 rounded-xl border border-[#155799]/20 bg-white/80 px-3.5 py-2 text-xs font-medium text-[#0b192c] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#155799]/45 hover:bg-[#e6f0fa] dark:border-sky-400/20 dark:bg-[#0b162c]/80 dark:text-slate-200 dark:hover:border-sky-400/45 dark:hover:bg-[#132548]"
              >
                <ServiceIcon name={service.iconName} className="h-3.5 w-3.5 text-[#155799] dark:text-sky-400" />
                <span>{service.shortTitle}</span>
              </a>
            ))}
          </ScrollReveal>
        </div>
      </section>

      {/* Detailed Service Cards with Scroll-Triggered Depth Reveal & 3D Tilt */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollStackList className="space-y-10">
            {SERVICES_DATA.map((service) => (
              <article key={service.id} id={service.slug} className="scroll-mt-28">
                <TiltCard maxTilt={4} className="p-7 sm:p-10">
                  <div className="grid gap-8 lg:grid-cols-12">
                    <div className="lg:col-span-7">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#155799]/10 text-[#155799] dark:bg-sky-400/15 dark:text-sky-300">
                          <ServiceIcon name={service.iconName} className="h-5 w-5" />
                        </span>
                        <span className="font-mono-tech text-xs uppercase tracking-widest text-[#155799] dark:text-sky-400">
                          {service.category}
                        </span>
                        {service.isEditableTemplate && (
                          <span className="rounded-md border border-[#155799]/20 bg-[#155799]/5 px-2.5 py-0.5 text-[11px] font-medium text-[#425975] dark:border-sky-400/20 dark:bg-sky-400/10 dark:text-slate-300">
                            Editable Service Template
                          </span>
                        )}
                      </div>

                      <h2 className="mt-5 text-2xl font-semibold text-[#0b192c] dark:text-slate-50 sm:text-3xl">
                        {service.title}
                      </h2>
                      <p className="mt-3 text-sm leading-relaxed text-[#425975] dark:text-slate-300 sm:text-base">
                        {service.description}
                      </p>

                      <div className="mt-6">
                        <h3 className="text-xs font-semibold uppercase tracking-wider text-[#0b192c] dark:text-slate-200">
                          Core Capabilities
                        </h3>
                        <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                          {service.capabilities.map((cap) => (
                            <li
                              key={cap}
                              className="flex items-start gap-2.5 text-sm text-[#425975] dark:text-slate-300"
                            >
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#155799] dark:text-sky-400" />
                              <span>{cap}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="flex flex-col justify-between lg:col-span-5">
                      <GlassCard
                        hoverEffect={false}
                        className="border-[#155799]/15 bg-white/55 p-6 dark:border-sky-400/15 dark:bg-[#071326]/75"
                      >
                        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#155799] dark:text-sky-300">
                          <Layers className="h-4 w-4" />
                          <span>Standard Engagement Deliverables</span>
                        </div>
                        <ul className="mt-4 space-y-3">
                          {service.deliverables.map((del) => (
                            <li
                              key={del}
                              className="rounded-xl border border-[#155799]/10 bg-white/80 px-4 py-3 text-sm font-medium text-[#0b192c] dark:border-sky-400/10 dark:bg-[#0b1c38]/80 dark:text-slate-200"
                            >
                              {del}
                            </li>
                          ))}
                        </ul>
                      </GlassCard>

                      <div className="mt-6 flex justify-end">
                        <MagneticButton
                          href={`/contact?subject=${encodeURIComponent(service.title)}`}
                          variant="primary"
                        >
                          <span>Discuss {service.shortTitle}</span>
                          <ArrowRight className="h-4 w-4" />
                        </MagneticButton>
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </article>
            ))}
          </ScrollStackList>
        </div>
      </section>

      <CtaSection
        title="Need a custom combination of capabilities?"
        description="Share your technical requirements and our architects will structure a tailored scope and timeline."
      />
    </>
  );
}
