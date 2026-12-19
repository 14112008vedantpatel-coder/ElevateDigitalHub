import { motion } from 'framer-motion';
import { EDH_EASE } from './MotionPrimitives';

export type ServiceVisualKey =
  | 'digital-strategy'
  | 'creative-content'
  | 'meta-ads'
  | 'google-ads'
  | 'microsoft-ads'
  | 'websites-landing-pages'
  | 'seo-local-seo'
  | 'cro-analytics-reporting'
  | 'crm-whatsapp-automation';

interface ServiceVisualProps {
  variant: ServiceVisualKey;
  className?: string;
}

/**
 * Unique, restrained SVG motion visualisations representing each of EDH's 9 core services.
 */
export function ServiceVisual({ variant, className = 'h-32' }: ServiceVisualProps) {
  return (
    <div
      className={`relative w-full rounded-xl bg-[#0E1729] border border-white/10 overflow-hidden flex items-center justify-center ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(60% 60% at 75% 20%, rgba(36, 87, 167, 0.32), transparent 72%)',
        }}
      />

      {variant === 'digital-strategy' && (
        <svg viewBox="0 0 260 110" className="w-full h-full p-4 relative z-10" fill="none" aria-hidden="true">
          <path d="M40 55H220" stroke="rgba(255,255,255,0.14)" strokeWidth="1" strokeDasharray="4 4" />
          <path d="M40 55L100 30L160 72L220 34" stroke="#C8A45D" strokeWidth="1.8" />
          {[
            [40, 55],
            [100, 30],
            [160, 72],
            [220, 34],
          ].map(([cx, cy], i) => (
            <motion.circle
              key={i}
              cx={cx}
              cy={cy}
              r="5.5"
              fill={i === 3 ? '#C8A45D' : '#2457A7'}
              stroke="#FFFFFF"
              strokeWidth="1.2"
              initial={{ scale: 0.7, opacity: 0.6 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.35, ease: EDH_EASE }}
            />
          ))}
        </svg>
      )}

      {variant === 'creative-content' && (
        <svg viewBox="0 0 260 110" className="w-full h-full p-4 relative z-10" fill="none" aria-hidden="true">
          {[
            [62, 55, 22],
            [130, 55, 26],
            [198, 55, 20],
          ].map(([cx, cy, r], i) => (
            <g key={i}>
              <circle cx={cx} cy={cy} r={r} fill="rgba(59,130,246,0.18)" stroke={i === 1 ? '#C8A45D' : '#60A5FA'} strokeWidth="1.4" />
              <circle cx={cx} cy={cy - 4} r="4.5" fill="#FFFFFF" fillOpacity="0.9" />
              <rect x={cx - 10} y={cy + 5} width="20" height="4" rx="2" fill="rgba(255,255,255,0.5)" />
            </g>
          ))}
          <path d="M84 55H104M156 55H178" stroke="#C8A45D" strokeWidth="1.4" />
        </svg>
      )}

      {variant === 'meta-ads' && (
        <svg viewBox="0 0 260 110" className="w-full h-full p-4 relative z-10" fill="none" aria-hidden="true">
          {[42, 30, 18].map((r, i) => (
            <motion.circle
              key={r}
              cx="130"
              cy="55"
              r={r}
              stroke={i === 2 ? '#C8A45D' : 'rgba(96,165,250,0.55)'}
              strokeWidth="1.2"
              strokeDasharray={i === 0 ? '4 4' : undefined}
              initial={{ scale: 0.85, opacity: 0.4 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.45 }}
            />
          ))}
          <circle cx="130" cy="55" r="5" fill="#C8A45D" />
          <circle cx="164" cy="34" r="3" fill="#FFFFFF" />
          <circle cx="96" cy="72" r="3" fill="#60A5FA" />
        </svg>
      )}

      {variant === 'google-ads' && (
        <svg viewBox="0 0 260 110" className="w-full h-full p-4 relative z-10" fill="none" aria-hidden="true">
          <rect x="34" y="18" width="192" height="22" rx="11" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.22)" />
          <circle cx="50" cy="29" r="5" stroke="#C8A45D" strokeWidth="1.5" />
          <line x1="64" y1="29" x2="146" y2="29" stroke="rgba(255,255,255,0.55)" strokeWidth="2.4" strokeLinecap="round" />
          <rect x="34" y="50" width="192" height="20" rx="6" fill="rgba(36,87,167,0.35)" stroke="#C8A45D" strokeWidth="1" />
          <rect x="44" y="57" width="84" height="6" rx="3" fill="#FFFFFF" fillOpacity="0.9" />
          <rect x="192" y="57" width="24" height="6" rx="3" fill="#C8A45D" />
          <rect x="34" y="78" width="150" height="14" rx="5" fill="rgba(255,255,255,0.06)" />
        </svg>
      )}

      {variant === 'microsoft-ads' && (
        <svg viewBox="0 0 260 110" className="w-full h-full p-4 relative z-10" fill="none" aria-hidden="true">
          <rect x="48" y="20" width="164" height="70" rx="8" fill="rgba(255,255,255,0.05)" stroke="rgba(96,165,250,0.4)" />
          <ellipse cx="130" cy="55" rx="46" ry="20" stroke="#60A5FA" strokeWidth="1.2" />
          <ellipse cx="130" cy="55" rx="22" ry="20" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
          <line x1="84" y1="55" x2="176" y2="55" stroke="rgba(255,255,255,0.28)" strokeWidth="1" />
          <circle cx="176" cy="55" r="4" fill="#C8A45D" />
          <circle cx="84" cy="55" r="3" fill="#60A5FA" />
        </svg>
      )}

      {variant === 'websites-landing-pages' && (
        <svg viewBox="0 0 260 110" className="w-full h-full p-4 relative z-10" fill="none" aria-hidden="true">
          <rect x="36" y="18" width="144" height="76" rx="8" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.26)" />
          <rect x="46" y="28" width="52" height="6" rx="3" fill="#C8A45D" />
          <rect x="46" y="42" width="124" height="22" rx="4" fill="rgba(36,87,167,0.4)" />
          <rect x="46" y="72" width="38" height="12" rx="3" fill="rgba(255,255,255,0.16)" />
          <rect x="90" y="72" width="38" height="12" rx="3" fill="rgba(255,255,255,0.16)" />
          <rect x="134" y="72" width="36" height="12" rx="3" fill="rgba(255,255,255,0.16)" />
          {/* Mobile preview screen */}
          <rect x="188" y="34" width="38" height="62" rx="6" fill="#0B1220" stroke="#C8A45D" strokeWidth="1.2" />
          <rect x="195" y="44" width="24" height="16" rx="2" fill="rgba(59,130,246,0.45)" />
          <rect x="195" y="66" width="24" height="4" rx="2" fill="rgba(255,255,255,0.45)" />
          <rect x="195" y="75" width="18" height="4" rx="2" fill="rgba(255,255,255,0.25)" />
        </svg>
      )}

      {variant === 'seo-local-seo' && (
        <svg viewBox="0 0 260 110" className="w-full h-full p-4 relative z-10" fill="none" aria-hidden="true">
          <path d="M36 86H224M36 62H224M36 38H224" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
          <motion.path
            d="M36 82L84 72L130 56L176 38L220 22"
            stroke="#C8A45D"
            strokeWidth="2.4"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: EDH_EASE }}
          />
          <circle cx="220" cy="22" r="5" fill="#C8A45D" />
          <circle cx="130" cy="56" r="4" fill="#3B82F6" stroke="#FFFFFF" strokeWidth="1" />
        </svg>
      )}

      {variant === 'cro-analytics-reporting' && (
        <svg viewBox="0 0 260 110" className="w-full h-full p-4 relative z-10" fill="none" aria-hidden="true">
          {[28, 42, 36, 56, 48, 66, 78].map((h, i) => (
            <motion.rect
              key={i}
              x={42 + i * 26}
              y={90 - h}
              width="16"
              height={h}
              rx="3"
              fill={i >= 5 ? '#C8A45D' : '#3B82F6'}
              fillOpacity={i >= 5 ? 0.95 : 0.72}
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
              style={{ transformOrigin: 'bottom' }}
              transition={{ delay: i * 0.06, duration: 0.45, ease: EDH_EASE }}
            />
          ))}
        </svg>
      )}

      {variant === 'crm-whatsapp-automation' && (
        <svg viewBox="0 0 260 110" className="w-full h-full p-4 relative z-10" fill="none" aria-hidden="true">
          <path d="M52 55H104M104 55C130 55 130 30 156 30H204M104 55C130 55 130 80 156 80H204" stroke="#60A5FA" strokeWidth="1.6" />
          <rect x="34" y="42" width="24" height="26" rx="6" fill="#2457A7" stroke="#FFFFFF" strokeWidth="1.1" />
          <circle cx="104" cy="55" r="9" fill="#C8A45D" />
          <rect x="196" y="18" width="28" height="24" rx="6" fill="rgba(59,130,246,0.35)" stroke="#93C5FD" />
          <rect x="196" y="68" width="28" height="24" rx="6" fill="rgba(200,164,93,0.28)" stroke="#C8A45D" />
        </svg>
      )}
    </div>
  );
}
