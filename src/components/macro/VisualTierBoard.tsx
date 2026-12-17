'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { AppMediaH2, AppMediaRankIcon } from '@/components/micro/AppMediaHeadings';
import { FaqAccordion, type FaqEntry } from '@/components/micro/FaqAccordion';
import { FilterBar, type FilterOption } from '@/components/micro/FilterBar';
import { PortraitCard } from '@/components/micro/PortraitCard';

export interface VisualBoardGroup {
  readonly id: string;
  readonly label: string;
  readonly badgeClass: string;
  readonly accentBorderClass?: string;
}

export interface VisualBoardMeta {
  readonly label: string;
  readonly value: string;
}

export interface VisualBoardItem {
  readonly slug: string;
  readonly name: string;
  readonly group: string;
  readonly tag: string;
  readonly tagClass?: string;
  readonly shortRole: string;
  readonly portraitUrl?: string;
  readonly fullArtUrl?: string;
  readonly accentGradient?: string;
  readonly summary: string;
  readonly detailHref?: string;
  readonly meta?: ReadonlyArray<VisualBoardMeta>;
}

interface VisualTierBoardProps {
  readonly groups: ReadonlyArray<VisualBoardGroup>;
  readonly items: ReadonlyArray<VisualBoardItem>;
  readonly searchPlaceholder?: string;
  readonly filterLabel?: string;
  readonly summaryHeading?: string;
  readonly faqs?: ReadonlyArray<FaqEntry>;
}

const STANDARD_RANK_TIERS = new Set(['SSS', 'SS', 'S', 'A', 'B', 'C']);

const SPECIAL_RANK_STYLES: Record<string, string> = {
  T0: 'bg-gradient-to-b from-[#dc2626] to-[#991b1b] border-[#f87171] text-white',
  'SS+': 'bg-gradient-to-b from-[#dc2626] to-[#b91c1c] border-[#fbbf24] text-[#fef08a]',
  'T0.5': 'bg-gradient-to-b from-[#0284c7] to-[#1d4ed8] border-[#7dd3fc] text-white',
  T1: 'bg-gradient-to-b from-[#334155] to-[#1e293b] border-[#94a3b8] text-white',
  D: 'bg-gradient-to-b from-[#475569] to-[#1e293b] border-[#94a3b8] text-[#e2e8f0]',
};

function RankColumnCell({ label }: { readonly label: string }) {
  const upper = label.toUpperCase();

  const badgeNode = STANDARD_RANK_TIERS.has(upper) ? (
    <AppMediaRankIcon tier={upper} size="md" />
  ) : SPECIAL_RANK_STYLES[upper] ? (
    <span
      className={`inline-flex min-w-[44px] items-center justify-center rounded border px-2 py-0.5 text-[15px] font-black tracking-tight shadow-sm ${SPECIAL_RANK_STYLES[upper]}`}
    >
      {label}
    </span>
  ) : (
    <span className="border-l-2 border-[#3b82f6] pl-1.5 text-center text-[11px] font-black uppercase tracking-wide text-[#e2e8f0] break-words">
      {label}
    </span>
  );

  return <div className="flex flex-col items-center gap-1">{badgeNode}</div>;
}

export function VisualTierBoard({
  groups,
  items,
  searchPlaceholder = 'Search...',
  summaryHeading = 'Role Evaluations & Meta Summary',
  faqs,
}: VisualTierBoardProps) {
  const [selectedTag, setSelectedTag] = useState<string>('ALL');
  const [query, setQuery] = useState<string>('');

  const filterOptions: ReadonlyArray<FilterOption> = useMemo(() => {
    const seen = new Set<string>();
    const list: FilterOption[] = [{ value: 'ALL', label: 'All' }];
    for (const item of items) {
      if (!seen.has(item.tag)) {
        seen.add(item.tag);
        list.push({ value: item.tag, label: item.tag });
      }
    }
    return list;
  }, [items]);

  const filteredItems = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return items.filter((item) => {
      if (selectedTag !== 'ALL' && item.tag !== selectedTag) return false;
      if (!normalized) return true;
      return (
        item.name.toLowerCase().includes(normalized) ||
        item.tag.toLowerCase().includes(normalized) ||
        (item.meta?.some((m) => m.value.toLowerCase().includes(normalized)) ?? false)
      );
    });
  }, [items, selectedTag, query]);

  return (
    <div className="space-y-3">
      <FilterBar
        options={filterOptions}
        value={selectedTag}
        onChange={setSelectedTag}
        searchQuery={query}
        onSearchChange={setQuery}
        searchPlaceholder={searchPlaceholder}
      />

      <div className="overflow-hidden rounded-none border border-[#232e47] bg-[#0e1422] divide-y divide-[#232e47]">
        {groups.map((group) => {
          const bandItems = filteredItems.filter((item) => item.group === group.id);
          if (bandItems.length === 0) return null;

          return (
            <section
              key={group.id}
              className="grid grid-cols-[62px_minmax(0,1fr)] sm:grid-cols-[76px_minmax(0,1fr)]"
            >
              <div className="flex items-center justify-center border-r border-[#243049] bg-[#151e2e] p-2">
                <RankColumnCell label={group.label} />
              </div>

              <div className="p-2.5">
                <div className="grid grid-cols-4 sm:grid-cols-5 gap-2">
                  {bandItems.map((item) => (
                    <PortraitCard
                      key={item.slug}
                      name={item.name}
                      imageUrl={item.portraitUrl}
                      href={item.detailHref}
                      size="appmedia"
                      fallbackGradient={item.accentGradient}
                      eager
                    />
                  ))}
                </div>
              </div>
            </section>
          );
        })}

        {filteredItems.length === 0 && (
          <div className="p-6 text-center text-xs text-[#9fb3d1]">
            No characters match that filter.
          </div>
        )}
      </div>

      {filteredItems.length > 0 && (
        <section className="space-y-2.5 pt-1">
          <AppMediaH2 id="meta-evaluations">{summaryHeading}</AppMediaH2>
          <div className="overflow-hidden rounded-none border border-[#232e47] bg-[#0e1422] divide-y divide-[#1e293b]">
            {filteredItems.map((item) => (
              <div
                key={`eval-${item.slug}`}
                className="grid grid-cols-1 sm:grid-cols-[175px_minmax(0,1fr)] gap-2 p-2.5 text-[12.5px]"
              >
                <div className="flex items-start gap-2 min-w-0">
                  <span className="inline-block shrink-0 rounded border border-[#334155] bg-[#161f33] px-1.5 py-0.5 text-[10.5px] font-black text-[#fbbf24]">
                    {item.group}
                  </span>
                  <div className="min-w-0">
                    {item.detailHref ? (
                      <Link
                        prefetch={false}
                        href={item.detailHref}
                        className="font-extrabold text-[#60a5fa] hover:underline break-words"
                      >
                        {item.name}
                      </Link>
                    ) : (
                      <span className="font-extrabold text-white break-words">{item.name}</span>
                    )}
                    <div className="text-[11px] font-semibold text-[#9fb3d1] truncate">
                      {item.tag} · {item.shortRole}
                    </div>
                  </div>
                </div>
                <p className="text-[#dbe7f7] leading-relaxed min-w-0">{item.summary}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {faqs && faqs.length > 0 && <FaqAccordion items={faqs} />}
    </div>
  );
}
