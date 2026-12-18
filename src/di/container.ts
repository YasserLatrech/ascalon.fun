import { NeonWikiRepository } from '../infrastructure/repositories/wiki.repository';
import { NeonVoteRepository } from '../infrastructure/repositories/vote.repository';
import { NeonAnalyticsRepository } from '../infrastructure/repositories/analytics.repository';
import { StaticPortalRepository } from '../infrastructure/repositories/portal.repository';
import { createWikiService, resolveCharacterSlug } from '../application/wiki.service';
import { createVoteService } from '../application/vote.service';
import { createAnalyticsService } from '../application/analytics.service';
import { createPortalService } from '../application/portal.service';
import { buildGlobalSearchIndex } from '../domain/search-index';
import {
  ANANTA_CHARACTERS,
  ANANTA_FACTIONS,
  ANANTA_FAQS,
  ANANTA_GALLERY,
  ANANTA_GAME,
  ANANTA_PC_SPECS,
  ANANTA_SYSTEMS,
} from '../infrastructure/db/ananta-data';
import {
  ANANTA_CODES,
  ANANTA_CONTENT_GUIDES,
  ANANTA_GEAR_SETS,
  ANANTA_TEAMS,
  ANANTA_WEAPONS,
  getAnantaCharacterBuild,
} from '../infrastructure/db/ananta-builds-data';
import {
  AZUR_PROMILIA_CHARACTERS,
  AZUR_PROMILIA_CODES,
  AZUR_PROMILIA_FAQS,
  AZUR_PROMILIA_GACHA_SPECS,
  AZUR_PROMILIA_GAME,
  AZUR_PROMILIA_REROLL_ENTRIES,
  AZUR_PROMILIA_SELECTORS,
  AZUR_PROMILIA_SYSTEMS,
  AZUR_PROMILIA_TEAMS,
} from '../infrastructure/db/azur-promilia-data';
import {
  AZUR_PROMILIA_ANIMAS,
  AZUR_PROMILIA_CONTENT_GUIDES,
  AZUR_PROMILIA_KIBO_GUIDE,
  AZUR_PROMILIA_SIGIL_SETS,
  getAzurPromiliaCharacterBuild,
} from '../infrastructure/db/azur-promilia-builds-data';
import {
  ENDFIELD_BANNERS,
  ENDFIELD_CODES,
  ENDFIELD_FAQS,
  ENDFIELD_GAME,
  ENDFIELD_OPERATORS,
  ENDFIELD_REROLL_ENTRIES,
  ENDFIELD_SYSTEMS,
  ENDFIELD_TEAMS,
} from '../infrastructure/db/endfield-data';
import {
  ENDFIELD_CONTENT_GUIDES,
  ENDFIELD_GEAR_SETS,
  ENDFIELD_WEAPONS,
  getEndfieldOperatorBuild,
} from '../infrastructure/db/endfield-builds-data';
import {
  NTE_CHARACTERS,
  NTE_CODES,
  NTE_FAQS,
  NTE_GAME,
  NTE_REROLL_ENTRIES,
  NTE_TEAMS,
} from '../infrastructure/db/nte-data';
import {
  NTE_CONTENT_GUIDES,
  NTE_GACHA_BANNERS,
  NTE_GEAR_SETS,
  NTE_WEAPONS,
  getNteCharacterBuild,
} from '../infrastructure/db/nte-builds-data';
import {
  STELLA_SORA_CHARACTERS,
  STELLA_SORA_CODES,
  STELLA_SORA_FAQS,
  STELLA_SORA_GAME,
  STELLA_SORA_REROLL_ENTRIES,
  STELLA_SORA_TEAMS,
} from '../infrastructure/db/stella-sora-data';
import {
  STELLA_SORA_CONTENT_GUIDES,
  STELLA_SORA_DISCS,
  STELLA_SORA_EMBLEMS,
  STELLA_SORA_STAR_TOWER_QUIZ,
  STELLA_SORA_TOWER_RESEARCH,
  getStellaSoraCharacterBuild,
} from '../infrastructure/db/stella-sora-builds-data';
import type { GameWikiDataset, GlobalSearchItem } from '../domain/schemas';
import {
  SILVER_PALACE_CHARACTERS,
  SILVER_PALACE_COMBAT_MECHANICS,
  SILVER_PALACE_FAQS,
  SILVER_PALACE_GACHA_SPECS,
  SILVER_PALACE_GALLERY,
  SILVER_PALACE_GAME,
  SILVER_PALACE_PILLARS,
} from '../infrastructure/db/silver-palace-data';
import {
  SILVER_PALACE_CODES,
  SILVER_PALACE_CONTENT_GUIDES,
  SILVER_PALACE_GEAR_SETS,
  SILVER_PALACE_TEAMS,
  SILVER_PALACE_WEAPONS,
  getSilverPalaceCharacterBuild,
} from '../infrastructure/db/silver-palace-builds-data';
export {
  SILVER_PALACE_GUIDE_ARTICLES,
  getSilverPalaceGuideArticle,
} from '../infrastructure/db/silver-palace-guides-data';
export {
  NTE_GUIDE_ARTICLES,
  getNteGuideArticle,
} from '../infrastructure/db/nte-guides-data';
export {
  AZUR_PROMILIA_GUIDE_ARTICLES,
  getAzurPromiliaGuideArticle,
} from '../infrastructure/db/azur-promilia-guides-data';
export {
  ENDFIELD_GUIDE_ARTICLES,
  getEndfieldGuideArticle,
} from '../infrastructure/db/endfield-guides-data';
export {
  STELLA_SORA_GUIDE_ARTICLES,
  getStellaSoraGuideArticle,
} from '../infrastructure/db/stella-sora-guides-data';
import { BLUE_ARCHIVE_DATASET } from '../infrastructure/db/blue-archive-data';
import { WIZARDRY_DAPHNE_DATASET } from '../infrastructure/db/wizardry-daphne-data';
import { G_GENERATION_ETERNAL_DATASET } from '../infrastructure/db/g-generation-eternal-data';
import { FATE_GRAND_ORDER_DATASET } from '../infrastructure/db/fate-grand-order-data';
import { ARKNIGHTS_DATASET } from '../infrastructure/db/arknights-data';
import { SLIME_ISEKAI_MEMORIES_DATASET } from '../infrastructure/db/slime-isekai-memories-data';
import { MONSTER_STRIKE_DATASET } from '../infrastructure/db/monster-strike-data';
import { PUZZLE_AND_DRAGONS_DATASET } from '../infrastructure/db/puzzle-and-dragons-data';
import { PIXEL_HEROES_DATASET } from '../infrastructure/db/pixel-heroes-data';
import { SHIRONEKO_PROJECT_DATASET } from '../infrastructure/db/shironeko-project-data';
import { INAZUMA_CROSS_DATASET } from '../infrastructure/db/inazuma-cross-data';
import { SHINOVI_NEXUS_DATASET } from '../infrastructure/db/shinovi-nexus-data';
import { KIN_GTR_DATASET } from '../infrastructure/db/kin-gtr-data';
import { BANG_DREAM_ON_DATASET } from '../infrastructure/db/bang-dream-on-data';
import type { GachaWikiDataset } from '../domain/gacha-wiki';

