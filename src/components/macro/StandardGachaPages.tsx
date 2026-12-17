import React from 'react';
import { notFound } from 'next/navigation';
import type { GachaWikiDataset, StandardTierRank } from '@/domain/gacha-wiki';
import {
  buildStandardWikiCodesJsonLd,
  buildStandardWikiHubJsonLd,
  buildStandardWikiRerollJsonLd,
  buildStandardWikiTeamsJsonLd,
  buildStandardWikiTierListJsonLd,
  buildStandardWikiUnitJsonLd,
} from '@/application/gacha-wiki-seo.service';
import { buildGameTierListFaqs } from '@/application/seo.service';
import { StandardWikiShell } from '@/components/StandardWikiShell';
import { CharacterBuildView } from '@/components/macro/CharacterBuildView';
import { GachaGuideView } from '@/components/macro/GachaGuideView';
import { GameHubView } from '@/components/macro/GameHubView';
import { RedeemCodesView } from '@/components/macro/RedeemCodesView';
import { TeamFormationsView } from '@/components/macro/TeamFormationsView';
import {
  VisualTierBoard,
  type VisualBoardGroup,
  type VisualBoardItem,
} from '@/components/macro/VisualTierBoard';
import { GameHeaderBanner } from '@/components/micro/GameHeaderBanner';
import { JsonLd } from '@/components/micro/JsonLd';

const TIER_GROUPS: ReadonlyArray<VisualBoardGroup> = [
  { id: 'SSS', label: 'SSS', badgeClass: 'bg-rose-500 text-white' },
  { id: 'SS', label: 'SS', badgeClass: 'bg-amber-400 text-slate-950' },
  { id: 'S', label: 'S', badgeClass: 'bg-sky-400 text-slate-950' },
  { id: 'A', label: 'A', badgeClass: 'bg-emerald-400 text-slate-950' },
  { id: 'B', label: 'B', badgeClass: 'bg-slate-400 text-slate-950' },
];

const TIER_BADGE_CLASSES: Record<StandardTierRank, string> = {
  SSS: 'bg-rose-500/85 text-white border border-rose-300/40',
  SS: 'bg-amber-400/90 text-slate-950 border border-amber-200/40',
  S: 'bg-sky-400/90 text-slate-950 border border-sky-200/40',
  A: 'bg-emerald-400/90 text-slate-950 border border-emerald-200/40',
  B: 'bg-slate-400/90 text-slate-950 border border-slate-200/40',
};

const ELEMENT_PALETTE: ReadonlyArray<string> = [
  'bg-sky-500/20 text-sky-300 border border-sky-400/40',
  'bg-rose-500/20 text-rose-300 border border-rose-400/40',
  'bg-amber-500/20 text-amber-300 border border-amber-400/40',
  'bg-emerald-500/20 text-emerald-300 border border-emerald-400/40',
  'bg-purple-500/20 text-purple-300 border border-purple-400/40',
  'bg-cyan-500/20 text-cyan-300 border border-cyan-400/40',
];

const GROUP_BADGE_PALETTE: ReadonlyArray<string> = [
  'bg-sky-400 text-slate-950',
  'bg-rose-500 text-white',
  'bg-amber-400 text-slate-950',
  'bg-emerald-400 text-slate-950',
  'bg-purple-400 text-slate-950',
  'bg-cyan-400 text-slate-950',
];

function buildElementStyleMap(elements: ReadonlyArray<string>): Map<string, string> {
  const unique = Array.from(new Set(elements));
  return new Map(unique.map((el, i) => [el, ELEMENT_PALETTE[i % ELEMENT_PALETTE.length]]));
}

