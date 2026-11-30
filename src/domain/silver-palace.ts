export type SilverPalaceBetaTier = 'T0' | 'T0.5' | 'T1';

export type SilverPalaceAttribute =
  | 'Ignis'
  | 'Glacies'
  | 'Fulmen'
  | 'Gravitas'
  | 'Alba'
  | 'Radiatio'
  | 'Variable';

export type SilverPalaceRole =
  | 'Striker DPS'
  | 'Resonance DPS'
  | 'Combat Support'
  | 'Break Suppressor'
  | 'Survival & Healing'
  | 'Flex / Unconfirmed';

export interface SilverPalaceCharacter {
  readonly slug: string;
  readonly name: string;
  readonly faction: string;
  readonly role: SilverPalaceRole;
  readonly shortRole?: string;
  readonly attribute: SilverPalaceAttribute;
  readonly betaTier: SilverPalaceBetaTier;
  readonly portraitUrl?: string;
  readonly fullArtUrl?: string;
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
