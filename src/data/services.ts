import type { ServiceItem } from "@/types";

/**
 * EDITABLE SERVICE CATALOG
 * Replace or refine these service definitions with official Nexora Internationals
 * service lines when finalized by stakeholders.
 */
export const SERVICES_DATA: ServiceItem[] = [
  {
    id: "enterprise-web-platforms",
    slug: "enterprise-web-platforms",
    title: "Enterprise Web Platforms",
    shortTitle: "Web Platforms",
    category: "Digital Engineering",
    summary:
      "Editable Service Template — High-performance corporate portals, customer ecosystems, and multi-region web applications engineered with modern React and Next.js.",
    description:
      "We architect scalable, SEO-ready web platforms designed for international reach, strict security posture, and effortless content and product governance.",
    capabilities: [
      "Next.js App Router & SSR/ISR architecture",
      "Multi-language & multi-region readiness",
      "Design system & component library engineering",
      "Core Web Vitals & technical SEO optimization",
    ],
    deliverables: [
      "Technical architecture specification",
      "Production component design system",
      "Automated CI/CD & verification suite",
    ],
    iconName: "globe",
    isEditableTemplate: true,
  },
  {
    id: "custom-software-systems",
    slug: "custom-software-systems",
    title: "Custom Software & API Systems",
    shortTitle: "Software Systems",
    category: "Core Engineering",
    summary:
      "Editable Service Template — Tailored operational software, distributed APIs, and enterprise integrations built around real organizational workflows.",
    description:
      "From internal operational hubs to mission-critical integration backbones, we build cleanly typed software systems that eliminate manual friction and data silos.",
    capabilities: [
      "Domain-driven backend & API architecture",
      "Legacy system integration & data synchronization",
      "Role-based access & audit logging",
      "Contract-first validation & documentation",
    ],
    deliverables: [
      "Typed API schemas & OpenAPI documentation",
      "Modular service implementation",
      "Operational runbooks & handoff guides",
    ],
    iconName: "cpu",
    isEditableTemplate: true,
  },
  {
    id: "cloud-infrastructure",
    slug: "cloud-infrastructure",
    title: "Cloud Architecture & DevOps",
    shortTitle: "Cloud & DevOps",
    category: "Infrastructure",
    summary:
      "Editable Service Template — Resilient cloud environments, automated delivery pipelines, and high-availability infrastructure built for scale.",
    description:
      "We design deterministic infrastructure-as-code setups and observability pipelines that keep global applications fast, secure, and cost-predictable.",
    capabilities: [
      "Cloud topology & container orchestration",
      "Zero-downtime deployment pipelines",
      "Telemetry, logging & alerting baselines",
      "Disaster recovery & resilience planning",
    ],
    deliverables: [
      "Infrastructure blueprint & IaC modules",
      "CI/CD release automation",
      "Monitoring & incident response checklist",
    ],
    iconName: "layers",
    isEditableTemplate: true,
  },
  {
    id: "interactive-product-design",
    slug: "interactive-product-design",
    title: "UI/UX & Interactive 3D Experiences",
    shortTitle: "Interactive Design",
    category: "Experience Design",
    summary:
      "Editable Service Template — Executive digital flagships, interactive product showcases, and structured UX systems uniting visual craft with usability.",
    description:
      "We combine disciplined information architecture with refined motion, WebGL/3D visual storytelling, and strict accessibility standards.",
    capabilities: [
      "Information architecture & UX prototyping",
      "Interactive 3D & WebGL visual systems",
      "Motion choreography respecting reduced motion",
      "WCAG AA contrast & keyboard navigation",
    ],
    deliverables: [
      "Interactive UI architecture & tokens",
      "Responsive 3D & motion components",
      "Cross-device usability validation",
    ],
    iconName: "compass",
    isEditableTemplate: true,
  },
  {
    id: "digital-transformation",
    slug: "digital-transformation",
    title: "Digital Modernization & Advisory",
    shortTitle: "Modernization",
    category: "Strategy & Execution",
    summary:
      "Editable Service Template — Structured roadmaps to modernize aging platforms, unify fragmented tooling, and elevate engineering velocity.",
    description:
      "We help leadership teams evaluate existing technical debt, prioritize high-impact modernization tracks, and execute phased migrations without operational disruption.",
    capabilities: [
      "Technical architecture & codebase audits",
      "Phased strangler-pattern migration plans",
      "Performance & security remediation",
      "Engineering governance & standards setup",
    ],
    deliverables: [
      "Executive technical assessment report",
      "Phased modernization roadmap",
      "Reference implementation & team enablement",
    ],
    iconName: "workflow",
    isEditableTemplate: true,
  },
  {
    id: "security-governance",
    slug: "security-governance",
    title: "Application Security & Compliance Readiness",
    shortTitle: "Security & Trust",
    category: "Assurance",
    summary:
      "Editable Service Template — Defense-in-depth application hardening, privacy-by-design workflows, and enterprise compliance readiness.",
    description:
      "We embed security engineering into every lifecycle stage—from threat modeling and strict validation boundaries to privacy-aware data architecture.",
    capabilities: [
      "Application threat modeling & hardening",
      "Authentication & authorization architecture",
      "Content security & transport policies",
      "Privacy-by-design data retention controls",
    ],
    deliverables: [
      "Security posture & control matrix",
      "Hardened authentication & API layer",
      "Verification & dependency hygiene audit",
    ],
    iconName: "shield",
    isEditableTemplate: true,
  },
];
