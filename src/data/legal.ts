import type { LegalSection } from "@/types";

export const TERMS_SECTIONS: LegalSection[] = [
  {
    id: "acceptance",
    title: "1. Acceptance of Terms",
    paragraphs: [
      "By accessing or using the Nexora Internationals website and related digital properties, you agree to be bound by these Terms and Conditions and all applicable laws and regulations. If you do not agree with any part of these terms, please discontinue use of this website.",
      "Note: These corporate terms serve as a structured baseline and should be reviewed by Nexora Internationals legal counsel prior to formal commercial launch.",
    ],
  },
  {
    id: "intellectual-property",
    title: "2. Intellectual Property & Brand Assets",
    paragraphs: [
      "All trademarks, official brand marks (including the Nexora Technology / Nexora Internationals logo), visual designs, architectural layouts, source code, and textual content displayed on this site remain the intellectual property of Nexora Internationals or its respective licensors.",
      "You may not reproduce, modify, redistribute, or commercially exploit any brand marks or site materials without prior written authorization from Nexora Internationals.",
    ],
  },
  {
    id: "use-of-website",
    title: "3. Permitted Use & Prohibited Conduct",
    paragraphs: [
      "You agree to use this website strictly for lawful informational and business inquiry purposes.",
    ],
    bullets: [
      "Do not attempt to probe, scan, or test the vulnerability of any system or bypass security measures.",
      "Do not submit automated spam, malicious payloads, or misleading inquiries through the contact endpoints.",
      "Do not misrepresent your affiliation with Nexora Internationals.",
    ],
  },
  {
    id: "informational-content",
    title: "4. Informational Purpose & No Warranty",
    paragraphs: [
      "Materials on this website are provided for general corporate and informational purposes. Unless governed by a separate executed Master Services Agreement (MSA) or Statement of Work (SOW), website descriptions do not constitute a binding commercial offer or service warranty.",
    ],
  },
  {
    id: "limitation-of-liability",
    title: "5. Limitation of Liability",
    paragraphs: [
      "To the maximum extent permitted by applicable law, Nexora Internationals shall not be liable for any indirect, incidental, consequential, or special damages arising out of or in connection with your access to or inability to use this website.",
    ],
  },
  {
    id: "governing-contact",
    title: "6. Revisions & Legal Contact",
    paragraphs: [
      "Nexora Internationals reserves the right to update these Terms and Conditions at any time by publishing the revised version on this page. Questions regarding these terms may be directed via our Contact page or legal@nexorainternationals.com.",
    ],
  },
];

export const PRIVACY_SECTIONS: LegalSection[] = [
  {
    id: "overview",
    title: "1. Privacy Commitment",
    paragraphs: [
      "Nexora Internationals respects your privacy and is committed to handling business inquiry and website interaction data transparently and responsibly.",
      "Note: This privacy policy provides a structured corporate framework and should be finalized with Nexora Internationals legal and compliance advisors according to your operating jurisdictions.",
    ],
  },
  {
    id: "data-collected",
    title: "2. Information We Collect",
    paragraphs: [
      "We minimize data collection to what is directly necessary to operate this website and respond to your inquiries:",
    ],
    bullets: [
      "Contact Inquiry Data: Full name, business email address, optional organization name, subject, and message submitted voluntarily through the Contact form.",
      "Preference Storage: Your selected Light or Dark visual theme preference stored locally in your browser (localStorage).",
      "Standard Server Diagnostics: Basic request metadata handled by hosting infrastructure for security and reliability.",
    ],
  },
  {
    id: "how-we-use",
    title: "3. How We Use Submitted Information",
    paragraphs: [
      "Information submitted through our contact channels is used exclusively to evaluate and respond to your business, partnership, or career inquiry, and to maintain an auditable record of communication.",
      "Nexora Internationals does not sell, rent, or trade your contact information to third-party data brokers.",
    ],
  },
  {
    id: "retention-security",
    title: "4. Data Security & Retention",
    paragraphs: [
      "We implement appropriate technical and organizational safeguards—including encrypted transport, schema validation, and restricted access—to protect inquiry data against unauthorized access or disclosure. Inquiry records are retained only for as long as necessary to fulfill the purpose of communication or comply with legal obligations.",
    ],
  },
  {
    id: "your-rights",
    title: "5. Your Rights & Choices",
    paragraphs: [
      "Depending on your jurisdiction, you may request access to, correction of, or deletion of personal contact information you have submitted to us. You may also clear your browser's local storage at any time to reset theme preferences.",
    ],
  },
  {
    id: "privacy-contact",
    title: "6. Privacy Inquiries",
    paragraphs: [
      "To exercise privacy rights or ask questions about data handling practices at Nexora Internationals, please reach out via our Contact page or email legal@nexorainternationals.com.",
    ],
  },
];
