import { ArrowRight } from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { SITE_CONFIG } from "@/data/company";

interface CtaSectionProps {
  title?: string;
  description?: string;
}

export function CtaSection({
  title = "Ready to architect your next digital milestone?",
  description = `Partner with ${SITE_CONFIG.name} to build resilient enterprise platforms, modern infrastructure, and human-centered digital experiences.`,
}: CtaSectionProps) {
  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="nx-glass relative overflow-hidden rounded-3xl px-6 py-12 sm:px-12 sm:py-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#155799]/15 blur-3xl dark:bg-sky-400/15"
            />
            <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <p className="font-mono-tech text-xs uppercase tracking-widest text-[#155799] dark:text-sky-400">
                  {SITE_CONFIG.tagline}
                </p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#0b192c] dark:text-slate-50 sm:text-4xl">
                  {title}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#425975] dark:text-slate-300">
                  {description}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <MagneticButton href="/contact" variant="primary" size="lg">
                  <span>Start a Conversation</span>
                  <ArrowRight className="h-4 w-4" />
                </MagneticButton>
                <MagneticButton href="/projects" variant="secondary" size="lg">
                  <span>Explore Portfolio</span>
                </MagneticButton>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
