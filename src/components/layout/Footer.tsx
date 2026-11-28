import Link from "next/link";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { MAIN_NAV_ITEMS, SITE_CONFIG } from "@/data/company";
import { SERVICES_DATA } from "@/data/services";
import { BrandLogo } from "@/components/ui/BrandLogo";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-[#155799]/15 bg-[#eaf2fb] dark:border-sky-400/15 dark:bg-[#040914]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Identity */}
          <div className="lg:col-span-4">
            <BrandLogo size="md" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#425975] dark:text-slate-300">
              {SITE_CONFIG.description}
            </p>
            <p className="font-mono-tech mt-4 text-xs uppercase tracking-widest text-[#155799] dark:text-sky-400">
              “{SITE_CONFIG.tagline}”
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#0b192c] dark:text-slate-100">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {MAIN_NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[#425975] transition-colors hover:text-[#155799] dark:text-slate-400 dark:hover:text-sky-300"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/contact"
                  className="text-[#425975] transition-colors hover:text-[#155799] dark:text-slate-400 dark:hover:text-sky-300"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#0b192c] dark:text-slate-100">
              Capabilities
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICES_DATA.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services#${service.slug}`}
                    className="text-[#425975] transition-colors hover:text-[#155799] dark:text-slate-400 dark:hover:text-sky-300"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Legal */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#0b192c] dark:text-slate-100">
              Connect
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#425975] dark:text-slate-400">
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#155799] dark:text-sky-400" />
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="hover:text-[#155799] dark:hover:text-sky-300"
                >
                  {SITE_CONFIG.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#155799] dark:text-sky-400" />
                <span>{SITE_CONFIG.contact.headquarters}</span>
              </li>
            </ul>

            <div className="mt-6 flex flex-wrap gap-2">
              {SITE_CONFIG.socialLinks.map((social) => (
                <Link
                  key={social.label}
                  href={social.href}
                  className="inline-flex items-center gap-1 rounded-lg border border-[#155799]/20 bg-white/75 px-3 py-1.5 text-xs font-medium text-[#0b192c] transition hover:border-[#155799]/45 dark:border-sky-400/20 dark:bg-[#0b162c] dark:text-slate-200 dark:hover:border-sky-400/45"
                >
                  <span>{social.label}</span>
                  <ArrowUpRight className="h-3 w-3 opacity-70" />
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#155799]/15 pt-8 text-xs text-[#425975] dark:border-sky-400/15 dark:text-slate-400 sm:flex-row sm:items-center">
          <p>
            © {currentYear} {SITE_CONFIG.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link
              href="/terms-and-conditions"
              className="transition-colors hover:text-[#155799] dark:hover:text-sky-300"
            >
              Terms &amp; Conditions
            </Link>
            <Link
              href="/privacy-policy"
              className="transition-colors hover:text-[#155799] dark:hover:text-sky-300"
            >
              Privacy Policy
            </Link>
            <Link
              href="/sitemap.xml"
              className="transition-colors hover:text-[#155799] dark:hover:text-sky-300"
            >
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
