import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, Info, MessageCircle } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { SectorVisual } from '../components/SectorVisual';
import { PackageExplorer } from '../components/PackageExplorer';
import { FaqAccordion } from '../components/FaqAccordion';
import {
  HeroReveal,
  Reveal,
  StaggerContainer,
  StaggerItem,
} from '../components/MotionPrimitives';
import { SECTORS, getSectorBySlug } from '../data/sectors';
import { buildWhatsAppUrl } from '../data/config';

export function IndustryDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const sector = slug ? getSectorBySlug(slug) : undefined;

  if (!sector) {
    return (
      <section className="py-24 max-w-4xl mx-auto px-5 text-center space-y-5">
        <SeoHead
          title="Business Sector Not Found | Elevate Digital Hub"
          description="Browse all 20 business sectors served by Elevate Digital Hub."
        />
        <h1 className="font-[var(--font-display)] text-3xl font-bold text-[#101827]">
          Business page not found
        </h1>
        <p className="text-slate-600">
          Explore our complete directory of 20 covered business sectors.
        </p>
        <Link
          to="/industries"
          className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#101827] rounded-lg"
        >
          Browse All 20 Businesses
        </Link>
      </section>
    );
  }

  const relatedSectors = SECTORS.filter(
    (s) => s.group === sector.group && s.slug !== sector.slug
  ).slice(0, 3);

  const whatsappUrl = buildWhatsAppUrl(
    `Hello Elevate Digital Hub, I run a business in ${sector.name} and would like to discuss digital growth options.`
  );

  return (
    <>
      <SeoHead
        title={sector.seoTitle}
        description={sector.seoDescription}
        canonicalPath={`/industries/${sector.slug}`}
      />

      {/* Sector Hero with Unique Industry Visual */}
      <section className="relative bg-[#101827] text-white py-14 sm:py-20 edh-grid-dark border-b border-white/10 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 edh-dark-wash"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <HeroReveal delay={0.01} yOffset={8}>
            <nav aria-label="Breadcrumb" className="mb-6">
              <Link
                to="/industries"
                className="inline-flex items-center gap-2 text-xs font-medium text-slate-300 hover:text-white transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                All 20 Businesses
              </Link>
            </nav>
          </HeroReveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <HeroReveal delay={0.05} yOffset={10}>
                <p className="text-xs font-semibold text-[#C8A45D]">
                  Sector {sector.number} · {sector.group}
                  {sector.isPriority && sector.priorityNote ? ` · ${sector.priorityNote}` : ''}
                </p>
              </HeroReveal>
              <HeroReveal delay={0.1} yOffset={16}>
                <h1 className="font-[var(--font-display)] text-3xl sm:text-5xl font-bold tracking-tight leading-[1.08]">
                  {sector.name}
                </h1>
              </HeroReveal>
              <HeroReveal delay={0.16} yOffset={14}>
                <p className="text-lg font-medium text-[#C8A45D]">
                  {sector.outcomeHeadline}
                </p>
                <p className="mt-2 text-[15px] sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                  {sector.overview}
                </p>
              </HeroReveal>
              <HeroReveal delay={0.22} yOffset={12}>
                <div className="pt-3 flex flex-col sm:flex-row gap-3">
                  <Link
                    to={`/contact?sector=${sector.slug}`}
                    className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3.5 text-sm font-semibold text-[#101827] bg-white hover:bg-slate-100 rounded-lg transition-colors text-center sm:whitespace-nowrap"
                  >
                    <span>{sector.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </Link>
                  <a
                    href="#sector-packages"
                    className="inline-flex items-center justify-center px-5 sm:px-6 py-3.5 text-sm font-semibold text-white border border-white/25 hover:border-white rounded-lg transition-colors text-center sm:whitespace-nowrap"
                  >
                    View Packages
                  </a>
                </div>
              </HeroReveal>
            </div>

            <HeroReveal delay={0.18} yOffset={16} className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-white/15 shadow-[0_24px_60px_rgba(0,0,0,0.3)] group">
                <SectorVisual
                  slug={sector.slug}
                  name={sector.name}
                  sectorNumber={sector.number}
                  showLabel
                  className="h-56 sm:h-64"
                />
              </div>
            </HeroReveal>
          </div>

          <div className="mt-10 pt-6 border-t border-white/10 text-xs sm:text-sm text-slate-300">
            <span className="font-semibold text-white">Typical businesses covered:</span>{' '}
            {sector.businesses}
          </div>
        </div>
      </section>

      {sector.complianceNote && (
        <div className="bg-[#F5EFE1] border-b border-[#C8A45D]/30">
          <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-4 flex items-start gap-3 text-xs sm:text-sm text-[#101827]">
            <Info className="w-4 h-4 text-[#8a6a2a] shrink-0 mt-0.5" aria-hidden="true" />
            <p>
              <strong>Compliance & accuracy note:</strong> {sector.complianceNote}
            </p>
          </div>
        </div>
      )}

      <section className="py-16 sm:py-20 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <Reveal className="lg:col-span-6 space-y-5">
              <p className="text-xs font-semibold text-[#2457A7]">
                Common Business Challenges
              </p>
              <h2 className="font-[var(--font-display)] text-2xl sm:text-3xl font-bold text-[#101827] tracking-tight">
                Problems we see repeatedly in {sector.shortName.toLowerCase()}.
              </h2>
              <ul className="divide-y divide-slate-200 border-y border-slate-200">
                {sector.problems.map((problem, idx) => (
                  <li
                    key={problem}
                    className="py-4 flex items-baseline gap-4 text-[15px] text-slate-700"
                  >
                    <span className="text-xs font-semibold tabular-nums text-[#C8A45D] shrink-0">
                      0{idx + 1}
                    </span>
                    <span>{problem}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-6 space-y-8">
              <div className="bg-[#F3F6FA] border border-slate-200 rounded-2xl p-5 sm:p-8 space-y-3">
                <p className="text-xs font-semibold text-[#2457A7]">
                  Why Digital Transformation Matters
                </p>
                <h2 className="font-[var(--font-display)] text-xl sm:text-2xl font-bold text-[#101827]">
                  Winning trust before the first phone call.
                </h2>
                <p className="text-[15px] text-slate-700 leading-relaxed">
                  {sector.whyDigitalMatters}
                </p>
              </div>

              <div>
                <p className="text-xs font-semibold text-[#2457A7] mb-3">
                  Services Relevant to This Business
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {sector.services.map((service) => (
                    <div
                      key={service}
                      className="flex items-start gap-2.5 text-sm text-slate-800 py-1.5"
                    >
                      <Check
                        className="w-4 h-4 text-[#2457A7] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{service}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-[#F3F6FA] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 space-y-14">
          <div>
            <Reveal>
              <p className="text-xs font-semibold text-[#2457A7] mb-2">
                Customised Digital Growth Strategy
              </p>
              <h2 className="font-[var(--font-display)] text-2xl sm:text-3xl font-bold text-[#101827] tracking-tight mb-8">
                A four-step growth pathway for {sector.name}.
              </h2>
            </Reveal>
            <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {sector.strategySteps.map((step, idx) => (
                <StaggerItem key={step} className="h-full">
                  <div className="h-full bg-white border border-slate-200 rounded-2xl p-6 space-y-3 hover:border-[#2457A7]/40 transition-colors">
                    <span className="text-xs font-semibold tabular-nums text-[#C8A45D]">
                      Phase 0{idx + 1}
                    </span>
                    <p className="text-sm font-medium text-[#101827] leading-relaxed">
                      {step}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>

          <Reveal className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white border border-slate-200 rounded-2xl p-7 space-y-4">
              <p className="text-xs font-semibold text-[#2457A7]">
                Primary KPIs We Track
              </p>
              <ul className="space-y-2.5">
                {sector.kpis.map((kpi) => (
                  <li key={kpi} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <Check className="w-4 h-4 text-[#2457A7] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{kpi}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-7 space-y-4">
              <p className="text-xs font-semibold text-[#2457A7]">
                Expected Business Outcomes (Non-Guaranteed)
              </p>
              <ul className="space-y-2.5">
                {sector.expectedOutcomes.map((outcome) => (
                  <li
                    key={outcome}
                    className="flex items-start gap-2.5 text-sm text-slate-700"
                  >
                    <Check className="w-4 h-4 text-[#C8A45D] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
              <p className="text-xs text-slate-500 pt-2 border-t border-slate-100">
                Real results depend on market demand, pricing, competition, sales follow-up and execution timing.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="sector-packages" className="py-16 sm:py-24 bg-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 space-y-8">
          <Reveal className="max-w-2xl">
            <p className="text-xs font-semibold text-[#2457A7] mb-2">
              Packages for {sector.name}
            </p>
            <h2 className="font-[var(--font-display)] text-2xl sm:text-3xl font-bold text-[#101827] tracking-tight">
              Choose the right service tier for your stage of growth.
            </h2>
          </Reveal>

          <Reveal delay={0.05}>
            <PackageExplorer fixedSector={sector} />
          </Reveal>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-[#F3F6FA] border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <Reveal className="lg:col-span-4 space-y-2">
              <p className="text-xs font-semibold text-[#2457A7]">Sector FAQs</p>
              <h2 className="font-[var(--font-display)] text-2xl sm:text-3xl font-bold text-[#101827]">
                Common questions from {sector.shortName.toLowerCase()} businesses.
              </h2>
            </Reveal>
            <Reveal delay={0.06} className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl px-6">
              <FaqAccordion items={sector.faqs} defaultOpenIndex={0} />
            </Reveal>
          </div>

          <Reveal>
            <div className="relative bg-[#101827] text-white rounded-2xl p-6 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6 edh-grid-dark overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 edh-dark-wash"
              />
              <div className="relative z-10 max-w-xl space-y-2">
                <p className="text-xs font-semibold text-[#C8A45D]">
                  {sector.name}
                </p>
                <h2 className="font-[var(--font-display)] text-2xl sm:text-3xl font-bold tracking-tight">
                  {sector.ctaLabel}
                </h2>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Get a focused review of your current visibility, enquiry flow and recommended starting package—with zero obligation.
                </p>
              </div>
              <div className="relative z-10 flex flex-col sm:flex-row gap-3 shrink-0">
                <Link
                  to={`/contact?sector=${sector.slug}`}
                  className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3.5 text-sm font-semibold text-[#101827] bg-white hover:bg-slate-100 rounded-lg transition-colors text-center sm:whitespace-nowrap"
                >
                  <span>Book Sector Consultation</span>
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

          {relatedSectors.length > 0 && (
            <div className="pt-4">
              <p className="text-sm font-semibold text-[#101827] mb-4">
                Related sectors in {sector.group}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {relatedSectors.map((rel) => (
                  <Link
                    key={rel.slug}
                    to={`/industries/${rel.slug}`}
                    className="group p-5 bg-white border border-slate-200 rounded-xl hover:border-[#2457A7] transition-all flex items-center justify-between gap-4 hover:-translate-y-0.5"
                  >
                    <span className="text-sm font-semibold text-[#101827] group-hover:text-[#2457A7] transition-colors">
                      {rel.name}
                    </span>
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#2457A7] group-hover:translate-x-0.5 shrink-0 transition-all" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
