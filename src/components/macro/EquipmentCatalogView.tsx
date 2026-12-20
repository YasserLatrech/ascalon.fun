'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { AppMediaTocBox, type TocItem } from '@/components/medium/AppMediaTocAndWidgets';
import { AppMediaH2 } from '@/components/micro/AppMediaHeadings';
import { TierRankBadge } from '@/components/micro/TierRankBadge';
import { getTierRowTintClass } from '@/domain/tier-ranks';
import { FilterBar, type FilterOption } from '@/components/micro/FilterBar';
import { GameHeaderBanner, type GameHeaderBannerProps } from '@/components/micro/GameHeaderBanner';

export interface CatalogItemUser {
  readonly slug: string;
  readonly name: string;
  readonly portraitUrl?: string;
  readonly href: string;
}

export interface EquipmentCatalogItem {
  readonly slug: string;
  readonly name: string;
  readonly tier: 'SS' | 'S' | 'A';
  readonly imageUrl: string;
  readonly imageAspect?: 'square' | 'card' | 'portrait';
  readonly category: string;
  readonly stats: string;
  readonly usersText?: string;
  readonly users?: ReadonlyArray<CatalogItemUser>;
  readonly summary: string;
}

export interface GearPiecePreview {
  readonly slot: string;
  readonly name: string;
  readonly stat: string;
  readonly imageUrl: string;
}

export interface GearSetCatalogEntry {
  readonly id: string;
  readonly name: string;
  readonly subtitle?: string;
  readonly imageUrl?: string;
  readonly pieceItems?: ReadonlyArray<GearPiecePreview>;
  readonly bonus: string;
  readonly users: string;
  readonly priorityStats: string;
}

export interface EpiphanyCatalogEntry {
  readonly slug: string;
  readonly name: string;
  readonly tier: 'SS' | 'S' | 'A';
  readonly level: string;
  readonly mainStat: string;
  readonly substats: string;
  readonly effectName: string;
  readonly effect: string;
  readonly imageUrl: string;
  readonly bestUsersText: string;
}

export interface CatalystCatalogEntry {
  readonly slug: string;
  readonly name: string;
  readonly element: string;
  readonly timing: string;
  readonly effect: string;
  readonly imageUrl: string;
  readonly bestUsers: string;
}

export interface CompanionGuideEntry {
  readonly slug: string;
  readonly title: string;
  readonly category: string;
  readonly element: string;
  readonly highlight: string;
  readonly imageUrl: string;
  readonly note: string;
}

export interface EquipmentCatalogViewProps {
  readonly banner: GameHeaderBannerProps;
  readonly tocTitle?: string;
  readonly tierBoardId?: string;
  readonly tierBoardTitle?: string;
  readonly showTierBoard?: boolean;
  readonly catalogHref?: string;
  readonly catalogLabel?: string;
  readonly detailsId: string;
  readonly detailsTitle: string;
  readonly itemColumnLabel: string;
  readonly statsColumnLabel: string;
  readonly usersColumnLabel: string;
  readonly summaryColumnLabel: string;
  readonly items: ReadonlyArray<EquipmentCatalogItem>;
  readonly gearSectionId: string;
  readonly gearSectionTitle: string;
  readonly gearNotice?: string;
  readonly gearColumnLabel: string;
  readonly gearBonusLabel: string;
  readonly gearUsersLabel: string;
  readonly gearPriorityLabel: string;
  readonly gearSets: ReadonlyArray<GearSetCatalogEntry>;
  readonly epiphaniesId?: string;
  readonly epiphaniesTitle?: string;
  readonly epiphaniesNotice?: string;
  readonly epiphanies?: ReadonlyArray<EpiphanyCatalogEntry>;
  readonly catalystsId?: string;
  readonly catalystsTitle?: string;
  readonly catalystsNotice?: string;
  readonly catalysts?: ReadonlyArray<CatalystCatalogEntry>;
  readonly companionsId?: string;
  readonly companionsTitle?: string;
  readonly companions?: ReadonlyArray<CompanionGuideEntry>;
}

