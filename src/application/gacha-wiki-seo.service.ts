import type { Metadata } from 'next';
import type { GachaWikiDataset, GachaWikiUnit } from '../domain/gacha-wiki';
import {
  buildGameCharacterBuildJsonLd,
  buildGameHubJsonLd,
  buildGameSubpageJsonLd,
  buildGameTierListJsonLd,
  buildPageMetadata,
  truncateMetaTitle,
} from './seo.service';

export function buildStandardWikiHubMetadata(ds: GachaWikiDataset): Metadata {
  const topNames = ds.units.slice(0, 4).map((u) => u.name).join(', ');
  return buildPageMetadata({
    title: truncateMetaTitle(
      `${ds.game.name} Wiki (${ds.game.patchLabel}) — Tier List, Reroll & Codes`,
      60
    ),
    description: `${ds.game.name} English strategy wiki: ${ds.units.length} ranked ${ds.game.unitPluralLabel.toLowerCase()} (${topNames}), reroll priority, meta squads, and active codes.`,
    path: `/${ds.game.slug}`,
    ogImage: ds.game.bannerUrl,
    ogImageAlt: `${ds.game.name} Strategy Wiki`,
    type: 'website',
    keywords: [
      `${ds.game.name} wiki`,
      `${ds.game.name} tier list`,
      `${ds.game.name} reroll`,
      `${ds.game.name} codes`,
      `${ds.game.name} best teams`,
    ],
  });
}

export function buildStandardWikiHubJsonLd(ds: GachaWikiDataset): Record<string, unknown> {
  return buildGameHubJsonLd({
    gameSlug: ds.game.slug,
    gameName: ds.game.name,
    alternateName: ds.game.alternateNames,
    publisherName: ds.game.publisher,
    genre: ds.game.genre,
    platforms: ds.game.platforms,
    path: `/${ds.game.slug}`,
    headline: `${ds.game.name} Strategy Wiki & Tier List Hub`,
    description: ds.game.hubIntro,
    imageUrl: ds.game.bannerUrl,
    faqs: ds.faqs,
  });
}

export function buildStandardWikiTierListMetadata(ds: GachaWikiDataset): Metadata {
  const topNames = ds.units
    .filter((u) => u.tier === 'SSS' || u.tier === 'SS')
    .slice(0, 6)
    .map((u) => u.name)
    .join(', ');
  return buildPageMetadata({
    title: truncateMetaTitle(
      `${ds.game.name} Tier List (${ds.game.updatedAt}) — Best ${ds.game.unitPluralLabel}`,
      60
    ),
    description: `Live ${ds.game.name} tier list ranking top ${ds.game.unitPluralLabel.toLowerCase()}: ${topNames} and full SSS–B meta evaluations.`,
    path: `/${ds.game.slug}/tier-list`,
    ogImage: ds.game.bannerUrl,
    ogImageAlt: `${ds.game.name} Tier List`,
    type: 'article',
    keywords: [
      `${ds.game.name} tier list`,
      `${ds.game.name} best ${ds.game.unitPluralLabel.toLowerCase()}`,
      `${ds.game.name} meta`,
    ],
  });
}

export function buildStandardWikiTierListJsonLd(ds: GachaWikiDataset): Record<string, unknown> {
  return buildGameTierListJsonLd({
    gameName: ds.game.name,
    wikiTitle: `${ds.game.name} Wiki`,
    hubPath: `/${ds.game.slug}`,
    path: `/${ds.game.slug}/tier-list`,
    breadcrumbLabel: 'Tier List',
    headline: `${ds.game.name} Live Tier List (${ds.units.length} ${ds.game.unitPluralLabel})`,
    description: `${ds.game.name} meta rankings covering ${ds.units.length} ${ds.game.unitPluralLabel.toLowerCase()} across SSS, SS, S, A, and B tiers.`,
    imageUrl: ds.game.bannerUrl,
    rankedItems: ds.units.map((u) => ({
      name: u.name,
      tier: u.tier,
      detailHref: `/${ds.game.slug}/characters/${u.slug}`,
    })),
  });
}

