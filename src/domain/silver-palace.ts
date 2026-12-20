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
  | 'Guardian'
  | 'Outlaw'
  | 'Saviour'
  | 'Victim'
  | 'Witness';

export interface SilverPalaceCharacter {
  readonly slug: string;
  readonly name: string;
  readonly faction: string;
  readonly role: SilverPalaceRole;
  readonly combatStyle?: string;
  readonly title?: string;
  readonly weaponType?: string;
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
  readonly rarity: '5★' | '4★';
  readonly identity: SilverPalaceIdentity | string;
  readonly passiveName?: string;
  readonly mainStats: string;
  readonly imageUrl: string;
  readonly imageAspect?: 'card' | 'portrait';
  readonly bestUsers: ReadonlyArray<string>;
  readonly summary: string;
}

export interface SilverPalaceImplementPiece {
  readonly slot: 'Head' | 'Neck' | 'Secondary Weapon' | 'Accessory';
  readonly name: string;
  readonly stat: string;
  readonly imageUrl: string;
}

export interface SilverPalaceGearSetEntry {
  readonly id: string;
  readonly name: string;
  readonly pieces: string;
  readonly focus: string;
  readonly imageUrl?: string;
  readonly pieceItems?: ReadonlyArray<SilverPalaceImplementPiece>;
  readonly bestUsers: string;
  readonly priorityStats: string;
}

export interface SilverPalaceEpiphanyEntry {
  readonly slug: string;
  readonly name: string;
  readonly tier: 'SS' | 'S' | 'A';
  readonly level: string;
  readonly mainStat: string;
  readonly substats: string;
  readonly effectName: string;
  readonly effect: string;
  readonly imageUrl: string;
  readonly bestUsers: ReadonlyArray<string>;
}

export interface SilverPalaceCatalystEntry {
  readonly slug: string;
  readonly name: string;
  readonly element: 'Omni' | 'Ignis' | 'Glacies' | 'Gravitas';
  readonly timing: string;
  readonly effect: string;
  readonly imageUrl: string;
  readonly bestUsers: string;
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
    readonly imageAspect?: 'square' | 'card' | 'portrait';
    readonly rarity?: string;
    readonly href?: string;
  }>;
  readonly gearSets: ReadonlyArray<{
    readonly name: string;
    readonly pieces: string;
    readonly priorityStats: string;
    readonly note: string;
    readonly imageUrl?: string;
    readonly imageAspect?: 'square' | 'card' | 'portrait';
    readonly rarity?: string;
    readonly href?: string;
  }>;
  readonly epiphanies?: ReadonlyArray<{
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
  }>;
  readonly catalysts?: ReadonlyArray<{
    readonly socket: string;
    readonly powerCost: string;
    readonly name: string;
    readonly element: string;
    readonly timing: string;
    readonly effect: string;
    readonly imageUrl: string;
  }>;
  readonly catalystNote?: string;
  readonly mainStatsBySlot?: ReadonlyArray<{
    readonly slot: string;
    readonly stat: string;
    readonly iconUrl?: string;
  }>;
  readonly substatPriority?: string;
  readonly skillKits?: ReadonlyArray<{
    readonly slot: string;
    readonly name: string;
    readonly resourceNote?: string;
    readonly description: string;
    readonly methodNodes: ReadonlyArray<string>;
  }>;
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
  readonly materials?: {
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
  };
  readonly teamReplacements?: ReadonlyArray<{
    readonly name: string;
    readonly slug: string;
    readonly attribute: string;
    readonly portraitUrl: string;
    readonly note: string;
    readonly href: string;
  }>;
  readonly rotationSteps: ReadonlyArray<string>;
}
