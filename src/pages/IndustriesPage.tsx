import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { SectorVisual } from '../components/SectorVisual';
import {
  PageIntroBanner,
  Reveal,
  StaggerContainer,
  StaggerItem,
} from '../components/MotionPrimitives';
import { SECTORS, SECTOR_GROUPS } from '../data/sectors';

export function IndustriesPage() {
  const [query, setQuery] = useState('');
  const [filterMode, setFilterMode] = useState<'all' | 'priority'>('all');
  const [groupFilter, setGroupFilter] = useState<string>('All');

  const filteredSectors = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SECTORS.filter((sector) => {
      if (filterMode === 'priority' && !sector.isPriority) return false;
      if (groupFilter !== 'All' && sector.group !== groupFilter) return false;
      if (!q) return true;
      return (
        sector.name.toLowerCase().includes(q) ||
        sector.businesses.toLowerCase().includes(q) ||
        sector.services.some((s) => s.toLowerCase().includes(q)) ||
        sector.problems.some((p) => p.toLowerCase().includes(q))
      );
    });
  }, [query, filterMode, groupFilter]);

  return (
    <>
      <SeoHead
        title="20 Businesses We Serve | Elevate Digital Hub"
        description="Explore tailored digital growth solutions, common business challenges, KPIs and Small/Medium/Large packages across all 20 selected business sectors."
        canonicalPath="/industries"
      />

      <PageIntroBanner
        eyebrow="Twenty-Sector Coverage Directory"
        title="Find digital growth solutions built for your exact business."
        description="Every sector below includes its own visual presentation, business challenges, tailored digital strategy, relevant services, Small/Medium/Large exact-price packages, KPIs and FAQs."
      />

      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 space-y-8">
          <Reveal>
            <div className="bg-[#F3F6FA] border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="relative flex-1">
                  <Search
                    className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search by sector or business type (e.g. pumps, dental, Shopify, solar, school)..."
                    aria-label="Search businesses and sub-sectors"
                    className="w-full pl-10 pr-4 py-2.5 text-base sm:text-sm bg-white border border-slate-300 rounded-lg text-[#101827] placeholder:text-slate-400 focus:border-[#2457A7] focus:outline-none"
                  />
                </div>

                <div className="flex items-center gap-1 p-1 bg-white border border-slate-200 rounded-lg w-full sm:w-auto shrink-0 self-start">
                  <button
                    type="button"
                    onClick={() => setFilterMode('all')}
                    className={`flex-1 sm:flex-initial px-3 sm:px-4 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                      filterMode === 'all'
                        ? 'bg-[#101827] text-white'
                        : 'text-slate-600 hover:text-[#101827]'
                    }`}
                  >
                    All 20 Sectors
                  </button>
                  <button
                    type="button"
                    onClick={() => setFilterMode('priority')}
                    className={`flex-1 sm:flex-initial px-3 sm:px-4 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                      filterMode === 'priority'
                        ? 'bg-[#101827] text-white'
                        : 'text-slate-600 hover:text-[#101827]'
                    }`}
                  >
                    Top 6 Priority
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                {SECTOR_GROUPS.map((group) => (
                  <button
                    key={group}
                    type="button"
                    onClick={() => setGroupFilter(group)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap ${
                      groupFilter === group
                        ? 'bg-[#2457A7] text-white border-[#2457A7]'
                        : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300 hover:text-[#101827]'
                    }`}
                  >
                    {group}
                  </button>
                ))}
              </div>
            </div>
          </Reveal>

          <p className="text-sm text-slate-600">
            Showing <span className="font-semibold tabular-nums text-[#101827]">{filteredSectors.length}</span> of {SECTORS.length} sectors
          </p>

          {filteredSectors.length === 0 ? (
            <div className="border border-slate-200 rounded-2xl p-10 text-center space-y-3">
              <p className="font-[var(--font-display)] text-lg font-bold text-[#101827]">
                No matching sector found
              </p>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                Try searching a broader keyword like “B2B”, “clinic”, “store”, or “property”—or contact us directly about your business type.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setFilterMode('all');
                  setGroupFilter('All');
                }}
                className="inline-flex items-center px-4 py-2 text-sm font-semibold text-[#2457A7] border border-slate-300 rounded-lg hover:bg-slate-50 cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <StaggerContainer
              key={`${filterMode}-${groupFilter}-${query}`}
              staggerDelay={0.03}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filteredSectors.map((sector) => (
                <StaggerItem key={sector.slug} className="h-full">
                  <Link
                    to={`/industries/${sector.slug}`}
                    className={`group relative h-full rounded-2xl border overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1 ${
                      sector.isPriority
                        ? 'bg-[#F3F6FA]/50 border-[#2457A7]/30 hover:border-[#2457A7] hover:shadow-[0_16px_36px_rgba(16,24,39,0.1)]'
                        : 'bg-white border-slate-200 hover:border-[#2457A7]/60 hover:shadow-[0_16px_34px_rgba(16,24,39,0.08)]'
                    }`}
                  >
                    <SectorVisual
                      slug={sector.slug}
                      name={sector.shortName}
                      sectorNumber={sector.number}
                      showLabel
                      compact
                      className="h-40"
                    />
                    <div className="flex-1 p-6 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-2.5">
                          <span className="tabular-nums font-semibold">
                            {sector.number} · {sector.group}
                          </span>
                          {sector.isPriority && (
                            <span className="font-semibold text-[#C8A45D]">
                              Priority {sector.priorityRank}
                            </span>
                          )}
                        </div>
                        <h2 className="font-[var(--font-display)] text-lg font-bold text-[#101827] group-hover:text-[#2457A7] transition-colors mb-1.5">
                          {sector.name}
                        </h2>
                        <p className="text-xs font-semibold text-[#2457A7] mb-2.5">
                          {sector.outcomeHeadline}
                        </p>
                        <p className="text-xs text-slate-600 leading-relaxed mb-4 line-clamp-2">
                          <strong className="text-slate-800">Businesses:</strong> {sector.businesses}
                        </p>
                      </div>
                      <div className="pt-4 border-t border-slate-200/80 flex items-center justify-between text-xs font-semibold text-[#101827] group-hover:text-[#2457A7]">
                        <span>View challenges & packages</span>
                        <ArrowRight
                          className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </div>
                    </div>
                  </Link>
                </StaggerItem>
              ))}
            </StaggerContainer>
          )}
        </div>
      </section>
    </>
  );
}
