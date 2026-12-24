export type NteTier = 'SS' | 'S' | 'A' | 'B';
export type NteElement = 'Phase' | 'Dark' | 'Curse' | 'Spirit' | 'Light';
export type NteRole = 'Main DPS' | 'Sub-DPS' | 'Support';
export type NteRerollTier = 'SS' | 'A' | 'B';

export interface NteCharacter {
  readonly slug: string;
  readonly name: string;
  readonly jpName: string;
  readonly element: NteElement;
  readonly arcDisc: string;
  readonly role: NteRole;
  readonly shortRole: string;
  readonly tier: NteTier;
  readonly portraitUrl: string;
  readonly fullArtUrl?: string;
  readonly summary: string;
}

export interface NteRerollEntry {
  readonly slug: string;
  readonly tier: NteRerollTier;
  readonly note: string;
}

export interface NteTeamComp {
  readonly id: string;
  readonly name: string;
  readonly elementFocus: NteElement;
  readonly reactionFocus: string;
  readonly memberSlugs: ReadonlyArray<string>;
  readonly substituteSlug?: string;
  readonly substituteNote?: string;
  readonly rotationSummary: string;
}

export interface NteRedeemCode {
  readonly code: string;
  readonly status: 'Active' | 'Expired';
  readonly rewards: string;
  readonly deadline: string;
}

export interface NteFaqItem {
  readonly q: string;
  readonly a: string;
}

export interface NteSearchDataset {
  readonly iconUrl?: string;
  readonly characters: ReadonlyArray<NteCharacter>;
}

export interface NteWeaponEntry {
  readonly slug: string;
  readonly name: string;
  readonly tier: 'SS' | 'S' | 'A';
  readonly arcDisc: string;
  readonly mainStats: string;
  readonly imageUrl: string;
  readonly bestUsers: ReadonlyArray<string>;
  readonly summary: string;
}

export interface NteGearSetEntry {
  readonly id: string;
  readonly name: string;
  readonly bonus: string;
  readonly mainStats: string;
  readonly substats: string;
  readonly imageUrl: string;
  readonly recommendedFor: string;
}

export interface NteContentGuide {
  readonly id: string;
  readonly title: string;
  readonly category: string;
  readonly summary: string;
  readonly bullets: ReadonlyArray<string>;
}

export interface NteCharacterBuild {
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

