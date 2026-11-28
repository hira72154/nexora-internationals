import type { Metadata } from "next";
import { Clock, Globe, Mail, MapPin, Phone } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { GlassCard } from "@/components/ui/GlassCard";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { ContactForm } from "@/components/sections/ContactForm";
import { SITE_CONFIG } from "@/data/company";
import { createPageMetadata, getBreadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Contact Us",
  description:
    "Connect with Nexora Internationals for enterprise software engineering, digital platform architecture, or corporate partnership inquiries.",
  path: "/contact",
});

interface ContactPageProps {
  searchParams: Promise<{ subject?: string }>;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const params = await searchParams;
  const initialSubject = typeof params.subject === "string" ? params.subject : "";

  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Contact Us", path: "/contact" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="border-b border-[#155799]/10 py-16 nx-grid-backdrop dark:border-sky-400/10 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Contact Us" }]} />
          <ScrollReveal variant="heading" className="max-w-3xl">
            <p className="font-mono-tech text-xs uppercase tracking-widest text-[#155799] dark:text-sky-400">
              Corporate Intake &amp; Inquiries
            </p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight text-[#0b192c] dark:text-slate-50 sm:text-5xl">
              Connect with {SITE_CONFIG.name}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#425975] dark:text-slate-300 sm:text-lg">
              Share your architectural goals, project timeline, or partnership inquiry.
              Submissions are validated and recorded securely on our backend API.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <ScrollReveal className="lg:col-span-7">
            <ContactForm initialSubject={initialSubject} />
          </ScrollReveal>

          <ScrollReveal delay={0.1} className="space-y-6 lg:col-span-5">
            <GlassCard hoverEffect={false} className="p-7 sm:p-8">
              <h2 className="text-xl font-semibold text-[#0b192c] dark:text-slate-50">
                Direct Channels
              </h2>
              <p className="mt-2 text-sm text-[#425975] dark:text-slate-300">
                Update editable placeholder details in{" "}
                <code className="font-mono-tech text-xs">src/data/company.ts</code>{" "}
                when finalized.
              </p>

              <ul className="mt-6 space-y-5 text-sm">
                <li className="flex items-start gap-3.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#155799]/10 text-[#155799] dark:bg-sky-400/15 dark:text-sky-300">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-[#425975] dark:text-slate-400">
                      General &amp; Project Inquiries
                    </p>
                    <a
                      href={`mailto:${SITE_CONFIG.contact.email}`}
                      className="mt-0.5 block font-medium text-[#0b192c] hover:text-[#155799] dark:text-slate-100 dark:hover:text-sky-300"
                    >
                      {SITE_CONFIG.contact.email}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#155799]/10 text-[#155799] dark:bg-sky-400/15 dark:text-sky-300">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-[#425975] dark:text-slate-400">
                      Corporate Desk
                    </p>
                    <p className="mt-0.5 font-medium text-[#0b192c] dark:text-slate-100">
                      {SITE_CONFIG.contact.phone}
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#155799]/10 text-[#155799] dark:bg-sky-400/15 dark:text-sky-300">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-[#425975] dark:text-slate-400">
                      Headquarters
                    </p>
                    <p className="mt-0.5 font-medium text-[#0b192c] dark:text-slate-100">
                      {SITE_CONFIG.contact.headquarters}
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#155799]/10 text-[#155799] dark:bg-sky-400/15 dark:text-sky-300">
                    <Clock className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-[#425975] dark:text-slate-400">
                      Operating Window
                    </p>
                    <p className="mt-0.5 font-medium text-[#0b192c] dark:text-slate-100">
                      {SITE_CONFIG.contact.hours}
                    </p>
                  </div>
                </li>
              </ul>
            </GlassCard>

            <GlassCard hoverEffect={false} className="overflow-hidden p-7 sm:p-8">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-[#0b192c] dark:text-slate-100">
                <Globe className="h-4.5 w-4.5 text-[#155799] dark:text-sky-400" />
                <span>International Delivery Coverage</span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#425975] dark:text-slate-300">
                Distributed collaboration designed for global enterprise teams across
                Americas, EMEA, and APAC time zones.
              </p>
              <div className="mt-5 rounded-2xl border border-[#155799]/15 bg-[#081429] p-5 text-sky-200">
                <div className="flex items-center justify-between text-[11px] font-mono-tech uppercase tracking-wider text-sky-400">
                  <span>Region Nodes</span>
                  <span>Multi-Timezone Ready</span>
                </div>
                <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs">
                  <div className="rounded-lg border border-sky-400/20 bg-[#0f2447] px-2 py-2.5">
                    Americas
                  </div>
                  <div className="rounded-lg border border-sky-400/20 bg-[#0f2447] px-2 py-2.5">
                    EMEA
                  </div>
                  <div className="rounded-lg border border-sky-400/20 bg-[#0f2447] px-2 py-2.5">
                    APAC
                  </div>
                </div>
              </div>
            </GlassCard>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
