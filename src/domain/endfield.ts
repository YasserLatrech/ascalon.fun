export type EndfieldTier = 'SSS' | 'SS+' | 'SS' | 'S' | 'A' | 'B';
export type EndfieldElement = 'Nature' | 'Electric' | 'Cryo' | 'Heat' | 'Physical';
export type EndfieldClass = 'Vanguard' | 'Guard' | 'Defender' | 'Caster' | 'Supporter' | 'Striker';
export type EndfieldWeapon = 'Polearm' | 'Sword' | 'Greatsword' | 'Arts Unit' | 'Handcannon';
export type EndfieldRarity = '6★' | '5★' | '4★';

export interface EndfieldOperator {
  readonly slug: string;
  readonly name: string;
  readonly jpName: string;
  readonly rarity: EndfieldRarity;
  readonly element: EndfieldElement;
  readonly className: EndfieldClass;
  readonly weapon: EndfieldWeapon;
  readonly role: string;
  readonly shortRole: string;
  readonly tier: EndfieldTier;
  readonly portraitUrl: string;
  readonly fullArtUrl?: string;
  readonly summary: string;
}

export interface EndfieldSystemTopic {
  readonly id: string;
  readonly title: string;
  readonly summary: string;
}

export interface EndfieldFaqItem {
  readonly q: string;
  readonly a: string;
}

export type EndfieldRerollTier = 'SS' | 'S' | 'A';

export interface EndfieldRerollEntry {
  readonly slug: string;
  readonly tier: EndfieldRerollTier;
  readonly note: string;
}

export interface EndfieldTeamComp {
  readonly id: string;
  readonly name: string;
  readonly elementFocus: EndfieldElement | 'Physical';
  readonly badge: string;
  readonly memberSlugs: ReadonlyArray<string>;
  readonly substituteSlug?: string;
  readonly substituteNote?: string;
  readonly rotationSummary: string;
}

export interface EndfieldGachaBanner {
  readonly id: string;
  readonly title: string;
  readonly kind: 'Operator' | 'Weapon';
  readonly bannerUrl: string;
  readonly rating: string;
  readonly period: string;
  readonly featuredSlug?: string;
  readonly featuredLabel: string;
  readonly note: string;
}

export interface EndfieldRedeemCode {
  readonly code: string;
  readonly status: 'Active' | 'Expired';
  readonly rewards: string;
  readonly deadline: string;
  readonly platformNote?: string;
}

export interface EndfieldSearchDataset {
  readonly iconUrl?: string;
  readonly operators: ReadonlyArray<EndfieldOperator>;
  readonly systems?: ReadonlyArray<EndfieldSystemTopic>;
}

export interface EndfieldWeaponEntry {
  readonly slug: string;
  readonly name: string;
  readonly tier: 'SS' | 'S' | 'A';
  readonly weaponType: EndfieldWeapon;
  readonly signatureFor: string;
  readonly imageUrl: string;
  readonly summary: string;
}

export interface EndfieldGearSetEntry {
  readonly id: string;
  readonly name: string;
  readonly pieces: string;
  readonly focus: string;
  readonly imageUrl: string;
  readonly bestUsers: string;
  readonly priorityStats: string;
}

export interface EndfieldContentGuide {
  readonly id: string;
  readonly title: string;
  readonly category: string;
  readonly summary: string;
  readonly bullets: ReadonlyArray<string>;
}

export interface EndfieldOperatorBuild {
  readonly overview: string;
  readonly ratings?: ReadonlyArray<{
    readonly label: string;
    readonly value: string;
    readonly isTier?: boolean;
  }>;
  readonly strengths?: ReadonlyArray<string>;
  readonly bestWeapons: ReadonlyArray<{
    readonly name: string;
    readonly rank: string;
    readonly stats: string;
    readonly reason: string;
    readonly imageUrl?: string;
    readonly rarity?: string;
    readonly href?: string;
  }>;
  readonly gearSets: ReadonlyArray<{
    readonly name: string;
    readonly pieces: string;
    readonly priorityStats: string;
    readonly note: string;
    readonly imageUrl?: string;
    readonly rarity?: string;
    readonly href?: string;
  }>;
  readonly mainStatsBySlot?: ReadonlyArray<{
    readonly slot: string;
    readonly stat: string;
    readonly iconUrl?: string;
  }>;
  readonly substatPriority?: string;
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
  readonly rotationSteps: ReadonlyArray<string>;
}

