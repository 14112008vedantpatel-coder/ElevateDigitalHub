export interface ProcessStep {
  number: string;
  title: string;
  shortTitle: string;
  description: string;
  deliverable: string;
}

export interface WhyChooseItem {
  number: string;
  title: string;
  description: string;
}

export interface CaseStudyPlaceholder {
  id: string;
  label: string;
  sectorSlug: string;
  sectorName: string;
  serviceFocus: string;
  title: string;
  problemFramework: string;
  workDeliveredFramework: string;
  timeframePlaceholder: string;
  resultPlaceholder: string;
}

export interface FaqItem {
  id: string;
  category: 'General' | 'Packages & Pricing' | 'Process & Reporting' | 'Business & Compliance';
  question: string;
  answer: string;
}

export interface InsightGuide {
  id: string;
  category: string;
  title: string;
  summary: string;
  readScope: string;
  sectorSlug?: string;
}

/**
 * Process steps aligned to prompt & PRD p. 13:
 * Discover -> Research -> Strategy -> Execution -> Optimisation -> Reporting
 */
export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Business Discovery',
    shortTitle: 'Discovery',
    description:
      'We learn how your business earns revenue, what your ideal buyer looks like, which locations you serve, and how enquiries are currently handled.',
    deliverable: 'Discovery summary & goal alignment notes',
  },
  {
    number: '02',
    title: 'Research & Audit',
    shortTitle: 'Research',
    description:
      'We review your existing website, search visibility, local listings, competitors, enquiry forms and follow-up gaps across your specific sector.',
    deliverable: 'Digital gap audit & benchmark observations',
  },
  {
    number: '03',
    title: 'Strategy & Roadmap',
    shortTitle: 'Strategy',
    description:
      'We map the right channels, landing structure, lead-qualification flow, realistic monthly tier and clear exclusions into a written scope.',
    deliverable: 'Written strategy, KPI definitions & scope',
  },
  {
    number: '04',
    title: 'Build & Execution',
    shortTitle: 'Execution',
    description:
      'We build or refine your web assets, SEO structure, campaigns, WhatsApp routing and CRM pipeline—keeping accounts under your ownership.',
    deliverable: 'Live digital assets, tracking & campaigns',
  },
  {
    number: '05',
    title: 'Ongoing Optimisation',
    shortTitle: 'Optimisation',
    description:
      'We monitor enquiry quality, landing-page friction, keyword movement and response workflows, refining what improves real buyer conversations.',
    deliverable: 'Monthly optimisation log & iteration actions',
  },
  {
    number: '06',
    title: 'Transparent Reporting',
    shortTitle: 'Reporting',
    description:
      'You receive plain-language reporting focused on spend, enquiries, qualified leads, bookings or site visits, response time and next priorities.',
    deliverable: 'Monthly executive review & next-step plan',
  },
];

export const WHY_CHOOSE_EDH: WhyChooseItem[] = [
  {
    number: '01',
    title: 'Business Outcomes Before Channels',
    description:
      'We do not start by selling social-media posts or vanity clicks. We diagnose whether your bottleneck is visibility, enquiry quality, follow-up, or conversion—then build the system around it.',
  },
  {
    number: '02',
    title: 'Sector-Specific Thinking',
    description:
      'A Gujarat industrial manufacturer, a rooftop solar EPC, and a diagnostic clinic do not buy digital growth the same way. Every recommendation reflects your sector’s real buyer journey.',
  },
  {
    number: '03',
    title: 'Transparent Scope & Separate Ad Spend',
    description:
      'Written deliverables, clear Small/Medium/Large tiers, separate one-time setup quotes, and client-owned ad accounts ensure there are no hidden margins or blurred expectations.',
  },
  {
    number: '04',
    title: 'No Fabricated Promises',
    description:
      'We never guarantee fixed sales, leads, rankings, admissions, or ROAS. We focus on measurable systems, honest reporting and disciplined execution.',
  },
];