export function buildStandardWikiCharactersMetadata(ds: GachaWikiDataset): Metadata {
  return buildPageMetadata({
    title: truncateMetaTitle(
      `${ds.game.name} ${ds.game.unitPluralLabel} List (${ds.units.length} Builds)`,
      60
    ),
    description: `Browse ${ds.units.length} ${ds.game.name} ${ds.game.unitPluralLabel.toLowerCase()} by ${ds.game.elementLabel}, ${ds.game.roleLabel}, and Tier with full build guides.`,
    path: `/${ds.game.slug}/characters`,
    ogImage: ds.game.bannerUrl,
    ogImageAlt: `${ds.game.name} ${ds.game.unitPluralLabel} Database`,
    type: 'website',
    keywords: [
      `${ds.game.name} ${ds.game.unitPluralLabel.toLowerCase()}`,
      `${ds.game.name} character list`,
      `${ds.game.name} builds`,
    ],
  });
}

export function buildStandardWikiUnitMetadata(
  ds: GachaWikiDataset,
  unit: GachaWikiUnit | undefined,
  slug: string
): Metadata {
  if (!unit) {
    return buildPageMetadata({
      title: `${ds.game.unitSingularLabel} Not Found — ${ds.game.name}`,
      description: `Requested ${ds.game.name} build guide was not found.`,
      path: `/${ds.game.slug}/characters/${slug}`,
      noIndex: true,
    });
  }
  return buildPageMetadata({
    title: truncateMetaTitle(`${unit.name} Best Build, Gear & Teams — ${ds.game.shortName}`, 60),
    description: `Complete ${unit.name} (${unit.tier}-tier ${unit.element} ${unit.role}) build guide for ${ds.game.name}: best equipment, skill order, dupes, and teams.`,
    path: `/${ds.game.slug}/characters/${unit.slug}`,
    ogImage: unit.portraitUrl,
    ogImageAlt: `${unit.name} ${ds.game.name} Build Guide`,
    type: 'article',
    keywords: [
      `${ds.game.name} ${unit.name} build`,
      `${unit.name} tier`,
      `${unit.name} best team`,
    ],
  });
}

export function buildStandardWikiUnitJsonLd(
  ds: GachaWikiDataset,
  unit: GachaWikiUnit
): Record<string, unknown> {
  return buildGameCharacterBuildJsonLd({
    gameName: ds.game.name,
    wikiTitle: `${ds.game.name} Wiki`,
    hubPath: `/${ds.game.slug}`,
    listPath: `/${ds.game.slug}/characters`,
    listLabel: ds.game.unitPluralLabel,
    path: `/${ds.game.slug}/characters/${unit.slug}`,
    name: unit.name,
    headline: `${unit.name} Best Build, Equipment & Teams — ${ds.game.name}`,
    description: unit.summary,
    imageUrl: unit.portraitUrl,
    tier: unit.tier,
    rarity: unit.rarity,
    element: unit.element,
    role: unit.role,
    weapon: unit.weaponOrClass,
    bestGearNote: unit.bestEquipment[0]
      ? `Top equipment is ${unit.bestEquipment[0].name} paired with ${unit.gearRecommendation.name}.`
      : undefined,
  });
}

export function buildStandardWikiRerollMetadata(ds: GachaWikiDataset): Metadata {
  return buildPageMetadata({
    title: truncateMetaTitle(`${ds.game.name} Reroll Tier List & Gacha Pity Guide`, 60),
    description: `${ds.game.name} reroll stopping line, best starter SSR/UR targets, gacha rates, and pity ceiling breakdown (${ds.game.updatedAt}).`,
    path: `/${ds.game.slug}/reroll`,
    ogImage: ds.game.bannerUrl,
    ogImageAlt: `${ds.game.name} Reroll & Gacha Guide`,
    type: 'article',
    keywords: [`${ds.game.name} reroll`, `${ds.game.name} reroll tier list`, `${ds.game.name} gacha pity`],
  });
}

