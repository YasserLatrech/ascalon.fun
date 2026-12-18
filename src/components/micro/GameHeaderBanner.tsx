import React from 'react';
import Link from 'next/link';

export interface GameHeaderBannerProps {
  readonly variant: 'hub' | 'subpage';
  readonly aspect: 'video' | 'wide';
  readonly bannerUrl: string;
  readonly bannerAlt: string;
  readonly title: string;
  readonly eyebrow?: string;
  readonly eyebrowClass?: string;
  readonly badge?: string;
  readonly badgeClass?: string;
  readonly subtitle?: string;
  readonly metaNote?: string;
  readonly iconUrl?: string;
  readonly iconBorderClass?: string;
  readonly ctaHref?: string;
  readonly ctaLabel?: string;
  readonly ctaClass?: string;
  readonly objectPositionClass?: string;
}

export function GameHeaderBanner({
  variant,
  bannerUrl,
  bannerAlt,
  title,
  iconUrl,
  iconBorderClass = 'border-amber-400/70',
  ctaHref,
  ctaLabel,
  ctaClass = 'bg-amber-400 text-slate-950 hover:bg-amber-300',
  objectPositionClass = 'object-[50%_20%]',
}: GameHeaderBannerProps) {
  if (variant === 'hub') {
    return (
      <section className="relative min-h-[148px] sm:min-h-[205px] w-full overflow-hidden rounded-none border border-[#232e47] bg-[#0b111e]">
        <img
          src={bannerUrl}
          alt={bannerAlt}
          className={`absolute inset-0 h-full w-full object-cover ${objectPositionClass}`}
          loading="eager"
          decoding="async"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090d16] via-[#090d16]/45 to-transparent" />
        <div className="relative flex min-h-[148px] sm:min-h-[205px] h-full flex-col justify-end p-3.5 sm:p-5">
          <div className="flex flex-col items-start sm:flex-row sm:items-end justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0 max-w-full">
              {iconUrl && (
                <img
                  src={iconUrl}
                  alt={bannerAlt}
                  className={`h-12 w-12 sm:h-14 sm:w-14 rounded-lg border ${iconBorderClass} object-cover shrink-0 shadow-md`}
                />
              )}
              <h1 className="truncate text-xl sm:text-3xl font-black tracking-tight text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.85)]">
                {title}
              </h1>
            </div>

            {ctaHref && ctaLabel && (
              <Link
                prefetch={false}
                href={ctaHref}
                style={{ color: '#020617' }}
                className={`rounded-none px-3.5 py-2 text-xs font-black transition-colors shrink-0 shadow-md ${ctaClass}`}
              >
                {ctaLabel}
              </Link>
            )}
          </div>
        </div>
      </section>
    );
  }

  return (
    <header className="space-y-2.5">
      <h1 className="text-[20px] sm:text-[21px] font-black leading-snug tracking-tight text-white">
        {title}
      </h1>
      <div className="aspect-[1150/307] w-full overflow-hidden rounded-[2px] border border-[#232e47] bg-[#0b0f19]">
        <img
          src={bannerUrl}
          alt={bannerAlt}
          className={`block h-full w-full object-cover ${objectPositionClass === 'object-[50%_20%]' ? 'object-center' : objectPositionClass}`}
          loading="eager"
          decoding="async"
        />
      </div>
    </header>
  );
}
