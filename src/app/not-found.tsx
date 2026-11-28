import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[72vh] items-center justify-center px-4 py-20 nx-grid-backdrop">
      <div className="nx-glass max-w-xl rounded-3xl p-8 text-center sm:p-12">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#155799]/10 text-[#155799] dark:bg-sky-400/15 dark:text-sky-300">
          <Compass className="h-7 w-7" />
        </div>
        <p className="font-mono-tech mt-6 text-xs uppercase tracking-widest text-[#155799] dark:text-sky-400">
          Error 404 // Route Not Found
        </p>
        <h1 className="mt-3 text-3xl font-semibold text-[#0b192c] dark:text-slate-50 sm:text-4xl">
          This page could not be located
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-[#425975] dark:text-slate-300 sm:text-base">
          The requested URL may have moved or does not exist. Use the links below
          to return to Nexora Internationals&apos; primary sections.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <MagneticButton href="/" variant="primary">
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Home</span>
          </MagneticButton>
          <MagneticButton href="/contact" variant="secondary">
            <span>Contact Support</span>
          </MagneticButton>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4 border-t border-[#155799]/10 pt-6 text-xs text-[#425975] dark:border-sky-400/10 dark:text-slate-400">
          <Link href="/about" className="hover:text-[#155799] dark:hover:text-sky-300">
            About Us
          </Link>
          <Link href="/services" className="hover:text-[#155799] dark:hover:text-sky-300">
            Services
          </Link>
          <Link href="/projects" className="hover:text-[#155799] dark:hover:text-sky-300">
            Projects
          </Link>
        </div>
      </div>
    </section>
  );
}
