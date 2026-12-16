/**
 * Shared long-form guide article model used by every game wiki
 * (Silver Palace, NTE, Arknights: Endfield, Azur Promilia, Stella Sora).
 */

export interface WikiGuideImage {
  readonly src: string;
  readonly alt: string;
  readonly width: number;
  readonly height: number;
}

export interface WikiGuideCell {
  readonly text: string;
  readonly img?: string;
  readonly href?: string;
  readonly header?: boolean;
}

export type WikiGuideBlock =
  | { readonly type: 'p'; readonly text: string }
  | { readonly type: 'list'; readonly title?: string; readonly items: ReadonlyArray<string> }
  | { readonly type: 'table'; readonly rows: ReadonlyArray<ReadonlyArray<WikiGuideCell>> }
  | ({ readonly type: 'img' } & WikiGuideImage)
  | { readonly type: 'note'; readonly text: string };

export interface WikiGuideSection {
  readonly id: string;
  readonly heading: string;
  readonly level: 2 | 3;
  readonly blocks: ReadonlyArray<WikiGuideBlock>;
}

export type WikiGuideCategory =
  | 'Beginner'
  | 'Gacha'
  | 'Systems'
  | 'Story & Quests'
  | 'Exploration'
  | 'Shop & Packs'
  | 'Settings';

export interface WikiGuideArticle {
  readonly slug: string;
  readonly title: string;
  readonly category: WikiGuideCategory;
  readonly updatedAt: string;
  readonly lead: string;
  readonly eyecatch?: WikiGuideImage;
  readonly sections: ReadonlyArray<WikiGuideSection>;
}
