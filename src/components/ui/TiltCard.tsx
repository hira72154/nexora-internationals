"use client";

import React, { useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useTheme } from "@/hooks/useTheme";
import { cn } from "@/lib/utils";

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  glare?: boolean;
}

export function TiltCard({
  children,
  className,
  maxTilt = 7,
  glare = true,
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const isTouch = useMediaQuery("(pointer: coarse)");
  const { theme, mounted } = useTheme();

  const disabled = reducedMotion || isTouch;
  const isDark = mounted ? theme === "dark" : true;

  const stateRef = useRef({
    targetRx: 0,
    targetRy: 0,
    targetScale: 1,
    currentRx: 0,
    currentRy: 0,
    currentScale: 1,
    glowX: 50,
    glowY: 50,
    hovering: false,
    rafId: 0,
  });

  useEffect(() => {
    const s = stateRef.current;
    if (disabled) {
      if (cardRef.current) {
        cardRef.current.style.transform = "";
      }
      return;
    }

    let active = true;
    const animate = () => {
      if (!active) return;
      s.currentRx += (s.targetRx - s.currentRx) * 0.14;
      s.currentRy += (s.targetRy - s.currentRy) * 0.14;
      s.currentScale += (s.targetScale - s.currentScale) * 0.14;

      if (cardRef.current) {
        const settled =
          !s.hovering &&
          Math.abs(s.currentRx) < 0.01 &&
          Math.abs(s.currentRy) < 0.01 &&
          Math.abs(s.currentScale - 1) < 0.0005;

        if (settled) {
          cardRef.current.style.transform =
            "perspective(1200px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
          s.rafId = 0;
          return;
        }

        cardRef.current.style.transform = `perspective(1200px) rotateX(${s.currentRx.toFixed(
          3
        )}deg) rotateY(${s.currentRy.toFixed(3)}deg) scale3d(${s.currentScale.toFixed(
          4
        )}, ${s.currentScale.toFixed(4)}, 1)`;
      }

      s.rafId = window.requestAnimationFrame(animate);
    };

    const startLoop = () => {
      if (!s.rafId) {
        s.rafId = window.requestAnimationFrame(animate);
      }
    };

    const card = cardRef.current;
    if (!card) return;

    const onMove = (e: MouseEvent) => {
      const rect = card.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;

      s.hovering = true;
      s.targetRy = (x - 0.5) * maxTilt * 2;
      s.targetRx = (0.5 - y) * maxTilt * 2;
      s.targetScale = 1.016;
      s.glowX = x * 100;
      s.glowY = y * 100;

      if (glare && glareRef.current) {
        const color = isDark
          ? "rgba(56, 189, 248, 0.16)"
          : "rgba(21, 87, 153, 0.11)";
        glareRef.current.style.opacity = "1";
        glareRef.current.style.background = `radial-gradient(460px circle at ${s.glowX.toFixed(
          1
        )}% ${s.glowY.toFixed(1)}%, ${color}, transparent 58%)`;
      }

      startLoop();
    };

    const onLeave = () => {
      s.hovering = false;
      s.targetRx = 0;
      s.targetRy = 0;
      s.targetScale = 1;
      if (glareRef.current) {
        glareRef.current.style.opacity = "0";
      }
      startLoop();
    };

    card.addEventListener("mousemove", onMove, { passive: true });
    card.addEventListener("mouseleave", onLeave, { passive: true });

    return () => {
      active = false;
      card.removeEventListener("mousemove", onMove);
      card.removeEventListener("mouseleave", onLeave);
      if (s.rafId) {
        window.cancelAnimationFrame(s.rafId);
        s.rafId = 0;
      }
    };
  }, [disabled, maxTilt, glare, isDark]);

  return (
    <div
      ref={cardRef}
      className={cn(
        "nx-glass group relative overflow-hidden rounded-2xl will-change-transform hover:border-[#155799]/35 dark:hover:border-sky-400/35",
        className
      )}
    >
      {glare && !disabled && (
        <div
          ref={glareRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300"
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