function buildGachaBannerRows(dataset: GachaWikiDataset, bannerHref: string) {
  const basePath = `/${dataset.game.slug}`;
  return dataset.gachaBanners.map((b) => {
    const matchedUnit = b.featuredNames
      .map((fn) => {
        const q = fn.trim().toLowerCase();
        return dataset.units.find(
          (u) => u.name.toLowerCase() === q || u.name.toLowerCase().includes(q) || q.includes(u.name.toLowerCase()),
        );
      })
      .find(Boolean);

    return {
      id: b.id,
      title: b.title,
      href: bannerHref,
      bannerUrl: b.bannerUrl ?? dataset.menuBanners[1]?.imageUrl ?? dataset.game.bannerUrl,
      rating: `${b.priority}-Rank Priority`,
      period: b.period,
      featuredIconUrl: matchedUnit?.portraitUrl,
      featuredName: b.featuredNames.join(' / '),
      featuredHref: matchedUnit ? `${basePath}/characters/${matchedUnit.slug}` : `${basePath}/tier-list`,
      note: b.summary,
    };
  });
}

export function StandardGachaHubPage({ dataset }: { readonly dataset: GachaWikiDataset }) {
  const { game, units } = dataset;
  const unitMap = new Map(units.map((u) => [u.slug, u]));
  const basePath = `/${game.slug}`;

  return (
    <>
      <JsonLd data={buildStandardWikiHubJsonLd(dataset)} />
      <StandardWikiShell game={game} activeNav="hub">
        <GameHubView
          title={`${game.name} Strategy Wiki | Tier List & Guides`}
          updatedAt={game.patchLabel}
          intro={game.hubIntro}
          menuItems={dataset.menuBanners.map((m) => ({
            href: m.href,
            label: m.label,
            imageUrl: m.imageUrl,
          }))}
          gachaSectionTitle={`${game.shortName} Active Banners & Pull Priority`}
          gachaBanners={buildGachaBannerRows(dataset, `${basePath}/reroll`)}
          gachaMoreHref={`${basePath}/reroll`}
          gachaMoreLabel="Full Reroll & Pity Breakdown →"
          topCharactersTitle={`Top Ranked ${game.unitPluralLabel} (${units.length} Total)`}
          topCharactersHref={`${basePath}/tier-list`}
          topCharacters={units.slice(0, 12).map((u) => ({
            slug: u.slug,
            name: u.name,
            portraitUrl: u.portraitUrl,
            href: `${basePath}/characters/${u.slug}`,
            tier: u.tier,
          }))}
          allCharactersHref={`${basePath}/characters`}
          allCharactersLabel={`All ${units.length} ${game.unitPluralLabel} →`}
          itemStripTitle={`Recommended ${game.unitPluralLabel} Builds`}
          itemStripHref={`${basePath}/characters`}
          itemStrip={units.slice(0, 6).map((u) => ({
            name: u.name,
            imageUrl: u.portraitUrl,
            href: `${basePath}/characters/${u.slug}`,
            badge: u.tier,
          }))}
          teamsTitle={`Best ${game.shortName} Meta Teams`}
          teamsHref={`${basePath}/teams`}
          teams={dataset.teams.map((t) => ({
            id: t.id,
            name: t.name,
            href: `${basePath}/teams#${t.id}`,
            members: t.memberSlugs
              .map((slug) => unitMap.get(slug))
              .filter((u): u is NonNullable<typeof u> => Boolean(u))
              .map((u) => ({
                slug: u.slug,
                name: u.name,
                portraitUrl: u.portraitUrl,
              })),
          }))}
          faqs={dataset.faqs}
        />
      </StandardWikiShell>
    </>
  );
}

