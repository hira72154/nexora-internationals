import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { TiltCard } from "@/components/ui/TiltCard";
import type { ProjectItem } from "@/types";

export function ProjectCard({ project }: { project: ProjectItem }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group block h-full rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
    >
      <TiltCard maxTilt={6.5} className="flex h-full flex-col">
        <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#155799]/10 bg-[#081429] dark:border-sky-400/15">
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050b18]/50 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-40" />
          <div className="absolute left-3.5 top-3.5 flex items-center gap-2">
            <span className="rounded-lg border border-sky-400/30 bg-[#050b18]/80 px-2.5 py-1 text-[11px] font-medium text-sky-200 backdrop-blur-md">
              {project.category}
            </span>
          </div>
        </div>

        <div className="flex flex-1 flex-col p-6">
          <div className="flex items-center justify-between gap-2 text-xs text-[#425975] dark:text-slate-400">
            <span>{project.location}</span>
            <span className="font-mono-tech">{project.year}</span>
          </div>

          <h3 className="mt-2.5 text-xl font-semibold text-[#0b192c] transition-colors group-hover:text-[#155799] dark:text-slate-50 dark:group-hover:text-sky-300">
            {project.title}
          </h3>

          <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#425975] dark:text-slate-300">
            {project.summary}
          </p>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {project.technologies.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-[#155799]/15 bg-[#155799]/5 px-2.5 py-0.5 text-[11px] font-medium text-[#155799] dark:border-sky-400/15 dark:bg-sky-400/10 dark:text-sky-300"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-5 flex items-center justify-between border-t border-[#155799]/10 pt-4 text-sm font-medium text-[#155799] dark:border-sky-400/10 dark:text-sky-300">
            <span>View Case Study</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </div>
        </div>
      </TiltCard>
    </Link>
  );
}
