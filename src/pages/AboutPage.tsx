import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Compass,
  Layers,
  Mail,
  MessageCircle,
  Phone,
  ShieldCheck,
  Target,
} from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import {
  HeroReveal,
  Reveal,
  StaggerContainer,
  StaggerItem,
} from '../components/MotionPrimitives';
import {
  CertificateViewerModal,
  type ViewerPayload,
} from '../components/CertificateViewerModal';
import {
  CompanyMilestonesSection,
  GovernmentCredentialsSection,
  LeadershipTeamSection,
  ProfessionalCertificationsSection,
} from '../components/LeadershipSection';
import { OPERATING_PRINCIPLES, WHY_CHOOSE_EDH } from '../data/company';
import { SITE_CONFIG, buildWhatsAppUrl } from '../data/config';

const FIVE_STEP_APPROACH = [
  {
    step: '01',
    title: 'Understand the Business',
    detail:
      'Learn your offering, buyer persona, geography, margins, and sales capacity before suggesting tactics.',
  },
  {
    step: '02',
    title: 'Identify the Challenges',
    detail:
      'Diagnose where opportunities drop off—visibility, website trust, lead quality, or slow follow-up.',
  },
  {
    step: '03',
    title: 'Create the Strategy',
    detail:
      'Select only the channels, pages, and workflows aligned with your real commercial objectives.',
  },
  {
    step: '04',
    title: 'Deliver Digital Solutions',
    detail:
      'Execute clean websites, SEO, targeted ads, content, analytics, and automation against written scope.',
  },
  {
    step: '05',
    title: 'Optimise Growth',
    detail:
      'Review enquiries, response speed, and attribution monthly to refine decisions continuously.',
  },
] as const;

const VISION_MISSION = [
  {
    icon: Compass,
    label: 'Our Vision',
    title: 'Clarity over digital noise.',
    body: 'To be a trusted multi-industry digital growth partner recognised across Gujarat and India for straightforward strategy, honest pricing, and practical execution that respects every client’s business model.',
  },
  {
    icon: Target,
    label: 'Our Mission',
    title: 'Customised systems for real commercial growth.',
    body: 'To understand each business’s individual challenges first—then build connected websites, marketing campaigns, analytics, and automation flows that turn online attention into measurable opportunities.',
  },
] as const;

const PHILOSOPHY_CARDS = [
  {
    icon: Layers,
    label: 'Our Philosophy',
    title: 'No one-size-fits-all templates.',
    body: 'A steel fabricator, a solar EPC firm, a dental clinic, a coaching institute, and a D2C apparel brand do not acquire customers the same way. Every strategy must fit how your actual buyers decide.',
  },
  {
    icon: ShieldCheck,
    label: 'Our Standard',
    title: 'Transparency without hype.',
    body: 'We do not publish fabricated statistics, fake client reviews, or guaranteed-sales promises. Ad accounts stay under client ownership, and fees, GST, and exclusions are stated plainly upfront.',
  },
] as const;

const ABOUT_QUICK_LINKS = [
  { label: 'Official Credentials', href: '#government-credentials' },
  { label: 'Leadership Team', href: '#leadership-team' },
  { label: 'Certifications', href: '#professional-certifications' },
  { label: 'Milestones', href: '#achievements-milestones' },
] as const;

