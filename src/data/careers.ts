import type { CareerRole } from "@/types";

export const CAREERS_CULTURE_PILLARS = [
  {
    title: "Craft Over Noise",
    description:
      "We value engineers and designers who care deeply about clean architecture, readable code, accessibility, and measurable user outcomes.",
  },
  {
    title: "International Collaboration",
    description:
      "Clear written communication, asynchronous rigor, and mutual respect allow distributed specialists to collaborate smoothly across time zones.",
  },
  {
    title: "Continuous Mastery",
    description:
      "Technology evolves rapidly. We invest time in evaluating modern tooling thoughtfully—adopting what endures and skipping passing hype.",
  },
];

/**
 * EDITABLE CAREER TRACKS
 * Update with live open requisitions when recruitment windows are active.
 */
export const CAREER_ROLES: CareerRole[] = [
  {
    id: "senior-frontend-3d-engineer",
    title: "Senior Frontend & Creative Web Engineer [Editable Track]",
    department: "Frontend & Interactive Systems",
    location: "Remote / Hybrid [Editable]",
    type: "Talent Expression of Interest",
    summary:
      "Build high-performance Next.js platforms uniting TypeScript rigor, GSAP choreography, and interactive Three.js experiences.",
    responsibilities: [
      "Architect accessible, responsive interfaces in React, Next.js, and TypeScript",
      "Develop smooth WebGL/Three.js and GSAP animations with strict performance budgets",
      "Collaborate with UX and backend teams on end-to-end technical delivery",
    ],
    requirements: [
      "Strong production mastery of React, Next.js App Router, and TypeScript",
      "Experience with CSS architecture, motion design, and Core Web Vitals optimization",
      "Commitment to clean code, accessibility, and cross-browser reliability",
    ],
    isEditableTemplate: true,
  },
  {
    id: "systems-cloud-architect",
    title: "Full-Stack & Cloud Systems Engineer [Editable Track]",
    department: "Platform & Infrastructure",
    location: "Remote / Hybrid [Editable]",
    type: "Talent Expression of Interest",
    summary:
      "Design resilient API layers, data pipelines, and cloud deployment architectures for enterprise client platforms.",
    responsibilities: [
      "Design type-safe APIs, authentication boundaries, and scalable data schemas",
      "Automate CI/CD workflows, observability, and security verification",
      "Guide technical discovery and architectural documentation",
    ],
    requirements: [
      "Proficiency with TypeScript/Node.js or equivalent modern backend ecosystems",
      "Practical understanding of cloud infrastructure, containers, and security hygiene",
      "Clear architectural writing and collaborative problem-solving skills",
    ],
    isEditableTemplate: true,
  },
  {
    id: "product-ui-ux-architect",
    title: "Enterprise UI/UX & Design Systems Architect [Editable Track]",
    department: "Experience Design",
    location: "Remote / Hybrid [Editable]",
    type: "Talent Expression of Interest",
    summary:
      "Shape sophisticated corporate visual languages, interactive prototypes, and WCAG-compliant design systems.",
    responsibilities: [
      "Define cohesive design tokens, typography scales, and responsive layout grids",
      "Partner with engineers to translate interactive concepts into production components",
      "Conduct usability reviews across desktop, tablet, and mobile breakpoints",
    ],
    requirements: [
      "Portfolio demonstrating clean, restrained, enterprise-grade digital products",
      "Deep understanding of dark/light mode systems, contrast, and interaction hierarchy",
      "Fluency collaborating directly inside modern frontend component workflows",
    ],
    isEditableTemplate: true,
  },
];
