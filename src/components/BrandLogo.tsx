import { BRAND } from '../data/brand';

interface BrandLogoProps {
  tone?: 'light' | 'dark';
  compact?: boolean;
}

export function BrandLogo({ tone = 'light', compact = false }: BrandLogoProps) {
  const isLightText = tone === 'light';

  if (BRAND.logoUrl) {
    return (
      <span className="inline-flex items-center gap-2.5 shrink-0 select-none">
        <span
          className={`inline-flex items-center justify-center rounded-xl bg-white p-1 shrink-0 ${
            compact ? 'w-9 h-9' : 'w-11 h-11'
          } ${isLightText ? 'shadow-xs' : 'border border-[var(--brand-border)]'}`}
        >
          <img
            src={BRAND.logoUrl}
            alt={BRAND.persianName}
            className="w-full h-full object-contain"
            referrerPolicy="no-referrer"
          />
        </span>

        <span className="flex flex-col leading-none text-right">
          <span
            className={`font-extrabold tracking-tight whitespace-nowrap ${
              compact ? 'text-sm' : 'text-base sm:text-lg'
            } ${isLightText ? 'text-white' : 'text-[var(--brand-text)]'}`}
          >
            {BRAND.persianName}
          </span>
          {!compact && (
            <span
              dir="ltr"
              className={`text-[10px] font-semibold tracking-[0.08em] mt-1 whitespace-nowrap ${
                isLightText ? 'text-[#EED2C6]' : 'text-[var(--brand-muted)]'
              }`}
            >
              {BRAND.latinName}
            </span>
          )}
        </span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-2.5 shrink-0 select-none">
      <span className="flex flex-col leading-none text-right">
        <span
          className={`font-extrabold tracking-tight ${
            compact ? 'text-base' : 'text-lg'
          } ${isLightText ? 'text-white' : 'text-[var(--brand-text)]'}`}
        >
          {BRAND.persianName}
        </span>
        {!compact && (
          <span
            dir="ltr"
            className={`text-[10px] font-semibold tracking-[0.08em] mt-1 ${
              isLightText ? 'text-[#EED2C6]' : 'text-[var(--brand-muted)]'
            }`}
          >
            {BRAND.latinName}
          </span>
        )}
      </span>
    </span>
  );
}
