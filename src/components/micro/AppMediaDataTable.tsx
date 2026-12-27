import React from 'react';
import Link from 'next/link';

export interface AppMediaTocItem {
  readonly label: string;
  readonly href: string;
}

export function AppMediaTocGrid({
  title = 'Table of Contents (Tap to Jump)',
  items,
}: {
  readonly title?: string;
  readonly items: ReadonlyArray<AppMediaTocItem>;
}) {
  if (items.length === 0) return null;

  const rows: ReadonlyArray<ReadonlyArray<AppMediaTocItem | null>> = [];
  const mutableRows: Array<Array<AppMediaTocItem | null>> = [];
  for (let i = 0; i < items.length; i += 3) {
    mutableRows.push([
      items[i] ?? null,
      items[i + 1] ?? null,
      items[i + 2] ?? null,
    ]);
  }
  const gridRows = mutableRows.length > 0 ? mutableRows : rows;

  return (
    <nav
      aria-label={title}
      className="overflow-hidden rounded-none border border-[#232e47] bg-[#0e1422]"
    >
      <table className="w-full table-fixed border-collapse">
        <thead>
          <tr>
            <th
              colSpan={3}
              className="border-b border-[#232e47] bg-[#161f33] px-3 py-2 text-center text-[12.5px] font-extrabold text-[#e2e8f0]"
            >
              {title}
            </th>
          </tr>
        </thead>
        <tbody>
          {gridRows.map((row, rowIdx) => (
            <tr key={rowIdx}>
              {row.map((cell, cellIdx) =>
                cell ? (
                  <td
                    key={cell.href + cell.label}
                    className="border border-[#1e293b] p-0 align-middle"
                  >
                    <a
                      href={cell.href}
                      className="flex min-w-0 items-start gap-1 px-1.5 sm:px-2 py-2 text-left text-[11px] sm:text-[12px] font-bold leading-snug text-[#60a5fa] hover:bg-[#17223b] hover:text-[#93c5fd] transition-colors"
                    >
                      <span className="mt-0.5 shrink-0 text-[10px] text-[#38bdf8]" aria-hidden="true">
                        ▾
                      </span>
                      <span className="min-w-0 [overflow-wrap:anywhere]">{cell.label}</span>
                    </a>
                  </td>
                ) : (
                  <td
                    key={`empty-${rowIdx}-${cellIdx}`}
                    className="border border-[#1e293b] px-2 py-2 text-center text-[12px] font-semibold text-[#475569]"
                  >
                    -
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </nav>
  );
}

export interface AppMediaGachaBannerItem {
  readonly id: string;
  readonly title: string;
  readonly href: string;
  readonly bannerUrl: string;
  readonly rating: string;
  readonly badge?: string;
  readonly period: string;
  readonly featuredName: string;
  readonly featuredHref: string;
  readonly featuredIconUrl?: string;
  readonly note: string;
}

export function AppMediaGachaTable({
  headerTitle = 'Active & Featured Gacha Banners',
  banners,
  moreHref,
  moreLabel = 'Full Gacha Schedule & Pull Priority →',
}: {
  readonly headerTitle?: string;
  readonly banners: ReadonlyArray<AppMediaGachaBannerItem>;
  readonly moreHref?: string;
  readonly moreLabel?: string;
}) {
  if (banners.length === 0) return null;

  return (
    <div className="overflow-hidden rounded-none border border-[#232e47] bg-[#0e1422]">
      <div className="border-b border-[#232e47] bg-[#161f33] px-3 py-2 text-[13px] font-black text-[#f8fafc]">
        {headerTitle}
      </div>

      <div className="divide-y divide-[#232e47]">
        {banners.map((banner) => (
          <div
            key={banner.id}
            className="grid grid-cols-1 sm:grid-cols-[200px_minmax(0,1fr)] divide-y sm:divide-y-0 sm:divide-x divide-[#232e47]"
          >
            {/* Left Cell (~38%): 16:9 Banner + Link Below */}
            <Link
              prefetch={false}
              href={banner.href}
              className="group flex flex-col items-center justify-center p-2 text-center hover:bg-[#151e2e] transition-colors"
            >
              <div className="w-full overflow-hidden rounded-[2px] border border-[#2b3a57] bg-[#080b12]">
                <img
                  src={banner.bannerUrl}
                  alt={banner.title}
                  className="block w-full h-auto mx-auto"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <span className="mt-1.5 text-[12px] font-bold leading-snug text-[#60a5fa] group-hover:text-[#93c5fd] group-hover:underline">
                {banner.title}
              </span>
            </Link>

            {/* Right Cell (~62%): Rating, Period & 40x40 Pickup Row */}
            <div className="divide-y divide-[#1e293b] text-[12.5px]">
              <div className="flex flex-wrap items-center justify-between gap-2 px-2.5 py-2">
                <span className="font-bold text-[#9fb3d1]">
                  Priority:{' '}
                  <span className="font-black text-[#fbbf24]">{banner.rating}</span>
                </span>
                {banner.badge && (
                  <span className="rounded-[2px] bg-[#1e293b] border border-[#334155] px-1.5 py-0.5 text-[10.5px] font-extrabold text-[#38bdf8]">
                    {banner.badge}
                  </span>
                )}
              </div>

              <div className="px-2.5 py-1.5 text-[#cbd5e1]">
                <span className="font-bold text-[#9fb3d1]">Schedule: </span>
                <span className="font-semibold text-[#e2e8f0]">{banner.period}</span>
              </div>

              <div className="flex items-start gap-2.5 px-2.5 py-2">
                {banner.featuredIconUrl && (
                  <Link
                    prefetch={false}
                    href={banner.featuredHref}
                    className="shrink-0"
                  >
                    <img
                      src={banner.featuredIconUrl}
                      alt={banner.featuredName}
                      className={`${
                        banner.featuredIconUrl.includes('/mystery-of-')
                          ? 'h-12 w-24 object-cover object-center'
                          : banner.featuredIconUrl.includes('/motives/')
                          ? 'h-[63px] w-[30px] object-contain'
                          : 'h-10 w-10 object-cover object-top'
                      } rounded-[2px] border border-[#334155] bg-[#080b12]`}
                      loading="eager"
                      decoding="async"
                    />
                  </Link>
                )}
                <div className="min-w-0 flex-1 space-y-0.5">
                  <Link
                    prefetch={false}
                    href={banner.featuredHref}
                    className="block truncate font-extrabold text-[#60a5fa] hover:text-[#93c5fd] hover:underline"
                  >
                    {banner.featuredName}
                  </Link>
                  <p className="text-[12px] leading-relaxed text-[#cbd5e1]">
                    {banner.note}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {moreHref && (
        <div className="border-t border-[#232e47] bg-[#161f33] px-3 py-2 text-center">
          <Link
            prefetch={false}
            href={moreHref}
            className="text-[12.5px] font-extrabold text-[#60a5fa] hover:text-[#93c5fd] hover:underline"
          >
            {moreLabel}
          </Link>
        </div>
      )}
    </div>
  );
}

export function AppMediaSpecTable({
  headers,
  rows,
}: {
  readonly headers: ReadonlyArray<string>;
  readonly rows: ReadonlyArray<ReadonlyArray<string>>;
}) {
  return (
    <div className="overflow-x-auto rounded-none border border-[#232e47] bg-[#0e1422]">
      <table className="w-full table-fixed border-collapse text-left">
        <thead>
          <tr>
            {headers.map((h) => (
              <th
                key={h}
                className="border-b border-r last:border-r-0 border-[#232e47] bg-[#161f33] px-1.5 sm:px-2.5 py-2 text-[11px] sm:text-[12.5px] font-extrabold text-[#dbeafe] leading-tight break-words sm:whitespace-nowrap"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[#1e293b]">
          {rows.map((row, rowIdx) => (
            <tr key={rowIdx} className="hover:bg-[#151e2e]/60">
              {row.map((cell, cellIdx) => (
                <td
                  key={cellIdx}
                  className={`border-r last:border-r-0 border-[#1e293b] px-1.5 sm:px-2.5 py-2 text-[11.5px] sm:text-[13px] leading-[1.5] break-words ${
                    cellIdx === 0
                      ? 'font-bold text-[#93c5fd]'
                      : 'text-[#e2e8f0]'
                  }`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function AppMediaRecommendCallout({
  title,
  points,
}: {
  readonly title: string;
  readonly points: ReadonlyArray<{ readonly highlight?: string; readonly text: string }>;
}) {
  return (
    <div className="rounded-none border border-[#38bdf8]/60 bg-[#0c1424] p-3.5 space-y-2">
      <div className="text-[14px] font-black text-[#38bdf8] border-b border-[#1e293b] pb-1.5">
        {title}
      </div>
      <ul className="space-y-1.5 text-[13.5px] leading-[1.55] text-[#e2e8f0]">
        {points.map((pt, idx) => (
          <li key={idx} className="flex items-start gap-2">
            <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#10b981]/25 text-[10px] font-black text-[#34d399] border border-[#10b981]/50">
              ✓
            </span>
            <span>
              {pt.highlight && (
                <strong className="font-black text-[#fbbf24] mr-1">{pt.highlight}</strong>
              )}
              {pt.text}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