/**
 * Editable portfolio / case-study framework (PRD p. 13 & p. 18).
 * Strictly zero invented client names, logos, or fabricated metrics.
 */
export const CASE_STUDY_PLACEHOLDERS: CaseStudyPlaceholder[] = [
  {
    id: 'cs-manufacturing',
    label: 'Editable Template · Replace With Verified Project',
    sectorSlug: 'manufacturing-industrial',
    sectorName: 'Manufacturing & Industrial B2B',
    serviceFocus: 'Website Catalogue · Technical SEO · RFQ CRM',
    title: '[Case Study Placeholder] Industrial B2B Product Catalogue & RFQ Engine',
    problemFramework:
      'Outline the verified client challenge (e.g. outdated catalogue, low supplier visibility, untracked RFQs).',
    workDeliveredFramework:
      'Document the actual scope delivered (e.g. product pages, technical SEO, RFQ routing, CRM pipeline stages).',
    timeframePlaceholder: '[EDIT: Project Timeframe]',
    resultPlaceholder: '[EDIT: Verified Result & Written Approval Required]',
  },
  {
    id: 'cs-solar',
    label: 'Editable Template · Replace With Verified Project',
    sectorSlug: 'solar-energy',
    sectorName: 'Solar, Energy & Sustainability',
    serviceFocus: 'Landing Funnel · Google Search · WhatsApp CRM',
    title: '[Case Study Placeholder] Rooftop Solar Site-Survey Lead System',
    problemFramework:
      'Outline the verified client challenge (e.g. unqualified quote requests, slow follow-up, missed site surveys).',
    workDeliveredFramework:
      'Document the actual scope delivered (e.g. residential/C&I landing pages, bill qualification, WhatsApp reminders).',
    timeframePlaceholder: '[EDIT: Project Timeframe]',
    resultPlaceholder: '[EDIT: Verified Result & Written Approval Required]',
  },
  {
    id: 'cs-healthcare',
    label: 'Editable Template · Replace With Verified Project',
    sectorSlug: 'healthcare',
    sectorName: 'Healthcare & Diagnostics',
    serviceFocus: 'Compliant Website · Local SEO · Booking Flow',
    title: '[Case Study Placeholder] Clinic Local Visibility & Appointment Access',
    problemFramework:
      'Outline the verified client challenge (e.g. incomplete doctor info, missed calls, weak Maps visibility).',
    workDeliveredFramework:
      'Document the actual scope delivered (e.g. specialty pages, Google Business Profile, ethical booking flow).',
    timeframePlaceholder: '[EDIT: Project Timeframe]',
    resultPlaceholder: '[EDIT: Verified Result & Written Approval Required]',
  },
];

