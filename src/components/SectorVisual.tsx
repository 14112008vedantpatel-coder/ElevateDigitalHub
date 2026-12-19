import {
  Briefcase,
  Building2,
  Car,
  Cpu,
  Globe2,
  GraduationCap,
  HeartPulse,
  Home,
  Hotel,
  PartyPopper,
  Radio,
  Shield,
  ShoppingBag,
  Sparkles,
  Sprout,
  Store,
  Sun,
  Truck,
  UtensilsCrossed,
  Wrench,
  type LucideIcon,
} from 'lucide-react';

import imgManufacturing from '../assets/images/sector_manufacturing_b2b_1797704039020.jpg';
import imgSolar from '../assets/images/sector_solar_energy_1797704041720.jpg';
import imgHealthcare from '../assets/images/sector_healthcare_diagnostics_1797704040433.jpg';
import imgEcommerce from '../assets/images/sector_ecommerce_d2c_1797704042575.jpg';
import imgRealEstate from '../assets/images/sector_real_estate_1797704041004.jpg';
import imgEducation from '../assets/images/sector_education_training_1797704041982.jpg';

const PRIORITY_PHOTO_MAP: Record<string, { src: string; alt: string }> = {
  'manufacturing-industrial': {
    src: imgManufacturing,
    alt: 'Precision industrial manufacturing and CNC engineering facility',
  },
  'solar-energy': {
    src: imgSolar,
    alt: 'Commercial rooftop solar panel array at sunrise',
  },
  healthcare: {
    src: imgHealthcare,
    alt: 'Modern minimalist healthcare clinic and diagnostic center interior',
  },
  ecommerce: {
    src: imgEcommerce,
    alt: 'Studio product photography for minimalist D2C consumer brand',
  },
  'real-estate': {
    src: imgRealEstate,
    alt: 'Contemporary glass architectural commercial tower at blue hour',
  },
  'education-training': {
    src: imgEducation,
    alt: 'Modern university atrium and executive training auditorium',
  },
};

interface BlueprintConfig {
  icon: LucideIcon;
  bgFrom: string;
  bgTo: string;
  accent: string;
  motif: 'arcs' | 'grid' | 'routes' | 'diagonal' | 'orbit' | 'steps';
}

const SECTOR_BLUEPRINTS: Record<string, BlueprintConfig> = {
  'manufacturing-industrial': { icon: Wrench, bgFrom: '#0F1B30', bgTo: '#1A345C', accent: '#C8A45D', motif: 'grid' },
  'exporters-trading': { icon: Globe2, bgFrom: '#0D1E36', bgTo: '#183C6E', accent: '#60A5FA', motif: 'orbit' },
  'solar-energy': { icon: Sun, bgFrom: '#102133', bgTo: '#1F4568', accent: '#C8A45D', motif: 'diagonal' },
  healthcare: { icon: HeartPulse, bgFrom: '#0E2433', bgTo: '#194964', accent: '#7DD3FC', motif: 'arcs' },
  ecommerce: { icon: ShoppingBag, bgFrom: '#141B2D', bgTo: '#243B64', accent: '#C8A45D', motif: 'steps' },
  'real-estate': { icon: Home, bgFrom: '#0F1A2C', bgTo: '#1D3354', accent: '#C8A45D', motif: 'grid' },
  'construction-interiors': { icon: Building2, bgFrom: '#1A2230', bgTo: '#2C3C56', accent: '#C8A45D', motif: 'steps' },
  'education-training': { icon: GraduationCap, bgFrom: '#122138', bgTo: '#203F6E', accent: '#93C5FD', motif: 'arcs' },
  'logistics-supply-chain': { icon: Truck, bgFrom: '#0D1B2E', bgTo: '#1A3A61', accent: '#60A5FA', motif: 'routes' },
  'professional-services': { icon: Briefcase, bgFrom: '#111A2C', bgTo: '#223352', accent: '#C8A45D', motif: 'diagonal' },
  'automotive-mobility': { icon: Car, bgFrom: '#0F1826', bgTo: '#1F365B', accent: '#3B82F6', motif: 'routes' },
  'travel-hospitality': { icon: Hotel, bgFrom: '#13243B', bgTo: '#214A6B', accent: '#C8A45D', motif: 'arcs' },
  'food-restaurants': { icon: UtensilsCrossed, bgFrom: '#1C202E', bgTo: '#2D3A50', accent: '#D4B06A', motif: 'diagonal' },
  'retail-local-commerce': { icon: Store, bgFrom: '#132033', bgTo: '#24416B', accent: '#93C5FD', motif: 'grid' },
  'agriculture-allied': { icon: Sprout, bgFrom: '#10242B', bgTo: '#1E464D', accent: '#C8A45D', motif: 'arcs' },
  'beauty-wellness': { icon: Sparkles, bgFrom: '#1A2033', bgTo: '#2D3D61', accent: '#E2C382', motif: 'orbit' },
  'technology-saas': { icon: Cpu, bgFrom: '#0B1629', bgTo: '#163566', accent: '#3B82F6', motif: 'grid' },
  'telecom-electronics': { icon: Radio, bgFrom: '#0E1A30', bgTo: '#1D3E72', accent: '#60A5FA', motif: 'orbit' },
  'events-creative': { icon: PartyPopper, bgFrom: '#171C30', bgTo: '#2B365E', accent: '#C8A45D', motif: 'steps' },
  'finance-insurance': { icon: Shield, bgFrom: '#0D1728', bgTo: '#183053', accent: '#C8A45D', motif: 'diagonal' },
};