export function StandardGachaTierListPage({ dataset }: { readonly dataset: GachaWikiDataset }) {
  const { game, units } = dataset;
  const basePath = `/${game.slug}`;
  const elStyles = buildElementStyleMap(units.map((u) => u.element));
  const usedTiers = new Set(units.map((u) => u.tier));
  const activeGroups = TIER_GROUPS.filter((g) => usedTiers.has(g.id as StandardTierRank));

  const items: ReadonlyArray<VisualBoardItem> = units.map((u) => ({
    slug: u.slug,
    name: u.name,
    group: u.tier,
    tag: u.element,
    tagClass: elStyles.get(u.element),
    shortRole: u.shortRole,
    portraitUrl: u.portraitUrl,
    summary: u.summary,
    detailHref: `${basePath}/characters/${u.slug}`,
    meta: [
      { label: 'Tier', value: `${u.tier} Tier` },
      { label: 'Rarity', value: u.rarity },
      { label: game.elementLabel, value: u.element },
      { label: game.roleLabel, value: u.role },
      { label: game.weaponLabel, value: u.weaponOrClass },
    ],
  }));

  return (
    <>
      <JsonLd data={buildStandardWikiTierListJsonLd(dataset)} />
      <StandardWikiShell game={game} activeNav="tier-list" breadcrumbLabel="Tier List">
        <div className="space-y-3">
          <GameHeaderBanner
            variant="subpage"
            aspect="wide"
            bannerUrl={game.bannerUrl}
            bannerAlt={`${game.name} Tier List`}
            title={`${game.name} Tier List`}
            badge={`${units.length} ${game.unitPluralLabel}`}
          />
          <VisualTierBoard
            groups={activeGroups}
            items={items}
            searchPlaceholder={`Search ${game.unitPluralLabel.toLowerCase()}...`}
            filterLabel={game.elementLabel}
            summaryHeading={`${game.shortName} Meta Tier Evaluations (${units.length} ${game.unitPluralLabel})`}
            faqs={buildGameTierListFaqs(
              game.name,
              units.map((u) => ({ name: u.name, tier: u.tier }))
            )}
          />
        </div>
      </StandardWikiShell>
    </>
  );
}

export function StandardGachaCharactersPage({ dataset }: { readonly dataset: GachaWikiDataset }) {
  const { game, units } = dataset;
  const basePath = `/${game.slug}`;
  const uniqueElements = Array.from(new Set(units.map((u) => u.element)));
  const elementGroups: ReadonlyArray<VisualBoardGroup> = uniqueElements.map((el, i) => ({
    id: el,
    label: el,
    badgeClass: GROUP_BADGE_PALETTE[i % GROUP_BADGE_PALETTE.length],
  }));

  const items: ReadonlyArray<VisualBoardItem> = units.map((u) => ({
    slug: u.slug,
    name: u.name,
    group: u.element,
    tag: `${u.tier} Tier`,
    tagClass: TIER_BADGE_CLASSES[u.tier],
    shortRole: u.shortRole,
    portraitUrl: u.portraitUrl,
    summary: u.summary,
    detailHref: `${basePath}/characters/${u.slug}`,
    meta: [
      { label: 'Tier', value: `${u.tier} Tier` },
      { label: 'Rarity', value: u.rarity },
      { label: game.elementLabel, value: u.element },
      { label: game.roleLabel, value: u.role },
      { label: game.weaponLabel, value: u.weaponOrClass },
    ],
  }));

  return (
    <>
      <JsonLd data={buildStandardWikiTierListJsonLd(dataset)} />
      <StandardWikiShell
        game={game}
        activeNav="characters"
        breadcrumbLabel={`All ${game.unitPluralLabel}`}
      >
        <div className="space-y-3">
          <GameHeaderBanner
            variant="subpage"
            aspect="wide"
            bannerUrl={game.bannerUrl}
            bannerAlt={`${game.name} ${game.unitPluralLabel}`}
            title={`${game.name} ${game.unitPluralLabel} Database`}
            badge={`${units.length} Ranked`}
          />
          <VisualTierBoard
            groups={elementGroups}
            items={items}
            searchPlaceholder={`Filter ${game.unitPluralLabel.toLowerCase()} by name or role...`}
            filterLabel="Tier"
            summaryHeading={`${game.shortName} ${game.unitPluralLabel} Build Summary`}
            faqs={buildGameTierListFaqs(
              game.name,
              units.map((u) => ({ name: u.name, tier: u.tier }))
            )}
          />
        </div>
      </StandardWikiShell>
    </>
  );
}

