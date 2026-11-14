import fs from 'node:fs';
import path from 'node:path';
import { describe, it, expect } from 'vitest';
import { SilverPalaceWikiDatasetSchema } from '../silver-palace.schemas';
import { SILVER_PALACE_SEED } from '../../infrastructure/db/silver-palace-data';
import { StaticSilverPalaceRepository } from '../../infrastructure/repositories/silver-palace.repository';
import { createSilverPalaceService } from '../../application/silver-palace.service';
import { buildSilverPalaceSearchItems, queryGlobalSearchIndex } from '../search-index';
import {
  buildSilverPalaceCharacterJsonLd,
  buildSilverPalacePortalJsonLd,
  serializeJsonLd,
} from '../../application/seo.service';

const CJK_REGEX = /[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff\uff66-\uff9f\uac00-\ud7af]/;

describe('Silver Palace Pre-Launch Wiki Domain, Data & Service Verification', () => {
  it('validates complete Silver Palace dataset with Zod schema and zero CJK text', () => {
    const parsed = SilverPalaceWikiDatasetSchema.parse(SILVER_PALACE_SEED);

    expect(parsed.meta.slug).toBe('silver-palace');
    expect(parsed.meta.launchDateLabel).toBe('December 14, 2026');
    expect(parsed.meta.launchIso).toBe('2026-12-14T00:00:00+09:00');
    expect(parsed.elements).toHaveLength(7);
    expect(parsed.roles).toHaveLength(5);
    expect(parsed.characters).toHaveLength(14);
    expect(parsed.characters.filter((c) => c.rarity === '5-Star')).toHaveLength(6);
    expect(parsed.characters.filter((c) => c.rarity === '4-Star')).toHaveLength(8);
    expect(parsed.preRegTiers.filter((t) => t.achieved)).toHaveLength(2);
    expect(parsed.systemSpecs).toHaveLength(5);

    const serialized = JSON.stringify(parsed);
    expect(CJK_REGEX.test(serialized)).toBe(false);
  });

  it('verifies unique character slugs and local WebP asset integrity on disk', () => {
    const dataset = SilverPalaceWikiDatasetSchema.parse(SILVER_PALACE_SEED);
    const slugs = dataset.characters.map((c) => c.slug);
    expect(new Set(slugs).size).toBe(slugs.length);

    for (const c of dataset.characters) {
      expect(c.verifiedPhase).toBe('CBT-Verified (Dichotomy & Retrace)');
      for (const partnerSlug of c.synergyPartners) {
        expect(slugs).toContain(partnerSlug);
      }
    }

    const publicDir = path.resolve(process.cwd(), 'public');
    for (const bannerRel of [
      dataset.meta.iconUrl,
      dataset.meta.heroBannerUrl,
      dataset.meta.combatBannerUrl,
      dataset.meta.investigationBannerUrl,
    ]) {
      const fullPath = path.join(publicDir, bannerRel.replace(/^\//, ''));
      expect(fs.existsSync(fullPath), `Missing Silver Palace asset: ${bannerRel}`).toBe(true);
    }
  });

  it('serves repository and application service filtering cleanly', () => {
    const repo = new StaticSilverPalaceRepository();
    const service = createSilverPalaceService(repo);

    const fulmenRoster = service.filterCharacters({ element: 'Fulmen' });
    expect(fulmenRoster.map((c) => c.slug)).toEqual(
      expect.arrayContaining(['rex', 'lorin', 'grimm'])
    );

    const healers = service.filterCharacters({ role: 'Survival & Healing' });
    expect(healers.map((c) => c.slug)).toEqual(expect.arrayContaining(['gratia', 'firtho']));

    const detective = service.getCharacterBySlug('detective');
    expect(detective?.element).toBe('Gravitas');
    expect(detective?.rarity).toBe('5-Star');
  });

  it('exposes Silver Palace routes and roster in Global Omni-Search and GEO JSON-LD', () => {
    const searchItems = buildSilverPalaceSearchItems(SILVER_PALACE_SEED);
    expect(searchItems.length).toBeGreaterThanOrEqual(18);

    const cinderHits = queryGlobalSearchIndex(searchItems, 'Cinderella');
    expect(cinderHits[0]?.href).toBe('/silver-palace/characters/cinderella');

    const parryHits = queryGlobalSearchIndex(searchItems, 'parry');
    expect(parryHits.some((h) => h.href === '/silver-palace/combat-mechanics')).toBe(true);

    const hubJson = serializeJsonLd(buildSilverPalacePortalJsonLd());
    expect(hubJson).toContain('Silver Palace');
    expect(hubJson).toContain('2026-12-14');
    expect(hubJson).toContain('FAQPage');

    const charJson = serializeJsonLd(
      buildSilverPalaceCharacterJsonLd(SILVER_PALACE_SEED.characters[0]!)
    );
    expect(charJson).toContain('/silver-palace/characters/');
    expect(charJson).not.toContain('<script');
  });
});
