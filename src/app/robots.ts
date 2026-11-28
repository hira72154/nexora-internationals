import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/data/company";
import { formatCanonicalUrl } from "@/lib/utils";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
    ],
    sitemap: formatCanonicalUrl("/sitemap.xml", SITE_CONFIG.siteUrl),
  };
}
