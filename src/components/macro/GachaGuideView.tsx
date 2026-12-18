import React from 'react';
import Link from 'next/link';
import {
  AppMediaGachaTable,
  AppMediaRecommendCallout,
  AppMediaSpecTable,
  AppMediaTocGrid,
  type AppMediaGachaBannerItem,
  type AppMediaTocItem,
} from '@/components/micro/AppMediaDataTable';
import { AppMediaH2 } from '@/components/micro/AppMediaHeadings';
import { TierRankBadge } from '@/components/micro/TierRankBadge';
import { AdSlotBox } from '@/components/micro/AdSlotBox';
import {
  VisualTierBoard,
  type VisualBoardGroup,
  type VisualBoardItem,
} from '@/components/macro/VisualTierBoard';

export interface GachaRecommendPoint {
  readonly highlight?: string;
  readonly text: string;
}

export interface GachaRerollDetailRow {
  readonly slug: string;
  readonly name: string;
  readonly tier: string;
  readonly role: string;
  readonly portraitUrl?: string;
  readonly href: string;
  readonly note: string;
}

export interface GachaGuideViewProps {
  readonly eyebrow?: string;
  readonly title: string;
  readonly updatedAt: string;
  readonly eyecatchUrl: string;
  readonly eyecatchAlt: string;
  readonly eyecatchObjectPosition?: string;
  readonly intro: string;
  readonly gachaBanners: ReadonlyArray<AppMediaGachaBannerItem>;
  readonly recommendTitle: string;
  readonly recommendPoints: ReadonlyArray<GachaRecommendPoint>;
  readonly recommendSummary?: string;
  readonly pityTitle?: string;
  readonly pityHeaders: ReadonlyArray<string>;
  readonly pityRows: ReadonlyArray<ReadonlyArray<string>>;
  readonly rerollTitle?: string;
  readonly rerollGroups?: ReadonlyArray<VisualBoardGroup>;
  readonly rerollItems?: ReadonlyArray<VisualBoardItem>;
  readonly rerollDetailRows?: ReadonlyArray<GachaRerollDetailRow>;
  readonly extraTableTitle?: string;
  readonly extraTableHeaders?: ReadonlyArray<string>;
  readonly extraTableRows?: ReadonlyArray<ReadonlyArray<string>>;
}

