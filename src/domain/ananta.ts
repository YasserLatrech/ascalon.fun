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
}

export interface AnantaFaqItem {
  readonly q: string;
  readonly a: string;
}

export interface AnantaSearchDataset {
  readonly iconUrl: string;
  readonly characters: ReadonlyArray<AnantaCharacter>;
}
