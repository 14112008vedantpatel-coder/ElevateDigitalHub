export type TierId = 'small' | 'medium' | 'large';

export interface PackageTierDefinition {
  id: TierId;
  name: string;
  billingType: 'Monthly retainer';
  bestFor: string;
  scopePrinciple: string;
  reportingCadence: string;
  channels: string;
  leadWorkflow: string;
  strategyLevel: string;
  isRecommended?: boolean;
  recommendedReason?: string;
  adSpendLabel: string;
  gstLabel: string;
}

export interface SetupFeeItem {
  type: string;
  price: number;
  billingLabel: string;
  baseScope: string;
  additionalNote: string;
}

/**
 * Formats an exact INR integer using Indian digit grouping (e.g. ₹35,000, ₹78,000).
 * Single source of truth for displaying prices across all pages.
 */
export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

/**
 * Three distinct service levels. Exact monthly prices vary by industry workload
 * and are defined individually on each of the 20 sectors in `src/data/sectors.ts`.
 *
 * Profitability & market-fit basis (stated assumption—not verified competitor data):
 * Calibrated for Gujarat SMEs & growing Indian businesses using lean specialist delivery,
 * tool overhead, client coordination, reporting, and sustainable operating margin.
 */
export const PACKAGE_TIERS: PackageTierDefinition[] = [
  {
    id: 'small',
    name: 'Small',
    billingType: 'Monthly retainer',
    bestFor: 'Small local businesses or single service lines starting their digital growth foundation.',
    scopePrinciple:
      'One focused growth objective, foundational visibility, essential monthly updates and a clear enquiry path.',
    reportingCadence: '1 monthly summary report (email / PDF)',
    channels: '1 core channel + Google Business Profile',
    leadWorkflow: 'Enquiry form & WhatsApp click-to-chat',
    strategyLevel: 'Foundational setup & maintenance',
    adSpendLabel: 'Paid ad spend excluded (paid directly by client)',
    gstLabel: 'Excl. 18% GST',
  },
  {
    id: 'medium',
    name: 'Medium',
    billingType: 'Monthly retainer',
    bestFor: 'Growing businesses needing consistent visibility, active lead generation and structured follow-up.',
    scopePrinciple:
      'Multi-channel execution across search, content and active campaigns paired with CRM lead tracking.',
    reportingCadence: 'Monthly performance report + 30-min review call',
    channels: 'Up to 2 active channels + SEO & content',
    leadWorkflow: 'Qualification flow + CRM pipeline tracking',
    strategyLevel: 'Active multi-channel optimisation',
    isRecommended: true,
    recommendedReason: 'Best balance of visibility, lead flow & cost',
    adSpendLabel: 'Paid ad spend excluded (paid directly by client)',
    gstLabel: 'Excl. 18% GST',
  },
  {
    id: 'large',
    name: 'Large',
    billingType: 'Monthly retainer',
    bestFor: 'Established, multi-location, high-ticket or export-focused businesses scaling systematically.',
    scopePrinciple:
      'Comprehensive multi-campaign strategy, advanced conversion tracking, CRM automation and strategic reviews.',
    reportingCadence: 'Pipeline dashboard + bi-weekly check-ins',
    channels: 'Multi-channel, multi-city / multi-market scope',
    leadWorkflow: 'Full CRM routing, automation & attribution',
    strategyLevel: 'Comprehensive growth & retention system',
    adSpendLabel: 'Paid ad spend excluded (paid directly by client)',
    gstLabel: 'Excl. 18% GST',
  },
];

/**
 * Exact fixed base project fees for optional one-time setups.
 * Every fee is a single transparent INR amount for clearly defined base scope.
 */
export const SETUP_FEES: SetupFeeItem[] = [
  {
    type: 'Landing page / campaign funnel',
    price: 12000,
    billingLabel: 'One-time project fee · Excl. 18% GST',
    baseScope: '1 focused conversion page, mobile-responsive layout, enquiry form, WhatsApp link & basic tracking.',
    additionalNote: 'Additional pages or custom third-party integrations quoted separately.',
  },
  {
    type: 'Business website',
    price: 35000,
    billingLabel: 'One-time project fee · Excl. 18% GST',
    baseScope: 'Up to 6 responsive pages, core copy structure, on-page SEO setup, enquiry form & Google Map embed.',
    additionalNote: 'Extra pages, domain, hosting and photography quoted separately.',
  },
  {
    type: 'B2B catalogue / corporate website',
    price: 68000,
    billingLabel: 'One-time project fee · Excl. 18% GST',
    baseScope: 'Up to 15 pages / 40 product listings, structured RFQ form, technical SEO hygiene & category layout.',
    additionalNote: 'Additional listings, multilingual translations or ERP sync quoted separately.',
  },
  {
    type: 'E-commerce store',
    price: 72000,
    billingLabel: 'One-time project fee · Excl. 18% GST',
    baseScope: 'Shopify or WooCommerce base store, up to 50 products, payment gateway, shipping rules & GA4 setup.',
    additionalNote: 'Platform subscriptions, paid themes/apps & extra SKUs paid separately.',
  },
  {
    type: 'CRM & WhatsApp automation setup',
    price: 18000,
    billingLabel: 'One-time project fee · Excl. 18% GST',
    baseScope: 'Lead pipeline stages, website/ad form routing & up to 3 automated follow-up/reminder workflows.',
    additionalNote: 'Third-party CRM & WhatsApp API subscription fees paid directly by client.',
  },
];

export const PRICING_EXCLUSIONS_NOTE =
  'Every monthly price shown is an exact agency management fee excluding 18% GST. Advertising platform spend (Google, Meta, LinkedIn, YouTube) is always excluded and paid directly by the client from their own ad account. One-time website, e-commerce store and CRM setup projects are billed separately. Third-party software, hosting, domain renewal, WhatsApp API charges, paid stock assets and on-site photography/video shoots are excluded unless explicitly listed in a signed proposal.';

export const PRICING_ASSUMPTIONS_NOTE =
  'Pricing basis: Exact prices are calibrated as commercially sustainable starting tiers for Gujarat and Indian SMEs based on estimated service workload, channel count, creative output, reporting time and software overhead. These are agency-defined standard rates—not third-party verified competitor survey averages. Exact custom quotations are issued when requirements exceed the listed base deliverables.';

export const NOT_INCLUDED_LIST = [
  'Paid advertising spend on Google, Meta, LinkedIn, or YouTube (always paid directly by client).',
  'Applicable GST (18% GST is added on tax invoices as required by Indian law).',
  'One-time website, catalogue, e-commerce store, or CRM setup projects (priced separately above).',
  'Guaranteed sales, leads, ROAS, admissions, search rankings, subsidy eligibility, or fixed revenue outcomes.',
  'Third-party subscriptions such as CRM seats, WhatsApp Business API credits, email tools, hosting, domains, or paid plugins.',
  'On-site photography, professional video production, paid stock imagery, or printed collateral.',
  'Unlimited revisions, custom ERP/API engineering, or extra deliverables beyond the monthly package count.',
  'Legal, medical, financial, or regulatory approval of client claims; clients remain responsible for compliance sign-off.',
];

/**
 * Helper computing the lowest/highest exact monthly price across all 20 sectors
 * so overview pages display accurate, verified figures derived from the actual matrix.
 */
export function getTierExactPriceStats(
  prices: { small: number; medium: number; large: number }[]
) {
  const min = (key: TierId) => Math.min(...prices.map((p) => p[key]));
  return {
    smallStarting: min('small'),
    mediumStarting: min('medium'),
    largeStarting: min('large'),
  };
}