export const STANDARD_GACHA_WIKIS: ReadonlyArray<GachaWikiDataset> = [
  BLUE_ARCHIVE_DATASET,
  WIZARDRY_DAPHNE_DATASET,
  G_GENERATION_ETERNAL_DATASET,
  FATE_GRAND_ORDER_DATASET,
  ARKNIGHTS_DATASET,
  SLIME_ISEKAI_MEMORIES_DATASET,
  MONSTER_STRIKE_DATASET,
  PUZZLE_AND_DRAGONS_DATASET,
  PIXEL_HEROES_DATASET,
  SHIRONEKO_PROJECT_DATASET,
  INAZUMA_CROSS_DATASET,
  SHINOVI_NEXUS_DATASET,
  KIN_GTR_DATASET,
  BANG_DREAM_ON_DATASET,
];

const wikiRepository = new NeonWikiRepository();
const voteRepository = new NeonVoteRepository();
const analyticsRepository = new NeonAnalyticsRepository();
const portalRepository = new StaticPortalRepository();

export const wikiService = createWikiService(wikiRepository);
export const voteService = createVoteService(voteRepository);
export const analyticsService = createAnalyticsService(analyticsRepository);
export const portalService = createPortalService(portalRepository);

export const getStarSaviorWikiData = wikiService.getStarSaviorWikiData;
export const getStarSaviorDataset = wikiService.getStarSaviorDataset;
export const getAllCharacterSlugs = wikiService.getAllCharacterSlugs;
export const getAllStarSaviorGuides = wikiService.getAllStarSaviorGuides;
export const getStarSaviorGuideBySlug = wikiService.getStarSaviorGuideBySlug;
export const getStarSaviorRankingGroups = wikiService.getStarSaviorRankingGroups;
export const getHomePortalData = portalService.getHomePortalData;