const TIER_GROUPS: ReadonlyArray<'SS' | 'S' | 'A'> = ['SS', 'S', 'A'];

function getTierBorderClass(tier: 'SS' | 'S' | 'A'): string {
  if (tier === 'SS') return 'border-[#eab308]/80 group-hover:border-[#fde047]';
  if (tier === 'S') return 'border-[#a855f7]/80 group-hover:border-[#d8b4fe]';
  return 'border-[#38bdf8]/75 group-hover:border-[#7dd3fc]';
}

export function EquipmentCatalogView({
  banner,
  tocTitle,
  tierBoardId = 'tier-board',
  tierBoardTitle,
  showTierBoard = true,
  catalogHref,
  catalogLabel,
  detailsId,
  detailsTitle,
  itemColumnLabel,
  statsColumnLabel,
  usersColumnLabel,
  summaryColumnLabel,
  items,
  gearSectionId,
  gearSectionTitle,
  gearNotice,
  gearColumnLabel,
  gearBonusLabel,
  gearUsersLabel,
  gearPriorityLabel,
  gearSets,
  epiphaniesId = 'epiphanies-catalog',
  epiphaniesTitle,
  epiphaniesNotice,
  epiphanies,
  catalystsId = 'catalysts-catalog',
  catalystsTitle,
  catalystsNotice,
  catalysts,
  companionsId = 'companions-guide',
  companionsTitle,
  companions,
}: EquipmentCatalogViewProps) {
  const [selectedTier, setSelectedTier] = useState<string>('ALL');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [query, setQuery] = useState<string>('');

  const tierOptions: ReadonlyArray<FilterOption> = useMemo(() => {
    const present = new Set(items.map((it) => it.tier));
    const opts: FilterOption[] = [{ value: 'ALL', label: 'All' }];
    for (const t of TIER_GROUPS) {
      if (present.has(t)) opts.push({ value: t, label: t });
    }
    return opts;
  }, [items]);

  const categoryOptions: ReadonlyArray<FilterOption> = useMemo(() => {
    const seen = new Set<string>();
    const list: FilterOption[] = [];
    for (const it of items) {
      const cat = it.category.split('·')[0]?.trim();
      if (cat && !seen.has(cat)) {
        seen.add(cat);
        list.push({ value: cat, label: cat });
      }
    }
    return list.length > 1 && list.length <= 8
      ? [{ value: 'ALL', label: 'All Types' }, ...list]
      : [];
  }, [items]);

  const filteredItems = useMemo(() => {
    const norm = query.trim().toLowerCase();
    return items.filter((it) => {
      if (selectedTier !== 'ALL' && it.tier !== selectedTier) return false;
      if (selectedCategory !== 'ALL') {
        const cat = it.category.split('·')[0]?.trim() || '';
        if (cat !== selectedCategory && !it.category.includes(selectedCategory)) return false;
      }
      if (!norm) return true;
      return (
        it.name.toLowerCase().includes(norm) ||
        it.stats.toLowerCase().includes(norm) ||
        it.category.toLowerCase().includes(norm) ||
        it.summary.toLowerCase().includes(norm) ||
        (it.usersText?.toLowerCase().includes(norm) ?? false) ||
        (it.users?.some((u) => u.name.toLowerCase().includes(norm)) ?? false)
      );
    });
  }, [items, selectedTier, selectedCategory, query]);

  const tocItems: TocItem[] = [
    ...(showTierBoard && tierBoardTitle ? [{ id: tierBoardId, label: tierBoardTitle }] : []),
    { id: detailsId, label: detailsTitle },
    { id: gearSectionId, label: gearSectionTitle },
    ...(epiphanies && epiphanies.length > 0 && epiphaniesTitle
      ? [{ id: epiphaniesId, label: epiphaniesTitle }]
      : []),
    ...(catalysts && catalysts.length > 0 && catalystsTitle
      ? [{ id: catalystsId, label: catalystsTitle }]
      : []),
    ...(companions && companions.length > 0 && companionsTitle
      ? [{ id: companionsId, label: companionsTitle }]
      : []),
  ];

  return (
    <div className="space-y-4">
      <GameHeaderBanner {...banner} />

      <AppMediaTocBox items={tocItems} title={tocTitle} />

      <FilterBar
        options={tierOptions}
        value={selectedTier}
        onChange={setSelectedTier}
        secondaryOptions={categoryOptions}
        secondaryValue={selectedCategory}
        onSecondaryChange={setSelectedCategory}
        searchQuery={query}
        onSearchChange={setQuery}
        searchPlaceholder="Search equipment..."
      />

      {/* 1. AppMedia Visual Tier Board */}
      {showTierBoard && tierBoardTitle && (
        <section className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex-1 min-w-0">
              <AppMediaH2 id={tierBoardId}>{tierBoardTitle}</AppMediaH2>
            </div>
            {catalogHref && catalogLabel && (
              <Link
                prefetch={false}
                href={catalogHref}
                className="shrink-0 text-xs font-bold text-[#60a5fa] hover:underline"
              >
                {catalogLabel}
              </Link>
            )}
          </div>

          <div className="overflow-hidden rounded-none border border-[#232e47] bg-[#0e1422] divide-y divide-[#232e47]">
            {TIER_GROUPS.map((tier) => {
              const tierItems = filteredItems.filter((it) => it.tier === tier);
              if (tierItems.length === 0) return null;
              return (
                <div
                  key={tier}
                  className="grid grid-cols-[54px_minmax(0,1fr)] sm:grid-cols-[84px_minmax(0,1fr)]"
                >
                  <div className={`flex items-center justify-center border-r border-[#243049] p-2 ${getTierRowTintClass(tier)}`}>
                    <TierRankBadge tier={tier} size="md" />
                  </div>
                  <div className="flex flex-wrap items-start gap-2.5 sm:gap-3 p-2.5 sm:p-3.5">
                    {tierItems.map((it) => {
                      const isCard = it.imageAspect === 'card';
                      const isPortrait = it.imageAspect === 'portrait';
                      return (
                        <a
                          key={it.slug}
                          href={`#${it.slug}`}
                          title={it.name}
                          className={`group flex flex-col items-center text-center transition-transform hover:-translate-y-0.5 ${
                            isCard ? 'w-[144px] sm:w-[152px]' : isPortrait ? 'w-[100px] sm:w-[112px]' : 'w-[72px]'
                          }`}
                        >
                          <div
                            className={`overflow-hidden rounded-lg border-2 ${getTierBorderClass(
                              it.tier,
                            )} bg-[#090d16] shadow-sm ${
                              isCard ? 'w-full aspect-[2/1]' : isPortrait ? 'w-full aspect-[4/5]' : 'h-16 w-16 p-0.5'
                            }`}
                          >
                            <img
                              src={it.imageUrl}
                              alt={it.name}
                              className={`h-full w-full ${
                                isCard
                                  ? 'object-cover object-center'
                                  : isPortrait
                                  ? 'object-cover object-[50%_18%]'
                                  : 'object-contain'
                              }`}
                              loading="eager"
                              decoding="async"
                            />
                          </div>
                          <span className="mt-1 line-clamp-2 w-full text-[11.5px] font-bold leading-tight text-[#e2e8f0] group-hover:text-[#60a5fa]">
                            {it.name}
                          </span>
                        </a>
                      );
                    })}
                  </div>
                </div>
              );
            })}

            {filteredItems.length === 0 && (
              <div className="p-6 text-center text-xs text-[#9fb3d1]">
                No items match that filter.
              </div>
            )}
          </div>
        </section>
      )}

      {/* 2. Compact AppMedia Bordered Evaluation List (Fits Cleanly Inside 533px Center Column) */}
      <section className="space-y-3">
        <AppMediaH2 id={detailsId}>{detailsTitle}</AppMediaH2>

        <div className="overflow-hidden rounded-none border border-[#232e47] bg-[#0e1422] divide-y divide-[#1e293b]">
          <div className="hidden sm:grid sm:grid-cols-[200px_minmax(0,1fr)] bg-[#151e2e] border-b border-[#243049] text-[12px] font-extrabold text-[#dbeafe]">
            <div className="px-3 py-2 border-r border-[#243049] text-center">{itemColumnLabel}</div>
            <div className="px-3 py-2">{summaryColumnLabel} &amp; {statsColumnLabel}</div>
          </div>

          {filteredItems.map((it) => {
            const isCard = it.imageAspect === 'card';
            const isPortrait = it.imageAspect === 'portrait';
            return (
              <article
                key={it.slug}
                id={it.slug}
                className="scroll-mt-24 grid grid-cols-1 sm:grid-cols-[200px_minmax(0,1fr)] divide-y sm:divide-y-0 sm:divide-x divide-[#1e293b] hover:bg-[#141d31]/50 transition-colors"
              >
                <div className="flex sm:flex-col sm:items-center sm:text-center gap-2.5 p-2.5 sm:justify-center">
                  <div className="relative shrink-0">
                    <img
                      src={it.imageUrl}
                      alt={it.name}
                      className={`${
                        isCard
                          ? 'h-[75px] w-[150px] object-cover object-center'
                          : isPortrait
                          ? 'h-[140px] w-[112px] object-cover object-[50%_18%]'
                          : 'h-[56px] w-[56px] object-contain p-0.5'
                      } rounded border border-[#334155] bg-[#080b12]`}
                      loading="eager"
                      decoding="async"
                    />
                    <div className="absolute -top-1.5 -left-1.5">
                      <TierRankBadge tier={it.tier} size="xs" />
                    </div>
                  </div>
                  <div className="min-w-0">
                    <div className="text-[12.5px] font-extrabold text-[#60a5fa] leading-snug">{it.name}</div>
                    <div className="text-[10.5px] font-bold text-[#fbbf24]">{it.category}</div>
                  </div>
                </div>

                <div className="p-2.5 space-y-1.5 min-w-0">
                  <div className="text-[12px] font-bold text-[#93c5fd]">{it.stats}</div>
                  <p className="text-[13px] leading-[1.55] text-[#e2e8f0]">{it.summary}</p>
                  {it.users && it.users.length > 0 ? (
                    <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                      <span className="text-[11px] font-bold text-[#9fb3d1]">{usersColumnLabel}:</span>
                      {it.users.map((u) => (
                        <Link
                          key={`${it.slug}-${u.slug}`}
                          prefetch={false}
                          href={u.href}
                          className="inline-flex items-center gap-1 rounded border border-[#243049] bg-[#111827] px-1.5 py-0.5 text-[11px] font-bold text-white hover:border-[#3b82f6]"
                        >
                          {u.portraitUrl && (
                            <img
                              src={u.portraitUrl}
                              alt={u.name}
                              className="h-4 w-4 rounded-sm object-cover object-top"
                            />
                          )}
                          {u.name}
                        </Link>
                      ))}
                    </div>
                  ) : it.usersText ? (
                    <div className="text-[11.5px] font-semibold text-[#9fb3d1]">
                      <span className="text-[#64748b]">{usersColumnLabel}: </span>
                      {it.usersText}
                    </div>
                  ) : null}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 3. Gear / Armor / Emblem Sets Table */}
      <section className="space-y-3">
        <AppMediaH2 id={gearSectionId}>{gearSectionTitle}</AppMediaH2>
        {gearNotice && (
          <div className="rounded-none border border-[#232e47] bg-[#0e1422] p-3 text-[13px] text-[#dbe7f7] leading-[1.55]">
            {gearNotice}
          </div>
        )}

        <div className="overflow-hidden rounded-none border border-[#232e47] bg-[#0e1422] divide-y divide-[#1e293b]">
          <div className="hidden sm:grid sm:grid-cols-[190px_minmax(0,1fr)] bg-[#151e2e] border-b border-[#243049] text-[12px] font-extrabold text-[#dbeafe]">
            <div className="px-3 py-2 border-r border-[#243049]">{gearColumnLabel}</div>
            <div className="px-3 py-2">{gearBonusLabel} &amp; {gearPriorityLabel}</div>
          </div>

          {gearSets.map((gear) => (
            <article
              key={gear.id}
              id={gear.id}
              className="scroll-mt-24 grid grid-cols-1 sm:grid-cols-[190px_minmax(0,1fr)] divide-y sm:divide-y-0 sm:divide-x divide-[#1e293b]"
            >
              <div className="flex sm:flex-col sm:items-center sm:text-center gap-2.5 p-2.5 sm:justify-center">
                {gear.imageUrl && (
                  <img
                    src={gear.imageUrl}
                    alt={gear.name}
                    className="h-[60px] w-[60px] rounded border border-[#334155] bg-[#080b12] p-0.5 object-contain shrink-0"
                    loading="eager"
                    decoding="async"
                  />
                )}
                <div className="min-w-0">
                  <div className="text-[12.5px] font-extrabold text-white leading-snug">{gear.name}</div>
                  {gear.subtitle && (
                    <div className="text-[10.5px] font-bold text-[#93c5fd]">{gear.subtitle}</div>
                  )}
                </div>
              </div>
              <div className="p-2.5 space-y-1.5 min-w-0">
                <p className="text-[13px] leading-[1.55] text-[#e2e8f0]">{gear.bonus}</p>
                {gear.pieceItems && gear.pieceItems.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-1">
                    {gear.pieceItems.map((pc) => (
                      <div
                        key={`${gear.id}-${pc.slot}`}
                        className="flex items-center gap-2 rounded border border-[#1e293b] bg-[#090d16] p-1.5"
                      >
                        <img
                          src={pc.imageUrl}
                          alt={pc.name}
                          className="h-11 w-11 rounded border border-[#334155] bg-[#05080f] p-0.5 object-contain shrink-0"
                          loading="eager"
                          decoding="async"
                        />
                        <div className="min-w-0 text-[11px]">
                          <div className="font-extrabold text-white truncate">{pc.name}</div>
                          <div className="text-[#93c5fd] font-semibold">
                            {pc.slot} · <span className="text-[#fbbf24]">{pc.stat}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
                <div className="text-[12px] font-semibold text-[#93c5fd]">
                  <span className="text-[#9fb3d1]">{gearUsersLabel}: </span>
                  {gear.users}
                </div>
                <div className="text-[12px] font-semibold text-[#fbbf24]">
                  <span className="text-[#9fb3d1]">{gearPriorityLabel}: </span>
                  {gear.priorityStats}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {epiphanies && epiphanies.length > 0 && epiphaniesTitle && (
        <section className="space-y-3">
          <AppMediaH2 id={epiphaniesId}>{epiphaniesTitle}</AppMediaH2>
          {epiphaniesNotice && (
            <div className="rounded-none border border-[#232e47] bg-[#0e1422] p-3 text-[13px] text-[#dbe7f7] leading-[1.55]">
              {epiphaniesNotice}
            </div>
          )}
          <div className="overflow-hidden rounded-none border border-[#232e47] bg-[#0e1422] divide-y divide-[#1e293b]">
            <div className="hidden sm:grid sm:grid-cols-[190px_minmax(0,1fr)] bg-[#151e2e] border-b border-[#243049] text-[12px] font-extrabold text-[#dbeafe]">
              <div className="px-3 py-2 border-r border-[#243049]">Epiphany (5★ Relic)</div>
              <div className="px-3 py-2">Fixed Stats &amp; Epiphany Effect</div>
            </div>
            {epiphanies.map((ep) => (
              <article
                key={ep.slug}
                id={`epiphany-${ep.slug}`}
                className="scroll-mt-24 grid grid-cols-1 sm:grid-cols-[190px_minmax(0,1fr)] divide-y sm:divide-y-0 sm:divide-x divide-[#1e293b]"
              >
                <div className="flex sm:flex-col sm:items-center sm:text-center gap-2.5 p-2.5 sm:justify-center">
                  <div className="relative shrink-0">
                    <img
                      src={ep.imageUrl}
                      alt={ep.name}
                      className="h-[80px] w-[80px] rounded border border-[#334155] bg-[#080b12] p-0.5 object-contain"
                      loading="eager"
                      decoding="async"
                    />
                    <div className="absolute -top-1.5 -left-1.5">
                      <TierRankBadge tier={ep.tier} size="xs" />
                    </div>
                  </div>
                  <div className="min-w-0">
                    <div className="text-[12.5px] font-extrabold text-[#60a5fa] leading-snug">{ep.name}</div>
                    <div className="text-[10.5px] font-bold text-[#fbbf24]">{ep.level} · {ep.effectName}</div>
                  </div>
                </div>
                <div className="p-2.5 space-y-1 min-w-0">
                  <div className="text-[12px] font-bold text-[#93c5fd]">
                    Main: {ep.mainStat} · <span className="text-[#cbd5e1]">{ep.substats}</span>
                  </div>
                  <p className="text-[13px] leading-[1.55] text-[#e2e8f0]">{ep.effect}</p>
                  <div className="text-[12px] font-semibold text-[#fbbf24]">
                    <span className="text-[#9fb3d1]">Recommended Users: </span>
                    {ep.bestUsersText}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {catalysts && catalysts.length > 0 && catalystsTitle && (
        <section className="space-y-3">
          <AppMediaH2 id={catalystsId}>{catalystsTitle}</AppMediaH2>
          {catalystsNotice && (
            <div className="rounded-none border border-[#232e47] bg-[#0e1422] p-3 text-[13px] text-[#dbe7f7] leading-[1.55]">
              {catalystsNotice}
            </div>
          )}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {catalysts.map((cat) => (
              <article
                key={cat.slug}
                id={`catalyst-${cat.slug}`}
                className="scroll-mt-24 flex items-start gap-2.5 rounded-none border border-[#232e47] bg-[#0e1422] p-2.5"
              >
                <img
                  src={cat.imageUrl}
                  alt={cat.name}
                  className="h-11 w-11 rounded-full border border-[#334155] bg-[#080b12] p-0.5 object-contain shrink-0"
                  loading="eager"
                  decoding="async"
                />
                <div className="min-w-0 flex-1 space-y-0.5">
                  <div className="flex flex-wrap items-center justify-between gap-1">
                    <h3 className="text-[13px] font-extrabold text-white">{cat.name}</h3>
                    <span className="text-[10.5px] font-bold text-[#fbbf24]">
                      {cat.element} · {cat.timing}
                    </span>
                  </div>
                  <p className="text-[12.5px] leading-relaxed text-[#e2e8f0]">{cat.effect}</p>
                  <div className="text-[11px] font-semibold text-[#93c5fd]">{cat.bestUsers}</div>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {companions && companions.length > 0 && companionsTitle && (
        <section className="space-y-3">
          <AppMediaH2 id={companionsId}>{companionsTitle}</AppMediaH2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {companions.map((comp) => (
              <article
                key={comp.slug}
                id={comp.slug}
                className="scroll-mt-24 flex items-start gap-3 rounded-none border border-[#232e47] bg-[#0e1422] p-3"
              >
                <img
                  src={comp.imageUrl}
                  alt={comp.title}
                  className="h-14 w-14 rounded border-2 border-emerald-400/75 bg-[#090d16] p-0.5 object-contain shrink-0"
                  loading="lazy"
                  decoding="async"
                />
                <div className="min-w-0 flex-1 space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <span className="text-[11px] font-bold text-emerald-300">{comp.category}</span>
                    <span className="text-[11px] font-bold text-[#fbbf24]">{comp.element}</span>
                  </div>
                  <h3 className="text-[13.5px] font-extrabold text-white">{comp.title}</h3>
                  <div className="text-xs font-semibold text-[#93c5fd]">{comp.highlight}</div>
                  <p className="text-xs leading-relaxed text-[#cbd5e1]">{comp.note}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
