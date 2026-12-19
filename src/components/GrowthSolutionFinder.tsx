import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, RotateCcw } from 'lucide-react';
import { SECTORS, PRIORITY_SECTORS } from '../data/sectors';
import { EDH_EASE } from './MotionPrimitives';

const CHALLENGE_OPTIONS = [
  { id: 'visibility', label: 'Low online visibility', path: 'Website Foundation + SEO & Google Business Profile' },
  { id: 'enquiries', label: 'Not enough enquiries', path: 'Targeted Search/Meta Ads + Conversion Landing Page' },
  { id: 'quality', label: 'Poor lead quality', path: 'Pre-Qualification Funnel + Intent-Focused Messaging' },
  { id: 'conversion', label: 'Low website conversion', path: 'Landing Page Redesign + CRO & Funnel Testing' },
  { id: 'followup', label: 'Missed or slow follow-up', path: 'CRM Pipeline + WhatsApp Follow-Up Workflows' },
  { id: 'retention', label: 'Need repeat sales / bookings', path: 'Email/WhatsApp Retention & Review Workflows' },
];

const PRIORITY_GOALS = [
  'Website & digital credibility',
  'Qualified leads / RFQs',
  'Structured sales pipeline',
  'Appointments / site visits',
  'Online store sales',
  'WhatsApp & CRM automation',
];

/**
 * Signature interactive feature from PRD Section 07 (p. 15):
 * "Find your growth solution" — lightweight 4-step guided selector.
 * Clearly framed as a "Suggested starting point" rather than an automated diagnosis.
 */
