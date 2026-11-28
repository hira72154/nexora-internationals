"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PROJECT_CATEGORIES } from "@/data/projects";
import { ProjectCard } from "@/components/sections/ProjectCard";
import type { ProjectCategory, ProjectItem } from "@/types";
import { cn } from "@/lib/utils";

export function ProjectsPortfolioClient({ projects }: { projects: ProjectItem[] }) {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>("All");

  const filtered =
    selectedCategory === "All"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <div>
      {/* Category Filters with Sliding Active Pill */}
      <div
        role="tablist"
        aria-label="Filter projects by category"
        className="mb-10 flex flex-wrap items-center gap-2.5"
      >
        {PROJECT_CATEGORIES.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedCategory(category)}
              className={cn(
                "relative rounded-xl border px-4 py-2 text-sm font-medium transition-colors duration-200",
                active
                  ? "border-transparent text-white dark:text-[#040c1a]"
                  : "border-[#155799]/20 bg-white/75 text-[#425975] hover:border-[#155799]/45 hover:text-[#0b192c] dark:border-sky-400/20 dark:bg-[#0b162c]/75 dark:text-slate-300 dark:hover:border-sky-400/45 dark:hover:text-white"
              )}
            >
              {active && (
                <motion.span
                  layoutId="nexora-portfolio-filter-pill"
                  transition={{ type: "spring", stiffness: 360, damping: 30 }}
                  className="absolute inset-0 rounded-xl bg-[#155799] shadow-md dark:bg-sky-400"
                />
              )}
              <span className="relative z-10">{category}</span>
            </button>
          );
        })}
      </div>

      {/* Animated Grid */}
      <motion.div layout className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filtered.map((project, idx) => (
            <motion.div
              key={project.slug}
              layout
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.95 }}
              transition={{
                duration: 0.34,
                delay: idx * 0.04,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="h-full"
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
