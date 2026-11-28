import type { ProjectCategory, ProjectItem } from "@/types";

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "All",
  "Enterprise Platforms",
  "Cloud & Infrastructure",
  "Digital Transformation",
  "Applied Intelligence",
];

/**
 * EDITABLE PORTFOLIO TEMPLATES
 * These entries serve as structured case-study templates with architectural concept previews
 * until verified Nexora Internationals client projects and photography are supplied.
 */
export const PROJECTS_DATA: ProjectItem[] = [
  {
    slug: "global-enterprise-operations-portal",
    title: "Global Enterprise Operations Portal",
    client: "Enterprise Sector [Editable Case Study Template]",
    category: "Enterprise Platforms",
    year: "Template",
    location: "Multi-Region Architecture",
    summary:
      "Editable Case Study — Unified multi-division web portal consolidating regional reporting, role-based access, and real-time operational workflows.",
    overview:
      "A structured reference architecture demonstrating how Nexora Internationals unifies fragmented regional web portals into one cohesive, high-speed corporate platform with strict access controls and clear executive visibility.",
    challenge:
      "Organizations operating across borders often contend with disconnected legacy dashboards, inconsistent branding, slow page transitions, and duplicated maintenance across regional teams.",
    solution:
      "Designed a modular Next.js App Router platform backed by unified design tokens, edge-cached public layers, strict schema-validated APIs, and role-segmented internal views.",
    features: [
      "Unified multi-region design system and layout architecture",
      "Role-aware navigation with strict session boundaries",
      "Accessible data tables with keyboard-first filtering",
      "Automated SEO & OpenGraph governance for public portals",
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL"],
    outcomes: [
      "Pending verified client metrics — replace with approved project outcomes upon publication.",
    ],
    image: "/images/projects/enterprise-core.svg",
    imageAlt: "Architectural concept preview for Global Enterprise Operations Portal",
    featured: true,
    isEditableTemplate: true,
  },
  {
    slug: "multi-region-cloud-mesh-blueprint",
    title: "Multi-Region Cloud Mesh Blueprint",
    client: "Infrastructure Track [Editable Case Study Template]",
    category: "Cloud & Infrastructure",
    year: "Template",
    location: "Distributed Cloud",
    summary:
      "Editable Case Study — Fault-tolerant multi-region service mesh and automated deployment topology built for international availability.",
    overview:
      "A blueprint for resilient service distribution across geographic zones, combining deterministic infrastructure definitions, automated health probing, and zero-downtime release orchestration.",
    challenge:
      "Single-region deployments expose international users to elevated latency and create single points of failure during maintenance windows or regional network disruptions.",
    solution:
      "Architected an active-active routing layer paired with containerized stateless services, automated rollback guardrails, and centralized telemetry dashboards.",
    features: [
      "Deterministic infrastructure-as-code provisioning",
      "Automated progressive rollout and health verification",
      "Centralized structured logging and alert routing",
      "Encrypted inter-service communication boundaries",
    ],
    technologies: ["Kubernetes", "Terraform", "Docker", "OpenTelemetry", "TypeScript"],
    outcomes: [
      "Pending verified client metrics — replace with approved project outcomes upon publication.",
    ],
    image: "/images/projects/cloud-mesh.svg",
    imageAlt: "Architectural concept preview for Multi-Region Cloud Mesh Blueprint",
    featured: true,
    isEditableTemplate: true,
  },
  {
    slug: "legacy-core-modernization-program",
    title: "Legacy Core Modernization Program",
    client: "Financial & Logistics [Editable Case Study Template]",
    category: "Digital Transformation",
    year: "Template",
    location: "Enterprise Modernization",
    summary:
      "Editable Case Study — Phased strangler-pattern migration transforming monolithic workflows into modular, maintainable web services.",
    overview:
      "Demonstrates Nexora Internationals' structured modernization methodology: decoupling high-value customer journeys from legacy monoliths without halting daily operations.",
    challenge:
      "Monolithic legacy applications slow feature delivery, complicate security patching, and create brittle dependencies across business units.",
    solution:
      "Introduced an API facade and event boundary to incrementally transition core workflows onto modern TypeScript services and a responsive React frontend.",
    features: [
      "Phased strangler-fig migration with zero business interruption",
      "Contract-tested API gateway layer",
      "Modern accessible UI replacing legacy desktop forms",
      "Comprehensive developer onboarding documentation",
    ],
    technologies: ["React", "Next.js", "TypeScript", "REST / OpenAPI", "Redis"],
    outcomes: [
      "Pending verified client metrics — replace with approved project outcomes upon publication.",
    ],
    image: "/images/projects/digital-transformation.svg",
    imageAlt: "Architectural concept preview for Legacy Core Modernization Program",
    featured: true,
    isEditableTemplate: true,
  },
  {
    slug: "decision-intelligence-workbench",
    title: "Executive Decision Intelligence Workbench",
    client: "Analytics & Strategy [Editable Case Study Template]",
    category: "Applied Intelligence",
    year: "Template",
    location: "Cross-Enterprise",
    summary:
      "Editable Case Study — Interactive data modeling and structured forecasting interface built with clarity, auditability, and speed.",
    overview:
      "A clean executive workspace designed to surface complex operational signals, scenario comparisons, and verifiable audit trails in an intuitive interface.",
    challenge:
      "Decision makers are frequently overwhelmed by dense spreadsheets and disconnected BI exports that lack interactive scenario exploration.",
    solution:
      "Engineered a responsive interactive canvas combining structured data pipelines, clear visual hierarchy, and exportable executive summaries.",
    features: [
      "Interactive scenario modeling and comparison views",
      "Strict data provenance and timestamped snapshots",
      "High-contrast Dark and Light theme parity",
      "Sub-second client state filtering",
    ],
    technologies: ["Next.js", "TypeScript", "Three.js", "D3 / SVG", "Python API"],
    outcomes: [
      "Pending verified client metrics — replace with approved project outcomes upon publication.",
    ],
    image: "/images/projects/applied-intelligence.svg",
    imageAlt: "Architectural concept preview for Executive Decision Intelligence Workbench",
    featured: false,
    isEditableTemplate: true,
  },
  {
    slug: "international-partner-ecosystem-hub",
    title: "International Partner Ecosystem Hub",
    client: "Global B2B Network [Editable Case Study Template]",
    category: "Enterprise Platforms",
    year: "Template",
    location: "Global Partner Portal",
    summary:
      "Editable Case Study — Self-service onboarding, documentation, and partner resource portal structured for international B2B ecosystems.",
    overview:
      "An international-grade partner portal bringing together onboarding workflows, technical documentation, and support intake in one unified digital flagship.",
    challenge:
      "Global partner networks suffer when documentation, onboarding approvals, and technical requests live across scattered email threads and static PDFs.",
    solution:
      "Built a structured portal featuring guided onboarding steps, searchable documentation modules, and validated API-driven support routing.",
    features: [
      "Structured partner onboarding & verification flows",
      "Fast static-generated knowledge architecture",
      "Automated sitemap & international SEO structure",
      "Integrated inquiry routing and status tracking",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Zod"],
    outcomes: [
      "Pending verified client metrics — replace with approved project outcomes upon publication.",
    ],
    image: "/images/projects/global-portal.svg",
    imageAlt: "Architectural concept preview for International Partner Ecosystem Hub",
    featured: false,
    isEditableTemplate: true,
  },
  {
    slug: "zero-trust-governance-control-plane",
    title: "Zero-Trust Governance Control Plane",
    client: "Security & Compliance [Editable Case Study Template]",
    category: "Cloud & Infrastructure",
    year: "Template",
    location: "Enterprise Security",
    summary:
      "Editable Case Study — Centralized security policy visibility, audit trail verification, and compliance posture console.",
    overview:
      "A governance-first interface enabling security and engineering leaders to review service compliance, access policies, and release verification gates from a single pane.",
    challenge:
      "Maintaining visibility across distributed repositories, cloud policies, and third-party dependencies becomes unmanageable without unified governance tooling.",
    solution:
      "Designed a modular control plane architecture emphasizing strict role verification, immutable audit events, and clear remediation workflows.",
    features: [
      "Policy-as-code verification indicators",
      "Structured audit event inspection",
      "Clear remediation checklists per environment",
      "Strict security headers and CSP enforcement",
    ],
    technologies: ["TypeScript", "Next.js", "Node.js", "OAuth 2.0 / OIDC", "CI/CD"],
    outcomes: [
      "Pending verified client metrics — replace with approved project outcomes upon publication.",
    ],
    image: "/images/projects/security-governance.svg",
    imageAlt: "Architectural concept preview for Zero-Trust Governance Control Plane",
    featured: false,
    isEditableTemplate: true,
  },
];
