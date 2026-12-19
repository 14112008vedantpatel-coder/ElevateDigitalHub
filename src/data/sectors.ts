export interface SectorPackageDetail {
  price: number;
  summary: string;
  deliverables: string[];
  workScopeLabel: string;
}

export interface SectorFaq {
  question: string;
  answer: string;
}

export interface SectorData {
  id: number;
  number: string;
  slug: string;
  name: string;
  shortName: string;
  group: 'Industrial & B2B' | 'Consumer & Retail' | 'Property & Mobility' | 'Health & Care' | 'Services & Tech';
  isPriority: boolean;
  priorityRank?: number;
  priorityNote?: string;
  outcomeHeadline: string;
  overview: string;
  businesses: string;
  problems: string[];
  whyDigitalMatters: string;
  services: string[];
  strategySteps: string[];
  kpis: string[];
  expectedOutcomes: string[];
  ctaLabel: string;
  complianceNote?: string;
  packages: {
    small: SectorPackageDetail;
    medium: SectorPackageDetail;
    large: SectorPackageDetail;
  };
  faqs: SectorFaq[];
  seoTitle: string;
  seoDescription: string;
}

/**
 * Exact 20 business sectors from PRD Sections 03, 04, and 05 (pp. 5–11).
 * Six priority industries receive featured placement:
 *  1. Manufacturing & Industrial B2B
 *  2. Solar, Energy & Sustainability
 *  3. Healthcare & Diagnostics
 *  4. E-commerce & D2C
 *  5. Real Estate & Property
 *  6. Education & Training
 */
