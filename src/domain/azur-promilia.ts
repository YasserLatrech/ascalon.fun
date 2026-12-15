export type AzurPromiliaTier = 'SS' | 'S' | 'A' | 'B' | 'C';
export type AzurPromiliaElement =
  | 'Wind'
  | 'Water'
  | 'Wood'
  | 'Fire'
  | 'Thunder'
  | 'Light'
  | 'Dark'
  | 'Ice'
  | 'Earth'
  | 'None';
export type AzurPromiliaRole = 'Assault' | 'Burst' | 'Support' | 'Amplify' | 'Break';

export interface AzurPromiliaCharacter {
  readonly slug: string;
  readonly name: string;
  readonly jpName: string;
  readonly element: AzurPromiliaElement;
  readonly secondaryElement?: AzurPromiliaElement;
  readonly role: AzurPromiliaRole;
  readonly shortRole: string;
  readonly tier: AzurPromiliaTier;
  readonly portraitUrl: string;
  readonly summary: string;
}

export interface AzurPromiliaSystemTopic {
  readonly id: string;
  readonly title: string;
  readonly summary: string;
}

export interface AzurPromiliaFaqItem {
  readonly q: string;
  readonly a: string;
}

export type AzurPromiliaRerollTier = 'SS' | 'S' | 'A' | 'B';

export interface AzurPromiliaRerollEntry {
  readonly slug: string;
  readonly tier: AzurPromiliaRerollTier;
  readonly note: string;
}

export interface AzurPromiliaTeamComp {
  readonly id: string;
  readonly name: string;
  readonly elementFocus: AzurPromiliaElement;
  readonly badge: string;
  readonly mainSlug: string;
  readonly subSlug: string;
  readonly supportSlug: string;
  readonly substituteSlug?: string;
  readonly kiboNote: string;
  readonly summary: string;
}

export interface AzurPromiliaSelectorEntry {
  readonly slug: string;
  readonly priority: 'Top DPS' | 'Top Support' | 'Solid Flex' | 'Avoid';
  readonly partnerSlugs: ReadonlyArray<string>;
  readonly animaName: string;
  readonly note: string;
}

export interface AzurPromiliaSearchDataset {
  readonly iconUrl?: string;
  readonly characters: ReadonlyArray<AzurPromiliaCharacter>;
  readonly systems?: ReadonlyArray<AzurPromiliaSystemTopic>;
}

export interface AzurPromiliaAnimaEntry {
  readonly slug: string;
  readonly name: string;
  readonly targetRole: AzurPromiliaRole;
  readonly tier: 'SS' | 'S' | 'A';
  readonly mainStats: string;
  readonly imageUrl: string;
  readonly bestUsers: string;
  readonly summary: string;
}

export interface AzurPromiliaSigilSetEntry {
  readonly id: string;
  readonly name: string;
  readonly pieces: string;
  readonly focus: string;
  readonly imageUrl: string;
  readonly bestUsers: string;
  readonly priorityStats: string;
}

export interface AzurPromiliaKiboGuideEntry {
  readonly slug: string;
  readonly category: string;
  readonly title: string;
  readonly element: string;
  readonly highlight: string;
  readonly imageUrl: string;
  readonly note: string;
}

export interface AzurPromiliaContentGuide {
  readonly id: string;
  readonly title: string;
  readonly category: string;
  readonly summary: string;
  readonly bullets: ReadonlyArray<string>;
}

export interface AzurPromiliaRedeemCode {
  readonly code: string;
  readonly status: 'Active' | 'Expired';
  readonly rewards: string;
  readonly deadline: string;
  readonly platformNote?: string;
}

export interface AzurPromiliaCharacterBuild {
  readonly overview: string;
  readonly ratings?: ReadonlyArray<{
    readonly label: string;
    readonly value: string;
    readonly isTier?: boolean;
  }>;
  readonly strengths?: ReadonlyArray<string>;
  readonly bestAnimas: ReadonlyArray<{
    readonly name: string;
    readonly rank: string;
    readonly stats: string;
    readonly reason: string;
    readonly imageUrl?: string;
    readonly rarity?: string;
    readonly href?: string;
  }>;
  readonly sigilAndKibo: ReadonlyArray<{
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