export const GENERAL_FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'General',
    question: 'What makes Elevate Digital Hub different from a social-media posting agency?',
    answer:
      'Elevate Digital Hub connects your entire digital growth flow—from online discovery and buyer trust to lead capture, WhatsApp/CRM follow-up and monthly reporting. We recommend only the channels and systems aligned to your business problem.',
  },
  {
    id: 'faq-2',
    category: 'General',
    question: 'Which regions do you work with?',
    answer:
      'Our primary execution focus is Gujarat, while our digital growth systems, websites, SEO and remote consulting workflows serve businesses across India.',
  },
  {
    id: 'faq-3',
    category: 'Packages & Pricing',
    question: 'Why does each business sector have a slightly different package price?',
    answer:
      'Every sector carries different execution work—for example, e-commerce CRO and creative testing, export country pages, or compliance review for healthcare and finance require more time than a single-outlet local setup. Instead of confusing price ranges, each of the 60 sector packages displays one exact monthly agency fee excluding 18% GST.',
  },
  {
    id: 'faq-4',
    category: 'Packages & Pricing',
    question: 'What is excluded from the monthly package fee?',
    answer:
      'Monthly fees cover agency strategy, management, optimisation and reporting only. Applicable 18% GST, paid advertising spend (Google, Meta, LinkedIn, YouTube), one-time website/store/CRM setup projects, third-party software subscriptions, hosting, domains, WhatsApp API fees and on-site photography/video shoots are excluded unless explicitly listed in a signed proposal.',
  },
  {
    id: 'faq-5',
    category: 'Packages & Pricing',
    question: 'Who owns the website, ad accounts and customer leads?',
    answer:
      'You do. Client ad accounts, media spend, website assets and lead data remain strictly under client ownership. We work through partner/role access rather than asking for personal passwords.',
  },
  {
    id: 'faq-6',
    category: 'Process & Reporting',
    question: 'How does monthly reporting work?',
    answer:
      'Monthly reporting covers actual spend, total enquiries, qualified leads, booked calls or site visits, quotations or sales (where shared), cost per qualified lead, response time and clear next actions.',
  },
  {
    id: 'faq-7',
    category: 'Process & Reporting',
    question: 'Do you guarantee a specific number of leads, sales, or Google rankings?',
    answer:
      'No. Real market demand, pricing, competition, seasonality and sales follow-up affect final outcomes. We commit to disciplined execution, transparent scope, clean tracking and honest reporting—never fabricated guarantees.',
  },
  {
    id: 'faq-8',
    category: 'Business & Compliance',
    question: 'How do you handle regulated sectors such as healthcare, finance, or real estate?',
    answer:
      'For healthcare, finance, insurance, pharma, education and RERA-covered real estate, we keep copy factual and compliance-aware, avoid collecting sensitive identity/health data in general enquiry forms, and require client review before publishing claims or launching ads.',
  },
  {
    id: 'faq-9',
    category: 'Business & Compliance',
    question: 'What if my business type is not listed among the 20 businesses?',
    answer:
      'Our 20-sector menu covers the core business types prioritised for our website structure. Contact us through the consultation form with your business details and we will advise whether our growth systems fit your needs.',
  },
];

export const INSIGHT_GUIDES: InsightGuide[] = [
  {
    id: 'guide-b2b',
    category: 'B2B Growth Checklist',
    title: 'What Every Industrial Website Needs Before Running Google Ads',
    summary:
      'Technical product pages, clear RFQ fields, trust credentials and CRM routing steps that protect B2B ad budgets.',
    readScope: 'Editable Guide Outline',
    sectorSlug: 'manufacturing-industrial',
  },
  {
    id: 'guide-solar',
    category: 'Lead Quality',
    title: 'Structuring Rooftop Solar Forms to Prioritise Site Surveys',
    summary:
      'Simple bill-range, location and roof-type questions that help solar EPC teams spend more time on serious prospects.',
    readScope: 'Editable Guide Outline',
    sectorSlug: 'solar-energy',
  },
  {
    id: 'guide-healthcare',
    category: 'Trust & Privacy',
    title: 'Practical Website Hygiene for Clinics and Diagnostic Centres',
    summary:
      'Organising doctor timings, Maps listings and non-sensitive appointment requests without aggressive medical claims.',
    readScope: 'Editable Guide Outline',
    sectorSlug: 'healthcare',
  },
];

export const OPERATING_PRINCIPLES = [
  {
    title: 'Plain language first',
    description:
      'We explain strategies, reports and technical trade-offs in clear business terms instead of hiding behind agency jargon.',
  },
  {
    title: 'Written scope & clear terms',
    description:
      'Deliverables, revisions, client responsibilities, exclusions and advance/retainer billing schedules are confirmed before work begins.',
  },
  {
    title: 'Privacy & ownership respect',
    description:
      'We collect only the enquiry data needed, use least-privilege partner access and keep ad accounts and leads under client control.',
  },
  {
    title: 'Measured progress over hype',
    description:
      'Every project begins by establishing clean tracking baselines so decisions rely on real enquiry and pipeline evidence.',
  },
];
