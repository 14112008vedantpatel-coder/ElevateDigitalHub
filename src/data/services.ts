export interface ServiceItem {
  id: string;
  number: string;
  slug: string;
  name: string;
  shortLabel: string;
  problemSolved: string;
  summary: string;
  included: string[];
  benefits: string[];
  relevantSectorSlugs: string[];
  outcomeLabel: string;
}

export interface UniversalProblem {
  id: string;
  problem: string;
  shortLabel: string;
  solution: string;
  outcome: string;
  recommendedServiceId: string;
  recommendedPath: string;
}

/**
 * Universal Problem-to-Solution framework (PRD p. 4).
 */
export const UNIVERSAL_PROBLEMS: UniversalProblem[] = [
  {
    id: 'visibility',
    problem: 'Customers cannot find or verify the business',
    shortLabel: 'Low online visibility',
    solution: 'Website, SEO, Google Business Profile, proof structure and case-study frameworks.',
    outcome: 'Findability and credibility',
    recommendedServiceId: 'seo-local',
    recommendedPath: 'Website Foundation + SEO & Google Business Profile',
  },
  {
    id: 'enquiries',
    problem: 'Enquiries are irregular or low quality',
    shortLabel: 'Irregular or weak leads',
    solution: 'Search and social campaigns, targeted landing pages and lead qualification questions.',
    outcome: 'More relevant opportunities—not guaranteed sales',
    recommendedServiceId: 'paid-advertising',
    recommendedPath: 'Targeted Search/Meta Campaigns + Qualification Funnel',
  },
  {
    id: 'followup',
    problem: 'Leads are missed or followed up late',
    shortLabel: 'Missed follow-ups',
    solution: 'WhatsApp workflows, CRM routing, automated reminders and structured response processes.',
    outcome: 'Faster response and fewer missed enquiries',
    recommendedServiceId: 'crm-automation',
    recommendedPath: 'CRM Pipeline + WhatsApp Follow-Up Workflow',
  },
  {
    id: 'conversion',
    problem: 'Website traffic does not convert',
    shortLabel: 'Traffic not converting',
    solution: 'Conversion rate optimisation, clear offers, dedicated landing pages, tracking and testing.',
    outcome: 'Improved conversion efficiency',
    recommendedServiceId: 'cro-analytics',
    recommendedPath: 'Landing Page Redesign + CRO & Funnel Testing',
  },
  {
    id: 'reporting',
    problem: 'Owners cannot see what marketing produces',
    shortLabel: 'No clear reporting',
    solution: 'Analytics dashboards, call/form tracking, UTM attribution and structured monthly reviews.',
    outcome: 'Visibility into spend, leads and pipeline',
    recommendedServiceId: 'cro-analytics',
    recommendedPath: 'Call/Form Tracking + Monthly Pipeline Reporting',
  },
  {
    id: 'retention',
    problem: 'Repeat purchases or bookings are weak',
    shortLabel: 'Low repeat business',
    solution: 'Retention messaging, email and WhatsApp automation, review workflows and loyalty journeys.',
    outcome: 'Better repeat engagement',
    recommendedServiceId: 'crm-automation',
    recommendedPath: 'Email/WhatsApp Retention & Review Workflows',
  },
];

/**
 * Complete services catalog strictly mapped from PRD p. 13 (Sitemap: Services)
 * and PRD p. 4–11 (Solution components).
 */
