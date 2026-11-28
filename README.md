# Nexora Internationals — Corporate 3D Interactive Website

A modern, multi-page corporate web platform built for **Nexora Internationals** using Next.js App Router, React 19, TypeScript, Tailwind CSS v4, GSAP + ScrollTrigger, Framer Motion, and Three.js / React Three Fiber.

## Tech Stack

- **Framework**: Next.js 15 (App Router), React 19, TypeScript (strict)
- **Styling**: Tailwind CSS v4 + CSS custom properties (Dark Navy / Midnight Blue & Light Sky / Off-White themes)
- **3D Graphics**: Three.js + `@react-three/fiber` + `@react-three/drei` (dynamically imported, client-only, reduced-motion safe)
- **Motion & Interactions**: GSAP + ScrollTrigger, Framer Motion, subtle element-level cursor tracking & magnetic CTAs (preserving normal OS cursor), 3D perspective tilt cards, swapping/stacking card deck
- **Backend Contact API**: `POST /api/contact` with Zod schema validation, honeypot spam protection, JSONL intake persistence (`storage/contact-submissions.jsonl`), and optional SMTP email delivery via Nodemailer

## Project Structure

```text
src/
├── app/
│   ├── api/contact/route.ts         # Validated contact intake & SMTP handler
│   ├── about/page.tsx               # /about
│   ├── careers/page.tsx             # /careers
│   ├── contact/page.tsx             # /contact
│   ├── faq/page.tsx                 # /faq
│   ├── privacy-policy/page.tsx      # /privacy-policy
│   ├── projects/
│   │   ├── page.tsx                 # /projects
│   │   └── [slug]/page.tsx          # /projects/[slug]
│   ├── services/page.tsx            # /services
│   ├── terms-and-conditions/page.tsx# /terms-and-conditions
│   ├── globals.css
│   ├── icon.tsx / apple-icon.tsx
│   ├── layout.tsx
│   ├── not-found.tsx
│   ├── page.tsx                     # /
│   ├── robots.ts
│   └── sitemap.ts
├── components/
│   ├── 3d/                          # HeroCanvas, HeroScene, TechLatticeCanvas
│   ├── animations/                  # ScrollProgressBar, ScrollReveal, ParallaxElement, PinnedStorySection, SwappingCardDeck, ScrollStackList
│   ├── layout/                      # Navbar, Footer
│   ├── providers/                   # ThemeProvider
│   ├── sections/                    # HeroSection, ProjectCard, ProjectsPortfolioClient, ContactForm, FaqAccordion, CtaSection
│   └── ui/                          # BrandLogo, ThemeToggle, GlassCard, TiltCard, CursorParallaxFrame, MagneticButton, Breadcrumbs, SectionHeader
├── data/                            # Editable business data modules (company, services, projects, faq, careers, legal)
├── hooks/                           # useTheme, useReducedMotion, useMediaQuery
├── lib/                             # seo.ts, gsap.ts, utils.ts
├── styles/                          # animations.css
└── types/                           # TypeScript domain interfaces
```

## Updating Editable Corporate Content

Official supplied logo asset is stored unmodified at `public/images/nexora-logo.jpg`.

Before production launch, customize the clearly marked editable templates in:
- `src/data/company.ts` — Official corporate contact email, phone, office headquarters address, and verified social URLs.
- `src/data/services.ts` — Official service lines, descriptions, and deliverables.
- `src/data/projects.ts` — Verified client case studies, metrics, and project photography (`public/images/projects/`).
- `src/data/careers.ts` — Live open job requisitions.
- `src/data/legal.ts` — Legal counsel-reviewed Terms & Conditions and Privacy Policy text.

## Getting Started

1. Copy `.env.example` to `.env.local` and configure `NEXT_PUBLIC_SITE_URL` and optional SMTP credentials.
2. Install dependencies:
   ```bash
   pnpm install
   ```
3. Run development server:
   ```bash
   pnpm dev
   ```
4. Verify TypeScript, lint, and production build:
   ```bash
   pnpm typecheck
   pnpm lint
   pnpm build
   ```
