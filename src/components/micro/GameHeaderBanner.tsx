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
  aspect,
  bannerUrl,
  bannerAlt,
  title,
  subtitle,
  metaNote,
  iconUrl,
  iconBorderClass = 'border-amber-400/70',
  ctaHref,
  ctaLabel,
  ctaClass = 'bg-amber-400 text-slate-950 hover:bg-amber-300',
  objectPositionClass = 'object-[50%_20%]',
}: GameHeaderBannerProps) {
  if (variant === 'hub' && aspect === 'wide') {
    return (
      <section className="relative min-h-[176px] sm:aspect-[3.4/1] sm:min-h-[210px] lg:min-h-[235px] w-full overflow-hidden rounded-xl border border-[#243049] bg-[#0b111e]">
        <img
          src={bannerUrl}
          alt={bannerAlt}
          className={`absolute inset-0 h-full w-full object-cover ${objectPositionClass}`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/55 to-transparent" />
        <div className="relative flex min-h-[176px] sm:min-h-[210px] lg:min-h-[235px] h-full flex-col justify-end p-3.5 sm:p-5">
          <div className="flex flex-col items-start sm:flex-row sm:items-end justify-between gap-2.5">
            <div className="flex items-center gap-3 min-w-0 max-w-full">
              {iconUrl && (
                <img
                  src={iconUrl}
                  alt={bannerAlt}
                  className={`h-11 w-11 sm:h-12 sm:w-12 rounded-xl border ${iconBorderClass} object-cover shrink-0`}
                />
              )}
              <div className="min-w-0">
                <h1 className="truncate text-lg sm:text-2xl font-black text-white leading-tight">
                  {title}
                </h1>
                {subtitle && (
                  <p className="mt-0.5 line-clamp-1 text-xs text-[#cbd5e1]">{subtitle}</p>
                )}
              </div>
            </div>

            {ctaHref && ctaLabel && (
              <Link
                prefetch={false}
                href={ctaHref}
                style={{ color: '#020617' }}
                className={`rounded-lg px-3 py-1.5 text-xs font-black transition-colors shrink-0 ${ctaClass}`}
              >
                {ctaLabel}
              </Link>
            )}
          </div>
        </div>
      </section>
    );
  }

  if (variant === 'hub') {
    return (
      <section className="grid grid-cols-1 md:grid-cols-[1fr_minmax(300px,420px)] overflow-hidden rounded-xl border border-[#243049] bg-[#0b111e]">
        <div className="flex flex-col justify-between gap-3 p-4 sm:p-5 min-w-0">
          <div className="flex items-start gap-3 min-w-0">
            {iconUrl && (
              <img
                src={iconUrl}
                alt={bannerAlt}
                className={`h-12 w-12 sm:h-14 sm:w-14 rounded-xl border ${iconBorderClass} object-cover shrink-0`}
              />
            )}
            <div className="min-w-0">
              <h1 className="truncate text-xl sm:text-2xl font-black text-white leading-tight">
                {title}
              </h1>
              {subtitle && (
                <p className="mt-1 line-clamp-2 text-xs text-[#cbd5e1] leading-relaxed">
                  {subtitle}
                </p>
              )}
            </div>
          </div>

          {ctaHref && ctaLabel && (
            <div className="flex items-center gap-2 pt-1">
              <Link
                prefetch={false}
                href={ctaHref}
                style={{ color: '#020617' }}
                className={`rounded-lg px-3.5 py-2 text-xs font-black transition-colors shrink-0 ${ctaClass}`}
              >
                {ctaLabel}
              </Link>
            </div>
          )}
        </div>

        <div className="relative aspect-video w-full overflow-hidden bg-[#101829]">
          <img
            src={bannerUrl}
            alt={bannerAlt}
            className={`h-full w-full object-cover ${objectPositionClass}`}
          />
          <div className="pointer-events-none hidden md:block absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#0b111e] via-[#0b111e]/40 to-transparent" />
        </div>
      </section>
    );
  }

  return (
    <section className="flex items-center justify-between gap-3 overflow-hidden rounded-xl border border-[#243049] bg-[#111726]">
      <div className="min-w-0 flex-1 px-4 py-3">
        <h1 className="truncate text-lg sm:text-2xl font-black tracking-tight text-white">
          {title}
        </h1>
        {metaNote && (
          <p className="mt-0.5 truncate text-xs font-medium text-[#cbd5e1]">{metaNote}</p>
        )}
      </div>

      <div
        className={`relative hidden md:block h-24 lg:h-28 shrink-0 overflow-hidden bg-[#0b111e] ${
          aspect === 'wide' ? 'w-72 lg:w-80' : 'aspect-video'
        }`}
      >
        <img
          src={bannerUrl}
          alt={bannerAlt}
          className={`h-full w-full object-cover ${objectPositionClass}`}
        />
        <div className="pointer-events-none absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-[#111726] via-[#111726]/35 to-transparent" />
      </div>
    </section>
  );
}
