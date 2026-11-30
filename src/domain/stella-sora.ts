export type StellaSoraTier = 'SS' | 'S' | 'A' | 'B';
export type StellaSoraElement = 'Light' | 'Fire' | 'Water' | 'Earth' | 'Wind' | 'Dark';
export type StellaSoraRole = 'Attacker' | 'Balancer' | 'Supporter';
export type StellaSoraAttackType = 'Melee' | 'Ranged';
export type StellaSoraRerollTier = 'SS' | 'S' | 'A';

export interface StellaSoraCharacter {
  readonly slug: string;
  readonly name: string;
  readonly jpName: string;
  readonly element: StellaSoraElement;
  readonly role: StellaSoraRole;
  readonly attackType: StellaSoraAttackType;
  readonly shortRole: string;
  readonly tier: StellaSoraTier;
  readonly portraitUrl: string;
  readonly summary: string;
}

export interface StellaSoraRerollEntry {
  readonly slug: string;
  readonly tier: StellaSoraRerollTier;
  readonly note: string;
}

export interface StellaSoraTeamComp {
  readonly id: string;
  readonly name: string;
  readonly elementFocus: StellaSoraElement;
  readonly mainSlug: string;
  readonly supportSlugs: ReadonlyArray<string>;
  readonly substituteSlug?: string;
  readonly substituteNote?: string;
  readonly buildNotes: string;
}

export interface StellaSoraRedeemCode {
  readonly code: string;
  readonly status: 'Active' | 'Expired';
  readonly rewards: string;
  readonly deadline: string;
}

export interface StellaSoraFaqItem {
  readonly q: string;
  readonly a: string;
}

export interface StellaSoraSearchDataset {
  readonly iconUrl?: string;
  readonly characters: ReadonlyArray<StellaSoraCharacter>;
}

export interface StellaSoraDiscEntry {
  readonly slug: string;
  readonly name: string;
  readonly tier: 'SS' | 'S' | 'A';
  readonly element: StellaSoraElement;
  readonly mainStats: string;
  readonly source: string;
  readonly summary: string;
}

export interface StellaSoraQuizEntry {
  readonly question: string;
  readonly answer: string;
  readonly topic: string;
}

export interface StellaSoraResearchUpgrade {
  readonly name: string;
  readonly tier: string;
  readonly effect: string;
}

export interface StellaSoraContentGuide {
  readonly id: string;
  readonly title: string;
  readonly category: string;
  readonly summary: string;
  readonly bullets: ReadonlyArray<string>;
}

export interface StellaSoraCharacterBuild {
  readonly overview: string;
  readonly bestDiscs: ReadonlyArray<{
    readonly name: string;
    readonly rank: string;
    readonly stats: string;
    readonly reason: string;
  }>;
  readonly emblemSets: ReadonlyArray<{
    readonly name: string;
    readonly pieces: string;
    readonly priorityStats: string;
    readonly note: string;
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
  readonly rotationSteps: ReadonlyArray<string>;
}

