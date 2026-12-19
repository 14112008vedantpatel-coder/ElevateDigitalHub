import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SITE_CONFIG } from '../data/config';
import { EDH_EASE } from './MotionPrimitives';

const SESSION_KEY = 'edh_brand_intro_seen';
const BRAND_WORDS = ['ELEVATE', 'DIGITAL', 'HUB'];

/**
 * Cinematic session-based opening brand introduction (~2.8s).
 * Scene 1: Dark navy ambient light + official EDH logo reveal.
 * Scene 2: Letter-by-letter reveal of ELEVATE DIGITAL HUB.
 * Scene 3: Official tagline gentle fade + upward glide.
 * Scene 4: Luminous diagonal light sweep + smooth dissolve into homepage.
 */
export function BrandIntro() {
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) return false;
      return window.sessionStorage.getItem(SESSION_KEY) !== '1';
    } catch {
      return false;
    }
  });

  const [sweeping, setSweeping] = useState(false);

  const dismiss = () => {
    try {
      window.sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // ignore storage restrictions
    }
    setVisible(false);
  };

  useEffect(() => {
    if (!visible) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const sweepTimer = window.setTimeout(() => {
      setSweeping(true);
    }, 2050);

    const endTimer = window.setTimeout(() => {
      dismiss();
    }, 2750);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.clearTimeout(sweepTimer);
      window.clearTimeout(endTimer);
    };
  }, [visible]);

  let charCounter = 0;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Elevate Digital Hub brand introduction"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.55, ease: EDH_EASE }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#060C18] text-white overflow-hidden px-5 sm:px-6"
        >
          {/* Ambient dark navy/blue drifting light fields */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1.12 }}
            transition={{ duration: 2.6, ease: 'easeOut' }}
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                'radial-gradient(50% 45% at 50% 42%, rgba(36, 87, 167, 0.38), transparent 72%), radial-gradient(35% 35% at 22% 78%, rgba(200, 164, 93, 0.16), transparent 70%), radial-gradient(35% 35% at 80% 22%, rgba(59, 130, 246, 0.22), transparent 70%)',
            }}
          />

          {/* Subtle architectural grid */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 edh-grid-dark opacity-50"
          />

          {/* Scene 1: Official EDH logo reveal inside precision orbital ring */}
          <div className="relative z-10 flex flex-col items-center text-center max-w-full">
            <div className="relative w-24 h-24 sm:w-32 sm:h-32 flex items-center justify-center mb-6 sm:mb-7">
              <svg
                viewBox="0 0 140 140"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 w-full h-full"
              >
                <motion.circle
                  cx="70"
                  cy="70"
                  r="64"
                  stroke="rgba(200,164,93,0.65)"
                  strokeWidth="1.25"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, rotate: -90 }}
                  animate={{ pathLength: 1, rotate: 0 }}
                  transition={{ duration: 0.9, ease: EDH_EASE }}
                  style={{ transformOrigin: '70px 70px' }}
                />
                <motion.circle
                  cx="70"
                  cy="70"
                  r="57"
                  stroke="rgba(59,130,246,0.35)"
                  strokeWidth="1"
                  strokeDasharray="3 5"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.7, delay: 0.15, ease: EDH_EASE }}
                  style={{ transformOrigin: '70px 70px' }}
                />
              </svg>

              <motion.div
                initial={{ opacity: 0, scale: 0.72 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, ease: EDH_EASE }}
                className="w-[72px] h-[72px] sm:w-24 sm:h-24 rounded-2xl bg-white p-1.5 shadow-[0_18px_50px_rgba(36,87,167,0.45)] overflow-hidden"
              >
                <img
                  src="/assets/aistudio/image_a5f88897.png"
                  alt="Elevate Digital Hub logo"
                  className="w-full h-full object-contain rounded-xl"
                />
              </motion.div>
            </div>

            {/* Scene 2: Letter-by-letter reveal of ELEVATE DIGITAL HUB (grouped per word so words never break mid-word on narrow phones) */}
            <h2
              aria-label="ELEVATE DIGITAL HUB"
              className="font-[var(--font-display)] text-[22px] sm:text-4xl md:text-[42px] font-extrabold tracking-[0.12em] sm:tracking-[0.2em] text-white flex flex-wrap items-center justify-center gap-x-2.5 sm:gap-x-3.5 gap-y-1 leading-tight"
            >
              {BRAND_WORDS.map((word) => (
                <span key={word} className="inline-flex items-center whitespace-nowrap">
                  {word.split('').map((char) => {
                    const idx = charCounter++;
                    return (
                      <motion.span
                        key={`${word}-${idx}`}
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.42,
                          delay: 0.55 + idx * 0.028,
                          ease: EDH_EASE,
                        }}
                        className="inline-block"
                      >
                        {char}
                      </motion.span>
                    );
                  })}
                </span>
              ))}
            </h2>

            {/* Gold hairline divider expanding cleanly */}
            <motion.div
              aria-hidden="true"
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.65, delay: 1.1, ease: EDH_EASE }}
              className="w-28 sm:w-40 h-[1.5px] bg-gradient-to-r from-transparent via-[#C8A45D] to-transparent my-5 origin-center"
            />

            {/* Scene 3: Exact official tagline */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 1.28, ease: EDH_EASE }}
              className="text-sm sm:text-base md:text-lg font-medium text-slate-200 tracking-wide max-w-md px-1"
            >
              {SITE_CONFIG.tagline}
            </motion.p>
          </div>

          {/* Scene 4: Luminous diagonal light sweep transitioning into homepage */}
          {sweeping && (
            <motion.div
              aria-hidden="true"
              initial={{ x: '-120%', opacity: 0 }}
              animate={{ x: '130%', opacity: [0, 0.75, 0] }}
              transition={{ duration: 0.75, ease: EDH_EASE }}
              className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent z-20"
            />
          )}

          {/* Respectful skip button */}
          <button
            type="button"
            onClick={dismiss}
            className="absolute bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-5 sm:bottom-6 sm:right-6 z-30 px-4 py-2 text-xs font-medium text-slate-300 hover:text-white border border-white/15 hover:border-white/40 rounded-full transition-colors cursor-pointer"
          >
            Skip intro
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
