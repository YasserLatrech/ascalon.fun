import React from 'react';
import Link from 'next/link';
import { AppMediaH2 } from '@/components/micro/AppMediaHeadings';
import { TierRankBadge } from '@/components/micro/TierRankBadge';

export interface AppMediaVisualMenuItem {
  readonly href: string;
  readonly label: string;
  readonly imageUrl: string;
  readonly objectPosition?: string;
}

export function AppMediaVisualMenuGrid({
  headerTitle = 'Featured Strategy Guides',
  items,
}: {
  readonly headerTitle?: string;
  readonly items: ReadonlyArray<AppMediaVisualMenuItem>;
}) {
  return (
    <div className="overflow-hidden rounded-none border border-[#232e47] bg-[#0e1422]">
      {headerTitle && (
        <div className="border-b border-[#232e47] bg-[#161f33] px-3 py-1.5 text-center text-[12.5px] font-extrabold text-[#e2e8f0]">
          {headerTitle}
        </div>
      )}
      <div className="grid grid-cols-2 sm:grid-cols-3 divide-x divide-y divide-[#232e47]">
        {items.map((item, idx) => (
          <Link
            key={item.href + item.label}
            prefetch={false}
            href={item.href}
            className="group flex flex-col items-center p-1.5 text-center hover:bg-[#151e2e] transition-colors"
          >
            <div className="aspect-[1.9/1] w-full overflow-hidden rounded-[2px] border border-[#2b3a57] bg-[#080b12]">
              <img
                src={item.imageUrl}
                alt={item.label}
                className={`h-full w-full object-cover ${
                  item.objectPosition || 'object-center'
                } transition-transform duration-200 group-hover:scale-[1.03]`}
                loading="eager"
                decoding="sync"
              />
            </div>
            <span
              className={`mt-1 line-clamp-2 text-[11.5px] font-bold leading-snug group-hover:underline ${
                idx === 0
                  ? 'text-[#fbbf24] group-hover:text-[#fde047]'
                  : 'text-[#60a5fa] group-hover:text-[#93c5fd]'
              }`}
            >
              {item.label}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}

export interface AppMediaVisualItemCard {
  readonly href: string;
  readonly name: string;
  readonly imageUrl: string;
  readonly rank?: string;
  readonly aspect?: 'square' | 'card' | 'portrait';
}

export function AppMediaVisualItemStrip({
  id,
  title,
  moreHref,
  moreLabel = 'View Full Equipment List →',
  items,
}: {
  readonly id?: string;
  readonly title: string;
  readonly moreHref: string;
  readonly moreLabel?: string;
  readonly items: ReadonlyArray<AppMediaVisualItemCard>;
}) {
  const hasWideCards = items.some((i) => i.aspect === 'card');

  return (
    <section className="space-y-3">
      <AppMediaH2 id={id}>{title}</AppMediaH2>

      <div className="overflow-hidden rounded-none border border-[#232e47] bg-[#0e1422]">
        <div
          className={`grid ${
            hasWideCards ? 'grid-cols-2 sm:grid-cols-3' : 'grid-cols-3 sm:grid-cols-5'
          } divide-x divide-y divide-[#232e47]`}
        >
          {items.map((item) => (
            <Link
              key={item.href + item.name}
              prefetch={false}
              href={item.href}
              className="group flex flex-col items-center justify-start gap-1.5 p-2.5 text-center hover:bg-[#151e2e] transition-colors"
            >
              <div
                className={`relative overflow-hidden rounded-lg border border-[#334155] bg-[#080b12] group-hover:border-[#60a5fa] ${
                  item.aspect === 'card'
                    ? 'w-full max-w-[150px] aspect-[2/1]'
                    : item.aspect === 'portrait'
                    ? 'h-[112px] w-[90px]'
                    : 'h-[50px] w-[50px] p-0.5'
                }`}
              >
                <img
                  src={item.imageUrl}
                  alt={item.name}
                  className={`h-full w-full ${
                    item.aspect === 'card'
                      ? 'object-cover object-center'
                      : item.aspect === 'portrait'
                      ? 'object-cover object-[50%_18%]'
                      : 'object-contain'
                  }`}
                  loading="eager"
                  decoding="async"
                />
                {item.rank && (
                  <div className="pointer-events-none absolute top-0.5 left-0.5">
                    <TierRankBadge tier={item.rank} size="xs" />
                  </div>
                )}
              </div>
              <span className="line-clamp-2 text-[11.5px] font-bold leading-tight text-[#60a5fa] group-hover:text-[#93c5fd] group-hover:underline">
                {item.name}
              </span>
            </Link>
          ))}
        </div>

        <div className="border-t border-[#243049] bg-[#151e2e] px-3 py-2 text-center">
          <Link
            prefetch={false}
            href={moreHref}
            className="text-[12.5px] font-extrabold text-[#60a5fa] hover:text-[#93c5fd] hover:underline"
          >
            {moreLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
