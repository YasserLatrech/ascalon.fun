import React from 'react';
import Link from 'next/link';
import { AppMediaTocBox, type TocItem } from '@/components/medium/AppMediaTocAndWidgets';
import {
  AppMediaH2,
  AppMediaH3,
} from '@/components/micro/AppMediaHeadings';
import { TierRankBadge } from '@/components/micro/TierRankBadge';
import { FaqAccordion, type FaqEntry } from '@/components/micro/FaqAccordion';
import { PortraitCard } from '@/components/micro/PortraitCard';

export interface BuildWeaponRecommendation {
  readonly name: string;
  readonly rank: string;
  readonly stats: string;
  readonly reason: string;
  readonly imageUrl?: string;
  readonly imageAspect?: 'square' | 'card' | 'portrait';
  readonly rarity?: string;
  readonly href?: string;
}

export interface BuildGearRecommendation {
  readonly name: string;
  readonly pieces: string;
  readonly priorityStats: string;
  readonly note: string;
  readonly imageUrl?: string;
  readonly imageAspect?: 'square' | 'card' | 'portrait';
  readonly rarity?: string;
  readonly href?: string;
}

export interface BuildEpiphanyItem {
  readonly name: string;
  readonly rank: string;
  readonly level: string;
  readonly mainStat: string;
  readonly substats: string;
  readonly effect: string;
  readonly addendumPriority?: string;
  readonly imageUrl: string;
  readonly rarity?: string;
  readonly href?: string;
}

export interface BuildCatalystItem {
  readonly socket: string;
  readonly powerCost: string;
  readonly name: string;
  readonly element: string;
  readonly timing: string;
  readonly effect: string;
  readonly imageUrl: string;
}

export interface BuildSkillKitEntry {
  readonly slot: string;
  readonly name: string;
  readonly resourceNote?: string;
  readonly description: string;
  readonly methodNodes: ReadonlyArray<string>;
}

export interface BuildMaterialsSummary {
  readonly totalOunce: string;
  readonly ascensionItems: ReadonlyArray<{
    readonly name: string;
    readonly qty: string;
    readonly tierBreakdown?: string;
    readonly imageUrl: string;
  }>;
  readonly skillItems: ReadonlyArray<{
    readonly name: string;
    readonly qty: string;
    readonly imageUrl: string;
  }>;
}

export interface BuildTeamReplacement {
  readonly slug: string;
  readonly name: string;
  readonly attribute: string;
  readonly portraitUrl: string;
  readonly note: string;
  readonly href: string;
}

export interface BuildSkillPriorityItem {
  readonly name: string;
  readonly priority: string;
  readonly note: string;
}

export interface BuildDupePriorityItem {
  readonly level: string;
  readonly impact: string;
  readonly summary: string;
}

export interface BuildSlotStatItem {
  readonly slot: string;
  readonly stat: string;
  readonly iconUrl?: string;
}

export interface BuildRatingMetric {
  readonly label: string;
  readonly value: string;
  readonly isTier?: boolean;
}

export interface BuildTeamMember {
  readonly slug: string;
  readonly name: string;
  readonly portraitUrl: string;
  readonly href: string;
}

export interface BuildRecommendedTeam {
  readonly id: string;
  readonly name: string;
  readonly tag: string;
  readonly href: string;
  readonly summary: string;
  readonly members: ReadonlyArray<BuildTeamMember>;
}

export interface CharacterBuildViewProps {
  readonly name: string;
  readonly tier: string;
  readonly subtitle: string;
  readonly portraitUrl: string;
  readonly fullArtUrl?: string;
  readonly accentHex: string;
  readonly backHref: string;
  readonly backLabel: string;
  readonly specs: ReadonlyArray<{
    readonly label: string;
    readonly value: string;
    readonly iconUrl?: string;
  }>;
  readonly overview: string;
  readonly ratings?: ReadonlyArray<BuildRatingMetric>;
  readonly strengths?: ReadonlyArray<string>;
  readonly weaponsTitle: string;
  readonly weapons: ReadonlyArray<BuildWeaponRecommendation>;
  readonly weaponsCatalogHref?: string;
  readonly weaponsCatalogLabel?: string;
  readonly gearTitle: string;
  readonly gearSets: ReadonlyArray<BuildGearRecommendation>;
  readonly epiphaniesTitle?: string;
  readonly epiphanies?: ReadonlyArray<BuildEpiphanyItem>;
  readonly catalystsTitle?: string;
  readonly catalysts?: ReadonlyArray<BuildCatalystItem>;
  readonly catalystNote?: string;
  readonly mainStatsBySlot?: ReadonlyArray<BuildSlotStatItem>;
  readonly substatPriority?: string;
  readonly skillKitsTitle?: string;
  readonly skillKits?: ReadonlyArray<BuildSkillKitEntry>;
  readonly skillPriority: ReadonlyArray<BuildSkillPriorityItem>;
  readonly dupePriority: ReadonlyArray<BuildDupePriorityItem>;
  readonly materialsTitle?: string;
  readonly materials?: BuildMaterialsSummary;
  readonly teamReplacements?: ReadonlyArray<BuildTeamReplacement>;
  readonly rotationSteps: ReadonlyArray<string>;
  readonly recommendedTeams: ReadonlyArray<BuildRecommendedTeam>;
  readonly faqItems?: ReadonlyArray<FaqEntry>;
  readonly prevChar?: { readonly name: string; readonly href: string };
  readonly nextChar?: { readonly name: string; readonly href: string };
}

