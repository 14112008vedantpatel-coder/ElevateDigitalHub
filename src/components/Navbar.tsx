import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  BarChart3,
  Bot,
  ChevronDown,
  Code2,
  Globe,
  Megaphone,
  Menu,
  Search,
  Share2,
  Target,
  TrendingUp,
  X,
} from 'lucide-react';
import { BrandMark } from './BrandMark';
import { PRIORITY_SECTORS, SECTORS } from '../data/sectors';

type DropdownKey = 'services' | 'industries' | null;

const SERVICE_MENU_ITEMS = [
  {
    label: 'Digital Marketing',
    caption: 'Growth strategy & funnel planning',
    to: '/services#digital-strategy',
    icon: TrendingUp,
  },
  {
    label: 'Social Media Management',
    caption: 'Content direction & brand trust',
    to: '/services#creative-content',
    icon: Share2,
  },
  {
    label: 'Meta Ads',
    caption: 'Instagram & Facebook lead campaigns',
    to: '/services#meta-ads',
    icon: Megaphone,
  },
  {
    label: 'Google Ads',
    caption: 'High-intent Search & Shopping ads',
    to: '/services#google-ads',
    icon: Target,
  },
  {
    label: 'Microsoft Ads',
    caption: 'Bing & B2B Search network reach',
    to: '/services#microsoft-ads',
    icon: Globe,
  },
  {
    label: 'Website Development',
    caption: 'Business sites, catalogues & funnels',
    to: '/services#websites-landing-pages',
    icon: Code2,
  },
  {
    label: 'SEO',
    caption: 'Technical, product & local SEO',
    to: '/services#seo-local-seo',
    icon: Search,
  },
  {
    label: 'Data Analytics',
    caption: 'Tracking, CRO & monthly reporting',
    to: '/services#cro-analytics-reporting',
    icon: BarChart3,
  },
  {
    label: 'AI Solutions & Automation',
    caption: 'CRM, WhatsApp & AI-assisted flows',
    to: '/services#crm-whatsapp-automation',
    icon: Bot,
  },
] as const;

const OTHER_SECTORS = SECTORS.filter((s) => !s.isPriority);

