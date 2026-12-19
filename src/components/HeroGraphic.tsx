import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { EDH_EASE } from './MotionPrimitives';

const APPROACH_NODES = [
  {
    step: '01',
    title: 'Understand the Business',
    detail: 'Model, market & buyer decision cycle',
  },
  {
    step: '02',
    title: 'Identify the Challenges',
    detail: 'Visibility, lead quality & follow-up gaps',
  },
  {
    step: '03',
    title: 'Create the Strategy',
    detail: 'Tailored channel & conversion roadmap',
  },
  {
    step: '04',
    title: 'Deliver Digital Solutions',
    detail: 'Websites, SEO, paid ads & automation',
  },
  {
    step: '05',
    title: 'Optimise Growth',
    detail: 'Tracking, reporting & continuous refinement',
  },
] as const;

/**
 * Architectural hero visual representing Elevate Digital Hub's official five-stage approach:
 * Understand the Business -> Identify the Challenges -> Create the Strategy ->
 * Deliver Digital Solutions -> Optimise Growth.
 */
export function HeroGraphic() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % APPROACH_NODES.length);
    }, 2800);
    return () => window.clearInterval(id);
  }, [paused]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.16, ease: EDH_EASE }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative w-full h-full min-h-[420px] rounded-2xl bg-[#101827] text-white p-7 sm:p-9 overflow-hidden flex flex-col justify-between edh-grid-dark border border-white/10 shadow-[0_24px_60px_rgba(16,24,39,0.22)]"
    >
      {/* Subtle atmospheric glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 edh-dark-wash"
      />

      {/* Refined animated architectural SVG motif */}
      <svg
        viewBox="0 0 480 420"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-10 w-[340px] h-[300px] opacity-40"
      >
        <motion.path
          d="M40 360L200 200L280 260L440 80"
          stroke="#C8A45D"
          strokeWidth="1.5"
          initial={{ pathLength: 0, opacity: 0.3 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.4, delay: 0.25, ease: EDH_EASE }}
        />
        <motion.path
          d="M120 380L250 240L320 290L460 130"
          stroke="#3B82F6"
          strokeWidth="1.2"
          strokeDasharray="4 4"
          initial={{ pathLength: 0, opacity: 0.25 }}
          animate={{ pathLength: 1, opacity: 0.85 }}
          transition={{ duration: 1.6, delay: 0.4, ease: EDH_EASE }}
        />
        <circle
          cx="385"
          cy="85"
          r="66"
          stroke="rgba(255,255,255,0.12)"
          strokeWidth="1"
          strokeDasharray="4 5"
          className="edh-spin-slow"
          style={{ transformOrigin: '385px 85px' }}
        />
        <circle cx="440" cy="80" r="5" fill="#C8A45D" />
        <circle cx="200" cy="200" r="4" stroke="#FFFFFF" strokeWidth="1.2" fill="#101827" />
        <circle cx="280" cy="260" r="4" stroke="#3B82F6" strokeWidth="1.4" fill="#101827" />
      </svg>

      <div className="relative z-10">
        <p className="text-xs font-semibold tracking-wide text-[#C8A45D] mb-2">
          Our Tailored Growth Approach
        </p>
        <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
          We never apply a generic template. Every engagement starts with understanding your business before recommending channels or packages.
        </p>
      </div>

      <ol className="relative z-10 my-7 divide-y divide-white/10 border-y border-white/10">
        {APPROACH_NODES.map((node, index) => {
          const isActive = index === activeIndex;
          return (
            <li
              key={node.step}
              onMouseEnter={() => setActiveIndex(index)}
              onFocus={() => setActiveIndex(index)}
              tabIndex={0}
              className="relative flex items-center justify-between gap-4 py-3.5 cursor-default outline-none focus-visible:ring-1 focus-visible:ring-[#C8A45D] rounded-sm px-2 -mx-2 transition-colors"
            >
              {isActive && (
                <motion.span
                  layoutId="hero-approach-highlight"
                  transition={{ duration: 0.28, ease: EDH_EASE }}
                  aria-hidden="true"
                  className="absolute inset-0 bg-white/[0.06] rounded-md pointer-events-none"
                />
              )}
              <div className="relative z-10 flex items-baseline gap-3.5 min-w-0">
                <span
                  className={`text-xs font-semibold tabular-nums shrink-0 transition-colors ${
                    isActive ? 'text-[#C8A45D]' : 'text-slate-400'
                  }`}
                >
                  {node.step}
                </span>
                <span
                  className={`text-[14.5px] font-semibold transition-colors whitespace-nowrap ${
                    isActive ? 'text-white' : 'text-slate-200'
                  }`}
                >
                  {node.title}
                </span>
              </div>
              <span
                className={`relative z-10 text-[11.5px] text-right hidden sm:block transition-colors ${
                  isActive ? 'text-slate-200' : 'text-slate-400'
                }`}
              >
                {node.detail}
              </span>
            </li>
          );
        })}
      </ol>

      <div className="relative z-10 flex items-center justify-between gap-3 text-xs text-slate-300 pt-1">
        <span>20 sectors covered</span>
        <span aria-hidden="true" className="text-white/25">·</span>
        <span>9 core services</span>
        <span aria-hidden="true" className="text-white/25">·</span>
        <span>Gujarat-first, pan-India</span>
      </div>
    </motion.div>
  );
}