export function GrowthSolutionFinder() {
  const navigate = useNavigate();
  const [step, setStep] = useState<number>(1);
  const [selectedSectorSlug, setSelectedSectorSlug] = useState<string>('');
  const [selectedChallengeId, setSelectedChallengeId] = useState<string>('');
  const [selectedGoal, setSelectedGoal] = useState<string>('');
  const [location, setLocation] = useState<string>('');

  const selectedSector = SECTORS.find((s) => s.slug === selectedSectorSlug);
  const selectedChallenge = CHALLENGE_OPTIONS.find((c) => c.id === selectedChallengeId);

  const canAdvance =
    (step === 1 && Boolean(selectedSectorSlug)) ||
    (step === 2 && Boolean(selectedChallengeId)) ||
    (step === 3 && Boolean(selectedGoal)) ||
    step === 4;

  const reset = () => {
    setStep(1);
    setSelectedSectorSlug('');
    setSelectedChallengeId('');
    setSelectedGoal('');
    setLocation('');
  };

  const handleContinueToEnquiry = () => {
    const params = new URLSearchParams();
    if (selectedSectorSlug) params.set('sector', selectedSectorSlug);
    if (selectedChallenge) params.set('challenge', selectedChallenge.label);
    if (selectedGoal) params.set('goal', selectedGoal);
    if (location.trim()) params.set('location', location.trim());
    navigate(`/contact?${params.toString()}`);
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
      {/* Top progress strip */}
      <div className="px-6 sm:px-8 py-5 bg-[#F3F6FA] border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="font-[var(--font-display)] text-lg font-bold text-[#101827]">
            Find Your Growth Solution
          </h3>
          <p className="text-xs text-slate-600 mt-0.5">
            Four quick choices to generate a suggested starting point for your consultation.
          </p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          {step <= 4 && (
            <span className="text-xs font-semibold tabular-nums text-[#2457A7]">
              Step {step} of 4
            </span>
          )}
          {step === 5 && (
            <span className="text-xs font-semibold text-[#2457A7]">
              Suggested starting point
            </span>
          )}
          {(step > 1 || selectedSectorSlug) && (
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-[#101827] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Slim visual progress line */}
      <div className="h-1 bg-slate-100 w-full">
        <div
          className="h-full bg-[#2457A7] transition-all duration-300"
          style={{ width: `${Math.min((step / 4) * 100, 100)}%` }}
        />
      </div>

      <div className="p-6 sm:p-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: EDH_EASE }}
          >
        {step === 1 && (
          <div>
            <p className="font-[var(--font-display)] text-lg font-semibold text-[#101827] mb-1">
              1. What type of business do you run?
            </p>
            <p className="text-sm text-slate-600 mb-6">
              Select a priority business below or pick from all 20 business sectors we serve.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-5">
              {PRIORITY_SECTORS.map((sector) => {
                const active = selectedSectorSlug === sector.slug;
                return (
                  <button
                    key={sector.slug}
                    type="button"
                    onClick={() => setSelectedSectorSlug(sector.slug)}
                    className={`p-4 rounded-lg border text-left transition-colors cursor-pointer ${
                      active
                        ? 'border-[#2457A7] bg-[#2457A7]/5 text-[#101827]'
                        : 'border-slate-200 hover:border-slate-300 text-slate-800'
                    }`}
                  >
                    <span className="block text-xs font-medium text-[#2457A7] mb-1">
                      Priority {sector.priorityRank}
                    </span>
                    <span className="block text-sm font-semibold">{sector.name}</span>
                  </button>
                );
              })}

              <div className="p-4 rounded-lg border border-slate-200 flex flex-col justify-center">
                <label htmlFor="finder-other-sector" className="text-xs font-medium text-slate-600 mb-1.5">
                  Or choose another sector
                </label>
                <select
                  id="finder-other-sector"
                  value={selectedSectorSlug}
                  onChange={(e) => setSelectedSectorSlug(e.target.value)}
                  className="w-full text-sm font-medium text-[#101827] bg-transparent border-b border-slate-300 pb-1.5 focus:outline-none focus:border-[#2457A7] cursor-pointer"
                >
                  <option value="">Select from 20 sectors...</option>
                  {SECTORS.map((s) => (
                    <option key={s.slug} value={s.slug}>
                      {s.number}. {s.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <p className="font-[var(--font-display)] text-lg font-semibold text-[#101827] mb-1">
              2. What is your biggest challenge right now?
            </p>
            <p className="text-sm text-slate-600 mb-6">
              Pick the bottleneck that affects your enquiries or sales most directly.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {CHALLENGE_OPTIONS.map((item) => {
                const active = selectedChallengeId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedChallengeId(item.id)}
                    className={`p-4 rounded-lg border text-left transition-colors cursor-pointer ${
                      active
                        ? 'border-[#2457A7] bg-[#2457A7]/5 text-[#101827]'
                        : 'border-slate-200 hover:border-slate-300 text-slate-800'
                    }`}
                  >
                    <span className="block text-sm font-semibold">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <p className="font-[var(--font-display)] text-lg font-semibold text-[#101827] mb-1">
              3. What do you want to improve first?
            </p>
            <p className="text-sm text-slate-600 mb-6">
              Choose the first business outcome you want your digital system to support.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {PRIORITY_GOALS.map((goal) => {
                const active = selectedGoal === goal;
                return (
                  <button
                    key={goal}
                    type="button"
                    onClick={() => setSelectedGoal(goal)}
                    className={`p-4 rounded-lg border text-left transition-colors cursor-pointer ${
                      active
                        ? 'border-[#2457A7] bg-[#2457A7]/5 text-[#101827]'
                        : 'border-slate-200 hover:border-slate-300 text-slate-800'
                    }`}
                  >
                    <span className="block text-sm font-semibold">{goal}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {step === 4 && (
          <div>
            <p className="font-[var(--font-display)] text-lg font-semibold text-[#101827] mb-1">
              4. Where do you operate?
            </p>
            <p className="text-sm text-slate-600 mb-6">
              Optional: share your city, state, or target service area to help contextualise our discussion.
            </p>
            <div className="max-w-md">
              <label htmlFor="finder-location" className="block text-xs font-medium text-slate-700 mb-2">
                City / state / service area
              </label>
              <input
                id="finder-location"
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g. Ahmedabad, Surat, Vadodara, or pan-India"
                className="w-full px-4 py-3 text-base sm:text-sm rounded-lg border border-slate-300 text-[#101827] placeholder:text-slate-400 focus:border-[#2457A7] focus:outline-none"
              />
            </div>
          </div>
        )}

        {step === 5 && selectedSector && selectedChallenge && (
          <div className="space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 pb-6 border-b border-slate-200">
              <div className="space-y-2 max-w-2xl">
                <p className="text-xs font-semibold text-[#C8A45D]">
                  Suggested starting point · For human discovery review
                </p>
                <h4 className="font-[var(--font-display)] text-2xl font-bold text-[#101827]">
                  {selectedChallenge.path}
                </h4>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Tailored starting focus for <strong>{selectedSector.name}</strong> addressing{' '}
                  <strong>{selectedChallenge.label.toLowerCase()}</strong> with priority on{' '}
                  <strong>{selectedGoal.toLowerCase()}</strong>
                  {location.trim() ? ` in ${location.trim()}` : ''}.
                </p>
              </div>
              <div className="shrink-0 flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={handleContinueToEnquiry}
                  className="inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-3 text-sm font-semibold text-white bg-[#101827] hover:bg-[#1e293b] rounded-lg transition-colors cursor-pointer text-center sm:whitespace-nowrap"
                >
                  Pre-fill Consultation Form
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <p className="text-xs font-semibold text-slate-500 mb-1.5">Recommended sector tier preview</p>
                <p className="text-sm font-semibold text-[#101827]">Medium (Growing Business)</p>
                <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                  {selectedSector.packages.medium.summary}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-500 mb-1.5">Suggested services to review</p>
                <ul className="space-y-1 text-sm text-slate-700">
                  {selectedSector.services.slice(0, 3).map((srv) => (
                    <li key={srv}>· {srv}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-500 mb-1.5">Next step</p>
                <p className="text-sm text-slate-600 leading-relaxed">
                  A human consultation confirms your actual goals, budget, existing assets and written scope before any package is proposed.
                </p>
              </div>
            </div>
          </div>
        )}
          </motion.div>
        </AnimatePresence>

        {/* Navigation controls */}
        {step <= 4 && (
          <div className="mt-8 pt-5 border-t border-slate-100 flex items-center justify-between gap-2 sm:gap-4">
            <button
              type="button"
              onClick={() => setStep((s) => Math.max(1, s - 1))}
              disabled={step === 1}
              className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2.5 text-sm font-medium text-slate-600 hover:text-[#101827] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
              Back
            </button>

            <button
              type="button"
              onClick={() => setStep((s) => s + 1)}
              disabled={!canAdvance}
              className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-4 sm:px-6 py-2.5 text-sm font-semibold text-white bg-[#2457A7] hover:bg-[#1B4383] disabled:opacity-40 disabled:cursor-not-allowed rounded-lg transition-colors cursor-pointer sm:whitespace-nowrap text-center"
            >
              <span>{step === 4 ? 'View Suggested Path' : 'Continue'}</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