export function GachaGuideView({
  title,
  updatedAt,
  eyecatchUrl,
  eyecatchAlt,
  eyecatchObjectPosition,
  intro,
  gachaBanners,
  recommendTitle,
  recommendPoints,
  recommendSummary,
  pityTitle = 'Gacha Pity Ceilings & Drop Rates',
  pityHeaders,
  pityRows,
  rerollTitle = 'Reroll Priority Tier List',
  rerollGroups,
  rerollItems,
  rerollDetailRows,
  extraTableTitle,
  extraTableHeaders,
  extraTableRows,
}: GachaGuideViewProps) {
  const hasRerollBoard = Boolean(rerollGroups && rerollItems && rerollItems.length > 0);
  const hasRerollDetails = Boolean(rerollDetailRows && rerollDetailRows.length > 0);
  const hasExtraTable = Boolean(extraTableTitle && extraTableHeaders && extraTableRows && extraTableRows.length > 0);

  const tocItems: AppMediaTocItem[] = [
    ...(gachaBanners.length > 0 ? [{ label: 'Gacha Schedule', href: '#gacha-schedule' }] : []),
    { label: 'Pull Recommendation', href: '#which-banner' },
    { label: 'Pity & Rates', href: '#pity-rates' },
    ...(hasRerollBoard || hasRerollDetails ? [{ label: 'Reroll Tier List', href: '#reroll-tier-list' }] : []),
    ...(hasExtraTable ? [{ label: extraTableTitle!, href: '#gacha-extra' }] : []),
  ];

  return (
    <article className="space-y-6">
      {/* AppMedia Article Header + Eyecatch Graphic + Summary + Jump Table */}
      <header className="space-y-3">
        <div>
          <h1 className="text-[20px] sm:text-[22px] font-black leading-snug tracking-tight text-white">
            {title}
          </h1>
          <div className="mt-1 border-b border-[#243049] pb-2 text-[11.5px] font-semibold text-[#9fb3d1]">
            Last Updated: {updatedAt}
          </div>
        </div>

        <div className="aspect-[1150/307] w-full overflow-hidden rounded-md border border-[#243049] bg-[#080b12]">
          <img
            src={eyecatchUrl}
            alt={eyecatchAlt}
            className={`block h-full w-full object-cover ${eyecatchObjectPosition ?? 'object-center'}`}
            loading="eager"
            decoding="sync"
          />
        </div>

        <p className="text-[14px] leading-[1.6] text-[#dbe7f7]">{intro}</p>

        <AppMediaTocGrid title="Article Table of Contents" items={tocItems} />
      </header>

      <AdSlotBox variant="midbanner" />

      {/* Section 1: AppMedia Gacha Banner Evaluation Table (.am_db) */}
      {gachaBanners.length > 0 && (
        <section className="space-y-3">
          <AppMediaH2 id="gacha-schedule">Active Gacha Schedule &amp; Pull Rating</AppMediaH2>
          <AppMediaGachaTable
            headerTitle="Featured & Standard Banners"
            banners={gachaBanners}
          />
        </section>
      )}

      {/* Section 2: AppMedia Highlighted Recommendation Box (.ui_recommend_simple) */}
      <section className="space-y-3">
        <AppMediaH2 id="which-banner">Which Banner Should You Pull?</AppMediaH2>
        <AppMediaRecommendCallout title={recommendTitle} points={recommendPoints} />
        {recommendSummary && (
          <p className="text-[14px] leading-[1.6] text-[#dbe7f7]">{recommendSummary}</p>
        )}
      </section>

      {/* Section 3: AppMedia Pity System & Drop Rates Table */}
      <section className="space-y-3">
        <AppMediaH2 id="pity-rates">{pityTitle}</AppMediaH2>
        <AppMediaSpecTable headers={pityHeaders} rows={pityRows} />
      </section>

      <AdSlotBox variant="native" />

      {/* Section 4: Visual Reroll Tier Table + Compact Target Evaluation Table */}
      {(hasRerollBoard || hasRerollDetails) && (
        <section className="space-y-3.5">
          <AppMediaH2 id="reroll-tier-list">{rerollTitle}</AppMediaH2>

          {hasRerollBoard && (
            <VisualTierBoard
              groups={rerollGroups!}
              items={rerollItems!}
              searchPlaceholder="Filter reroll target..."
            />
          )}

          {hasRerollDetails && (
            <div className="overflow-hidden rounded-md border border-[#243049] bg-[#0f1626] divide-y divide-[#1e293b]">
              <div className="bg-[#151e2e] px-3 py-2 text-[13px] font-black text-white">
                Target Evaluations &amp; Reroll Verdicts
              </div>
              {rerollDetailRows!.map((entry) => (
                <div key={entry.slug} className="flex items-start gap-3 p-2.5">
                  <Link prefetch={false} href={entry.href} className="shrink-0">
                    {entry.portraitUrl ? (
                      <img
                        src={entry.portraitUrl}
                        alt={entry.name}
                        className="h-12 w-12 rounded-md border border-[#334155] bg-[#080b12] object-cover object-top"
                        loading="lazy"
                        decoding="async"
                      />
                    ) : (
                      <div className="flex h-12 w-12 items-center justify-center rounded-md border border-[#334155] bg-[#080b12] text-xs font-black text-amber-300">
                        {entry.tier}
                      </div>
                    )}
                  </Link>
                  <div className="min-w-0 flex-1 space-y-0.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <TierRankBadge tier={entry.tier} size="sm" />
                      <Link
                        prefetch={false}
                        href={entry.href}
                        className="text-[13.5px] font-extrabold text-[#60a5fa] hover:text-[#93c5fd] hover:underline"
                      >
                        {entry.name}
                      </Link>
                      <span className="text-[11.5px] font-semibold text-[#9fb3d1]">
                        {entry.role}
                      </span>
                    </div>
                    <p className="text-[13px] leading-[1.55] text-[#cbd5e1]">{entry.note}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* Optional Rewards / Additional Spec Table */}
      {hasExtraTable && (
        <section className="space-y-3">
          <AppMediaH2 id="gacha-extra">{extraTableTitle}</AppMediaH2>
          <AppMediaSpecTable headers={extraTableHeaders!} rows={extraTableRows!} />
        </section>
      )}
    </article>
  );
}