export function StandardGachaUnitDetailPage({
  dataset,
  slug,
}: {
  readonly dataset: GachaWikiDataset;
  readonly slug: string;
}) {
  const { game, units, teams } = dataset;
  const idx = units.findIndex((u) => u.slug === slug);
  if (idx === -1) notFound();

  const unit = units[idx];
  const basePath = `/${game.slug}`;
  const unitMap = new Map(units.map((u) => [u.slug, u]));
  const relatedTeams = teams.filter(
    (t) => t.memberSlugs.includes(unit.slug) || t.substituteSlug === unit.slug
  );
  const teamsToShow = relatedTeams.length > 0 ? relatedTeams : teams.slice(0, 2);
  const prevUnit = idx > 0 ? units[idx - 1] : undefined;
  const nextUnit = idx < units.length - 1 ? units[idx + 1] : undefined;

  return (
    <>
      <JsonLd data={buildStandardWikiUnitJsonLd(dataset, unit)} />
      <StandardWikiShell game={game} activeNav="tier-list" breadcrumbLabel={unit.name}>
        <CharacterBuildView
          name={unit.name}
          tier={unit.tier}
          subtitle={`${unit.rarity} · ${unit.element} · ${unit.role} · ${unit.weaponOrClass}`}
          portraitUrl={unit.portraitUrl}
          accentHex={game.accentHex}
          backHref={`${basePath}/tier-list`}
          backLabel={`← Back to ${game.shortName} Tier List`}
          specs={[
            { label: 'Tier Rating', value: `${unit.tier} Tier` },
            { label: 'Rarity', value: unit.rarity },
            { label: game.elementLabel, value: unit.element },
            { label: game.roleLabel, value: unit.role },
            { label: game.weaponLabel, value: unit.weaponOrClass },
          ]}
          overview={unit.summary}
          ratings={[
            { label: 'Overall Tier', value: unit.tier, isTier: true },
            { label: 'Reroll Rank', value: unit.rerollTier ?? unit.tier, isTier: true },
            { label: game.roleLabel, value: unit.shortRole },
          ]}
          strengths={unit.strengths}
          weaponsTitle={`Recommended ${game.weaponLabel} & Equipment`}
          weapons={unit.bestEquipment}
          gearTitle="Optimal Gear & Stat Priority"
          gearSets={[unit.gearRecommendation]}
          skillPriority={unit.skillPriority}
          dupePriority={unit.dupePriority}
          rotationSteps={[
            `Equip ${unit.bestEquipment[0]?.name ?? 'recommended signature gear'} and stack ${unit.gearRecommendation.priorityStats}.`,
            `Prioritize leveling ${unit.skillPriority[0]?.name ?? 'core signature skill'} before secondary passives.`,
            `Deploy ${unit.name} inside ${teamsToShow[0]?.name ?? `${game.shortName} meta squads`} for peak synergy.`,
          ]}
          recommendedTeams={teamsToShow.map((t) => ({
            id: t.id,
            name: t.name,
            tag: t.metaLabel,
            href: `${basePath}/teams#${t.id}`,
            summary: t.summary,
            members: t.memberSlugs
              .map((ms) => unitMap.get(ms))
              .filter((m): m is NonNullable<typeof m> => Boolean(m))
              .map((m) => ({
                slug: m.slug,
                name: m.name,
                portraitUrl: m.portraitUrl,
                href: `${basePath}/characters/${m.slug}`,
              })),
          }))}
          prevChar={
            prevUnit
              ? { name: prevUnit.name, href: `${basePath}/characters/${prevUnit.slug}` }
              : undefined
          }
          nextChar={
            nextUnit
              ? { name: nextUnit.name, href: `${basePath}/characters/${nextUnit.slug}` }
              : undefined
          }
        />
      </StandardWikiShell>
    </>
  );
}

