import type { Metadata } from "next";
import { SITE_CONFIG } from "@/data/company";
import { formatCanonicalUrl } from "@/lib/utils";

interface SeoOptions {
  title: string;
  description: string;
  path: string;
  ogImage?: string;
  noIndex?: boolean;
}

export function createPageMetadata({
  title,
  description,
  path,
  ogImage = SITE_CONFIG.logoPath,
  noIndex = false,
}: SeoOptions): Metadata {
  const canonical = formatCanonicalUrl(path, SITE_CONFIG.siteUrl);
  const fullTitle =
    path === "/" ? `${SITE_CONFIG.name} | ${title}` : `${title} | ${SITE_CONFIG.name}`;

  const pageTitle =
    path === "/" ? { absolute: `${SITE_CONFIG.name} | ${title}` } : title;

  return {
    title: pageTitle,
    description,
    alternates: {
      canonical,
    },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
          },
        },
    openGraph: {
      type: "website",
      locale: "en_US",
      url: canonical,
      siteName: SITE_CONFIG.name,
      title: fullTitle,
      description,
      images: [
        {
          url: formatCanonicalUrl(ogImage, SITE_CONFIG.siteUrl),
          width: SITE_CONFIG.logoWidth,
          height: SITE_CONFIG.logoHeight,
          alt: `${SITE_CONFIG.name} — ${title}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [formatCanonicalUrl(ogImage, SITE_CONFIG.siteUrl)],
    },
  };
}

export function getOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_CONFIG.name,
    alternateName: SITE_CONFIG.brandMarkName,
    url: SITE_CONFIG.siteUrl,
    logo: formatCanonicalUrl(SITE_CONFIG.logoPath, SITE_CONFIG.siteUrl),
    slogan: SITE_CONFIG.tagline,
    description: SITE_CONFIG.description,
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "corporate inquiries",
        email: SITE_CONFIG.contact.email,
        availableLanguage: ["English"],
      },
    ],
  };
}

export function getWebSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.siteUrl,
    description: SITE_CONFIG.description,
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
    },
  };
}

export function getBreadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: formatCanonicalUrl(item.path, SITE_CONFIG.siteUrl),
    })),
  };
}
