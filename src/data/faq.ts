import type { FaqItem } from "@/types";

export const FAQ_DATA: FaqItem[] = [
  {
    id: "engagement-model",
    category: "Working with Nexora",
    question: "How does Nexora Internationals initiate a new technology engagement?",
    answer:
      "Every engagement starts with a structured discovery and architecture alignment session. We review your business goals, existing technical landscape, security or compliance constraints, and delivery timeline before proposing a scoped engineering roadmap.",
  },
  {
    id: "editable-placeholders",
    category: "Working with Nexora",
    question: "Can service scopes and project requirements be tailored to our organization?",
    answer:
      "Yes. Our modular engineering approach adapts to each organization's domain, regulatory environment, and internal engineering capacity—whether you need end-to-end platform delivery or targeted architectural modernization.",
  },
  {
    id: "tech-stack",
    category: "Technology & Standards",
    question: "What core technologies does Nexora Internationals specialize in?",
    answer:
      "Our frontend and interactive architecture centers on Next.js, React, TypeScript, Tailwind CSS, GSAP, and Three.js/WebGL, paired with resilient Node.js/API backends, cloud infrastructure automation, and strict validation tooling.",
  },
  {
    id: "performance-accessibility",
    category: "Technology & Standards",
    question: "How do you balance rich 3D animations with website performance and SEO?",
    answer:
      "Heavy 3D WebGL canvases are dynamically loaded on the client without blocking initial HTML rendering, paired with server-rendered semantic markup, Next.js Image optimization, strict metadata, and automatic fallbacks for reduced-motion preferences.",
  },
  {
    id: "security-privacy",
    category: "Security & Governance",
    question: "How are security, data privacy, and code quality enforced during delivery?",
    answer:
      "We apply strict TypeScript typing, server-side schema validation (such as Zod), least-privilege access principles, secure HTTP headers, and automated linting/typechecking before every release.",
  },
  {
    id: "post-launch",
    category: "Delivery & Support",
    question: "What happens after a platform launches into production?",
    answer:
      "We deliver complete documentation, architectural handoff sessions for your internal teams, and optional ongoing maintenance, observability tuning, and iterative feature expansion agreements.",
  },
];