export function StandardGachaRerollPage({ dataset }: { readonly dataset: GachaWikiDataset }) {
  const { game, units } = dataset;
  const basePath = `/${game.slug}`;
  const rerollUnits = units.filter((u) => u.rerollTier);
  const rerollGroups: ReadonlyArray<VisualBoardGroup> = [
    { id: 'SS', label: 'SS', badgeClass: 'bg-rose-500 text-white' },
    { id: 'S', label: 'S', badgeClass: 'bg-amber-400 text-slate-950' },
    { id: 'A', label: 'A', badgeClass: 'bg-emerald-400 text-slate-950' },
  ];

  return (
    <>
      <JsonLd data={buildStandardWikiRerollJsonLd(dataset)} />
      <StandardWikiShell game={game} activeNav="reroll" breadcrumbLabel="Reroll & Gacha">
        <GachaGuideView
          title={`${game.name} Reroll Tier List & Gacha Guide`}
          updatedAt={game.updatedAt}
          eyecatchUrl={game.bannerUrl}
          eyecatchAlt={`${game.name} Reroll & Gacha`}
          intro={dataset.rerollSummary}
          gachaBanners={buildGachaBannerRows(dataset, `${basePath}/tier-list`)}
          recommendTitle={`${game.shortName} Reroll Stopping Line`}
          recommendPoints={dataset.rerollPoints}
          pityHeaders={dataset.pityHeaders}
          pityRows={dataset.pityRows}
          rerollGroups={rerollGroups}
          rerollItems={rerollUnits.map((u) => ({
            slug: u.slug,
            name: u.name,
            group: u.rerollTier ?? 'S',
            tag: u.element,
            shortRole: u.shortRole,
            portraitUrl: u.portraitUrl,
            summary: u.summary,
            detailHref: `${basePath}/characters/${u.slug}`,
          }))}
          rerollDetailRows={rerollUnits.slice(0, 8).map((u) => ({
            slug: u.slug,
            name: u.name,
            tier: u.rerollTier ?? 'S',
            role: `${u.element} · ${u.role}`,
            portraitUrl: u.portraitUrl,
            href: `${basePath}/characters/${u.slug}`,
            note: u.summary,
          }))}
        />
      </StandardWikiShell>
    </>
  );
}

export function StandardGachaTeamsPage({ dataset }: { readonly dataset: GachaWikiDataset }) {
  const { game, units, teams } = dataset;
  const basePath = `/${game.slug}`;
  const unitMap = new Map(units.map((u) => [u.slug, u]));

  return (
    <>
      <JsonLd data={buildStandardWikiTeamsJsonLd(dataset)} />
      <StandardWikiShell game={game} activeNav="teams" breadcrumbLabel="Best Teams">
        <TeamFormationsView
          banner={{
            variant: 'subpage',
            aspect: 'wide',
            bannerUrl: game.bannerUrl,
            bannerAlt: `${game.name} Best Teams`,
            title: `${game.name} Best Meta Teams`,
            badge: `${teams.length} Formations`,
          }}
          teams={teams.map((t) => {
            const sub = t.substituteSlug ? unitMap.get(t.substituteSlug) : undefined;
            return {
              id: t.id,
              name: t.name,
              metaLabel: t.metaLabel,
              summary: t.summary,
              members: t.memberSlugs
                .map((ms) => unitMap.get(ms))
                .filter((m): m is NonNullable<typeof m> => Boolean(m))
                .map((m) => ({
                  slug: m.slug,
                  name: m.name,
                  portraitUrl: m.portraitUrl,
                  href: `${basePath}/characters/${m.slug}`,
                })),
              substitute: sub
                ? {
                    name: sub.name,
                    portraitUrl: sub.portraitUrl,
                    note: t.substituteNote ?? `Strong flex replacement for ${t.name}.`,
                  }
                : undefined,
            };
          })}
        />
      </StandardWikiShell>
    </>
  );
}

export function StandardGachaCodesPage({ dataset }: { readonly dataset: GachaWikiDataset }) {
  const { game, codes } = dataset;
  const activeCount = codes.filter((c) => c.status === 'Active').length;

  return (
    <>
      <JsonLd data={buildStandardWikiCodesJsonLd(dataset)} />
      <StandardWikiShell game={game} activeNav="codes" breadcrumbLabel="Codes">
        <RedeemCodesView
          banner={{
            variant: 'subpage',
            aspect: 'wide',
            bannerUrl: game.bannerUrl,
            bannerAlt: `${game.name} Redeem Codes`,
            title: `${game.name} Redeem & Promo Codes`,
          }}
          sectionTitle={
            activeCount > 0 ? `Active Codes (${activeCount})` : `${game.shortName} Code Status`
          }
          updatedAt={game.updatedAt}
          introNote={dataset.codesIntroNote}
          codes={codes}
          expiredTitle="Past Campaign Archive"
          guideBoxes={[
            {
              title: `How to Redeem Codes in ${game.name}`,
              steps: dataset.redeemSteps,
            },
          ]}
        />
      </StandardWikiShell>
    </>
  );
}
