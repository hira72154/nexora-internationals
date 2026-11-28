"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Check, Layers } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { getGsap } from "@/lib/gsap";
import type { ServiceItem } from "@/types";
import { cn } from "@/lib/utils";

interface SwappingCardDeckProps {
  items: ServiceItem[];
}

export function SwappingCardDeck({ items }: SwappingCardDeckProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [manualLock, setManualLock] = useState(false);
  const deckWrapperRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  const count = items.length;

  useEffect(() => {
    const el = deckWrapperRef.current;
    if (!el || reducedMotion || count <= 1) return;

    const { gsap, ScrollTrigger } = getGsap();
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: el,
        start: "top 72%",
        end: "bottom 32%",
        onUpdate: (self) => {
          if (manualLock || paused) return;
          const idx = Math.min(
            count - 1,
            Math.max(0, Math.floor(self.progress * count))
          );
          setActiveIndex((prev) => (prev !== idx ? idx : prev));
        },
      });
    }, el);

    return () => ctx.revert();
  }, [count, reducedMotion, manualLock, paused]);

  useEffect(() => {
    if (reducedMotion || paused || count <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % count);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [reducedMotion, paused, count]);

  const selectIndex = (idx: number) => {
    setManualLock(true);
    setActiveIndex(idx);
  };

  const handleNext = () => selectIndex((activeIndex + 1) % count);
  const handlePrev = () => selectIndex((activeIndex - 1 + count) % count);

  return (
    <div
      ref={deckWrapperRef}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => {
        setPaused(false);
        setManualLock(false);
      }}
      className="relative"
    >
      <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
        {/* Left Navigation Index */}
        <div className="space-y-2.5 lg:col-span-5">
          {items.map((item, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => selectIndex(idx)}
                className={cn(
                  "flex w-full items-center justify-between rounded-xl border px-4 py-3.5 text-left transition-all duration-300",
                  active
                    ? "translate-x-1 border-[#155799]/40 bg-white/95 shadow-md dark:border-sky-400/40 dark:bg-[#0f1d36]/95"
                    : "border-[#155799]/10 bg-white/45 hover:bg-white/80 dark:border-sky-400/10 dark:bg-[#0b162c]/50 dark:hover:bg-[#0f1d36]/75"
                )}
              >
                <div>
                  <span className="font-mono-tech block text-[11px] uppercase tracking-wider text-[#155799] dark:text-sky-400">
                    {item.category}
                  </span>
                  <span className="mt-0.5 block text-sm font-semibold text-[#0b192c] dark:text-slate-100">
                    {item.title}
                  </span>
                </div>
                <span
                  className={cn(
                    "font-mono-tech text-xs transition-colors",
                    active
                      ? "text-[#155799] dark:text-sky-300"
                      : "text-[#425975]/60 dark:text-slate-500"
                  )}
                >
                  0{idx + 1}
                </span>
              </button>
            );
          })}
        </div>

        {/* Right Interactive Stacking / Swapping Card Deck */}
        <div className="lg:col-span-7">
          <div
            className="relative min-h-[410px] sm:min-h-[380px]"
            style={{ perspective: "1200px" }}
          >
            <AnimatePresence initial={false} mode="popLayout">
              {items.map((item, idx) => {
                const offset = (idx - activeIndex + count) % count;
                const isFront = offset === 0;
                const isVisible = offset <= 3;

                if (!isVisible) return null;

                const translateY = offset * 15;
                const scale = 1 - offset * 0.045;
                const zIndex = count - offset;
                const opacity = isFront ? 1 : Math.max(0.32, 0.86 - offset * 0.22);

                return (
                  <motion.div
                    key={item.id}
                    data-active-card={isFront ? "true" : "false"}
                    onClick={() => {
                      if (!isFront) selectIndex(idx);
                    }}
                    initial={
                      reducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, y: 42, scale: 0.92, rotateX: -4 }
                    }
                    animate={
                      reducedMotion
                        ? { opacity: isFront ? 1 : 0, zIndex }
                        : {
                            y: translateY,
                            scale,
                            opacity,
                            zIndex,
                            rotateX: isFront ? 0 : -2.5,
                          }
                    }
                    exit={
                      reducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, y: -28, scale: 0.96, rotateX: 3 }
                    }
                    transition={{
                      duration: 0.48,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    style={{
                      transformOrigin: "top center",
                      pointerEvents: isFront ? "auto" : "none",
                    }}
                    className={cn(
                      "nx-glass absolute inset-x-0 top-0 rounded-2xl p-7 sm:p-9",
                      isFront &&
                        "border-[#155799]/40 shadow-2xl dark:border-sky-400/40"
                    )}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 rounded-lg bg-[#155799]/10 px-3 py-1 text-xs font-medium text-[#155799] dark:bg-sky-400/15 dark:text-sky-300">
                        <Layers className="h-3.5 w-3.5" />
                        {item.category}
                      </span>
                      {item.isEditableTemplate && (
                        <span className="font-mono-tech rounded-md border border-[#155799]/20 px-2 py-0.5 text-[11px] text-[#425975] dark:border-sky-400/20 dark:text-slate-400">
                          Modular Service Track
                        </span>
                      )}
                    </div>

                    <h3 className="mt-5 text-2xl font-semibold text-[#0b192c] dark:text-slate-50">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#425975] dark:text-slate-300 sm:text-base">
                      {item.description}
                    </p>

                    <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
                      {item.capabilities.map((cap) => (
                        <div
                          key={cap}
                          className="flex items-start gap-2 text-xs text-[#0b192c] dark:text-slate-200 sm:text-sm"
                        >
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#155799] dark:text-sky-400" />
                          <span>{cap}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          <div className="mt-10 flex items-center justify-between">
            <div className="flex items-center gap-2">
              {items.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  aria-label={`Select ${item.title}`}
                  onClick={() => selectIndex(idx)}
                  className={cn(
                    "h-2 rounded-full transition-all duration-300",
                    idx === activeIndex
                      ? "w-7 bg-[#155799] dark:bg-sky-400"
                      : "w-2 bg-[#155799]/25 hover:bg-[#155799]/50 dark:bg-sky-400/25 dark:hover:bg-sky-400/50"
                  )}
                />
              ))}
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous capability card"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#155799]/20 bg-white/80 text-[#0b192c] transition hover:border-[#155799]/50 dark:border-sky-400/20 dark:bg-[#0b162c]/80 dark:text-slate-100 dark:hover:border-sky-400/50"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next capability card"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#155799]/20 bg-white/80 text-[#0b192c] transition hover:border-[#155799]/50 dark:border-sky-400/20 dark:bg-[#0b162c]/80 dark:text-slate-100 dark:hover:border-sky-400/50"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
