import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Pause, Play } from 'lucide-react';
import { EDH_EASE, Reveal } from './MotionPrimitives';

const JOURNEY_STEPS = [
  {
    id: 0,
    step: '01',
    short: 'Challenge',
    title: 'Business Challenge',
    caption: 'Scattered enquiries, outdated pages, and disconnected marketing channels create missed opportunities.',
  },
  {
    id: 1,
    step: '02',
    short: 'Analysis',
    title: 'Analysis',
    caption: 'Market data, buyer intent, and existing digital touchpoints are organised into one clear diagnostic view.',
  },
  {
    id: 2,
    step: '03',
    short: 'Strategy',
    title: 'Strategy',
    caption: 'Connected elements form a focused roadmap matching budget, channel, and sales follow-up directly to your goals.',
  },
  {
    id: 3,
    step: '04',
    short: 'Execution',
    title: 'Digital Execution',
    caption: 'Websites, SEO, paid advertising, social content, and automation work together as one coordinated system.',
  },
  {
    id: 4,
    step: '05',
    short: 'Growth',
    title: 'Business Growth',
    caption: 'Ongoing tracking and optimisation build a clearer upward direction in visibility, enquiries, and opportunities.',
  },
] as const;

// Node coordinates transition from scattered (Step 0) -> aligned (Step 1) -> structured roadmap (Step 2) -> hub network (Step 3) -> growth curve (Step 4)
const NODE_POSITIONS: Array<Array<{ cx: number; cy: number; label: string }>> = [
  // Step 0: Scattered challenges
  [
    { cx: 70, cy: 52, label: 'Low Reach' },
    { cx: 340, cy: 48, label: 'Weak Site' },
    { cx: 145, cy: 185, label: 'Missed Leads' },
    { cx: 395, cy: 175, label: 'No Tracking' },
    { cx: 235, cy: 74, label: 'Ad Waste' },
  ],
  // Step 1: Analysis - aligned onto grid rows
  [
    { cx: 90, cy: 120, label: 'Market' },
    { cx: 165, cy: 120, label: 'Search' },
    { cx: 240, cy: 120, label: 'Website' },
    { cx: 315, cy: 120, label: 'Funnel' },
    { cx: 390, cy: 120, label: 'CRM' },
  ],
  // Step 2: Strategy - structured stepping roadmap
  [
    { cx: 80, cy: 176, label: 'Audit' },
    { cx: 160, cy: 144, label: 'Positioning' },
    { cx: 240, cy: 112, label: 'Channels' },
    { cx: 320, cy: 84, label: 'Conversion' },
    { cx: 400, cy: 58, label: 'Roadmap' },
  ],
  // Step 3: Digital Execution - coordinated system around hub
  [
    { cx: 125, cy: 72, label: 'SEO' },
    { cx: 355, cy: 72, label: 'Paid Ads' },
    { cx: 240, cy: 118, label: 'Website' },
    { cx: 125, cy: 166, label: 'Content' },
    { cx: 355, cy: 166, label: 'Automation' },
  ],
  // Step 4: Business Growth - upward trajectory
  [
    { cx: 70, cy: 182, label: 'Foundation' },
    { cx: 155, cy: 152, label: 'Discovery' },
    { cx: 240, cy: 122, label: 'Enquiries' },
    { cx: 325, cy: 82, label: 'Pipeline' },
    { cx: 410, cy: 44, label: 'Growth' },
  ],
];

/**
 * Interactive 5-stage visual storytelling section:
 * "From Business Challenges to Digital Growth."
 */
