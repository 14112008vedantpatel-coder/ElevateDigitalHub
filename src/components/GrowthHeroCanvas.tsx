import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BarChart3,
  Compass,
  Globe2,
  Layers,
  Megaphone,
  MessageSquare,
  Sparkles,
  Target,
  TrendingUp,
} from 'lucide-react';
import { EDH_EASE } from './MotionPrimitives';

const ECOSYSTEM_NODES = [
  { id: 'strategy', label: 'Business Strategy', desc: 'Roadmaps shaped around your actual market and goals.', x: 18, y: 18, icon: Compass },
  { id: 'marketing', label: 'Digital Marketing', desc: 'Coordinated campaigns across search, social, and content.', x: 82, y: 18, icon: Megaphone },
  { id: 'audience', label: 'Audience Reach', desc: 'Reaching high-intent decision-makers across target regions.', x: 12, y: 50, icon: Globe2 },
  { id: 'website', label: 'Website Presence', desc: 'Fast, credible pages built to explain value and capture leads.', x: 88, y: 50, icon: Layers },
  { id: 'leads', label: 'Lead Generation', desc: 'Structured RFQ, quote, booking, and consultation funnels.', x: 18, y: 82, icon: Target },
  { id: 'engagement', label: 'Customer Engagement', desc: 'Timely WhatsApp, CRM, and retention communication.', x: 82, y: 82, icon: MessageSquare },
  { id: 'analytics', label: 'Business Analytics', desc: 'Clear attribution from spend and traffic to enquiries.', x: 50, y: 12, icon: BarChart3 },
  { id: 'opportunities', label: 'Growth Opportunities', desc: 'Monthly optimisation turning insight into next actions.', x: 50, y: 88, icon: TrendingUp },
] as const;

const FUNNEL_STAGES = [
  { label: 'Discovery', width: '100%' },
  { label: 'Website Visit', width: '78%' },
  { label: 'Enquiry', width: '56%' },
  { label: 'Qualified Lead', width: '38%' },
  { label: 'Opportunity', width: '24%' },
] as const;

const TRAFFIC_BARS = [26, 34, 31, 44, 52, 49, 63, 72, 68, 84, 92, 98];

/**
 * Interactive Hero Business-Growth Visual Experience.
 * Switches smoothly between:
 * 1. Connected Business-Growth Ecosystem Map (8 animated nodes orbiting central Business Hub)
 * 2. Illustrative Growth Intelligence Snapshot (sample curve, funnel, traffic bars, connected channels)
 * Clearly notes all charts are illustrative visualisations only — no invented EDH metrics.
 */
