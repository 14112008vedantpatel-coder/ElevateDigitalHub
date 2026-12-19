import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { PageIntroBanner, Reveal } from '../components/MotionPrimitives';
import { PackageExplorer } from '../components/PackageExplorer';
import {
  NOT_INCLUDED_LIST,
  PRICING_ASSUMPTIONS_NOTE,
  SETUP_FEES,
  formatINR,
} from '../data/packages';

export function PackagesPage() {
  return (
    <>
      <SeoHead
        title="Packages & Exact Pricing | Elevate Digital Hub"
        description="Transparent fixed monthly package pricing for all 20 business sectors plus exact one-time website and CRM setup fees in INR (excl. 18% GST and paid ad spend)."
        canonicalPath="/packages"
      />

      <PageIntroBanner
        eyebrow="Transparent Exact Pricing"
        title="One exact price for every business package."
        description="No confusing price ranges. Select your business sector below to see the exact monthly agency fee, included deliverable counts, GST treatment and exclusions for Small, Medium and Large tiers."
      />

      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 space-y-20">
          <Reveal>
            <PackageExplorer showComparisonByDefault={false} />
          </Reveal>

          {/* Exact one-time setup project fees */}
          <Reveal className="space-y-6 pt-8 border-t border-slate-200">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#2457A7] mb-2">
                Optional One-Time Setup Projects
              </p>
              <h2 className="font-[var(--font-display)] text-2xl sm:text-3xl font-bold text-[#101827]">
                Fixed base project fees, billed separately from monthly retainers.
              </h2>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Every fee below covers the stated base scope in INR, excluding 18% GST. Extra pages, SKUs, multilingual versions or custom integrations are quoted in writing before work starts.
              </p>
            </div>

            <div className="border border-slate-200 rounded-2xl overflow-hidden bg-white shadow-[0_1px_3px_rgba(16,24,39,0.03)]">
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#F3F6FA] border-b border-slate-200">
                      <th className="py-4 px-6 text-xs font-semibold text-slate-600">
                        Project Type
                      </th>
                      <th className="py-4 px-6 text-xs font-semibold text-slate-600">
                        Exact Base Fee (INR)
                      </th>
                      <th className="py-4 px-6 text-xs font-semibold text-slate-600">
                        Included Base Scope
                      </th>
                      <th className="py-4 px-6 text-xs font-semibold text-slate-600">
                        Additional Charges
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-sm">
                    {SETUP_FEES.map((fee) => (
                      <tr key={fee.type} className="hover:bg-[#F3F6FA]/45 transition-colors">
                        <td className="py-4 px-6 font-semibold text-[#101827]">
                          {fee.type}
                        </td>
                        <td className="py-4 px-6 whitespace-nowrap">
                          <span className="block font-bold tabular-nums text-[#2457A7]">
                            {formatINR(fee.price)}
                          </span>
                          <span className="block text-[11px] text-slate-500 mt-0.5">
                            One-time · Excl. 18% GST
                          </span>
                        </td>
                        <td className="py-4 px-6 text-slate-700">{fee.baseScope}</td>
                        <td className="py-4 px-6 text-slate-500 text-xs">{fee.additionalNote}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="md:hidden divide-y divide-slate-200">
                {SETUP_FEES.map((fee) => (
                  <div key={fee.type} className="p-5 space-y-2">
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="font-[var(--font-display)] text-sm font-bold text-[#101827]">
                        {fee.type}
                      </p>
                      <p className="text-sm font-bold tabular-nums text-[#2457A7] whitespace-nowrap">
                        {formatINR(fee.price)}
                      </p>
                    </div>
                    <p className="text-[11px] text-slate-500">{fee.billingLabel}</p>
                    <p className="text-xs text-slate-700 leading-relaxed">{fee.baseScope}</p>
                    <p className="text-[11px] text-slate-500">{fee.additionalNote}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Explicit Exclusions */}
          <Reveal>
            <div className="bg-[#F3F6FA] border border-slate-200 rounded-2xl p-7 sm:p-9 space-y-5">
              <div>
                <p className="text-xs font-semibold text-[#2457A7] mb-1">
                  No Hidden Charges
                </p>
                <h2 className="font-[var(--font-display)] text-xl sm:text-2xl font-bold text-[#101827]">
                  Excluded unless explicitly listed in a written proposal
                </h2>
              </div>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3 text-sm text-slate-700">
                {NOT_INCLUDED_LIST.map((item) => (
                  <li key={item} className="leading-relaxed">
                    · {item}
                  </li>
                ))}
              </ul>
              <p className="text-xs text-slate-500 pt-3 border-t border-slate-200 leading-relaxed">
                {PRICING_ASSUMPTIONS_NOTE}
              </p>
              <div className="pt-2">
                <Link
                  to="/contact?package=Custom+Quotation"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#101827] hover:bg-[#2457A7] rounded-lg transition-colors whitespace-nowrap"
                >
                  Request a Custom Quotation
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
