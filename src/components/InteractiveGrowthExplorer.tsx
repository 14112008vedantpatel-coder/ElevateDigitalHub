import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { PRIORITY_SECTORS, SECTORS } from '../data/sectors';
import { SectorVisual } from './SectorVisual';
import { EDH_EASE, Reveal } from './MotionPrimitives';

/**
 * Interactive multi-industry growth journey section:
 * "Every Business Has a Different Growth Journey."
 */
export function InteractiveGrowthExplorer() {
  const [selectedSlug, setSelectedSlug] = useState<string>(PRIORITY_SECTORS[0].slug);
  const sector = SECTORS.find((s) => s.slug === selectedSlug) ?? SECTORS[0];

  return (
    <section className="py-16 sm:py-24 bg-[#F3F6FA] border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#2457A7] mb-2">
                Tailored Multi-Industry Approach
              </p>
              <h2 className="font-[var(--font-display)] text-3xl sm:text-[38px] font-bold text-[#101827] tracking-tight leading-[1.12]">
                Every Business Has a Different Growth Journey.
              </h2>
              <p className="mt-3 text-[15px] text-slate-600 leading-relaxed">
                Select any business sector below to see the exact challenges we look for and the practical digital solutions designed to address them.
              </p>
            </div>

            <div className="w-full lg:w-80 shrink-0">
              <label htmlFor="journey-sector-select" className="sr-only">
                Choose from all 20 business sectors
              </label>
              <select
                id="journey-sector-select"
                value={selectedSlug}
                onChange={(e) => setSelectedSlug(e.target.value)}
                className="w-full px-4 py-3 text-sm font-semibold text-[#101827] bg-white border border-slate-300 rounded-lg focus:border-[#2457A7] focus:outline-none cursor-pointer"
              >
                <optgroup label="Top 6 Priority Sectors">
                  {PRIORITY_SECTORS.map((s) => (
                    <option key={s.slug} value={s.slug}>
                      {s.number}. {s.name}
                    </option>
                  ))}
                </optgroup>
                <optgroup label="Additional Sectors (14)">
                  {SECTORS.filter((s) => !s.isPriority).map((s) => (
                    <option key={s.slug} value={s.slug}>
                      {s.number}. {s.name}
                    </option>
                  ))}
                </optgroup>
              </select>
            </div>
          </div>
        </Reveal>

        {/* Quick priority sector pills / segmented tabs */}
        <div className="flex flex-wrap gap-2 mb-7">
          {PRIORITY_SECTORS.map((s) => {
            const active = s.slug === selectedSlug;
            return (
              <button
                key={s.slug}
                type="button"
                onClick={() => setSelectedSlug(s.slug)}
                className={`px-4 py-2 text-xs font-semibold rounded-lg border transition-all cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#101827] text-white border-[#101827] shadow-sm'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-[#2457A7] hover:text-[#2457A7]'
                }`}
              >
                {s.shortName}
              </button>
            );
          })}
        </div>

        {/* Dynamic interactive industry profile card */}
        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-[0_12px_36px_rgba(16,24,39,0.06)]">
          <AnimatePresence mode="wait">
            <motion.div
              key={sector.slug}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: EDH_EASE }}
              className="grid grid-cols-1 lg:grid-cols-12"
            >
              {/* Visual column */}
              <div className="lg:col-span-5 relative group flex flex-col">
                <SectorVisual
                  slug={sector.slug}
                  name={sector.name}
                  sectorNumber={sector.number}
                  showLabel
                  className="h-56 lg:h-full lg:min-h-[340px]"
                />
              </div>

              {/* Challenges + Solutions column */}
              <div className="lg:col-span-7 p-5 sm:p-9 flex flex-col justify-between gap-6">
                <div className="space-y-5">
                  <div>
                    <p className="text-xs font-semibold text-[#C8A45D] mb-1">
                      Sector {sector.number} · {sector.group}
                      {sector.isPriority ? ` · Priority 0${sector.priorityRank}` : ''}
                    </p>
                    <h3 className="font-[var(--font-display)] text-2xl sm:text-[26px] font-bold text-[#101827]">
                      {sector.name}
                    </h3>
                    <p className="text-sm font-semibold text-[#2457A7] mt-1">
                      {sector.outcomeHeadline}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-slate-200">
                    <div>
                      <p className="text-xs font-semibold text-slate-500 mb-2.5">
                        Key Business Challenges
                      </p>
                      <ul className="space-y-2 text-sm text-slate-700">
                        {sector.problems.slice(0, 3).map((problem) => (
                          <li key={problem} className="leading-snug">
                            · {problem}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <p className="text-xs font-semibold text-slate-500 mb-2.5">
                        Digital Solutions We Deliver
                      </p>
                      <ul className="space-y-2 text-sm text-slate-700">
                        {sector.services.slice(0, 4).map((srv) => (
                          <li key={srv} className="flex items-start gap-2 leading-snug">
                            <Check
                              className="w-4 h-4 text-[#2457A7] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{srv}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="pt-5 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center gap-3.5">
                  <Link
                    to={`/contact?sector=${sector.slug}`}
                    className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 text-sm font-semibold text-white bg-[#101827] hover:bg-[#2457A7] rounded-lg transition-colors text-center sm:whitespace-nowrap"
                  >
                    <span>Discuss {sector.shortName} Plan</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </Link>
                  <Link
                    to={`/industries/${sector.slug}`}
                    className="inline-flex items-center justify-center gap-1.5 text-sm font-semibold text-[#2457A7] hover:text-[#1B4383] px-2 py-2 text-center sm:whitespace-nowrap"
                  >
                    <span>View full strategy & exact packages</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
