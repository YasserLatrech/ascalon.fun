export type SilverPalaceBetaTier = 'T0' | 'T0.5' | 'T1' | 'TBA';

export type SilverPalaceAttribute =
  | 'Ignis'
  | 'Glacies'
  | 'Fulmen'
  | 'Gravitas'
  | 'Alba'
  | 'Radiatio'
  | 'Ferrugo'
  | 'Variable';

export type SilverPalaceRole =
  | 'Striker DPS'
  | 'Resonance DPS'
  | 'Combat Support'
  | 'Break Suppressor'
  | 'Survival & Healing'
  | 'Flex / Unconfirmed';

export type SilverPalaceIdentity =
  | 'Hero'
  | 'Outlaw'
  | 'Witness'
  | 'Guardian'
  | 'Deceased'
  | 'Savior';

export interface SilverPalaceCharacter {
  readonly slug: string;
  readonly name: string;
  readonly faction: string;
  readonly role: SilverPalaceRole;
  readonly shortRole?: string;
  readonly attribute: SilverPalaceAttribute;
  readonly betaTier: SilverPalaceBetaTier;
  readonly rarity?: '5★' | '4★';
  readonly identity?: SilverPalaceIdentity;
  readonly rerollTier?: 'SS' | 'S' | 'A' | 'B';
  readonly portraitUrl?: string;
  readonly fullArtUrl?: string;
  readonly attributeIconUrl?: string;
  readonly styleIconUrl?: string;
  readonly identityIconUrl?: string;
  readonly voiceActor?: string;
  readonly obtainMethod?: string;
  readonly maxStats?: string;
  readonly summary: string;
  readonly resourceMechanic?: string;
}

export interface SilverPalaceFaqItem {
  readonly q: string;
  readonly a: string;
}

export interface SilverPalaceSearchDataset {
  readonly iconUrl: string;
  readonly characters: ReadonlyArray<SilverPalaceCharacter>;
}

export interface SilverPalaceRedeemCode {
  readonly code: string;
  readonly status: 'Active' | 'Expired';
  readonly rewards: string;
  readonly deadline: string;
  readonly platformNote?: string;
}

export interface SilverPalaceTeamComp {
  readonly id: string;
  readonly name: string;
  readonly attributeFocus: SilverPalaceAttribute;
  readonly badge: string;
  readonly memberSlugs: ReadonlyArray<string>;
  readonly substituteSlug?: string;
  readonly substituteNote?: string;
  readonly rotationSummary: string;
}

export interface SilverPalaceContentGuide {
  readonly id: string;
  readonly title: string;
  readonly category: string;
  readonly summary: string;
  readonly bullets: ReadonlyArray<string>;
}

export interface SilverPalaceWeaponEntry {
  readonly slug: string;
  readonly name: string;
  readonly tier: 'SS' | 'S' | 'A';
  readonly identity: string;
  readonly mainStats: string;
  readonly imageUrl: string;
  readonly bestUsers: ReadonlyArray<string>;
  readonly summary: string;
}

export interface SilverPalaceGearSetEntry {
  readonly id: string;
  readonly name: string;
  readonly pieces: string;
  readonly focus: string;
  readonly imageUrl?: string;
  readonly bestUsers: string;
  readonly priorityStats: string;
}

export interface SilverPalaceCharacterBuild {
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
    readonly imageAspect?: 'square' | 'card';
    readonly rarity?: string;
    readonly href?: string;
  }>;
  readonly gearSets: ReadonlyArray<{
    readonly name: string;
    readonly pieces: string;
    readonly priorityStats: string;
    readonly note: string;
    readonly imageUrl?: string;
    readonly imageAspect?: 'square' | 'card';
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