export function buildSearchItemsFromDataset(dataset: GameWikiDataset): GlobalSearchItem[] {
  return buildGlobalSearchIndex(
    dataset,
    getAllStarSaviorGuides(),
    getHomePortalData(),
    {
      iconUrl: SILVER_PALACE_GAME.iconUrl,
      characters: SILVER_PALACE_CHARACTERS,
    },
    {
      iconUrl: ANANTA_GAME.iconUrl,
      characters: ANANTA_CHARACTERS,
    },
    {
      iconUrl: AZUR_PROMILIA_GAME.iconUrl,
      characters: AZUR_PROMILIA_CHARACTERS,
    },
    {
      iconUrl: ENDFIELD_GAME.iconUrl,
      operators: ENDFIELD_OPERATORS,
    },
    {
      iconUrl: NTE_GAME.iconUrl,
      characters: NTE_CHARACTERS,
    },
    {
      iconUrl: STELLA_SORA_GAME.iconUrl,
      characters: STELLA_SORA_CHARACTERS,
    },
    STANDARD_GACHA_WIKIS
  );
}

export {
  ARKNIGHTS_DATASET,
  BANG_DREAM_ON_DATASET,
  BLUE_ARCHIVE_DATASET,
  FATE_GRAND_ORDER_DATASET,
  G_GENERATION_ETERNAL_DATASET,
  MONSTER_STRIKE_DATASET,
  PIXEL_HEROES_DATASET,
  PUZZLE_AND_DRAGONS_DATASET,
  SHIRONEKO_PROJECT_DATASET,
  INAZUMA_CROSS_DATASET,
  SHINOVI_NEXUS_DATASET,
  KIN_GTR_DATASET,
  SLIME_ISEKAI_MEMORIES_DATASET,
  WIZARDRY_DAPHNE_DATASET,
  ANANTA_CHARACTERS,
  ANANTA_CODES,
  ANANTA_CONTENT_GUIDES,
  ANANTA_FACTIONS,
  ANANTA_FAQS,
  ANANTA_GALLERY,
  ANANTA_GAME,
  ANANTA_GEAR_SETS,
  ANANTA_PC_SPECS,
  ANANTA_SYSTEMS,
  ANANTA_TEAMS,
  ANANTA_WEAPONS,
  AZUR_PROMILIA_ANIMAS,
  AZUR_PROMILIA_CHARACTERS,
  AZUR_PROMILIA_CODES,
  AZUR_PROMILIA_CONTENT_GUIDES,
  AZUR_PROMILIA_FAQS,
  AZUR_PROMILIA_GACHA_SPECS,
  AZUR_PROMILIA_GAME,
  AZUR_PROMILIA_KIBO_GUIDE,
  AZUR_PROMILIA_REROLL_ENTRIES,
  AZUR_PROMILIA_SELECTORS,
  AZUR_PROMILIA_SIGIL_SETS,
  AZUR_PROMILIA_SYSTEMS,
  AZUR_PROMILIA_TEAMS,
  ENDFIELD_BANNERS,
  ENDFIELD_CODES,
  ENDFIELD_CONTENT_GUIDES,
  ENDFIELD_FAQS,
  ENDFIELD_GAME,
  ENDFIELD_GEAR_SETS,
  ENDFIELD_OPERATORS,
  ENDFIELD_REROLL_ENTRIES,
  ENDFIELD_SYSTEMS,
  ENDFIELD_TEAMS,
  ENDFIELD_WEAPONS,
  getAnantaCharacterBuild,
  getAzurPromiliaCharacterBuild,
  getEndfieldOperatorBuild,
  getNteCharacterBuild,
  getSilverPalaceCharacterBuild,
  getStellaSoraCharacterBuild,
  NTE_CHARACTERS,
  NTE_CODES,
  NTE_CONTENT_GUIDES,
  NTE_FAQS,
  NTE_GACHA_BANNERS,
  NTE_GAME,
  NTE_GEAR_SETS,
  NTE_REROLL_ENTRIES,
  NTE_TEAMS,
  NTE_WEAPONS,
  resolveCharacterSlug,
  SILVER_PALACE_CHARACTERS,
  SILVER_PALACE_CODES,
  SILVER_PALACE_COMBAT_MECHANICS,
  SILVER_PALACE_CONTENT_GUIDES,
  SILVER_PALACE_FAQS,
  SILVER_PALACE_GACHA_SPECS,
  SILVER_PALACE_GALLERY,
  SILVER_PALACE_GAME,
  SILVER_PALACE_GEAR_SETS,
  SILVER_PALACE_PILLARS,
  SILVER_PALACE_TEAMS,
  SILVER_PALACE_WEAPONS,
  STELLA_SORA_CHARACTERS,
  STELLA_SORA_CODES,
  STELLA_SORA_CONTENT_GUIDES,
  STELLA_SORA_DISCS,
  STELLA_SORA_EMBLEMS,
  STELLA_SORA_FAQS,
  STELLA_SORA_GAME,
  STELLA_SORA_REROLL_ENTRIES,
  STELLA_SORA_STAR_TOWER_QUIZ,
  STELLA_SORA_TEAMS,
  STELLA_SORA_TOWER_RESEARCH,
};
