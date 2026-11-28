import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { GlassCard } from "@/components/ui/GlassCard";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { ScrollStackList } from "@/components/animations/ScrollStackList";
import { TERMS_SECTIONS } from "@/data/legal";
import { SITE_CONFIG } from "@/data/company";
import { createPageMetadata, getBreadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Terms & Conditions",
  description:
    "Review the Terms and Conditions governing access to and use of the Nexora Internationals corporate website.",
  path: "/terms-and-conditions",
});

export default function TermsAndConditionsPage() {
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Terms & Conditions", path: "/terms-and-conditions" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="border-b border-[#155799]/10 py-14 nx-grid-backdrop dark:border-sky-400/10 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Terms & Conditions" },
            ]}
          />
          <ScrollReveal variant="heading">
            <p className="font-mono-tech text-xs uppercase tracking-widest text-[#155799] dark:text-sky-400">
              Corporate Governance
            </p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight text-[#0b192c] dark:text-slate-50 sm:text-5xl">
              Terms &amp; Conditions
            </h1>
            <p className="mt-4 text-sm text-[#425975] dark:text-slate-300">
              Governing use of {SITE_CONFIG.name} digital properties.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <ScrollStackList className="space-y-6">
            {TERMS_SECTIONS.map((section) => (
              <GlassCard key={section.id} hoverEffect={false} className="p-7 sm:p-8">
                <h2 className="text-xl font-semibold text-[#0b192c] dark:text-slate-50">
                  {section.title}
                </h2>
                <div className="mt-3 space-y-3 text-sm leading-relaxed text-[#425975] dark:text-slate-300 sm:text-base">
                  {section.paragraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
                {section.bullets && (
                  <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-[#425975] dark:text-slate-300">
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </GlassCard>
            ))}
          </ScrollStackList>
        </div>
      </section>
    </>
  );
}