export const SERVICES: ServiceItem[] = [
  {
    id: 'strategy',
    number: '01',
    slug: 'digital-strategy',
    name: 'Digital Growth Strategy',
    shortLabel: 'Strategy',
    problemSolved:
      'Disconnected marketing activities where businesses spend on websites, posts, or ads without a unified plan tying channels to enquiries or pipeline.',
    summary:
      'Clear sector-specific roadmaps built around your real business model, service area, buyer decision journey and sales capacity.',
    included: [
      'Business discovery and current digital presence audit',
      'Sector and competitor visibility assessment',
      'Buyer journey and enquiry-funnel mapping',
      'Channel prioritisation aligned to budget and sales cycle',
      'KPI definitions, lead-quality criteria and reporting plan',
      'Phased 90-day implementation roadmap',
    ],
    benefits: [
      'Eliminates guesswork and scattered marketing spend',
      'Aligns marketing channels directly with sales follow-up',
      'Establishes transparent expectations before execution begins',
    ],
    relevantSectorSlugs: [
      'manufacturing-industrial',
      'exporters-trading',
      'real-estate',
      'technology-saas',
      'finance-insurance',
    ],
    outcomeLabel: 'Clear growth roadmap and channel alignment',
  },
  {
    id: 'websites',
    number: '02',
    slug: 'websites-landing-pages',
    name: 'Websites & Landing Pages',
    shortLabel: 'Websites',
    problemSolved:
      'Outdated, slow, or generic websites that fail to explain capabilities, build buyer confidence, or convert visitors into enquiries.',
    summary:
      'Mobile-first corporate websites, B2B product catalogues, e-commerce stores, and focused campaign landing pages structured for clarity and enquiry capture.',
    included: [
      'Corporate, B2B catalogue, or service website architecture',
      'Dedicated sector, product, project, or campaign landing pages',
      'Mobile-responsive layouts and fast-loading frontend build',
      'Structured RFQ, booking, or consultation enquiry forms',
      'Trust sections, process breakdowns and FAQ layouts',
      'On-page SEO structure and clean URL hierarchy',
    ],
    benefits: [
      'Presents your business credibly to buyers, partners and patients',
      'Makes complex products or services easy to understand quickly',
      'Improves enquiry readiness before a sales conversation starts',
    ],
    relevantSectorSlugs: [
      'manufacturing-industrial',
      'exporters-trading',
      'solar-energy',
      'healthcare',
      'ecommerce',
      'construction-interiors',
      'professional-services',
    ],
    outcomeLabel: 'Credible digital assets built for enquiries',
  },
  {
    id: 'seo-local',
    number: '03',
    slug: 'seo-local-seo',
    name: 'SEO & Local SEO',
    shortLabel: 'SEO & Local',
    problemSolved:
      'Qualified local, domestic, or export buyers cannot find your business on Google Search or Maps when actively looking for what you offer.',
    summary:
      'Technical, product, service-area and local search optimisation designed to improve long-term organic discoverability without relying solely on paid ads.',
    included: [
      'Technical SEO audit, indexing fixes and site structure',
      'Service, product, country, or service-area page optimisation',
      'Google Business Profile setup, refinement and review workflow',
      'Keyword and buyer-intent mapping for your sector',
      'Metadata, internal linking, breadcrumbs and valid Schema markup',
      'Organic visibility and search-enquiry progress reporting',
    ],
    benefits: [
      'Builds compounding search visibility across target locations',
      'Captures high-intent buyers researching solutions actively',
      'Strengthens local trust through accurate Google Maps listings',
    ],
    relevantSectorSlugs: [
      'manufacturing-industrial',
      'solar-energy',
      'healthcare',
      'logistics-supply-chain',
      'automotive-mobility',
      'travel-hospitality',
      'food-restaurants',
      'retail-local-commerce',
    ],
    outcomeLabel: 'Improved search and Google Maps discoverability',
  },
  {
    id: 'paid-advertising',
    number: '04',
    slug: 'performance-marketing',
    name: 'Paid Advertising & Performance Marketing',
    shortLabel: 'Paid Ads',
    problemSolved:
      'Irregular lead flow, high acquisition costs, or broad ad campaigns generating low-intent calls that waste sales-team time.',
    summary:
      'Structured Google Ads, Microsoft Ads, Meta, YouTube and LinkedIn campaign management focused on enquiry quality, clear qualification and transparent attribution (ad spend paid directly by client).',
    included: [
      'Google Search & Microsoft Ads (Bing) targeting active buyer intent',
      'Meta (Instagram & Facebook) lead and retargeting campaigns',
      'LinkedIn support and ABM outreach for B2B decision-makers',
      'Campaign structure separated by service line, product, or city',
      'Ad copy, audience testing and lead-form qualification filters',
      'Ongoing bid, budget pacing and cost-per-qualified-lead tracking',
    ],
    benefits: [
      'Accelerates visibility for high-priority offers and launches',
      'Filters enquiries by intent, budget, or service relevance',
      'Keeps ad accounts and media spend strictly under client ownership',
    ],
    relevantSectorSlugs: [
      'solar-energy',
      'ecommerce',
      'real-estate',
      'education-training',
      'beauty-wellness',
      'events-creative',
      'telecom-electronics',
    ],
    outcomeLabel: 'Qualified enquiry flow and transparent spend tracking',
  },
  {
    id: 'creative-content',
    number: '05',
    slug: 'creative-content',
    name: 'Creative, Content & Educational Collateral',
    shortLabel: 'Content',
    problemSolved:
      'Buyers hesitate because they do not understand technical specifications, product value, compliance terms, or how your business differs from competitors.',
    summary:
      'Clear, informative content—product explanations, educational creatives, ad variations, reels frameworks and authority articles—designed to educate buyers rather than fill feeds.',
    included: [
      'Buyer-focused service, product and landing-page copywriting',
      'Educational ad creative direction and message testing',
      'Short-form video/reels scripts and walkthrough concepts',
      'Downloadable checklists, catalogue layouts and buyer guides',
      'Thought leadership outlines for LinkedIn and blogs',
      'Compliance-conscious messaging for regulated sectors',
    ],
    benefits: [
      'Builds trust with buyers who compare options carefully',
      'Reduces repetitive pre-sales explanations for your team',
      'Addresses creative fatigue in ongoing performance campaigns',
    ],
    relevantSectorSlugs: [
      'exporters-trading',
      'solar-energy',
      'healthcare',
      'education-training',
      'professional-services',
      'agriculture-allied',
      'finance-insurance',
    ],
    outcomeLabel: 'Informed buyers and stronger brand credibility',
  },
  {
    id: 'crm-automation',
    number: '06',
    slug: 'crm-whatsapp-automation',
    name: 'CRM, WhatsApp & AI-Assisted Workflows',
    shortLabel: 'CRM & Automation',
    problemSolved:
      'Missed enquiry calls, slow manual replies, leads buried in spreadsheets, and no systematic follow-up or repeat-booking reminders.',
    summary:
      'Practical lead routing, WhatsApp business workflows, follow-up reminders, pipeline stages and retention journeys so every enquiry gets timely, structured attention.',
    included: [
      'CRM pipeline stages (New → Qualified → Proposal → Won/Lost)',
      'Instant enquiry routing from website, forms and ads',
      'WhatsApp click-to-chat and pre-qualified message workflows',
      'Automated follow-up, site-survey and appointment reminders',
      'Review-request and repeat-purchase retention sequences',
      'Carefully scoped AI-assisted routing and drafting workflows',
    ],
    benefits: [
      'Reduces missed enquiries and speeds up first response time',
      'Gives owners visibility into active opportunities and bottlenecks',
      'Supports consistent follow-up across longer sales cycles',
    ],
    relevantSectorSlugs: [
      'solar-energy',
      'real-estate',
      'healthcare',
      'education-training',
      'automotive-mobility',
      'food-restaurants',
      'beauty-wellness',
      'events-creative',
    ],
    outcomeLabel: 'Faster response and organised lead pipelines',
  },
  {
    id: 'cro-analytics',
    number: '07',
    slug: 'cro-analytics-reporting',
    name: 'CRO, Tracking & Monthly Reporting',
    shortLabel: 'Analytics & CRO',
    problemSolved:
      'Websites get traffic that does not convert, and business owners cannot see which channel produced real enquiries, bookings, or sales.',
    summary:
      'Accurate call/form event tracking, conversion-rate improvements, UTM source attribution and plain-language monthly reporting built for decision-makers.',
    included: [
      'Form, WhatsApp, phone-click and booking event tracking',
      'UTM campaign attribution across organic, paid and referral sources',
      'Landing-page and checkout conversion audits and tests',
      'Cost-per-qualified-lead and pipeline-stage reporting',
      'Executive monthly review covering actions taken and next steps',
      'Privacy-conscious analytics configuration and consent handling',
    ],
    benefits: [
      'Shows clearly what marketing spend and effort are producing',
      'Highlights drop-off points across forms, booking and checkout flows',
      'Turns raw channel metrics into clear monthly business decisions',
    ],
    relevantSectorSlugs: [
      'ecommerce',
      'manufacturing-industrial',
      'real-estate',
      'technology-saas',
      'finance-insurance',
    ],
    outcomeLabel: 'Clear attribution and steady conversion improvement',
  },
];
