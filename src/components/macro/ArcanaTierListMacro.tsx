'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import type { GameWikiDataset } from '@/domain/schemas';
import {
  AppMediaH2,
  AppMediaH3,
  AppMediaH4,
  AppMediaEyecatchBanner,
  AppMediaIconCell,
} from '@/components/micro/AppMediaHeadings';
import { TierRankBadge } from '@/components/micro/TierRankBadge';
import { getTierRowTintClass } from '@/domain/tier-ranks';
import { AppMediaTocBox } from '@/components/medium/AppMediaTocAndWidgets';
import {
  AppMediaDetailedArcanaEvalTable,
  AppMediaStrategyFooter,
} from '@/components/medium/AppMediaStrategyBlocks';
import { STAR_SAVIOR_ARCANA_FAQS } from '@/application/seo.service';
import { FaqAccordion } from '@/components/micro/FaqAccordion';

const ARCANA_TOC = [
  {
    id: 'arcana-tier-matrix',
    label: 'Strongest Arcana Ranking & Tier Matrix',
    subItems: [
      { id: 'arcana-top-tyria', label: 'The Strongest is "Customized Training to Cover Weaknesses"' },
      { id: 'arcana-top-frey', label: '"The Indomitable Masterpiece" is Equally Powerful' },
      { id: 'arcana-top-carnelia', label: '"Death for the Flowers" With Stigmata of Insight' },
    ],
  },
  {
    id: 'arcana-latest-news',
    label: 'Strongest Arcana Latest Release Info',
    subItems: [
      { id: 'arcana-new-dedication', label: 'Lacy: Butterfly Dream SSR Arcana "A Dedication to You" (S Rank)' },
      { id: 'arcana-new-dance-at-dawn', label: 'Carnelia: Nightfall\'s Eve SSR Arcana "Dance at Dawn" (A Rank)' },
    ],
  },
  {
    id: 'arcana-brief-overviews',
    label: 'Brief Overview of Strongest Arcana by Rank (SS–C)',
    subItems: [
      { id: 'arcana-rank-ss', label: 'SS Rank (Tier 1)' },
      { id: 'arcana-rank-s', label: 'S Rank (Tier 2)' },
      { id: 'arcana-rank-a', label: 'A Rank (Tier 3)' },
      { id: 'arcana-rank-b', label: 'B Rank (Tier 4)' },
    ],
  },
  {
    id: 'arcana-complete-database',
    label: 'Complete 87 Arcana Cards Database (SSR / SR / R)',
  },
  {
    id: 'arcana-evaluation-criteria',
    label: 'Strongest Arcana Evaluation Criteria',
  },
];

const TAG_COLUMNS = ['Power', 'Health', 'Endurance', 'Focus', 'Protect'] as const;

