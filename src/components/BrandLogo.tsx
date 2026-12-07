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
        <img
          src={BRAND.logoUrl}
          alt={BRAND.persianName}
          className="h-9 w-auto max-w-[140px] object-contain"
          referrerPolicy="no-referrer"
        />
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-2.5 shrink-0 select-none">
      {/* Boutique Monogram Mark */}
      <span
        className={`inline-flex items-center justify-center rounded-xl shrink-0 ${
          compact ? 'w-8 h-8' : 'w-9 h-9'
        } ${
          isLightText
            ? 'bg-white text-[var(--brand-dark)]'
            : 'bg-[var(--brand-dark)] text-white'
        }`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 32 32"
          className="w-5 h-5"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M20.5 10.2C19.1 8.8 17.2 8.2 15.2 8.5C12.5 8.9 10.8 10.8 11.2 13.1C11.6 15.4 14.2 16 16.5 16.5C19 17 21.2 18 21.1 20.6C21 23 18.6 24.5 15.7 24.4C13.5 24.3 11.7 23.4 10.6 22"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <circle cx="22.5" cy="9.5" r="2.2" fill="var(--brand-primary)" />
        </svg>
      </span>

      <span className="flex flex-col leading-none text-right">
        <span
          className={`font-extrabold tracking-tight ${
            compact ? 'text-sm sm:text-base' : 'text-base sm:text-lg'
          } ${isLightText ? 'text-white' : 'text-[var(--brand-text)]'}`}
        >
          {BRAND.persianName}
        </span>
        {!compact && (
          <span
            dir="ltr"
            className={`font-latin-serif text-[11px] font-semibold tracking-[0.16em] mt-0.5 ${
              isLightText ? 'text-stone-300' : 'text-[var(--brand-muted)]'
            }`}
          >
            {BRAND.latinName}
          </span>
        )}
      </span>
    </span>
  );
}
