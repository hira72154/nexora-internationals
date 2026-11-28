"use client";

import React, { useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/utils";

interface CursorParallaxFrameProps {
  children: React.ReactNode;
  className?: string;
  intensity?: number;
}

/**
 * Adds subtle cursor-responsive 3D perspective & depth shift to selected
 * visual elements while keeping the native OS/browser cursor visible.
 */
export function CursorParallaxFrame({
  children,
  className,
  intensity = 10,
}: CursorParallaxFrameProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const isTouch = useMediaQuery("(pointer: coarse)");
  const disabled = reducedMotion || isTouch;

  useEffect(() => {
    const el = frameRef.current;
    if (!el || disabled) {
      if (el) el.style.transform = "";
      return;
    }

    let targetRx = 0;
    let targetRy = 0;
    let targetTx = 0;
    let targetTy = 0;
    let curRx = 0;
    let curRy = 0;
    let curTx = 0;
    let curTy = 0;
    let hovering = false;
    let rafId = 0;

    const loop = () => {
      curRx += (targetRx - curRx) * 0.1;
      curRy += (targetRy - curRy) * 0.1;
      curTx += (targetTx - curTx) * 0.1;
      curTy += (targetTy - curTy) * 0.1;

      el.style.transform = `perspective(1400px) rotateX(${curRx.toFixed(
        2
      )}deg) rotateY(${curRy.toFixed(2)}deg) translate3d(${curTx.toFixed(
        1
      )}px, ${curTy.toFixed(1)}px, 0)`;

      const settled =
        !hovering &&
        Math.abs(curRx) < 0.01 &&
        Math.abs(curRy) < 0.01 &&
        Math.abs(curTx) < 0.05 &&
        Math.abs(curTy) < 0.05;

      if (settled) {
        el.style.transform = "";
        rafId = 0;
        return;
      }
      rafId = window.requestAnimationFrame(loop);
    };

    const start = () => {
      if (!rafId) rafId = window.requestAnimationFrame(loop);
    };

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      hovering = true;
      targetRy = nx * intensity;
      targetRx = -ny * intensity;
      targetTx = nx * 8;
      targetTy = ny * 8;
      start();
    };

    const onLeave = () => {
      hovering = false;
      targetRx = 0;
      targetRy = 0;
      targetTx = 0;
      targetTy = 0;
      start();
    };

    el.addEventListener("mousemove", onMove, { passive: true });
    el.addEventListener("mouseleave", onLeave, { passive: true });

    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [disabled, intensity]);

  return (
    <div ref={frameRef} className={cn("will-change-transform", className)}>
      {children}
    </div>
  );
}
