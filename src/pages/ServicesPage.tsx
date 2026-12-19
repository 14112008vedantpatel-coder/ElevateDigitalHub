import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  Bot,
  Check,
  Code2,
  Globe,
  Megaphone,
  Search,
  Share2,
  Target,
  TrendingUp,
} from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { ServiceVisual, type ServiceVisualKey } from '../components/ServiceVisual';
import {
  PageIntroBanner,
  Reveal,
  StaggerContainer,
  StaggerItem,
} from '../components/MotionPrimitives';
import { SERVICES } from '../data/services';
import { SECTORS } from '../data/sectors';

const QUICK_NAV = [
  { label: 'Digital Marketing', hash: 'digital-strategy', icon: TrendingUp },
  { label: 'Social Media', hash: 'creative-content', icon: Share2 },
  { label: 'Meta Ads', hash: 'meta-ads', icon: Megaphone },
  { label: 'Google Ads', hash: 'google-ads', icon: Target },
  { label: 'Microsoft Ads', hash: 'microsoft-ads', icon: Globe },
  { label: 'Websites', hash: 'websites-landing-pages', icon: Code2 },
  { label: 'SEO', hash: 'seo-local-seo', icon: Search },
  { label: 'Data Analytics', hash: 'cro-analytics-reporting', icon: BarChart3 },
  { label: 'AI & Automation', hash: 'crm-whatsapp-automation', icon: Bot },
] as const;

const PAID_AD_CHANNELS: Array<{
  id: ServiceVisualKey;
  title: string;
  summary: string;
  points: string[];
}> = [
  {
    id: 'meta-ads',
    title: 'Meta Advertising (Instagram & Facebook)',
    summary:
      'Targeted lead-generation, awareness, offer, and retargeting campaigns designed for local discovery, B2C demand, education admissions, real estate, and D2C growth.',
    points: [
      'Audience segmentation, lookalikes and retargeting flows',
      'Lead-form qualification questions to filter low-intent enquiries',
      'Creative and messaging variation testing against cost per lead',
    ],
  },
  {
    id: 'google-ads',
    title: 'Google Advertising (Search & Shopping)',
    summary:
      'High-intent Search, Performance Max, and Shopping campaigns capturing buyers, patients, and B2B procurement teams actively searching for your service.',
    points: [
      'Campaign structure separated by service line, product, or city',
      'Negative keyword discipline to curb wasted ad spend',
      'Conversion tracking connected to real calls, forms, and orders',
    ],
  },
  {
    id: 'microsoft-ads',
    title: 'Microsoft Advertising (Bing & Partner Network)',
    summary:
      'Targeted Bing and Microsoft partner Search campaigns reaching desktop, corporate, B2B, and international export decision-makers often overlooked on Google alone.',
    points: [
      'B2B and export buyer intent coverage on Windows & Edge search',
      'Lower-competition complementary keyword expansion',
      'Unified attribution alongside Google and Meta reporting',
    ],
  },
];

const SERVICE_VISUAL_MAP: Record<string, ServiceVisualKey> = {
  strategy: 'digital-strategy',
  websites: 'websites-landing-pages',
  'seo-local': 'seo-local-seo',
  'paid-advertising': 'google-ads',
  'creative-content': 'creative-content',
  'crm-automation': 'crm-whatsapp-automation',
  'cro-analytics': 'cro-analytics-reporting',
};

const SERVICE_DISPLAY_TITLES: Record<string, string> = {
  strategy: 'Digital Marketing & Growth Strategy',
  websites: 'Website Design & Development',
  'seo-local': 'Search Engine Optimisation (SEO & Local SEO)',
  'paid-advertising': 'Paid Advertising (Meta, Google & Microsoft Ads)',
  'creative-content': 'Social Media Management & Content',
  'crm-automation': 'AI Solutions & Automation (CRM & WhatsApp)',
  'cro-analytics': 'Data Analytics, Tracking & Reporting',
};

