"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/utils";

interface MagneticButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  variant?: "primary" | "secondary" | "ghost";
  size?: "md" | "lg";
  className?: string;
  strength?: number;
  ariaLabel?: string;
}

const VARIANT_CLASSES = {
  primary:
    "bg-[#155799] text-white hover:bg-[#10467d] shadow-lg shadow-[#155799]/20 hover:shadow-xl hover:shadow-[#155799]/30 dark:bg-sky-500 dark:text-[#040c1a] dark:hover:bg-sky-400 dark:shadow-sky-500/20 dark:hover:shadow-sky-400/30",
  secondary:
    "border border-[#155799]/25 bg-white/85 text-[#0b192c] hover:border-[#155799]/50 hover:bg-[#e6f0fa] dark:border-sky-400/25 dark:bg-[#0b162c]/80 dark:text-slate-100 dark:hover:border-sky-400/50 dark:hover:bg-[#132548]",
  ghost:
    "text-[#155799] hover:bg-[#155799]/10 dark:text-sky-300 dark:hover:bg-sky-400/10",
};

const SIZE_CLASSES = {
  md: "px-5 py-2.5 text-sm",
  lg: "px-7 py-3.5 text-base",
};

export function MagneticButton({
  children,
  href,
  onClick,
  type = "button",
  disabled = false,
  variant = "primary",
  size = "md",
  className,
  strength = 0.26,
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const isTouch = useMediaQuery("(pointer: coarse)");

  const allowMagnet = !reducedMotion && !isTouch && !disabled;

  useEffect(() => {
    const el = ref.current;
    if (!el || !allowMagnet) {
      if (el) el.style.transform = "";
      return;
    }

    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;
    let hovering = false;
    let rafId = 0;

    const tick = () => {
      curX += (targetX - curX) * 0.18;
      curY += (targetY - curY) * 0.18;
      el.style.transform = `translate3d(${curX.toFixed(2)}px, ${curY.toFixed(2)}px, 0)`;

      const settled = !hovering && Math.abs(curX) < 0.05 && Math.abs(curY) < 0.05;
      if (settled) {
        el.style.transform = "";
        rafId = 0;
        return;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    const start = () => {
      if (!rafId) rafId = window.requestAnimationFrame(tick);
    };

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      hovering = true;
      targetX = (e.clientX - (rect.left + rect.width / 2)) * strength;
      targetY = (e.clientY - (rect.top + rect.height / 2)) * strength;
      start();
    };

    const onLeave = () => {
      hovering = false;
      targetX = 0;
      targetY = 0;
      start();
    };

    el.addEventListener("mousemove", onMove, { passive: true });
    el.addEventListener("mouseleave", onLeave, { passive: true });

    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [allowMagnet, strength]);

  const sharedClasses = cn(
    "inline-flex items-center justify-center gap-2 rounded-xl font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#050b18]",
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    disabled && "opacity-60 pointer-events-none",
    className
  );

  return (
    <div
      ref={ref}
      className={cn(
        "inline-block will-change-transform",
        className?.includes("w-full") && "w-full"
      )}
    >
      {href ? (
        <Link href={href} aria-label={ariaLabel} className={sharedClasses}>
          {children}
        </Link>
      ) : (
        <button
          type={type}
          onClick={onClick}
          disabled={disabled}
          aria-label={ariaLabel}
          className={sharedClasses}
        >
          {children}
        </button>
      )}
    </div>
  );
}
