import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Check, ChevronDown, ChevronUp } from 'lucide-react';
import {
  PACKAGE_TIERS,
  PRICING_ASSUMPTIONS_NOTE,
  PRICING_EXCLUSIONS_NOTE,
  formatINR,
  type TierId,
} from '../data/packages';
import { SECTORS, type SectorData } from '../data/sectors';

interface PackageExplorerProps {
  /** Lock to one sector (used on Industry Detail pages) or allow dynamic 20-sector selection */
  fixedSector?: SectorData;
  initialSectorSlug?: string;
  showComparisonByDefault?: boolean;
}

export function PackageExplorer({
  fixedSector,
  initialSectorSlug = 'manufacturing-industrial',
  showComparisonByDefault = false,
}: PackageExplorerProps) {
  const navigate = useNavigate();
  const [selectedSlug, setSelectedSlug] = useState<string>(
    fixedSector?.slug ?? initialSectorSlug
  );
  const [mobileTier, setMobileTier] = useState<TierId>('medium');
  const [showComparison, setShowComparison] = useState<boolean>(showComparisonByDefault);

  const activeSector =
    fixedSector ?? SECTORS.find((s) => s.slug === selectedSlug) ?? SECTORS[0];

  const handleSelectPackage = (tierId: TierId) => {
    const tierName = PACKAGE_TIERS.find((t) => t.id === tierId)?.name ?? tierId;
    const exactPrice = activeSector.packages[tierId].price;
    const params = new URLSearchParams({
      sector: activeSector.slug,
      package: tierName,
      price: String(exactPrice),
    });
    navigate(`/contact?${params.toString()}`);
  };

  return (
    <div className="space-y-8">
      {/* Dynamic sector selector (hidden when inside a dedicated sector page) */}
      {!fixedSector && (
        <div className="bg-[#F3F6FA] border border-slate-200 rounded-xl p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <p className="font-[var(--font-display)] text-base font-bold text-[#101827]">
              Select your business sector
            </p>
            <p className="text-sm text-slate-600 mt-0.5">
              Prices and monthly deliverables adjust to the exact workload of your selected business type.
            </p>
          </div>
          <div className="w-full lg:w-96">
            <label htmlFor="package-sector-select" className="sr-only">
              Select business sector
            </label>
            <select
              id="package-sector-select"
              value={activeSector.slug}
              onChange={(e) => setSelectedSlug(e.target.value)}
              className="w-full px-4 py-3 text-sm font-semibold text-[#101827] bg-white border border-slate-300 rounded-lg focus:border-[#2457A7] focus:outline-none cursor-pointer"
            >
              <optgroup label="Priority Businesses (Top 6)">
                {SECTORS.filter((s) => s.isPriority).map((s) => (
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
      )}

      {/* Mobile tier switcher */}
      <div className="flex lg:hidden items-center gap-1 p-1 bg-[#F3F6FA] rounded-lg border border-slate-200">
        {PACKAGE_TIERS.map((tier) => (
          <button
            key={tier.id}
            type="button"
            onClick={() => setMobileTier(tier.id)}
            className={`flex-1 py-2.5 px-1 text-xs sm:text-sm font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
              mobileTier === tier.id
                ? 'bg-[#101827] text-white'
                : 'text-slate-600 hover:text-[#101827]'
            }`}
          >
            {tier.name}
            {tier.isRecommended ? ' *' : ''}
          </button>
        ))}
      </div>

      {/* Three package cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        {PACKAGE_TIERS.map((tier) => {
          const detail = activeSector.packages[tier.id];
          const isRecommended = Boolean(tier.isRecommended);
          const isVisibleMobile = mobileTier === tier.id;

          return (
            <div
              key={tier.id}
              className={`${
                isVisibleMobile ? 'flex' : 'hidden lg:flex'
              } flex-col justify-between rounded-2xl border p-5 sm:p-7 transition-all duration-300 hover:-translate-y-1 ${
                isRecommended
                  ? 'bg-[#101827] border-[#101827] text-white shadow-[0_22px_50px_rgba(16,24,39,0.22)]'
                  : 'bg-white border-slate-200 text-[#101827] hover:border-[#2457A7]/40 hover:shadow-[0_14px_34px_rgba(16,24,39,0.08)]'
              }`}
            >
              <div>
                <div className="flex items-baseline justify-between gap-3 mb-1">
                  <h3 className="font-[var(--font-display)] text-xl font-bold">
                    {tier.name}
                  </h3>
                  <span
                    className={`text-xs font-semibold ${
                      isRecommended ? 'text-[#C8A45D]' : 'text-slate-500'
                    }`}
                  >
                    {isRecommended ? 'Recommended' : activeSector.shortName}
                  </span>
                </div>

                <p
                  className={`text-xs mb-4 ${
                    isRecommended ? 'text-slate-300' : 'text-slate-500'
                  }`}
                >
                  {isRecommended && tier.recommendedReason
                    ? tier.recommendedReason
                    : detail.workScopeLabel}
                </p>

                <div className="mb-4">
                  <div className="flex items-baseline gap-1.5 flex-wrap">
                    <p className="font-[var(--font-display)] text-3xl font-bold tabular-nums tracking-tight">
                      {formatINR(detail.price)}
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
                    className={`text-xs mt-0.5 font-medium ${
                      isRecommended ? 'text-[#C8A45D]' : 'text-[#2457A7]'
                    }`}
                  >
                    {tier.adSpendLabel}
                  </p>
                </div>

                <p
                  className={`text-sm leading-relaxed pb-5 mb-5 border-b ${
                    isRecommended
                      ? 'text-slate-200 border-white/15'
                      : 'text-slate-600 border-slate-200'
                  }`}
                >
                  <span className="font-semibold">Best for:</span> {tier.bestFor}
                </p>

                <p
                  className={`text-xs font-semibold mb-2 ${
                    isRecommended ? 'text-[#C8A45D]' : 'text-[#2457A7]'
                  }`}
                >
                  Included monthly deliverables ({activeSector.shortName})
                </p>
                <p
                  className={`text-xs leading-relaxed mb-4 ${
                    isRecommended ? 'text-slate-300' : 'text-slate-600'
                  }`}
                >
                  {detail.summary}
                </p>

                <ul className="space-y-2.5 mb-6">
                  {detail.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-snug"
                    >
                      <Check
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          isRecommended ? 'text-[#C8A45D]' : 'text-[#2457A7]'
                        }`}
                        aria-hidden="true"
                      />
                      <span className={isRecommended ? 'text-slate-100' : 'text-slate-700'}>
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>

                <p
                  className={`text-[11px] leading-relaxed pt-4 mb-6 border-t ${
                    isRecommended
                      ? 'text-slate-300 border-white/15'
                      : 'text-slate-500 border-slate-100'
                  }`}
                >
                  <strong>Excluded:</strong> Paid ad spend, 18% GST, one-time website/CRM setups, third-party tools & photo/video shoots.
                </p>
              </div>

              <button
                type="button"
                onClick={() => handleSelectPackage(tier.id)}
                className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                  isRecommended
                    ? 'bg-white text-[#101827] hover:bg-slate-100'
                    : 'bg-[#101827] text-white hover:bg-[#2457A7]'
                }`}
              >
                Get This Package
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          );
        })}
      </div>

      {/* Compare packages toggle + table */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => setShowComparison((prev) => !prev)}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#2457A7] hover:text-[#1B4383] transition-colors cursor-pointer"
          >
            {showComparison ? (
              <>
                Hide Package Comparison Table
                <ChevronUp className="w-4 h-4" aria-hidden="true" />
              </>
            ) : (
              <>
                Compare Small, Medium & Large Packages
                <ChevronDown className="w-4 h-4" aria-hidden="true" />
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() =>
              navigate(`/contact?sector=${activeSector.slug}&package=Custom+Quotation`)
            }
            className="text-sm font-medium text-slate-700 underline underline-offset-4 hover:text-[#101827] transition-colors cursor-pointer text-left sm:text-right"
          >
            Need a custom scope quotation? Contact us
          </button>
        </div>

        {showComparison && (
          <div className="border border-slate-200 rounded-xl overflow-hidden bg-white">
            {/* Desktop comparison table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#F3F6FA] border-b border-slate-200">
                    <th className="py-4 px-5 text-xs font-semibold text-slate-600 w-1/4">
                      Scope Dimension
                    </th>
                    {PACKAGE_TIERS.map((tier) => (
                      <th
                        key={tier.id}
                        className="py-4 px-5 text-sm font-bold text-[#101827] w-1/4"
                      >
                        {tier.name}
                        {tier.isRecommended ? ' · Recommended' : ''}
                        <span className="block text-sm font-bold text-[#2457A7] tabular-nums mt-0.5">
                          {formatINR(activeSector.packages[tier.id].price)} / mo
                        </span>
                        <span className="block text-[11px] font-normal text-slate-500">
                          {tier.gstLabel}
                        </span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-sm">
                  <tr>
                    <td className="py-4 px-5 font-semibold text-[#101827]">Billing type</td>
                    {PACKAGE_TIERS.map((t) => (
                      <td key={t.id} className="py-4 px-5 text-slate-600">
                        {t.billingType} ({t.gstLabel})
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-4 px-5 font-semibold text-[#101827]">Scope summary</td>
                    {PACKAGE_TIERS.map((t) => (
                      <td key={t.id} className="py-4 px-5 text-slate-700">
                        {activeSector.packages[t.id].workScopeLabel}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-4 px-5 font-semibold text-[#101827]">Channels</td>
                    {PACKAGE_TIERS.map((t) => (
                      <td key={t.id} className="py-4 px-5 text-slate-600">
                        {t.channels}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-4 px-5 font-semibold text-[#101827]">Lead workflow</td>
                    {PACKAGE_TIERS.map((t) => (
                      <td key={t.id} className="py-4 px-5 text-slate-600">
                        {t.leadWorkflow}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-4 px-5 font-semibold text-[#101827]">Deliverables count</td>
                    {PACKAGE_TIERS.map((t) => (
                      <td key={t.id} className="py-4 px-5 font-medium tabular-nums text-[#101827]">
                        {activeSector.packages[t.id].deliverables.length} line items / month
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-4 px-5 font-semibold text-[#101827]">Reporting</td>
                    {PACKAGE_TIERS.map((t) => (
                      <td key={t.id} className="py-4 px-5 text-slate-600">
                        {t.reportingCadence}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-4 px-5 font-semibold text-[#101827]">Paid ad spend</td>
                    {PACKAGE_TIERS.map((t) => (
                      <td key={t.id} className="py-4 px-5 text-slate-600">
                        Excluded (client pays platform directly)
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-4 px-5 font-semibold text-[#101827]">
                      One-time setup fees
                    </td>
                    {PACKAGE_TIERS.map((t) => (
                      <td key={t.id} className="py-4 px-5 text-slate-600">
                        Separate fixed project fee if needed
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Mobile stacked comparison */}
            <div className="md:hidden divide-y divide-slate-200">
              {PACKAGE_TIERS.map((t) => (
                <div key={t.id} className="p-5 space-y-2">
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="font-[var(--font-display)] text-base font-bold text-[#101827]">
                      {t.name}
                      {t.isRecommended ? ' · Recommended' : ''}
                    </p>
                    <p className="text-sm font-bold tabular-nums text-[#2457A7]">
                      {formatINR(activeSector.packages[t.id].price)} / mo
                    </p>
                  </div>
                  <p className="text-[11px] text-slate-500">
                    {t.billingType} · {t.gstLabel} · Ad spend excluded
                  </p>
                  <p className="text-xs text-slate-700 pt-1">
                    <strong className="text-[#101827]">Scope:</strong>{' '}
                    {activeSector.packages[t.id].workScopeLabel}
                  </p>
                  <p className="text-xs text-slate-600">
                    <strong className="text-[#101827]">Channels:</strong> {t.channels}
                  </p>
                  <p className="text-xs text-slate-600">
                    <strong className="text-[#101827]">Workflow:</strong> {t.leadWorkflow}
                  </p>
                  <p className="text-xs text-slate-600">
                    <strong className="text-[#101827]">Reporting:</strong> {t.reportingCadence}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Explicit commercial transparency notes */}
      <div className="space-y-3 text-xs leading-relaxed text-slate-600 bg-[#F3F6FA] border border-slate-200 rounded-lg p-5">
        <p>
          <strong className="text-[#101827]">Included vs excluded & GST:</strong>{' '}
          {PRICING_EXCLUSIONS_NOTE}
        </p>
        <p className="pt-2 border-t border-slate-200">
          <strong className="text-[#101827]">Pricing assumptions:</strong>{' '}
          {PRICING_ASSUMPTIONS_NOTE}
        </p>
      </div>
    </div>
  );
}
