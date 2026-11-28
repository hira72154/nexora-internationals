"use client";

import dynamic from "next/dynamic";
import { useTheme } from "@/hooks/useTheme";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const DynamicHeroScene = dynamic(() => import("./HeroScene"), {
  ssr: false,
  loading: () => <StaticHeroVisual />,
});

function StaticHeroVisual() {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full items-center justify-center"
    >
      <div className="relative h-64 w-64 rounded-full border border-[#155799]/25 bg-[#155799]/5 dark:border-sky-400/25 dark:bg-sky-400/5 sm:h-80 sm:w-80">
        <div className="absolute inset-6 rounded-full border border-dashed border-[#155799]/35 dark:border-sky-400/35" />
        <div className="absolute inset-14 rounded-full border border-[#155799]/40 bg-[#155799]/10 dark:border-sky-300/40 dark:bg-sky-400/10" />
      </div>
    </div>
  );
}

export function HeroCanvas() {
  const { theme, mounted } = useTheme();
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return <StaticHeroVisual />;
  }

  return (
    <div className="relative h-full w-full" aria-hidden="true">
      <DynamicHeroScene theme={mounted ? theme : "dark"} />
    </div>
  );
}
