"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { MAIN_NAV_ITEMS } from "@/data/company";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        scrolled
          ? "border-b border-[#155799]/15 bg-[#f4f8fc]/82 backdrop-blur-xl shadow-sm dark:border-sky-400/15 dark:bg-[#050b18]/82"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <BrandLogo size="sm" priority />

        {/* Desktop Navigation */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-1 lg:flex">
          {MAIN_NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors duration-200",
                  active
                    ? "text-[#155799] dark:text-sky-300"
                    : "text-[#425975] hover:text-[#0b192c] dark:text-slate-300 dark:hover:text-white"
                )}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="nexora-nav-indicator"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-[#155799] dark:bg-sky-400"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          <ThemeToggle />
          <div className="hidden sm:block">
            <MagneticButton href="/contact" variant="primary" size="md">
              <span>Contact Us</span>
              <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#155799]/20 bg-white/80 text-[#0b192c] transition hover:border-[#155799]/50 dark:border-sky-400/20 dark:bg-[#0b162c]/80 dark:text-slate-100 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-b border-[#155799]/15 bg-[#f4f8fc]/95 backdrop-blur-xl dark:border-sky-400/15 dark:bg-[#050b18]/95 lg:hidden"
          >
            <nav aria-label="Mobile Navigation" className="mx-auto max-w-7xl space-y-1 px-4 py-5 sm:px-6">
              {MAIN_NAV_ITEMS.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors",
                      active
                        ? "bg-[#155799]/10 text-[#155799] dark:bg-sky-400/15 dark:text-sky-300"
                        : "text-[#0b192c] hover:bg-[#155799]/5 dark:text-slate-200 dark:hover:bg-sky-400/10"
                    )}
                  >
                    <span>{item.label}</span>
                    {active && (
                      <span className="h-2 w-2 rounded-full bg-[#155799] dark:bg-sky-400" />
                    )}
                  </Link>
                );
              })}
              <div className="pt-3">
                <Link
                  href="/contact"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#155799] px-5 py-3 text-sm font-medium text-white shadow-md dark:bg-sky-500 dark:text-[#040c1a]"
                >
                  <span>Start a Conversation</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
