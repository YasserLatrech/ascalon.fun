import fs from 'node:fs';
import path from 'node:path';
import { describe, it, expect } from 'vitest';
import {
  STAR_SAVIOR_GAME_SEED,
  STAR_SAVIOR_CHARACTERS_SEED,
  STAR_SAVIOR_ARCANA_SEED,
  STAR_SAVIOR_BANNERS_SEED,
} from '../../infrastructure/db/seed-data';
import {
  GameConfigEntitySchema,
  CharacterEntitySchema,
  ArcanaEntitySchema,
} from '../schemas';
import {
  STAR_SAVIOR_GUIDES,
  getStarSaviorGuideBySlug,
  APPMEDIA_PVP_TIER_GROUPS,
  APPMEDIA_SR_CHAR_GROUPS,
  APPMEDIA_SR_ARCANA_GROUPS,
} from '../../infrastructure/db/starsavior-guides-data';
import {
  extractClientIp,
  normalizeIp,
  hashClientIp,
  castVoteInMemory,
  checkVoteRateLimit,
  resetMemoryVotesForTests,
  CastVoteBodySchema,
} from '../../application/vote.service';
import { APPMEDIA_HOME_PORTAL_DATA } from '../../infrastructure/db/appmedia-home-data';
import { SILVER_PALACE_CHARACTERS } from '../../infrastructure/db/silver-palace-data';
import { ANANTA_CHARACTERS } from '../../infrastructure/db/ananta-data';
import {
  AZUR_PROMILIA_CHARACTERS,
  AZUR_PROMILIA_REROLL_ENTRIES,
  AZUR_PROMILIA_SELECTORS,
  AZUR_PROMILIA_TEAMS,
} from '../../infrastructure/db/azur-promilia-data';
import {
  AZUR_PROMILIA_ANIMAS,
  AZUR_PROMILIA_CONTENT_GUIDES,
  AZUR_PROMILIA_KIBO_GUIDE,
  getAzurPromiliaCharacterBuild,
} from '../../infrastructure/db/azur-promilia-builds-data';
import {
  ENDFIELD_BANNERS,
  ENDFIELD_CODES,
  ENDFIELD_OPERATORS,
  ENDFIELD_REROLL_ENTRIES,
  ENDFIELD_TEAMS,
} from '../../infrastructure/db/endfield-data';
import {
  ENDFIELD_CONTENT_GUIDES,
  ENDFIELD_GEAR_SETS,
  ENDFIELD_WEAPONS,
  getEndfieldOperatorBuild,
} from '../../infrastructure/db/endfield-builds-data';
import {
  NTE_CHARACTERS,
  NTE_CODES,
  NTE_REROLL_ENTRIES,
  NTE_TEAMS,
} from '../../infrastructure/db/nte-data';
import {
  NTE_CONTENT_GUIDES,
  NTE_GEAR_SETS,
  NTE_WEAPONS,
  getNteCharacterBuild,
} from '../../infrastructure/db/nte-builds-data';
import {
  STELLA_SORA_CHARACTERS,
  STELLA_SORA_CODES,
  STELLA_SORA_REROLL_ENTRIES,
  STELLA_SORA_TEAMS,
} from '../../infrastructure/db/stella-sora-data';
import {
  STELLA_SORA_CONTENT_GUIDES,
  STELLA_SORA_DISCS,
  STELLA_SORA_STAR_TOWER_QUIZ,
  getStellaSoraCharacterBuild,
} from '../../infrastructure/db/stella-sora-builds-data';
import {
  SITE_URL,
  buildHomePortalJsonLd,
  buildStarSaviorPortalJsonLd,
  buildStarSaviorHubJsonLd,
  buildCharacterMetadata,
  buildCharacterJsonLd,
  buildGuideMetadata,
  buildGuideJsonLd,
  getIndexableStarSaviorGuides,
  isGuideIndexable,
  serializeJsonLd,
} from '../../application/seo.service';
import {
  buildStarSaviorSitemapEntries,
  renderRssFeedXml,
  renderSitemapXml,
} from '../../application/sitemap.service';
import {
  computeCountdownParts,
  computeElapsedParts,
  formatJstWallClock,
  parseReleasedLaunchIso,
  parseUpcomingReleaseIso,
} from '../jst-time';
import {
  BoundedSlidingWindowLimiter,
  readBoundedJsonBody,
  sanitizeJsonPayload,
  timingSafeVerifyBearerSecret,
} from '../../application/security.service';
import { RevalidateBodySchema } from '../schemas';
import { buildGlobalSearchIndex, queryGlobalSearchIndex } from '../search-index';
import {
  createAnalyticsService,
  isAutomatedCrawler,
  sanitizeAnalyticsPath,
  sanitizeReferrerHost,
} from '../../application/analytics.service';
import { InMemoryAnalyticsRepository } from '../../infrastructure/repositories/analytics.repository';
import { StaticPortalRepository } from '../../infrastructure/repositories/portal.repository';
import { buildCuratedStrategyWikiRoadmap } from '../wiki-roadmap';
import { computeScrollMetrics } from '../scroll-metrics';
import {
  toTierListClientDataset,
  toArcanaClientDataset,
  toCharacterDbClientDataset,
} from '../../application/client-dataset';

const CJK_REGEX = /[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff\uff66-\uff9f\uac00-\ud7af]/;

