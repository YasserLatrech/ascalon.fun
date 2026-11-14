import type { ISilverPalaceRepository } from '../domain/repositories';
import type {
  SilverPalaceCharacterEntity,
  SilverPalaceElement,
  SilverPalaceRarity,
  SilverPalaceRole,
  SilverPalaceWikiDataset,
} from '../domain/silver-palace.schemas';

export interface SilverPalaceCharacterFilter {
  element?: SilverPalaceElement;
  role?: SilverPalaceRole;
  rarity?: SilverPalaceRarity;
}

export function createSilverPalaceService(repo: ISilverPalaceRepository) {
  return {
    getDataset(): SilverPalaceWikiDataset {
      return repo.getDataset();
    },

    getCharacterBySlug(slug: string): SilverPalaceCharacterEntity | undefined {
      return repo.getCharacterBySlug(slug);
    },

    getAllCharacterSlugs(): ReadonlyArray<string> {
      return repo.getAllCharacterSlugs();
    },

    filterCharacters(filter: SilverPalaceCharacterFilter): ReadonlyArray<SilverPalaceCharacterEntity> {
      const all = repo.getDataset().characters;
      return all.filter((c) => {
        if (filter.element && c.element !== filter.element) return false;
        if (filter.role && c.role !== filter.role) return false;
        if (filter.rarity && c.rarity !== filter.rarity) return false;
        return true;
      });
    },
  };
}
