'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import type { GameWikiDataset } from '@/domain/schemas';
import {
  AppMediaH2,
  AppMediaH3,
  AppMediaIconCell,
} from '@/components/micro/AppMediaHeadings';
import { TierRankBadge } from '@/components/micro/TierRankBadge';
import { AppMediaStrategyFooter } from '@/components/medium/AppMediaStrategyBlocks';
import { STAR_SAVIOR_CHARACTERS_FAQS } from '@/application/seo.service';
import { FaqAccordion } from '@/components/micro/FaqAccordion';

export function CharacterDatabaseMacro({ dataset }: { dataset: GameWikiDataset }) {
  const { game, characters } = dataset;
  const [selectedElement, setSelectedElement] = useState<string>('ALL');
  const [selectedRole, setSelectedRole] = useState<string>('ALL');
  const [selectedRarity, setSelectedRarity] = useState<string>('ALL');
  const [selectedPool, setSelectedPool] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filtered = useMemo(() => {
    return characters.filter((c) => {
      if (selectedElement !== 'ALL' && c.element !== selectedElement) return false;
      if (selectedRole !== 'ALL' && c.role !== selectedRole) return false;
      if (selectedRarity !== 'ALL' && c.rarity !== selectedRarity) return false;
      if (selectedPool !== 'ALL' && (c.staticData?.pool || 'Standard') !== selectedPool) return false;
      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase();
        const matchName = c.name.toLowerCase().includes(q);
        const matchCv = (c.staticData?.profile?.cv || '').toLowerCase().includes(q);
        if (!matchName && !matchCv && !c.element.toLowerCase().includes(q) && !c.role.toLowerCase().includes(q)) {
          return false;
        }
      }
      return true;
    });
  }, [characters, selectedElement, selectedRole, selectedRarity, selectedPool, searchQuery]);

  const ssrFiltered = filtered.filter((c) => c.rarity === 'SSR');
  const srFiltered = filtered.filter((c) => c.rarity === 'SR');

  return (
    <div className="space-y-6">
      {/* H1 Header Box */}
      <section className="rounded-lg border border-[#243049] bg-[#111726] p-4 sm:p-5 space-y-3">
        <div className="flex items-center gap-3.5">
          <img
            src={game.iconUrl}
            alt="All 61 Characters List"
            className="h-14 w-14 rounded-lg border border-[#3b82f6]/50 object-cover shrink-0"
            loading="eager"
          />
          <div>
            <div className="text-[12.5px] font-bold text-[#93c5fd]">
              Updated: 2026/12/23 · {game.patchVersion} · All 61 Saviors
            </div>
            <h1 className="mt-0.5 text-lg sm:text-xl font-black text-white">
              Complete Character List &amp; Lv.200 Stats Database (61 Saviors)
            </h1>
          </div>
        </div>
        <p className="text-[13.5px] text-[#e8eff8] leading-relaxed">
          Complete database of all 61 playable SSR and SR characters in Star Savior. Filter by Attribute, Class, Rarity, or Gacha Pool to inspect Lv.200 combat stats, Rescue Journey training aptitudes, Voice Actors (CV), and build guides.
        </p>
      </section>

      {/* H2: キャラ一覧 */}
      <section className="rounded-lg border border-[#243049] bg-[#111726] p-4 space-y-4">
        <AppMediaH2 id="character-list-filter" badge="61 UNITS">
          Star Savior Character List & Filter
        </AppMediaH2>

        {/* Filter Bar */}
        <div className="rounded-lg border border-[#243049] bg-[#0f1626] p-3 space-y-2.5">
          <div className="no-scrollbar flex flex-nowrap overflow-x-auto sm:flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setSelectedElement('ALL')}
              className={`shrink-0 whitespace-nowrap rounded px-2.5 py-1 text-[12px] font-bold ${
                selectedElement === 'ALL' ? 'bg-[#2563eb] text-white' : 'bg-[#161f33] text-[#e8eff8]'
              }`}
            >
              All ({characters.length})
            </button>
            {game.elementsConfig.map((el) => (
              <button
                key={el.key}
                type="button"
                onClick={() => setSelectedElement(el.key === selectedElement ? 'ALL' : el.key)}
                className={`shrink-0 whitespace-nowrap inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-[12px] font-bold border ${
                  selectedElement === el.key
                    ? 'border-[#3b82f6] bg-[#2563eb] text-white'
                    : 'border-[#243049] bg-[#161f33] text-[#e8eff8]'
                }`}
              >
                <img src={el.iconUrl} alt={el.label} className="h-3.5 w-3.5 object-contain" loading="lazy" decoding="async" />
                <span>{el.label}</span>
              </button>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="no-scrollbar flex flex-nowrap overflow-x-auto sm:flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setSelectedRole('ALL')}
                className={`shrink-0 whitespace-nowrap rounded px-2.5 py-1 text-[12px] font-bold ${
                  selectedRole === 'ALL' ? 'bg-[#2563eb] text-white' : 'bg-[#161f33] text-[#e8eff8]'
                }`}
              >
                All Classes
              </button>
              {game.rolesConfig.map((rl) => (
                <button
                  key={rl.key}
                  type="button"
                  onClick={() => setSelectedRole(rl.key === selectedRole ? 'ALL' : rl.key)}
                  className={`shrink-0 whitespace-nowrap inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-[12px] font-bold border ${
                    selectedRole === rl.key
                      ? 'border-[#3b82f6] bg-[#2563eb] text-white'
                      : 'border-[#243049] bg-[#161f33] text-[#e8eff8]'
                  }`}
                >
                  <img src={rl.iconUrl} alt={rl.label} className="h-3.5 w-3.5 object-contain" loading="lazy" decoding="async" />
                  <span>{rl.label}</span>
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {(['ALL', 'SSR', 'SR'] as const).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setSelectedRarity(r)}
                  className={`rounded px-2.5 py-1 text-[12.5px] font-bold ${
                    selectedRarity === r ? 'bg-[#2563eb] text-white' : 'bg-[#161f33] text-[#e8eff8]'
                  }`}
                >
                  {r === 'ALL' ? 'All Rarities' : r}
                </button>
              ))}
              {(['ALL', 'Standard', 'Limited'] as const).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setSelectedPool(p)}
                  className={`rounded px-2.5 py-1 text-[12.5px] font-bold ${
                    selectedPool === p ? 'bg-[#2563eb] text-white' : 'bg-[#161f33] text-[#e8eff8]'
                  }`}
                >
                  {p === 'ALL' ? 'All Pools' : p}
                </button>
              ))}
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search name or CV..."
                className="flex-1 sm:flex-none rounded border border-[#243049] bg-[#090d16] px-2.5 py-1 text-[12.5px] text-white placeholder-[#8c9db8] focus:border-[#3b82f6] focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* AppMedia SSR / SR Visual Icon Grid */}
        {ssrFiltered.length > 0 && (
          <div className="space-y-2">
            <AppMediaH3>SSR Characters ({ssrFiltered.length})</AppMediaH3>
            <div className="flex flex-wrap gap-2.5 pt-1">
              {ssrFiltered.map((c) => (
                <AppMediaIconCell
                  key={c.slug}
                  href={`/starsavior/characters/${c.slug}`}
                  name={c.name}
                  imageUrl={c.imageUrl}
                  rarity="SSR"
                  topLeftIconUrl={c.staticData?.attributeIconUrl}
                  topRightIconUrl={c.staticData?.classIconUrl}
                  badgeText={c.staticData?.appMediaTier || c.overallTier}
                  size="md"
                />
              ))}
            </div>
          </div>
        )}

        {srFiltered.length > 0 && (
          <div className="space-y-2">
            <AppMediaH3>SR Characters ({srFiltered.length})</AppMediaH3>
            <div className="flex flex-wrap gap-2.5 pt-1">
              {srFiltered.map((c) => (
                <AppMediaIconCell
                  key={c.slug}
                  href={`/starsavior/characters/${c.slug}`}
                  name={c.name}
                  imageUrl={c.imageUrl}
                  rarity="SR"
                  topLeftIconUrl={c.staticData?.attributeIconUrl}
                  topRightIconUrl={c.staticData?.classIconUrl}
                  badgeText={c.staticData?.appMediaTier || c.overallTier}
                  size="md"
                />
              ))}
            </div>
          </div>
        )}

        {/* Complete Lv.200 Stats & Journey Aptitudes Table */}
        <div id="stats-comparison-table" className="pt-2">
          <AppMediaH3>Complete Character Stats & Journey Aptitudes ({filtered.length})</AppMediaH3>
        </div>

        {/* Single Responsive AppMedia 2-Col Stat Database */}
        <div className="overflow-hidden rounded-none border border-[#232e47] bg-[#0e1422] divide-y divide-[#232e47]">
          <div className="hidden sm:grid sm:grid-cols-[200px_minmax(0,1fr)] border-b border-[#232e47] bg-[#161f33] text-[12px] font-extrabold text-[#c8d4e6]">
            <div className="px-3 py-2 border-r border-[#232e47]">Character ({filtered.length})</div>
            <div className="px-3 py-2">Ranks, Combat Stats &amp; Journey Aptitudes</div>
          </div>

          {filtered.map((c) => {
            const js = c.staticData?.journeyStats;
            return (
              <div
                key={c.slug}
                className="grid grid-cols-1 sm:grid-cols-[200px_minmax(0,1fr)] divide-y sm:divide-y-0 sm:divide-x divide-[#232e47] hover:bg-[#141d30] transition-colors"
              >
                <div className="p-2.5 bg-[#0c1220]/70">
                  <Link prefetch={false} href={`/starsavior/characters/${c.slug}`} className="group flex items-start gap-2.5">
                    <img
                      src={c.imageUrl}
                      alt={c.name}
                      className="h-12 w-12 rounded-[2px] border border-[#eab308]/70 object-cover shrink-0 bg-[#090d16]"
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="text-[13px] font-extrabold text-[#60a5fa] group-hover:text-white leading-snug">
                        {c.name}
                      </div>
                      <div className="flex flex-wrap items-center gap-1">
                        <TierRankBadge tier={c.staticData?.appMediaTier || c.overallTier} size="sm" />
                        <span className="rounded-[2px] border border-[#eab308]/60 bg-[#eab308]/15 px-1 py-0.2 text-[10px] font-black text-[#fde047]">
                          {c.rarity}
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold text-[#cbd5e1]">
                        <span className="inline-flex items-center gap-1 text-white">
                          {c.staticData?.attributeIconUrl && (
                            <img src={c.staticData.attributeIconUrl} alt="" className="h-3.5 w-3.5 object-contain" loading="lazy" decoding="async" />
                          )}
                          <span>{c.element}</span>
                        </span>
                        <span className="inline-flex items-center gap-1">
                          {c.staticData?.classIconUrl && (
                            <img src={c.staticData.classIconUrl} alt="" className="h-3.5 w-3.5 object-contain" loading="lazy" decoding="async" />
                          )}
                          <span>{c.role}</span>
                        </span>
                      </div>
                    </div>
                  </Link>
                </div>

                <div className="p-2.5 space-y-1.5 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-[11.5px]">
                    <span className="font-bold text-[#c8d4e6]">{c.staticData?.pool || 'Standard'}</span>
                    <span className="text-[#475569]">·</span>
                    <span className="font-bold text-[#9fb3d1]">
                      Reroll: <strong className="text-[#fbbf24]">{c.staticData?.appMediaRerollTier || c.rerollTier}</strong>
                    </span>
                    <span className="text-[#475569]">·</span>
                    <span className="text-[#cbd5e1]">{c.staticData?.attackType || 'Slash Damage'}</span>
                  </div>
                  <div className="rounded-[2px] bg-[#141c2e] border border-[#1e293b] px-2.5 py-1.5 font-mono text-[12px] font-extrabold text-white">
                    HP {c.baseStats.hp.toLocaleString('en-US')} · ATK {c.baseStats.atk.toLocaleString('en-US')} · DEF {c.baseStats.def.toLocaleString('en-US')} · SPD {c.baseStats.spd}
                  </div>
                  {js && (
                    <div className="text-[11.5px] font-semibold text-[#c8d4e6]">
                      Journey: POW {js.power} / HLT {js.vitality} / END {js.endurance} / FOC {js.focus} / PRO {js.protection}
                    </div>
                  )}
                  {c.staticData?.profile?.cv && (
                    <div className="text-[11px] text-[#9fb3d1]">CV: {c.staticData.profile.cv}</div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* H2: Voice Actors (CV), Affiliations, Birthdays & Heights Database */}
      <section className="space-y-3">
        <AppMediaH2 id="profile-cv-database" badge="PROFILES & CV">
          Voice Actors (CV), Affiliations, Birthdays & Heights List ({filtered.length} Saviors)
        </AppMediaH2>
        <p className="text-[13.5px] text-[#e8eff8] leading-relaxed">
          Complete character profile registry for all playable Saviors, including Japanese Voice Actors (CV), Starlight Squad / faction affiliations, birthdays, heights, character titles, and acquisition methods.
        </p>

        {/* Single Responsive AppMedia 2-Col Profile Directory */}
        <div className="overflow-hidden rounded-none border border-[#232e47] bg-[#0e1422] divide-y divide-[#232e47]">
          <div className="hidden sm:grid sm:grid-cols-[195px_minmax(0,1fr)] border-b border-[#232e47] bg-[#161f33] text-[12px] font-extrabold text-[#c8d4e6]">
            <div className="px-3 py-2 border-r border-[#232e47]">Character</div>
            <div className="px-3 py-2">CV, Faction, Profile &amp; Obtain</div>
          </div>

          {filtered.map((c) => {
            const prof = c.staticData?.profile;
            return (
              <div
                key={`prof-${c.slug}`}
                className="grid grid-cols-1 sm:grid-cols-[195px_minmax(0,1fr)] divide-y sm:divide-y-0 sm:divide-x divide-[#232e47] hover:bg-[#141d30] transition-colors"
              >
                <div className="p-2.5 bg-[#0c1220]/70">
                  <Link
                    prefetch={false}
                    href={`/starsavior/characters/${c.slug}#profile-cv-lore`}
                    className="flex items-center gap-2.5 group"
                  >
                    <img
                      src={c.imageUrl}
                      alt={c.name}
                      className="h-10 w-10 rounded-[2px] border border-[#334155] object-cover shrink-0 bg-[#090d16]"
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="min-w-0">
                      <div className="font-extrabold text-[#60a5fa] group-hover:text-white text-[13px] truncate">
                        {c.name}
                      </div>
                      <div className="text-[11px] text-[#c8d4e6] font-bold">
                        {c.rarity} · {c.element}
                      </div>
                    </div>
                  </Link>
                </div>

                <div className="p-2.5 space-y-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[12px]">
                    <span className="font-extrabold text-white">CV: {prof?.cv || 'TBA'}</span>
                    <span className="text-[#e8eff8] font-semibold">
                      Faction: <strong className="text-white">{prof?.affiliation || 'Voyager Guild'}</strong>
                    </span>
                    {prof?.birthday && (
                      <span className="text-[#9fb3d1]">
                        Birthday: <strong className="text-[#93c5fd]">{prof.birthday}</strong>
                      </span>
                    )}
                    {prof?.height && (
                      <span className="text-[#9fb3d1]">
                        Height: <strong className="font-mono text-white">{prof.height}</strong>
                      </span>
                    )}
                  </div>
                  {(prof?.origin || prof?.obtain || c.staticData?.pool) && (
                    <div className="text-[11.5px] text-[#cbd5e1]">
                      {prof?.origin && (
                        <span className="font-extrabold text-[#fbbf24] mr-2">{prof.origin}</span>
                      )}
                      <span>{prof?.obtain || c.staticData?.pool || 'Standard Gacha'}</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <FaqAccordion items={STAR_SAVIOR_CHARACTERS_FAQS} />

      <AppMediaStrategyFooter />
    </div>
  );
}
