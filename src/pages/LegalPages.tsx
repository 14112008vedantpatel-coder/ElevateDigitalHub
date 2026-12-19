import { Link } from 'react-router-dom';
import { SeoHead } from '../components/SeoHead';
import { PageIntroBanner, Reveal } from '../components/MotionPrimitives';
import { SITE_CONFIG } from '../data/config';

export function PrivacyPage() {
  return (
    <>
      <SeoHead
        title="Privacy Policy | Elevate Digital Hub"
        description="Privacy, data minimisation, consent and enquiry-handling disclosure for Elevate Digital Hub."
        canonicalPath="/privacy"
      />

      <PageIntroBanner
        eyebrow="Legal Disclosure"
        title="Privacy Policy"
        description="How Elevate Digital Hub handles basic consultation enquiries and client account ownership."
        compact
      />

      <article className="py-14 bg-white">
        <Reveal className="max-w-4xl mx-auto px-5 sm:px-6 lg:px-8 space-y-8 text-[15px] text-slate-700 leading-relaxed">
          <section className="space-y-2">
            <h2 className="font-[var(--font-display)] text-xl font-bold text-[#101827]">
              1. Information we collect
            </h2>
            <p>
              General website enquiry forms collect only the information needed to respond to your consultation request—such as your name, business name, city/state, phone/WhatsApp number, optional email, business sector and brief message. Please do not submit sensitive health records, KYC documents, identity numbers, or banking information through website enquiry forms.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-[var(--font-display)] text-xl font-bold text-[#101827]">
              2. How information is used
            </h2>
            <p>
              Enquiry details are used strictly to respond to your consultation, prepare a relevant discussion, or share a requested proposal. We do not sell or rent contact details to third parties.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-[var(--font-display)] text-xl font-bold text-[#101827]">
              3. Consent & communications
            </h2>
            <p>
              By ticking the consent checkbox before preparing an enquiry, you grant permission for {SITE_CONFIG.brandName} to contact you regarding that request. You may opt out of follow-ups or request deletion of your enquiry details at any time using our official contact channels below.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-[var(--font-display)] text-xl font-bold text-[#101827]">
              4. Client account ownership & security
            </h2>
            <p>
              For active engagements, client ad accounts, analytics properties and media spend remain under client ownership. We work through partner/role-based access rather than requesting personal account passwords.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-[var(--font-display)] text-xl font-bold text-[#101827]">
              5. Official privacy contact
            </h2>
            <p>
              For privacy questions, opt-outs, or data deletion requests, contact{' '}
              <a
                href={SITE_CONFIG.contact.emailHref}
                className="text-[#2457A7] hover:underline font-medium"
              >
                {SITE_CONFIG.contact.email}
              </a>{' '}
              or call{' '}
              <a
                href={SITE_CONFIG.contact.phoneHref}
                className="text-[#2457A7] hover:underline font-medium tabular-nums"
              >
                {SITE_CONFIG.contact.phoneDisplay}
              </a>
              .
            </p>
          </section>

          <div className="pt-4">
            <Link to="/contact" className="text-sm font-semibold text-[#2457A7] hover:underline">
              Return to Contact Us
            </Link>
          </div>
        </Reveal>
      </article>
    </>
  );
}

export function TermsPage() {
  return (
    <>
      <SeoHead
        title="Terms & Disclaimers | Elevate Digital Hub"
        description="Commercial terms, exact base package pricing, GST treatment, ad spend separation and no-guarantee policy for Elevate Digital Hub."
        canonicalPath="/terms"
      />

      <PageIntroBanner
        eyebrow="Legal Disclosure"
        title="Terms & Disclaimers"
        description="Transparent commercial terms covering pricing, GST, media spend ownership and regulated sectors."
        compact
      />

      <article className="py-14 bg-white">
        <Reveal className="max-w-4xl mx-auto px-5 sm:px-6 lg:px-8 space-y-8 text-[15px] text-slate-700 leading-relaxed">
          <section className="space-y-2">
            <h2 className="font-[var(--font-display)] text-xl font-bold text-[#101827]">
              1. Fixed base pricing & GST treatment
            </h2>
            <p>
              Monthly package fees and one-time project fees displayed on this website represent standard fixed base rates in INR for the stated deliverables, excluding 18% GST. Additional deliverables, extra pages or SKUs, custom integrations, or special timelines are quoted in writing before work commences.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-[var(--font-display)] text-xl font-bold text-[#101827]">
              2. No guaranteed outcomes
            </h2>
            <p>
              {SITE_CONFIG.brandName} does not guarantee a fixed number of leads, sales, enquiries, admissions, site visits, search engine rankings, subsidy approvals, or return on ad spend (ROAS). Market demand, pricing, competition and sales follow-up directly influence final results.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-[var(--font-display)] text-xl font-bold text-[#101827]">
              3. Separate ad spend & third-party costs
            </h2>
            <p>
              Advertising platform spend, hosting, domains, paid third-party software/CRM subscriptions, paid stock assets, photography/video shoots and applicable taxes are excluded from monthly agency retainer fees unless explicitly stated in writing.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-[var(--font-display)] text-xl font-bold text-[#101827]">
              4. Regulated sector claims
            </h2>
            <p>
              For healthcare, finance, insurance, legal, education, solar subsidy and RERA-covered real estate content, the client is responsible for supplying accurate source details and obtaining required professional or regulatory review prior to publishing.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-[var(--font-display)] text-xl font-bold text-[#101827]">
              5. Contact
            </h2>
            <p>
              Questions regarding these terms may be sent to{' '}
              <a
                href={SITE_CONFIG.contact.emailHref}
                className="text-[#2457A7] hover:underline font-medium"
              >
                {SITE_CONFIG.contact.email}
              </a>{' '}
              or{' '}
              <a
                href={SITE_CONFIG.contact.phoneHref}
                className="text-[#2457A7] hover:underline font-medium tabular-nums"
              >
                {SITE_CONFIG.contact.phoneDisplay}
              </a>
              .
            </p>
          </section>

          <div className="pt-4">
            <Link to="/packages" className="text-sm font-semibold text-[#2457A7] hover:underline">
              Review Packages & Pricing Framework
            </Link>
          </div>
        </Reveal>
      </article>
    </>
  );
}