export function Navbar() {
  const { pathname, hash } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<DropdownKey>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileIndustriesOpen, setMobileIndustriesOpen] = useState(false);

  const headerRef = useRef<HTMLElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  // Close menus on route change
  useEffect(() => {
    setOpenDropdown(null);
    setDrawerOpen(false);
  }, [pathname, hash]);

  // Sticky elevation state
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock background scroll while mobile/tablet drawer is open
  useEffect(() => {
    if (!drawerOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [drawerOpen]);

  // Close desktop dropdown on outside click or Escape key
  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenDropdown(null);
        setDrawerOpen(false);
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  // Automatically close drawer if resized up to full desktop row
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1280px)');
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) setDrawerOpen(false);
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const clearCloseTimer = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const handleDropdownEnter = (key: DropdownKey) => {
    clearCloseTimer();
    setOpenDropdown(key);
  };

  const handleDropdownLeave = () => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setOpenDropdown(null);
    }, 140);
  };

  const isServicesActive = pathname.startsWith('/services');
  const isIndustriesActive = pathname.startsWith('/industries');

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `relative text-[13.5px] font-medium whitespace-nowrap shrink-0 py-1.5 transition-colors ${
      isActive
        ? 'text-[#101827] after:absolute after:left-0 after:right-0 after:-bottom-[1px] after:h-[2px] after:bg-[#2457A7]'
        : 'text-slate-600 hover:text-[#101827]'
    }`;

  return (
    <>
    <header
      ref={headerRef}
      className={`sticky top-0 z-50 w-full bg-white transition-shadow duration-200 ${
        scrolled
          ? 'border-b border-slate-200 shadow-[0_2px_14px_rgba(16,24,39,0.06)]'
          : 'border-b border-slate-100'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 xl:px-8 h-[70px] flex items-center justify-between gap-4 xl:gap-6">
        {/* Left: Official EDH Logo & Wordmark */}
        <Link
          to="/"
          aria-label="Elevate Digital Hub Home"
          className="shrink-0 focus-visible:outline-offset-4 rounded-md"
        >
          <BrandMark />
        </Link>

        {/* Center/Right: Single-row Desktop Navigation (xl: >=1280px guarantees zero wrap/overlap) */}
        <nav
          aria-label="Primary navigation"
          className="hidden xl:flex items-center gap-5 2xl:gap-7"
        >
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>

          <NavLink to="/about" className={navLinkClass}>
            About Us
          </NavLink>

          {/* Services Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => handleDropdownEnter('services')}
            onMouseLeave={handleDropdownLeave}
          >
            <button
              type="button"
              aria-expanded={openDropdown === 'services'}
              aria-haspopup="true"
              aria-controls="desktop-services-menu"
              onClick={() =>
                setOpenDropdown((prev) => (prev === 'services' ? null : 'services'))
              }
              className={`relative inline-flex items-center gap-1 text-[13.5px] font-medium whitespace-nowrap shrink-0 py-1.5 cursor-pointer transition-colors ${
                isServicesActive || openDropdown === 'services'
                  ? 'text-[#101827] after:absolute after:left-0 after:right-0 after:-bottom-[1px] after:h-[2px] after:bg-[#2457A7]'
                  : 'text-slate-600 hover:text-[#101827]'
              }`}
            >
              Services
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  openDropdown === 'services' ? 'rotate-180 text-[#2457A7]' : 'text-slate-400'
                }`}
                aria-hidden="true"
              />
            </button>

            <AnimatePresence>
              {openDropdown === 'services' && (
                <motion.div
                  id="desktop-services-menu"
                  role="menu"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[min(680px,calc(100vw-2rem))]"
                >
                  <div className="bg-white border border-slate-200 rounded-xl shadow-[0_18px_48px_rgba(16,24,39,0.12)] overflow-hidden">
                    <div className="p-4 grid grid-cols-3 gap-1">
                      {SERVICE_MENU_ITEMS.map((item) => {
                        const Icon = item.icon;
                        return (
                          <Link
                            key={item.label}
                            to={item.to}
                            role="menuitem"
                            onClick={() => setOpenDropdown(null)}
                            className="group flex items-start gap-3 p-3 rounded-lg hover:bg-[#F3F6FA] transition-colors"
                          >
                            <span className="mt-0.5 w-8 h-8 rounded-md bg-[#F3F6FA] group-hover:bg-white border border-slate-200/80 flex items-center justify-center shrink-0 transition-colors">
                              <Icon
                                className="w-4 h-4 text-[#2457A7]"
                                aria-hidden="true"
                              />
                            </span>
                            <span className="min-w-0">
                              <span className="block text-[13px] font-semibold text-[#101827] group-hover:text-[#2457A7] leading-tight">
                                {item.label}
                              </span>
                              <span className="block text-[11.5px] text-slate-500 mt-1 leading-snug">
                                {item.caption}
                              </span>
                            </span>
                          </Link>
                        );
                      })}
                    </div>

                    <div className="px-5 py-3 bg-[#F3F6FA] border-t border-slate-200 flex items-center justify-between gap-4">
                      <p className="text-xs text-slate-600">
                        Not sure which service solves your bottleneck first?
                      </p>
                      <Link
                        to="/services"
                        onClick={() => setOpenDropdown(null)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2457A7] hover:text-[#1B4383] whitespace-nowrap"
                      >
                        View all services
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Industries Mega-Menu (Exact 20 Sectors) */}
          <div
            className="relative"
            onMouseEnter={() => handleDropdownEnter('industries')}
            onMouseLeave={handleDropdownLeave}
          >
            <button
              type="button"
              aria-expanded={openDropdown === 'industries'}
              aria-haspopup="true"
              aria-controls="desktop-industries-menu"
              onClick={() =>
                setOpenDropdown((prev) => (prev === 'industries' ? null : 'industries'))
              }
              className={`relative inline-flex items-center gap-1 text-[13.5px] font-medium whitespace-nowrap shrink-0 py-1.5 cursor-pointer transition-colors ${
                isIndustriesActive || openDropdown === 'industries'
                  ? 'text-[#101827] after:absolute after:left-0 after:right-0 after:-bottom-[1px] after:h-[2px] after:bg-[#2457A7]'
                  : 'text-slate-600 hover:text-[#101827]'
              }`}
            >
              Businesses
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  openDropdown === 'industries'
                    ? 'rotate-180 text-[#2457A7]'
                    : 'text-slate-400'
                }`}
                aria-hidden="true"
              />
            </button>

            <AnimatePresence>
              {openDropdown === 'industries' && (
                <motion.div
                  id="desktop-industries-menu"
                  role="menu"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  className="fixed left-1/2 -translate-x-1/2 top-[68px] pt-1.5 w-[min(1060px,calc(100vw-2rem))]"
                >
                  <div className="bg-white border border-slate-200 rounded-xl shadow-[0_20px_56px_rgba(16,24,39,0.14)] overflow-hidden">
                    <div className="grid grid-cols-12">
                      {/* Left column: Top 6 Priority Business Sectors */}
                      <div className="col-span-4 bg-[#F3F6FA] p-5 border-r border-slate-200">
                        <p className="text-[11px] font-semibold text-[#C8A45D] mb-3 tracking-wide">
                          Top 6 Priority Businesses
                        </p>
                        <ul className="space-y-1">
                          {PRIORITY_SECTORS.map((sector) => (
                            <li key={sector.slug}>
                              <Link
                                to={`/industries/${sector.slug}`}
                                role="menuitem"
                                onClick={() => setOpenDropdown(null)}
                                className="group block px-3 py-2.5 rounded-lg hover:bg-white transition-colors"
                              >
                                <span className="flex items-baseline justify-between gap-2">
                                  <span className="text-[13px] font-semibold text-[#101827] group-hover:text-[#2457A7] leading-snug">
                                    {sector.name}
                                  </span>
                                  <span className="text-[10.5px] font-semibold tabular-nums text-[#C8A45D] shrink-0">
                                    P{sector.priorityRank}
                                  </span>
                                </span>
                                <span className="block text-[11px] text-slate-500 mt-0.5">
                                  {sector.outcomeHeadline}
                                </span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Right columns: Remaining 14 Businesses */}
                      <div className="col-span-8 p-5">
                        <p className="text-[11px] font-semibold text-slate-500 mb-3 tracking-wide">
                          All Additional Covered Sectors ({OTHER_SECTORS.length})
                        </p>
                        <ul className="grid grid-cols-3 gap-x-3 gap-y-1">
                          {OTHER_SECTORS.map((sector) => (
                            <li key={sector.slug}>
                              <Link
                                to={`/industries/${sector.slug}`}
                                role="menuitem"
                                onClick={() => setOpenDropdown(null)}
                                className="group flex items-baseline gap-2 px-2.5 py-2 rounded-md text-[12.5px] text-slate-700 hover:text-[#2457A7] hover:bg-[#F3F6FA] transition-colors"
                              >
                                <span className="text-[10.5px] tabular-nums text-slate-400 shrink-0">
                                  {sector.number}
                                </span>
                                <span className="font-medium leading-snug">
                                  {sector.name}
                                </span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="px-5 py-3 bg-white border-t border-slate-200 flex items-center justify-between gap-4">
                      <Link
                        to="/industries"
                        onClick={() => setOpenDropdown(null)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2457A7] hover:text-[#1B4383]"
                      >
                        Open searchable 20-business directory
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                      <Link
                        to="/packages"
                        onClick={() => setOpenDropdown(null)}
                        className="text-xs font-medium text-slate-600 hover:text-[#101827] underline underline-offset-4"
                      >
                        Compare exact package prices by business
                      </Link>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <NavLink to="/packages" className={navLinkClass}>
            Packages
          </NavLink>

          <NavLink to="/case-studies" className={navLinkClass}>
            Our Work
          </NavLink>

          <NavLink to="/process" className={navLinkClass}>
            Our Process
          </NavLink>

          <NavLink to="/contact" className={navLinkClass}>
            Contact Us
          </NavLink>
        </nav>

        {/* Right: Primary Consultation CTA + Responsive Menu Button */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <Link
            to="/contact"
            className="hidden md:inline-flex items-center justify-center px-4 xl:px-5 py-2.5 text-[13px] font-semibold text-white bg-[#101827] hover:bg-[#2457A7] rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            Get a Free Consultation
          </Link>

          <button
            type="button"
            onClick={() => setDrawerOpen((prev) => !prev)}
            aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={drawerOpen}
            aria-controls="mobile-nav-drawer"
            className="xl:hidden inline-flex items-center justify-center gap-2 h-11 px-2.5 sm:px-3.5 rounded-lg border border-slate-200 text-[#101827] hover:bg-[#F3F6FA] transition-colors cursor-pointer shrink-0"
          >
            <span className="hidden sm:inline text-xs font-semibold">Menu</span>
            {drawerOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </header>

      {/* Smooth Slide-In Mobile / Tablet Navigation Drawer (< 1280px) */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setDrawerOpen(false)}
              className="xl:hidden fixed inset-0 z-[60] bg-[#101827]/45 backdrop-blur-[2px]"
              aria-hidden="true"
            />

            <motion.aside
              id="mobile-nav-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Site navigation"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
              className="xl:hidden fixed top-0 right-0 bottom-0 z-[70] w-full max-w-[400px] bg-white flex flex-col shadow-2xl"
            >
              {/* Drawer Header */}
              <div className="px-5 h-[70px] border-b border-slate-200 flex items-center justify-between gap-3 shrink-0">
                <Link
                  to="/"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Elevate Digital Hub Home"
                >
                  <BrandMark compact />
                </Link>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200 text-[#101827] hover:bg-[#F3F6FA] cursor-pointer shrink-0"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              {/* Scrollable Navigation Links */}
              <nav
                aria-label="Mobile and tablet navigation"
                className="flex-1 overflow-y-auto px-5 py-3 divide-y divide-slate-100"
              >
                <NavLink
                  to="/"
                  end
                  className={({ isActive }) =>
                    `flex items-center justify-between py-3.5 text-[15px] font-semibold transition-colors ${
                      isActive ? 'text-[#2457A7]' : 'text-[#101827]'
                    }`
                  }
                >
                  Home
                </NavLink>

                <NavLink
                  to="/about"
                  className={({ isActive }) =>
                    `flex items-center justify-between py-3.5 text-[15px] font-semibold transition-colors ${
                      isActive ? 'text-[#2457A7]' : 'text-[#101827]'
                    }`
                  }
                >
                  About Us
                </NavLink>

                {/* Expandable Services Accordion */}
                <div className="py-1">
                  <button
                    type="button"
                    aria-expanded={mobileServicesOpen}
                    onClick={() => setMobileServicesOpen((prev) => !prev)}
                    className={`w-full flex items-center justify-between py-3 text-[15px] font-semibold cursor-pointer ${
                      isServicesActive ? 'text-[#2457A7]' : 'text-[#101827]'
                    }`}
                  >
                    <span>Services</span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-500 transition-transform duration-200 ${
                        mobileServicesOpen ? 'rotate-180 text-[#2457A7]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {mobileServicesOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <ul className="pb-3 pl-2 space-y-0.5">
                          {SERVICE_MENU_ITEMS.map((item) => {
                            const Icon = item.icon;
                            return (
                              <li key={item.label}>
                                <Link
                                  to={item.to}
                                  className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:text-[#2457A7] hover:bg-[#F3F6FA] transition-colors"
                                >
                                  <Icon
                                    className="w-4 h-4 text-[#2457A7] shrink-0"
                                    aria-hidden="true"
                                  />
                                  <span>{item.label}</span>
                                </Link>
                              </li>
                            );
                          })}
                          <li>
                            <Link
                              to="/services"
                              className="flex items-center gap-1.5 px-3 py-2.5 text-xs font-semibold text-[#2457A7]"
                            >
                              View all services overview
                              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                            </Link>
                          </li>
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Expandable Industries Accordion (All 20 sectors) */}
                <div className="py-1">
                  <button
                    type="button"
                    aria-expanded={mobileIndustriesOpen}
                    onClick={() => setMobileIndustriesOpen((prev) => !prev)}
                    className={`w-full flex items-center justify-between py-3 text-[15px] font-semibold cursor-pointer ${
                      isIndustriesActive ? 'text-[#2457A7]' : 'text-[#101827]'
                    }`}
                  >
                    <span>Businesses (20)</span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-500 transition-transform duration-200 ${
                        mobileIndustriesOpen ? 'rotate-180 text-[#2457A7]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {mobileIndustriesOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pb-3 pl-2 space-y-3">
                          <div>
                            <p className="px-3 text-[11px] font-semibold text-[#C8A45D] mb-1">
                              Top 6 Priority Businesses
                            </p>
                            <ul className="space-y-0.5">
                              {PRIORITY_SECTORS.map((sector) => (
                                <li key={sector.slug}>
                                  <Link
                                    to={`/industries/${sector.slug}`}
                                    className="flex items-baseline justify-between gap-2 px-3 py-2 rounded-lg text-sm font-semibold text-[#101827] hover:bg-[#F3F6FA] hover:text-[#2457A7]"
                                  >
                                    <span>{sector.name}</span>
                                    <span className="text-[11px] tabular-nums text-[#C8A45D] shrink-0">
                                      P{sector.priorityRank}
                                    </span>
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div>
                            <p className="px-3 text-[11px] font-semibold text-slate-500 mb-1">
                              Additional Sectors ({OTHER_SECTORS.length})
                            </p>
                            <ul className="space-y-0.5">
                              {OTHER_SECTORS.map((sector) => (
                                <li key={sector.slug}>
                                  <Link
                                    to={`/industries/${sector.slug}`}
                                    className="flex items-baseline gap-2.5 px-3 py-2 rounded-lg text-sm text-slate-700 hover:bg-[#F3F6FA] hover:text-[#2457A7]"
                                  >
                                    <span className="text-[11px] tabular-nums text-slate-400 shrink-0">
                                      {sector.number}
                                    </span>
                                    <span>{sector.name}</span>
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <Link
                            to="/industries"
                            className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#2457A7]"
                          >
                            Search all 20 businesses
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </Link>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <NavLink
                  to="/packages"
                  className={({ isActive }) =>
                    `flex items-center justify-between py-3.5 text-[15px] font-semibold transition-colors ${
                      isActive ? 'text-[#2457A7]' : 'text-[#101827]'
                    }`
                  }
                >
                  Packages
                </NavLink>

                <NavLink
                  to="/case-studies"
                  className={({ isActive }) =>
                    `flex items-center justify-between py-3.5 text-[15px] font-semibold transition-colors ${
                      isActive ? 'text-[#2457A7]' : 'text-[#101827]'
                    }`
                  }
                >
                  Our Work / Portfolio
                </NavLink>

                <NavLink
                  to="/process"
                  className={({ isActive }) =>
                    `flex items-center justify-between py-3.5 text-[15px] font-semibold transition-colors ${
                      isActive ? 'text-[#2457A7]' : 'text-[#101827]'
                    }`
                  }
                >
                  Our Process
                </NavLink>

                <NavLink
                  to="/contact"
                  className={({ isActive }) =>
                    `flex items-center justify-between py-3.5 text-[15px] font-semibold transition-colors ${
                      isActive ? 'text-[#2457A7]' : 'text-[#101827]'
                    }`
                  }
                >
                  Contact Us
                </NavLink>
              </nav>

              {/* Drawer Sticky Bottom CTA */}
              <div className="p-5 border-t border-slate-200 bg-[#F3F6FA] shrink-0 space-y-2">
                <Link
                  to="/contact"
                  onClick={() => setDrawerOpen(false)}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-white bg-[#101827] hover:bg-[#2457A7] rounded-lg transition-colors"
                >
                  Get a Free Consultation
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
