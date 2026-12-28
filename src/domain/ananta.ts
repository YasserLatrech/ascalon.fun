export type AnantaCharacterStatus = 'Confirmed Roster' | 'Trailer-Teased';

export interface AnantaCharacter {
  readonly slug: string;
  readonly name: string;
  readonly faction: string;
  readonly city: string;
  readonly status: AnantaCharacterStatus;
  readonly role: string;
  readonly shortRole?: string;
  readonly portraitUrl?: string;
  readonly fullArtUrl?: string;
  readonly summary: string;
  readonly signatureNote?: string;
}

export interface AnantaFaction {
  readonly name: string;
  readonly summary: string;
}

export interface AnantaSystemTopic {
  readonly id: string;
  readonly title: string;
  readonly summary: string;
}

export interface AnantaPcSpecRow {
  readonly label: string;
  readonly spec: string;
  readonly recommended?: string;
}

export interface AnantaFaqItem {
  readonly q: string;
  readonly a: string;
}

export interface AnantaSearchDataset {
  readonly iconUrl: string;
  readonly characters: ReadonlyArray<AnantaCharacter>;
}

export interface AnantaTeamComp {
  readonly id: string;
  readonly name: string;
  readonly cityFocus: string;
  readonly badge: string;
  readonly memberSlugs: ReadonlyArray<string>;
  readonly substituteSlug?: string;
  readonly substituteNote?: string;
  readonly rotationSummary: string;
}

export interface AnantaContentGuide {
  readonly id: string;
  readonly title: string;
  readonly category: string;
  readonly summary: string;
  readonly bullets: ReadonlyArray<string>;
}

export interface AnantaRedeemCode {
  readonly code: string;
  readonly status: 'Active' | 'Pre-Reg' | 'Upcoming';
  readonly rewards: string;
  readonly deadline: string;
  readonly platformNote?: string;
}

export interface AnantaWeaponEntry {
  readonly slug: string;
  readonly name: string;
  readonly rarity: 'SS' | 'S' | 'A';
  readonly kitType: string;
  readonly mainStats: string;
  readonly imageUrl: string;
  readonly bestUsers: ReadonlyArray<string>;
  readonly summary: string;
}

export interface AnantaGearSetEntry {
  readonly id: string;
  readonly name: string;
  readonly pieces: string;
  readonly focus: string;
  readonly imageUrl?: string;
  readonly bestUsers: string;
  readonly priorityStats: string;
}

export interface AnantaCharacterBuild {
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
