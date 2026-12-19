import { motion, useScroll, useSpring } from 'framer-motion';
import type { ReactNode } from 'react';

export const EDH_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
}

/**
 * Restrained compositor-only scroll reveal transition.
 * Honors prefers-reduced-motion via root MotionConfig.
 */
export function Reveal({ children, className = '', delay = 0, yOffset = 18 }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.5, delay, ease: EDH_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerContainerProps {
  children: ReactNode;
  className?: string;
  staggerDelay?: number;
  delayChildren?: number;
}

/**
 * Orchestrates staggered entrance for grids and editorial card collections.
 */
export function StaggerContainer({
  children,
  className = '',
  staggerDelay = 0.06,
  delayChildren = 0.04,
}: StaggerContainerProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.06 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: staggerDelay,
            delayChildren,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerItemProps {
  children: ReactNode;
  className?: string;
  yOffset?: number;
}

export function StaggerItem({ children, className = '', yOffset = 16 }: StaggerItemProps) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: yOffset },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.45, ease: EDH_EASE },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface HeroRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
}

/**
 * Immediate mount reveal for above-the-fold hero elements so content is never stuck hidden.
 */
export function HeroReveal({
  children,
  className = '',
  delay = 0,
  yOffset = 18,
}: HeroRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay, ease: EDH_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Subtle hairline reading progress bar pinned cleanly to the top edge of the viewport.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 34,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-[#2457A7] via-[#3B82F6] to-[#C8A45D] origin-left z-[55] pointer-events-none"
    />
  );
}

interface PageIntroBannerProps {
  eyebrow: string;
  title: string;
  description: string;
  children?: ReactNode;
  compact?: boolean;
}

/**
 * Shared international-agency dark navy hero banner for internal pages
 * with subtle animated architectural accents and crisp typography reveal.
 */
export function PageIntroBanner({
  eyebrow,
  title,
  description,
  children,
  compact = false,
}: PageIntroBannerProps) {
  return (
    <section
      className={`relative bg-[#101827] text-white overflow-hidden border-b border-white/10 edh-grid-dark ${
        compact ? 'py-14 sm:py-16' : 'py-16 sm:py-22'
      }`}
    >
      {/* Restrained atmospheric glow + geometric line accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 edh-dark-wash"
      />
      <svg
        viewBox="0 0 600 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="pointer-events-none hidden sm:block absolute -right-16 -top-12 w-[480px] h-[340px] opacity-25"
      >
        <circle
          cx="420"
          cy="140"
          r="150"
          stroke="rgba(200,164,93,0.45)"
          strokeWidth="1"
          strokeDasharray="4 6"
          className="edh-spin-slow"
          style={{ transformOrigin: '420px 140px' }}
        />
        <circle cx="420" cy="140" r="95" stroke="rgba(59,130,246,0.5)" strokeWidth="1" />
        <path d="M120 330L310 180L420 220L580 55" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" />
        <circle cx="310" cy="180" r="3.5" fill="#C8A45D" />
        <circle cx="420" cy="220" r="3.5" fill="#3B82F6" />
      </svg>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <HeroReveal delay={0.02} yOffset={12}>
          <p className="text-xs font-semibold tracking-wide text-[#C8A45D] mb-3">
            {eyebrow}
          </p>
        </HeroReveal>
        <HeroReveal delay={0.08} yOffset={16}>
          <h1 className="font-[var(--font-display)] text-3xl sm:text-5xl font-bold tracking-tight leading-[1.08] max-w-3xl">
            {title}
          </h1>
        </HeroReveal>
        <HeroReveal delay={0.14} yOffset={14}>
          <p className="mt-4 text-[15.5px] sm:text-[17px] text-slate-300 leading-relaxed max-w-2xl">
            {description}
          </p>
        </HeroReveal>
        {children && (
          <HeroReveal delay={0.2} yOffset={12}>
            {children}
          </HeroReveal>
        )}
      </div>
    </section>
  );
}
