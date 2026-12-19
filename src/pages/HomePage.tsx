import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  Mail,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { GrowthHeroCanvas } from '../components/GrowthHeroCanvas';
import { GrowthJourneySection } from '../components/GrowthJourneySection';
import { InteractiveGrowthExplorer } from '../components/InteractiveGrowthExplorer';
import { SectorVisual } from '../components/SectorVisual';
import { ServiceVisual, type ServiceVisualKey } from '../components/ServiceVisual';
import {
  EDH_EASE,
  HeroReveal,
  Reveal,
  StaggerContainer,
  StaggerItem,
} from '../components/MotionPrimitives';
import { GrowthSolutionFinder } from '../components/GrowthSolutionFinder';
import { FaqAccordion } from '../components/FaqAccordion';
import { PRIORITY_SECTORS, SECTORS } from '../data/sectors';
import { UNIVERSAL_PROBLEMS } from '../data/services';
import { PACKAGE_TIERS, formatINR, getTierExactPriceStats } from '../data/packages';
import {
  CASE_STUDY_PLACEHOLDERS,
  GENERAL_FAQS,
  PROCESS_STEPS,
  WHY_CHOOSE_EDH,
} from '../data/company';
import { SITE_CONFIG, buildWhatsAppUrl } from '../data/config';

const HOME_SERVICES: Array<{
  number: string;
  name: string;
  summary: string;
  to: string;
  visual: ServiceVisualKey;
}> = [
  {
    number: '01',
    name: 'Digital Marketing',
    summary: 'Connected channel roadmaps aligning strategy, messaging, and budget to real business goals.',
    to: '/services#digital-strategy',
    visual: 'digital-strategy',
  },
  {
    number: '02',
    name: 'Social Media Management',
    summary: 'Consistent content direction and connected social platforms that reinforce buyer trust.',
    to: '/services#creative-content',
    visual: 'creative-content',
  },
  {
    number: '03',
    name: 'Meta Advertising',
    summary: 'Audience targeting, lead capture, and retargeting campaigns across Instagram and Facebook.',
    to: '/services#meta-ads',
    visual: 'meta-ads',
  },
  {
    number: '04',
    name: 'Google Advertising',
    summary: 'High-intent Search and Shopping visibility capturing active buyers ready to enquire.',
    to: '/services#google-ads',
    visual: 'google-ads',
  },
  {
    number: '05',
    name: 'Microsoft Advertising',
    summary: 'Bing and partner-network reach connecting with desktop, B2B, and export decision-makers.',
    to: '/services#microsoft-ads',
    visual: 'microsoft-ads',
  },
  {
    number: '06',
    name: 'Website Design & Development',
    summary: 'Modern, responsive desktop and mobile websites engineered for clarity and enquiry capture.',
    to: '/services#websites-landing-pages',
    visual: 'websites-landing-pages',
  },
  {
    number: '07',
    name: 'Search Engine Optimisation',
    summary: 'Technical, product, service-area, and local search visibility for compounding organic discovery.',
    to: '/services#seo-local-seo',
    visual: 'seo-local-seo',
  },
  {
    number: '08',
    name: 'Data Analytics',
    summary: 'Attribution, trend visualisations, and plain-language monthly decision reporting.',
    to: '/services#cro-analytics-reporting',
    visual: 'cro-analytics-reporting',
  },
  {
    number: '09',
    name: 'AI Solutions & Automation',
    summary: 'Intelligent CRM pipelines, WhatsApp routing flows, reminders, and workflow automation.',
    to: '/services#crm-whatsapp-automation',
    visual: 'crm-whatsapp-automation',
  },
];