function getRarityBorderClass(rarity?: string): string {
  if (rarity === 'SS' || rarity === 'SSR' || rarity === '5★' || rarity === '6★') {
    return 'border-[#eab308]/80';
  }
  if (rarity === 'S' || rarity === 'SR' || rarity === '4★') {
    return 'border-[#a855f7]/80';
  }
  return 'border-[#38bdf8]/75';
}

function extractTierRank(rankStr: string): string | null {
  const m = rankStr.match(/\b(SSS|SS|S|A|B|C)\b/i);
  return m ? m[1].toUpperCase() : null;
}

function getImpactBadgeClass(impact: string): string {
  const lower = impact.toLowerCase();
  if (lower.includes('spike') || lower.includes('high') || lower.includes('core') || lower.includes('best')) {
    return 'bg-rose-500/20 text-rose-300 border-rose-500/40';
  }
  if (lower.includes('endgame') || lower.includes('luxury')) {
    return 'bg-purple-500/20 text-purple-300 border-purple-500/40';
  }
  return 'bg-amber-400/20 text-amber-300 border-amber-400/40';
}

export function CharacterBuildView({
  name,
  tier,
  subtitle,
  portraitUrl,
  fullArtUrl,
  accentHex,
  backHref,
  backLabel,
  specs,
  overview,
  ratings,
  strengths,
  weaponsTitle,
  weapons,
  weaponsCatalogHref,
  weaponsCatalogLabel,
  gearTitle,
  gearSets,
  epiphaniesTitle,
  epiphanies,
  catalystsTitle,
  catalysts,
  catalystNote,
  mainStatsBySlot,
  substatPriority,
  skillKitsTitle,
  skillKits,
  skillPriority,
  dupePriority,
  materialsTitle,
  materials,
  teamReplacements,
  rotationSteps,
  recommendedTeams,
  faqItems,
  prevChar,
  nextChar,
}: CharacterBuildViewProps) {
  const heroArt = fullArtUrl || portraitUrl;
  const hasSlotTable = (mainStatsBySlot && mainStatsBySlot.length > 0) || Boolean(substatPriority);
  const hasEpiphanies = Boolean(epiphanies && epiphanies.length > 0);
  const hasCatalysts = Boolean(catalysts && catalysts.length > 0);
  const hasSkillKits = Boolean(skillKits && skillKits.length > 0);
  const hasMaterials = Boolean(materials && (materials.ascensionItems.length > 0 || materials.skillItems.length > 0));

  const tocItems: TocItem[] = [
    { id: 'evaluation', label: `${name} Evaluation & Basic Info` },
    { id: 'weapons-build', label: `${name}'s ${weaponsTitle}` },
    {
      id: 'gear-sets',
      label: `${name}'s ${gearTitle}`,
      subItems: hasSlotTable
        ? [{ id: 'main-stats', label: 'Recommended Main Stats & Slot Priority' }]
        : undefined,
    },
    ...(hasEpiphanies
      ? [{ id: 'epiphany-build', label: `${name}'s ${epiphaniesTitle || 'Recommended Epiphany'}` }]
      : []),
    ...(hasCatalysts
      ? [{ id: 'catalyst-reactor', label: `${name}'s ${catalystsTitle || 'Reactor Catalysts'}` }]
      : []),
    ...(recommendedTeams.length > 0
      ? [{ id: 'recommended-teams', label: `${name}'s Recommended Party Formations` }]
      : []),
    ...(hasSkillKits
      ? [{ id: 'skill-kit', label: `${name}'s ${skillKitsTitle || 'Full Skill Kit & Method Upgrades'}` }]
      : []),
    { id: 'skills-dupes', label: 'Skill Priority & Psyche Breakpoints' },
    ...(hasMaterials
      ? [{ id: 'upgrade-materials', label: `${name}'s ${materialsTitle || 'Ascension & Skill Materials'}` }]
      : []),
    { id: 'combat-rotation', label: `${name}'s Combat Rotation & Usage` },
    ...(fullArtUrl ? [{ id: 'illustrations', label: `${name} Standing Artwork` }] : []),
    { id: 'faq', label: `${name} Build FAQ` },
  ];

  const resolvedFaqs: ReadonlyArray<FaqEntry> =
    faqItems && faqItems.length > 0
      ? faqItems
      : [
          {
            q: `What tier is ${name}?`,
            a: `${name} (${subtitle}) is ranked ${tier} Tier overall. ${overview}`,
          },
          ...(weapons[0]
            ? [
                {
                  q: `What is the best build for ${name}?`,
                  a: `Top recommended equipment is ${weapons[0].name} paired with ${gearSets[0]?.name ?? 'role-matched gear'} focusing on ${gearSets[0]?.priorityStats ?? 'primary offensive or utility stats'}.`,
                },
              ]
            : []),
        ];

  const defaultRatings: ReadonlyArray<BuildRatingMetric> =
    ratings && ratings.length > 0
      ? ratings
      : [
          { label: 'Overall Tier', value: tier, isTier: ['SSS', 'SS+', 'SS', 'S', 'A', 'B'].includes(tier) },
          { label: 'Primary Role', value: specs[2]?.value || specs[1]?.value || 'Core', isTier: false },
          { label: 'F2P Value', value: 'High', isTier: false },
        ];

  const ratingColsClass =
    defaultRatings.length >= 4
      ? 'grid-cols-2 sm:grid-cols-4'
      : defaultRatings.length === 3
      ? 'grid-cols-3'
      : 'grid-cols-2';

  return (
    <div className="space-y-5">
      {/* 0. Page H1 Article Header */}
      <section className="rounded-none border border-[#232e47] bg-[#0e1422] p-3.5 space-y-2">
        <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
          <span className="rounded-[2px] border border-[#334155] bg-[#161f33] px-1.5 py-0.5 text-[#38bdf8]">
            {tier} Tier Build Guide
          </span>
          <span className="text-[#9fb3d1]">{subtitle}</span>
        </div>
        <h1 className="text-[19px] sm:text-[21px] font-black leading-snug tracking-tight text-white">
          {name} Best Build, Equipment &amp; Teams
        </h1>
        <p className="geo-summary text-[13px] leading-relaxed text-[#e2e8f0]">{overview}</p>
      </section>

      {/* 1. Evaluation Header & Basic Info */}
      <section className="space-y-3">
        <AppMediaH2 id="evaluation">{`${name} Evaluation & Basic Info`}</AppMediaH2>

        <div className="grid grid-cols-1 sm:grid-cols-[190px_minmax(0,1fr)] gap-3 items-start">
          {/* Standing Portrait & Tier Tag (AppMedia Left Card) */}
          <div className="flex flex-col items-center rounded-none border border-[#232e47] bg-[#0d1320] p-2.5 space-y-2">
            <div className="relative flex w-full items-center justify-center overflow-hidden rounded-[2px] border border-[#232e47] bg-[#080b12] p-1">
              <img
                src={heroArt}
                alt={name}
                className="block h-auto w-auto max-w-full max-h-[300px] object-contain"
                loading="eager"
                decoding="async"
              />
            </div>
            <div className="text-center w-full space-y-0.5">
              <div className="text-[15px] font-black text-white">{name}</div>
              <div className="text-[11.5px] font-semibold text-[#9fb3d1] leading-snug">{subtitle}</div>
              <Link
                prefetch={false}
                href={backHref}
                className="mt-1 inline-block text-[11.5px] font-bold text-[#60a5fa] hover:underline"
              >
                {backLabel.startsWith('←') ? backLabel : `← ${backLabel}`}
              </Link>
            </div>
          </div>

          {/* AppMedia Basic Spec Table + Evaluation Summary */}
          <div className="min-w-0 space-y-2.5">
            <div className="overflow-hidden rounded-none border border-[#232e47] bg-[#0e1422] divide-y divide-[#232e47] text-[12.5px]">
              {specs.map((spec) => (
                <div key={spec.label} className="flex items-stretch">
                  <div className="w-28 shrink-0 bg-[#161f33] px-2.5 py-2 font-extrabold text-[#93c5fd] border-r border-[#232e47]">
                    {spec.label}
                  </div>
                  <div className="min-w-0 flex-1 px-3 py-2 font-bold text-white leading-snug break-words flex items-center gap-2">
                    {spec.iconUrl && (
                      <img
                        src={spec.iconUrl}
                        alt=""
                        width={30}
                        height={30}
                        className="h-[30px] w-[30px] shrink-0 object-contain"
                        loading="eager"
                        decoding="async"
                      />
                    )}
                    <span>{spec.value}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Evaluation Summary */}
            <div className="rounded-none border border-[#232e47] bg-[#0e1422] p-3 space-y-1.5">
              <p className="text-[12.5px] leading-relaxed text-[#e2e8f0]">{overview}</p>
              {strengths && strengths.length > 0 && (
                <ul className="pt-1 space-y-1 text-[12.5px] text-[#dbe7f7] leading-relaxed">
                  {strengths.map((pt) => (
                    <li key={pt} className="flex items-start gap-1.5">
                      <span className="text-[#3b82f6] font-bold">•</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>

        {/* Full-Width AppMedia Tier Rating Box with Real Rank Icons */}
        <div
          className={`overflow-hidden rounded-none border border-[#232e47] bg-[#0e1422] grid ${ratingColsClass} divide-x divide-y sm:divide-y-0 divide-[#232e47] text-center text-[12.5px]`}
        >
          {defaultRatings.map((cell) => {
            return (
              <div key={cell.label} className="flex flex-col min-w-0">
                <div className="border-b border-[#232e47] bg-[#161f33] px-2 py-1.5 text-[11px] font-extrabold uppercase tracking-tight text-[#c8d4e6]">
                  {cell.label}
                </div>
                <div className="flex-1 flex items-center justify-center py-2 px-2">
                  {cell.isTier ? (
                    <TierRankBadge tier={cell.value} size="sm" />
                  ) : (
                    <span className="font-black text-[#fbbf24] text-[11.5px] leading-snug break-words">
                      {cell.value}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Collapsible AppMedia TOC */}
      <AppMediaTocBox items={tocItems} title={`${name} Build Guide Contents`} />

      {/* 2. H2: Weapons / Motives / Arc Discs / Loss Records / Anima (Single Responsive Table) */}
      <section className="space-y-3">
        <AppMediaH2 id="weapons-build">{`${name}'s ${weaponsTitle}`}</AppMediaH2>

        <div className="overflow-hidden rounded-none border border-[#232e47] bg-[#0e1422] divide-y divide-[#232e47]">
          <div className="hidden sm:grid sm:grid-cols-[205px_minmax(0,1fr)] border-b border-[#232e47] bg-[#161f33] text-[12px] font-extrabold text-[#c8d4e6]">
            <div className="px-3 py-2 border-r border-[#232e47] text-center">Weapon / Equipment</div>
            <div className="px-3 py-2">Stats &amp; Evaluation</div>
          </div>

          {weapons.map((w) => {
            const tierRank = extractTierRank(w.rank);
            const isCard = w.imageAspect === 'card';
            const imgCls =
              w.imageAspect === 'portrait'
                ? 'w-[116px] h-[145px] object-cover object-[50%_18%] rounded bg-[#090d16]'
                : isCard
                ? 'w-[156px] h-[78px] object-cover object-center rounded bg-[#090d16]'
                : 'h-16 w-16 object-contain rounded bg-[#090d16] p-0.5';

            const itemMedia = (
              <div className="flex flex-col items-center text-center gap-1.5">
                {w.imageUrl && (
                  <img
                    src={w.imageUrl}
                    alt={w.name}
                    className={`${imgCls} border-2 ${getRarityBorderClass(w.rarity)} shrink-0 shadow-sm`}
                    loading="eager"
                    decoding="async"
                  />
                )}
                <div className="min-w-0 space-y-1">
                  <span className="block font-extrabold text-[13px] leading-snug text-[#60a5fa] group-hover:underline">
                    {w.name}
                  </span>
                  <div className="flex justify-center">
                    {tierRank ? (
                      <TierRankBadge tier={tierRank} size="sm" />
                    ) : (
                      <span className="inline-block rounded border border-amber-400/40 bg-amber-400/15 px-1.5 py-0.5 text-[10.5px] font-black text-amber-300">
                        {w.rank}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );

            return (
              <div
                key={w.name}
                className="grid grid-cols-1 sm:grid-cols-[205px_minmax(0,1fr)] hover:bg-[#141d31]/50 transition-colors"
              >
                <div className="p-2.5 sm:border-r sm:border-[#243049] border-b sm:border-b-0 border-[#1e293b] flex items-center justify-center">
                  {w.href ? (
                    <Link prefetch={false} href={w.href} className="group block">
                      {itemMedia}
                    </Link>
                  ) : (
                    itemMedia
                  )}
                </div>
                <div className="p-2.5 space-y-1 min-w-0">
                  <div className="text-[12px] font-bold text-[#93c5fd] leading-snug">{w.stats}</div>
                  <p className="text-[12.5px] text-[#e2e8f0] leading-relaxed">{w.reason}</p>
                </div>
              </div>
            );
          })}

          {weaponsCatalogHref && (
            <div className="bg-[#151e2e] px-3 py-2 text-center">
              <Link
                prefetch={false}
                href={weaponsCatalogHref}
                className="text-[12.5px] font-extrabold text-[#60a5fa] hover:text-[#93c5fd] hover:underline"
              >
                {weaponsCatalogLabel || 'Full Equipment Tier List →'}
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* 3. H2: Recommended Gear Sets & Main Stats */}
      <section className="space-y-3">
        <AppMediaH2 id="gear-sets">{`${name}'s ${gearTitle}`}</AppMediaH2>

        <div className="overflow-hidden rounded-none border border-[#232e47] bg-[#0e1422] divide-y divide-[#232e47] text-[13px]">
          {gearSets.map((g, idx) => (
            <div key={g.name}>
              <div className="border-b border-[#232e47] bg-[#161f33] px-3 py-2 text-[12px] font-extrabold text-[#c8d4e6] flex flex-wrap items-center justify-between gap-2">
                <span>{idx === 0 ? 'Best-in-Slot Set' : 'Alternative Set'}</span>
                <span style={{ color: accentHex }}>{g.pieces}</span>
              </div>
              <div className="p-3 space-y-2">
                <div className="flex items-start gap-3 rounded-none border border-[#232e47] bg-[#111827] p-2.5">
                  {g.imageUrl && (
                    <img
                      src={g.imageUrl}
                      alt={g.name}
                      className={`h-16 w-16 rounded border-2 ${getRarityBorderClass(
                        g.rarity,
                      )} bg-[#090d16] p-0.5 object-contain shrink-0`}
                      loading="eager"
                      decoding="async"
                    />
                  )}
                  <div className="min-w-0 flex-1 space-y-1">
                    {g.href ? (
                      <Link
                        prefetch={false}
                        href={g.href}
                        className="font-extrabold text-[#60a5fa] hover:underline text-[13.5px] block"
                      >
                        {g.name}
                      </Link>
                    ) : (
                      <div className="font-extrabold text-white text-[13.5px]">{g.name}</div>
                    )}
                    <div className="text-[12px] font-semibold text-[#fbbf24]">{g.priorityStats}</div>
                  </div>
                </div>
                <p className="text-[12.5px] leading-relaxed text-[#cbd5e1]">{g.note}</p>
              </div>
            </div>
          ))}
        </div>

        {hasSlotTable && (
          <>
            <AppMediaH3 id="main-stats">Recommended Main Stats &amp; Substat Priority</AppMediaH3>
            <div className="overflow-x-auto rounded-none border border-[#232e47] bg-[#0e1422]">
              <table className="w-full border-collapse text-left text-[13px]">
                <tbody className="divide-y divide-[#1e293b]">
                  {mainStatsBySlot?.map((row) => (
                    <tr key={row.slot}>
                      <th className="w-28 sm:w-44 bg-[#161f33] px-3 py-2.5 font-extrabold text-[#93c5fd] border-r border-[#243049]">
                        <div className="flex items-center gap-2">
                          {row.iconUrl && (
                            <img
                              src={row.iconUrl}
                              alt={row.slot}
                              className="h-12 w-12 rounded border border-[#334155] bg-[#090d16] object-contain shrink-0"
                              loading="eager"
                              decoding="async"
                            />
                          )}
                          <span>{row.slot}</span>
                        </div>
                      </th>
                      <td className="px-3.5 py-2.5 font-bold text-white">{row.stat}</td>
                    </tr>
                  ))}
                  {substatPriority && (
                    <tr>
                      <th className="w-28 sm:w-44 bg-[#161f33] px-3 py-2.5 font-extrabold text-[#93c5fd] border-r border-[#243049]">
                        Substat Priority
                      </th>
                      <td className="px-3.5 py-2.5 font-semibold text-[#fbbf24]">
                        {substatPriority}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </>
        )}
      </section>

      {hasEpiphanies && epiphanies && (
        <section className="space-y-3">
          <AppMediaH2 id="epiphany-build">{`${name}'s ${epiphaniesTitle || 'Recommended Epiphany'}`}</AppMediaH2>
          <div className="overflow-hidden rounded-none border border-[#232e47] bg-[#0e1422] divide-y divide-[#232e47]">
            <div className="hidden sm:grid sm:grid-cols-[205px_minmax(0,1fr)] border-b border-[#232e47] bg-[#161f33] text-[12px] font-extrabold text-[#c8d4e6]">
              <div className="px-3 py-2 border-r border-[#232e47] text-center">Epiphany (5★ Relic)</div>
              <div className="px-3 py-2">Fixed Stats &amp; Effect</div>
            </div>
            {epiphanies.map((ep) => {
              const epRank = extractTierRank(ep.rank);
              const media = (
                <div className="flex flex-col items-center text-center gap-1.5">
                  <img
                    src={ep.imageUrl}
                    alt={ep.name}
                    className={`h-[88px] w-[88px] rounded border-2 ${getRarityBorderClass(ep.rarity || 'SS')} bg-[#090d16] p-0.5 object-contain shrink-0`}
                    loading="eager"
                    decoding="async"
                  />
                  <div className="min-w-0 space-y-1">
                    <span className="block font-extrabold text-[13px] leading-snug text-[#60a5fa] group-hover:underline">
                      {ep.name}
                    </span>
                    <div className="flex flex-wrap items-center justify-center gap-1.5">
                      {epRank ? <TierRankBadge tier={epRank} size="xs" /> : null}
                      <span className="text-[10.5px] font-bold text-[#fbbf24]">{ep.level}</span>
                    </div>
                  </div>
                </div>
              );
              return (
                <div key={ep.name} className="grid grid-cols-1 sm:grid-cols-[205px_minmax(0,1fr)]">
                  <div className="p-2.5 sm:border-r sm:border-[#243049] border-b sm:border-b-0 border-[#1e293b] flex items-center justify-center">
                    {ep.href ? (
                      <Link prefetch={false} href={ep.href} className="group block">
                        {media}
                      </Link>
                    ) : (
                      media
                    )}
                  </div>
                  <div className="p-2.5 space-y-1 min-w-0 text-[12.5px]">
                    <div className="font-bold text-[#93c5fd]">
                      Main: {ep.mainStat} <span className="text-[#94a3b8] font-normal">· {ep.substats}</span>
                    </div>
                    <p className="text-[#e2e8f0] leading-relaxed">{ep.effect}</p>
                    {ep.addendumPriority && (
                      <div className="text-[11.5px] font-semibold text-[#fbbf24]">
                        Addenda: {ep.addendumPriority}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {hasCatalysts && catalysts && (
        <section className="space-y-3">
          <AppMediaH2 id="catalyst-reactor">{`${name}'s ${catalystsTitle || 'Recommended Reactor Catalysts'}`}</AppMediaH2>
          {catalystNote && (
            <div className="rounded-none border border-[#232e47] bg-[#0e1422] p-3 text-[12.5px] text-[#dbe7f7] leading-relaxed">
              {catalystNote}
            </div>
          )}
          <div className="overflow-hidden rounded-none border border-[#232e47] bg-[#0e1422] divide-y divide-[#232e47]">
            <div className="hidden sm:grid sm:grid-cols-[180px_minmax(0,1fr)] border-b border-[#232e47] bg-[#161f33] text-[12px] font-extrabold text-[#c8d4e6]">
              <div className="px-3 py-2 border-r border-[#232e47]">Reactor Socket</div>
              <div className="px-3 py-2">Catalyst &amp; Tactical Assault Trigger</div>
            </div>
            {catalysts.map((cat) => (
              <div key={`${cat.socket}-${cat.name}`} className="grid grid-cols-1 sm:grid-cols-[180px_minmax(0,1fr)]">
                <div className="p-2.5 sm:border-r sm:border-[#243049] border-b sm:border-b-0 border-[#1e293b] flex items-center gap-2.5">
                  <img
                    src={cat.imageUrl}
                    alt={cat.name}
                    className="h-12 w-12 rounded-full border border-[#334155] bg-[#090d16] p-0.5 object-contain shrink-0"
                    loading="eager"
                    decoding="async"
                  />
                  <div className="min-w-0">
                    <div className="font-extrabold text-[13px] text-white leading-snug">{cat.name}</div>
                    <div className="text-[11px] font-bold text-[#fbbf24]">
                      {cat.socket} · {cat.powerCost}
                    </div>
                  </div>
                </div>
                <div className="p-2.5 space-y-0.5 text-[12.5px]">
                  <div className="font-bold text-[#93c5fd]">
                    {cat.element} · Trigger: {cat.timing}
                  </div>
                  <p className="text-[#e2e8f0] leading-relaxed">{cat.effect}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 4. H2: Recommended Party Formations (AppMedia Lineup Grid) */}
      {recommendedTeams.length > 0 && (
        <section className="space-y-3">
          <AppMediaH2 id="recommended-teams">{`${name}'s Recommended Party Formations`}</AppMediaH2>
          <div className="space-y-3">
            {recommendedTeams.map((team) => (
              <div
                key={team.id}
                className="rounded-none border border-[#232e47] bg-[#0e1422] p-3 space-y-2.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1e293b] pb-2">
                  <Link
                    prefetch={false}
                    href={team.href}
                    className="text-[13.5px] font-extrabold text-[#60a5fa] hover:underline"
                  >
                    {team.name}
                  </Link>
                  <span className="text-[11px] font-bold" style={{ color: accentHex }}>
                    {team.tag}
                  </span>
                </div>
                <div className="flex flex-wrap items-start gap-3">
                  {team.members.map((m) => (
                    <PortraitCard
                      key={`${team.id}-${m.slug}`}
                      href={m.href}
                      name={m.name}
                      imageUrl={m.portraitUrl}
                      size="appmedia"
                    />
                  ))}
                </div>
                <p className="border-t border-[#1e293b] pt-2 text-[12.5px] leading-relaxed text-[#dbe7f7]">
                  • {team.summary}
                </p>
              </div>
            ))}

            {teamReplacements && teamReplacements.length > 0 && (
              <div className="rounded-none border border-[#232e47] bg-[#0e1422] p-3 space-y-2">
                <div className="border-b border-[#1e293b] pb-1.5 text-[12.5px] font-extrabold text-[#93c5fd]">
                  Replacement Candidates (Substitute Options)
                </div>
                <div className="divide-y divide-[#1e293b]">
                  {teamReplacements.map((rep) => (
                    <div key={rep.slug} className="flex items-start gap-2.5 py-2 first:pt-1 last:pb-0">
                      <Link prefetch={false} href={rep.href} className="shrink-0">
                        <img
                          src={rep.portraitUrl}
                          alt={rep.name}
                          className="h-[60px] w-[60px] rounded border border-[#334155] bg-[#080b12] object-cover object-top"
                          loading="eager"
                          decoding="async"
                        />
                      </Link>
                      <div className="min-w-0 flex-1 text-[12.5px]">
                        <div className="flex flex-wrap items-center gap-2">
                          <Link prefetch={false} href={rep.href} className="font-extrabold text-[#60a5fa] hover:underline">
                            {rep.name}
                          </Link>
                          <span className="text-[11px] font-bold text-[#fbbf24]">{rep.attribute}</span>
                        </div>
                        <p className="text-[#dbe7f7] leading-relaxed">{rep.note}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {hasSkillKits && skillKits && (
        <section className="space-y-3">
          <AppMediaH2 id="skill-kit">{`${name}'s ${skillKitsTitle || 'Full Skill Kit & Method Upgrades'}`}</AppMediaH2>
          <div className="overflow-hidden rounded-none border border-[#232e47] bg-[#0e1422] divide-y divide-[#232e47]">
            <div className="hidden sm:grid sm:grid-cols-[175px_minmax(0,1fr)] border-b border-[#232e47] bg-[#161f33] text-[12px] font-extrabold text-[#c8d4e6]">
              <div className="px-3 py-2 border-r border-[#232e47]">Skill</div>
              <div className="px-3 py-2">Effects, Multipliers &amp; Method Nodes</div>
            </div>
            {skillKits.map((sk) => (
              <div key={`${sk.slot}-${sk.name}`} className="grid grid-cols-1 sm:grid-cols-[175px_minmax(0,1fr)]">
                <div className="p-2.5 sm:border-r sm:border-[#243049] border-b sm:border-b-0 border-[#1e293b] bg-[#111827]/60 space-y-1">
                  <div className="inline-block rounded-[2px] border border-[#334155] bg-[#161f33] px-1.5 py-0.5 text-[10.5px] font-black text-[#93c5fd]">
                    {sk.slot}
                  </div>
                  <div className="text-[13px] font-extrabold text-white leading-snug">{sk.name}</div>
                  {sk.resourceNote && (
                    <div className="text-[11px] font-bold text-[#fbbf24] leading-snug">{sk.resourceNote}</div>
                  )}
                </div>
                <div className="p-2.5 space-y-1.5 text-[12.5px]">
                  <p className="text-[#e2e8f0] leading-relaxed">{sk.description}</p>
                  {sk.methodNodes.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-0.5">
                      {sk.methodNodes.map((node) => (
                        <span
                          key={node}
                          className="rounded border border-[#243049] bg-[#131b2e] px-1.5 py-0.5 text-[11px] font-semibold text-emerald-300"
                        >
                          {node}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 5. H2: Skill Priority & Dupe Breakpoints (Stacked Full Width for 533px Column) */}
      <section className="space-y-3">
        <AppMediaH2 id="skills-dupes">Skill Upgrade Order &amp; Dupe Breakpoints</AppMediaH2>
        <div className="space-y-3">
          <div className="overflow-hidden rounded-none border border-[#232e47] bg-[#0e1422]">
            <table className="w-full border-collapse text-left text-[12.5px]">
              <thead>
                <tr className="border-b border-[#232e47] bg-[#161f33] text-[#c8d4e6]">
                  <th className="px-3 py-2 font-extrabold w-24">Order</th>
                  <th className="px-3 py-2 font-extrabold">Skill &amp; Rationale</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1e293b]">
                {skillPriority.map((sk) => (
                  <tr key={sk.name}>
                    <td className="px-3 py-2.5 font-extrabold text-emerald-300 whitespace-nowrap align-top">
                      {sk.priority}
                    </td>
                    <td className="px-3 py-2.5 space-y-0.5">
                      <div className="font-extrabold text-white">{sk.name}</div>
                      <div className="text-[#cbd5e1]">{sk.note}</div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="overflow-hidden rounded-none border border-[#232e47] bg-[#0e1422]">
            <table className="w-full border-collapse text-left text-[12.5px]">
              <thead>
                <tr className="border-b border-[#232e47] bg-[#161f33] text-[#c8d4e6]">
                  <th className="px-2.5 py-2 font-extrabold w-24 sm:w-28">Breakpoint</th>
                  <th className="px-2.5 py-2 font-extrabold w-20">Impact</th>
                  <th className="px-2.5 py-2 font-extrabold">Effect Summary</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1e293b]">
                {dupePriority.map((dp) => (
                  <tr key={dp.level}>
                    <td className="px-2.5 py-2.5 font-extrabold text-white align-top">
                      {dp.level}
                    </td>
                    <td className="px-2.5 py-2.5 align-top">
                      <span
                        className={`inline-block rounded border px-1.5 py-0.5 text-[10.5px] font-black ${getImpactBadgeClass(
                          dp.impact,
                        )}`}
                      >
                        {dp.impact}
                      </span>
                    </td>
                    <td className="px-2.5 py-2.5 text-[#cbd5e1] leading-relaxed">{dp.summary}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {hasMaterials && materials && (
        <section className="space-y-3">
          <AppMediaH2 id="upgrade-materials">{`${name}'s ${materialsTitle || 'Ascension & Method Upgrade Materials'}`}</AppMediaH2>
          <div className="rounded-none border border-[#232e47] bg-[#0e1422] p-3 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1e293b] pb-2 text-[12.5px]">
              <span className="font-extrabold text-[#93c5fd]">Full Ascension + Method Upgrade Total</span>
              <span className="font-black text-[#fbbf24]">{materials.totalOunce}</span>
            </div>

            {materials.ascensionItems.length > 0 && (
              <div className="space-y-1.5">
                <div className="text-[11.5px] font-extrabold uppercase tracking-wide text-[#9fb3d1]">
                  Potential Break (Lv.1 → Lv.80 Ascension)
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {materials.ascensionItems.map((mat) => (
                    <div
                      key={mat.name}
                      className="flex items-center gap-2.5 rounded border border-[#243049] bg-[#111827] p-2"
                    >
                      <img
                        src={mat.imageUrl}
                        alt={mat.name}
                        className="h-11 w-11 rounded border border-[#334155] bg-[#080b12] p-0.5 object-contain shrink-0"
                        loading="eager"
                        decoding="async"
                      />
                      <div className="min-w-0 flex-1 text-[12px]">
                        <div className="font-extrabold text-white leading-tight truncate">{mat.name}</div>
                        <div className="font-bold text-[#fbbf24]">{mat.qty}</div>
                        {mat.tierBreakdown && (
                          <div className="text-[10.5px] text-[#94a3b8] leading-tight">{mat.tierBreakdown}</div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {materials.skillItems.length > 0 && (
              <div className="space-y-1.5 pt-1">
                <div className="text-[11.5px] font-extrabold uppercase tracking-wide text-[#9fb3d1]">
                  Methods (Skill &amp; Talent Upgrades)
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {materials.skillItems.map((mat) => (
                    <div
                      key={mat.name}
                      className="flex items-center gap-2.5 rounded border border-[#243049] bg-[#111827] p-2"
                    >
                      <img
                        src={mat.imageUrl}
                        alt={mat.name}
                        className="h-11 w-11 rounded border border-[#334155] bg-[#080b12] p-0.5 object-contain shrink-0"
                        loading="eager"
                        decoding="async"
                      />
                      <div className="min-w-0 flex-1 text-[12px]">
                        <div className="font-extrabold text-white leading-tight truncate">{mat.name}</div>
                        <div className="font-bold text-emerald-300">{mat.qty}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* 6. H2: Combat Rotation & How to Use */}
      <section className="space-y-3">
        <AppMediaH2 id="combat-rotation">{`${name}'s Combat Rotation & How to Use`}</AppMediaH2>
        <div className="rounded-none border border-[#232e47] bg-[#0e1422] p-3.5 space-y-2 text-[13px] text-[#e2e8f0]">
          {rotationSteps.map((step, idx) => (
            <div key={step} className="flex items-start gap-2.5">
              <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded bg-[#161f33] border border-[#263452] text-[11px] font-black text-[#93c5fd]">
                {idx + 1}
              </span>
              <span className="leading-relaxed">{step}</span>
            </div>
          ))}
        </div>
      </section>

      {fullArtUrl && (
        <section className="space-y-3">
          <AppMediaH2 id="illustrations">{`${name} Standing Artwork & Icon`}</AppMediaH2>
          <div className="flex flex-col sm:flex-row items-center gap-4 rounded-none border border-[#232e47] bg-[#0e1422] p-3.5">
            <div className="w-full max-w-[440px] overflow-hidden rounded-[2px] border border-[#232e47] bg-[#080b12] p-1.5 flex items-center justify-center">
              <img
                src={fullArtUrl}
                alt={`${name} Full Standing Illustration`}
                className="block h-auto w-auto max-w-full max-h-[640px] object-contain"
                loading="eager"
                decoding="async"
              />
            </div>
            <div className="flex flex-col items-center sm:items-start gap-2.5 text-xs text-[#cbd5e1]">
              <div className="flex items-center gap-2.5">
                <div className="h-[70px] w-[70px] shrink-0 overflow-hidden rounded-md border border-[#334155] bg-[#080b12]">
                  <img
                    src={portraitUrl}
                    alt={`${name} Icon`}
                    className="h-full w-full object-cover object-top"
                    loading="eager"
                    decoding="async"
                  />
                </div>
                <div>
                  <div className="font-bold text-white">{name}</div>
                  <div className="text-[11px] text-[#9fb3d1]">{subtitle}</div>
                </div>
              </div>
              <p className="text-[11px] text-[#94a3b8] leading-relaxed">
                Full uncropped character standing visual paired with the official square roster portrait.
              </p>
            </div>
          </div>
        </section>
      )}

      <FaqAccordion items={resolvedFaqs} />

      {/* Prev / Next Navigation */}
      {(prevChar || nextChar) && (
        <nav
          aria-label="Adjacent unit navigation"
          className="flex items-center justify-between gap-2 rounded-none border border-[#232e47] bg-[#0e1422] p-3"
        >
          {prevChar ? (
            <Link
              prefetch={false}
              href={prevChar.href}
              className="text-xs font-bold text-[#60a5fa] hover:underline"
            >
              ← {prevChar.name}
            </Link>
          ) : (
            <span />
          )}
          {nextChar ? (
            <Link
              prefetch={false}
              href={nextChar.href}
              className="text-xs font-bold text-[#60a5fa] hover:underline"
            >
              {nextChar.name} →
            </Link>
          ) : (
            <span />
          )}
        </nav>
      )}
    </div>
  );
}
