export type ThemeMode = "dark" | "light";

export interface NavItem {
  label: string;
  href: string;
  description?: string;
}

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  category: string;
  summary: string;
  description: string;
  capabilities: string[];
  deliverables: string[];
  iconName: "cpu" | "globe" | "layers" | "shield" | "workflow" | "compass";
  isEditableTemplate?: boolean;
}

export interface ProjectItem {
  slug: string;
  title: string;
  client: string;
  category: ProjectCategory;
  year: string;
  location: string;
  summary: string;
  overview: string;
  challenge: string;
  solution: string;
  features: string[];
  technologies: string[];
  outcomes: string[];
  image: string;
  imageAlt: string;
  featured: boolean;
  isEditableTemplate?: boolean;
}

export type ProjectCategory =
  | "All"
  | "Enterprise Platforms"
  | "Cloud & Infrastructure"
  | "Digital Transformation"
  | "Applied Intelligence";

export interface PillarItem {
  id: string;
  step: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
}

export interface FaqItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export interface CareerRole {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
  isEditableTemplate?: boolean;
}

export interface LegalSection {
  id: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface ContactSubmissionPayload {
  fullName: string;
  email: string;
  company?: string;
  subject: string;
  message: string;
  website?: string;
}

export interface ContactApiResponse {
  success: boolean;
  referenceId?: string;
  deliveryMode?: "smtp" | "intake-store";
  submittedAt?: string;
  message: string;
  fieldErrors?: Partial<Record<keyof ContactSubmissionPayload, string>>;
}
