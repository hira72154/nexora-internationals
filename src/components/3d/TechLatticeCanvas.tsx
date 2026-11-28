"use client";

import dynamic from "next/dynamic";
import { useTheme } from "@/hooks/useTheme";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const DynamicTechLattice = dynamic(() => import("./TechLatticeScene"), {
  ssr: false,
  loading: () => <StaticLatticeFallback />,
});

function StaticLatticeFallback() {
  return (
    <div
      aria-hidden="true"
      className="flex h-full w-full items-center justify-center"
    >
      <div className="h-44 w-44 rotate-45 rounded-3xl border border-[#155799]/30 bg-[#155799]/5 dark:border-sky-400/30 dark:bg-sky-400/5" />
    </div>
  );
}

export function TechLatticeCanvas() {
  const { theme, mounted } = useTheme();
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return <StaticLatticeFallback />;
  }

  return (
    <div className="relative h-full w-full" aria-hidden="true">
      <DynamicTechLattice theme={mounted ? theme : "dark"} />
    </div>
  );
}