export function HomePage() {
  const [selectedProblemId, setSelectedProblemId] = useState<string>(UNIVERSAL_PROBLEMS[0].id);
  const activeProblem =
    UNIVERSAL_PROBLEMS.find((p) => p.id === selectedProblemId) ?? UNIVERSAL_PROBLEMS[0];

  const whatsappUrl = buildWhatsAppUrl(
    'Hello Elevate Digital Hub, I would like to book a free digital growth consultation.'
  );

  const tierStats = getTierExactPriceStats(
    SECTORS.map((s) => ({
      small: s.packages.small.price,
      medium: s.packages.medium.price,
      large: s.packages.large.price,
    }))
  );
  const startingMap = {
    small: tierStats.smallStarting,
    medium: tierStats.mediumStarting,
    large: tierStats.largeStarting,
  };

  return (
    <>
      <SeoHead
        title="Elevate Digital Hub – Digital Growth Agency for Indian Businesses"
        description="Elevate Your Business with Our Digital Solutions. Customised digital strategies, websites, SEO, Meta/Google/Microsoft Ads, analytics and automation across 20 business sectors."
        canonicalPath="/"
      />

      {/* A. Hero Section — Business Growth Visual Experience */}
      <section className="relative bg-white border-b border-slate-100 overflow-hidden edh-grid-light">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 edh-hero-wash"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 pt-12 pb-16 sm:pt-16 sm:pb-24 lg:pt-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <HeroReveal delay={0.02} yOffset={10}>
                <p className="text-xs sm:text-[13px] font-semibold text-[#2457A7] tracking-wide mb-4">
                  {SITE_CONFIG.brandName} · Gujarat-first, serving India
                </p>
              </HeroReveal>

              <HeroReveal delay={0.08} yOffset={18}>
                <h1 className="font-[var(--font-display)] text-[clamp(1.95rem,7vw,3.75rem)] sm:text-[clamp(2.25rem,4.3vw,3.75rem)] font-bold text-[#101827] leading-[1.06] tracking-tight max-w-xl">
                  Turn Your Business Challenges Into Digital Growth Opportunities.
                </h1>
              </HeroReveal>

              <HeroReveal delay={0.14} yOffset={14}>
                <p className="mt-5 font-[var(--font-display)] text-[15px] sm:text-base font-semibold text-[#101827]">
                  {SITE_CONFIG.tagline}
                </p>
                <p className="mt-2.5 text-[15.5px] sm:text-[16.5px] leading-relaxed text-slate-600 max-w-xl">
                  We do not sell one generic package to every company. We understand your business first—then connect strategy, websites, SEO, paid advertising, analytics and automation into one measurable system.
                </p>
              </HeroReveal>

              <HeroReveal delay={0.22} yOffset={14}>
                <div className="mt-9 flex flex-col sm:flex-row sm:items-center gap-3.5">
                  <Link
                    to="/contact"
                    className="group inline-flex items-center justify-center gap-2 px-5 sm:px-7 py-3.5 text-sm font-semibold text-white bg-[#101827] hover:bg-[#2457A7] rounded-lg shadow-[0_8px_22px_rgba(16,24,39,0.14)] transition-all duration-200 hover:-translate-y-0.5 text-center sm:whitespace-nowrap"
                  >
                    <span>Get a Free Consultation</span>
                    <ArrowRight
                      className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                  <Link
                    to="/industries"
                    className="inline-flex items-center justify-center gap-2 px-5 sm:px-7 py-3.5 text-sm font-semibold text-[#101827] bg-white border border-slate-300 hover:border-[#101827] rounded-lg transition-all duration-200 hover:-translate-y-0.5 text-center sm:whitespace-nowrap"
                  >
                    Explore Our Solutions
                  </Link>
                </div>
              </HeroReveal>

              <HeroReveal delay={0.28} yOffset={10}>
                <div className="mt-8 pt-6 border-t border-slate-200/80 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs sm:text-[13px] text-slate-600">
                  <a
                    href={SITE_CONFIG.contact.phoneHref}
                    className="inline-flex items-center gap-2 font-semibold text-[#101827] hover:text-[#2457A7] transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#2457A7]" aria-hidden="true" />
                    <span className="tabular-nums">{SITE_CONFIG.contact.phoneDisplay}</span>
                  </a>
                  <a
                    href={SITE_CONFIG.contact.emailHref}
                    className="inline-flex items-center gap-2 font-medium text-slate-700 hover:text-[#2457A7] transition-colors break-all"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#2457A7]" aria-hidden="true" />
                    <span>{SITE_CONFIG.contact.email}</span>
                  </a>
                </div>
              </HeroReveal>
            </div>

            <div className="lg:col-span-6">
              <GrowthHeroCanvas />
            </div>
          </div>
        </div>
      </section>

      {/* Positioning Strip */}
      <section className="bg-[#F3F6FA] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <p className="font-[var(--font-display)] text-[15px] sm:text-base font-semibold text-[#101827] max-w-2xl">
            “Built around your business goals. Measured through real enquiries, bookings, pipeline and customer growth.”
          </p>
          <p className="text-xs font-medium text-slate-600 shrink-0">
            Plain-language strategy · No fabricated guarantees
          </p>
        </div>
      </section>

      {/* Realistic 5-Stage Business Growth Animation */}
      <GrowthJourneySection />

      {/* Priority Businesses (Top 6 with Real Editorial Photography + Additional 14 Index) */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold text-[#2457A7] mb-2">
                  Businesses We Serve
                </p>
                <h2 className="font-[var(--font-display)] text-3xl sm:text-[38px] font-bold text-[#101827] tracking-tight leading-[1.12]">
                  Digital growth systems tailored to how your business buys.
                </h2>
              </div>
              <Link
                to="/industries"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-[#2457A7] hover:text-[#1B4383] transition-colors whitespace-nowrap shrink-0 edh-link-underline"
              >
                Explore all 20 sectors
                <ArrowRight
                  className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </Reveal>

          {/* Top 6 Priority Sectors — Real Architectural Photography Cards */}
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
            {PRIORITY_SECTORS.map((sector) => (
              <StaggerItem key={sector.slug} className="h-full">
                <Link
                  to={`/industries/${sector.slug}`}
                  className="group relative h-full flex flex-col rounded-2xl border border-slate-200 bg-white overflow-hidden hover:border-[#2457A7]/60 shadow-[0_2px_6px_rgba(16,24,39,0.04)] hover:shadow-[0_18px_40px_rgba(16,24,39,0.1)] transition-all duration-300 hover:-translate-y-1"
                >
                  <SectorVisual
                    slug={sector.slug}
                    name={sector.name}
                    sectorNumber={sector.number}
                    showLabel
                    className="h-44"
                  />
                  <div className="flex-1 p-6 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-2.5">
                        <span className="font-semibold text-[#C8A45D]">
                          Priority 0{sector.priorityRank}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="truncate">{sector.shortName}</span>
                      </div>
                      <h3 className="font-[var(--font-display)] text-lg font-bold text-[#101827] group-hover:text-[#2457A7] transition-colors mb-1.5">
                        {sector.name}
                      </h3>
                      <p className="text-xs font-semibold text-[#2457A7] mb-2.5">
                        {sector.outcomeHeadline}
                      </p>
                      <p className="text-sm text-slate-600 leading-relaxed line-clamp-2">
                        {sector.problems.slice(0, 2).join('. ')}.
                      </p>
                    </div>
                    <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-sm font-semibold text-[#101827] group-hover:text-[#2457A7]">
                      <span>View sector plan & packages</span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>

          {/* Remaining 14 sectors quick index */}
          <Reveal>
            <div className="pt-8 border-t border-slate-200">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
                <p className="text-sm font-semibold text-[#101827]">
                  Additional sectors covered ({SECTORS.length - PRIORITY_SECTORS.length})
                </p>
                <Link
                  to="/industries"
                  className="text-xs font-semibold text-[#2457A7] hover:text-[#1B4383] underline underline-offset-4"
                >
                  Open searchable 20-sector directory
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-1">
                {SECTORS.filter((s) => !s.isPriority).map((s) => (
                  <Link
                    key={s.slug}
                    to={`/industries/${s.slug}`}
                    className="py-2.5 flex items-baseline justify-between gap-3 border-b border-slate-100 text-sm text-slate-700 hover:text-[#2457A7] group transition-colors"
                  >
                    <span className="truncate">
                      <span className="text-xs tabular-nums text-slate-400 mr-2.5">
                        {s.number}
                      </span>
                      <span className="font-medium">{s.name}</span>
                    </span>
                    <ArrowRight
                      className="w-3.5 h-3.5 text-slate-300 group-hover:text-[#2457A7] group-hover:translate-x-0.5 shrink-0 transition-all"
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Special Interactive Multi-Industry Section */}
      <InteractiveGrowthExplorer />

      {/* 9 Core Services with Unique Motion Visuals */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold text-[#2457A7] mb-2">
                  Our Core Services
                </p>
                <h2 className="font-[var(--font-display)] text-3xl sm:text-[38px] font-bold text-[#101827] tracking-tight leading-[1.12]">
                  Nine coordinated capabilities built as one growth system.
                </h2>
              </div>
              <Link
                to="/services"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-[#2457A7] hover:text-[#1B4383] transition-colors whitespace-nowrap shrink-0 edh-link-underline"
              >
                Explore full services breakdown
                <ArrowRight
                  className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </Reveal>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {HOME_SERVICES.map((service) => (
              <StaggerItem key={service.name} className="h-full">
                <Link
                  to={service.to}
                  className="group h-full flex flex-col justify-between p-5 rounded-2xl border border-slate-200 bg-white hover:bg-[#F3F6FA]/70 hover:border-[#2457A7]/50 transition-all duration-300 hover:-translate-y-1 shadow-[0_1px_2px_rgba(16,24,39,0.03)] hover:shadow-[0_16px_34px_rgba(16,24,39,0.08)]"
                >
                  <div>
                    <ServiceVisual variant={service.visual} className="h-28 mb-5" />
                    <div className="flex items-baseline justify-between gap-2 mb-2">
                      <h3 className="font-[var(--font-display)] text-lg font-bold text-[#101827] group-hover:text-[#2457A7] transition-colors">
                        {service.name}
                      </h3>
                      <span className="text-xs font-semibold tabular-nums text-[#C8A45D] shrink-0">
                        {service.number}
                      </span>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {service.summary}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2457A7] group-hover:text-[#101827] transition-colors mt-5 pt-4 border-t border-slate-100">
                    View deliverables
                    <ArrowRight
                      className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Common Business Challenges Interactive Switcher */}
      <section className="py-16 sm:py-24 bg-[#F3F6FA] border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl mb-10">
              <p className="text-xs font-semibold text-[#2457A7] mb-2">
                Common Business Challenges
              </p>
              <h2 className="font-[var(--font-display)] text-3xl sm:text-[38px] font-bold text-[#101827] tracking-tight leading-[1.12]">
                What is holding your business growth back?
              </h2>
              <p className="mt-3 text-[15px] text-slate-600 leading-relaxed">
                Select the bottleneck you recognise most closely to see the practical digital system built to address it.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 divide-y divide-slate-200 border border-slate-200 bg-white rounded-2xl overflow-hidden shadow-[0_1px_3px_rgba(16,24,39,0.04)]">
              {UNIVERSAL_PROBLEMS.map((item, idx) => {
                const active = item.id === activeProblem.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedProblemId(item.id)}
                    className={`w-full px-5 py-4 text-left flex items-center justify-between gap-4 transition-colors duration-200 cursor-pointer ${
                      active
                        ? 'bg-[#101827] text-white'
                        : 'bg-white text-[#101827] hover:bg-slate-50'
                    }`}
                  >
                    <span className="flex items-baseline gap-3 min-w-0">
                      <span
                        className={`text-xs font-semibold tabular-nums shrink-0 ${
                          active ? 'text-[#C8A45D]' : 'text-slate-400'
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <span className="text-sm font-semibold">{item.problem}</span>
                    </span>
                    <ArrowRight
                      className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                        active ? 'text-[#C8A45D] translate-x-0.5' : 'text-slate-300'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-5 sm:p-10 shadow-[0_8px_28px_rgba(16,24,39,0.05)] min-h-[290px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProblem.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.24, ease: EDH_EASE }}
                  className="space-y-6"
                >
                  <div>
                    <p className="text-xs font-semibold text-[#C8A45D] mb-2">
                      Problem → Practical Solution
                    </p>
                    <h3 className="font-[var(--font-display)] text-2xl sm:text-[26px] font-bold text-[#101827]">
                      {activeProblem.recommendedPath}
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-5 border-t border-slate-200">
                    <div>
                      <p className="text-xs font-semibold text-slate-500 mb-1.5">
                        What Elevate provides
                      </p>
                      <p className="text-sm leading-relaxed text-slate-700">
                        {activeProblem.solution}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-500 mb-1.5">
                        Outcome to aim for
                      </p>
                      <p className="text-sm font-semibold leading-relaxed text-[#101827]">
                        {activeProblem.outcome}
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 flex flex-col sm:flex-row sm:items-center gap-4">
                    <Link
                      to={`/contact?challenge=${encodeURIComponent(activeProblem.shortLabel)}`}
                      className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 text-sm font-semibold text-white bg-[#2457A7] hover:bg-[#1B4383] rounded-lg transition-colors text-center sm:whitespace-nowrap"
                    >
                      <span>Discuss This Challenge</span>
                      <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </Link>
                    <Link
                      to="/services"
                      className="text-sm font-semibold text-[#101827] hover:text-[#2457A7] underline underline-offset-4 transition-colors"
                    >
                      See all 9 services
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* Guided Growth Solution Finder */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <Reveal>
            <GrowthSolutionFinder />
          </Reveal>
        </div>
      </section>

      {/* Why Choose EDH & Process */}
      <section className="relative py-16 sm:py-24 bg-[#101827] text-white edh-grid-dark overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 edh-dark-wash"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-white/10">
            <Reveal className="lg:col-span-4">
              <p className="text-xs font-semibold text-[#C8A45D] mb-2">
                Why Elevate Digital Hub
              </p>
              <h2 className="font-[var(--font-display)] text-3xl sm:text-[34px] font-bold tracking-tight leading-tight">
                Practical execution built on clarity and accountability.
              </h2>
              <p className="mt-4 text-sm text-slate-300 leading-relaxed">
                {SITE_CONFIG.approachLine}
              </p>
            </Reveal>
            <StaggerContainer className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-8">
              {WHY_CHOOSE_EDH.map((item) => (
                <StaggerItem
                  key={item.number}
                  className="p-6 rounded-xl bg-white/[0.04] border border-white/10 space-y-2.5"
                >
                  <span className="text-xs font-semibold tabular-nums text-[#C8A45D]">
                    {item.number}
                  </span>
                  <h3 className="font-[var(--font-display)] text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {item.description}
                  </p>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>

          <div className="pt-16">
            <Reveal>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                <div>
                  <p className="text-xs font-semibold text-[#C8A45D] mb-2">
                    How We Work
                  </p>
                  <h2 className="font-[var(--font-display)] text-2xl sm:text-3xl font-bold tracking-tight">
                    From business discovery to measurable monthly reporting.
                  </h2>
                </div>
                <Link
                  to="/process"
                  className="text-sm font-semibold text-[#C8A45D] hover:underline whitespace-nowrap shrink-0"
                >
                  Explore full process
                </Link>
              </div>
            </Reveal>

            <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-8">
              {PROCESS_STEPS.map((step) => (
                <StaggerItem
                  key={step.number}
                  className="pt-5 border-t border-white/15 space-y-2"
                >
                  <p className="text-xs font-semibold tabular-nums text-[#C8A45D]">
                    Step {step.number}
                  </p>
                  <h3 className="font-[var(--font-display)] text-lg font-semibold text-white">
                    {step.title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {step.description}
                  </p>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </section>

      {/* Featured Packages Preview (Exact INR Pricing Preserved) */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold text-[#2457A7] mb-2">
                  Packages & Pricing
                </p>
                <h2 className="font-[var(--font-display)] text-3xl sm:text-[38px] font-bold text-[#101827] tracking-tight leading-[1.12]">
                  Three clear service levels across every business type.
                </h2>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                  Every business sector has one exact monthly fee per tier in INR—no confusing price ranges. Select your business type on the packages page to see your exact rate and deliverables.
                </p>
              </div>
              <Link
                to="/packages"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-[#2457A7] hover:text-[#1B4383] transition-colors whitespace-nowrap shrink-0 edh-link-underline"
              >
                See exact price for your business
                <ArrowRight
                  className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </Reveal>

          <StaggerContainer className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {PACKAGE_TIERS.map((tier) => {
              const isRecommended = Boolean(tier.isRecommended);
              return (
                <StaggerItem key={tier.id} className="h-full">
                  <div
                    className={`h-full rounded-2xl border p-5 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 ${
                      isRecommended
                        ? 'bg-[#101827] border-[#101827] text-white shadow-[0_22px_50px_rgba(16,24,39,0.22)]'
                        : 'bg-white border-slate-200 text-[#101827] hover:border-[#2457A7]/40 hover:shadow-[0_14px_34px_rgba(16,24,39,0.08)]'
                    }`}
                  >
                    <div>
                      <div className="flex items-baseline justify-between gap-2 mb-1">
                        <h3 className="font-[var(--font-display)] text-xl font-bold">
                          {tier.name}
                        </h3>
                        {isRecommended && (
                          <span className="text-xs font-semibold text-[#C8A45D]">
                            Recommended
                          </span>
                        )}
                      </div>
                      <p
                        className={`text-xs mb-4 ${
                          isRecommended ? 'text-slate-300' : 'text-slate-500'
                        }`}
                      >
                        {isRecommended && tier.recommendedReason
                          ? tier.recommendedReason
                          : tier.strategyLevel}
                      </p>
                      <div className="flex items-baseline gap-1.5 flex-wrap">
                        <span
                          className={`text-xs font-medium ${
                            isRecommended ? 'text-slate-300' : 'text-slate-500'
                          }`}
                        >
                          From
                        </span>
                        <p className="font-[var(--font-display)] text-3xl font-bold tabular-nums tracking-tight">
                          {formatINR(startingMap[tier.id])}
                        </p>
                        <span
                          className={`text-xs font-medium ${
                            isRecommended ? 'text-slate-300' : 'text-slate-500'
                          }`}
                        >
                          / month
                        </span>
                      </div>
                      <p
                        className={`text-xs mt-1 ${
                          isRecommended ? 'text-slate-300' : 'text-slate-500'
                        }`}
                      >
                        {tier.billingType} · {tier.gstLabel}
                      </p>
                      <p
                        className={`text-xs mt-0.5 mb-5 font-medium ${
                          isRecommended ? 'text-[#C8A45D]' : 'text-[#2457A7]'
                        }`}
                      >
                        {tier.adSpendLabel}
                      </p>
                      <p
                        className={`text-sm leading-relaxed mb-5 ${
                          isRecommended ? 'text-slate-200' : 'text-slate-600'
                        }`}
                      >
                        {tier.scopePrinciple}
                      </p>
                      <ul className="space-y-2.5 text-sm mb-7">
                        <li className="flex items-start gap-2.5">
                          <Check
                            className={`w-4 h-4 shrink-0 mt-0.5 ${
                              isRecommended ? 'text-[#C8A45D]' : 'text-[#2457A7]'
                            }`}
                            aria-hidden="true"
                          />
                          <span className={isRecommended ? 'text-slate-100' : 'text-slate-700'}>
                            {tier.channels}
                          </span>
                        </li>
                        <li className="flex items-start gap-2.5">
                          <Check
                            className={`w-4 h-4 shrink-0 mt-0.5 ${
                              isRecommended ? 'text-[#C8A45D]' : 'text-[#2457A7]'
                            }`}
                            aria-hidden="true"
                          />
                          <span className={isRecommended ? 'text-slate-100' : 'text-slate-700'}>
                            {tier.leadWorkflow}
                          </span>
                        </li>
                        <li className="flex items-start gap-2.5">
                          <Check
                            className={`w-4 h-4 shrink-0 mt-0.5 ${
                              isRecommended ? 'text-[#C8A45D]' : 'text-[#2457A7]'
                            }`}
                            aria-hidden="true"
                          />
                          <span className={isRecommended ? 'text-slate-100' : 'text-slate-700'}>
                            {tier.reportingCadence}
                          </span>
                        </li>
                      </ul>
                    </div>
                    <Link
                      to="/packages"
                      className={`inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap ${
                        isRecommended
                          ? 'bg-white text-[#101827] hover:bg-slate-100'
                          : 'bg-[#F3F6FA] text-[#101827] hover:bg-slate-200'
                      }`}
                    >
                      See Exact Sector Price
                    </Link>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* Honest Portfolio & Testimonials Framework */}
      <section className="py-16 sm:py-24 bg-[#F3F6FA] border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 space-y-14">
          <div>
            <Reveal>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                <div className="max-w-2xl">
                  <p className="text-xs font-semibold text-[#2457A7] mb-2">
                    Portfolio & Case Studies
                  </p>
                  <h2 className="font-[var(--font-display)] text-3xl font-bold text-[#101827] tracking-tight">
                    Verified client outcomes only.
                  </h2>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    In line with our transparency standard, we never publish fabricated metrics or invented client logos. The templates below are ready for approved projects.
                  </p>
                </div>
                <Link
                  to="/case-studies"
                  className="text-sm font-semibold text-[#2457A7] hover:underline whitespace-nowrap shrink-0"
                >
                  View case-study framework
                </Link>
              </div>
            </Reveal>

            <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {CASE_STUDY_PLACEHOLDERS.map((cs) => (
                <StaggerItem key={cs.id} className="h-full">
                  <div className="h-full bg-white border border-dashed border-slate-300 rounded-2xl p-7 flex flex-col justify-between space-y-4">
                    <div>
                      <p className="text-xs font-semibold text-[#C8A45D] mb-2">
                        {cs.sectorName}
                      </p>
                      <h3 className="font-[var(--font-display)] text-base font-bold text-[#101827] mb-2">
                        {cs.title}
                      </h3>
                      <p className="text-xs text-slate-600 leading-relaxed mb-3">
                        {cs.problemFramework}
                      </p>
                      <p className="text-xs text-slate-500">
                        Scope: {cs.serviceFocus}
                      </p>
                    </div>
                    <p className="pt-3 border-t border-slate-100 text-xs font-medium text-slate-500">
                      {cs.resultPlaceholder}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>

          <Reveal>
            <div className="bg-white border border-slate-200 rounded-2xl p-7 sm:p-9 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="max-w-2xl space-y-2">
                <p className="text-xs font-semibold text-[#2457A7]">
                  Client Feedback & Testimonials
                </p>
                <h3 className="font-[var(--font-display)] text-xl font-bold text-[#101827]">
                  Reserved for verified, written-permission reviews.
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  This editable section is ready to display attributable feedback (name, role, company, and concrete experience) as soon as approved client testimonials are supplied.
                </p>
              </div>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-[#101827] border border-slate-300 hover:border-[#101827] rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                Start a Discovery Call
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ Preview + High-Converting Final CTA */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <Reveal className="lg:col-span-4 space-y-4">
              <p className="text-xs font-semibold text-[#2457A7]">
                Frequently Asked Questions
              </p>
              <h2 className="font-[var(--font-display)] text-3xl font-bold text-[#101827] tracking-tight leading-tight">
                Clear answers before we begin.
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Straightforward details on fixed package pricing, GST, ad spend ownership, compliance, and how we measure progress.
              </p>
              <Link
                to="/faq"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2457A7] hover:underline pt-1"
              >
                View all FAQs
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </Reveal>
            <Reveal delay={0.08} className="lg:col-span-8">
              <FaqAccordion items={GENERAL_FAQS.slice(0, 5)} defaultOpenIndex={0} />
            </Reveal>
          </div>

          <Reveal className="mt-20">
            <div className="relative rounded-2xl bg-[#101827] text-white p-6 sm:p-12 lg:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8 edh-grid-dark overflow-hidden shadow-[0_24px_60px_rgba(16,24,39,0.2)]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 edh-dark-wash"
              />
              <div className="relative z-10 max-w-2xl space-y-3">
                <p className="text-xs font-semibold text-[#C8A45D]">
                  {SITE_CONFIG.shortName} · Free Initial Consultation
                </p>
                <h2 className="font-[var(--font-display)] text-2xl sm:text-4xl font-bold tracking-tight leading-tight">
                  Ready to build a clearer digital growth system for your business?
                </h2>
                <p className="text-sm sm:text-[15px] text-slate-300 leading-relaxed">
                  Share your business sector, target service area, and current challenge. We will review where practical digital improvements fit best—no obligation and no generic pitch.
                </p>
                <div className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-200">
                  <a
                    href={SITE_CONFIG.contact.phoneHref}
                    className="inline-flex items-center gap-2 hover:text-[#C8A45D] transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#C8A45D]" aria-hidden="true" />
                    <span className="tabular-nums font-semibold">{SITE_CONFIG.contact.phoneDisplay}</span>
                  </a>
                  <a
                    href={SITE_CONFIG.contact.emailHref}
                    className="inline-flex items-center gap-2 hover:text-[#C8A45D] transition-colors break-all"
                  >
                    <Mail className="w-4 h-4 text-[#C8A45D]" aria-hidden="true" />
                    <span>{SITE_CONFIG.contact.email}</span>
                  </a>
                </div>
              </div>
              <div className="relative z-10 flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold text-[#101827] bg-white hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap"
                >
                  Get a Free Consultation
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white border border-white/25 hover:border-[#1f9d55] hover:bg-[#1f9d55] rounded-lg transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  WhatsApp Enquiry
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
