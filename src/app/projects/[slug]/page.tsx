import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, Layers, ShieldAlert } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { GlassCard } from "@/components/ui/GlassCard";
import { TiltCard } from "@/components/ui/TiltCard";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { ParallaxElement } from "@/components/animations/ParallaxElement";
import { CtaSection } from "@/components/sections/CtaSection";
import { PROJECTS_DATA } from "@/data/projects";
import { createPageMetadata, getBreadcrumbJsonLd } from "@/lib/seo";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PROJECTS_DATA.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS_DATA.find((item) => item.slug === slug);

  if (!project) {
    return createPageMetadata({
      title: "Project Not Found",
      description: "The requested project case study could not be found.",
      path: `/projects/${slug}`,
      noIndex: true,
    });
  }

  return createPageMetadata({
    title: project.title,
    description: project.summary,
    path: `/projects/${project.slug}`,
  });
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = PROJECTS_DATA.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  const related = PROJECTS_DATA.filter((item) => item.slug !== project.slug).slice(0, 2);

  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Projects", path: "/projects" },
    { name: project.title, path: `/projects/${project.slug}` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="border-b border-[#155799]/10 py-14 nx-grid-backdrop dark:border-sky-400/10 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Projects", href: "/projects" },
              { label: project.title },
            ]}
          />

          <ScrollReveal variant="heading">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-lg bg-[#155799]/10 px-3 py-1 text-xs font-semibold text-[#155799] dark:bg-sky-400/15 dark:text-sky-300">
                {project.category}
              </span>
              <span className="font-mono-tech text-xs text-[#425975] dark:text-slate-400">
                {project.location} • {project.year}
              </span>
            </div>

            <h1 className="mt-4 max-w-4xl text-3xl font-semibold tracking-tight text-[#0b192c] dark:text-slate-50 sm:text-5xl">
              {project.title}
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#425975] dark:text-slate-300 sm:text-lg">
              {project.overview}
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.12} variant="image" className="mt-10">
            <div className="overflow-hidden rounded-3xl border border-[#155799]/20 bg-[#081429] shadow-2xl dark:border-sky-400/20">
              <ParallaxElement yOffset={26} scaleFrom={1.04} scaleTo={1}>
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    priority
                    sizes="(max-width: 1280px) 100vw, 1200px"
                    className="object-cover"
                  />
                </div>
              </ParallaxElement>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Main Narrative */}
          <ScrollReveal staggerChildren className="space-y-8 lg:col-span-8">
            <GlassCard hoverEffect={false} className="p-7 sm:p-9">
              <h2 className="text-2xl font-semibold text-[#0b192c] dark:text-slate-50">
                Architectural Challenge
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#425975] dark:text-slate-300">
                {project.challenge}
              </p>
            </GlassCard>

            <GlassCard hoverEffect={false} className="p-7 sm:p-9">
              <h2 className="text-2xl font-semibold text-[#0b192c] dark:text-slate-50">
                Engineered Solution
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#425975] dark:text-slate-300">
                {project.solution}
              </p>
            </GlassCard>

            <GlassCard hoverEffect={false} className="p-7 sm:p-9">
              <h2 className="text-2xl font-semibold text-[#0b192c] dark:text-slate-50">
                Key Architectural Features
              </h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {project.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2.5 rounded-xl border border-[#155799]/10 bg-white/60 p-4 text-sm text-[#0b192c] dark:border-sky-400/10 dark:bg-[#081327]/75 dark:text-slate-200"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#155799] dark:text-sky-400" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </GlassCard>

            <GlassCard hoverEffect={false} className="p-7 sm:p-9">
              <div className="flex items-center gap-2.5">
                <ShieldAlert className="h-5 w-5 text-[#155799] dark:text-sky-400" />
                <h2 className="text-xl font-semibold text-[#0b192c] dark:text-slate-50">
                  Verified Outcomes
                </h2>
              </div>
              <ul className="mt-4 space-y-2 text-sm text-[#425975] dark:text-slate-300">
                {project.outcomes.map((outcome) => (
                  <li key={outcome}>{outcome}</li>
                ))}
              </ul>
            </GlassCard>
          </ScrollReveal>

          {/* Sidebar Metadata */}
          <ScrollReveal delay={0.12} className="space-y-6 lg:col-span-4">
            <GlassCard hoverEffect={false} className="p-6">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-[#0b192c] dark:text-slate-100">
                Engagement Specification
              </h2>
              <dl className="mt-5 space-y-4 text-sm">
                <div>
                  <dt className="text-xs text-[#425975] dark:text-slate-400">Client Track</dt>
                  <dd className="mt-1 font-medium text-[#0b192c] dark:text-slate-100">
                    {project.client}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#425975] dark:text-slate-400">Category</dt>
                  <dd className="mt-1 font-medium text-[#0b192c] dark:text-slate-100">
                    {project.category}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#425975] dark:text-slate-400">Deployment Scope</dt>
                  <dd className="mt-1 font-medium text-[#0b192c] dark:text-slate-100">
                    {project.location}
                  </dd>
                </div>
              </dl>
            </GlassCard>

            <GlassCard hoverEffect={false} className="p-6">
              <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-[#0b192c] dark:text-slate-100">
                <Layers className="h-4 w-4 text-[#155799] dark:text-sky-400" />
                <span>Technologies Applied</span>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-[#155799]/20 bg-[#155799]/5 px-3 py-1 text-xs font-medium text-[#155799] dark:border-sky-400/20 dark:bg-sky-400/10 dark:text-sky-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </GlassCard>

            <div className="flex flex-col gap-3">
              <MagneticButton
                href={`/contact?subject=${encodeURIComponent(`Inquiry regarding ${project.title}`)}`}
                variant="primary"
                className="w-full"
              >
                <span>Request Similar Architecture</span>
                <ArrowRight className="h-4 w-4" />
              </MagneticButton>
              <Link
                href="/projects"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#155799]/20 px-4 py-2.5 text-sm font-medium text-[#0b192c] transition hover:border-[#155799]/45 dark:border-sky-400/20 dark:text-slate-200"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back to Portfolio</span>
              </Link>
            </div>
          </ScrollReveal>
        </div>

        {/* Related Projects */}
        <div className="mx-auto mt-20 max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal variant="heading">
            <h2 className="text-2xl font-semibold text-[#0b192c] dark:text-slate-50">
              Related Blueprints
            </h2>
          </ScrollReveal>
          <ScrollReveal staggerChildren className="mt-6 grid gap-6 md:grid-cols-2">
            {related.map((item) => (
              <Link key={item.slug} href={`/projects/${item.slug}`} className="block">
                <TiltCard maxTilt={5.5} className="p-6">
                  <span className="font-mono-tech text-xs text-[#155799] dark:text-sky-400">
                    {item.category}
                  </span>
                  <h3 className="mt-2 text-lg font-semibold text-[#0b192c] dark:text-slate-50">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#425975] dark:text-slate-300">
                    {item.summary}
                  </p>
                </TiltCard>
              </Link>
            ))}
          </ScrollReveal>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