export function GrowthJourneySection() {
  const [activeStep, setActiveStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setActiveStep((prev) => (prev + 1) % JOURNEY_STEPS.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const current = JOURNEY_STEPS[activeStep];
  const nodes = NODE_POSITIONS[activeStep];

  return (
    <section className="relative py-16 sm:py-24 bg-[#0B1220] text-white overflow-hidden edh-grid-dark border-y border-white/10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 edh-dark-wash"
      />
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-semibold tracking-wide text-[#C8A45D]">
                The Transformation Sequence
              </p>
              <h2 className="font-[var(--font-display)] text-3xl sm:text-[40px] font-bold tracking-tight leading-[1.1]">
                From Business Challenges to Digital Growth.
              </h2>
            </div>

            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-white/[0.08] border border-white/15 hover:border-[#C8A45D] rounded-lg transition-colors cursor-pointer self-start md:self-auto whitespace-nowrap"
            >
              {isPlaying ? (
                <>
                  <Pause className="w-3.5 h-3.5 text-[#C8A45D]" aria-hidden="true" />
                  Pause Sequence
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 text-[#C8A45D]" aria-hidden="true" />
                  Play Sequence
                </>
              )}
            </button>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Interactive visual stage */}
          <div className="lg:col-span-7 rounded-2xl bg-[#101A2F] border border-white/12 p-4 sm:p-7 shadow-[0_24px_60px_rgba(0,0,0,0.3)]">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/10">
              <span className="text-xs font-semibold text-[#C8A45D] tabular-nums">
                Step {current.step} of 05 · {current.title}
              </span>
              <span className="text-[11px] text-slate-400">
                Illustrative concept diagram
              </span>
            </div>

            <div className="relative w-full aspect-[16/9] max-h-[290px] my-4">
              <svg
                viewBox="0 0 480 230"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-label={`${current.title} transformation diagram`}
                className="w-full h-full"
              >
                {/* Faint coordinate grid */}
                <path
                  d="M40 50H440M40 110H440M40 170H440M100 30V200M240 30V200M380 30V200"
                  stroke="rgba(255,255,255,0.06)"
                  strokeWidth="1"
                />

                {/* Stage-specific connectors */}
                {activeStep === 1 && (
                  <motion.line
                    x1="90"
                    y1="120"
                    x2="390"
                    y2="120"
                    stroke="#3B82F6"
                    strokeWidth="2"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.7, ease: EDH_EASE }}
                  />
                )}

                {activeStep === 2 && (
                  <motion.path
                    d="M80 176 L160 144 L240 112 L320 84 L400 58"
                    stroke="#C8A45D"
                    strokeWidth="2"
                    strokeDasharray="6 4"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.85, ease: EDH_EASE }}
                  />
                )}

                {activeStep === 3 && (
                  <>
                    {[
                      [125, 72],
                      [355, 72],
                      [125, 166],
                      [355, 166],
                    ].map(([x, y], i) => (
                      <motion.line
                        key={i}
                        x1="240"
                        y1="118"
                        x2={x}
                        y2={y}
                        stroke="#60A5FA"
                        strokeWidth="1.8"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.6, delay: i * 0.08, ease: EDH_EASE }}
                      />
                    ))}
                  </>
                )}

                {activeStep === 4 && (
                  <motion.path
                    d="M70 182 C130 170, 175 142, 240 122 C305 102, 355 72, 410 44"
                    stroke="#C8A45D"
                    strokeWidth="3"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.95, ease: EDH_EASE }}
                  />
                )}

                {/* Animated morphing nodes */}
                {nodes.map((node, i) => (
                  <motion.g
                    key={i}
                    animate={{ x: node.cx, y: node.cy }}
                    transition={{ duration: 0.72, delay: i * 0.04, ease: EDH_EASE }}
                  >
                    <circle
                      r={activeStep === 3 && i === 2 ? 15 : 9}
                      fill={
                        activeStep === 4 && i === 4
                          ? '#C8A45D'
                          : activeStep === 0
                            ? '#334155'
                            : '#2457A7'
                      }
                      stroke={activeStep === 4 ? '#E6C782' : '#93C5FD'}
                      strokeWidth="1.6"
                    />
                    <circle
                      r="3"
                      fill="#FFFFFF"
                    />
                    <text
                      y="24"
                      textAnchor="middle"
                      fill="#E2E8F0"
                      fontSize="10.5"
                      fontWeight="600"
                      fontFamily="Manrope, sans-serif"
                    >
                      {node.label}
                    </text>
                  </motion.g>
                ))}
              </svg>
            </div>

            <p className="text-sm text-slate-300 leading-relaxed pt-3 border-t border-white/10 min-h-[48px]">
              {current.caption}
            </p>
          </div>

          {/* 5 clickable step controls */}
          <div className="lg:col-span-5 divide-y divide-white/10 border-y border-white/10">
            {JOURNEY_STEPS.map((item, idx) => {
              const isActive = idx === activeStep;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveStep(idx);
                    setIsPlaying(false);
                  }}
                  className={`w-full text-left py-4 px-4 flex items-start gap-4 transition-colors cursor-pointer rounded-lg my-1 ${
                    isActive
                      ? 'bg-white/[0.08] text-white'
                      : 'text-slate-400 hover:text-white hover:bg-white/[0.03]'
                  }`}
                >
                  <span
                    className={`text-xs font-semibold tabular-nums mt-0.5 shrink-0 ${
                      isActive ? 'text-[#C8A45D]' : 'text-slate-500'
                    }`}
                  >
                    {item.step}
                  </span>
                  <div className="min-w-0">
                    <p className="font-[var(--font-display)] text-base font-bold leading-snug">
                      {item.title}
                    </p>
                    {isActive && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="h-[2px] w-full bg-white/10 rounded-full mt-2.5 overflow-hidden">
                          <motion.div
                            key={`${activeStep}-${isPlaying}`}
                            initial={{ width: '0%' }}
                            animate={{ width: isPlaying ? '100%' : '100%' }}
                            transition={{ duration: isPlaying ? 3.2 : 0.3, ease: 'linear' }}
                            className="h-full bg-[#C8A45D]"
                          />
                        </div>
                      </motion.div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