export const SECTORS: SectorData[] = [
  {
    id: 1,
    number: '01',
    slug: 'manufacturing-industrial',
    name: 'Manufacturing & Industrial B2B',
    shortName: 'Manufacturing',
    group: 'Industrial & B2B',
    isPriority: true,
    priorityRank: 1,
    priorityNote: 'Priority #1 · Core Gujarat industrial fit',
    outcomeHeadline: 'Get more qualified RFQs',
    overview:
      'Gujarat’s industrial clusters create a strong fit for specialised B2B websites, structured product catalogues, technical SEO, RFQ capture, LinkedIn visibility and CRM tracking. A single qualified B2B opportunity can justify a meaningful marketing investment, even with longer sales cycles.',
    businesses:
      'Engineering goods, machine tools, fabrication, auto parts, pumps, valves, chemicals, pharma suppliers, ceramics, textiles, metals, packaging.',
    problems: [
      'Supplier discovery is weak when procurement teams search online',
      'Product capability, specifications and certifications are poorly explained',
      'Digital catalogues and corporate websites feel outdated or incomplete',
      'Heavy dependence on trade fairs and informal referrals',
      'RFQs and distributor enquiries are not systematically tracked in a CRM',
    ],
    whyDigitalMatters:
      'Industrial buyers shortlist suppliers online before ever scheduling a call or plant visit. A structured digital catalogue paired with technical SEO and organised RFQ tracking turns passive website visits into verifiable sales opportunities.',
    services: [
      'B2B corporate website & product catalogue',
      'Technical, product & industry SEO',
      'Google Search campaigns for buyer intent',
      'LinkedIn B2B support & outreach',
      'Export-ready landing pages & RFQ forms',
      'CRM setup, case studies & pipeline reporting',
    ],
    strategySteps: [
      'Audit existing catalogue, product pages and procurement search visibility',
      'Restructure product categories with technical specs and clear RFQ CTAs',
      'Launch product-intent SEO and focused Google Search campaigns',
      'Route every RFQ into CRM stages to track quotes, follow-ups and pipeline value',
    ],
    kpis: [
      'Qualified RFQs received',
      'Target-account engagement',
      'Distributor conversations',
      'Booked meetings and pipeline value',
    ],
    expectedOutcomes: [
      'Stronger buyer confidence during supplier shortlisting',
      'Clearer product capability presentation across domestic and export buyers',
      'Structured tracking from initial RFQ through quotation follow-up',
    ],
    ctaLabel: 'Request a B2B growth consultation',
    packages: {
      small: {
        price: 18000,
        workScopeLabel: 'Core B2B visibility · 1 channel',
        summary: 'Profile + core product pages + RFQ form + basic SEO.',
        deliverables: [
          'On-page SEO for up to 5 core product/profile pages',
          'Structured RFQ enquiry form review & monthly testing',
          'Google Business Profile management (2 updates/month)',
          'Basic industrial directory & citation check (monthly)',
          '1 monthly enquiry & visibility summary report',
        ],
      },
      medium: {
        price: 35000,
        workScopeLabel: 'Active RFQ engine · 2 channels + CRM',
        summary: 'Catalogue + technical SEO + Search/LinkedIn support + CRM.',
        deliverables: [
          'Technical & product SEO for up to 15 catalogue pages',
          'Google Search ads management (1 core region; ad spend extra)',
          'LinkedIn company positioning (4 B2B posts/month)',
          'CRM RFQ pipeline hygiene & follow-up stage tracking',
          'Up to 2 landing-page optimisation edits per month',
          'Monthly qualified-RFQ report + 30-min review call',
        ],
      },
      large: {
        price: 70000,
        workScopeLabel: 'Export & multi-product scale · Full funnel',
        summary: 'Multi-product/export pages + ABM + automation + pipeline dashboard.',
        deliverables: [
          'SEO across up to 35 product/export pages',
          'Multi-campaign Google Search & LinkedIn ABM management (ad spend extra)',
          '8 B2B technical/LinkedIn content assets per month',
          'Automated RFQ routing, quote reminders & nurture sequences',
          'Pipeline dashboard connecting channels to RFQ value',
          'Bi-weekly strategy & sales-alignment calls',
        ],
      },
    },
    faqs: [
      {
        question: 'Can digital marketing work if our buyers come mainly from trade fairs and referrals?',
        answer:
          'Yes. Most B2B buyers still verify suppliers online after meeting at an exhibition or receiving a referral. A clear catalogue, technical pages and structured RFQ flow support those conversations and capture additional buyers actively searching.',
      },
      {
        question: 'Are advertising budgets included in the monthly package?',
        answer:
          'No. Google Ads or LinkedIn ad spend is paid directly by your business under your own ad account. Our monthly fee covers strategy, management, optimisation and reporting.',
      },
      {
        question: 'Do you guarantee a specific number of export or industrial RFQs?',
        answer:
          'No. Industrial sales cycles and buyer demand vary by product and pricing. We focus on improving discoverability, buyer trust, enquiry qualification and follow-up tracking.',
      },
    ],
    seoTitle: 'Digital Growth for Manufacturing & Industrial B2B | Elevate Digital Hub',
    seoDescription:
      'Specialised B2B websites, technical SEO, product catalogues, Google Search, LinkedIn support and RFQ CRM tracking for manufacturers across Gujarat and India.',
  },
  {
    id: 2,
    number: '02',
    slug: 'exporters-trading',
    name: 'Exporters, Importers & Trading Houses',
    shortName: 'Exporters & Trading',
    group: 'Industrial & B2B',
    isPriority: false,
    outcomeHeadline: 'Build trust with overseas buyers',
    overview:
      'Trading houses and exporters compete across borders where digital credibility determines whether an overseas buyer requests a sample or moves on. We build export-ready digital presence, country-focused pages and systematic enquiry follow-up.',
    businesses:
      'Textiles, gems/jewellery, chemicals, pharma, engineering, food, ceramics, merchant exporters and sourcing firms.',
    problems: [
      'Overseas buyers are difficult to reach consistently',
      'Weak digital trust signals and incomplete compliance information',
      'Low-quality or unverified enquiry submissions',
      'No systematic follow-up across time zones and trade enquiries',
    ],
    whyDigitalMatters:
      'International procurement teams expect clear specifications, trade documentation readiness, country-specific relevance and fast, reliable responses before initiating cross-border discussions.',
    services: [
      'Export-ready corporate website',
      'Country & product landing pages',
      'International SEO & LinkedIn visibility',
      'B2B marketplace support & outreach',
      'Digital catalogue structuring',
      'CRM & enquiry follow-up system',
    ],
    strategySteps: [
      'Clarify core export lines, target geographies and buyer qualification fields',
      'Publish export-ready product catalogues and country-specific trust sections',
      'Align organic SEO, LinkedIn outreach and B2B marketplace profiles',
      'Implement structured CRM follow-up stages across sample and quotation milestones',
    ],
    kpis: [
      'Qualified international enquiries',
      'Sample and specification requests',
      'Distributor / sourcing conversations',
      'Follow-up response consistency',
    ],
    expectedOutcomes: [
      'Stronger cross-border buyer credibility during initial due diligence',
      'Better-qualified enquiries with clear destination and volume context',
      'Organised enquiry history across trade shows, web and outreach',
    ],
    ctaLabel: 'Request an export growth consultation',
    packages: {
      small: {
        price: 19000,
        workScopeLabel: 'Export foundation · 1 target market',
        summary: 'Export profile + catalogue + contact funnel.',
        deliverables: [
          'Export profile & SEO for up to 5 category pages',
          'Digital catalogue structure review & quarterly refresh',
          'International RFQ form with country & volume fields',
          '1 B2B marketplace profile audit & alignment check',
          '1 monthly export-enquiry summary report',
        ],
      },
      medium: {
        price: 38000,
        workScopeLabel: 'Country-focused growth · 2 channels + CRM',
        summary: 'Country/product pages + SEO + outreach support + CRM.',
        deliverables: [
          'International SEO for up to 12 country/product pages',
          'Google Search or LinkedIn outreach support (up to 2 target regions)',
          '4 export credibility / LinkedIn content pieces per month',
          'Ongoing B2B marketplace listing optimisation (1 platform)',
          'Trade-enquiry & sample CRM stage tracking',
          'Monthly market-wise report + 30-min review call',
        ],
      },
      large: {
        price: 75000,
        workScopeLabel: 'Multi-country expansion · Full pipeline',
        summary: 'Multilingual markets + distributor pipeline + advanced nurture/reporting.',
        deliverables: [
          'Multi-market SEO architecture (up to 30 country/product pages)',
          'Targeted Search + LinkedIn ABM campaigns across priority countries',
          '8 trade, compliance & product content assets per month',
          'Distributor pipeline CRM automation & sample follow-ups',
          'Market-level enquiry attribution dashboard',
          'Bi-weekly international growth review calls',
        ],
      },
    },
    faqs: [
      {
        question: 'Can you help us target specific export countries?',
        answer:
          'Yes. We structure dedicated landing pages, regional search messaging and LinkedIn outreach around the specific markets and product lines you prioritise.',
      },
      {
        question: 'Should we keep using B2B marketplaces alongside our own website?',
        answer:
          'Usually yes. Marketplaces provide discovery while your own website builds direct credibility, displays complete catalogues and helps you own long-term buyer relationships.',
      },
      {
        question: 'Do you handle multilingual translations?',
        answer:
          'We plan multilingual architecture and recommend launching validated English copy first, adding professionally reviewed regional translations in a later phase.',
      },
    ],
    seoTitle: 'Digital Marketing for Exporters & Trading Houses | Elevate Digital Hub',
    seoDescription:
      'Export-ready websites, country landing pages, catalogues, international SEO, LinkedIn outreach and CRM systems for Indian exporters and trading houses.',
  },
  {
    id: 3,
    number: '03',
    slug: 'solar-energy',
    name: 'Solar, Energy & Sustainability',
    shortName: 'Solar & Energy',
    group: 'Property & Mobility',
    isPriority: true,
    priorityRank: 2,
    priorityNote: 'Priority #2 · Strong site-survey funnel',
    outcomeHeadline: 'Book more site surveys',
    overview:
      'Solar and energy businesses operate around a clear discovery-to-site-survey-to-quotation funnel. Official MNRE/PIB reporting highlights over 65 lakh households benefiting from rooftop solar by November 2026, with Gujarat among the leading states—creating clear demand for accurate education and structured lead qualification.',
    businesses:
      'Rooftop solar EPC, commercial/industrial solar, solar pumps, EV charging, batteries, energy audits and efficiency.',
    problems: [
      'Homeowners and factory owners are confused about sizing, payback and subsidy eligibility',
      'Quote leads come in without rooftop, bill, or location qualification',
      'Missed follow-ups lead to lost site surveys',
      'Limited local search presence and unclear warranty/installation trust signals',
    ],
    whyDigitalMatters:
      'Solar buyers evaluate high-ticket installations carefully. Educational landing pages, transparent qualification forms and disciplined WhatsApp follow-up help separate serious prospects from casual price checks.',
    services: [
      'Solar conversion landing pages & funnel',
      'Google Search & local SEO',
      'Educational video & creative concepts',
      'Qualified quote request forms',
      'WhatsApp lead qualification workflow',
      'Site-survey booking & CRM tracking',
    ],
    strategySteps: [
      'Build separate residential vs commercial/industrial landing pages with clear FAQ guidance',
      'Capture high-intent local demand via Google Search and Google Business Profile',
      'Pre-qualify leads on monthly bill, roof type and city via form or WhatsApp',
      'Route qualified requests into a site-survey CRM stage with timely reminders',
    ],
    kpis: [
      'Qualified quote requests',
      'Booked site surveys',
      'Quotations issued',
      'Cost per qualified lead',
    ],
    expectedOutcomes: [
      'Better-informed prospects arriving at site surveys',
      'Fewer missed calls and faster follow-up on high-intent enquiries',
      'Clearer visibility from ad click to completed site survey',
    ],
    ctaLabel: 'Get a quote-funnel audit',
    complianceNote:
      'Subsidy, policy and savings information must always be verified against current official guidelines before publishing or launching campaigns.',
    packages: {
      small: {
        price: 15000,
        workScopeLabel: 'Local solar presence · 1 city',
        summary: 'Local landing page + Google profile + enquiry form.',
        deliverables: [
          'Optimisation of 1 core rooftop solar landing page',
          'Google Business Profile management (4 updates/month)',
          'Qualified quote form (city, bill amount & roof type)',
          'WhatsApp click-to-chat flow check & testing',
          '1 monthly enquiry & Maps visibility report',
        ],
      },
      medium: {
        price: 32000,
        workScopeLabel: 'Site-survey lead engine · 2 ad platforms + CRM',
        summary: 'Search/Meta campaigns + lead qualification + WhatsApp + site-survey CRM.',
        deliverables: [
          'Google Search + Meta lead campaign management (ad spend extra)',
          'Up to 4 educational ad creatives per month (sizing/warranty focus)',
          'Local SEO across 1 priority city & up to 6 FAQ updates',
          'WhatsApp lead qualification & site-survey reminder workflow',
          'CRM tracking from lead to booked site survey',
          'Monthly cost-per-qualified-lead report + 30-min call',
        ],
      },
      large: {
        price: 65000,
        workScopeLabel: 'Multi-city residential & C&I funnel',
        summary: 'Multi-city funnels + automation + case studies + advanced lead analytics.',
        deliverables: [
          'Segmented campaigns across up to 4 cities (rooftop + C&I)',
          'Up to 10 educational ad/static creatives per month',
          'Retargeting campaigns for unbooked site-survey enquiries',
          'Multi-team CRM routing & automated follow-up sequences',
          'Executive lead-to-quotation analytics dashboard',
          'Bi-weekly performance & sales-team review calls',
        ],
      },
    },
    faqs: [
      {
        question: 'Can you help us avoid unqualified solar price-check leads?',
        answer:
          'We add practical qualification fields—such as location, electricity bill range and property type—plus clear messaging before the form so your sales team prioritises viable site surveys.',
      },
      {
        question: 'Do you guarantee subsidy approval or specific savings?',
        answer:
          'No. Subsidy eligibility depends on official government schemes and site conditions, and savings depend on usage and tariffs. We always frame educational copy carefully.',
      },
      {
        question: 'Do you handle residential and commercial/industrial solar differently?',
        answer:
          'Yes. Residential rooftop buyers prioritise clarity, installation trust and subsidy facts, while C&I buyers evaluate payback, load capacity and engineering credentials.',
      },
    ],
    seoTitle: 'Solar & Energy Digital Marketing Agency | Elevate Digital Hub',
    seoDescription:
      'Solar landing pages, Google Search, local SEO, WhatsApp lead qualification and site-survey CRM systems for rooftop EPC and commercial solar businesses.',
  },
  {
    id: 4,
    number: '04',
    slug: 'healthcare',
    name: 'Healthcare & Diagnostics',
    shortName: 'Healthcare',
    group: 'Health & Care',
    isPriority: true,
    priorityRank: 3,
    priorityNote: 'Priority #3 · Trust & booking focus',
    outcomeHeadline: 'Make appointment access easier',
    overview:
      'Patients use digital channels to find doctors, facilities and diagnostic labs—expecting accurate information, convenience and responsive communication. This creates a service need for clear profiles, ethical education and friction-free booking rather than aggressive claims.',
    businesses:
      'Hospitals, multispecialty clinics, dental, dermatology, ophthalmology, fertility, physio, pathology, imaging and veterinary clinics.',
    problems: [
      'Incomplete doctor, specialty, or diagnostic service information online',
      'Unanswered appointment calls and slow enquiry follow-up',
      'Weak local search visibility when nearby patients look for care',
      'Unmanaged Google reviews and fragmented appointment workflows',
    ],
    whyDigitalMatters:
      'Patients and families make care decisions based on trust, clarity and accessibility. Accurate doctor credentials, transparent timings, local SEO and smooth booking experiences respect patient needs while supporting clinic operations.',
    services: [
      'Compliant clinic/hospital website',
      'Doctor & specialty service pages',
      'Local SEO & Google Business Profile',
      'Appointment request & booking flow',
      'Ethical patient education content',
      'Review workflow & privacy-aware CRM',
    ],
    strategySteps: [
      'Organise specialty, doctor profile, timings and location pages accurately',
      'Optimise Google Business Profile and local search visibility per branch',
      'Streamline appointment request, call and WhatsApp enquiry flows',
      'Set up ethical review-request and privacy-conscious follow-up processes',
    ],
    kpis: [
      'Appointment enquiries',
      'Inbound phone calls',
      'Booking completion rate',
      'Response time and local discovery',
    ],
    expectedOutcomes: [
      'Easier appointment discovery and fewer missed patient calls',
      'Accurate, reassuring information about doctors and services',
      'Consistent local reputation management without misleading claims',
    ],
    ctaLabel: 'Improve appointment enquiries',
    complianceNote:
      'All healthcare content must avoid unverified medical claims, guaranteed outcomes, or sensitive health data collection in general website enquiry forms.',
    packages: {
      small: {
        price: 16000,
        workScopeLabel: 'Single clinic / lab · Maps & bookings',
        summary: 'Compliant profile website + service pages + Maps basics.',
        deliverables: [
          'Google Business Profile management (4 compliant updates/month)',
          'Accuracy audit of doctor timings & up to 5 specialty pages',
          'Non-sensitive appointment request form monitoring',
          'Simple ethical review-request template & tracking',
          '1 monthly call & local discovery summary report',
        ],
      },
      medium: {
        price: 32000,
        workScopeLabel: 'Specialty growth · Local SEO + CRM',
        summary: 'Local SEO + appointment flow + review workflow + education content.',
        deliverables: [
          'Local SEO for up to 10 doctor/specialty pages',
          '2 reviewed patient-education articles/FAQs per month',
          'Appointment & WhatsApp booking workflow management',
          'Structured post-visit Google review workflow',
          'Privacy-aware CRM tracking appointment requests',
          'Monthly discovery & response-time report + 30-min call',
        ],
      },
      large: {
        price: 64000,
        workScopeLabel: 'Multi-location hospital / diagnostic chain',
        summary: 'Multi-location architecture + call/booking tracking + CRM integrations + reporting.',
        deliverables: [
          'Local SEO across up to 4 branches & 25 specialty pages',
          'Compliant Search awareness campaigns (ad spend extra)',
          '6 reviewed patient-education assets per month',
          'Call & booking event tracking across locations',
          'Branch-level appointment & CRM performance dashboard',
          'Bi-weekly operational & compliance review calls',
        ],
      },
    },
    faqs: [
      {
        question: 'Should patients enter medical symptoms in the website contact form?',
        answer:
          'No. General website forms should collect only basic appointment request details (name, preferred slot, specialty, contact) to respect patient privacy.',
      },
      {
        question: 'Can you run ads promising guaranteed medical results?',
        answer:
          'No. Healthcare advertising and content must remain ethical, accurate and compliant with professional and platform guidelines. We focus on visibility, trust and convenience.',
      },
      {
        question: 'Will this work for single-doctor clinics as well as multispecialty hospitals?',
        answer:
          'Yes. Small packages focus on local profile clarity and appointment access, while Medium and Large packages scale to multiple specialties and branches.',
      },
    ],
    seoTitle: 'Healthcare & Diagnostics Digital Growth | Elevate Digital Hub',
    seoDescription:
      'Compliant websites, doctor pages, local SEO, Google Business Profile, appointment booking flows and privacy-aware CRM for clinics, hospitals and labs.',
  },
  {
    id: 5,
    number: '05',
    slug: 'ecommerce',
    name: 'E-commerce & D2C',
    shortName: 'E-commerce & D2C',
    group: 'Consumer & Retail',
    isPriority: true,
    priorityRank: 4,
    priorityNote: 'Priority #4 · Conversion & retention',
    outcomeHeadline: 'Improve profitable online sales',
    overview:
      'India’s online retail and D2C ecosystem continues to expand across metros and Tier-2/3 cities—making conversion efficiency, retention and unit economics far more important than ad spend alone.',
    businesses:
      'Apparel, beauty, skincare, food, home decor, jewellery, consumer goods and marketplace-first brands.',
    problems: [
      'Rising customer acquisition costs (CAC) squeezing margins',
      'Low store conversion rates and high cart abandonment',
      'Ad creative fatigue across Meta and search campaigns',
      'Heavy marketplace dependence and weak repeat purchase rate',
    ],
    whyDigitalMatters:
      'Sustainable D2C growth requires more than running ads. High-converting product pages, clean tracking, creative testing and automated email/WhatsApp retention protect profitability as order volume grows.',
    services: [
      'Shopify / WooCommerce store build & CRO',
      'Performance advertising (Meta & Google)',
      'Product feed & shopping optimisation',
      'SEO for category & product pages',
      'Creative testing frameworks',
      'Email / WhatsApp retention & analytics',
    ],
    strategySteps: [
      'Audit storefront conversion leaks, checkout friction and tracking accuracy',
      'Fix product page hierarchy, trust cues, shipping clarity and feed structure',
      'Launch structured creative testing and acquisition campaigns',
      'Build post-purchase, abandoned-cart and repeat-order retention flows',
    ],
    kpis: [
      'Store conversion rate',
      'Customer acquisition cost (CAC)',
      'ROAS (with attribution caveats)',
      'Repeat purchase rate & AOV',
    ],
    expectedOutcomes: [
      'Reduced drop-off across product and checkout journeys',
      'Clearer understanding of acquisition vs retention economics',
      'Lower reliance on one-off discounts and third-party marketplaces',
    ],
    ctaLabel: 'Request a store growth audit',
    packages: {
      small: {
        price: 18000,
        workScopeLabel: 'Store CRO & tracking · Starter growth',
        summary: 'Store audit + core conversion fixes + basic campaign support.',
        deliverables: [
          'Monthly store UX, mobile speed & checkout friction audit',
          'Up to 4 product-page trust & conversion updates/month',
          'Basic Meta OR Google campaign monitoring (1 platform; spend extra)',
          'GA4 & purchase event tracking check',
          '1 monthly conversion & sales snapshot report',
        ],
      },
      medium: {
        price: 38000,
        workScopeLabel: 'Acquisition + retention · Meta & Google',
        summary: 'Paid media + CRO tests + product feed + retention flows.',
        deliverables: [
          'Meta + Google Shopping/Search management (ad spend extra)',
          'Up to 8 static/ad creative concepts per month for testing',
          'Product feed hygiene & SEO for up to 15 category/product pages',
          'Abandoned-cart & post-purchase email/WhatsApp flow management',
          'Ongoing CRO recommendations (2 tests/month)',
          'Monthly CAC, AOV & ROAS report + 30-min review call',
        ],
      },
      large: {
        price: 78000,
        workScopeLabel: 'Full-funnel D2C scale · Multi-channel',
        summary: 'Multi-channel growth + advanced CRO + lifecycle automation + cohort reporting.',
        deliverables: [
          'Full-funnel Meta, Google Shopping/Search & retargeting management',
          'Up to 16 ad creative variations & hook tests per month',
          'Structured CRO experimentation roadmap (up to 4 tests/month)',
          'Segmented email/WhatsApp lifecycle & win-back journeys',
          'Cohort & contribution-margin reporting dashboard',
          'Bi-weekly growth & merchandising review calls',
        ],
      },
    },
    faqs: [
      {
        question: 'Do you guarantee a fixed ROAS target?',
        answer:
          'No. Return on ad spend depends on product pricing, margins, website conversion, creative resonance and attribution windows. We report transparently including attribution caveats.',
      },
      {
        question: 'Which e-commerce platforms do you work with?',
        answer:
          'We primarily support Shopify and WooCommerce stores, focusing on conversion structure, speed, tracking and retention integrations.',
      },
      {
        question: 'Is ad spend separate from the package fee?',
        answer:
          'Yes. Media spend is paid directly to Meta, Google, or other platforms from your own ad account.',
      },
    ],
    seoTitle: 'E-commerce & D2C Growth Agency | Elevate Digital Hub',
    seoDescription:
      'Shopify/WooCommerce optimisation, performance marketing, product feeds, CRO, creative testing and WhatsApp/email retention for Indian D2C brands.',
  },
  {
    id: 6,
    number: '06',
    slug: 'real-estate',
    name: 'Real Estate & Property',
    shortName: 'Real Estate',
    group: 'Property & Mobility',
    isPriority: true,
    priorityRank: 5,
    priorityNote: 'Priority #5 · Lead-to-visit funnel',
    outcomeHeadline: 'Turn enquiries into site visits',
    overview:
      'High-value property decisions demand a disciplined full funnel—dedicated project microsites, qualification forms, site-visit scheduling, retargeting and CRM tracking. This competitive sector also requires accurate, RERA-aware project communication.',
    businesses:
      'Residential/commercial developers, brokers, channel partners, rentals, property managers, land and industrial parks.',
    problems: [
      'High volume of low-quality or unverified enquiry leads',
      'Long sales cycles with missed or inconsistent follow-up',
      'Unclear inventory, floor plans, or location highlights online',
      'Weak attribution showing which campaign generated actual site visits',
    ],
    whyDigitalMatters:
      'Property buyers research location, developer credibility and configuration carefully before agreeing to a site visit. Structured microsites and CRM-driven qualification protect your sales team’s time.',
    services: [
      'Dedicated project microsites & landing pages',
      'Meta & Google lead campaigns',
      'Virtual tour & gallery integration',
      'Local & project SEO',
      'Qualification forms & WhatsApp automation',
      'CRM, retargeting & call tracking',
    ],
    strategySteps: [
      'Build focused project pages with verified specs, RERA details and clear CTAs',
      'Launch audience-segmented Meta and Google Search campaigns',
      'Add configuration, budget and timeline qualification before booking visits',
      'Track every call and lead through CRM to completed site visits',
    ],
    kpis: [
      'Qualified project enquiries',
      'Booked site visits',
      'Completed site visits',
      'Follow-up speed & pipeline progression',
    ],
    expectedOutcomes: [
      'Cleaner distinction between casual browsers and active buyers',
      'Timely follow-up between enquiry submission and site visit',
      'Transparent visibility into campaign-to-visit performance',
    ],
    ctaLabel: 'Book a project marketing consultation',
    complianceNote:
      'Project claims, visuals, pricing and disclosures must comply with applicable RERA regulations and be approved by the developer before publishing.',
    packages: {
      small: {
        price: 18000,
        workScopeLabel: 'Single project · Lead-capture foundation',
        summary: 'Project landing page + lead form + basic tracking.',
        deliverables: [
          'Conversion hygiene for 1 active project landing page',
          'Configuration, budget & timeline enquiry form setup',
          'Google Business Profile updates (2 updates/month)',
          'Basic call/form & WhatsApp click tracking',
          '1 monthly enquiry summary report',
        ],
      },
      medium: {
        price: 36000,
        workScopeLabel: 'Site-visit funnel · Meta/Google + CRM',
        summary: 'Meta/Google campaigns + qualification + WhatsApp CRM + retargeting.',
        deliverables: [
          'Meta + Google Search lead campaigns (1 project; spend extra)',
          'Up to 6 project ad creatives per month (RERA-ready layout)',
          'Audience retargeting for engaged project visitors',
          'WhatsApp follow-up & site-visit reminder workflow',
          'CRM tracking from enquiry to booked site visit',
          'Monthly cost-per-qualified-lead report + 30-min call',
        ],
      },
      large: {
        price: 75000,
        workScopeLabel: 'Multi-project developer · Full attribution',
        summary: 'Multiple projects + lead scoring + call tracking + site-visit pipeline dashboard.',
        deliverables: [
          'Campaign management across up to 3 active projects',
          'Up to 12 ad creative variations per month',
          'Lead scoring & sales/channel-partner CRM routing',
          'Call tracking & source-to-site-visit attribution',
          'Automated nurture flows for longer buying cycles',
          'Bi-weekly sales & marketing alignment calls',
        ],
      },
    },
    faqs: [
      {
        question: 'Can you guarantee site visits or property bookings?',
        answer:
          'No. Bookings depend on project location, pricing, inventory and sales follow-up. We focus on attracting relevant enquiries, qualifying intent and tracking visit progression.',
      },
      {
        question: 'Do we need separate pages for each project?',
        answer:
          'Yes. Dedicated project microsites let buyers inspect configurations, amenities and verified disclosures without distraction, which supports both trust and tracking.',
      },
      {
        question: 'How do you handle RERA disclosures?',
        answer:
          'We reserve dedicated spaces for official RERA registration details and disclaimers, which must be supplied and verified by the project owner before launch.',
      },
    ],
    seoTitle: 'Real Estate Digital Marketing & Lead Funnels | Elevate Digital Hub',
    seoDescription:
      'Project microsites, Meta/Google lead campaigns, qualification forms, WhatsApp automation, retargeting and CRM tracking for developers and brokers.',
  },
  {
    id: 7,
    number: '07',
    slug: 'construction-interiors',
    name: 'Construction, Architecture & Interiors',
    shortName: 'Construction & Interiors',
    group: 'Property & Mobility',
    isPriority: false,
    outcomeHeadline: 'Turn portfolio visits into quotes',
    overview:
      'Homeowners and commercial clients hire architects, builders and interior studios based on visible craft, process reliability and trust. A well-structured portfolio and quotation workflow reduces dependence on unpredictable referrals.',
    businesses:
      'Architects, contractors, builders, interior designers, modular kitchens, furniture, renovation, waterproofing and landscaping.',
    problems: [
      'Project portfolio is scattered across phones, PDFs and social feeds',
      'Over-reliance on word-of-mouth referrals for pipeline',
      'Hard for prospects to verify execution quality and process',
      'Quote requests are followed up slowly or inconsistently',
    ],
    whyDigitalMatters:
      'High-value renovation and design buyers want proof of finished work and a transparent execution process before requesting a quotation or consultation.',
    services: [
      'Portfolio website & project galleries',
      'Local SEO & Google Business Profile',
      'Visual content & project storytelling',
      'Targeted lead advertising',
      'Project case studies & process pages',
      'Quote forms & CRM follow-up',
    ],
    strategySteps: [
      'Organise completed projects by category, space type and location',
      'Add clear scope/budget qualification to consultation request forms',
      'Build local SEO presence for high-value service areas',
      'Track design enquiries and site-measurement bookings in a CRM',
    ],
    kpis: ['Qualified quote requests', 'Consultation bookings', 'Portfolio engagement', 'Proposal conversion tracking'],
    expectedOutcomes: [
      'Cohesive portfolio presentation that commands buyer confidence',
      'Better-qualified project requests with clear scope and city',
      'Faster quotation follow-up workflow',
    ],
    ctaLabel: 'Discuss your project growth plan',
    packages: {
      small: {
        price: 14000,
        workScopeLabel: 'Studio local visibility · 1 city',
        summary: 'Portfolio page + local SEO basics + quote form.',
        deliverables: [
          'Portfolio page refresh guidance (1 project/month)',
          'Google Business Profile management (3 updates/month)',
          'Scope/budget-screened quote enquiry form monitoring',
          'Local citation & Maps accuracy review',
          '1 monthly enquiry summary report',
        ],
      },
      medium: {
        price: 28000,
        workScopeLabel: 'Portfolio lead flow · Local SEO + Ads',
        summary: 'Project content + lead ads + case studies + CRM.',
        deliverables: [
          'Up to 2 structured project case-study pages/month',
          'Local Meta OR Google lead ads (1 city; spend extra)',
          'Up to 4 project showcase creatives per month',
          'CRM tracking for consultations & open quotations',
          'Monthly lead-quality report + 30-min review call',
        ],
      },
      large: {
        price: 55000,
        workScopeLabel: 'Multi-service / multi-city studio scale',
        summary: 'Multi-service/location SEO + video/virtual portfolio + automation + pipeline reporting.',
        deliverables: [
          'Multi-service & multi-city SEO (up to 15 pages maintained)',
          'Meta + Google Search lead campaign management (spend extra)',
          'Up to 8 visual/video-script showcase assets per month',
          'Automated consultation reminder & quote follow-up flows',
          'Pipeline dashboard linking channels to signed quotes',
          'Bi-weekly review calls',
        ],
      },
    },
    faqs: [
      {
        question: 'Can we showcase work if we only have a few completed projects?',
        answer:
          'Yes. Even 3–5 clearly documented projects showing the brief, materials, timeline and outcome communicate far more professionalism than a cluttered gallery.',
      },
      {
        question: 'How do we avoid enquiries below our minimum project budget?',
        answer:
          'Including an optional project type and indicative budget range in your enquiry form sets clear expectations upfront.',
      },
      {
        question: 'Do you shoot photography or interior videos?',
        answer:
          'Professional photography and video production are excluded from monthly retainers and quoted separately when required, or we structure assets you already own.',
      },
    ],
    seoTitle: 'Digital Marketing for Architects & Interior Studios | Elevate Digital Hub',
    seoDescription:
      'Portfolio websites, local SEO, visual project case studies, lead ads and CRM quote tracking for construction, architecture and interior businesses.',
  },
  {
    id: 8,
    number: '08',
    slug: 'education-training',
    name: 'Education & Training',
    shortName: 'Education & Training',
    group: 'Services & Tech',
    isPriority: true,
    priorityRank: 6,
    priorityNote: 'Priority #6 · Admission enquiry funnel',
    outcomeHeadline: 'Streamline admission enquiries',
    overview:
      'Schools, coaching institutes and skill providers face intense seasonal admission windows where parent trust, clarity of programmes and rapid follow-up determine enrolment conversations.',
    businesses:
      'Schools, preschools, colleges, coaching, tuition, test prep, vocational, language, study-abroad and skill institutes.',
    problems: [
      'Admissions demand is strongly seasonal and competitive',
      'Parents and students need verifiable trust and clear curriculum details',
      'Phone and walk-in enquiries get missed during peak weeks',
      'Follow-up across counselling teams is inconsistent',
    ],
    whyDigitalMatters:
      'Parents compare multiple institutions online before scheduling a campus visit. Structured admission pages and responsive WhatsApp CRM workflows ensure no serious enquiry slips through during peak cycles.',
    services: [
      'Admission landing pages & microsites',
      'Meta, Google & YouTube campaigns',
      'Campus video & overview structure',
      'Verified testimonials framework',
      'WhatsApp CRM & enquiry routing',
      'Open-day & counselling funnel',
    ],
    strategySteps: [
      'Create clear programme pages tailored to parent and student questions',
      'Launch seasonal search, Meta and YouTube campaigns ahead of intake deadlines',
      'Connect enquiry forms directly to WhatsApp confirmation and counsellor CRM',
      'Track enquiries through campus visits, counselling calls and admission status',
    ],
    kpis: ['Qualified admission enquiries', 'Counselling / campus visits booked', 'Response time', 'Cost per enquiry'],
    expectedOutcomes: [
      'Clearer presentation of programmes, faculty and verified outcomes',
      'Consistent follow-up during high-volume admission seasons',
      'Visibility into which campaign drives completed campus visits',
    ],
    ctaLabel: 'Plan your admission funnel',
    complianceNote:
      'Institutes must only display verified academic results, approvals and testimonials with written consent. We never guarantee admissions numbers.',
    packages: {
      small: {
        price: 15000,
        workScopeLabel: 'Single campus · Admission foundation',
        summary: 'Admission page + enquiry form + Google profile.',
        deliverables: [
          'Optimisation of 1 core admission/course landing page',
          'Google Business Profile updates (3 updates/month)',
          'Course/grade enquiry form & WhatsApp link maintenance',
          'Basic call & form tracking check',
          '1 monthly admission-enquiry summary report',
        ],
      },
      medium: {
        price: 30000,
        workScopeLabel: 'Seasonal intake engine · Ads + CRM',
        summary: 'Meta/Google campaigns + testimonials + WhatsApp follow-up + open-day funnel.',
        deliverables: [
          'Meta + Google admission campaigns (1 campus; spend extra)',
          'Up to 6 parent/student ad creatives per month',
          'Open-day & counselling WhatsApp reminder workflow',
          'Counsellor CRM tracking from enquiry to campus visit',
          'Approved testimonial placement updates',
          'Monthly intake report + 30-min review call',
        ],
      },
      large: {
        price: 60000,
        workScopeLabel: 'Multi-programme / multi-campus scale',
        summary: 'Multi-programme/multi-campus campaigns + CRM + automation + admission analytics.',
        deliverables: [
          'Meta, Google & YouTube campaigns across up to 4 programmes/campuses',
          'Up to 12 campaign creative assets per month',
          'Automated counsellor assignment & follow-up nurture flows',
          'Campus-wise admission-funnel analytics dashboard',
          'Bi-weekly pre-season & active-intake strategy calls',
        ],
      },
    },
    faqs: [
      {
        question: 'When should we start admission campaigns?',
        answer:
          'We recommend setting up landing pages, tracking and Google Business Profile well ahead of peak intake windows so campaigns launch smoothly with clean data.',
      },
      {
        question: 'Do you guarantee a specific number of student admissions?',
        answer:
          'No. Final admissions depend on fees, academic reputation, location, competition and counselling quality. We optimise discovery, enquiry relevance and follow-up tracking.',
      },
      {
        question: 'Can you help manage multiple courses or branches?',
        answer:
          'Yes. Our Large package supports multi-programme and multi-campus landing pages with separate tracking per intake.',
      },
    ],
    seoTitle: 'Digital Marketing for Schools, Colleges & Coaching | Elevate Digital Hub',
    seoDescription:
      'Admission landing pages, Meta/Google/YouTube ads, WhatsApp CRM and open-day funnels for Indian educational institutes and skill academies.',
  },
  {
    id: 9,
    number: '09',
    slug: 'logistics-supply-chain',
    name: 'Logistics, Transport & Supply Chain',
    shortName: 'Logistics & Supply Chain',
    group: 'Industrial & B2B',
    isPriority: false,
    outcomeHeadline: 'Win more B2B logistics contracts',
    overview:
      'Corporate shippers evaluate logistics partners on route reliability, fleet or warehouse capability, coverage clarity and responsiveness. We replace manual quote-chasing with structured B2B digital credibility.',
    businesses:
      'Transporters, freight forwarders, warehouses, cold chain, courier, packers/movers, 3PL and customs brokers.',
    problems: [
      'Difficult to earn recurring B2B corporate contracts online',
      'Service lanes, hubs and coverage areas are unclear on the website',
      'Heavy reliance on manual phone/email quote requests',
      'Weak digital credibility compared with larger organised players',
    ],
    whyDigitalMatters:
      'Supply-chain managers search by route, service type and hub capability. Clear service-area SEO and structured quote forms position your firm credibly during vendor evaluation.',
    services: [
      'B2B logistics corporate website',
      'Service-area & route SEO',
      'Google Search & LinkedIn campaigns',
      'Structured freight quote forms',
      'CRM pipeline & automation',
    ],
    strategySteps: [
      'Document lanes, fleet/warehouse capacity and compliance credentials clearly',
      'Build service-area SEO pages aligned to buyer search terms',
      'Add structured origin/destination/load quote request forms',
      'Track corporate RFQ opportunities in a dedicated CRM pipeline',
    ],
    kpis: ['B2B quote requests', 'Contract enquiries', 'Route-page organic traffic', 'Response time'],
    expectedOutcomes: [
      'Clearer presentation of service lanes and operational reliability',
      'Faster quotation intake with key cargo details captured upfront',
      'Stronger organic visibility for commercial logistics searches',
    ],
    ctaLabel: 'Request a logistics growth review',
    packages: {
      small: {
        price: 15000,
        workScopeLabel: 'Regional B2B credibility · 1 hub',
        summary: 'B2B service website + quote form + basic SEO.',
        deliverables: [
          'On-page SEO for up to 5 core logistics service pages',
          'Origin/destination quote form maintenance & testing',
          'Google Business Profile management (2 updates/month)',
          'Basic commercial directory accuracy check',
          '1 monthly enquiry summary report',
        ],
      },
      medium: {
        price: 29000,
        workScopeLabel: 'Route SEO + B2B enquiry pipeline',
        summary: 'Service-area SEO + Search/LinkedIn + CRM pipeline.',
        deliverables: [
          'Service-area/route SEO across up to 10 lane pages',
          'Google Search OR LinkedIn B2B support (spend extra)',
          '4 LinkedIn authority posts per month',
          'CRM pipeline tracking open corporate freight quotes',
          'Monthly B2B enquiry report + 30-min review call',
        ],
      },
      large: {
        price: 58000,
        workScopeLabel: 'Multi-region 3PL & enterprise ABM',
        summary: 'Multi-region pages + account-based campaigns + quote automation + dashboards.',
        deliverables: [
          'Multi-region hub & route SEO (up to 25 pages)',
          'Account-based LinkedIn + Google Search campaigns (spend extra)',
          'Automated quote intake routing & status reminders',
          'Pipeline dashboard by service line & lane',
          'Bi-weekly commercial growth review calls',
        ],
      },
    },
    faqs: [
      {
        question: 'Can this focus purely on B2B freight rather than retail courier?',
        answer:
          'Yes. Messaging, SEO keywords and quote-form fields are tailored strictly to your commercial focus—whether FTL, cold chain, warehousing, or freight forwarding.',
      },
      {
        question: 'Will we get better-detailed quote requests?',
        answer:
          'Structured forms collect origin, destination, cargo type and approximate volume upfront so your pricing team spends less time chasing missing basics.',
      },
      {
        question: 'Is third-party TMS/ERP integration included?',
        answer:
          'Complex ERP/TMS integrations are excluded from standard retainers and scoped separately as custom projects if needed.',
      },
    ],
    seoTitle: 'Digital Marketing for Logistics & Supply Chain | Elevate Digital Hub',
    seoDescription:
      'B2B websites, service-area SEO, Google Search, LinkedIn outreach, freight quote forms and CRM pipelines for logistics and 3PL companies.',
  },
  {
    id: 10,
    number: '10',
    slug: 'professional-services',
    name: 'Professional Services',
    shortName: 'Professional Services',
    group: 'Services & Tech',
    isPriority: false,
    outcomeHeadline: 'Attract screened advisory enquiries',
    overview:
      'Advisory firms rely on perceived expertise and trust. An authoritative website, structured niche service pages and ethical thought leadership make specialist capabilities discoverable beyond personal networks.',
    businesses:
      'CA firms, tax consultants, lawyers, architects, auditors, consultants, HR, compliance and IP firms.',
    problems: [
      'Deep expertise is difficult to communicate clearly online',
      'Pipeline relies almost exclusively on personal referrals',
      'Niche practice areas are not discoverable in search',
      'Incoming enquiries arrive unscreened with mismatched needs',
    ],
    whyDigitalMatters:
      'Decision-makers vet advisory firms online—reading practice descriptions, credentials and articles—before booking a consultation. Clear positioning attracts better-aligned client discussions.',
    services: [
      'Authority corporate website',
      'Practice & service-line SEO',
      'Thought leadership & article strategy',
      'LinkedIn executive positioning',
      'Educational webinars framework',
      'Screened consultation forms & CRM',
    ],
    strategySteps: [
      'Articulate core practice areas and client profiles in plain language',
      'Publish verified credentials and informative FAQ/guide content',
      'Build search visibility for specialist advisory topics',
      'Capture screened consultation requests into a structured CRM',
    ],
    kpis: ['Qualified consultation requests', 'Practice-page organic visits', 'LinkedIn/webinar engagement', 'Enquiry fit'],
    expectedOutcomes: [
      'Credible online authority aligned with firm reputation',
      'Better-screened initial advisory consultations',
      'Discoverability for specialist, higher-value practice areas',
    ],
    ctaLabel: 'Request an advisory growth consultation',
    complianceNote:
      'Professional bodies (e.g., legal, CA, audit) restrict solicitation and certain advertising formats. Content and outreach must follow applicable code-of-conduct rules.',
    packages: {
      small: {
        price: 14000,
        workScopeLabel: 'Single practice · Trust & local SEO',
        summary: 'Authority website + service pages + local SEO.',
        deliverables: [
          'SEO hygiene for up to 5 practice-area pages',
          'Google Business Profile updates (2 factual updates/month)',
          'Screened consultation request form maintenance',
          'Compliance-safe credibility checklist review',
          '1 monthly enquiry summary report',
        ],
      },
      medium: {
        price: 27000,
        workScopeLabel: 'Authority building · Content + LinkedIn',
        summary: 'Content/LinkedIn + lead capture + nurture + reporting.',
        deliverables: [
          '2 compliance-conscious advisory articles/outlines per month',
          'LinkedIn positioning support (4 posts/month)',
          'Niche practice SEO (up to 10 pages maintained)',
          'CRM tracking for screened advisory consultations',
          'Monthly visibility & enquiry report + 30-min call',
        ],
      },
      large: {
        price: 54000,
        workScopeLabel: 'Multi-practice firm · Webinars & CRM',
        summary: 'Multi-practice SEO + webinars + CRM automation + authority programme.',
        deliverables: [
          'Multi-practice SEO & editorial programme (4 articles/month)',
          '1 educational webinar registration funnel per quarter',
          'Executive LinkedIn support for up to 2 partners',
          'CRM nurture & consultation tracking automation',
          'Bi-weekly positioning & enquiry-quality reviews',
        ],
      },
    },
    faqs: [
      {
        question: 'How do you handle advertising restrictions for CA or law firms?',
        answer:
          'We design purely informational, factual authority websites and educational content aligned with applicable professional-conduct guidelines, subject to client review.',
      },
      {
        question: 'Can we screen enquiries before scheduling partner time?',
        answer:
          'Yes. Consultation forms can ask about service category, company type and brief context so inquiries reach the right partner.',
      },
      {
        question: 'Are fake review widgets or badges ever used?',
        answer:
          'Never. Only factual credentials, approved publications and verified affiliations supplied by the firm are displayed.',
      },
    ],
    seoTitle: 'Digital Presence for Professional Services Firms | Elevate Digital Hub',
    seoDescription:
      'Authority websites, service SEO, thought leadership, LinkedIn positioning and screened enquiry CRM for CA, legal, audit and consulting firms.',
  },
  {
    id: 11,
    number: '11',
    slug: 'automotive-mobility',
    name: 'Automotive & Mobility',
    shortName: 'Automotive & Mobility',
    group: 'Property & Mobility',
    isPriority: false,
    outcomeHeadline: 'Drive more test drives & bookings',
    overview:
      'Dealerships, service centres and EV mobility businesses win locally through fast inventory visibility, WhatsApp booking convenience and consistent post-sale service reminders.',
    businesses:
      'Car/bike dealerships, used vehicles, garages, detailing, tyres, spare parts, EV dealers, fleet and rentals.',
    problems: [
      'Need steady test-drive, service and workshop bookings',
      'Frequently changing inventory is hard to keep updated online',
      'Weak local discovery and Google Maps presence',
      'Missed service-interval reminders and repeat maintenance revenue',
    ],
    whyDigitalMatters:
      'Automotive buyers compare models, dealers and workshops on mobile long before visiting a showroom. Clear WhatsApp booking and local SEO drive high-intent showroom and bay traffic.',
    services: [
      'Local SEO & Google Business Profile',
      'Dynamic inventory / service pages',
      'Meta & Google lead campaigns',
      'WhatsApp test-drive / service booking',
      'Video walkaround concepts',
      'CRM & service reminder automation',
    ],
    strategySteps: [
      'Optimise showroom/workshop Google Maps profiles and local search pages',
      'Create mobile-first inventory, offer and service booking landing pages',
      'Run local radius Meta and Google Search campaigns',
      'Implement WhatsApp reminders for test drives and recurring servicing',
    ],
    kpis: ['Test-drive & service bookings', 'Local map calls', 'Lead response speed', 'Repeat service reminders'],
    expectedOutcomes: [
      'Higher visibility among nearby buyers and vehicle owners',
      'Faster scheduling for test drives and service bays',
      'Better repeat engagement through timely service reminders',
    ],
    ctaLabel: 'Book a mobility growth consultation',
    packages: {
      small: {
        price: 14000,
        workScopeLabel: 'Single showroom / workshop',
        summary: 'Local profile + service/inventory landing page + enquiry CTA.',
        deliverables: [
          'Google Business Profile management (4 updates/month)',
          '1 offer/service booking landing page check per month',
          'WhatsApp test-drive or service-booking link tracking',
          'Basic Maps & call-click monitoring',
          '1 monthly enquiry summary report',
        ],
      },
      medium: {
        price: 28000,
        workScopeLabel: 'Local booking engine · Ads + reminders',
        summary: 'Search/Meta + WhatsApp booking + review flow + reminders.',
        deliverables: [
          'Local Meta OR Google Search ads (1 location; spend extra)',
          'Up to 4 offer/model highlight creatives per month',
          'WhatsApp test-drive/service booking & reminder flow',
          'Post-visit Google review request workflow',
          'Monthly booking & call report + 30-min review call',
        ],
      },
      large: {
        price: 56000,
        workScopeLabel: 'Multi-branch dealership / EV group',
        summary: 'Multi-location/inventory campaigns + CRM + call tracking + service retention.',
        deliverables: [
          'Multi-location Meta + Google campaigns (up to 3 branches)',
          'Up to 8 inventory/offer creative assets per month',
          'Call tracking & branch-level source attribution',
          'CRM service-interval retention automation',
          'Bi-weekly branch performance review calls',
        ],
      },
    },
    faqs: [
      {
        question: 'Can this work for independent garages and detailing studios?',
        answer:
          'Yes. Local SEO, Google Maps accuracy, clear service pages and WhatsApp booking work strongly for single-location service businesses.',
      },
      {
        question: 'Do you sync live DMS inventory automatically?',
        answer:
          'Custom DMS/ERP integrations are scoped separately from monthly packages. Standard packages cover clean landing pages and practical inventory updates.',
      },
      {
        question: 'Are paid ads included in the monthly fee?',
        answer:
          'No. Google and Meta ad spend is paid directly by your business.',
      },
    ],
    seoTitle: 'Digital Marketing for Automotive & Mobility | Elevate Digital Hub',
    seoDescription:
      'Local SEO, inventory pages, Meta/Google ads, WhatsApp test-drive booking and CRM service reminders for dealerships, EV stores and garages.',
  },
  {
    id: 12,
    number: '12',
    slug: 'travel-hospitality',
    name: 'Travel, Tourism & Hospitality',
    shortName: 'Travel & Hospitality',
    group: 'Consumer & Retail',
    isPriority: false,
    outcomeHeadline: 'Grow direct bookings & enquiries',
    overview:
      'Hotels, resorts and tour operators lose margin when too dependent on online travel agencies (OTAs). Direct booking clarity, package presentation and strong reputation management protect both occupancy and profit.',
    businesses:
      'Hotels, resorts, homestays, travel agents, tour operators, pilgrimage and adventure operators, venues.',
    problems: [
      'Heavy dependence on OTA commissions',
      'Sharp seasonal fluctuations in booking demand',
      'Low direct website bookings and enquiries',
      'Weak package presentation and inconsistent review management',
    ],
    whyDigitalMatters:
      'Travellers research destinations, reviews and photos across Google Maps and social media before booking. A trustworthy direct booking experience converts researchers without high commission drag.',
    services: [
      'Direct booking & package website',
      'Travel SEO & Google Maps/Hotel presence',
      'Seasonal Meta & Google campaigns',
      'WhatsApp itinerary & booking flow',
      'Reputation & review workflow',
      'Guest CRM & repeat offers',
    ],
    strategySteps: [
      'Clarify rooms, packages, inclusions and direct-booking benefits clearly',
      'Optimise Google Business/Hotel profile and destination SEO pages',
      'Time Meta and Search campaigns around peak travel planning windows',
      'Route direct enquiries through WhatsApp and review follow-up workflows',
    ],
    kpis: ['Direct booking enquiries', 'Website / Maps calls', 'Seasonal campaign efficiency', 'Review volume & sentiment'],
    expectedOutcomes: [
      'Higher share of direct enquiries alongside OTA discovery',
      'Clearer package comparisons reducing repetitive back-and-forth',
      'Stronger off-season campaign planning',
    ],
    ctaLabel: 'Discuss your direct booking strategy',
    packages: {
      small: {
        price: 15000,
        workScopeLabel: 'Single property / operator',
        summary: 'Property/package page + Maps + enquiry/booking route.',
        deliverables: [
          'Google Maps / Hotel profile management (4 updates/month)',
          'Package showcase & direct enquiry page checks',
          'WhatsApp itinerary/booking link monitoring',
          'Basic review-monitoring summary',
          '1 monthly direct-enquiry summary report',
        ],
      },
      medium: {
        price: 30000,
        workScopeLabel: 'Direct booking growth · SEO + seasonal ads',
        summary: 'SEO + Meta/Google campaigns + reviews + WhatsApp booking.',
        deliverables: [
          'Destination & package SEO (up to 8 pages maintained)',
          'Seasonal Meta OR Google campaign management (spend extra)',
          'Up to 4 package highlight creatives per month',
          'Post-stay review workflow & WhatsApp quote flow',
          'Monthly direct-enquiry report + 30-min review call',
        ],
      },
      large: {
        price: 60000,
        workScopeLabel: 'Multi-property / destination scale',
        summary: 'Multi-property/destination campaigns + direct booking optimisation + CRM/retention.',
        deliverables: [
          'Multi-property SEO & booking-flow CRO reviews',
          'Meta + Google seasonal calendar campaigns (spend extra)',
          'Up to 8 destination/package creative assets per month',
          'Guest CRM for repeat stays & seasonal offers',
          'Bi-weekly occupancy-support & attribution reviews',
        ],
      },
    },
    faqs: [
      {
        question: 'Should we leave OTAs completely?',
        answer:
          'No. Most properties keep OTAs for visibility while strengthening their own Google presence, direct booking page and repeat-guest communication.',
      },
      {
        question: 'Can you integrate a booking engine?',
        answer:
          'We link cleanly to your existing booking engine or enquiry flow. Complex custom booking engine software is quoted separately.',
      },
      {
        question: 'How do you handle seasonal demand?',
        answer:
          'Campaigns and landing pages are planned ahead of holiday and pilgrimage peaks with tailored packages for shoulder periods.',
      },
    ],
    seoTitle: 'Hospitality & Travel Digital Marketing | Elevate Digital Hub',
    seoDescription:
      'Direct booking websites, Google Maps/Hotel SEO, seasonal ads, WhatsApp enquiry flows and guest CRM for hotels, resorts and tour operators.',
  },
  {
    id: 13,
    number: '13',
    slug: 'food-restaurants',
    name: 'Food, Beverage & Restaurants',
    shortName: 'Food & Restaurants',
    group: 'Consumer & Retail',
    isPriority: false,
    outcomeHeadline: 'Boost local discovery & repeat orders',
    overview:
      'Cafes, restaurants, cloud kitchens and packaged food brands balance daily footfall, aggregator fees and seasonal peaks. Strong Google Maps visibility, direct ordering routes and repeat-visit reminders protect margins.',
    businesses:
      'Restaurants, cafes, cloud kitchens, caterers, bakeries, sweet shops, packaged foods, dairy, snacks and QSRs.',
    problems: [
      'Need consistent local discovery, dine-in visits and direct orders',
      'Inconsistent reviews affecting first-time diners',
      'Low repeat order rates and high aggregator platform fees',
      'Seasonal dips in catering, festive or weekend demand',
    ],
    whyDigitalMatters:
      'Hungry customers search locally on Google Maps and check visual appeal on Instagram in seconds. Owning your direct menu, WhatsApp ordering and loyalty loop reduces platform fee reliance.',
    services: [
      'Digital menu & ordering landing page',
      'Google Maps & local SEO',
      'Reviews & reputation workflow',
      'Reels & local offer campaigns',
      'WhatsApp order / catering funnel',
      'Loyalty & repeat-visit CRM',
    ],
    strategySteps: [
      'Make menus, locations, hours and signature dishes clear on mobile and Maps',
      'Build ethical post-meal review workflows to strengthen local ratings',
      'Run geo-targeted local offer and festive catering campaigns',
      'Encourage direct repeat orders via WhatsApp and simple loyalty prompts',
    ],
    kpis: ['Local map actions & calls', 'Direct order / catering enquiries', 'Repeat-customer engagement', 'Review consistency'],
    expectedOutcomes: [
      'Stronger nearby discovery on Google Maps and search',
      'Smoother direct catering, bulk and festive order capture',
      'Reduced dependence solely on third-party delivery apps',
    ],
    ctaLabel: 'Plan your local food growth system',
    packages: {
      small: {
        price: 12000,
        workScopeLabel: 'Single outlet · Maps & direct orders',
        summary: 'Menu page + Google profile + reviews + WhatsApp/order route.',
        deliverables: [
          'Google Business Profile management (4 updates/month)',
          'Menu link & direct WhatsApp order route maintenance',
          'Simple table-tent/QR review-request guidance',
          'Monthly Maps direction & call action tracking',
          '1 monthly local visibility summary report',
        ],
      },
      medium: {
        price: 24000,
        workScopeLabel: 'Local buzz & catering · Ads + loyalty',
        summary: 'Local campaigns + reels + offers + loyalty/CRM.',
        deliverables: [
          'Geo-targeted Meta local offer ads (1 outlet; spend extra)',
          '4 reels scripts/promotional creative concepts per month',
          'Festive/catering enquiry landing flow updates',
          'WhatsApp repeat-order & review follow-up setup',
          'Monthly local enquiry report + 30-min review call',
        ],
      },
      large: {
        price: 48000,
        workScopeLabel: 'Multi-outlet brand / QSR chain',
        summary: 'Multi-outlet local SEO + campaign calendar + repeat-visit automation + dashboards.',
        deliverables: [
          'Local SEO & Maps across up to 4 outlets',
          'Coordinated monthly offer & festive Meta campaigns',
          'Up to 8 promotional creatives/reel scripts per month',
          'Automated repeat-visit & win-back WhatsApp flows',
          'Bi-weekly outlet-level performance reviews',
        ],
      },
    },
    faqs: [
      {
        question: 'Can this help bulk catering, sweet shops and festive orders?',
        answer:
          'Yes. Dedicated festive/catering landing pages paired with WhatsApp order routing work very effectively for seasonal high-value orders.',
      },
      {
        question: 'Does this cover food photography shoots?',
        answer:
          'On-site photography and video production are quoted separately when required, or we structure high-resolution assets you provide.',
      },
      {
        question: 'Is ad spend separate?',
        answer:
          'Yes. Local Meta or Google ad budgets are paid directly from your own account.',
      },
    ],
    seoTitle: 'Digital Marketing for Restaurants & Food Brands | Elevate Digital Hub',
    seoDescription:
      'Digital menus, Google Maps SEO, review workflows, local campaigns, WhatsApp ordering and loyalty CRM for restaurants, cafes and food brands.',
  },
  {
    id: 14,
    number: '14',
    slug: 'retail-local-commerce',
    name: 'Retail & Local Commerce',
    shortName: 'Retail & Local',
    group: 'Consumer & Retail',
    isPriority: false,
    outcomeHeadline: 'Increase walk-ins & direct sales',
    overview:
      'Local retailers face growing competition from online marketplaces. Clear local discovery, browsable digital catalogues and WhatsApp commerce help turn neighbourhood searches into store visits and repeat purchases.',
    businesses:
      'Grocery, supermarkets, fashion, footwear, electronics, mobile, furniture, jewellery, cosmetics, optical and homeware.',
    problems: [
      'Low walk-in discovery from nearby online searches',
      'Price competition from online marketplaces',
      'Weak repeat purchase systems after first visit',
      'Promotions and seasonal sales are rarely measured',
    ],
    whyDigitalMatters:
      'Many shoppers browse locally online before stepping into a store. Google Business Profile accuracy, catalogue previews and tracked local promotions bridge digital browsing with real footfall.',
    services: [
      'Google Business Profile & local SEO',
      'Meta geo-targeted local ads',
      'Digital catalogue & WhatsApp commerce',
      'Location-specific landing pages',
      'Loyalty & repeat purchase flows',
      'E-commerce expansion foundation',
    ],
    strategySteps: [
      'Optimise store profiles, categories, timings and product highlights on Maps',
      'Launch browsable catalogues linked directly to WhatsApp enquiries',
      'Run measurable local promotions around seasonal shopping moments',
      'Retain past buyers with WhatsApp updates and loyalty reminders',
    ],
    kpis: ['Store direction/call clicks', 'Catalogue/WhatsApp enquiries', 'Tracked campaign engagement', 'Repeat buyers'],
    expectedOutcomes: [
      'Better neighbourhood visibility for active product searches',
      'Frictionless product enquiries directly via WhatsApp',
      'Clearer measurement of which local promotion brings response',
    ],
    ctaLabel: 'Request a retail growth consultation',
    packages: {
      small: {
        price: 12000,
        workScopeLabel: 'Single store · Maps & catalogue',
        summary: 'Google profile + catalogue + local landing page.',
        deliverables: [
          'Google Business Profile management (4 updates/month)',
          'Catalogue highlight refresh (up to 10 products/month)',
          'Local store landing page & WhatsApp enquiry check',
          'Maps direction & call click monitoring',
          '1 monthly local discovery report',
        ],
      },
      medium: {
        price: 25000,
        workScopeLabel: 'Walk-in & WhatsApp sales · Local ads',
        summary: 'Local ads + WhatsApp catalogue + review/loyalty flow.',
        deliverables: [
          'Geo-targeted Meta promotion campaigns (spend extra)',
          'Up to 5 promotional product creatives per month',
          'WhatsApp catalogue enquiry routing updates',
          'Google review & repeat-buyer announcement workflow',
          'Monthly local engagement report + 30-min call',
        ],
      },
      large: {
        price: 52000,
        workScopeLabel: 'Multi-branch / omnichannel retail',
        summary: 'E-commerce/omnichannel + multi-location campaigns + CRM + analytics.',
        deliverables: [
          'Local SEO & geo-campaigns across up to 4 stores',
          'E-commerce & store-pickup campaign alignment',
          'Up to 10 seasonal/product creatives per month',
          'Segmented loyalty CRM & repeat-buyer flows',
          'Bi-weekly branch attribution review calls',
        ],
      },
    },
    faqs: [
      {
        question: 'Can we start with WhatsApp catalogue before building a full e-commerce store?',
        answer:
          'Yes. Starting with local SEO, store profile clarity and WhatsApp catalogue enquiries is a practical step before committing to full online checkout logistics.',
      },
      {
        question: 'Can this support multiple retail branches?',
        answer:
          'Yes. Multi-location profiles, local landing pages and branch-level campaigns are covered under the Large package.',
      },
      {
        question: 'Are ad spend and store build costs separate?',
        answer:
          'Yes. Paid media spend and one-time e-commerce store builds are quoted separately.',
      },
    ],
    seoTitle: 'Digital Marketing for Retail & Local Commerce | Elevate Digital Hub',
    seoDescription:
      'Google Business Profile, local SEO, Meta ads, WhatsApp catalogues, loyalty flows and omnichannel strategy for retail stores across India.',
  },
  {
    id: 15,
    number: '15',
    slug: 'agriculture-allied',
    name: 'Agriculture & Allied',
    shortName: 'Agriculture & Allied',
    group: 'Industrial & B2B',
    isPriority: false,
    outcomeHeadline: 'Connect dealers & buyers regionally',
    overview:
      'Agri-input companies, equipment makers and FPOs serve dispersed buyers across seasonal crop cycles. Practical regional content, dealer locators and WhatsApp catalogues bridge rural discovery with B2B distribution.',
    businesses:
      'Farm inputs, seeds, fertilisers, equipment, irrigation, nurseries, dairy, poultry, fisheries, agri-exporters and FPOs.',
    problems: [
      'Fragmented buyers spread across districts and rural markets',
      'Strongly seasonal demand aligned to sowing and harvest cycles',
      'Weak practical product education for farmers and buyers',
      'Dealer and distributor networks are poorly mapped online',
    ],
    whyDigitalMatters:
      'Agri buyers rely on accessible mobile explanations, local dealer trust and WhatsApp usability. Structured regional outreach makes both farmer education and dealer recruitment easier.',
    services: [
      'Regional content & product guides',
      'Dealer locator & enquiry pages',
      'WhatsApp product catalogue',
      'Local seasonal campaigns',
      'B2B distributor lead generation',
      'Video demo structuring',
    ],
    strategySteps: [
      'Map core crop seasons, products and priority districts clearly',
      'Publish plain-language product usage sheets and WhatsApp catalogues',
      'Build a searchable dealer locator and distributor enquiry route',
      'Run district-level seasonal campaigns supporting field teams',
    ],
    kpis: ['Dealer/distributor enquiries', 'Catalogue views', 'Regional campaign reach', 'Field-enquiry routing'],
    expectedOutcomes: [
      'Easier buyer access to authorised nearby dealers',
      'Better-structured seasonal education before purchase decisions',
      'Organised capture of B2B distributor and bulk buyer enquiries',
    ],
    ctaLabel: 'Plan your agri-digital strategy',
    packages: {
      small: {
        price: 13000,
        workScopeLabel: 'Starter regional presence · 1 line',
        summary: 'Product/service profile + WhatsApp catalogue + regional content.',
        deliverables: [
          'Up to 5 core product/equipment pages optimised',
          'WhatsApp catalogue updates (up to 10 items/month)',
          '1 plain-language regional product guide outline/month',
          'Dealer/bulk enquiry form check',
          '1 monthly enquiry summary report',
        ],
      },
      medium: {
        price: 26000,
        workScopeLabel: 'Dealer & seasonal reach · Regional ads',
        summary: 'Dealer locator + regional campaigns + B2B lead forms + CRM.',
        deliverables: [
          'District/dealer locator maintenance & updates',
          'Seasonal regional Meta/Search ads (spend extra)',
          'Up to 4 farmer/dealer educational creatives per month',
          'CRM tracking for B2B distributor enquiries',
          'Monthly district-level report + 30-min review call',
        ],
      },
      large: {
        price: 52000,
        workScopeLabel: 'Multi-district network & distributor scale',
        summary: 'Multi-district dealer network + video education + automation + analytics.',
        deliverables: [
          'Multi-district regional landing & dealer architecture',
          'Up to 8 seasonal creatives / demo scripts per month',
          'Automated seasonal WhatsApp dealer updates',
          'Distributor pipeline analytics dashboard',
          'Bi-weekly seasonal planning review calls',
        ],
      },
    },
    faqs: [
      {
        question: 'Can content be prepared for Gujarat regional audiences?',
        answer:
          'Yes. We plan architecture for English first, with optional Gujarati or Hindi translations added after professional copy review.',
      },
      {
        question: 'Does this support both farmers and B2B distributors?',
        answer:
          'Yes. Messaging separates end-user education and dealer lookup from distributor partnership enquiries.',
      },
      {
        question: 'Do we guarantee crop yields or product sales?',
        answer:
          'No. All agricultural claims must remain factual and approved by your agronomy or regulatory team.',
      },
    ],
    seoTitle: 'Digital Growth for Agriculture & Allied Businesses | Elevate Digital Hub',
    seoDescription:
      'Dealer locators, WhatsApp catalogues, regional content, seasonal campaigns and B2B distributor lead generation for agri-businesses and FPOs.',
  },
  {
    id: 16,
    number: '16',
    slug: 'beauty-wellness',
    name: 'Beauty, Wellness & Personal Care',
    shortName: 'Beauty & Wellness',
    group: 'Health & Care',
    isPriority: false,
    outcomeHeadline: 'Fill appointment calendars reliably',
    overview:
      'Salons, studios, gyms and wellness centres thrive on consistent local discovery, easy mobile booking and repeat-visit loyalty—without slipping into perpetual discount pressure.',
    businesses:
      'Salons, spas, barbers, makeup artists, skin clinics, gyms, yoga, Pilates, nutrition and wellness retreats.',
    problems: [
      'Need steady appointments and recurring client visits',
      'Weak local search and Google Maps discovery',
      'Last-minute cancellations and no-shows hurting utilisation',
      'Constant discount pressure instead of brand trust',
    ],
    whyDigitalMatters:
      'Wellness clients discover nearby providers via Google Maps and Instagram, expecting effortless WhatsApp or online booking and reassuring reviews before visiting.',
    services: [
      'Google Business Profile & local SEO',
      'Streamlined booking landing page',
      'Instagram visual content direction',
      'Local message & lead ads',
      'Appointment reminders & review flows',
      'Loyalty & repeat-visit journeys',
    ],
    strategySteps: [
      'Refine Google Maps, service menus and clear pricing expectations',
      'Streamline mobile appointment booking and WhatsApp confirmation',
      'Publish authentic visual content highlighting atmosphere and craft',
      'Automate reminders to cut no-shows and encourage repeat visits',
    ],
    kpis: ['Appointment requests', 'Map/Instagram enquiries', 'No-show reduction support', 'Repeat client rate'],
    expectedOutcomes: [
      'Steady local discovery without relying on deep discounts',
      'Fewer missed slots through structured confirmation reminders',
      'Stronger review profile supporting first-time bookings',
    ],
    ctaLabel: 'Build your booking growth plan',
    packages: {
      small: {
        price: 12000,
        workScopeLabel: 'Single salon / studio / gym',
        summary: 'Booking page + Maps + profile content.',
        deliverables: [
          'Google Business Profile management (4 updates/month)',
          'Service menu & booking link accuracy checks',
          'Bio & highlight positioning refinement (Instagram)',
          'WhatsApp appointment CTA tracking',
          '1 monthly local enquiry summary report',
        ],
      },
      medium: {
        price: 24000,
        workScopeLabel: 'Steady bookings · Local ads + reminders',
        summary: 'Local ads + social content + reminders + review/loyalty flow.',
        deliverables: [
          'Geo-targeted Instagram/Meta message ads (spend extra)',
          '4 visual/reels content concepts per month',
          'Appointment confirmation & reminder workflow',
          'Post-visit Google review & repeat-visit flow',
          'Monthly booking & enquiry report + 30-min call',
        ],
      },
      large: {
        price: 48000,
        workScopeLabel: 'Multi-branch salon / clinic / fitness chain',
        summary: 'Multi-branch acquisition + booking/CRM automation + retention reporting.',
        deliverables: [
          'Local SEO & Meta campaigns across up to 3 branches',
          'Up to 8 visual/offer content concepts per month',
          'Booking + CRM reactivation & membership retention flows',
          'Branch-level enquiry & retention reporting',
          'Bi-weekly growth review calls',
        ],
      },
    },
    faqs: [
      {
        question: 'Can you help reduce appointment no-shows?',
        answer:
          'Structured WhatsApp confirmation and reminder workflows help clients confirm or reschedule ahead of time, improving slot utilisation.',
      },
      {
        question: 'Do you avoid making exaggerated skincare or wellness claims?',
        answer:
          'Yes. Skin clinic, nutrition and wellness copy must stay factual, compliant and reviewed before publication.',
      },
      {
        question: 'Are paid ads included in the monthly fee?',
        answer:
          'No. Advertising spend is paid directly by your business.',
      },
    ],
    seoTitle: 'Digital Marketing for Salons, Gyms & Wellness | Elevate Digital Hub',
    seoDescription:
      'Google Maps SEO, booking pages, Instagram content direction, message ads, reminders and loyalty workflows for salons, spas, skin clinics and fitness studios.',
  },
  {
    id: 17,
    number: '17',
    slug: 'technology-saas',
    name: 'Technology & SaaS',
    shortName: 'Technology & SaaS',
    group: 'Services & Tech',
    isPriority: false,
    outcomeHeadline: 'Generate qualified product demos',
    overview:
      'Software firms and SaaS platforms sell complex solutions across longer buying cycles. Clear positioning, credible proof, search intent capture and structured demo nurturing separate serious buyers from passive traffic.',
    businesses:
      'Software firms, IT services, app developers, cybersecurity, cloud, SaaS, AI products and data services.',
    problems: [
      'Need qualified product demos and enterprise discovery calls',
      'Complex technical value propositions explained poorly',
      'Long B2B sales cycles with weak nurturing between touchpoints',
      'Limited structured proof and buyer-ready case studies',
    ],
    whyDigitalMatters:
      'Technical and business buyers evaluate documentation, integration clarity and real problem-solution fit online before speaking with a sales engineer.',
    services: [
      'Product & solution positioning website',
      'Technical & problem-intent SEO',
      'LinkedIn ABM & Google Search ads',
      'Case-study structuring',
      'Demo booking funnel & nurture',
      'Pipeline attribution & analytics',
    ],
    strategySteps: [
      'Sharpen positioning around specific buyer pain points and use cases',
      'Publish high-intent solution pages and verifiable proof frameworks',
      'Pair organic SEO with focused LinkedIn ABM and Google Search',
      'Connect demo forms to CRM qualification and post-demo nurture sequences',
    ],
    kpis: ['Qualified demo requests', 'SQL / discovery conversion', 'Target-account engagement', 'Pipeline progression'],
    expectedOutcomes: [
      'Clearer product explanation understood by non-technical decision-makers',
      'Better-qualified demo calls aligned to ideal customer profile',
      'Visibility into which content and channel drive real pipeline',
    ],
    ctaLabel: 'Request a SaaS growth consultation',
    packages: {
      small: {
        price: 18000,
        workScopeLabel: 'Product positioning & demo foundation',
        summary: 'Product website/landing page + demo form + basic SEO.',
        deliverables: [
          'On-page SEO for up to 5 core product/solution pages',
          'Qualified demo-booking form & event tracking check',
          'Basic technical indexing & speed hygiene audit',
          'Monthly search-console visibility summary',
          '1 monthly enquiry & demo-request report',
        ],
      },
      medium: {
        price: 36000,
        workScopeLabel: 'Demand generation · SEO + LinkedIn/Search',
        summary: 'SEO + LinkedIn/Search + case studies + demo nurture.',
        deliverables: [
          'Use-case/comparison SEO (up to 4 content updates/month)',
          'Google Search OR LinkedIn ads management (spend extra)',
          '1 structured case-study draft/framework per quarter',
          'CRM demo routing & pre/post-demo nurture emails',
          'Monthly qualified-demo report + 30-min review call',
        ],
      },
      large: {
        price: 72000,
        workScopeLabel: 'Enterprise ABM & lifecycle scale',
        summary: 'ABM + multi-market content + advanced analytics + lifecycle automation.',
        deliverables: [
          'Multi-market SEO & editorial programme (up to 6 assets/month)',
          'LinkedIn ABM + Google Search campaigns (spend extra)',
          'Trial/demo/enterprise lifecycle nurture automation',
          'Funnel attribution & pipeline reporting dashboard',
          'Bi-weekly revenue-team strategy calls',
        ],
      },
    },
    faqs: [
      {
        question: 'Can you help clarify messaging for complex B2B IT services?',
        answer:
          'Yes. We translate technical capabilities into plain-language business outcomes before designing landing pages or campaigns.',
      },
      {
        question: 'Do you fabricate SaaS metrics or customer logos?',
        answer:
          'Never. Case studies and logos are published strictly with verified data and client permission.',
      },
      {
        question: 'Is HubSpot or Salesforce integration possible?',
        answer:
          'Basic form routing is covered in standard setups; complex enterprise CRM integrations are scoped separately.',
      },
    ],
    seoTitle: 'B2B Technology & SaaS Digital Growth | Elevate Digital Hub',
    seoDescription:
      'Product positioning websites, SEO, LinkedIn ABM, Search Ads, case studies and demo-booking CRM funnels for IT services and SaaS companies.',
  },
  {
    id: 18,
    number: '18',
    slug: 'telecom-electronics',
    name: 'Telecom, Electronics & Appliances',
    shortName: 'Telecom & Electronics',
    group: 'Property & Mobility',
    isPriority: false,
    outcomeHeadline: 'Capture qualified installation quotes',
    overview:
      'ISPs, security installers and electronics dealers win when coverage zones, installation capability and post-sale support are crystal clear online—supported by responsive quote routing and service reminders.',
    businesses:
      'Internet providers, CCTV/security installers, smart-home firms, electronics dealers, appliance retailers and repair centres.',
    problems: [
      'Service coverage areas and installation capability are unclear',
      'Quote requests arrive unqualified without property or pin-code context',
      'Weak after-sales follow-up and AMC/maintenance reminders',
      'Inconsistent local Google review management',
    ],
    whyDigitalMatters:
      'Customers searching for CCTV, broadband, smart-home, or appliance repair want fast local proof, coverage confirmation and dependable after-sales access.',
    services: [
      'Local SEO & service-area pages',
      'Product & installation catalogue',
      'Targeted local lead ads',
      'WhatsApp quote qualification',
      'Review capture workflow',
      'CRM & AMC/service reminders',
    ],
    strategySteps: [
      'Publish clear pin-code/locality service-area pages and installation scope',
      'Add property type and requirement fields to quote forms',
      'Run local search and Meta campaigns within covered zones only',
      'Automate post-install review capture and AMC renewal reminders',
    ],
    kpis: ['In-area qualified quotes', 'Installation bookings', 'Review volume', 'AMC/service renewals'],
    expectedOutcomes: [
      'Fewer out-of-coverage enquiries wasting team time',
      'Clearer comparison of installation packages and warranties',
      'Stronger recurring maintenance and review consistency',
    ],
    ctaLabel: 'Request a coverage-funnel consultation',
    packages: {
      small: {
        price: 14000,
        workScopeLabel: 'Single zone · Coverage clarity',
        summary: 'Service-area page + Google profile + quote/contact form.',
        deliverables: [
          'Google Business Profile management (3 updates/month)',
          'Optimisation of up to 4 service-area / offering pages',
          'Pin-code qualified quote form maintenance',
          'WhatsApp direct enquiry link tracking',
          '1 monthly enquiry summary report',
        ],
      },
      medium: {
        price: 27000,
        workScopeLabel: 'Geo-fenced quotes · Ads + reviews',
        summary: 'Local SEO + lead ads + WhatsApp + review capture.',
        deliverables: [
          'Service-area SEO across up to 8 priority zones',
          'Geo-fenced Meta OR Google lead ads (spend extra)',
          'Up to 4 installation/offer creatives per month',
          'WhatsApp qualification & post-install review flow',
          'Monthly qualified-quote report + 30-min call',
        ],
      },
      large: {
        price: 54000,
        workScopeLabel: 'Multi-zone installation & AMC CRM',
        summary: 'Multi-area campaigns + service CRM + reminders + call tracking.',
        deliverables: [
          'Multi-zone local SEO & installation catalogue updates',
          'Meta + Google geo-fenced campaigns (spend extra)',
          'Call tracking by area & service line',
          'CRM setup with AMC/maintenance renewal reminders',
          'Bi-weekly quote-to-install review calls',
        ],
      },
    },
    faqs: [
      {
        question: 'Can we restrict campaigns strictly to the cities or pin codes we serve?',
        answer:
          'Yes. Both ad geo-targeting and form qualification keep enquiries aligned to your actual service footprint.',
      },
      {
        question: 'Does this help commercial B2B CCTV or smart-home projects?',
        answer:
          'Yes. We separate home/residential requests from commercial/office project enquiries for clearer qualification.',
      },
      {
        question: 'Are paid ads included in the monthly fee?',
        answer:
          'No. Google and Meta ad spend is paid directly from your own account.',
      },
    ],
    seoTitle: 'Digital Marketing for Telecom, CCTV & Electronics | Elevate Digital Hub',
    seoDescription:
      'Service-area SEO, catalogues, local lead ads, WhatsApp quote routing, review capture and CRM reminders for ISPs, security installers and electronics dealers.',
  },
  {
    id: 19,
    number: '19',
    slug: 'events-creative',
    name: 'Events, Entertainment & Creative',
    shortName: 'Events & Creative',
    group: 'Consumer & Retail',
    isPriority: false,
    outcomeHeadline: 'Attract aligned event enquiries',
    overview:
      'Wedding planners, venues, production houses and creative studios often suffer from seasonal swings and price-only comparisons. Packaging your portfolio professionally protects positioning and keeps peak-season enquiries organised.',
    businesses:
      'Wedding planners, photographers, decorators, caterers, banquet halls, DJs, artists, theatres, studios and production houses.',
    problems: [
      'Highly seasonal enquiry pipeline',
      'Portfolio is scattered and not packaged by event type or budget',
      'Prospects compare purely on price instead of craft',
      'Enquiries lost in DMs with heavy referral dependence',
    ],
    whyDigitalMatters:
      'Clients book high-emotion events when they see polished execution, clear package framing and fast, thoughtful communication from first enquiry.',
    services: [
      'Curated portfolio & packages website',
      'Local & wedding/event SEO',
      'Reels & showcase content direction',
      'Meta seasonal lead campaigns',
      'Date/budget-screened enquiry forms',
      'WhatsApp CRM & automation',
    ],
    strategySteps: [
      'Organise portfolio stories by event type, scale and venue',
      'Include event date, city and indicative budget fields in enquiry forms',
      'Time Meta and search campaigns ahead of major booking seasons',
      'Route DM and web enquiries into WhatsApp CRM so no date gets missed',
    ],
    kpis: ['Qualified date/event enquiries', 'Booked venue visits/calls', 'Seasonal campaign efficiency', 'Response speed'],
    expectedOutcomes: [
      'Stronger positioning that reduces price-only comparison',
      'Organised enquiry tracking across peak wedding/event calendars',
      'Steadier pipeline visibility beyond word of mouth',
    ],
    ctaLabel: 'Plan your event enquiry system',
    packages: {
      small: {
        price: 14000,
        workScopeLabel: 'Portfolio clarity · Screened enquiries',
        summary: 'Portfolio page + packages + enquiry form.',
        deliverables: [
          'Portfolio & package page refresh guidance (monthly)',
          'Date, city & budget-screened enquiry form maintenance',
          'Google Business Profile updates (3 updates/month)',
          'WhatsApp direct enquiry tracking',
          '1 monthly enquiry summary report',
        ],
      },
      medium: {
        price: 28000,
        workScopeLabel: 'Seasonal booking pipeline · Reels + Ads',
        summary: 'Reels/SEO + Meta campaigns + lead follow-up automation.',
        deliverables: [
          'Local venue/event SEO (up to 6 pages maintained)',
          '4 reels/showcase creative direction concepts per month',
          'Seasonal Meta lead campaigns (spend extra)',
          'WhatsApp acknowledgement & follow-up flow',
          'Monthly date-enquiry report + 30-min review call',
        ],
      },
      large: {
        price: 52000,
        workScopeLabel: 'Multi-service events & peak-season scale',
        summary: 'Seasonal campaigns + multi-service funnels + CRM + conversion reporting.',
        deliverables: [
          'Segmented funnels (weddings, corporate & private events)',
          'Full-season Meta + Search campaign management (spend extra)',
          'Up to 8 showcase/reel concepts per month',
          'CRM tracking enquiries, proposals & booked dates',
          'Bi-weekly seasonal conversion review calls',
        ],
      },
    },
    faqs: [
      {
        question: 'Can we avoid enquiries looking only for the cheapest vendor?',
        answer:
          'Yes. Clear portfolio storytelling, well-framed packages and optional budget bands naturally attract clients who value quality and reliability.',
      },
      {
        question: 'Does this cover Instagram DM enquiry organisation?',
        answer:
          'We direct traffic to clean enquiry forms and WhatsApp CRM workflows so leads are logged consistently instead of buried in message threads.',
      },
      {
        question: 'Is event photography/video editing included?',
        answer:
          'Full production and editing are quoted separately; monthly retainers focus on strategy, packaging, campaigns and enquiry systems.',
      },
    ],
    seoTitle: 'Digital Marketing for Event Planners & Creative Studios | Elevate Digital Hub',
    seoDescription:
      'Portfolio websites, SEO, reels direction, seasonal Meta ads, screened enquiry forms and WhatsApp CRM for event planners, venues and creative businesses.',
  },
  {
    id: 20,
    number: '20',
    slug: 'finance-insurance',
    name: 'Finance, Insurance & Fintech',
    shortName: 'Finance & Fintech',
    group: 'Services & Tech',
    isPriority: false,
    outcomeHeadline: 'Build trust & compliant enquiries',
    overview:
      'Financial products require exceptional clarity, trust and regulatory discipline. We build compliant educational journeys, transparent disclosures and consent-led lead qualification—never sensational promises.',
    businesses:
      'Insurance brokers, financial planners, loan agents, NBFCs, fintech, accounting platforms and payment providers.',
    problems: [
      'Natural buyer scepticism and trust deficit online',
      'High volume of poorly qualified or unsuitable enquiries',
      'Complex financial products difficult to compare plainly',
      'Strict consent, disclosure and regulatory compliance requirements',
    ],
    whyDigitalMatters:
      'Informed clients research credentials, disclosures and product suitability carefully. Compliant educational content paired with consent-led capture supports long-term trust and safer growth.',
    services: [
      'Compliance-first content & SEO',
      'Product & disclosure landing pages',
      'Educational webinar funnels',
      'Consent-led lead qualification forms',
      'CRM pipeline & follow-up workflows',
      'Attribution & compliance-reviewed analytics',
    ],
    strategySteps: [
      'Structure transparent disclosures, credentials and plain-language product guides',
      'Collect explicit contact consent without asking for sensitive identity/financial data',
      'Run educational SEO, search and webinar registration journeys',
      'Track qualified advisory calls and pipeline stages inside CRM',
    ],
    kpis: ['Consent-led qualified enquiries', 'Advisory calls booked', 'Educational content engagement', 'Compliance adherence'],
    expectedOutcomes: [
      'Stronger credibility with cautious, high-value prospects',
      'Safer data collection respecting privacy and disclosure standards',
      'Clearer visibility into enquiry quality across products',
    ],
    ctaLabel: 'Request a compliance-first consultation',
    complianceNote:
      'All financial, insurance, loan and fintech claims, disclaimers and ads must receive legal/compliance review by the licensed client before publication. Never collect sensitive KYC, bank, or identity numbers in general website enquiry forms.',
    packages: {
      small: {
        price: 17000,
        workScopeLabel: 'Compliance-first local profile',
        summary: 'Compliant profile/landing page + disclosure + enquiry form.',
        deliverables: [
          'Disclosure & licensing section accuracy checks',
          'SEO hygiene for up to 5 compliant product/service pages',
          'Consent-led enquiry form check (no KYC data fields)',
          'Google Business Profile factual updates (2/month)',
          '1 monthly enquiry summary report',
        ],
      },
      medium: {
        price: 34000,
        workScopeLabel: 'Educational SEO + consent-led CRM',
        summary: 'Compliant SEO/content + consent-led lead capture + CRM.',
        deliverables: [
          '2 client-reviewed educational articles/FAQs per month',
          'Compliance-safe search SEO (up to 10 pages)',
          'Consent-led qualification form & follow-up workflow',
          'CRM tracking from enquiry to advisory call',
          'Monthly enquiry-quality report + 30-min call',
        ],
      },
      large: {
        price: 68000,
        workScopeLabel: 'Multi-product funnel & governance',
        summary: 'Multi-product funnel + nurture automation + compliance-reviewed analytics.',
        deliverables: [
          'Multi-product landing & SEO programme (4 assets/month)',
          '1 compliant educational webinar funnel per quarter',
          'CRM automation with explicit consent & opt-out logs',
          'Compliance-reviewed attribution reporting dashboard',
          'Bi-weekly governance & performance review calls',
        ],
      },
    },
    faqs: [
      {
        question: 'Do website forms ever collect PAN, Aadhaar, or bank details?',
        answer:
          'No. General website enquiry forms collect only basic contact and service-interest details alongside explicit consent.',
      },
      {
        question: 'Who approves regulatory disclosures and claims?',
        answer:
          'The licensed client is responsible for supplying accurate regulatory text and completing legal/compliance sign-off before anything goes live.',
      },
      {
        question: 'Do you promise guaranteed loan approvals or investment returns?',
        answer:
          'Never. Our copy and campaigns remain factual, balanced and educational.',
      },
    ],
    seoTitle: 'Compliance-First Digital Growth for Finance & Fintech | Elevate Digital Hub',
    seoDescription:
      'Compliant content, SEO, disclosure-ready landing pages, educational webinars, consent-led lead capture and CRM for finance, insurance and fintech firms.',
  },
];

export const PRIORITY_SECTORS = SECTORS.filter((s) => s.isPriority).sort(
  (a, b) => (a.priorityRank ?? 99) - (b.priorityRank ?? 99)
);

export const SECTOR_GROUPS = [
  'All',
  'Industrial & B2B',
  'Property & Mobility',
  'Health & Care',
  'Consumer & Retail',
  'Services & Tech',
] as const;

export function getSectorBySlug(slug: string): SectorData | undefined {
  return SECTORS.find((s) => s.slug === slug);
}
