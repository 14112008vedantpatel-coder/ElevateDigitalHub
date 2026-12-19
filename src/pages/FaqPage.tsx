import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { PageIntroBanner, Reveal } from '../components/MotionPrimitives';
import { FaqAccordion } from '../components/FaqAccordion';
import { GENERAL_FAQS } from '../data/company';

const CATEGORIES = [
  'All',
  'General',
  'Packages & Pricing',
  'Process & Reporting',
  'Business & Compliance',
] as const;

export function FaqPage() {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('All');

  const items =
    category === 'All'
      ? GENERAL_FAQS
      : GENERAL_FAQS.filter((f) => f.category === category);

  return (
    <>
      <SeoHead
        title="Frequently Asked Questions | Elevate Digital Hub"
        description="Answers on Elevate Digital Hub services, exact fixed monthly package pricing, 18% GST, separate ad spend, reporting, ownership and compliance."
        canonicalPath="/faq"
      />

      <PageIntroBanner
        eyebrow="Frequently Asked Questions"
        title="Straight answers on scope, pricing and expectations."
        description="Everything business owners typically ask before scheduling a consultation."
      />

      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-5 sm:px-6 lg:px-8 space-y-8">
          <Reveal>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-4 py-2 text-xs font-semibold rounded-md border transition-colors cursor-pointer whitespace-nowrap ${
                    category === cat
                      ? 'bg-[#101827] text-white border-[#101827]'
                      : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <FaqAccordion items={items} defaultOpenIndex={0} />
          </Reveal>

          <Reveal delay={0.08}>
            <div className="mt-12 bg-[#F3F6FA] border border-slate-200 rounded-2xl p-7 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div>
                <p className="font-[var(--font-display)] text-lg font-bold text-[#101827]">
                  Have a question specific to your business?
                </p>
                <p className="text-sm text-slate-600 mt-0.5">
                  Reach out directly and we will respond plainly.
                </p>
              </div>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#101827] hover:bg-[#2457A7] rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                Ask via Contact Form
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
