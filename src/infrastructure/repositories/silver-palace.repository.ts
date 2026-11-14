import type { ISilverPalaceRepository } from '../../domain/repositories';
import {
  SilverPalaceWikiDatasetSchema,
  type SilverPalaceCharacterEntity,
  type SilverPalaceWikiDataset,
} from '../../domain/silver-palace.schemas';
import { SILVER_PALACE_SEED } from '../db/silver-palace-data';

let cachedValidatedDataset: SilverPalaceWikiDataset | null = null;

export class StaticSilverPalaceRepository implements ISilverPalaceRepository {
  getDataset(): SilverPalaceWikiDataset {
    if (!cachedValidatedDataset) {
      cachedValidatedDataset = SilverPalaceWikiDatasetSchema.parse(SILVER_PALACE_SEED);
    }
    return cachedValidatedDataset;
  }

  getCharacterBySlug(slug: string): SilverPalaceCharacterEntity | undefined {
    const cleanSlug = slug.trim().toLowerCase();
    return this.getDataset().characters.find((c) => c.slug === cleanSlug);
  }

  getAllCharacterSlugs(): ReadonlyArray<string> {
    return this.getDataset().characters.map((c) => c.slug);
  }
}
