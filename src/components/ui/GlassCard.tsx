"use client";

import React, { useRef } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useTheme } from "@/hooks/useTheme";
import { cn } from "@/lib/utils";

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  hoverEffect?: boolean;
  cursorGlow?: boolean;
}

export function GlassCard({
  children,
  className,
  hoverEffect = true,
  cursorGlow = true,
  onMouseMove,
  onMouseLeave,
  ...props
}: GlassCardProps) {
  const glowRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const isTouch = useMediaQuery("(pointer: coarse)");
  const { theme, mounted } = useTheme();
  const isDark = mounted ? theme === "dark" : true;
  const allowGlow = cursorGlow && !reducedMotion && !isTouch;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (allowGlow && glowRef.current) {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      const color = isDark
        ? "rgba(56, 189, 248, 0.12)"
        : "rgba(21, 87, 153, 0.08)";
      glowRef.current.style.opacity = "1";
      glowRef.current.style.background = `radial-gradient(420px circle at ${x.toFixed(
        1
      )}% ${y.toFixed(1)}%, ${color}, transparent 60%)`;
    }
    onMouseMove?.(e);
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    if (glowRef.current) {
      glowRef.current.style.opacity = "0";
    }
    onMouseLeave?.(e);
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn(
        "nx-glass relative overflow-hidden rounded-2xl transition-all duration-300",
        hoverEffect &&
          "hover:-translate-y-1 hover:border-[#155799]/35 dark:hover:border-sky-400/35 hover:shadow-xl",
        className
      )}
      {...props}
    >
      {allowGlow && (
        <div
          ref={glowRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300"
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