export function AboutPage() {
  const [viewerItem, setViewerItem] = useState<ViewerPayload | null>(null);

  const whatsappUrl = buildWhatsAppUrl(
    'Hello Elevate Digital Hub, I would like to schedule a consultation with your leadership team.'
  );

  return (
    <>
      <SeoHead
        title="About Us, Leadership & Credentials | Elevate Digital Hub"
        description="Meet the leadership team behind Elevate Digital Hub (Patel Vedant, Patel Jaimin, Gondaliya Kathan), view our MSME Udyam Registration (UDYAM-GJ-01-0718955), verified certifications and company milestones."
        canonicalPath="/about"
      />

      {/* 1. About Elevate Digital Hub — Hero Banner */}
      <section className="relative bg-[#101827] text-white py-16 sm:py-22 edh-grid-dark border-b border-white/10 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 edh-dark-wash"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-8">
            <HeroReveal delay={0.02} yOffset={12}>
              <p className="text-xs font-semibold tracking-wide text-[#C8A45D] mb-3">
                About {SITE_CONFIG.brandName} ({SITE_CONFIG.shortName})
              </p>
            </HeroReveal>
            <HeroReveal delay={0.08} yOffset={16}>
              <h1 className="font-[var(--font-display)] text-3xl sm:text-5xl font-bold tracking-tight leading-[1.08] max-w-3xl">
                {SITE_CONFIG.tagline}
              </h1>
            </HeroReveal>
            <HeroReveal delay={0.14} yOffset={14}>
              <p className="mt-5 text-[15.5px] sm:text-[16px] text-slate-300 leading-relaxed max-w-2xl">
                {SITE_CONFIG.coreProposition}
              </p>
            </HeroReveal>
            <HeroReveal delay={0.2} yOffset={12}>
              <div className="mt-7 flex flex-wrap gap-2">
                {ABOUT_QUICK_LINKS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="inline-flex items-center px-3.5 py-2 text-xs font-medium text-slate-200 bg-white/[0.07] border border-white/15 hover:border-[#C8A45D] hover:text-white rounded-lg transition-colors whitespace-nowrap"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </HeroReveal>
          </div>

          <HeroReveal delay={0.18} yOffset={16} className="lg:col-span-4 flex lg:justify-end">
            <div className="w-40 h-40 sm:w-52 sm:h-52 rounded-2xl overflow-hidden bg-white border border-white/20 p-2 shadow-[0_24px_56px_rgba(0,0,0,0.28)]">
              <img
                src="/assets/aistudio/image_a5f88897.png"
                alt="Elevate Digital Hub official brand logo"
                className="w-full h-full object-contain rounded-xl"
                loading="eager"
                decoding="async"
              />
            </div>
          </HeroReveal>
        </div>
      </section>

      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-20 sm:space-y-24">
          {/* 1b. Positioning Statement */}
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-3">
              <p className="text-xs font-semibold text-[#2457A7]">
                Our Positioning
              </p>
              <h2 className="font-[var(--font-display)] text-2xl sm:text-3xl font-bold text-[#101827] tracking-tight leading-tight">
                A practical growth partner—not a generic posting agency.
              </h2>
            </div>
            <div className="lg:col-span-7 space-y-4 text-[15.5px] text-slate-600 leading-relaxed">
              <p>
                Businesses across India rarely struggle because they lack another generic social-media graphic. They struggle because buyers cannot find them online, cannot verify their capabilities, submit unscreened enquiries, or wait too long for a follow-up.
              </p>
              <p>
                Elevate Digital Hub (EDH) focuses on understanding each business sector’s real commercial problem first—explaining the outcome, recommending the right digital capabilities, and outlining one exact package price with transparent deliverables.
              </p>
              <p>
                Our execution model is <strong className="text-[#101827]">Gujarat-first</strong> (registered in Ahmedabad, Gujarat) while structured cleanly to support industrial, service, retail, healthcare, education, property and e-commerce clients across India.
              </p>
            </div>
          </Reveal>

          {/* 2. Our Vision and Mission */}
          <section id="vision-mission" className="scroll-mt-24 pt-12 border-t border-slate-200 space-y-8">
            <Reveal className="max-w-2xl space-y-2">
              <p className="text-xs font-semibold text-[#2457A7]">
                Direction & Purpose
              </p>
              <h2 className="font-[var(--font-display)] text-2xl sm:text-3xl font-bold text-[#101827] tracking-tight">
                Our Vision and Mission
              </h2>
            </Reveal>

            <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {VISION_MISSION.map((item) => {
                const Icon = item.icon;
                return (
                  <StaggerItem key={item.label} className="h-full">
                    <div className="h-full bg-[#F3F6FA] border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-3 hover:border-[#2457A7]/40 transition-colors">
                      <div className="flex items-center gap-3">
                        <span className="w-9 h-9 rounded-lg bg-white border border-slate-200 flex items-center justify-center shrink-0">
                          <Icon className="w-4 h-4 text-[#2457A7]" aria-hidden="true" />
                        </span>
                        <p className="text-xs font-semibold text-[#C8A45D]">
                          {item.label}
                        </p>
                      </div>
                      <h3 className="font-[var(--font-display)] text-xl font-bold text-[#101827]">
                        {item.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {item.body}
                      </p>
                    </div>
                  </StaggerItem>
                );
              })}
            </StaggerContainer>
          </section>

          {/* 3. Our Business Philosophy */}
          <section id="business-philosophy" className="scroll-mt-24 pt-12 border-t border-slate-200 space-y-10">
            <Reveal className="max-w-2xl space-y-2">
              <p className="text-xs font-semibold text-[#2457A7]">
                How We Think & Work
              </p>
              <h2 className="font-[var(--font-display)] text-2xl sm:text-3xl font-bold text-[#101827] tracking-tight">
                Our Business Philosophy
              </h2>
            </Reveal>

            <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {PHILOSOPHY_CARDS.map((item) => {
                const Icon = item.icon;
                return (
                  <StaggerItem key={item.label} className="h-full">
                    <div className="h-full bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-3 hover:border-[#2457A7]/40 transition-colors shadow-[0_4px_18px_rgba(16,24,39,0.03)]">
                      <div className="flex items-center gap-3">
                        <span className="w-9 h-9 rounded-lg bg-[#F3F6FA] border border-slate-200 flex items-center justify-center shrink-0">
                          <Icon className="w-4 h-4 text-[#2457A7]" aria-hidden="true" />
                        </span>
                        <p className="text-xs font-semibold text-[#C8A45D]">
                          {item.label}
                        </p>
                      </div>
                      <h3 className="font-[var(--font-display)] text-xl font-bold text-[#101827]">
                        {item.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {item.body}
                      </p>
                    </div>
                  </StaggerItem>
                );
              })}
            </StaggerContainer>

            {/* Five-stage approach */}
            <div className="space-y-5">
              <Reveal>
                <p className="text-xs font-semibold text-[#2457A7]">
                  Our Five-Stage Approach
                </p>
              </Reveal>
              <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                {FIVE_STEP_APPROACH.map((item) => (
                  <StaggerItem key={item.step} className="h-full">
                    <div className="h-full border border-slate-200 rounded-xl p-5 bg-[#F3F6FA]/60 hover:border-[#2457A7]/50 transition-colors space-y-2">
                      <span className="text-xs font-semibold tabular-nums text-[#C8A45D]">
                        Stage {item.step}
                      </span>
                      <h3 className="font-[var(--font-display)] text-[15px] font-bold text-[#101827] leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </div>

            {/* Operating Principles */}
            <Reveal>
              <div className="bg-[#101827] text-white rounded-2xl p-6 sm:p-10 space-y-7 edh-grid-dark relative overflow-hidden">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 edh-dark-wash"
                />
                <div className="relative z-10 max-w-2xl">
                  <p className="text-xs font-semibold text-[#C8A45D] mb-1.5">
                    Operating Principles
                  </p>
                  <h3 className="font-[var(--font-display)] text-2xl sm:text-[28px] font-bold text-white">
                    How we earn trust over the long term.
                  </h3>
                </div>
                <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-7">
                  {OPERATING_PRINCIPLES.map((p) => (
                    <div
                      key={p.title}
                      className="space-y-1.5 pt-4 border-t border-white/15"
                    >
                      <h4 className="font-[var(--font-display)] text-base font-bold text-white">
                        {p.title}
                      </h4>
                      <p className="text-sm text-slate-300 leading-relaxed">
                        {p.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </section>

          {/* 4. Government Registrations & Official Credentials */}
          <div className="pt-12 border-t border-slate-200">
            <GovernmentCredentialsSection onOpenViewer={setViewerItem} />
          </div>

          {/* 5, 6, 7 & 8. Meet the Minds Behind EDH + Founder + Co-Founder + Managing Director */}
          <div className="pt-12 border-t border-slate-200">
            <LeadershipTeamSection />
          </div>

          {/* 9. Professional Certifications (Patel Vedant, Patel Jaimin & Gondaliya Kathan — separated) */}
          <div className="pt-12 border-t border-slate-200">
            <ProfessionalCertificationsSection onOpenViewer={setViewerItem} />
          </div>

          {/* 10. Company Achievements & Milestones */}
          <div className="pt-12 border-t border-slate-200">
            <CompanyMilestonesSection />
          </div>

          {/* 11. Why Choose Elevate Digital Hub? */}
          <section id="why-choose-edh" className="scroll-mt-24 pt-12 border-t border-slate-200 space-y-8">
            <Reveal className="max-w-2xl space-y-2">
              <p className="text-xs font-semibold text-[#2457A7]">
                What Makes EDH Different
              </p>
              <h2 className="font-[var(--font-display)] text-2xl sm:text-3xl font-bold text-[#101827] tracking-tight">
                Why Choose Elevate Digital Hub?
              </h2>
            </Reveal>

            <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {WHY_CHOOSE_EDH.map((item) => (
                <StaggerItem
                  key={item.number}
                  className="p-6 rounded-2xl border border-slate-200 bg-[#F3F6FA]/70 space-y-2.5"
                >
                  <span className="text-xs font-semibold tabular-nums text-[#C8A45D]">
                    {item.number}
                  </span>
                  <h3 className="font-[var(--font-display)] text-lg font-bold text-[#101827]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </section>

          {/* 12. Final Consultation CTA */}
          <Reveal>
            <div className="relative rounded-2xl bg-[#101827] text-white p-6 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8 edh-grid-dark overflow-hidden shadow-[0_24px_60px_rgba(16,24,39,0.2)]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 edh-dark-wash"
              />
              <div className="relative z-10 max-w-2xl space-y-3">
                <p className="text-xs font-semibold text-[#C8A45D]">
                  {SITE_CONFIG.shortName} · Free Initial Consultation
                </p>
                <h2 className="font-[var(--font-display)] text-2xl sm:text-4xl font-bold tracking-tight leading-tight">
                  Ready to speak directly with the team behind Elevate Digital Hub?
                </h2>
                <p className="text-sm sm:text-[15px] text-slate-300 leading-relaxed">
                  Share your business sector, target location and current growth bottleneck. We will prepare practical recommendations tailored to your actual objectives.
                </p>
                <div className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-200">
                  <a
                    href={SITE_CONFIG.contact.phoneHref}
                    className="inline-flex items-center gap-2 hover:text-[#C8A45D] transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#C8A45D] shrink-0" aria-hidden="true" />
                    <span className="tabular-nums font-semibold">
                      {SITE_CONFIG.contact.phoneDisplay}
                    </span>
                  </a>
                  <a
                    href={SITE_CONFIG.contact.emailHref}
                    className="inline-flex items-center gap-2 hover:text-[#C8A45D] transition-colors break-all"
                  >
                    <Mail className="w-4 h-4 text-[#C8A45D] shrink-0" aria-hidden="true" />
                    <span>{SITE_CONFIG.contact.email}</span>
                  </a>
                </div>
              </div>

              <div className="relative z-10 flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 px-5 sm:px-7 py-3.5 text-sm font-semibold text-[#101827] bg-white hover:bg-slate-100 rounded-lg transition-colors text-center sm:whitespace-nowrap"
                >
                  <span>Get a Free Consultation</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3.5 text-sm font-semibold text-white border border-white/25 hover:border-[#1f9d55] hover:bg-[#1f9d55] rounded-lg transition-colors text-center sm:whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>WhatsApp Enquiry</span>
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      {/* High-resolution certificate / PDF viewer modal */}
      <CertificateViewerModal item={viewerItem} onClose={() => setViewerItem(null)} />
    </>
  );
}
