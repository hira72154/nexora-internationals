"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/hooks/useTheme";
import { cn } from "@/lib/utils";

interface ThemeToggleProps {
  className?: string;
}

export function ThemeToggle({ className }: ThemeToggleProps) {
  const { theme, mounted, toggleTheme } = useTheme();
  const isDark = mounted ? theme === "dark" : true;

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={cn(
        "relative inline-flex h-10 w-10 items-center justify-center rounded-xl border transition-all duration-300",
        "border-[#155799]/20 bg-white/80 text-[#0b192c] hover:border-[#155799]/50 hover:bg-[#e6f0fa]",
        "dark:border-sky-400/20 dark:bg-[#0b162c]/85 dark:text-sky-100 dark:hover:border-sky-400/45 dark:hover:bg-[#132548]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500",
        className
      )}
    >
      <Sun
        className={cn(
          "h-4.5 w-4.5 transition-all duration-300",
          isDark ? "scale-0 rotate-90 opacity-0 absolute" : "scale-100 rotate-0 opacity-100"
        )}
      />
      <Moon
        className={cn(
          "h-4.5 w-4.5 transition-all duration-300",
          isDark ? "scale-100 rotate-0 opacity-100" : "scale-0 -rotate-90 opacity-0 absolute"
        )}
      />
    </button>
  );
}