export function ArcanaTierListMacro({ dataset }: { dataset: GameWikiDataset }) {
  const { game, characters, arcana } = dataset;
  const [selectedRarity, setSelectedRarity] = useState<string>('ALL');
  const [selectedTag, setSelectedTag] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [mobileMatrixView, setMobileMatrixView] = useState<boolean>(true);

  const ssrArcana = useMemo(() => arcana.filter((a) => a.rarity === 'SSR'), [arcana]);

  const filteredDatabase = useMemo(() => {
    return arcana.filter((a) => {
      if (selectedRarity !== 'ALL' && a.rarity !== selectedRarity) return false;
      if (selectedTag !== 'ALL' && a.staticData?.statTag !== selectedTag) return false;
      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase();
        const matchName = a.name.toLowerCase().includes(q);
        const matchChar = (a.staticData?.characterName || '').toLowerCase().includes(q);
        const matchPot = a.effectSummary.toLowerCase().includes(q);
        if (!matchName && !matchChar && !matchPot) return false;
      }
      return true;
    });
  }, [arcana, selectedRarity, selectedTag, searchQuery]);

  return (
    <div className="space-y-6">
      {/* H1 Header Box */}
      <section className="rounded-lg border border-[#243049] bg-[#111726] p-4 sm:p-5 space-y-3">
        <div className="flex items-center gap-3.5">
          <img
            src={game.iconUrl}
            alt="Strongest Arcana Tier List"
            className="h-14 w-14 rounded-lg border border-[#eab308]/60 object-cover shrink-0"
            loading="eager"
          />
          <div>
            <div className="text-[12.5px] font-bold text-[#93c5fd]">
              Updated: 2026/12/23 · {game.patchVersion} · All 87 Arcana Cards
            </div>
            <h1 className="mt-0.5 text-lg sm:text-xl font-black text-white">
              Strongest Arcana Ranking, Tier List &amp; 87-Card Encyclopedia
            </h1>
          </div>
        </div>

        <AppMediaEyecatchBanner
          src="/banners/starsavior/eyecatch/rank_arcana.webp"
          alt="Star Savior Strongest Arcana Tier List & Rankings"
        />

        <p className="text-[13.5px] text-[#e8eff8] leading-relaxed">
          This page presents the Star Savior Strongest Arcana Ranking (Tier List) and complete 87-card encyclopedia. Use this guide to check the best SSR, SR, and R Arcana Special Potentials, Training Tag bonuses (Power, Health, Endurance, Focus, Protect), and Rescue Journey event effects.
        </p>

        {/* Top Ranking Switcher Table */}
        <div className="overflow-hidden rounded-lg border border-[#243049] bg-[#0f1626]">
          <div className="grid grid-cols-2 sm:grid-cols-3 divide-x divide-y divide-[#1e293b] text-center text-[13.5px] font-bold">
            <Link prefetch={false} href="/starsavior/tier-list" className="py-2.5 text-[#60a5fa] hover:bg-[#17223b]">
              Strongest Characters
            </Link>
            <Link prefetch={false} href="/starsavior/arcana" className="bg-[#2563eb]/25 py-2.5 text-white">
              Strongest Arcana
            </Link>
            <Link prefetch={false} href="/starsavior/guides/pvp-tier-list" className="py-2.5 text-[#60a5fa] hover:bg-[#17223b]">
              Strongest PvP Characters
            </Link>
            <Link prefetch={false} href="/starsavior/reroll" className="py-2.5 text-[#60a5fa] hover:bg-[#17223b]">
              Reroll Rankings
            </Link>
            <Link prefetch={false} href="/starsavior/guides/sr-characters" className="py-2.5 text-[#60a5fa] hover:bg-[#17223b]">
              Recommended SR Chars
            </Link>
            <Link prefetch={false} href="/starsavior/guides/sr-arcana" className="py-2.5 text-[#60a5fa] hover:bg-[#17223b]">
              Recommended SR Arcana
            </Link>
          </div>
        </div>

        <AppMediaTocBox items={ARCANA_TOC} />
      </section>

      {/* H2: Strongest Arcana Ranking (Tag-Split Tier Matrix) */}
      <section className="rounded-lg border border-[#243049] bg-[#111726] p-4 space-y-4 text-[13.5px] text-[#e8eff8] leading-relaxed">
        <AppMediaH2 id="arcana-tier-matrix" badge="52 SSR CARDS">
          Strongest Arcana Ranking (By Training Tag)
        </AppMediaH2>

        {/* View Switcher: Compact Zero-Overflow Rows vs Scrollable 5-Tag Matrix */}
        <div className="flex items-center justify-between gap-2 rounded-none border border-[#232e47] bg-[#0e1422] px-3 py-2">
          <span className="text-[12.5px] font-extrabold text-[#c8d4e6]">Layout:</span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setMobileMatrixView(false)}
              className={`rounded-none px-2.5 py-1 text-[12.5px] font-extrabold transition-colors ${
                !mobileMatrixView
                  ? 'bg-[#2563eb] text-white'
                  : 'bg-[#161f33] text-[#e8eff8]'
              }`}
            >
              Compact Tiers
            </button>
            <button
              type="button"
              onClick={() => setMobileMatrixView(true)}
              className={`rounded-none px-2.5 py-1 text-[12.5px] font-extrabold transition-colors ${
                mobileMatrixView
                  ? 'bg-[#2563eb] text-white'
                  : 'bg-[#161f33] text-[#e8eff8]'
              }`}
            >
              By Tag Matrix
            </button>
          </div>
        </div>

        {/* Single-Mounted SSR Arcana Tier View */}
        {!mobileMatrixView ? (
          <div className="overflow-x-clip rounded-none border border-[#232e47] bg-[#0e1422]">
            <table className="w-full border-collapse">
              <tbody>
                {(['SS', 'S', 'A', 'B', 'C', 'D'] as const).map((tierKey, idx) => {
                  const rowCards = ssrArcana.filter(
                    (a) => (a.staticData?.appMediaTier || a.tier) === tierKey
                  );
                  return (
                    <tr key={tierKey} className="border-b last:border-b-0 border-[#1e293b]">
                      <td className={`w-20 p-2 text-center align-middle border-r border-[#232e47] ${getTierRowTintClass(tierKey)}`}>
                        <TierRankBadge tier={tierKey} size="sm" subLabel={`Tier ${idx + 1}`} />
                      </td>
                      <td className="p-2.5">
                        {rowCards.length === 0 ? (
                          <div className="py-3 text-center text-[12.5px] text-[#475569]">—</div>
                        ) : (
                          <div className="flex flex-wrap gap-2">
                            {rowCards.map((a) => (
                              <AppMediaIconCell
                                key={a.slug}
                                href={`#${a.slug}`}
                                name={a.name}
                                imageUrl={a.imageUrl}
                                rarity="SSR"
                                topLeftIconUrl={a.staticData?.statTagIconUrl}
                                badgeText={(a.staticData?.statTag || 'POW').slice(0, 3).toUpperCase()}
                                size="sm"
                              />
                            ))}
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="overflow-hidden rounded-none border border-[#232e47] bg-[#0e1422]">
            <table className="w-full table-fixed border-collapse">
              <thead>
                <tr className="border-b border-[#232e47] bg-[#161f33] text-[10.5px] sm:text-[11.5px] font-extrabold text-[#e8eff8]">
                  <th className="w-[46px] sm:w-[58px] px-1 py-2 text-center border-r border-[#232e47]">RANK</th>
                  {TAG_COLUMNS.map((tag) => (
                    <th key={tag} className="px-1 py-2 text-center border-r last:border-r-0 border-[#232e47] leading-tight">
                      {tag}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1e293b]">
                {(['SS', 'S', 'A', 'B', 'C', 'D'] as const).map((tierKey, idx) => {
                  const rowCards = ssrArcana.filter((a) => (a.staticData?.appMediaTier || a.tier) === tierKey);
                  return (
                    <tr key={tierKey} className="hover:bg-[#111827]/60">
                      <td className={`p-1 sm:p-1.5 text-center align-middle border-r border-[#232e47] ${getTierRowTintClass(tierKey)}`}>
                        <TierRankBadge tier={tierKey} size="sm" subLabel={`Tier ${idx + 1}`} />
                      </td>
                      {TAG_COLUMNS.map((tag) => {
                        const cellCards = rowCards.filter((a) => (a.staticData?.statTag || 'Power') === tag);
                        return (
                          <td key={tag} className="p-1 sm:p-1.5 align-top border-r last:border-r-0 border-[#1e293b]">
                            {cellCards.length === 0 ? (
                              <div className="py-3 text-center text-[11px] text-[#475569]">—</div>
                            ) : (
                              <div className="flex flex-col items-center gap-2">
                                {cellCards.map((a) => (
                                  <AppMediaIconCell
                                    key={a.slug}
                                    href={`#${a.slug}`}
                                    name={a.name}
                                    imageUrl={a.imageUrl}
                                    rarity="SSR"
                                    topLeftIconUrl={a.staticData?.statTagIconUrl}
                                    size="xs"
                                  />
                                ))}
                              </div>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        <AppMediaH3 id="arcana-top-tyria">
          The Strongest Arcana is &quot;Customized Training to Cover Weaknesses&quot;
        </AppMediaH3>
        <p>
          Tyria&apos;s featured SSR Arcana <strong className="text-white">&quot;Customized Training to Cover Weaknesses&quot;</strong> (Power Tag / Universal Bonus) grants the Special Potential <strong className="text-[#fbbf24]">[Sharp Offensive] (+6% ATK & +6% Crit Rate)</strong> and provides a massive +5 Power training bonus. Because it frees up Stellar Archive slots for other stats and fits every single Attacker in the game, it is the #1 priority Arcana to level.
        </p>

        <AppMediaH3 id="arcana-top-frey">
          &quot;The Indomitable Masterpiece&quot; is Equally Powerful
        </AppMediaH3>
        <p>
          Frey&apos;s featured SSR Arcana <strong className="text-white">&quot;The Indomitable Masterpiece&quot;</strong> (Power Tag / Universal Bonus) grants <strong className="text-[#fbbf24]">[Sturdy Destruction] (+12% Crit DMG & +4% Max HP)</strong> alongside [Sense of Attack] (+5% ATK). Its hybrid Crit DMG + Max HP boost makes it top-tier for both Attackers and offensive Supporters/Defenders like Emilly and Asherah: Waltz of Starlight.
        </p>

        <AppMediaH3 id="arcana-top-carnelia">
          &quot;Death for the Flowers&quot; With Stigmata of Insight (+18% Crit Rate)
        </AppMediaH3>
        <p>
          Carnelia&apos;s featured SSR Arcana <strong className="text-white">&quot;Death for the Flowers&quot;</strong> (Endurance Tag / Universal Bonus) grants the coveted <strong className="text-[#fbbf24]">[Stigmata of Insight] (+18% Crit Rate)</strong> alongside +4 Bonus Potential Points and +4 Power training bonuses—making it an irreplaceable staple in high-rank Rescue Journey decks.
        </p>
      </section>

      {/* H2: Strongest Arcana Latest Release Info */}
      <section className="rounded-lg border border-[#243049] bg-[#111726] p-4 space-y-3 text-[13.5px] text-[#e8eff8] leading-relaxed">
        <AppMediaH2 id="arcana-latest-news" badge="NEW">
          Strongest Arcana Latest Release Info
        </AppMediaH2>
        <AppMediaH3 id="arcana-new-dedication">
          Lacy: Butterfly Dream SSR Arcana &quot;A Dedication to You&quot; (S Rank)
        </AppMediaH3>
        <p>
          Lacy: Butterfly Dream&apos;s featured SSR Arcana <strong className="text-white">&quot;A Dedication to You&quot;</strong> is a <strong className="text-[#fbbf24]">Power Tag</strong> card delivering strong universal Power training support for Sun and Assassin carries. Rated <strong className="text-[#fbbf24]">S Rank</strong> overall and <strong className="text-[#fbbf24]">★★★★★</strong> on its extended pickup banner (~Dec 25, 2026 JST).
        </p>

        <AppMediaH3 id="arcana-new-dance-at-dawn">
          Carnelia: Nightfall&apos;s Eve SSR Arcana &quot;Dance at Dawn&quot; (A Rank)
        </AppMediaH3>
        <p>
          Carnelia: Nightfall&apos;s Eve&apos;s featured SSR Arcana <strong className="text-white">&quot;Dance at Dawn&quot;</strong> is a <strong className="text-[#fbbf24]">Health Tag</strong> card tailored for Ultimate-loop builds. Rated <strong className="text-[#fbbf24]">A Rank</strong> overall (<strong className="text-white">B Rank</strong> for rerolling) and <strong className="text-[#fbbf24]">★★★☆☆</strong> on her pickup banner (~Jan 1, 2027 JST).
        </p>
      </section>

      {/* H2: 最強アルカナの簡易解説 */}
      <section className="rounded-lg border border-[#243049] bg-[#111726] p-4 space-y-5">
        <AppMediaH2 id="arcana-brief-overviews">Brief Overview of Strongest SSR Arcana by Rank</AppMediaH2>
        {(['SS', 'S', 'A', 'B', 'C', 'D'] as const).map((tierKey, idx) => {
          const group = ssrArcana.filter((a) => (a.staticData?.appMediaTier || a.tier) === tierKey);
          return (
            <div key={tierKey} className="space-y-2.5">
              <AppMediaH3 id={`arcana-rank-${tierKey.toLowerCase()}`}>
                {tierKey} Rank (Tier {idx + 1}) — {group.length} SSR Arcana Cards
              </AppMediaH3>
              <AppMediaDetailedArcanaEvalTable arcanaList={group} />
            </div>
          );
        })}
      </section>

      {/* H2: Complete 87 Arcana Encyclopedia (SSR / SR / R) */}
      <section className="rounded-lg border border-[#243049] bg-[#111726] p-4 space-y-4">
        <AppMediaH2 id="arcana-complete-database" badge="87 CARDS">
          Complete 87 Arcana Encyclopedia (SSR / SR / R)
        </AppMediaH2>

        <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#243049] bg-[#0f1626] p-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {(['ALL', 'SSR', 'SR', 'R'] as const).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setSelectedRarity(r)}
                className={`rounded px-2.5 py-1 text-[12.5px] font-bold ${
                  selectedRarity === r ? 'bg-[#2563eb] text-white' : 'bg-[#161f33] text-[#e8eff8]'
                }`}
              >
                {r === 'ALL' ? `All Rarities (${arcana.length})` : r}
              </button>
            ))}
            <span className="mx-1 text-[#334155]">|</span>
            <button
              type="button"
              onClick={() => setSelectedTag('ALL')}
              className={`rounded px-2.5 py-1 text-[12.5px] font-bold ${
                selectedTag === 'ALL' ? 'bg-[#2563eb] text-white' : 'bg-[#161f33] text-[#e8eff8]'
              }`}
            >
              All Tags
            </button>
            {TAG_COLUMNS.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setSelectedTag(tag === selectedTag ? 'ALL' : tag)}
                className={`rounded px-2.5 py-1 text-[12.5px] font-bold ${
                  selectedTag === tag ? 'bg-[#2563eb] text-white' : 'bg-[#161f33] text-[#e8eff8]'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search Arcana, Savior, Potential..."
            className="w-full sm:w-auto rounded border border-[#243049] bg-[#090d16] px-3 py-1.5 sm:py-1 text-[12.5px] text-white placeholder-[#8c9db8] focus:border-[#3b82f6] focus:outline-none"
          />
        </div>

        {/* Single Responsive AppMedia 2-Column Encyclopedia (Zero Duplication & Zero Overflow) */}
        <div className="overflow-hidden rounded-none border border-[#232e47] bg-[#0e1422] divide-y divide-[#232e47]">
          <div className="hidden sm:grid sm:grid-cols-[195px_minmax(0,1fr)] border-b border-[#232e47] bg-[#161f33] text-[12px] font-extrabold text-[#c8d4e6]">
            <div className="px-3 py-2 border-r border-[#232e47]">Arcana Card ({filteredDatabase.length})</div>
            <div className="px-3 py-2">Unique Effect, Potentials &amp; Journey Events</div>
          </div>

          {filteredDatabase.map((a) => (
            <article
              key={a.slug}
              id={a.slug}
              className="scroll-mt-24 grid grid-cols-1 sm:grid-cols-[195px_minmax(0,1fr)] divide-y sm:divide-y-0 sm:divide-x divide-[#232e47] hover:bg-[#141d30] transition-colors"
            >
              <div className="p-2.5 space-y-1.5 bg-[#0c1220]/70">
                <div className="flex items-start gap-2.5">
                  <img
                    src={a.imageUrl}
                    alt={a.name}
                    className="h-14 w-14 rounded-[2px] border border-[#eab308]/70 object-cover shrink-0 bg-[#090d16]"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex flex-wrap items-center gap-1">
                      <TierRankBadge tier={a.staticData?.appMediaTier || a.tier} size="sm" />
                      <span className="rounded-[2px] bg-[#eab308]/15 border border-[#eab308]/50 px-1 py-0.2 text-[10.5px] font-black text-[#fbbf24]">
                        {a.rarity}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-[2px] bg-[#161f33] border border-[#263452] px-1.5 py-0.5 text-[10.5px] font-bold text-white">
                      {a.staticData?.statTagIconUrl && (
                        <img
                          src={a.staticData.statTagIconUrl}
                          alt=""
                          className="h-3.5 w-3.5 object-contain"
                          loading="lazy"
                          decoding="async"
                        />
                      )}
                      <span>{a.staticData?.statTag || 'Power'} Tag</span>
                    </span>
                  </div>
                </div>

                <div className="font-extrabold text-white text-[13px] leading-snug">{a.name}</div>
                <div className="text-[11px] font-semibold text-[#60a5fa] leading-snug">
                  {a.staticData?.classBonus || 'Universal Bonus'} · {a.staticData?.statBonusType || 'Stat Bonus'}
                </div>

                {a.staticData?.characterName && a.staticData.characterName !== '-' && (
                  <div className="flex items-center gap-1.5 pt-0.5 text-[11.5px] font-bold text-[#e8eff8]">
                    {a.staticData.characterIconUrl && (
                      <img
                        src={a.staticData.characterIconUrl}
                        alt=""
                        className="h-5 w-5 rounded-full object-cover border border-[#334155] shrink-0"
                        loading="lazy"
                        decoding="async"
                      />
                    )}
                    <span className="truncate">{a.staticData.characterName}</span>
                  </div>
                )}

                {a.staticData?.evalBullets && a.staticData.evalBullets.length > 0 && (
                  <ul className="space-y-0.5 text-[11px] text-[#cbd5e1] pt-0.5">
                    {a.staticData.evalBullets.map((eb, idx) => (
                      <li key={idx}>• {eb}</li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="p-2.5 space-y-2 min-w-0">
                {a.staticData?.uniqueEffect && (
                  <div className="rounded-[2px] border border-[#eab308]/40 bg-[#eab308]/10 px-2.5 py-1.5 text-[12px]">
                    <span className="font-extrabold text-[#fde047]">
                      Unique Effect (Unlock {a.staticData.uniqueEffect.unlockLevel}):{' '}
                    </span>
                    <span className="text-white font-semibold">{a.staticData.uniqueEffect.effect}</span>
                  </div>
                )}

                {(a.staticData?.potentials || []).length > 0 ? (
                  <div className="space-y-1">
                    {a.staticData?.potentials?.map((p, i) => (
                      <div key={i} className="text-[12.5px] text-[#e2e8f0] leading-snug">
                        <span className="font-extrabold text-[#93c5fd]">[{p.name}]</span>{' '}
                        <span>{p.effect}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-[12.5px] text-[#e8eff8] leading-snug">{a.effectSummary}</div>
                )}

                {(a.staticData?.supportBonuses || []).length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-0.5">
                    {a.staticData?.supportBonuses?.map((sb, i) => (
                      <span
                        key={i}
                        className="rounded-[2px] bg-[#161f33] border border-[#232e47] px-1.5 py-0.5 text-[11px] text-[#c8d4e6]"
                      >
                        {sb.label}: <strong className="text-white">{sb.value}</strong>
                      </span>
                    ))}
                  </div>
                )}

                {a.staticData?.journeyEvents && a.staticData.journeyEvents.length > 0 && (
                  <details className="rounded-[2px] border border-[#1e293b] bg-[#0b101b] p-2 text-[12px]">
                    <summary className="cursor-pointer font-extrabold text-[#60a5fa] select-none">
                      Rescue Journey Events &amp; Choices ({a.staticData.journeyEvents.length} Events)
                    </summary>
                    <div className="mt-2 space-y-2 border-t border-[#1e293b] pt-2">
                      {a.staticData.journeyEvents.map((ev, eIdx) => (
                        <div key={eIdx} className="space-y-1">
                          <div className="font-extrabold text-[#fbbf24]">{ev.eventTitle}</div>
                          <div className="space-y-1 pl-2 border-l-2 border-[#232e47]">
                            {ev.choices.map((ch, cIdx) => (
                              <div key={cIdx} className="text-[11.5px]">
                                <span className="font-bold text-[#93c5fd]">{ch.choice}: </span>
                                <span className="text-[#e8eff8]">{ch.outcomes.join(' / ')}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </details>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* H2: Strongest Arcana Evaluation Criteria */}
      <section className="space-y-3 text-[13.5px] text-[#e8eff8] leading-relaxed">
        <AppMediaH2 id="arcana-evaluation-criteria">Strongest Arcana Evaluation Criteria</AppMediaH2>
        <AppMediaH3>Overall Adoption Rate Across Decks is the Core Metric</AppMediaH3>
        <p>
          Our Arcana tier list evaluates cards based on how frequently they are adopted into optimal 5-card Rescue Journey decks across the entire roster.
        </p>
        <AppMediaH3>ATK, Crit Rate, Crit DMG, and Speed Potentials Are Weighted Highest</AppMediaH3>
        <p>
          Because Rescue Journey stat caps flatten out raw stat differences at high investment, an Arcana card&apos;s <strong className="text-white">Special Potential</strong> and <strong className="text-white">Common Potentials</strong> (especially ATK, Crit Rate, Crit DMG, and Speed) have the largest impact on final combat performance.
        </p>
        <AppMediaH3>Power, Endurance & Health Tag Arcana Have Higher Base Value</AppMediaH3>
        <p>
          Power Tag cards (required for every Attacker) and Endurance/Health Tag cards with Universal Class Bonuses can be slotted into almost any Savior&apos;s Journey deck, earning higher baseline scores than restrictive class-locked cards.
        </p>
        <AppMediaH4>Same-Character Bonus & Unique Potentials</AppMediaH4>
        <p>
          Matching an Arcana card with its featured Title Savior activates the <strong className="text-[#fbbf24]">Same-Character Bonus</strong> and unlocks Savior-Exclusive Unique Potentials (such as Tanya&apos;s &quot;Master of Fried Food&quot; or Smile: Sunshine Cat&apos;s &quot;Vacation Prep Starts with Shopping!&quot;).
        </p>
      </section>

      <FaqAccordion items={STAR_SAVIOR_ARCANA_FAQS} />

      <AppMediaStrategyFooter characters={characters} />
    </div>
  );
}
