import type { NavItem, PillarItem } from "@/types";

export const SITE_CONFIG = {
  name: "Nexora Internationals",
  brandMarkName: "Nexora Technology",
  tagline: "The Next Era of Growth & Innovation",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://www.nexorainternationals.com",
  logoPath: "/images/nexora-logo.jpg",
  logoWidth: 1024,
  logoHeight: 438,
  description:
    "Nexora Internationals delivers resilient enterprise software architectures, digital platforms, and modern technology systems built for international standards.",
  // EDITABLE CONTACT DETAILS: Update with official corporate addresses and verified social handles before go-live.
  contact: {
    email: "contact@nexorainternationals.com",
    careersEmail: "careers@nexorainternationals.com",
    legalEmail: "legal@nexorainternationals.com",
    phone: "+1 (000) 000-0000 [Editable]",
    headquarters: "Global Technology & Operations Hub [Editable Address]",
    hours: "Monday – Friday, 09:00 – 18:00 UTC",
  },
  socialLinks: [
    // Replace '#' or update with verified corporate URLs when supplied
    { label: "LinkedIn", href: "/contact?inquiry=linkedin", external: false },
    { label: "GitHub", href: "/contact?inquiry=github", external: false },
    { label: "X / Twitter", href: "/contact?inquiry=social", external: false },
  ],
} as const;

export const MAIN_NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Careers", href: "/careers" },
  { label: "FAQ", href: "/faq" },
];

export const CORPORATE_PILLARS: PillarItem[] = [
  {
    id: "architecture",
    step: "01",
    title: "Architectural Precision",
    subtitle: "Engineered from first principles",
    description:
      "Every engagement begins with structured system modeling, strict domain boundaries, and resilience patterns designed to endure long-term operational growth.",
    highlights: [
      "Modular TypeScript & API contracts",
      "Fault-tolerant cloud topology",
      "Maintainable, documented codebases",
    ],
  },
  {
    id: "security",
    step: "02",
    title: "Governance & Trust",
    subtitle: "Security woven into every layer",
    description:
      "International organizations require verifiable security postures, clean compliance boundaries, and transparent delivery governance from day one.",
    highlights: [
      "Zero-trust access patterns",
      "Strict input & schema validation",
      "Auditable release pipelines",
    ],
  },
  {
    id: "experience",
    step: "03",
    title: "Human-Centered Interfaces",
    subtitle: "Clarity at enterprise scale",
    description:
      "Complex operational ecosystems deserve crisp, accessible, high-performance interfaces that empower teams rather than slowing them down.",
    highlights: [
      "Accessible WCAG-aligned workflows",
      "Sub-second interactive responsiveness",
      "Consistent cross-device ergonomics",
    ],
  },
  {
    id: "evolution",
    step: "04",
    title: "Sustainable Evolution",
    subtitle: "Built for the next era of innovation",
    description:
      "Technology investments must adapt gracefully as markets shift. We design decoupled systems that evolve cleanly without costly rewrites.",
    highlights: [
      "Observability & telemetry readiness",
      "Incremental modernization pathways",
      "Knowledge transfer & team enablement",
    ],
  },
];

export const ABOUT_STORY_STAGES = [
  {
    phase: "Discovery & Alignment",
    title: "Mapping Business Reality to Technical Architecture",
    summary:
      "Before a single line of production code is written, Nexora Internationals aligns stakeholders, operational constraints, compliance rules, and measurable technical objectives.",
  },
  {
    phase: "System Design",
    title: "Designing Resilient Multi-Layer Foundations",
    summary:
      "We establish cohesive data models, cloud infrastructure blueprints, and design systems so every team works from a unified architectural source of truth.",
  },
  {
    phase: "Iterative Engineering",
    title: "Disciplined Delivery with Continuous Verification",
    summary:
      "Production milestones are delivered incrementally with automated testing, performance profiling, accessibility validation, and transparent stakeholder reviews.",
  },
  {
    phase: "Global Readiness",
    title: "Hardening, Launch & Long-Term Stewardship",
    summary:
      "We prepare systems for real-world international traffic with observability, disaster-recovery readiness, documentation, and structured post-launch enablement.",
  },
];

export const CORE_VALUES = [
  {
    title: "Engineering Rigor",
    description:
      "We favor durable engineering decisions, clean abstractions, and verified quality over shortcuts or superficial trends.",
  },
  {
    title: "Transparent Partnership",
    description:
      "Clients receive clear technical reasoning, honest risk assessments, and full visibility into architecture and delivery.",
  },
  {
    title: "Global Standards",
    description:
      "From semantic accessibility and SEO precision to security hygiene, our work is held to international enterprise benchmarks.",
  },
  {
    title: "Purposeful Innovation",
    description:
      "We adopt modern capabilities—from interactive 3D visualization to intelligent automation—strictly where they create tangible value.",
  },
];

export const ENGINEERING_STACK_GROUPS = [
  {
    category: "Frontend & Interactive Experience",
    items: ["Next.js App Router", "React 19", "TypeScript", "Tailwind CSS", "Three.js / WebGL", "GSAP & Framer Motion"],
  },
  {
    category: "Platform & Cloud Foundations",
    items: ["Node.js Services", "REST & GraphQL APIs", "Containerized Workloads", "Edge Delivery", "CI/CD Automation", "Observability"],
  },
  {
    category: "Quality, Security & SEO",
    items: ["Schema Validation", "Core Web Vitals Tuning", "WCAG Accessibility", "Structured Metadata", "Automated Testing", "Security Headers"],
  },
];