export function GrowthHeroCanvas() {
  const [view, setView] = useState<'ecosystem' | 'snapshot'>('ecosystem');
  const [activeNodeId, setActiveNodeId] = useState<string>('strategy');

  const activeNode =
    ECOSYSTEM_NODES.find((n) => n.id === activeNodeId) ?? ECOSYSTEM_NODES[0];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, delay: 0.14, ease: EDH_EASE }}
      className="relative w-full h-full min-h-[410px] sm:min-h-[455px] rounded-2xl bg-[#0B1220] text-white border border-white/12 shadow-[0_28px_70px_rgba(11,18,32,0.28)] overflow-hidden flex flex-col justify-between edh-grid-dark"
    >
      {/* Subtle atmospheric glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(55% 50% at 50% 45%, rgba(36, 87, 167, 0.34), transparent 72%), radial-gradient(35% 35% at 88% 12%, rgba(200, 164, 93, 0.16), transparent 68%)',
        }}
      />

      {/* Top segmented switcher */}
      <div className="relative z-10 px-4 sm:px-5 pt-4 sm:pt-5 pb-3 border-b border-white/10 flex flex-wrap items-center justify-between gap-2.5">
        <p className="text-[11px] font-semibold tracking-wide text-[#C8A45D]">
          Digital Growth Architecture
        </p>

        <div
          role="tablist"
          aria-label="Growth visual view"
          className="inline-flex items-center p-0.5 rounded-lg bg-white/[0.06] border border-white/10 shrink-0"
        >
          <button
            type="button"
            role="tab"
            aria-selected={view === 'ecosystem'}
            onClick={() => setView('ecosystem')}
            className={`px-3 py-1.5 text-[11px] font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
              view === 'ecosystem'
                ? 'bg-white text-[#101827]'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            Ecosystem
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={view === 'snapshot'}
            onClick={() => setView('snapshot')}
            className={`px-3 py-1.5 text-[11px] font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
              view === 'snapshot'
                ? 'bg-white text-[#101827]'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            Growth View
          </button>
        </div>
      </div>

      {/* Main animated canvas */}
      <div className="relative z-10 flex-1 flex flex-col justify-center px-4 sm:px-6 py-4">
        <AnimatePresence mode="wait">
          {view === 'ecosystem' ? (
            <motion.div
              key="ecosystem"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.28, ease: EDH_EASE }}
              className="flex flex-col h-full justify-between gap-4"
            >
              {/* Connected 8-node interactive ecosystem map */}
              <div className="relative w-full aspect-[4/3] min-h-[240px] sm:min-h-0 max-h-[310px] mx-auto">
                <svg
                  viewBox="0 0 100 100"
                  preserveAspectRatio="xMidYMid meet"
                  fill="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 w-full h-full"
                >
                  {/* Concentric precision rings */}
                  <circle
                    cx="50"
                    cy="50"
                    r="37"
                    stroke="rgba(255,255,255,0.08)"
                    strokeWidth="0.35"
                    strokeDasharray="1.5 1.8"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="23"
                    stroke="rgba(59,130,246,0.22)"
                    strokeWidth="0.4"
                  />

                  {/* Animated connecting bezier paths from central hub to all 8 nodes */}
                  {ECOSYSTEM_NODES.map((node, i) => {
                    const isActive = node.id === activeNodeId;
                    const midX = (50 + node.x) / 2;
                    const midY = (50 + node.y) / 2;
                    return (
                      <g key={node.id}>
                        <path
                          d={`M 50 50 Q ${midX} ${node.y} ${node.x} ${node.y}`}
                          stroke={isActive ? '#C8A45D' : 'rgba(96,165,250,0.34)'}
                          strokeWidth={isActive ? '0.75' : '0.42'}
                          strokeLinecap="round"
                        />
                        {/* Gentle travelling light pulse along active & alternating paths */}
                        <motion.circle
                          r={isActive ? '1.25' : '0.7'}
                          fill={isActive ? '#E6C782' : '#60A5FA'}
                          initial={{ cx: 50, cy: 50, opacity: 0 }}
                          animate={{
                            cx: [50, midX, node.x],
                            cy: [50, (midY + node.y) / 2, node.y],
                            opacity: [0, 1, 0],
                          }}
                          transition={{
                            duration: isActive ? 1.8 : 2.8,
                            repeat: Infinity,
                            delay: i * 0.25,
                            ease: 'easeInOut',
                          }}
                        />
                      </g>
                    );
                  })}
                </svg>

                {/* Central Business Core Hub */}
                <div
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center justify-center w-[70px] h-[70px] sm:w-22 sm:h-22 rounded-2xl bg-white p-1.5 shadow-[0_0_40px_rgba(36,87,167,0.45)] border border-white/40"
                >
                  <img
                    src="/assets/aistudio/image_a5f88897.png"
                    alt="Central Elevate Digital Hub"
                    className="w-9 h-9 sm:w-12 sm:h-12 object-contain rounded-lg"
                  />
                  <span className="text-[7.5px] sm:text-[9px] font-bold tracking-wider text-[#101827] mt-0.5 leading-none text-center">
                    YOUR BUSINESS
                  </span>
                </div>

                {/* 8 Surrounding Connected Growth Nodes */}
                {ECOSYSTEM_NODES.map((node) => {
                  const Icon = node.icon;
                  const isActive = node.id === activeNodeId;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onMouseEnter={() => setActiveNodeId(node.id)}
                      onFocus={() => setActiveNodeId(node.id)}
                      onClick={() => setActiveNodeId(node.id)}
                      aria-label={node.label}
                      style={{ left: `${node.x}%`, top: `${node.y}%` }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 z-10 inline-flex items-center gap-1.5 p-2 sm:px-2.5 sm:py-1.5 rounded-lg border text-[10.5px] font-semibold transition-all duration-200 cursor-pointer whitespace-nowrap ${
                        isActive
                          ? 'bg-[#2457A7] border-[#C8A45D] text-white shadow-[0_0_20px_rgba(200,164,93,0.28)] scale-105'
                          : 'bg-[#101C33]/95 border-white/15 text-slate-200 hover:border-[#60A5FA]/70'
                      }`}
                    >
                      <Icon
                        className={`w-3.5 h-3.5 sm:w-3 sm:h-3 shrink-0 ${
                          isActive ? 'text-[#E6C782]' : 'text-[#60A5FA]'
                        }`}
                        aria-hidden="true"
                      />
                      <span className="hidden sm:inline">{node.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Active node caption */}
              <div className="rounded-xl bg-white/[0.05] border border-white/10 px-4 py-3 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-white">
                    {activeNode.label}
                  </p>
                  <p className="text-[11.5px] text-slate-300 leading-snug mt-0.5">
                    {activeNode.desc}
                  </p>
                </div>
                <Sparkles className="w-4 h-4 text-[#C8A45D] shrink-0" aria-hidden="true" />
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="snapshot"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: EDH_EASE }}
              className="space-y-4"
            >
              {/* Upward Growth Curve (Illustrative Sample Only) */}
              <div className="rounded-xl bg-white/[0.04] border border-white/10 p-4">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <p className="text-xs font-semibold text-white">
                    Illustrative Growth Trajectory
                  </p>
                  <span className="text-[10.5px] font-medium text-[#C8A45D]">
                    Sample trend curve
                  </span>
                </div>
                <svg
                  viewBox="0 0 360 110"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-label="Illustrative upward business growth curve"
                  className="w-full h-24"
                >
                  <defs>
                    <linearGradient id="edhGrowthArea" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.4" />
                      <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M10 92H350M10 62H350M10 32H350"
                    stroke="rgba(255,255,255,0.08)"
                    strokeWidth="1"
                  />
                  <motion.path
                    d="M10 88 C65 82, 95 72, 140 62 C185 52, 215 58, 255 38 C295 19, 322 22, 350 12 L350 96 L10 96 Z"
                    fill="url(#edhGrowthArea)"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.7, ease: EDH_EASE }}
                  />
                  <motion.path
                    d="M10 88 C65 82, 95 72, 140 62 C185 52, 215 58, 255 38 C295 19, 322 22, 350 12"
                    stroke="#C8A45D"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.15, ease: EDH_EASE }}
                  />
                  <motion.circle
                    cx="350"
                    cy="12"
                    r="4"
                    fill="#E6C782"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 1.05, duration: 0.25 }}
                  />
                </svg>
              </div>

              {/* Website Traffic Visual + Lead-Generation Funnel */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="rounded-xl bg-white/[0.04] border border-white/10 p-3.5">
                  <p className="text-[11px] font-semibold text-white mb-2.5">
                    Website Traffic Flow
                  </p>
                  <div className="h-20 flex items-end gap-1.5">
                    {TRAFFIC_BARS.map((height, idx) => (
                      <motion.span
                        key={idx}
                        initial={{ scaleY: 0 }}
                        animate={{ scaleY: 1 }}
                        transition={{
                          duration: 0.45,
                          delay: idx * 0.035,
                          ease: EDH_EASE,
                        }}
                        style={{ height: `${height}%`, transformOrigin: 'bottom' }}
                        className={`flex-1 rounded-t-sm ${
                          idx >= 9 ? 'bg-[#C8A45D]' : 'bg-[#3B82F6]/75'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <div className="rounded-xl bg-white/[0.04] border border-white/10 p-3.5">
                  <p className="text-[11px] font-semibold text-white mb-2">
                    Lead Generation Funnel
                  </p>
                  <div className="space-y-1.5">
                    {FUNNEL_STAGES.map((stage, idx) => (
                      <div key={stage.label} className="space-y-0.5">
                        <div className="flex justify-between text-[10px] text-slate-300">
                          <span>{stage.label}</span>
                        </div>
                        <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: stage.width }}
                            transition={{
                              duration: 0.55,
                              delay: 0.1 + idx * 0.07,
                              ease: EDH_EASE,
                            }}
                            className={`h-full rounded-full ${
                              idx === FUNNEL_STAGES.length - 1
                                ? 'bg-[#C8A45D]'
                                : 'bg-[#3B82F6]'
                            }`}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Connected Channels */}
              <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-[10.5px] text-slate-300">
                <span className="font-semibold text-white">Connected Channels:</span>
                <span>SEO · Meta Ads · Google Ads · Microsoft Ads · CRM</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Transparent honest caption */}
      <div className="relative z-10 px-4 sm:px-5 py-3 border-t border-white/10 bg-black/20 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400">
        <span>Illustrative visualisation only — not actual client metrics</span>
        <span className="text-[#C8A45D] font-medium whitespace-nowrap hidden sm:inline">
          20 Sectors · 9 Services
        </span>
      </div>
    </motion.div>
  );
}