export function buildStandardWikiRerollJsonLd(ds: GachaWikiDataset): Record<string, unknown> {
  return buildGameSubpageJsonLd({
    gameName: ds.game.name,
    wikiTitle: `${ds.game.name} Wiki`,
    hubPath: `/${ds.game.slug}`,
    path: `/${ds.game.slug}/reroll`,
    breadcrumbLabel: 'Reroll & Gacha',
    headline: `${ds.game.name} Reroll Tier List & Gacha Priority Guide`,
    description: ds.rerollSummary,
    imageUrl: ds.game.bannerUrl,
    howToName: `How to Reroll in ${ds.game.name}`,
    howToSteps: ds.rerollPoints.map((pt, idx) => ({
      name: pt.highlight || `Step ${idx + 1}`,
      text: pt.text,
    })),
  });
}

export function buildStandardWikiTeamsMetadata(ds: GachaWikiDataset): Metadata {
  return buildPageMetadata({
    title: truncateMetaTitle(`${ds.game.name} Best Teams & Meta Squad Formations`, 60),
    description: `Top ${ds.teams.length} meta team formations in ${ds.game.name} with role synergies, rotations, and F2P substitutes.`,
    path: `/${ds.game.slug}/teams`,
    ogImage: ds.game.bannerUrl,
    ogImageAlt: `${ds.game.name} Best Teams`,
    type: 'article',
    keywords: [`${ds.game.name} best teams`, `${ds.game.name} team comps`, `${ds.game.name} squads`],
  });
}

export function buildStandardWikiTeamsJsonLd(ds: GachaWikiDataset): Record<string, unknown> {
  return buildGameSubpageJsonLd({
    gameName: ds.game.name,
    wikiTitle: `${ds.game.name} Wiki`,
    hubPath: `/${ds.game.slug}`,
    path: `/${ds.game.slug}/teams`,
    breadcrumbLabel: 'Best Teams',
    headline: `${ds.game.name} Best Meta Team Formations & Synergies`,
    description: `Recommended meta team compositions for ${ds.game.name} endgame raids, story clearing, and boss challenges.`,
    imageUrl: ds.game.bannerUrl,
  });
}

export function buildStandardWikiCodesMetadata(ds: GachaWikiDataset): Metadata {
  return buildPageMetadata({
    title: truncateMetaTitle(`${ds.game.name} Redeem & Invite Codes (${ds.game.updatedAt})`, 60),
    description: `Active ${ds.game.name} promo codes, invite bonuses, exact rewards, and step-by-step redemption instructions.`,
    path: `/${ds.game.slug}/codes`,
    ogImage: ds.game.bannerUrl,
    ogImageAlt: `${ds.game.name} Redeem Codes`,
    type: 'article',
    keywords: [`${ds.game.name} codes`, `${ds.game.name} redeem code`, `${ds.game.name} coupon`],
  });
}

export function buildStandardWikiCodesJsonLd(ds: GachaWikiDataset): Record<string, unknown> {
  return buildGameSubpageJsonLd({
    gameName: ds.game.name,
    wikiTitle: `${ds.game.name} Wiki`,
    hubPath: `/${ds.game.slug}`,
    path: `/${ds.game.slug}/codes`,
    breadcrumbLabel: 'Codes',
    headline: `${ds.game.name} Active Redeem Codes & How to Claim`,
    description: `Verified ${ds.game.name} gift codes, invite rewards, and account redemption guide.`,
    imageUrl: ds.game.bannerUrl,
    howToName: `How to Redeem Codes in ${ds.game.name}`,
    howToSteps: ds.redeemSteps.map((step, idx) => ({
      name: `Step ${idx + 1}`,
      text: step,
    })),
  });
}