describe('Star Savior AppMedia-Style Wiki Domain & Seed Verification', () => {
  it('validates game config, 5 elements, 6 classes, and 4 shortcut cards', () => {
    const parsed = GameConfigEntitySchema.parse(STAR_SAVIOR_GAME_SEED);
    expect(parsed.slug).toBe('starsavior');
    expect(parsed.elementsConfig).toHaveLength(5);
    expect(parsed.rolesConfig).toHaveLength(6);
    expect(parsed.shortcutsConfig).toHaveLength(4);
  });

  it('validates all 59 Star Savior characters (51 SSR + 8 SR) with strict Zod schemas and 0 CJK in English fields', () => {
    expect(STAR_SAVIOR_CHARACTERS_SEED.length).toBe(59);
    const ssrCount = STAR_SAVIOR_CHARACTERS_SEED.filter((c) => c.rarity === 'SSR').length;
    const srCount = STAR_SAVIOR_CHARACTERS_SEED.filter((c) => c.rarity === 'SR').length;
    expect(ssrCount).toBe(51);
    expect(srCount).toBe(8);

    for (const [idx, c] of STAR_SAVIOR_CHARACTERS_SEED.entries()) {
      const entity = CharacterEntitySchema.parse({
        id: idx + 1,
        ...c,
        score: Number(c.score),
      });
      expect(CJK_REGEX.test(entity.name)).toBe(false);
      expect(CJK_REGEX.test(entity.summary)).toBe(false);
      for (const sk of entity.skills) {
        expect(CJK_REGEX.test(sk.name)).toBe(false);
        expect(CJK_REGEX.test(sk.exactDescription)).toBe(false);
      }
      expect(['SS', 'S', 'A', 'B']).toContain(entity.overallTier);
      expect(['SS', 'S', 'A', 'B']).toContain(entity.rerollTier);
    }
  });

  it('validates all 85 real Arcana cards (50 SSR + 15 SR + 20 R) and 5 banners with 0 CJK in English fields', () => {
    expect(STAR_SAVIOR_ARCANA_SEED.length).toBe(85);
    expect(STAR_SAVIOR_ARCANA_SEED.filter((a) => a.rarity === 'SSR').length).toBe(50);
    expect(STAR_SAVIOR_ARCANA_SEED.filter((a) => a.rarity === 'SR').length).toBe(15);
    expect(STAR_SAVIOR_ARCANA_SEED.filter((a) => a.rarity === 'R').length).toBe(20);
    expect(STAR_SAVIOR_BANNERS_SEED.length).toBe(5);

    for (const [idx, a] of STAR_SAVIOR_ARCANA_SEED.entries()) {
      const parsed = ArcanaEntitySchema.parse({
        id: idx + 1,
        ...a,
        score: Number(a.score),
      });
      expect(CJK_REGEX.test(parsed.name)).toBe(false);
      expect(CJK_REGEX.test(parsed.effectSummary)).toBe(false);
      expect(parsed.imageUrl).toContain('https://appmedia.jp/');
      expect(['Power', 'Health', 'Endurance', 'Focus', 'Protect']).toContain(parsed.staticData?.statTag);
    }
  });

  it('verifies official in-game English Savior & Arcana names and all 85 subpage guides', () => {
    const names = new Set(STAR_SAVIOR_CHARACTERS_SEED.map((c) => c.name));
    expect(names.has('Bunnygirl Charlotte')).toBe(true);
    expect(names.has('Carmen: Eternal Promise')).toBe(true);
    expect(names.has('Asherah: Waltz of Starlight')).toBe(true);
    expect(names.has('Smile: Sunshine Cat')).toBe(true);
    expect(names.has('Frey: Noble Princess')).toBe(true);
    expect(names.has('Bell Rhys')).toBe(true);
    expect(names.has('Tyria')).toBe(true);
    expect(names.has('Carnelia')).toBe(true);
    expect(names.has('Witch of Favoritism')).toBe(true);
    expect(names.has('Guile')).toBe(true);

    const arcNames = new Set(STAR_SAVIOR_ARCANA_SEED.map((a) => a.name));
    expect(arcNames.has('Customized Training to Cover Weaknesses')).toBe(true);
    expect(arcNames.has('The Indomitable Masterpiece')).toBe(true);
    expect(arcNames.has('Death for the Flowers')).toBe(true);
    expect(arcNames.has('Grueling Ordeal')).toBe(true);
    expect(arcNames.has('Young Lady of Stranis')).toBe(true);
    expect(arcNames.has('Endless Dance')).toBe(true);
    expect(arcNames.has('Faded Dream')).toBe(true);

    expect(STAR_SAVIOR_GUIDES.length).toBeGreaterThanOrEqual(80);
    expect(getStarSaviorGuideBySlug('pvp-tier-list')?.specialKind).toBe('pvp-ranking');
    expect(getStarSaviorGuideBySlug('sr-characters')?.specialKind).toBe('sr-char-ranking');
    expect(getStarSaviorGuideBySlug('sr-arcana')?.specialKind).toBe('sr-arcana-ranking');
    expect(getStarSaviorGuideBySlug('event-choice-checker')?.specialKind).toBe('event-checker');

    const charSlugs = new Set(STAR_SAVIOR_CHARACTERS_SEED.map((c) => c.slug));
    const arcSlugs = new Set(STAR_SAVIOR_ARCANA_SEED.map((a) => a.slug));
    for (const grp of [...APPMEDIA_PVP_TIER_GROUPS, ...APPMEDIA_SR_CHAR_GROUPS]) {
      for (const s of grp.slugs) expect(charSlugs.has(s)).toBe(true);
    }
    for (const grp of APPMEDIA_SR_ARCANA_GROUPS) {
      for (const s of grp.slugs) expect(arcSlugs.has(s)).toBe(true);
    }
  });

  it('enforces 100% AppMedia ground-truth accuracy, valid entity slugs, existing banner assets, and 0 CJK across all guides', () => {
    const charSlugs = new Set(STAR_SAVIOR_CHARACTERS_SEED.map((c) => c.slug));
    const arcSlugs = new Set(STAR_SAVIOR_ARCANA_SEED.map((a) => a.slug));
    const publicDir = path.resolve(__dirname, '../../../public');

    for (const guide of STAR_SAVIOR_GUIDES) {
      expect(CJK_REGEX.test(guide.title)).toBe(false);
      expect(CJK_REGEX.test(guide.lead)).toBe(false);

      if (guide.eyecatchSrc) {
        expect(fs.existsSync(path.join(publicDir, guide.eyecatchSrc))).toBe(true);
      }
      if (guide.buttonBannerSrc) {
        expect(fs.existsSync(path.join(publicDir, guide.buttonBannerSrc))).toBe(true);
      }

      for (const post of guide.boardSeedPosts ?? []) {
        expect(CJK_REGEX.test(post.body)).toBe(false);
      }

      for (const sec of guide.sections) {
        expect(CJK_REGEX.test(sec.heading)).toBe(false);
        for (const p of sec.paragraphs) expect(CJK_REGEX.test(p)).toBe(false);
        for (const b of sec.bullets ?? []) expect(CJK_REGEX.test(b)).toBe(false);
        if (sec.table) {
          for (const h of sec.table.headers) expect(CJK_REGEX.test(h)).toBe(false);
          for (const r of sec.table.rows) {
            for (const cell of r) expect(CJK_REGEX.test(cell)).toBe(false);
          }
        }
        for (const cs of sec.featuredCharSlugs ?? []) expect(charSlugs.has(cs)).toBe(true);
        for (const as of sec.featuredArcanaSlugs ?? []) expect(arcSlugs.has(as)).toBe(true);
      }
    }

    // Specific AppMedia Ground-Truth Invariants
    const promo = JSON.stringify(getStarSaviorGuideBySlug('promo-codes'));
    expect(promo).toContain('26THXCAPTAIN1ST');
    expect(promo).toContain('GIFTREADYANNIV1ST');
    expect(promo).toContain('ENDOFTHEJOURNEY');
    expect(promo).toContain('TOGETHER1STANNIV');
    expect(promo).not.toContain('STARSAVIORSTEAM');

    const livestream = JSON.stringify(getStarSaviorGuideBySlug('livestream-summary'));
    expect(livestream).toContain('Witch of Favoritism');
    expect(livestream).toContain('Guile');
    expect(livestream).toContain('Dress Lacy');
    expect(livestream).toContain('Dress Carnelia');

    const rates = JSON.stringify(getStarSaviorGuideBySlug('gacha-rates'));
    expect(rates).toContain('4.0%');
    expect(rates).toContain('43.0%');
    expect(rates).toContain('53.0%');
    expect(rates).toContain('200 Starlight Gems');

    const cross = getStarSaviorGuideBySlug('cross-attack');
    const crossFeatured = cross?.sections[0]?.featuredCharSlugs ?? [];
    expect(crossFeatured).toEqual(['dress-asherah', 'professor-m']);
    expect(crossFeatured).not.toContain('ede');

    const attr = JSON.stringify(getStarSaviorGuideBySlug('attribute-matchups'));
    expect(attr).toContain('Moon -> Sun -> Star -> Moon');

    const expectedCubeBosses: Array<[string, string]> = [
      ['cube-step-1', 'Carmen & Charlotte'],
      ['cube-step-2', 'Naru & Lugh'],
      ['cube-step-3', 'Marcille & Tanya'],
      ['cube-step-4', 'Lydia & Ceres'],
      ['cube-step-5', 'Asherah & Luna'],
      ['cube-extra-6', 'Bell Rhys & Emilly'],
      ['cube-extra-7', 'Clarissa & Dana'],
      ['cube-extra-8', 'Rin & Fei'],
    ];
    for (const [slug, bossPair] of expectedCubeBosses) {
      expect(getStarSaviorGuideBySlug(slug)?.title).toContain(bossPair);
    }
  });

  it('enforces 1-vote-per-IP across per-item (Upcoming Games) and single-choice (Community Poll) modes', () => {
    resetMemoryVotesForTests();

    // 1. IP normalization & HMAC hashing
    expect(normalizeIp('::1')).toBe('127.0.0.1');
    expect(normalizeIp('::ffff:203.0.113.42')).toBe('203.0.113.42');

    const headersA = new Headers({ 'x-forwarded-for': '203.0.113.42, 10.0.0.1' });
    const headersB = new Headers({ 'cf-connecting-ip': '198.51.100.77' });
    expect(extractClientIp(headersA)).toBe('203.0.113.42');
    expect(extractClientIp(headersB)).toBe('198.51.100.77');

    const ipHashA = hashClientIp('203.0.113.42');
    const ipHashAMapped = hashClientIp('::ffff:203.0.113.42');
    const ipHashB = hashClientIp('198.51.100.77');
    expect(ipHashA).toBe(ipHashAMapped);
    expect(ipHashA).not.toBe(ipHashB);

    // 2. Per-item mode (Upcoming Games Calendar): 1 vote per game per IP
    const up1 = castVoteInMemory({
      scope: 'upcoming-games',
      targetId: 'VALORANT Mobile',
      mode: 'per-item',
      ipHash: ipHashA,
    });
    expect(up1.ok).toBe(true);
    expect(up1.alreadyVoted).toBe(false);
    expect(up1.counts['VALORANT Mobile']).toBe(1);

    // Duplicate vote from same IP on same game -> rejected!
    const upDup = castVoteInMemory({
      scope: 'upcoming-games',
      targetId: 'VALORANT Mobile',
      mode: 'per-item',
      ipHash: ipHashA,
    });
    expect(upDup.ok).toBe(false);
    expect(upDup.alreadyVoted).toBe(true);
    expect(upDup.counts['VALORANT Mobile']).toBe(1);

    // Same IP voting on a DIFFERENT upcoming game -> allowed once!
    const upOtherGame = castVoteInMemory({
      scope: 'upcoming-games',
      targetId: 'azur-promilia',
      mode: 'per-item',
      ipHash: ipHashA,
    });
    expect(upOtherGame.ok).toBe(true);
    expect(upOtherGame.myVotes).toEqual(['VALORANT Mobile', 'azur-promilia']);

    // Different IP voting on VALORANT Mobile -> allowed!
    const upIpB = castVoteInMemory({
      scope: 'upcoming-games',
      targetId: 'VALORANT Mobile',
      mode: 'per-item',
      ipHash: ipHashB,
    });
    expect(upIpB.ok).toBe(true);
    expect(upIpB.counts['VALORANT Mobile']).toBe(2);

    // 3. Single-choice mode (Community Poll): 1 vote TOTAL per poll per IP
    const poll1 = castVoteInMemory({
      scope: 'poll:starsavior-strongest-char',
      targetId: 'tanya',
      mode: 'single-choice',
      ipHash: ipHashA,
    });
    expect(poll1.ok).toBe(true);
    expect(poll1.counts['tanya']).toBe(1);

    // Same IP trying to vote for ANOTHER character in the same poll -> blocked!
    const poll2 = castVoteInMemory({
      scope: 'poll:starsavior-strongest-char',
      targetId: 'amora',
      mode: 'single-choice',
      ipHash: ipHashA,
    });
    expect(poll2.ok).toBe(false);
    expect(poll2.alreadyVoted).toBe(true);
    expect(poll2.counts['tanya']).toBe(1);
    expect(poll2.counts['amora']).toBeUndefined();
    expect(poll2.myVotes).toEqual(['tanya']);

    // Different IP voting for amora -> allowed!
    const pollIpB = castVoteInMemory({
      scope: 'poll:starsavior-strongest-char',
      targetId: 'amora',
      mode: 'single-choice',
      ipHash: ipHashB,
    });
    expect(pollIpB.ok).toBe(true);
    expect(pollIpB.counts['tanya']).toBe(1);
    expect(pollIpB.counts['amora']).toBe(1);

    // 4. Sliding-window rate limit check (blocks on 21st request within 60s)
    const testLimiterHash = hashClientIp('192.0.2.99');
    for (let i = 0; i < 20; i++) {
      expect(checkVoteRateLimit(testLimiterHash, 1000 + i).allowed).toBe(true);
    }
    const blocked = checkVoteRateLimit(testLimiterHash, 2000);
    expect(blocked.allowed).toBe(false);
    expect(blocked.retryAfterSec).toBeGreaterThan(0);

    // 5. Validate EVERY real Upcoming Game ID, Poll Character Slug, and Comment ID against CastVoteBodySchema
    expect(APPMEDIA_HOME_PORTAL_DATA.upcomingGames.length).toBeGreaterThan(50);
    for (const game of APPMEDIA_HOME_PORTAL_DATA.upcomingGames) {
      const parsed = CastVoteBodySchema.safeParse({
        scope: 'upcoming-games',
        targetId: game.id,
        mode: 'per-item',
      });
      expect(parsed.success, `Upcoming game ID failed validation: ${game.id}`).toBe(true);
    }
    for (const char of STAR_SAVIOR_CHARACTERS_SEED) {
      expect(
        CastVoteBodySchema.safeParse({
          scope: 'poll:starsavior-strongest-char',
          targetId: char.slug,
          mode: 'single-choice',
        }).success
      ).toBe(true);
    }
    expect(
      CastVoteBodySchema.safeParse({
        scope: 'comment-likes',
        targetId: 'cmt-1794340000000',
        mode: 'per-item',
      }).success
    ).toBe(true);
  });

  it('validates SEO & GEO compliance: unique canonical metadata, Schema.org JSON-LD graphs, XSS escaping, and llms.txt', () => {
    expect(SITE_URL).toMatch(/^https?:\/\//);

    // 1. Home JSON-LD graph
    const homeLd = buildHomePortalJsonLd();
    const homeGraph = homeLd['@graph'] as Array<Record<string, unknown>>;
    expect(homeGraph.some((n) => n['@type'] === 'Organization')).toBe(true);
    expect(homeGraph.some((n) => n['@type'] === 'WebSite')).toBe(true);
    expect(homeGraph.some((n) => n['@type'] === 'CollectionPage')).toBe(true);
    expect(homeGraph.some((n) => n['@type'] === 'ItemList')).toBe(true);

    // 2. Star Savior Portal JSON-LD (VideoGame + BreadcrumbList + FAQPage)
    const portalLd = buildStarSaviorPortalJsonLd('v2.4');
    const portalGraph = portalLd['@graph'] as Array<Record<string, unknown>>;
    expect(portalGraph.some((n) => n['@type'] === 'VideoGame')).toBe(true);
    expect(portalGraph.some((n) => n['@type'] === 'BreadcrumbList')).toBe(true);
    const faqNode = portalGraph.find((n) => n['@type'] === 'FAQPage');
    expect(faqNode).toBeDefined();
    expect((faqNode?.mainEntity as unknown[]).length).toBe(5);

    // 3. Character Metadata & JSON-LD
    const sampleChar = CharacterEntitySchema.parse({
      id: 1,
      ...STAR_SAVIOR_CHARACTERS_SEED[0],
      score: Number(STAR_SAVIOR_CHARACTERS_SEED[0].score),
    });
    const charMeta = buildCharacterMetadata(sampleChar);
    expect(String(charMeta.description).length).toBeLessThanOrEqual(160);
    expect(charMeta.alternates?.canonical).toContain(`/starsavior/characters/${sampleChar.slug}`);
    expect(charMeta.openGraph?.images).toBeDefined();

    const charLd = buildCharacterJsonLd(sampleChar);
    const charSerialized = serializeJsonLd(charLd);
    expect(charSerialized).toContain('"@type":"BreadcrumbList"');
    expect(charSerialized).toContain('"@type":"PropertyValue"');
    expect(charSerialized).not.toContain('</script>');

    // 4. XSS-safe JSON-LD serialization
    const unsafe = serializeJsonLd({ test: '</script><script>alert(1)</script>' });
    expect(unsafe).not.toContain('</script>');
    expect(unsafe).toContain('\\u003c/script>');

    // 5. Hub & Guide Metadata + JSON-LD
    const hubLd = buildStarSaviorHubJsonLd({
      title: 'Star Savior Tier List',
      description: 'Tier ranking of all 57 Saviors.',
      path: '/starsavior/tier-list',
      breadcrumbLabel: 'Tier List',
      image: '/banners/starsavior/eyecatch/rank_chars.webp',
      topCharacters: [sampleChar],
    });
    expect(serializeJsonLd(hubLd)).toContain('"@type":"ItemList"');

    const guide = STAR_SAVIOR_GUIDES[0];
    const guideMeta = buildGuideMetadata(guide);
    expect(String(guideMeta.description).length).toBeLessThanOrEqual(160);
    expect(guideMeta.alternates?.canonical).toContain(`/starsavior/guides/${guide.slug}`);
    expect(serializeJsonLd(buildGuideJsonLd(guide))).toContain('"@type":"Article"');

    // 6. Verify public/llms.txt exists and links core hubs
    const llmsPath = path.resolve(__dirname, '../../../public/llms.txt');
    expect(fs.existsSync(llmsPath)).toBe(true);
    const llmsContent = fs.readFileSync(llmsPath, 'utf8');
    expect(llmsContent).toContain('https://ascalon.fun/starsavior/tier-list');
    expect(llmsContent).toContain('https://ascalon.fun/starsavior/reroll');
    expect(llmsContent).toContain('https://ascalon.fun/starsavior/characters');
    expect(llmsContent).toContain('https://ascalon.fun/starsavior/arcana');
    expect(llmsContent).toContain('https://ascalon.fun/sitemap.xml');

    // 7. Verify JST real-time countdown & upcoming release parser
    const targetMs = Date.parse('2026-11-13T03:59:59+09:00');
    const nowMs = Date.parse('2026-11-11T09:00:00+09:00');
    const cd = computeCountdownParts(targetMs, nowMs);
    expect(cd.expired).toBe(false);
    expect(cd.days).toBe(1);
    expect(cd.hours).toBe(18);
    expect(cd.minutes).toBe(59);
    expect(cd.seconds).toBe(59);
    expect(computeCountdownParts(targetMs, targetMs + 1000).expired).toBe(true);

    const el = computeElapsedParts(Date.parse('2026-11-05T12:00:00+09:00'), nowMs);
    expect(el.days).toBe(5);
    expect(el.hours).toBe(21);

    expect(parseUpcomingReleaseIso('Nov 24, 2026', 'Upcoming')).toBe('2026-11-24T00:00:00+09:00');
    expect(parseUpcomingReleaseIso('Jan 15, 2027', 'Upcoming')).toBe('2027-01-15T00:00:00+09:00');
    expect(parseUpcomingReleaseIso('Released Nov 6, 2026', 'Released')).toBeNull();
    expect(parseUpcomingReleaseIso('Spring 2027', 'Upcoming')).toBeNull();

    // 8. Verify Released elapsed parser, JST wall clock, and 100% real Upcoming Calendar chronos
    expect(parseReleasedLaunchIso('Released Nov 6, 2026', 'Released')).toBe(
      '2026-11-06T00:00:00+09:00'
    );
    expect(parseReleasedLaunchIso('Nov 26, 2026', 'Upcoming')).toBeNull();
    expect(formatJstWallClock(Date.parse('2026-11-11T02:05:09Z'))).toBe(
      '2026/11/11 11:05:09 JST'
    );

    const publicDir = path.resolve(__dirname, '../../../public');
    let exactUpcomingChronos = 0;
    let exactReleasedChronos = 0;
    for (const g of APPMEDIA_HOME_PORTAL_DATA.upcomingGames) {
      expect(
        /^(Spring|Summer|Fall|H1)\s+2026$/i.test(g.releaseDate),
        `Stale past-season 2026 label on ${g.title}: ${g.releaseDate}`
      ).toBe(false);
      if (g.iconUrl.startsWith('/')) {
        expect(
          fs.existsSync(path.join(publicDir, g.iconUrl)),
          `Missing upcoming game icon asset: ${g.iconUrl}`
        ).toBe(true);
      }
      if (parseUpcomingReleaseIso(g.releaseDate, g.status)) exactUpcomingChronos++;
      if (parseReleasedLaunchIso(g.releaseDate, g.status)) exactReleasedChronos++;
    }
    expect(exactUpcomingChronos).toBeGreaterThanOrEqual(7);
    expect(exactReleasedChronos).toBeGreaterThanOrEqual(4);
  });

  it('enforces 100% strict Clean Architecture inward dependency rules and zero `any` across src/', () => {
    const srcRoot = path.resolve(__dirname, '../..');

    function collectSourceFiles(dir: string): string[] {
      const results: string[] = [];
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) {
          results.push(...collectSourceFiles(full));
        } else if (/\.(ts|tsx)$/.test(entry.name)) {
          results.push(full);
        }
      }
      return results;
    }

    function resolveTargetLayer(fromFileRel: string, specifier: string): string | null {
      if (specifier.startsWith('@/')) {
        const rest = specifier.slice(2);
        return rest.split('/')[0] ?? null;
      }
      if (specifier.startsWith('.')) {
        const resolved = path.posix.normalize(
          path.posix.join(path.posix.dirname(fromFileRel), specifier)
        );
        return resolved.split('/')[0] ?? null;
      }
      return null;
    }

    const allFiles = collectSourceFiles(srcRoot);
    expect(allFiles.length).toBeGreaterThanOrEqual(40);

    const anyViolations: string[] = [];
    const layerViolations: string[] = [];
    const unsafeBlankAnchors: string[] = [];

    const allowedInternalLayers: Record<string, ReadonlySet<string>> = {
      domain: new Set(['domain']),
      application: new Set(['domain', 'application']),
      infrastructure: new Set(['domain', 'infrastructure']),
      di: new Set(['domain', 'application', 'infrastructure', 'di']),
      components: new Set(['domain', 'application', 'components']),
      app: new Set(['domain', 'application', 'di', 'components', 'app']),
    };

    const forbiddenExternalPackages: Record<string, ReadonlyArray<string>> = {
      domain: ['next', 'react', 'drizzle-orm', '@neondatabase/serverless'],
      application: ['drizzle-orm', '@neondatabase/serverless'],
      infrastructure: ['next', 'react'],
      components: ['drizzle-orm', '@neondatabase/serverless'],
      app: ['drizzle-orm', '@neondatabase/serverless'],
    };

    for (const filePath of allFiles) {
      const rel = path.relative(srcRoot, filePath).replace(/\\/g, '/');
      const raw = fs.readFileSync(filePath, 'utf8');

      // Strip single-line and block comments before checking for TypeScript `any`
      const codeWithoutComments = raw
        .replace(/\/\*[\s\S]*?\*\//g, '')
        .replace(/^\s*\/\/.*$/gm, '');

      const anyPattern = /(?::\s*any\b|\bas\s+any\b|<\s*any\s*>|\bany\s*\[\])/g;
      if (!rel.includes('__tests__/') && anyPattern.test(codeWithoutComments)) {
        anyViolations.push(rel);
      }

      // Check target="_blank" rel="noopener" safety
      const anchorRe = /<a\b[^>]*target=["']_blank["'][^>]*>/g;
      let anchorMatch: RegExpExecArray | null;
      while ((anchorMatch = anchorRe.exec(raw)) !== null) {
        if (!/rel=["'][^"']*noopener/i.test(anchorMatch[0])) {
          unsafeBlankAnchors.push(`${rel}: ${anchorMatch[0]}`);
        }
      }

      if (rel.includes('__tests__/')) continue;

      const sourceLayer = rel.split('/')[0] ?? '';
      const allowedSet = allowedInternalLayers[sourceLayer];
      expect(allowedSet, `Unknown top-level layer folder in src/: ${sourceLayer}`).toBeDefined();

      const importRe = /(?:import|export)\s+(?:type\s+)?(?:[\s\S]*?\s+from\s+)?['"]([^'"]+)['"]/g;
      let impMatch: RegExpExecArray | null;
      while ((impMatch = importRe.exec(codeWithoutComments)) !== null) {
        const spec = impMatch[1] ?? '';
        const targetLayer = resolveTargetLayer(rel, spec);

        if (targetLayer) {
          if (!allowedSet?.has(targetLayer)) {
            layerViolations.push(`${rel} (${sourceLayer}) -> forbidden import '${spec}' (${targetLayer})`);
          }
        } else {
          const bannedPkgs = forbiddenExternalPackages[sourceLayer] ?? [];
          for (const pkg of bannedPkgs) {
            if (spec === pkg || spec.startsWith(`${pkg}/`)) {
              layerViolations.push(`${rel} (${sourceLayer}) -> forbidden framework/driver '${spec}'`);
            }
          }
        }
      }
    }

    expect(anyViolations).toEqual([]);
    expect(layerViolations).toEqual([]);
    expect(unsafeBlankAnchors).toEqual([]);
  });

  it('enforces security hardening: fail-closed timing-safe secrets, bounded rate limiters, stream size caps, and prototype-pollution sanitization', async () => {
    // 1. Fail-closed when REVALIDATE_SECRET is missing or shorter than 16 chars
    expect(timingSafeVerifyBearerSecret('Bearer some-token-1234567890', undefined)).toEqual({
      ok: false,
      status: 503,
      code: 'REVALIDATE_NOT_CONFIGURED',
      message: expect.any(String),
    });
    expect(timingSafeVerifyBearerSecret('Bearer short', 'too-short')).toMatchObject({
      ok: false,
      status: 503,
      code: 'REVALIDATE_NOT_CONFIGURED',
    });
    expect(
      timingSafeVerifyBearerSecret(
        'Bearer starsavior-revalidate-secret-2026',
        'starsavior-revalidate-secret-2026'
      )
    ).toMatchObject({
      ok: false,
      status: 503,
      code: 'REVALIDATE_NOT_CONFIGURED',
    });

    // 2. Rejects missing, malformed, or wrong Bearer tokens; accepts exact constant-time match
    const strongSecret = 'prod-revalidate-secret-9f8e7d6c5b4a3210';
    expect(timingSafeVerifyBearerSecret(null, strongSecret)).toMatchObject({
      ok: false,
      status: 401,
      code: 'UNAUTHORIZED',
    });
    expect(timingSafeVerifyBearerSecret('Basic abcdef', strongSecret)).toMatchObject({
      ok: false,
      status: 401,
      code: 'UNAUTHORIZED',
    });
    expect(timingSafeVerifyBearerSecret('Bearer wrong-secret', strongSecret)).toMatchObject({
      ok: false,
      status: 401,
      code: 'UNAUTHORIZED',
    });
    expect(timingSafeVerifyBearerSecret(`Bearer ${strongSecret}`, strongSecret)).toEqual({
      ok: true,
    });

    // 3. BoundedSlidingWindowLimiter resists high-cardinality IP flood without OOM
    const boundedLimiter = new BoundedSlidingWindowLimiter(3, 60_000, 25);
    for (let i = 0; i < 250; i++) {
      expect(boundedLimiter.check(`botnet-ip-${i}`, 10_000 + i).allowed).toBe(true);
      expect(boundedLimiter.size).toBeLessThanOrEqual(25);
    }

    // 4. Prototype-pollution key stripping
    const maliciousRaw = JSON.parse(
      '{"scope":"upcoming-games","targetId":"azur-promilia","__proto__":{"polluted":true},"constructor":{"prototype":{"pwned":true}}}'
    ) as unknown;
    const sanitized = sanitizeJsonPayload(maliciousRaw) as Record<string, unknown>;
    expect(Object.prototype.hasOwnProperty.call(sanitized, '__proto__')).toBe(false);
    expect(Object.prototype.hasOwnProperty.call(sanitized, 'constructor')).toBe(false);
    expect(({} as Record<string, unknown>)['polluted']).toBeUndefined();

    // 5. Bounded JSON stream reader rejects oversized chunked payloads (413) & non-JSON media types (415)
    const oversizedReq = new Request('https://ascalon.fun/api/votes', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ scope: 'upcoming-games', targetId: 'x'.repeat(5000) }),
    });
    const oversizedRes = await readBoundedJsonBody(oversizedReq, { maxBytes: 2048 });
    expect(oversizedRes).toMatchObject({
      ok: false,
      status: 413,
      code: 'PAYLOAD_TOO_LARGE',
    });

    const wrongTypeReq = new Request('https://ascalon.fun/api/votes', {
      method: 'POST',
      headers: { 'content-type': 'text/plain' },
      body: '{"scope":"upcoming-games","targetId":"azur-promilia"}',
    });
    const wrongTypeRes = await readBoundedJsonBody(wrongTypeReq, { maxBytes: 2048 });
    expect(wrongTypeRes).toMatchObject({
      ok: false,
      status: 415,
      code: 'UNSUPPORTED_MEDIA_TYPE',
    });

    // 6. Strict DTO schemas reject unknown extra properties
    expect(
      CastVoteBodySchema.safeParse({
        scope: 'upcoming-games',
        targetId: 'azur-promilia',
        extraInjectedField: 'nope',
      }).success
    ).toBe(false);
    expect(
      RevalidateBodySchema.safeParse({
        tag: 'starsavior-wiki',
        path: '/starsavior',
      }).success
    ).toBe(true);
    expect(
      RevalidateBodySchema.safeParse({
        path: 'javascript:alert(1)',
      }).success
    ).toBe(false);
  });

  it('validates Global Omni-Search index (280+ entries), Google/IndexNow verification assets, and First-Party Analytics service', async () => {
    // 1. Global Search Index across Hubs + 59 Saviors + 85 Arcana + Guides + Upcoming Games
    const dataset = {
      game: GameConfigEntitySchema.parse(STAR_SAVIOR_GAME_SEED),
      characters: STAR_SAVIOR_CHARACTERS_SEED.map((c, idx) =>
        CharacterEntitySchema.parse({ id: idx + 1, ...c, score: Number(c.score) })
      ),
      arcana: STAR_SAVIOR_ARCANA_SEED.map((a, idx) =>
        ArcanaEntitySchema.parse({ id: idx + 1, ...a, score: Number(a.score) })
      ),
      banners: [],
    };
    const searchItems = buildGlobalSearchIndex(
      dataset,
      STAR_SAVIOR_GUIDES,
      APPMEDIA_HOME_PORTAL_DATA,
      {
        iconUrl: '/banners/home/icons/portal_icon_087.webp',
        characters: SILVER_PALACE_CHARACTERS,
      },
      {
        iconUrl: '/banners/home/icons/portal_icon_116.webp',
        characters: ANANTA_CHARACTERS,
      },
      {
        iconUrl: '/banners/home/icons/portal_icon_080.webp',
        characters: AZUR_PROMILIA_CHARACTERS,
      },
      {
        iconUrl: '/banners/home/icons/portal_icon_012.jpeg',
        operators: ENDFIELD_OPERATORS,
      },
      {
        iconUrl: '/banners/home/icons/portal_icon_037.webp',
        characters: NTE_CHARACTERS,
      },
      {
        iconUrl: '/banners/home/icons/portal_icon_041.webp',
        characters: STELLA_SORA_CHARACTERS,
      }
    );
    expect(searchItems.length).toBeGreaterThanOrEqual(339);
    expect(searchItems.some((item) => item.href === '/silver-palace')).toBe(true);
    expect(searchItems.some((item) => item.href === '/ananta')).toBe(true);
    expect(searchItems.some((item) => item.href === '/azur-promilia')).toBe(true);
    expect(searchItems.some((item) => item.href === '/arknights-endfield')).toBe(true);
    expect(searchItems.some((item) => item.href === '/nte')).toBe(true);
    expect(searchItems.some((item) => item.href === '/stella-sora')).toBe(true);
    expect(searchItems.some((item) => item.href === '/starsavior/guides')).toBe(true);
    expect(queryGlobalSearchIndex(searchItems, 'Cinderella', 5)[0]?.href).toContain('/silver-palace/characters');
    expect(queryGlobalSearchIndex(searchItems, 'Taffy', 5)[0]?.href).toContain('/ananta/characters');
    expect(queryGlobalSearchIndex(searchItems, 'Tushan Xiaoyu', 5)[0]?.href).toContain('/azur-promilia/characters/');
    expect(queryGlobalSearchIndex(searchItems, 'Laevatain', 5)[0]?.href).toContain('/arknights-endfield/operators/');
    expect(queryGlobalSearchIndex(searchItems, 'Akane Rin', 5)[0]?.href).toContain('/nte/characters/');
    expect(queryGlobalSearchIndex(searchItems, 'Fuyuka', 5)[0]?.href).toContain('/stella-sora/characters/');
    expect(searchItems.some((item) => item.href === '/nte/weapons-gear')).toBe(true);
    expect(searchItems.some((item) => item.href === '/stella-sora/discs')).toBe(true);
    expect(searchItems.some((item) => item.href === '/arknights-endfield/weapons-gear')).toBe(true);
    expect(searchItems.some((item) => item.href === '/azur-promilia/anima-kibo')).toBe(true);
    const hubItems = queryGlobalSearchIndex(searchItems.filter((i) => i.category === 'Hub'), '', 16);
    expect(hubItems.some((i) => i.href === '/arknights-endfield')).toBe(true);
    expect(hubItems.some((i) => i.href === '/nte')).toBe(true);
    expect(hubItems.some((i) => i.href === '/stella-sora')).toBe(true);
    expect(hubItems.some((i) => i.href === '/azur-promilia')).toBe(true);
    expect(hubItems.some((i) => i.href === '/ananta')).toBe(true);

    expect(computeCountdownParts(Number.NaN, Date.now()).expired).toBe(true);
    expect(computeElapsedParts(Number.NaN, Date.now()).days).toBe(0);

    const guileHits = queryGlobalSearchIndex(searchItems, 'Guile', 5);
    expect(guileHits.length).toBeGreaterThanOrEqual(1);
    expect(guileHits[0]?.title).toContain('Guile');
    expect(guileHits[0]?.category).toBe('Savior');

    const gilleHits = queryGlobalSearchIndex(searchItems, 'Gille', 5);
    expect(gilleHits.length).toBeGreaterThanOrEqual(1);
    expect(gilleHits[0]?.href).toBe('/starsavior/characters/guile');

    const codeHits = queryGlobalSearchIndex(searchItems, 'coupon codes', 5);
    expect(codeHits.some((item) => item.href === '/starsavior/guides/promo-codes')).toBe(true);

    // 2. Search Engine Verification Assets (Google Search Console + IndexNow)
    const publicDir = path.resolve(__dirname, '../../../public');
    const gscFile = path.join(publicDir, 'google47558ceaecd0fcbe.html');
    const indexNowFile = path.join(publicDir, 'a5ca10n7f9e2b4d8c1a3e5f7092468ab.txt');
    expect(fs.existsSync(gscFile)).toBe(true);
    expect(fs.readFileSync(gscFile, 'utf8').trim()).toBe(
      'google-site-verification: google47558ceaecd0fcbe.html'
    );
    expect(fs.existsSync(indexNowFile)).toBe(true);
    expect(fs.readFileSync(indexNowFile, 'utf8').trim()).toBe(
      'a5ca10n7f9e2b4d8c1a3e5f7092468ab'
    );

    // 3. First-Party Analytics Service (unique visitor dedup, pageviews/visitor, bot filter)
    expect(isAutomatedCrawler('Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)')).toBe(true);
    expect(isAutomatedCrawler('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0')).toBe(false);
    expect(sanitizeAnalyticsPath('/starsavior/tier-list/?adpreview=1#top')).toBe('/starsavior/tier-list');
    expect(sanitizeReferrerHost('https://www.google.com')).toBe('direct');
    expect(sanitizeReferrerHost('www.google.com')).toBe('google.com');
    expect(sanitizeReferrerHost('www.ascalon.fun')).toBe('direct');

    const repo = new InMemoryAnalyticsRepository();
    const service = createAnalyticsService(repo);
    const now = new Date();

    const firstVisit = await service.trackPageview({
      path: '/starsavior/tier-list?utm=reddit',
      referrerHost: 'www.reddit.com',
      visitorHash: 'visitor-alpha-hash',
      now,
    });
    expect(firstVisit.countedUnique).toBe(true);

    const secondPageSameVisitor = await service.trackPageview({
      path: '/starsavior/characters/guile',
      referrerHost: 'ascalon.fun',
      visitorHash: 'visitor-alpha-hash',
      now,
    });
    expect(secondPageSameVisitor.countedUnique).toBe(false);

    const secondVisitor = await service.trackPageview({
      path: '/starsavior/tier-list',
      referrerHost: 'google.com',
      visitorHash: 'visitor-beta-hash',
      now,
    });
    expect(secondVisitor.countedUnique).toBe(true);

    const summary = await service.getDashboardSummary(14);
    expect(summary.storageMode).toBe('memory');
    expect(summary.todayVisitors).toBe(2);
    expect(summary.todayPageviews).toBe(3);
    expect(summary.pagesPerVisitorToday).toBe(1.5);
    expect(summary.topRoutes[0]?.path).toBe('/starsavior/tier-list');
    expect(summary.topRoutes[0]?.pageviews).toBe(2);
    expect(summary.topReferrers.some((r) => r.referrerHost === 'reddit.com')).toBe(true);
    expect(summary.topReferrers.some((r) => r.referrerHost === 'google.com')).toBe(true);
  });

  it('verifies Strategy Wiki Expansion Roadmap (5 Live: Star Savior, Endfield, Azur Promilia, Silver Palace & ANANTA, 1 Next: Honkai: Nexus Anima, zero CJK & valid icons) and home accuracy', () => {
    const portalRepo = new StaticPortalRepository();
    const portal = portalRepo.getHomePortalData();
    const roadmap = portal.strategyWikis;
    const directRoadmap = buildCuratedStrategyWikiRoadmap(
      APPMEDIA_HOME_PORTAL_DATA.strategyWikis,
      APPMEDIA_HOME_PORTAL_DATA.upcomingGames
    );
    expect(roadmap.length).toBeGreaterThanOrEqual(directRoadmap.length);

    const liveItems = roadmap.filter((w) => w.wikiStatus === 'live');
    const nextItems = roadmap.filter((w) => w.wikiStatus === 'next');
    const plannedItems = roadmap.filter((w) => w.wikiStatus === 'planned');

    expect(liveItems).toHaveLength(7);
    expect(liveItems[0]?.title).toBe('Star Savior');
    expect(liveItems[0]?.isInternal).toBe(true);
    expect(liveItems[0]?.href).toBe('/starsavior');
    expect(liveItems[1]?.title).toBe('Arknights: Endfield');
    expect(liveItems[1]?.isInternal).toBe(true);
    expect(liveItems[1]?.href).toBe('/arknights-endfield');
    expect(liveItems[2]?.title).toBe('Azur Promilia');
    expect(liveItems[2]?.isInternal).toBe(true);
    expect(liveItems[2]?.href).toBe('/azur-promilia');
    expect(liveItems[3]?.title).toBe('NTE');
    expect(liveItems[3]?.isInternal).toBe(true);
    expect(liveItems[3]?.href).toBe('/nte');
    expect(liveItems[4]?.title).toBe('Stella Sora');
    expect(liveItems[4]?.isInternal).toBe(true);
    expect(liveItems[4]?.href).toBe('/stella-sora');
    expect(liveItems[5]?.title).toBe('Silver Palace');
    expect(liveItems[5]?.isInternal).toBe(true);
    expect(liveItems[5]?.href).toBe('/silver-palace');
    expect(liveItems[6]?.title).toBe('ANANTA (Project Mugen)');
    expect(liveItems[6]?.isInternal).toBe(true);
    expect(liveItems[6]?.href).toBe('/ananta');
    expect(SILVER_PALACE_CHARACTERS).toHaveLength(14);
    expect(ANANTA_CHARACTERS).toHaveLength(11);
    expect(AZUR_PROMILIA_CHARACTERS).toHaveLength(22);
    expect(ENDFIELD_OPERATORS).toHaveLength(35);
    expect(NTE_CHARACTERS).toHaveLength(24);
    expect(STELLA_SORA_CHARACTERS).toHaveLength(20);

    for (const ch of NTE_CHARACTERS) {
      expect(ch.portraitUrl.endsWith('.webp')).toBe(true);
      const pPath = path.join(process.cwd(), 'public', ch.portraitUrl.replace(/^\//, ''));
      expect(fs.existsSync(pPath)).toBe(true);
      expect(fs.statSync(pPath).size).toBeGreaterThan(20000);
      if (ch.fullArtUrl) {
        const fullPath = path.join(process.cwd(), 'public', ch.fullArtUrl.replace(/^\//, ''));
        expect(fs.existsSync(fullPath)).toBe(true);
        expect(fs.statSync(fullPath).size).toBeGreaterThan(20000);
      }
    }
    for (const ch of STELLA_SORA_CHARACTERS) {
      expect(ch.portraitUrl.endsWith('.webp')).toBe(true);
      const pPath = path.join(process.cwd(), 'public', ch.portraitUrl.replace(/^\//, ''));
      expect(fs.existsSync(pPath)).toBe(true);
      expect(fs.statSync(pPath).size).toBeGreaterThan(20000);
    }

    for (const op of ENDFIELD_OPERATORS) {
      expect(op.portraitUrl.endsWith('.webp')).toBe(true);
      const opAssetPath = path.join(process.cwd(), 'public', op.portraitUrl.replace(/^\//, ''));
      expect(fs.existsSync(opAssetPath)).toBe(true);
      expect(fs.statSync(opAssetPath).size).toBeGreaterThan(15000);
    }
    for (const ch of AZUR_PROMILIA_CHARACTERS) {
      expect(ch.portraitUrl.endsWith('.webp')).toBe(true);
      expect(
        fs.existsSync(path.join(process.cwd(), 'public', ch.portraitUrl.replace(/^\//, '')))
      ).toBe(true);
    }
    for (const sp of SILVER_PALACE_CHARACTERS) {
      expect(sp.portraitUrl?.endsWith('.webp')).toBe(true);
      expect(
        fs.existsSync(
          path.join(process.cwd(), 'public', (sp.portraitUrl ?? '').replace(/^\//, ''))
        )
      ).toBe(true);
      expect(sp.fullArtUrl?.endsWith('.webp')).toBe(true);
      expect(
        fs.existsSync(
          path.join(process.cwd(), 'public', (sp.fullArtUrl ?? '').replace(/^\//, ''))
        )
      ).toBe(true);
    }
    for (const ch of ANANTA_CHARACTERS) {
      expect(ch.portraitUrl?.endsWith('.webp')).toBe(true);
      expect(
        fs.existsSync(
          path.join(process.cwd(), 'public', (ch.portraitUrl ?? '').replace(/^\//, ''))
        )
      ).toBe(true);
      const anFullPath = path.join(
        process.cwd(),
        'public',
        (ch.fullArtUrl ?? '').replace(/^\//, '')
      );
      expect(fs.existsSync(anFullPath)).toBe(true);
      expect(fs.statSync(anFullPath).size).toBeGreaterThan(20000);
    }

    for (const heroRel of [
      'banners/games/endfield-hero.webp',
      'banners/games/azur-promilia-hero.webp',
      'banners/games/nte-hero.webp',
      'banners/games/nte-official-en.webp',
      'banners/games/stella-sora-hero.webp',
      'banners/games/stella-sora-official-en.webp',
      'banners/games/silver-palace-hero-detective.jpg',
      'banners/games/ananta-hero.webp',
      'banners/games/ananta-official-en.webp',
      'banners/games/silver-palace-2.webp',
      'banners/games/silver-palace-3.webp',
      'banners/games/silver-palace-4.webp',
    ]) {
      const heroPath = path.join(process.cwd(), 'public', heroRel);
      expect(fs.existsSync(heroPath)).toBe(true);
      expect(fs.statSync(heroPath).size).toBeGreaterThan(50000);
    }

    const cjkRe = /[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff]/;
    const endfieldSlugs = new Set(ENDFIELD_OPERATORS.map((op) => op.slug));
    for (const reroll of ENDFIELD_REROLL_ENTRIES) {
      expect(endfieldSlugs.has(reroll.slug)).toBe(true);
      expect(cjkRe.test(reroll.note)).toBe(false);
    }
    for (const team of ENDFIELD_TEAMS) {
      expect(team.memberSlugs.length).toBeGreaterThanOrEqual(4);
      for (const slug of team.memberSlugs) {
        expect(endfieldSlugs.has(slug)).toBe(true);
      }
      if (team.substituteSlug) {
        expect(endfieldSlugs.has(team.substituteSlug)).toBe(true);
      }
      expect(cjkRe.test(`${team.name} ${team.rotationSummary} ${team.substituteNote ?? ''}`)).toBe(false);
    }
    for (const banner of ENDFIELD_BANNERS) {
      if (banner.featuredSlug) {
        expect(endfieldSlugs.has(banner.featuredSlug)).toBe(true);
      }
      expect(cjkRe.test(`${banner.title} ${banner.featuredLabel} ${banner.note}`)).toBe(false);
    }
    for (const codeEntry of ENDFIELD_CODES) {
      expect(cjkRe.test(`${codeEntry.code} ${codeEntry.rewards} ${codeEntry.deadline}`)).toBe(false);
    }

    const azurSlugs = new Set(AZUR_PROMILIA_CHARACTERS.map((ch) => ch.slug));
    for (const reroll of AZUR_PROMILIA_REROLL_ENTRIES) {
      expect(azurSlugs.has(reroll.slug)).toBe(true);
      expect(cjkRe.test(reroll.note)).toBe(false);
    }
    for (const team of AZUR_PROMILIA_TEAMS) {
      expect(azurSlugs.has(team.mainSlug)).toBe(true);
      expect(azurSlugs.has(team.subSlug)).toBe(true);
      expect(azurSlugs.has(team.supportSlug)).toBe(true);
      if (team.substituteSlug) {
        expect(azurSlugs.has(team.substituteSlug)).toBe(true);
      }
      expect(cjkRe.test(`${team.name} ${team.kiboNote} ${team.summary}`)).toBe(false);
    }
    for (const sel of AZUR_PROMILIA_SELECTORS) {
      expect(azurSlugs.has(sel.slug)).toBe(true);
      for (const partner of sel.partnerSlugs) {
        expect(azurSlugs.has(partner)).toBe(true);
      }
      expect(cjkRe.test(`${sel.animaName} ${sel.note}`)).toBe(false);
    }

    const nteSlugs = new Set(NTE_CHARACTERS.map((ch) => ch.slug));
    for (const reroll of NTE_REROLL_ENTRIES) {
      expect(nteSlugs.has(reroll.slug)).toBe(true);
      expect(cjkRe.test(reroll.note)).toBe(false);
    }
    for (const team of NTE_TEAMS) {
      expect(team.memberSlugs.length).toBeGreaterThanOrEqual(4);
      for (const slug of team.memberSlugs) {
        expect(nteSlugs.has(slug)).toBe(true);
      }
      if (team.substituteSlug) {
        expect(nteSlugs.has(team.substituteSlug)).toBe(true);
      }
      expect(cjkRe.test(`${team.name} ${team.reactionFocus} ${team.rotationSummary} ${team.substituteNote ?? ''}`)).toBe(false);
    }
    for (const codeEntry of NTE_CODES) {
      expect(cjkRe.test(`${codeEntry.code} ${codeEntry.rewards} ${codeEntry.deadline}`)).toBe(false);
    }

    const stellaSlugs = new Set(STELLA_SORA_CHARACTERS.map((ch) => ch.slug));
    for (const reroll of STELLA_SORA_REROLL_ENTRIES) {
      expect(stellaSlugs.has(reroll.slug)).toBe(true);
      expect(cjkRe.test(reroll.note)).toBe(false);
    }
    for (const team of STELLA_SORA_TEAMS) {
      expect(stellaSlugs.has(team.mainSlug)).toBe(true);
      expect(team.supportSlugs.length).toBe(2);
      for (const sSlug of team.supportSlugs) {
        expect(stellaSlugs.has(sSlug)).toBe(true);
      }
      if (team.substituteSlug) {
        expect(stellaSlugs.has(team.substituteSlug)).toBe(true);
      }
      expect(cjkRe.test(`${team.name} ${team.buildNotes} ${team.substituteNote ?? ''}`)).toBe(false);
    }
    for (const codeEntry of STELLA_SORA_CODES) {
      expect(cjkRe.test(`${codeEntry.code} ${codeEntry.rewards} ${codeEntry.deadline}`)).toBe(false);
    }

    // Full Build Pages, Weapons/Discs/Animas & Content Guides Coverage (101 Units)
    expect(NTE_CHARACTERS.length).toBe(24);
    for (const ch of NTE_CHARACTERS) {
      const b = getNteCharacterBuild(ch.slug);
      expect(b).toBeTruthy();
      expect(b!.bestWeapons.length).toBeGreaterThanOrEqual(1);
      expect(b!.gearSets.length).toBeGreaterThanOrEqual(1);
      expect(b!.skillPriority.length).toBeGreaterThanOrEqual(1);
      expect(cjkRe.test(`${b!.overview} ${b!.rotationSteps.join(' ')}`)).toBe(false);
    }
    for (const w of NTE_WEAPONS) expect(cjkRe.test(`${w.name} ${w.mainStats} ${w.summary}`)).toBe(false);
    for (const g of NTE_GEAR_SETS) expect(cjkRe.test(`${g.name} ${g.bonus} ${g.mainStats}`)).toBe(false);
    for (const cg of NTE_CONTENT_GUIDES) expect(cjkRe.test(`${cg.title} ${cg.summary} ${cg.bullets.join(' ')}`)).toBe(false);

    expect(STELLA_SORA_CHARACTERS.length).toBe(20);
    for (const ch of STELLA_SORA_CHARACTERS) {
      const b = getStellaSoraCharacterBuild(ch.slug);
      expect(b).toBeTruthy();
      expect(b!.bestDiscs.length).toBeGreaterThanOrEqual(1);
      expect(b!.emblemSets.length).toBeGreaterThanOrEqual(1);
      expect(cjkRe.test(`${b!.overview} ${b!.rotationSteps.join(' ')}`)).toBe(false);
    }
    for (const d of STELLA_SORA_DISCS) expect(cjkRe.test(`${d.name} ${d.mainStats} ${d.summary}`)).toBe(false);
    for (const q of STELLA_SORA_STAR_TOWER_QUIZ) expect(cjkRe.test(`${q.question} ${q.answer}`)).toBe(false);
    for (const cg of STELLA_SORA_CONTENT_GUIDES) expect(cjkRe.test(`${cg.title} ${cg.summary} ${cg.bullets.join(' ')}`)).toBe(false);

    expect(ENDFIELD_OPERATORS.length).toBe(35);
    for (const op of ENDFIELD_OPERATORS) {
      const b = getEndfieldOperatorBuild(op.slug);
      expect(b).toBeTruthy();
      expect(b!.bestWeapons.length).toBeGreaterThanOrEqual(1);
      expect(b!.gearSets.length).toBeGreaterThanOrEqual(1);
      expect(cjkRe.test(`${b!.overview} ${b!.rotationSteps.join(' ')}`)).toBe(false);
    }
    for (const w of ENDFIELD_WEAPONS) expect(cjkRe.test(`${w.name} ${w.signatureFor} ${w.summary}`)).toBe(false);
    for (const g of ENDFIELD_GEAR_SETS) expect(cjkRe.test(`${g.name} ${g.focus} ${g.priorityStats}`)).toBe(false);
    for (const cg of ENDFIELD_CONTENT_GUIDES) expect(cjkRe.test(`${cg.title} ${cg.summary} ${cg.bullets.join(' ')}`)).toBe(false);

    expect(AZUR_PROMILIA_CHARACTERS.length).toBe(22);
    for (const ch of AZUR_PROMILIA_CHARACTERS) {
      const b = getAzurPromiliaCharacterBuild(ch.slug);
      expect(b).toBeTruthy();
      expect(b!.bestAnimas.length).toBeGreaterThanOrEqual(1);
      expect(b!.sigilAndKibo.length).toBeGreaterThanOrEqual(1);
      expect(cjkRe.test(`${b!.overview} ${b!.rotationSteps.join(' ')}`)).toBe(false);
    }
    for (const a of AZUR_PROMILIA_ANIMAS) expect(cjkRe.test(`${a.name} ${a.mainStats} ${a.summary}`)).toBe(false);
    for (const k of AZUR_PROMILIA_KIBO_GUIDE) expect(cjkRe.test(`${k.title} ${k.highlight} ${k.note}`)).toBe(false);
    for (const cg of AZUR_PROMILIA_CONTENT_GUIDES) expect(cjkRe.test(`${cg.title} ${cg.summary} ${cg.bullets.join(' ')}`)).toBe(false);

    expect(nextItems).toHaveLength(1);
    expect(nextItems[0]?.title).toBe('Honkai: Nexus Anima');
    expect(nextItems[0]?.isInternal).toBe(false);
    expect(nextItems[0]?.launchWindow).toBe('Spring 2027');

    expect(plannedItems.length).toBeGreaterThan(20);
    expect(plannedItems.every((w) => !w.isInternal)).toBe(true);

    const publicDir = path.resolve(process.cwd(), 'public');
    for (const item of roadmap) {
      expect(CJK_REGEX.test(item.title)).toBe(false);
      expect(CJK_REGEX.test(item.publisher ?? '')).toBe(false);
      expect(CJK_REGEX.test(item.launchWindow ?? '')).toBe(false);
      expect(CJK_REGEX.test(item.roadmapReason ?? '')).toBe(false);
      if (item.iconUrl.startsWith('/')) {
        const assetPath = path.join(publicDir, item.iconUrl.replace(/^\//, ''));
        expect(fs.existsSync(assetPath)).toBe(true);
      }
    }

    // Verify factual featured guide label for en_home_16.webp (Onimusha: Way of the Sword)
    const homeMacroSrc = fs.readFileSync(
      path.resolve(process.cwd(), 'src/components/macro/AscalonHomeMacro.tsx'),
      'utf8'
    );
    expect(homeMacroSrc).toContain('Onimusha: Way of the Sword');
    expect(homeMacroSrc).not.toContain('Onimusha VR');
  });

  it('computes Back-to-Top scroll visibility and progress ring metrics across viewport heights', () => {
    // Non-scrollable short document stays hidden
    expect(computeScrollMetrics(0, 800, 800)).toEqual({ visible: false, progress: 0 });

    // Top of long page stays hidden until scrolled down
    expect(computeScrollMetrics(100, 4000, 800)).toEqual({
      visible: false,
      progress: 100 / 3200,
    });

    // Mid-scroll down shows button with accurate ratio
    expect(computeScrollMetrics(640, 4000, 800)).toEqual({
      visible: true,
      progress: 0.2,
    });

    // Bottom of page clamps progress to 1 and remains visible
    expect(computeScrollMetrics(3500, 4000, 800)).toEqual({
      visible: true,
      progress: 1,
    });

    // Short-medium scrollable page shows when reaching bottom
    expect(computeScrollMetrics(200, 1020, 800)).toEqual({
      visible: true,
      progress: 200 / 220,
    });

    // Layout mounts global ScrollToTopButton across all routes
    const layoutSrc = fs.readFileSync(
      path.resolve(process.cwd(), 'src/app/layout.tsx'),
      'utf8'
    );
    expect(layoutSrc).toContain('<ScrollToTopButton />');
  });

  it('enforces GEO richness (FAQPage, SearchAction, llms-full.txt) and Zero-CLS Adsterra monetization architecture', () => {
    const homeGraph = buildHomePortalJsonLd()['@graph'] as Array<Record<string, unknown>>;
    const websiteNode = homeGraph.find((n) => n['@type'] === 'WebSite');
    expect(websiteNode?.potentialAction).toMatchObject({ '@type': 'SearchAction' });
    const homeFaqNode = homeGraph.find((n) => n['@type'] === 'FAQPage');
    expect((homeFaqNode?.mainEntity as unknown[]).length).toBeGreaterThanOrEqual(4);

    const sampleChar = CharacterEntitySchema.parse({
      id: 1,
      ...STAR_SAVIOR_CHARACTERS_SEED[0],
      score: Number(STAR_SAVIOR_CHARACTERS_SEED[0].score),
    });
    const charGraph = buildCharacterJsonLd(sampleChar)['@graph'] as Array<Record<string, unknown>>;
    const charArticle = charGraph.find((n) => n['@type'] === 'Article');
    expect(charArticle?.mainEntityOfPage).toBeDefined();
    const charFaq = charGraph.find((n) => n['@type'] === 'FAQPage');
    expect((charFaq?.mainEntity as unknown[]).length).toBe(3);

    const llmsFullPath = path.resolve(__dirname, '../../../public/llms-full.txt');
    expect(fs.existsSync(llmsFullPath)).toBe(true);
    const llmsFull = fs.readFileSync(llmsFullPath, 'utf8');
    expect(CJK_REGEX.test(llmsFull)).toBe(false);
    for (const c of STAR_SAVIOR_CHARACTERS_SEED) {
      expect(llmsFull).toContain(`https://ascalon.fun/starsavior/characters/${c.slug}`);
    }

    const rootDir = path.resolve(__dirname, '../../..');
    const nextConfigSrc = fs.readFileSync(path.join(rootDir, 'next.config.ts'), 'utf8');
    expect(nextConfigSrc).toContain('https://bauval.org');
    expect(nextConfigSrc).toContain('https://abscloud.org');
    expect(nextConfigSrc).toContain('https://www.googletagmanager.com');
    expect(nextConfigSrc).toContain("object-src 'none'");
    expect(nextConfigSrc).toContain("frame-ancestors 'none'");

    const adsSrc = fs.readFileSync(
      path.join(rootDir, 'src/components/micro/AnalyticsAndAds.tsx'),
      'utf8'
    );
    expect(adsSrc).toContain('AdsterraSlot');
    expect(adsSrc).toContain('ADSTERRA_POPUNDER_SRC');
    expect(adsSrc).toContain('ADSTERRA_SOCIAL_BAR_SRC');
    expect(adsSrc).toContain('minViewportWidth');
    expect(adsSrc).toContain('sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox allow-same-origin"');

    const shellSrc = fs.readFileSync(path.join(rootDir, 'src/components/WikiShell.tsx'), 'utf8');
    expect(shellSrc).toContain('<AdsterraSlot variant="sidebar" />');
    expect(shellSrc).toContain('<AdsterraSlot variant="skyscraper"');
    expect(shellSrc).toContain('<AdsterraSlot variant="leaderboard" />');
    expect(shellSrc).toContain('<AdsterraSlot variant="midbanner" />');
    expect(shellSrc).toContain('<AdsterraSlot variant="native" />');
    expect(shellSrc).toContain('<AdsterraSlot variant="duo-box" />');

    const homeSrc = fs.readFileSync(
      path.join(rootDir, 'src/components/macro/AscalonHomeMacro.tsx'),
      'utf8'
    );
    expect(homeSrc).toContain('<AdsterraSlot variant="leaderboard" />');
    expect(homeSrc).toContain('<AdsterraSlot variant="midbanner" />');
    expect(homeSrc).toContain('<AdsterraSlot variant="native" />');
    expect(homeSrc).toContain('<AdsterraSlot variant="duo-box" />');
  });

  it('keeps heavy strategy macros as Server Components and maintains slim MobileWikiDrawer DTOs + crawlable home footer links', () => {
    const rootDir = process.cwd();
    const serverMacros = [
      'src/components/medium/AppMediaStrategyBlocks.tsx',
      'src/components/macro/CharacterDetailMacro.tsx',
      'src/components/macro/RerollTierListMacro.tsx',
    ];
    for (const relPath of serverMacros) {
      const src = fs.readFileSync(path.join(rootDir, relPath), 'utf8');
      expect(src).not.toContain("'use client'");
      expect(src).not.toContain('"use client"');
    }

    const drawerSrc = fs.readFileSync(
      path.join(rootDir, 'src/components/micro/MobileWikiDrawer.tsx'),
      'utf8'
    );
    expect(drawerSrc).toContain('DrawerUnitSummary');

    const shellSrc = fs.readFileSync(path.join(rootDir, 'src/components/WikiShell.tsx'), 'utf8');
    expect(shellSrc).toContain('DrawerUnitSummary');
    expect(shellSrc).toContain('drawerTopUnits');

    const homeSrc = fs.readFileSync(
      path.join(rootDir, 'src/components/macro/AscalonHomeMacro.tsx'),
      'utf8'
    );
    expect(homeSrc).toContain('/starsavior/guides/promo-codes');
    expect(homeSrc).toContain('/starsavior/guides/cube-palace');
    expect(homeSrc).toContain('/starsavior/characters/amora');

    const fullDataset = {
      game: STAR_SAVIOR_GAME_SEED,
      characters: STAR_SAVIOR_CHARACTERS_SEED.map((c, idx) => ({
        ...c,
        id: idx + 1,
        score: Number(c.score),
      })),
      arcana: STAR_SAVIOR_ARCANA_SEED.map((a, idx) => ({
        ...a,
        id: idx + 1,
        score: Number(a.score),
      })),
      banners: STAR_SAVIOR_BANNERS_SEED.map((b, idx) => ({ ...b, id: idx + 1 })),
    };
    const fullBytes = JSON.stringify(fullDataset).length;
    const tierSlim = toTierListClientDataset(fullDataset);
    const arcanaSlim = toArcanaClientDataset(fullDataset);
    const charDbSlim = toCharacterDbClientDataset(fullDataset);

    expect(tierSlim.arcana).toHaveLength(0);
    expect(tierSlim.characters[0]?.skills).toHaveLength(0);
    expect(JSON.stringify(tierSlim).length).toBeLessThan(fullBytes * 0.25);

    expect(arcanaSlim.arcana.length).toBe(fullDataset.arcana.length);
    expect(arcanaSlim.characters[0]?.skills).toHaveLength(0);
    expect(JSON.stringify(arcanaSlim).length).toBeLessThan(fullBytes * 0.45);

    expect(charDbSlim.arcana).toHaveLength(0);
    expect(charDbSlim.characters[0]?.skills).toHaveLength(0);
    expect(charDbSlim.characters[0]?.baseStats.atk).toBeGreaterThan(0);
    expect(JSON.stringify(charDbSlim).length).toBeLessThan(fullBytes * 0.25);
  });

  it('prevents thin/filler/fake-board index bloat across guides, metadata robots, home links, and llms-full.txt', () => {
    const indexable = getIndexableStarSaviorGuides(STAR_SAVIOR_GUIDES);
    const indexableSlugs = new Set(indexable.map((g) => g.slug));

    // Substantive search-intent guides & rich DBs stay indexable
    for (const mustIndex of [
      'promo-codes',
      'pvp-tier-list',
      'sr-characters',
      'sr-arcana',
      'event-choice-checker',
      'character-stats-list',
      'voice-actors',
      'birthday-calendar',
      'cube-palace',
      'operations-summary',
      'gacha-rates',
      'which-gacha-to-pull',
      'livestream-summary',
    ]) {
      expect(indexableSlugs.has(mustIndex)).toBe(true);
      const guide = getStarSaviorGuideBySlug(mustIndex)!;
      const meta = buildGuideMetadata(guide);
      expect(meta.robots).toBeUndefined();
    }

    // Fake community boards, thin settings stubs, galleries & single-stage stubs are noindex, follow
    for (const mustNoIndex of [
      'general-board',
      'friend-board',
      'guild-board',
      'birthday-settings',
      'lobby-settings',
      'profile-settings',
      'ark-point-list',
      'skins-list',
      'character-tier-maker',
      'arcana-tier-maker',
      'cube-step-1',
      'cube-extra-6',
      'operation-1-5',
      'operation-3-15',
    ]) {
      expect(indexableSlugs.has(mustNoIndex)).toBe(false);
      const guide = getStarSaviorGuideBySlug(mustNoIndex)!;
      expect(isGuideIndexable(guide)).toBe(false);
      const meta = buildGuideMetadata(guide);
      expect(meta.robots).toEqual({
        index: false,
        follow: true,
        googleBot: { index: false, follow: true },
      });
    }

    // Home page links only to indexable guides and Star Savior top portal drops fake Bulletin Boards
    const rootDir = process.cwd();
    const homeSrc = fs.readFileSync(
      path.join(rootDir, 'src/components/macro/AscalonHomeMacro.tsx'),
      'utf8'
    );
    const homeGuideMatches = [...homeSrc.matchAll(/\/starsavior\/guides\/([a-z0-9-]+)/g)];
    expect(homeGuideMatches.length).toBeGreaterThanOrEqual(8);
    for (const [, slug] of homeGuideMatches) {
      expect(indexableSlugs.has(slug)).toBe(true);
    }

    const portalSrc = fs.readFileSync(
      path.join(rootDir, 'src/components/macro/StarSaviorTopMacro.tsx'),
      'utf8'
    );
    expect(portalSrc).not.toContain('bulletin-boards');

    const llmsFull = fs.readFileSync(path.join(rootDir, 'public/llms-full.txt'), 'utf8');
    expect(llmsFull).not.toContain('| undefined |');
    expect(llmsFull).not.toContain('/guides/guild-board');
    expect(llmsFull).not.toContain('/guides/birthday-settings');

    // Home page avoids cross-game doorway links and exposes crawlable Star Savior hubs
    expect(homeSrc).not.toContain('targetRoute');
    expect(homeSrc).not.toContain('86 Guides');
    expect(homeSrc).toContain('/starsavior/tier-list');
    expect(homeSrc).toContain('/starsavior/guides/promo-codes');

    const robotsSrc = fs.readFileSync(path.join(rootDir, 'src/app/robots.ts'), 'utf8');
    expect(robotsSrc).not.toContain('host:');

    // Content freshness & Nov 30 2026 live parity + CTR/First-Mover SEO checks
    const patchGuide = getStarSaviorGuideBySlug('patch-notes');
    expect(patchGuide?.updatedAt).toBe('Nov 30, 2026');
    expect(JSON.stringify(patchGuide)).toContain('Overload Cube');
    expect(JSON.stringify(patchGuide)).toContain('Intense Battle Requests');
    expect(JSON.stringify(patchGuide)).toContain('26THXCAPTAIN1ST');
    expect(JSON.stringify(patchGuide)).toContain('Cosmo Gate Season P8');
    expect(JSON.stringify(patchGuide)).toContain('Bunnygirl Scarlet');
    expect(JSON.stringify(patchGuide)).toContain('Lacy: WHAT');
    expect(JSON.stringify(patchGuide)).not.toContain('Upcoming 1st Anniversary');

    const cosmoGuide = getStarSaviorGuideBySlug('cosmo-gate');
    expect(cosmoGuide?.updatedAt).toBe('Nov 30, 2026');
    expect(indexableSlugs.has('cosmo-gate')).toBe(true);
    expect(JSON.stringify(cosmoGuide)).toContain('Immortal King Mogulus');
    expect(JSON.stringify(cosmoGuide)).toContain('Beast of the Baskervilles');
    expect(JSON.stringify(cosmoGuide)).toContain('Manifestation of Divergence');

    const dressLacyGuide = getStarSaviorGuideBySlug('dress-lacy-release-build');
    expect(dressLacyGuide?.updatedAt).toBe('Nov 30, 2026');
    expect(indexableSlugs.has('dress-lacy-release-build')).toBe(true);
    expect(JSON.stringify(dressLacyGuide)).toContain('Dec 3, 2026');
    expect(JSON.stringify(dressLacyGuide)).toContain('Dress Carnelia');
    const dressLacyLd = serializeJsonLd(buildGuideJsonLd(dressLacyGuide!));
    expect(dressLacyLd).toContain('"@type":"FAQPage"');

    const whichGacha = JSON.stringify(getStarSaviorGuideBySlug('which-gacha-to-pull'));
    expect(whichGacha).not.toContain('before Nov 13');
    expect(whichGacha).toContain('Updated through Gwen');
    expect(whichGacha).toContain('Bunnygirl Scarlet');

    expect(APPMEDIA_HOME_PORTAL_DATA.updatedAt).toBe('2026-11-30');

    // Live Nov 30 Star Savior accuracy checks: Gwen SS promotion, exact tier counts, live banners & PvP SSS
    const gwenChar = STAR_SAVIOR_CHARACTERS_SEED.find((c) => c.slug === 'gwen');
    expect(gwenChar?.overallTier).toBe('SS');
    expect(gwenChar?.staticData?.appMediaTier).toBe('SS');
    const ssCounts: Record<string, number> = {};
    for (const ch of STAR_SAVIOR_CHARACTERS_SEED) {
      const t = ch.staticData?.appMediaTier ?? ch.overallTier;
      ssCounts[t] = (ssCounts[t] ?? 0) + 1;
    }
    expect(ssCounts).toEqual({ SSS: 6, SS: 14, S: 16, A: 14, B: 6, C: 3 });
    expect(STAR_SAVIOR_BANNERS_SEED.some((b) => b.slug === 'bunny-scarlet-pickup-gacha')).toBe(
      true
    );
    expect(
      STAR_SAVIOR_BANNERS_SEED.some((b) => b.periodLabel.includes('Active Until Nov 19'))
    ).toBe(false);
    const pvpGuide = getStarSaviorGuideBySlug('pvp-tier-list');
    expect(pvpGuide?.sections[0]?.featuredCharSlugs).toContain('witch-of-favoritism');

    // Gille alias & zero-truncation CTR title checks
    const guileChar = STAR_SAVIOR_CHARACTERS_SEED.find((c) => c.slug === 'guile')!;
    const guileEntity = { id: 99, ...guileChar, score: Number(guileChar.score) };
    const guileMeta = buildCharacterMetadata(guileEntity);
    const guileTitle =
      typeof guileMeta.title === 'object' && guileMeta.title && 'absolute' in guileMeta.title
        ? String(guileMeta.title.absolute)
        : String(guileMeta.title);
    expect(guileTitle).toContain('Gille');
    expect(guileTitle.length).toBeLessThanOrEqual(66);
    expect(serializeJsonLd(buildCharacterJsonLd(guileEntity))).toContain('Gille');

    const promoMeta = buildGuideMetadata(getStarSaviorGuideBySlug('promo-codes')!);
    const promoTitle =
      typeof promoMeta.title === 'object' && promoMeta.title && 'absolute' in promoMeta.title
        ? String(promoMeta.title.absolute)
        : String(promoMeta.title);
    expect(promoTitle).toContain('3,120 Gems');
    expect(promoTitle.length).toBeLessThanOrEqual(66);

    const llmsTxt = fs.readFileSync(path.join(rootDir, 'public/llms.txt'), 'utf8');
    expect(llmsTxt).toContain('26THXCAPTAIN1ST');
    expect(llmsTxt).toContain('Gille');
    expect(llmsTxt).toContain('Dress Lacy');
    expect(llmsTxt).toContain('Cosmo Gate');
    expect(llmsFull).toContain('26THXCAPTAIN1ST');
    expect(llmsFull).toContain('Immortal King Mogulus');
    expect(llmsFull).toContain('dress-lacy-release-build');

    // Clean UTF-8 XML sitemap generator without legacy app/sitemap.ts route conflict
    expect(fs.existsSync(path.join(rootDir, 'src/app/sitemap.ts'))).toBe(false);
    expect(fs.existsSync(path.join(rootDir, 'src/app/sitemap.xml/route.ts'))).toBe(true);
    expect(fs.existsSync(path.join(rootDir, 'src/app/sitemap-v2.xml/route.ts'))).toBe(false);

    const sitemapEntries = buildStarSaviorSitemapEntries(
      STAR_SAVIOR_CHARACTERS_SEED.map((c) => c.slug),
      indexable.map((g) => g.slug)
    );
    expect(sitemapEntries.length).toBe(145);

    const fullSitemapEntries = buildStarSaviorSitemapEntries(
      STAR_SAVIOR_CHARACTERS_SEED.map((c) => c.slug),
      indexable.map((g) => g.slug),
      undefined,
      {
        nteSlugs: NTE_CHARACTERS.map((c) => c.slug),
        stellaSoraSlugs: STELLA_SORA_CHARACTERS.map((c) => c.slug),
        endfieldSlugs: ENDFIELD_OPERATORS.map((o) => o.slug),
        azurPromiliaSlugs: AZUR_PROMILIA_CHARACTERS.map((c) => c.slug),
      }
    );
    expect(fullSitemapEntries.length).toBe(246);
    const fullSitemapXml = renderSitemapXml(fullSitemapEntries);
    expect(fullSitemapXml).toContain('<loc>https://ascalon.fun/nte/characters/akane-rin</loc>');
    expect(fullSitemapXml).toContain('<loc>https://ascalon.fun/stella-sora/characters/origin-seina</loc>');
    expect(fullSitemapXml).toContain('<loc>https://ascalon.fun/arknights-endfield/operators/laevatain</loc>');
    expect(fullSitemapXml).toContain('<loc>https://ascalon.fun/azur-promilia/characters/tushan-xiaoyu</loc>');

    const xml = renderSitemapXml(sitemapEntries);
    expect(xml.startsWith('<?xml version="1.0" encoding="UTF-8"?>')).toBe(true);
    expect(xml).toContain('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">');
    expect(xml).not.toContain('image:image');
    expect(xml).not.toContain('changefreq');
    expect(xml).not.toContain('/guides/guild-board');
    expect(xml).toContain('<loc>https://ascalon.fun/</loc>');
    expect(xml).toContain('<loc>https://ascalon.fun/starsavior/tier-list</loc>');
    expect(xml).toContain('<loc>https://ascalon.fun/starsavior/guides</loc>');
    expect(xml).toContain('<loc>https://ascalon.fun/starsavior/guides/cosmo-gate</loc>');
    expect(xml).toContain('<loc>https://ascalon.fun/starsavior/guides/dress-lacy-release-build</loc>');
    expect(xml).toContain('<loc>https://ascalon.fun/silver-palace</loc>');
    expect(xml).toContain('<loc>https://ascalon.fun/silver-palace/tier-list</loc>');
    expect(xml).toContain('<loc>https://ascalon.fun/silver-palace/characters</loc>');
    expect(xml).toContain('<loc>https://ascalon.fun/silver-palace/gacha-reroll</loc>');
    expect(xml).toContain('<loc>https://ascalon.fun/silver-palace/combat-guide</loc>');
    expect(xml).toContain('<loc>https://ascalon.fun/ananta</loc>');
    expect(xml).toContain('<loc>https://ascalon.fun/ananta/characters</loc>');
    expect(xml).toContain('<loc>https://ascalon.fun/ananta/gameplay</loc>');
    expect(xml).toContain('<loc>https://ascalon.fun/ananta/pc-specs</loc>');
    expect(xml).toContain('<loc>https://ascalon.fun/azur-promilia</loc>');
    expect(xml).toContain('<loc>https://ascalon.fun/azur-promilia/tier-list</loc>');
    expect(xml).toContain('<loc>https://ascalon.fun/azur-promilia/gacha-kibo</loc>');
    expect(xml).toContain('<loc>https://ascalon.fun/azur-promilia/reroll</loc>');
    expect(xml).toContain('<loc>https://ascalon.fun/azur-promilia/teams</loc>');
    expect(xml).toContain('<loc>https://ascalon.fun/azur-promilia/selectors</loc>');
    expect(xml).toContain('<loc>https://ascalon.fun/arknights-endfield</loc>');
    expect(xml).toContain('<loc>https://ascalon.fun/arknights-endfield/tier-list</loc>');
    expect(xml).toContain('<loc>https://ascalon.fun/arknights-endfield/aic-factory</loc>');
    expect(xml).toContain('<loc>https://ascalon.fun/arknights-endfield/reroll</loc>');
    expect(xml).toContain('<loc>https://ascalon.fun/arknights-endfield/teams</loc>');
    expect(xml).toContain('<loc>https://ascalon.fun/arknights-endfield/codes</loc>');
    expect(xml).toContain('<loc>https://ascalon.fun/nte</loc>');
    expect(xml).toContain('<loc>https://ascalon.fun/nte/tier-list</loc>');
    expect(xml).toContain('<loc>https://ascalon.fun/nte/reroll</loc>');
    expect(xml).toContain('<loc>https://ascalon.fun/nte/teams</loc>');
    expect(xml).toContain('<loc>https://ascalon.fun/nte/codes</loc>');
    expect(xml).toContain('<loc>https://ascalon.fun/stella-sora</loc>');
    expect(xml).toContain('<loc>https://ascalon.fun/stella-sora/tier-list</loc>');
    expect(xml).toContain('<loc>https://ascalon.fun/stella-sora/reroll</loc>');
    expect(xml).toContain('<loc>https://ascalon.fun/stella-sora/teams</loc>');
    expect(xml).toContain('<loc>https://ascalon.fun/stella-sora/codes</loc>');
    expect(xml).toContain('<lastmod>2026-11-30</lastmod>');
    expect([...xml.matchAll(/<loc>/g)].length).toBe(145);

    const escapedXml = renderSitemapXml([
      { loc: 'https://ascalon.fun/a&b?x=1', lastmod: '2026-11-19' },
    ]);
    expect(escapedXml).toContain('<loc>https://ascalon.fun/a&amp;b?x=1</loc>');

    // RSS 2.0 Feed + Max SEO/GEO schema & discovery guards
    expect(fs.existsSync(path.join(rootDir, 'src/app/feed.xml/route.ts'))).toBe(true);
    const rssXml = renderRssFeedXml([
      {
        title: 'Star Savior Tier List & Promo Codes',
        link: 'https://ascalon.fun/starsavior/tier-list',
        description: 'Top 6 SSS Saviors & active codes.',
        category: 'Tier List',
      },
    ]);
    expect(rssXml).toContain('<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">');
    expect(rssXml).toContain('<title>Star Savior Tier List &amp; Promo Codes</title>');
    expect(rssXml).toContain('<atom:link href="https://ascalon.fun/feed.xml"');

    const promoGuide = getStarSaviorGuideBySlug('promo-codes')!;
    const promoLd = serializeJsonLd(buildGuideJsonLd(promoGuide));
    expect(promoLd).toContain('"@type":"FAQPage"');
    expect(promoLd).toContain('"@type":"HowTo"');
    expect(promoLd).toContain('"@type":"SpeakableSpecification"');

    const bunnyChar = STAR_SAVIOR_CHARACTERS_SEED.find((c) => c.slug === 'bunny-charles')!;
    const bunnyLd = serializeJsonLd(
      buildCharacterJsonLd({
        id: 1,
        ...bunnyChar,
        score: Number(bunnyChar.score),
      })
    );
    expect(bunnyLd).toContain('Bunny Charles');
    expect(bunnyLd).toContain('"@type":"SpeakableSpecification"');

    expect(llmsFull).not.toContain('{search_term_string}');
    expect(llmsFull).toContain('https://ascalon.fun/feed.xml');

    // Site-wide technical, UX & visual quality guards
    expect(fs.existsSync(path.join(rootDir, 'src/app/favicon.ico'))).toBe(true);

    const tierSrc = fs.readFileSync(
      path.join(rootDir, 'src/components/macro/StrongestTierListMacro.tsx'),
      'utf8'
    );
    expect(tierSrc).toContain("Assassin: 'ASN'");
    expect(tierSrc).toContain('sticky top-24');

    const adsSrc = fs.readFileSync(
      path.join(rootDir, 'src/components/micro/AnalyticsAndAds.tsx'),
      'utf8'
    );
    expect(adsSrc).toContain('ADSTERRA_BANNERS_ENABLED');
    expect(adsSrc).toContain('ADSTERRA_INTRUSIVE_ENABLED');

    const detailSrc = fs.readFileSync(
      path.join(rootDir, 'src/components/macro/CharacterDetailMacro.tsx'),
      'utf8'
    );
    expect(detailSrc).not.toContain('{character.name}&apos;s');

    const roadmap = buildCuratedStrategyWikiRoadmap(
      APPMEDIA_HOME_PORTAL_DATA.strategyWikis,
      APPMEDIA_HOME_PORTAL_DATA.upcomingGames
    );
    const yokai = roadmap.find((w) => w.title === 'Yo-kai Watch 1 Mobile');
    expect(yokai?.platform).toBe('Mobile App');
  });
});
