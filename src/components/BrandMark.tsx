interface BrandMarkProps {
  inverted?: boolean;
  compact?: boolean;
}

/**
 * Official Elevate Digital Hub (EDH) logo mark paired with crisp wordmark typography.
 */
export function BrandMark({ inverted = false, compact = false }: BrandMarkProps) {
  const sizeClass = compact ? 'w-8 h-8' : 'w-9 h-9';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <span
        className={`${sizeClass} rounded-lg overflow-hidden shrink-0 bg-white flex items-center justify-center ${
          inverted ? 'ring-1 ring-white/20' : 'border border-slate-200'
        }`}
      >
        <img
          src="/assets/aistudio/image_a5f88897.png"
          alt="Elevate Digital Hub logo"
          width={36}
          height={36}
          className="w-full h-full object-cover"
          decoding="async"
        />
      </span>
      <span
        className={`font-[var(--font-display)] font-bold tracking-tight whitespace-nowrap shrink-0 ${
          compact ? 'text-[14.5px]' : 'text-[14.5px] sm:text-[17px]'
        } ${inverted ? 'text-white' : 'text-[#101827]'}`}
      >
        Elevate Digital Hub
      </span>
    </span>
  );
}
