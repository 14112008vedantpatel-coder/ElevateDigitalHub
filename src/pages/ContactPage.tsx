import { useEffect, useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  CheckCircle2,
  Copy,
  Info,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { PageIntroBanner, Reveal } from '../components/MotionPrimitives';
import { SECTORS } from '../data/sectors';
import { formatINR } from '../data/packages';
import {
  SITE_CONFIG,
  buildMailtoUrl,
  buildWhatsAppUrl,
} from '../data/config';

const SERVICE_OPTIONS = [
  'Digital Marketing',
  'Social Media Management',
  'Meta Advertising',
  'Google Advertising',
  'Microsoft Advertising',
  'Website Design & Development',
  'Search Engine Optimisation',
  'Data Analytics',
  'AI Solutions & Automation',
] as const;

const DEFAULT_PACKAGE_OPTIONS = [
  'Not sure yet — suggest during consultation',
  'Small Package (monthly retainer — excl. 18% GST)',
  'Medium Package — Recommended (monthly retainer — excl. 18% GST)',
  'Large Package (monthly retainer — excl. 18% GST)',
  'One-time website / CRM setup project',
];

function getPackageOptions(sectorSlug: string): string[] {
  const sector = SECTORS.find((s) => s.slug === sectorSlug);
  if (!sector) return DEFAULT_PACKAGE_OPTIONS;
  return [
    'Not sure yet — suggest during consultation',
    `Small — ${formatINR(sector.packages.small.price)} / month (excl. 18% GST)`,
    `Medium (Recommended) — ${formatINR(sector.packages.medium.price)} / month (excl. 18% GST)`,
    `Large — ${formatINR(sector.packages.large.price)} / month (excl. 18% GST)`,
    'One-time website / CRM setup project',
  ];
}

interface FormState {
  name: string;
  businessName: string;
  email: string;
  phone: string;
  location: string;
  sectorSlug: string;
  selectedServices: string[];
  budget: string;
  message: string;
  consent: boolean;
}

interface FormErrors {
  name?: string;
  businessName?: string;
  phone?: string;
  email?: string;
  location?: string;
  sectorSlug?: string;
  consent?: string;
}

export function ContactPage() {
  const [searchParams] = useSearchParams();

  const [form, setForm] = useState<FormState>({
    name: '',
    businessName: '',
    email: '',
    phone: '',
    location: '',
    sectorSlug: '',
    selectedServices: [],
    budget: DEFAULT_PACKAGE_OPTIONS[0],
    message: '',
    consent: false,
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedData, setSubmittedData] = useState<FormState | null>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);

  // Pre-fill from GrowthSolutionFinder, Business pages, Services pages, or Package Explorer
  useEffect(() => {
    const sector = searchParams.get('sector');
    const pkg = searchParams.get('package');
    const price = searchParams.get('price');
    const challenge = searchParams.get('challenge');
    const goal = searchParams.get('goal');
    const loc = searchParams.get('location');
    const service = searchParams.get('service');

    setForm((prev) => {
      const validSector =
        sector && SECTORS.some((s) => s.slug === sector) ? sector : prev.sectorSlug;
      const options = getPackageOptions(validSector);

      const notes: string[] = [];
      if (challenge) notes.push(`Main challenge: ${challenge}`);
      if (goal) notes.push(`Priority goal: ${goal}`);
      if (pkg) {
        notes.push(
          price && !Number.isNaN(Number(price))
            ? `Selected package: ${pkg} (${formatINR(Number(price))} / month, excl. 18% GST)`
            : `Interested package: ${pkg}`
        );
      }

      let matchedBudget = prev.budget;
      if (pkg === 'Small') matchedBudget = options[1];
      if (pkg === 'Medium') matchedBudget = options[2];
      if (pkg === 'Large') matchedBudget = options[3];

      const nextServices =
        service && !prev.selectedServices.includes(service)
          ? [...prev.selectedServices, service]
          : prev.selectedServices;

      return {
        ...prev,
        sectorSlug: validSector,
        location: loc || prev.location,
        budget: matchedBudget,
        selectedServices: nextServices,
        message: prev.message || (notes.length > 0 ? notes.join('\n') : ''),
      };
    });
  }, [searchParams]);

  const toggleService = (serviceName: string) => {
    setForm((prev) => {
      const exists = prev.selectedServices.includes(serviceName);
      return {
        ...prev,
        selectedServices: exists
          ? prev.selectedServices.filter((s) => s !== serviceName)
          : [...prev.selectedServices, serviceName],
      };
    });
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim()) next.name = 'Please enter your full name.';
    if (!form.businessName.trim()) next.businessName = 'Please enter your business name.';
    if (!form.location.trim()) next.location = 'Please enter your city or state.';
    if (!form.sectorSlug) next.sectorSlug = 'Please select your business / industry.';

    const phoneDigits = form.phone.replace(/\D/g, '');
    if (!phoneDigits || phoneDigits.length < 10) {
      next.phone = 'Please enter a valid 10+ digit phone or WhatsApp number.';
    }

    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }

    if (!form.consent) {
      next.consent = 'Please confirm permission for us to contact you about this enquiry.';
    }
    return next;
  };

  const buildSummaryText = (data: FormState) => {
    const sectorName =
      SECTORS.find((s) => s.slug === data.sectorSlug)?.name ?? data.sectorSlug;
    return [
      'New Consultation Enquiry — Elevate Digital Hub',
      `Full Name: ${data.name}`,
      `Business Name: ${data.businessName}`,
      `Industry / Business: ${sectorName}`,
      `Location: ${data.location}`,
      `Phone / WhatsApp: ${data.phone}`,
      data.email ? `Email Address: ${data.email}` : null,
      data.selectedServices.length > 0
        ? `Services Required: ${data.selectedServices.join(', ')}`
        : null,
      `Package Preference: ${data.budget}`,
      data.message ? `Business Requirements:\n${data.message}` : null,
    ]
      .filter(Boolean)
      .join('\n');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    setSubmittedData({ ...form });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCopySummary = async () => {
    if (!submittedData) return;
    try {
      await navigator.clipboard.writeText(buildSummaryText(submittedData));
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 3000);
    } catch {
      setCopiedSummary(false);
    }
  };

  const summaryText = submittedData ? buildSummaryText(submittedData) : '';
  const activeWhatsappUrl = submittedData
    ? buildWhatsAppUrl(summaryText)
    : buildWhatsAppUrl(
        'Hello Elevate Digital Hub, I would like to book a free digital growth consultation.'
      );
  const activeMailtoUrl = submittedData
    ? buildMailtoUrl(
        `Consultation Request — ${submittedData.businessName}`,
        summaryText
      )
    : SITE_CONFIG.contact.emailHref;

  const packageOptions = getPackageOptions(form.sectorSlug);

  return (
    <>
      <SeoHead
        title="Contact Us & Free Consultation | Elevate Digital Hub"
        description={`Request a free digital growth consultation with Elevate Digital Hub. Call ${SITE_CONFIG.contact.phoneDisplay} or email ${SITE_CONFIG.contact.email}.`}
        canonicalPath="/contact"
      />

      <PageIntroBanner
        eyebrow="Contact & Consultation"
        title="Let’s review your digital growth opportunities."
        description="Tell us about your business, sector, and current challenge. Please avoid sharing sensitive personal, health, financial, or KYC details in this general enquiry form."
      />

      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Form or honest static submission summary with live Mailto + WhatsApp sending */}
          <Reveal className="lg:col-span-8">
            {submittedData ? (
              <div className="bg-[#F3F6FA] border border-slate-200 rounded-2xl p-7 sm:p-10 space-y-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-6 h-6 text-[#2457A7] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="space-y-1.5">
                    <h2 className="font-[var(--font-display)] text-2xl font-bold text-[#101827]">
                      Your consultation enquiry is ready to send
                    </h2>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      Thank you, <strong>{submittedData.name}</strong>. Send the prepared summary directly via WhatsApp or Email below so it reaches our team right away.
                    </p>
                  </div>
                </div>

                <div className="bg-white border border-slate-200 rounded-xl p-5 text-xs sm:text-sm text-slate-700 whitespace-pre-line font-sans leading-relaxed">
                  {summaryText}
                </div>

                <div className="bg-[#F5EFE1] border border-[#C8A45D]/35 rounded-xl p-4 flex items-start gap-3 text-xs text-[#101827]">
                  <Info className="w-4 h-4 text-[#8a6a2a] shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="break-words min-w-0">
                    This website runs on static hosting without a server-side form database. Nothing is transmitted automatically—please click <strong>Send via WhatsApp</strong> or <strong>Send via Email</strong> below to deliver your enquiry directly to <strong className="break-all">{SITE_CONFIG.contact.email}</strong> or <strong>{SITE_CONFIG.contact.phoneDisplay}</strong>.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                  <a
                    href={activeWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#1f9d55] hover:bg-[#198246] rounded-lg transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    Send via WhatsApp
                  </a>
                  <a
                    href={activeMailtoUrl}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#101827] hover:bg-[#2457A7] rounded-lg transition-colors"
                  >
                    <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                    Send via Email
                  </a>
                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#101827] bg-white border border-slate-300 hover:border-[#101827] rounded-lg transition-colors cursor-pointer"
                  >
                    <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                    {copiedSummary ? 'Copied!' : 'Copy Summary'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setSubmittedData(null)}
                    className="text-sm font-medium text-slate-600 hover:text-[#101827] underline underline-offset-4 cursor-pointer px-2 py-2 text-center"
                  >
                    Edit enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-9 space-y-6 shadow-[0_8px_30px_rgba(16,24,39,0.04)]"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-[#101827] mb-1.5"
                    >
                      Full Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your full name"
                      className={`w-full px-4 py-2.5 text-base sm:text-sm rounded-lg border focus:outline-none transition-colors ${
                        errors.name
                          ? 'border-red-500 focus:border-red-600'
                          : 'border-slate-300 focus:border-[#2457A7]'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-red-600">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-business"
                      className="block text-xs font-semibold text-[#101827] mb-1.5"
                    >
                      Business Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="contact-business"
                      type="text"
                      value={form.businessName}
                      onChange={(e) =>
                        setForm({ ...form, businessName: e.target.value })
                      }
                      placeholder="Company, clinic, or institute name"
                      className={`w-full px-4 py-2.5 text-base sm:text-sm rounded-lg border focus:outline-none transition-colors ${
                        errors.businessName
                          ? 'border-red-500 focus:border-red-600'
                          : 'border-slate-300 focus:border-[#2457A7]'
                      }`}
                    />
                    {errors.businessName && (
                      <p className="mt-1 text-xs text-red-600">{errors.businessName}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-semibold text-[#101827] mb-1.5"
                    >
                      Phone Number <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="10-digit mobile / WhatsApp number"
                      className={`w-full px-4 py-2.5 text-base sm:text-sm rounded-lg border focus:outline-none transition-colors ${
                        errors.phone
                          ? 'border-red-500 focus:border-red-600'
                          : 'border-slate-300 focus:border-[#2457A7]'
                      }`}
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-red-600">{errors.phone}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-[#101827] mb-1.5"
                    >
                      Email Address <span className="text-slate-400 font-normal">(optional)</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="name@company.com"
                      className={`w-full px-4 py-2.5 text-base sm:text-sm rounded-lg border focus:outline-none transition-colors ${
                        errors.email
                          ? 'border-red-500 focus:border-red-600'
                          : 'border-slate-300 focus:border-[#2457A7]'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-600">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-sector"
                      className="block text-xs font-semibold text-[#101827] mb-1.5"
                    >
                      Industry / Business <span className="text-red-600">*</span>
                    </label>
                    <select
                      id="contact-sector"
                      value={form.sectorSlug}
                      onChange={(e) =>
                        setForm({ ...form, sectorSlug: e.target.value })
                      }
                      className={`w-full px-4 py-2.5 text-base sm:text-sm bg-white rounded-lg border focus:outline-none cursor-pointer transition-colors ${
                        errors.sectorSlug
                          ? 'border-red-500 focus:border-red-600'
                          : 'border-slate-300 focus:border-[#2457A7]'
                      }`}
                    >
                      <option value="">Select your business type...</option>
                      {SECTORS.map((s) => (
                        <option key={s.slug} value={s.slug}>
                          {s.number}. {s.name}
                          {s.isPriority ? ' (Priority)' : ''}
                        </option>
                      ))}
                    </select>
                    {errors.sectorSlug && (
                      <p className="mt-1 text-xs text-red-600">{errors.sectorSlug}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-location"
                      className="block text-xs font-semibold text-[#101827] mb-1.5"
                    >
                      City / State <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="contact-location"
                      type="text"
                      value={form.location}
                      onChange={(e) =>
                        setForm({ ...form, location: e.target.value })
                      }
                      placeholder="e.g. Ahmedabad, Gujarat"
                      className={`w-full px-4 py-2.5 text-base sm:text-sm rounded-lg border focus:outline-none transition-colors ${
                        errors.location
                          ? 'border-red-500 focus:border-red-600'
                          : 'border-slate-300 focus:border-[#2457A7]'
                      }`}
                    />
                    {errors.location && (
                      <p className="mt-1 text-xs text-red-600">{errors.location}</p>
                    )}
                  </div>
                </div>

                {/* Service Required checkboxes (All 9 services) */}
                <div>
                  <p className="text-xs font-semibold text-[#101827] mb-2.5">
                    Service Required <span className="text-slate-400 font-normal">(select all that apply)</span>
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                    {SERVICE_OPTIONS.map((srv) => {
                      const checked = form.selectedServices.includes(srv);
                      return (
                        <label
                          key={srv}
                          className={`flex items-start gap-2.5 p-3 rounded-lg border text-xs cursor-pointer transition-colors ${
                            checked
                              ? 'border-[#2457A7] bg-[#2457A7]/5 text-[#101827] font-semibold'
                              : 'border-slate-200 text-slate-700 hover:border-slate-300'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleService(srv)}
                            className="mt-0.5 accent-[#2457A7]"
                          />
                          <span>{srv}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-budget"
                    className="block text-xs font-semibold text-[#101827] mb-1.5"
                  >
                    Preferred Package / Project Option{' '}
                    <span className="text-slate-400 font-normal">(optional)</span>
                  </label>
                  <select
                    id="contact-budget"
                    value={
                      packageOptions.includes(form.budget)
                        ? form.budget
                        : packageOptions[0]
                    }
                    onChange={(e) => setForm({ ...form, budget: e.target.value })}
                    className="w-full px-4 py-2.5 text-base sm:text-sm bg-white border border-slate-300 rounded-lg focus:border-[#2457A7] focus:outline-none cursor-pointer"
                  >
                    {packageOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  <p className="mt-1.5 text-[11px] text-slate-500">
                    Exact monthly agency fees exclude 18% GST and paid ad spend. Select your business sector above to view exact rates.
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-[#101827] mb-1.5"
                  >
                    Brief Description of Business Requirements{' '}
                    <span className="text-slate-400 font-normal">(optional)</span>
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Share your website/social link (if any) and what you would like to improve first."
                    className="w-full px-4 py-2.5 text-base sm:text-sm rounded-lg border border-slate-300 focus:border-[#2457A7] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="flex items-start gap-2.5 text-xs text-slate-600 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.consent}
                      onChange={(e) =>
                        setForm({ ...form, consent: e.target.checked })
                      }
                      className="mt-0.5 accent-[#2457A7]"
                    />
                    <span>
                      I agree to be contacted regarding this consultation request and have read the{' '}
                      <Link
                        to="/privacy"
                        className="text-[#2457A7] underline underline-offset-2"
                      >
                        Privacy Policy
                      </Link>
                      . <span className="text-red-600">*</span>
                    </span>
                  </label>
                  {errors.consent && (
                    <p className="mt-1 text-xs text-red-600">{errors.consent}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto px-8 py-3.5 text-sm font-semibold text-white bg-[#101827] hover:bg-[#2457A7] rounded-lg transition-colors cursor-pointer"
                >
                  Prepare Consultation Request
                </button>
              </form>
            )}
          </Reveal>

          {/* Right: Direct Official EDH Contact Details */}
          <Reveal delay={0.1} className="lg:col-span-4 space-y-6">
            <div className="bg-[#101827] text-white rounded-2xl p-5 sm:p-7 space-y-6 edh-grid-dark relative overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 edh-dark-wash"
              />
              <div className="relative z-10 space-y-1">
                <p className="text-xs font-semibold text-[#C8A45D]">
                  Direct Contact Details
                </p>
                <h2 className="font-[var(--font-display)] text-xl font-bold">
                  {SITE_CONFIG.brandName}
                </h2>
                <p className="text-xs text-slate-300">
                  {SITE_CONFIG.tagline}
                </p>
              </div>

              <div className="relative z-10 space-y-4 text-sm">
                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  className="flex items-start gap-3 p-3 rounded-xl bg-white/[0.06] border border-white/10 hover:border-[#C8A45D]/60 transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#C8A45D] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-[11px] font-medium text-slate-300">Call Us</p>
                    <p className="font-semibold tabular-nums text-white">
                      {SITE_CONFIG.contact.phoneDisplay}
                    </p>
                  </div>
                </a>

                <a
                  href={SITE_CONFIG.contact.emailHref}
                  className="flex items-start gap-3 p-3 rounded-xl bg-white/[0.06] border border-white/10 hover:border-[#C8A45D]/60 transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#C8A45D] shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium text-slate-300">Email Us</p>
                    <p className="font-medium text-white break-all text-[13px]">
                      {SITE_CONFIG.contact.email}
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-3 px-1 pt-1">
                  <MapPin className="w-4 h-4 text-[#C8A45D] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-[11px] font-medium text-slate-300">Service Coverage</p>
                    <p className="text-xs text-slate-200 leading-relaxed mt-0.5">
                      {SITE_CONFIG.contact.serviceArea}
                    </p>
                  </div>
                </div>
              </div>

              <div className="relative z-10 pt-2">
                <a
                  href={activeWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-white bg-[#1f9d55] hover:bg-[#198246] rounded-lg transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  Start WhatsApp Conversation
                </a>
              </div>
            </div>

            <div className="bg-[#F3F6FA] border border-slate-200 rounded-2xl p-6 space-y-2">
              <p className="text-xs font-semibold text-[#2457A7]">
                Privacy & Data Notice
              </p>
              <p className="text-xs text-slate-600 leading-relaxed">
                We collect only basic business contact details needed to prepare your consultation. Never submit sensitive financial, health, or identity documents through website forms.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
