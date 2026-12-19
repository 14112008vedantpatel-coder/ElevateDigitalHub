import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import {
  PageIntroBanner,
  Reveal,
  StaggerContainer,
  StaggerItem,
} from '../components/MotionPrimitives';
import { PROCESS_STEPS, OPERATING_PRINCIPLES } from '../data/company';

export function ProcessPage() {
  return (
    <>
      <SeoHead
        title="Our Process | Elevate Digital Hub"
        description="See how Elevate Digital Hub works: Business Discovery, Research, Strategy, Execution, Optimisation and Transparent Monthly Reporting."
        canonicalPath="/process"
      />

      <PageIntroBanner
        eyebrow="How We Work"
        title="Six disciplined stages from discovery to measurable reporting."
        description="Understand the Business → Identify the Challenges → Create the Strategy → Deliver Digital Solutions → Optimise Growth. Clear milestones and plain-language monthly reporting keep every engagement predictable."
      />

      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="divide-y divide-slate-200 border-y border-slate-200">
            {PROCESS_STEPS.map((step, index) => (
              <Reveal key={step.number} delay={Math.min(index * 0.04, 0.2)}>
                <div className="py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start group hover:bg-[#F3F6FA]/45 -mx-4 px-4 rounded-xl transition-colors">
                  <div className="lg:col-span-2">
                    <span className="font-[var(--font-display)] text-3xl sm:text-4xl font-bold tabular-nums text-[#C8A45D]">
                      {step.number}
                    </span>
                  </div>
                  <div className="lg:col-span-6 space-y-2">
                    <h2 className="font-[var(--font-display)] text-2xl font-bold text-[#101827] group-hover:text-[#2457A7] transition-colors">
                      {step.title}
                    </h2>
                    <p className="text-[15px] text-slate-600 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                  <div className="lg:col-span-4 lg:pl-6">
                    <p className="text-xs font-semibold text-[#2457A7] mb-1">
                      Typical stage output
                    </p>
                    <p className="text-sm font-medium text-[#101827]">
                      {step.deliverable}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Commercial & Reporting Principles */}
          <StaggerContainer className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {OPERATING_PRINCIPLES.map((item) => (
              <StaggerItem key={item.title} className="h-full">
                <div className="h-full bg-[#F3F6FA] border border-slate-200 rounded-2xl p-6 space-y-2.5 hover:border-[#2457A7]/40 transition-colors">
                  <h3 className="font-[var(--font-display)] text-base font-bold text-[#101827]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <Reveal className="mt-16">
            <div className="relative bg-[#101827] text-white rounded-2xl p-8 sm:p-11 flex flex-col lg:flex-row lg:items-center justify-between gap-6 edh-grid-dark overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 edh-dark-wash"
              />
              <div className="relative z-10 max-w-2xl space-y-2">
                <p className="text-xs font-semibold text-[#C8A45D]">
                  Monthly Reporting Standard
                </p>
                <h2 className="font-[var(--font-display)] text-2xl sm:text-3xl font-bold text-white">
                  What you see every month.
                </h2>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Spend, total enquiries, qualified leads, booked calls or site visits, quotations/sales (where shared), cost per qualified lead, response time and prioritised next actions.
                </p>
              </div>
              <Link
                to="/contact"
                className="relative z-10 inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#101827] bg-white hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                Start With Discovery
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