interface SectorVisualProps {
  slug: string;
  name: string;
  className?: string;
  compact?: boolean;
  showLabel?: boolean;
  sectorNumber?: string;
}

/**
 * Renders unique sector-specific visuals for all 20 industries:
 * - Top 6 Priority Sectors: high-resolution bundled editorial photography with measured scrim
 * - Remaining 14 Sectors: distinct architectural SVG blueprint compositions + tailored emblem
 */
export function SectorVisual({
  slug,
  name,
  className = 'h-44',
  compact = false,
  showLabel = false,
  sectorNumber,
}: SectorVisualProps) {
  const photo = PRIORITY_PHOTO_MAP[slug];
  const cfg = SECTOR_BLUEPRINTS[slug] ?? SECTOR_BLUEPRINTS['manufacturing-industrial'];
  const Icon = cfg.icon;

  if (photo) {
    return (
      <div
        className={`relative w-full overflow-hidden bg-[#101827] ${className}`}
      >
        <img
          src={photo.src}
          alt={photo.alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0B111D]/80 via-[#0B111D]/20 to-transparent"
        />
        {showLabel && (
          <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2 text-white">
            <span className="text-[11px] font-semibold tracking-wide text-[#E6C782]">
              {sectorNumber ? `Sector ${sectorNumber}` : name}
            </span>
            <Icon className="w-4 h-4 text-white/85 shrink-0" aria-hidden="true" />
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      className={`relative w-full overflow-hidden flex items-center justify-center ${className}`}
      style={{
        backgroundImage: `linear-gradient(135deg, ${cfg.bgFrom} 0%, ${cfg.bgTo} 100%)`,
      }}
    >
      {/* Unique SVG architectural blueprint per sector family */}
      <svg
        viewBox="0 0 360 180"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-35 transition-transform duration-500 ease-out group-hover:scale-105"
      >
        {cfg.motif === 'arcs' && (
          <>
            <circle cx="300" cy="90" r="95" stroke={cfg.accent} strokeWidth="1" />
            <circle cx="300" cy="90" r="65" stroke="rgba(255,255,255,0.4)" strokeWidth="1" strokeDasharray="4 4" />
            <circle cx="300" cy="90" r="35" stroke={cfg.accent} strokeWidth="0.9" />
          </>
        )}
        {cfg.motif === 'grid' && (
          <>
            <path d="M0 45H360M0 90H360M0 135H360M72 0V180M144 0V180M216 0V180M288 0V180" stroke="rgba(255,255,255,0.16)" strokeWidth="1" />
            <rect x="216" y="45" width="72" height="90" stroke={cfg.accent} strokeWidth="1.2" />
            <circle cx="288" cy="45" r="4" fill={cfg.accent} />
          </>
        )}
        {cfg.motif === 'routes' && (
          <>
            <path d="M20 140C90 140 110 40 200 75C270 102 300 42 350 38" stroke={cfg.accent} strokeWidth="1.4" />
            <path d="M20 100C100 115 150 135 230 95C290 65 320 110 350 90" stroke="rgba(255,255,255,0.35)" strokeWidth="1" strokeDasharray="5 4" />
            <circle cx="200" cy="75" r="4" fill="#FFFFFF" />
            <circle cx="350" cy="38" r="4" fill={cfg.accent} />
          </>
        )}
        {cfg.motif === 'diagonal' && (
          <>
            <path d="M-20 180L160 0M60 180L240 0M140 180L320 0M220 180L400 0" stroke="rgba(255,255,255,0.14)" strokeWidth="1" />
            <path d="M100 165L290 25" stroke={cfg.accent} strokeWidth="1.5" />
            <circle cx="290" cy="25" r="4" fill={cfg.accent} />
          </>
        )}
        {cfg.motif === 'orbit' && (
          <>
            <ellipse cx="230" cy="90" rx="115" ry="44" transform="rotate(-14 230 90)" stroke={cfg.accent} strokeWidth="1.1" />
            <ellipse cx="230" cy="90" rx="80" ry="30" transform="rotate(16 230 90)" stroke="rgba(255,255,255,0.35)" strokeWidth="1" strokeDasharray="4 4" />
            <circle cx="332" cy="64" r="4" fill={cfg.accent} />
          </>
        )}
        {cfg.motif === 'steps' && (
          <>
            <rect x="200" y="110" width="28" height="70" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.22)" />
            <rect x="236" y="82" width="28" height="98" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.28)" />
            <rect x="272" y="54" width="28" height="126" fill="rgba(255,255,255,0.14)" stroke={cfg.accent} strokeWidth="1.2" />
            <rect x="308" y="28" width="28" height="152" fill="rgba(200,164,93,0.16)" stroke={cfg.accent} strokeWidth="1.2" />
          </>
        )}
      </svg>

      {/* Center tailored emblem */}
      <div className="relative z-10 flex items-center gap-3 px-4">
        <span
          className={`rounded-xl bg-white/10 border border-white/20 flex items-center justify-center backdrop-blur-[2px] ${
            compact ? 'w-10 h-10' : 'w-12 h-12'
          }`}
        >
          <Icon
            className={compact ? 'w-5 h-5' : 'w-6 h-6'}
            style={{ color: cfg.accent }}
            aria-hidden="true"
          />
        </span>
        {showLabel && (
          <div className="text-left min-w-0">
            {sectorNumber && (
              <p className="text-[11px] font-semibold tabular-nums text-white/70">
                Sector {sectorNumber}
              </p>
            )}
            <p className="text-sm font-semibold text-white truncate max-w-[200px]">
              {name}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
