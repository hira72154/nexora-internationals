import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/data/company";
import { PROJECTS_DATA } from "@/data/projects";
import { formatCanonicalUrl } from "@/lib/utils";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const staticRoutes = [
    { path: "/", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/about", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/services", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/projects", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/contact", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/careers", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/faq", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/terms-and-conditions", priority: 0.4, changeFrequency: "yearly" as const },
    { path: "/privacy-policy", priority: 0.4, changeFrequency: "yearly" as const },
  ];

  const projectRoutes = PROJECTS_DATA.map((project) => ({
    url: formatCanonicalUrl(`/projects/${project.slug}`, SITE_CONFIG.siteUrl),
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [
    ...staticRoutes.map((route) => ({
      url: formatCanonicalUrl(route.path, SITE_CONFIG.siteUrl),
      lastModified,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    ...projectRoutes,
  ];
}
