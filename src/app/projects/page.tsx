import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { ProjectsPortfolioClient } from "@/components/sections/ProjectsPortfolioClient";
import { CtaSection } from "@/components/sections/CtaSection";
import { PROJECTS_DATA } from "@/data/projects";
import { createPageMetadata, getBreadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Projects & Portfolio",
  description:
    "Explore Nexora Internationals' architectural portfolio blueprints across enterprise web platforms, cloud infrastructure, and digital transformation.",
  path: "/projects",
});

export default function ProjectsPage() {
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Projects", path: "/projects" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="border-b border-[#155799]/10 py-16 nx-grid-backdrop dark:border-sky-400/10 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Projects" }]} />
          <ScrollReveal variant="heading" className="max-w-3xl">
            <p className="font-mono-tech text-xs uppercase tracking-widest text-[#155799] dark:text-sky-400">
              Portfolio &amp; Case Study Templates
            </p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight text-[#0b192c] dark:text-slate-50 sm:text-5xl">
              Engineered Reference Architectures &amp; Project Blueprints
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#425975] dark:text-slate-300 sm:text-lg">
              Filter by capability track below. Visual previews and case-study
              templates are structured for seamless replacement with verified client
              deliverables and photography.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ProjectsPortfolioClient projects={PROJECTS_DATA} />
        </div>
      </section>

      <CtaSection />
    </>
  );
}