export function ServicesPage() {
  return (
    <>
      <SeoHead
        title="Digital Growth Services | Elevate Digital Hub"
        description="Explore all 9 EDH digital services: Digital Marketing, Social Media Management, Meta Ads, Google Ads, Microsoft Ads, Website Design & Development, SEO, Data Analytics, and AI Solutions & Automation."
        canonicalPath="/services"
      />

      <PageIntroBanner
        eyebrow="Nine Core Digital Capabilities"
        title="Every service solves a specific business bottleneck."
        description="We do not merge unrelated activities or push channels you do not need. Review the exact problem each service solves, see its visual workflow, and explore which business sectors benefit most."
      >
        <div className="mt-8 flex flex-wrap gap-2">
          {QUICK_NAV.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.hash}
                href={`#${item.hash}`}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-200 bg-white/[0.06] border border-white/15 hover:border-[#C8A45D] hover:bg-white/[0.12] hover:text-white rounded-lg transition-all whitespace-nowrap"
              >
                <Icon className="w-3.5 h-3.5 text-[#C8A45D]" aria-hidden="true" />
                {item.label}
              </a>
            );
          })}
        </div>
      </PageIntroBanner>

      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 divide-y divide-slate-200">
          {SERVICES.map((service) => {
            const relevantSectors = SECTORS.filter((sec) =>
              service.relevantSectorSlugs.includes(sec.slug)
            );
            const displayTitle = SERVICE_DISPLAY_TITLES[service.id] ?? service.name;
            const visualKey = SERVICE_VISUAL_MAP[service.id] ?? 'digital-strategy';
            const isPaidAds = service.id === 'paid-advertising';

            return (
              <article
                key={service.id}
                id={service.slug}
                className="py-14 sm:py-16 first:pt-4 scroll-mt-24 space-y-10"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                  <Reveal className="lg:col-span-5 space-y-4">
                    <ServiceVisual variant={visualKey} className="h-32 sm:h-36 mb-2" />
                    <span className="inline-block text-xs font-semibold tabular-nums text-[#C8A45D]">
                      Capability {service.number}
                    </span>
                    <h2 className="font-[var(--font-display)] text-2xl sm:text-3xl font-bold text-[#101827] tracking-tight leading-tight">
                      {displayTitle}
                    </h2>
                    <p className="text-[15px] text-slate-600 leading-relaxed">
                      {service.summary}
                    </p>

                    <div className="pt-4 border-t border-slate-100">
                      <p className="text-xs font-semibold text-[#2457A7] mb-1.5">
                        Business problem solved
                      </p>
                      <p className="text-sm text-slate-700 leading-relaxed">
                        {service.problemSolved}
                      </p>
                    </div>

                    <div className="pt-2">
                      <Link
                        to={`/contact?service=${encodeURIComponent(displayTitle)}`}
                        className="group inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#101827] hover:bg-[#2457A7] rounded-lg transition-colors text-center sm:whitespace-nowrap"
                      >
                        Enquire About {service.shortLabel}
                        <ArrowRight
                          className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </Reveal>

                  <Reveal delay={0.08} className="lg:col-span-7 space-y-6">
                    <div className="bg-[#F3F6FA] border border-slate-200 rounded-2xl p-6 sm:p-8">
                      <p className="text-xs font-semibold text-[#101827] mb-4">
                        What is included
                      </p>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        {service.included.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm text-slate-700"
                          >
                            <Check
                              className="w-4 h-4 text-[#2457A7] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <p className="text-xs font-semibold text-slate-500 mb-2.5">
                          How it benefits your business
                        </p>
                        <ul className="space-y-2 text-sm text-slate-700">
                          {service.benefits.map((b) => (
                            <li key={b} className="leading-relaxed">
                              · {b}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <p className="text-xs font-semibold text-slate-500 mb-2.5">
                          Particularly relevant for
                        </p>
                        <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
                          {relevantSectors.map((sec) => (
                            <Link
                              key={sec.slug}
                              to={`/industries/${sec.slug}`}
                              className="text-[#2457A7] hover:underline font-medium"
                            >
                              {sec.shortName}
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  </Reveal>
                </div>

                {/* Dedicated visual cards for Meta, Google & Microsoft Advertising */}
                {isPaidAds && (
                  <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
                    {PAID_AD_CHANNELS.map((channel) => (
                      <StaggerItem key={channel.id} className="h-full">
                        <div
                          id={channel.id}
                          className="h-full scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-5 hover:border-[#2457A7]/50 hover:shadow-[0_14px_30px_rgba(16,24,39,0.06)] transition-all duration-300 flex flex-col justify-between space-y-4"
                        >
                          <div className="space-y-3">
                            <ServiceVisual variant={channel.id} className="h-28" />
                            <h3 className="font-[var(--font-display)] text-lg font-bold text-[#101827] pt-1">
                              {channel.title}
                            </h3>
                            <p className="text-sm text-slate-600 leading-relaxed">
                              {channel.summary}
                            </p>
                            <ul className="space-y-2 pt-2 border-t border-slate-100">
                              {channel.points.map((pt) => (
                                <li
                                  key={pt}
                                  className="flex items-start gap-2 text-xs text-slate-700"
                                >
                                  <Check
                                    className="w-3.5 h-3.5 text-[#2457A7] shrink-0 mt-0.5"
                                    aria-hidden="true"
                                  />
                                  <span>{pt}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                          <Link
                            to={`/contact?service=${encodeURIComponent(channel.title)}`}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2457A7] hover:underline"
                          >
                            Request channel consultation
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </Link>
                        </div>
                      </StaggerItem>
                    ))}
                  </StaggerContainer>
                )}
              </article>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 pt-6 pb-4">
          <Reveal>
            <div className="rounded-2xl bg-[#101827] text-white p-8 sm:p-11 flex flex-col lg:flex-row lg:items-center justify-between gap-6 edh-grid-dark relative overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 edh-dark-wash"
              />
              <div className="relative z-10 max-w-2xl space-y-2">
                <p className="text-xs font-semibold text-[#C8A45D]">
                  Need Help Prioritising?
                </p>
                <h2 className="font-[var(--font-display)] text-2xl sm:text-3xl font-bold tracking-tight">
                  Not sure which combination fits your business first?
                </h2>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Share your current challenge and sector—we will recommend a realistic starting scope with transparent pricing.
                </p>
              </div>
              <div className="relative z-10 flex flex-col sm:flex-row gap-3 shrink-0">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3.5 text-sm font-semibold text-[#101827] bg-white hover:bg-slate-100 rounded-lg transition-colors text-center sm:whitespace-nowrap"
                >
                  <span>Get a Free Consultation</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
                <Link
                  to="/packages"
                  className="inline-flex items-center justify-center px-5 sm:px-6 py-3.5 text-sm font-semibold text-white border border-white/25 hover:border-white rounded-lg transition-colors text-center sm:whitespace-nowrap"
                >
                  Compare Exact Packages
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
