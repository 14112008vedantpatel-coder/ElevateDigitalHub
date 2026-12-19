/**
 * Centralized configuration for Elevate Digital Hub (EDH).
 * Contains only verified brand and contact details supplied by the business owner.
 * Never invent office addresses, social URLs, client metrics, or certifications here.
 */

export const SITE_CONFIG = {
  brandName: 'Elevate Digital Hub',
  shortName: 'EDH',
  tagline: 'Elevate Your Business with Our Digital Solutions.',
  coreProposition:
    'We connect your business with the right digital systems—from discovery and trust to enquiries, follow-up and measurable growth.',
  approachLine:
    'Understand the Business → Identify the Challenges → Create the Strategy → Deliver Digital Solutions → Optimise Growth.',
  marketFocus: 'India, with Gujarat-first execution',

  contact: {
    email: 'elevatedigitalhub.india@gmail.com',
    emailHref: 'mailto:elevatedigitalhub.india@gmail.com',
    phoneDisplay: '9909833312',
    phoneFormatted: '+91 99098 33312',
    phoneHref: 'tel:+919909833312',
    whatsappNumber: '919909833312',
    serviceArea: 'Gujarat-first execution, serving businesses across India',
    responseExpectation:
      'Reach out by phone, email, or WhatsApp to discuss your business requirements and schedule a consultation.',
  },

  // Configurable social URLs — leave blank until official profiles are supplied
  social: {
    linkedin: '',
    instagram: '',
    facebook: '',
    youtube: '',
  },

  // Deployment domain placeholder for canonical URLs — update once live domain is attached
  siteUrl: 'https://your-verified-domain.com',

  // Optional external booking / form endpoint (static Hostinger-compatible integration)
  // Connect Formspree, Web3Forms, Google Apps Script, or custom webhook here when ready.
  formEndpoint: '',
} as const;

/**
 * Generates a WhatsApp click-to-chat URL using the official EDH WhatsApp number.
 */
export function buildWhatsAppUrl(message: string): string {
  const num = SITE_CONFIG.contact.whatsappNumber.replace(/\D/g, '');
  return `https://wa.me/${num}?text=${encodeURIComponent(message)}`;
}

/**
 * Generates a prefilled mailto URL to the official EDH email address.
 */
export function buildMailtoUrl(subject: string, body: string): string {
  return `mailto:${SITE_CONFIG.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
