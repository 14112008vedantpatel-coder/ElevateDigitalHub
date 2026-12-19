import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import {
  PageIntroBanner,
  Reveal,
  StaggerContainer,
  StaggerItem,
} from '../components/MotionPrimitives';
import { CASE_STUDY_PLACEHOLDERS, INSIGHT_GUIDES } from '../data/company';

const FILTER_OPTIONS = [
  'All',
  'Manufacturing & Industrial B2B',
  'Solar, Energy & Sustainability',
  'Healthcare & Diagnostics',
];

export function CaseStudiesPage() {
  const [selectedSector, setSelectedSector] = useState('All');

  const visibleItems =
    selectedSector === 'All'
      ? CASE_STUDY_PLACEHOLDERS
      : CASE_STUDY_PLACEHOLDERS.filter((cs) => cs.sectorName === selectedSector);

  return (
    <>
      <SeoHead
        title="Our Work & Case Studies | Elevate Digital Hub"
        description="Transparent case-study framework and sector guide outlines prepared for verified client projects with written approval."
        canonicalPath="/case-studies"
      />

      <PageIntroBanner
        eyebrow="Our Work / Portfolio"
        title="Verified work only—never fabricated results."
        description="We publish client names, logos, metrics and outcomes strictly with verification and written client permission. The structured slots below are editable placeholders ready for approved projects."
      />

      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 space-y-16">
          <div className="space-y-8">
            <Reveal>
              <div className="flex flex-wrap items-center gap-2">
                {FILTER_OPTIONS.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setSelectedSector(option)}
                    className={`px-4 py-2 text-xs font-semibold rounded-md border transition-colors cursor-pointer whitespace-nowrap ${
                      selectedSector === option
                        ? 'bg-[#101827] text-white border-[#101827]'
                        : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </Reveal>

            <StaggerContainer
              key={selectedSector}
              className="grid grid-cols-1 lg:grid-cols-3 gap-6"
            >
              {visibleItems.map((cs) => (
                <StaggerItem key={cs.id} className="h-full">
                  <article className="h-full rounded-2xl border border-dashed border-slate-300 bg-[#F3F6FA]/55 p-7 flex flex-col justify-between space-y-6 hover:border-[#2457A7]/50 transition-colors">
                    <div className="space-y-3">
                      <p className="text-xs font-semibold text-[#C8A45D]">
                        {cs.label}
                      </p>
                      <h2 className="font-[var(--font-display)] text-xl font-bold text-[#101827]">
                        {cs.title}
                      </h2>
                      <p className="text-xs font-medium text-[#2457A7]">
                        {cs.sectorName} · {cs.serviceFocus}
                      </p>

                      <div className="pt-3 border-t border-slate-200 space-y-3 text-sm text-slate-700">
                        <div>
                          <p className="text-xs font-semibold text-[#101827] mb-1">
                            Problem
                          </p>
                          <p className="leading-relaxed text-slate-600">
                            {cs.problemFramework}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-[#101827] mb-1">
                            Work delivered
                          </p>
                          <p className="leading-relaxed text-slate-600">
                            {cs.workDeliveredFramework}
                          </p>
                        </div>
                        <div className="flex flex-col gap-1 pt-2 border-t border-slate-200 text-xs">
                          <span className="text-slate-600">
                            <strong>Timeframe:</strong> {cs.timeframePlaceholder}
                          </span>
                          <span className="text-slate-600">
                            <strong>Verified result:</strong> {cs.resultPlaceholder}
                          </span>
                        </div>
                      </div>
                    </div>

                    <Link
                      to={`/industries/${cs.sectorSlug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2457A7] hover:underline"
                    >
                      Explore {cs.sectorName} solution
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </article>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>

          {/* Starter Insights / Guides Outlines */}
          <div className="pt-12 border-t border-slate-200 space-y-6">
            <Reveal>
              <p className="text-xs font-semibold text-[#2457A7] mb-1">
                Insights & Sector Guides
              </p>
              <h2 className="font-[var(--font-display)] text-2xl font-bold text-[#101827]">
                Planned educational checklists (editable outlines).
              </h2>
            </Reveal>

            <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {INSIGHT_GUIDES.map((guide) => (
                <StaggerItem key={guide.id} className="h-full">
                  <div className="h-full bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between space-y-4 hover:border-[#2457A7]/45 transition-all hover:-translate-y-0.5">
                    <div className="space-y-2">
                      <p className="text-xs font-medium text-slate-500">
                        {guide.category} · {guide.readScope}
                      </p>
                      <h3 className="font-[var(--font-display)] text-base font-bold text-[#101827]">
                        {guide.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {guide.summary}
                      </p>
                    </div>
                    {guide.sectorSlug && (
                      <Link
                        to={`/industries/${guide.sectorSlug}`}
                        className="text-xs font-semibold text-[#2457A7] hover:underline"
                      >
                        Related sector page
                      </Link>
                    )}
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </section>
    </>
  );
}
