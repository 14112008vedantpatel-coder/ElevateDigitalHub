import { useEffect, useState, type ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, Mail, MessageCircle, Phone } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { Navbar } from './Navbar';
import { FloatingWhatsApp } from './FloatingWhatsApp';
import { ScrollProgressBar, EDH_EASE } from './MotionPrimitives';
import { SITE_CONFIG, buildWhatsAppUrl } from '../data/config';
import { PRIORITY_SECTORS } from '../data/sectors';

interface LayoutProps {
  children: ReactNode;
}

const FOOTER_SERVICES = [
  { label: 'Digital Marketing', to: '/services#digital-strategy' },
  { label: 'Social Media Management', to: '/services#creative-content' },
  { label: 'Meta Advertising', to: '/services#meta-ads' },
  { label: 'Google Advertising', to: '/services#google-ads' },
  { label: 'Microsoft Advertising', to: '/services#microsoft-ads' },
  { label: 'Website Design & Development', to: '/services#websites-landing-pages' },
  { label: 'Search Engine Optimisation', to: '/services#seo-local-seo' },
  { label: 'Data Analytics', to: '/services#cro-analytics-reporting' },
  { label: 'AI Solutions & Automation', to: '/services#crm-whatsapp-automation' },
] as const;

export function Layout({ children }: LayoutProps) {
  const { pathname, hash } = useLocation();
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Smoothly scroll to hash anchors (e.g. Services dropdown links), otherwise scroll to top
  useEffect(() => {
    if (hash) {
      const targetId = hash.slice(1);
      const timer = window.setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 80);
      return () => window.clearTimeout(timer);
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname, hash]);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 460);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const whatsappUrl = buildWhatsAppUrl(
    'Hello Elevate Digital Hub, I would like to discuss a digital growth consultation for my business.'
  );

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#101827]">
      <ScrollProgressBar />

      {/* Skip to main content link for keyboard accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[80] focus:px-4 focus:py-2 focus:bg-[#101827] focus:text-white focus:rounded-md"
      >
        Skip to main content
      </a>

      <Navbar />

      {/* Main Content */}
      <main id="main-content" className="flex-1 pb-[72px] lg:pb-0">
        {children}
      </main>

      {/* Quiet Corporate Navy Footer */}
      <footer className="relative bg-[#0B111D] text-white border-t border-white/10 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 edh-dark-wash opacity-60"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 pt-16 pb-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
            {/* Brand summary & official contact details */}
            <div className="lg:col-span-4 space-y-5">
              <Link to="/" className="inline-block">
                <BrandMark inverted />
              </Link>
              <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
                <span className="text-white font-medium">{SITE_CONFIG.tagline}</span>{' '}
                A multi-industry digital growth agency helping businesses across Gujarat and India build practical, measurable digital systems.
              </p>

              <div className="space-y-2.5 pt-1 text-sm">
                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  className="flex items-center gap-2.5 text-slate-200 hover:text-[#C8A45D] transition-colors w-fit"
                >
                  <Phone className="w-4 h-4 text-[#C8A45D] shrink-0" aria-hidden="true" />
                  <span className="tabular-nums font-medium">{SITE_CONFIG.contact.phoneDisplay}</span>
                </a>
                <a
                  href={SITE_CONFIG.contact.emailHref}
                  className="flex items-center gap-2.5 text-slate-200 hover:text-[#C8A45D] transition-colors break-all w-fit"
                >
                  <Mail className="w-4 h-4 text-[#C8A45D] shrink-0" aria-hidden="true" />
                  <span>{SITE_CONFIG.contact.email}</span>
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-slate-200 hover:text-[#C8A45D] transition-colors w-fit"
                >
                  <MessageCircle className="w-4 h-4 text-[#C8A45D] shrink-0" aria-hidden="true" />
                  <span>WhatsApp Consultation</span>
                </a>
              </div>
              <p className="text-xs text-slate-400">
                {SITE_CONFIG.contact.serviceArea}
              </p>
            </div>

            {/* Services (All 9) */}
            <div className="lg:col-span-3 space-y-3">
              <h3 className="font-[var(--font-display)] text-sm font-semibold text-white">
                Services
              </h3>
              <ul className="space-y-2 text-sm text-slate-300">
                {FOOTER_SERVICES.map((service) => (
                  <li key={service.label}>
                    <Link
                      to={service.to}
                      className="hover:text-[#C8A45D] transition-colors"
                    >
                      {service.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Priority Businesses */}
            <div className="lg:col-span-3 space-y-3">
              <h3 className="font-[var(--font-display)] text-sm font-semibold text-white">
                Priority Businesses
              </h3>
              <ul className="space-y-2 text-sm text-slate-300">
                {PRIORITY_SECTORS.map((s) => (
                  <li key={s.slug}>
                    <Link
                      to={`/industries/${s.slug}`}
                      className="hover:text-[#C8A45D] transition-colors"
                    >
                      {s.name}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    to="/industries"
                    className="text-[#C8A45D] hover:underline font-medium inline-block pt-1"
                  >
                    Explore all 20 sectors
                  </Link>
                </li>
              </ul>
            </div>

            {/* Quick Navigation */}
            <div className="lg:col-span-2 space-y-3">
              <h3 className="font-[var(--font-display)] text-sm font-semibold text-white">
                Quick Links
              </h3>
              <ul className="space-y-2 text-sm text-slate-300">
                <li>
                  <Link to="/" className="hover:text-[#C8A45D] transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="hover:text-[#C8A45D] transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link to="/packages" className="hover:text-[#C8A45D] transition-colors">
                    Packages & Pricing
                  </Link>
                </li>
                <li>
                  <Link to="/case-studies" className="hover:text-[#C8A45D] transition-colors">
                    Our Work
                  </Link>
                </li>
                <li>
                  <Link to="/process" className="hover:text-[#C8A45D] transition-colors">
                    Our Process
                  </Link>
                </li>
                <li>
                  <Link to="/faq" className="hover:text-[#C8A45D] transition-colors">
                    FAQ
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-[#C8A45D] transition-colors">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-400">
            <p>
              © {new Date().getFullYear()} {SITE_CONFIG.brandName} ({SITE_CONFIG.shortName}). All rights reserved.
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <Link to="/privacy" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms" className="hover:text-white transition-colors">
                Terms & Disclaimers
              </Link>
            </div>
          </div>
        </div>
      </footer>

      {/* Mobile compact sticky action bar (height ~56px, well under 15% mobile cap) */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-sm border-t border-slate-200 px-2.5 sm:px-3 py-2 flex items-center gap-1.5 sm:gap-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
        <a
          href={SITE_CONFIG.contact.phoneHref}
          aria-label={`Call ${SITE_CONFIG.contact.phoneDisplay}`}
          className="inline-flex items-center justify-center gap-1 sm:gap-1.5 h-10 px-2.5 sm:px-3 text-[11px] sm:text-xs font-semibold text-[#101827] bg-[#F3F6FA] rounded-lg whitespace-nowrap shrink-0"
        >
          <Phone className="w-3.5 h-3.5 text-[#2457A7] shrink-0" aria-hidden="true" />
          Call
        </a>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 min-w-0 inline-flex items-center justify-center gap-1 sm:gap-1.5 h-10 px-2 text-[11px] sm:text-xs font-semibold text-white bg-[#1f9d55] rounded-lg whitespace-nowrap"
        >
          <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          WhatsApp
        </a>
        <Link
          to="/contact"
          className="flex-[1.3] min-w-0 inline-flex items-center justify-center h-10 px-2 text-[11px] sm:text-xs font-semibold text-white bg-[#101827] rounded-lg whitespace-nowrap"
        >
          Free Consultation
        </Link>
      </div>

      {/* Desktop floating WhatsApp button */}
      <FloatingWhatsApp />

      {/* Desktop Back to top button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.22, ease: EDH_EASE }}
            className="hidden lg:inline-flex fixed bottom-6 right-6 z-40 w-11 h-11 items-center justify-center rounded-full bg-white text-[#101827] border border-slate-200 shadow-[0_8px_24px_rgba(16,24,39,0.12)] hover:bg-[#101827] hover:text-white hover:border-[#101827] transition-colors cursor-pointer"
          >
            <ArrowUp className="w-4 h-4" aria-hidden="true" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
