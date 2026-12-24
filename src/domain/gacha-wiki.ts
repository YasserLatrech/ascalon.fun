/**
 * Shared domain contract for full multi-page English Gacha Strategy Wikis
 * (Blue Archive, Wizardry Variants Daphne, SD Gundam G Generation Eternal, etc.).
 * Strictly domain-only types — zero framework or infrastructure imports.
 */

export type StandardTierRank = 'SSS' | 'SS' | 'S' | 'A' | 'B';

export interface GachaWikiGameMeta {
  readonly slug: string;
  readonly name: string;
  readonly shortName: string;
  readonly alternateNames?: ReadonlyArray<string>;
  readonly publisher: string;
  readonly genre: ReadonlyArray<string>;
  readonly platforms: ReadonlyArray<string>;
  readonly patchLabel: string;
  readonly updatedAt: string;
  readonly iconUrl: string;
  readonly bannerUrl: string;
  readonly cardBannerUrl: string;
  readonly accentHex: string;
  readonly activePillClass: string;
  readonly activeTextHex?: string;
  readonly unitPluralLabel: string;
  readonly unitSingularLabel: string;
  readonly elementLabel: string;
  readonly roleLabel: string;
  readonly weaponLabel: string;
  readonly hubIntro: string;
  readonly footerNote: string;
}

export interface GachaWikiUnit {
  readonly slug: string;
  readonly name: string;
  readonly rarity: string;
  readonly tier: StandardTierRank;
  readonly rerollTier?: 'SSS' | 'SS' | 'S' | 'A';
  readonly element: string;
  readonly role: string;
  readonly shortRole: string;
  readonly weaponOrClass: string;
  readonly portraitUrl: string;
  readonly summary: string;
  readonly strengths: ReadonlyArray<string>;
  readonly bestEquipment: ReadonlyArray<{
    readonly name: string;
    readonly rank: string;
    readonly stats: string;
    readonly reason: string;
  }>;
  readonly gearRecommendation: {
    readonly name: string;
    readonly pieces: string;
    readonly priorityStats: string;
    readonly note: string;
  };
  readonly skillPriority: ReadonlyArray<{
    readonly name: string;
    readonly priority: string;
    readonly note: string;
  }>;
  readonly dupePriority: ReadonlyArray<{
    readonly level: string;
    readonly impact: string;
    readonly summary: string;
  }>;
}

export interface GachaWikiBannerItem {
  readonly id: string;
  readonly title: string;
  readonly period: string;
  readonly priority: 'SS' | 'S' | 'A' | 'B' | 'C';
  readonly summary: string;
  readonly bannerUrl?: string;
  readonly featuredNames: ReadonlyArray<string>;
}

export interface GachaWikiTeam {
  readonly id: string;
  readonly name: string;
  readonly metaLabel: string;
  readonly summary: string;
  readonly memberSlugs: ReadonlyArray<string>;
  readonly substituteSlug?: string;
  readonly substituteNote?: string;
}

export interface GachaWikiCode {
  readonly code: string;
  readonly status: 'Active' | 'Expired';
  readonly rewards: string;
  readonly deadline: string;
  readonly platformNote?: string;
}

export interface GachaWikiFaq {
  readonly q: string;
  readonly a: string;
}

export interface GachaWikiMenuBanner {
  readonly key: 'tier-list' | 'reroll' | 'characters' | 'teams' | 'codes';
  readonly label: string;
  readonly href: string;
  readonly imageUrl: string;
}

export interface GachaWikiDataset {
  readonly game: GachaWikiGameMeta;
  readonly units: ReadonlyArray<GachaWikiUnit>;
  readonly menuBanners: ReadonlyArray<GachaWikiMenuBanner>;
  readonly gachaBanners: ReadonlyArray<GachaWikiBannerItem>;
  readonly rerollSummary: string;
  readonly rerollPoints: ReadonlyArray<{ readonly highlight?: string; readonly text: string }>;
  readonly pityHeaders: ReadonlyArray<string>;
  readonly pityRows: ReadonlyArray<ReadonlyArray<string>>;
  readonly teams: ReadonlyArray<GachaWikiTeam>;
  readonly codes: ReadonlyArray<GachaWikiCode>;
  readonly codesIntroNote?: string;
  readonly redeemSteps: ReadonlyArray<string>;
  readonly faqs: ReadonlyArray<GachaWikiFaq>;
}
