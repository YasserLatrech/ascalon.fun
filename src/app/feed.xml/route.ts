import {
  AZUR_PROMILIA_GUIDE_ARTICLES,
  ENDFIELD_GUIDE_ARTICLES,
  NTE_GUIDE_ARTICLES,
  SILVER_PALACE_GUIDE_ARTICLES,
  STANDARD_GACHA_WIKIS,
  STELLA_SORA_GUIDE_ARTICLES,
  getAllStarSaviorGuides,
  getStarSaviorWikiData,
} from '@/di/container';
import {
  SITE_LASTMOD_ISO,
  SITE_URL,
  getIndexableStarSaviorGuides,
} from '@/application/seo.service';
import { renderRssFeedXml, type RssFeedItem } from '@/application/sitemap.service';

export const dynamic = 'force-static';
export const revalidate = 3600;

/** Serves clean UTF-8 RSS 2.0 feed for Google FeedFetcher, Discover, and AI answer engines. */
export async function GET(): Promise<Response> {
  const dataset = await getStarSaviorWikiData();
  const indexableGuides = getIndexableStarSaviorGuides(getAllStarSaviorGuides());

  const coreItems: RssFeedItem[] = [
    {
      title: 'Star Savior Tier List (Dec 2026 · v2.4) — All 61 Saviors Ranked',
      link: `${SITE_URL}/starsavior/tier-list`,
      description:
        'Patch v2.4 PvE and Boss Tier List ranking all 61 SSR & SR Saviors across SSS–C tiers (SSS Tier 0: Witch of Favoritism, Amora, Professor M, Carmen: Eternal Promise, Bunnygirl Charlotte, Smile: Sunshine Cat, Lacy: Butterfly Dream, and Carnelia: Nightfall’s Eve).',
      category: 'Tier List',
    },
    {
      title: 'Star Savior Strategy Wiki — Complete English Hub & 1st Anniversary Guide',
      link: `${SITE_URL}/starsavior`,
      description:
        'Complete English Star Savior database with active banners, Rescue Journey mechanics, Cube Palace bosses, active code 26THXCAPTAIN1ST, and all 61 Saviors & 87 Arcana cards.',
      category: 'Wiki Hub',
    },
    {
      title: 'Star Savior Reroll Tier List & 10-Minute Fast Reroll Guide',
      link: `${SITE_URL}/starsavior/reroll`,
      description:
        'Best starting SSR Saviors and Power/Endurance Arcana cards to target on a 10-minute guest reroll run.',
      category: 'Reroll Guide',
    },
    {
      title: 'Star Savior All 61 Characters Database & Lv.200 Combat Stats',
      link: `${SITE_URL}/starsavior/characters`,
      description:
        'Filterable Lv.200 stats (ATK, HP, DEF, SPD), Attributes, Classes, Resonance materials, and Voice Actors for all 61 playable Saviors.',
      category: 'Database',
    },
    {
      title: 'Star Savior Strongest Arcana Tier List & All 87 Cards',
      link: `${SITE_URL}/starsavior/arcana`,
      description:
        'Complete 85-card SSR, SR, and R Arcana encyclopedia categorized by Power, Health, Endurance, Focus, and Protect tags.',
      category: 'Arcana',
    },
    {
      title: 'Star Savior Complete Strategy Guides Directory',
      link: `${SITE_URL}/starsavior/guides`,
      description:
        'All verified Star Savior strategy guides, coupon codes, Cosmo Gate bosses, Rescue Journey walkthroughs, and combat mechanics.',
      category: 'Guides',
    },
    {
      title: 'Silver Palace Strategy Wiki & Dec 14 Global Launch Hub',
      link: `${SITE_URL}/silver-palace`,
      description:
        'Silver Palace launch guide for Dec 14, 2026: SS–A Launch Tier List, all 20 characters, Revelations 100-pull pity, and combat guide.',
      category: 'Silver Palace',
    },
    {
      title: 'Silver Palace Tier List (Launch Consensus) & Best Characters',
      link: `${SITE_URL}/silver-palace/tier-list`,
      description:
        'Launch tier rankings led by SS Cinderella, Gratia, and Tinsley alongside S-tier The Detective, Cynthia II, Rex, Morgane, Firtho, Captain Kaboom, and Cordelia.',
      category: 'Silver Palace',
    },
    {
      title: 'Silver Palace Gacha System (Revelations), Pity Rates & Pre-Reg Rewards',
      link: `${SITE_URL}/silver-palace/gacha-reroll`,
      description:
        '100-pull Repertoires character pity (no 50/50 coin-flip) and 80-pull Monologues Motive pity guide.',
      category: 'Silver Palace',
    },
    {
      title: 'ANANTA Strategy Wiki (Project Mugen) & Jan 15, 2027 Launch Hub',
      link: `${SITE_URL}/ananta`,
      description:
        'ANANTA global launch guide: story-unlocked no-gacha roster (11 characters), Nova City & Chongxiao traversal, 4-unit swaps, and PC baseline specs.',
      category: 'ANANTA',
    },
    {
      title: 'ANANTA No-Gacha Model, Stamina-Free Traversal & Combat Guide',
      link: `${SITE_URL}/ananta/gameplay`,
      description:
        'How ANANTA unlocks characters without gacha banners, plus Nova City vs Chongxiao regions and 4-unit combat swapping.',
      category: 'ANANTA',
    },
    {
      title: 'Azur Promilia Wiki (V1.0 Dec 17 Patch) — Minamoto Chiyo, Tier List & Kibo',
      link: `${SITE_URL}/azur-promilia`,
      description:
        'Version 1.0 meta led by SS Minamoto Chiyo (Dark Burst, Phantom Blade Slash & Usugane-oni) and Tushan Xiaoyu, 90/80 Observations pity with zero 50/50, and open-world Kibo companion guide.',
      category: 'Azur Promilia',
    },
    {
      title: 'Arknights: Endfield Wiki (Live) — Operator Tier List & AIC Factory',
      link: `${SITE_URL}/arknights-endfield`,
      description:
        'Global & Steam live guide featuring all 36 ranked operators (SSS Su, Lino, Okugi) and Talos-II AIC Factory automation.',
      category: 'Arknights: Endfield',
    },
    {
      title: 'NTE (Neverness to Everness) Wiki (Ver 1.4) — 24 Espers Tier List & Codes',
      link: `${SITE_URL}/nte`,
      description:
        'Complete Ver 1.4 guide for NTE: 24 ranked Espers (SS Akane Rin, Iroi, Lacrimosa), Arc Disc builds, Esper Link squads, and active codes.',
      category: 'NTE',
    },
    {
      title: 'Stella Sora Wiki (Yostar) — 41 Trekkers Tier List, Discs & Teams',
      link: `${SITE_URL}/stella-sora`,
      description:
        'Complete Yostar Stella Sora wiki: 41 ranked Trekkers (SS Firstlight Noya & Fuyuka), Start Dash reroll picks, Loss Records, and 6 elemental squads.',
      category: 'Stella Sora',
    },
    ...STANDARD_GACHA_WIKIS.flatMap((wiki): RssFeedItem[] => [
      {
        title: `${wiki.game.name} Strategy Wiki — Tier List, Reroll & Teams (${wiki.game.updatedAt})`,
        link: `${SITE_URL}/${wiki.game.slug}`,
        description: wiki.game.hubIntro,
        category: wiki.game.shortName,
      },
      {
        title: `${wiki.game.name} Tier List (${wiki.units.length} Top ${wiki.game.unitPluralLabel})`,
        link: `${SITE_URL}/${wiki.game.slug}/tier-list`,
        description: `Updated ${wiki.game.updatedAt} meta rankings led by ${wiki.units.slice(0, 6).map((u) => u.name).join(', ')}.`,
        category: wiki.game.shortName,
      },
      {
        title: `${wiki.game.name} Reroll Tier List & Gacha Priority`,
        link: `${SITE_URL}/${wiki.game.slug}/reroll`,
        description: wiki.rerollSummary,
        category: wiki.game.shortName,
      },
    ]),
  ];

  const multiGameGuideItems: RssFeedItem[] = [
    ...SILVER_PALACE_GUIDE_ARTICLES.slice(0, 8).map((g) => ({
      title: `${g.title} — Silver Palace Wiki`,
      link: `${SITE_URL}/silver-palace/guides/${g.slug}`,
      description: g.lead,
      category: 'Silver Palace',
    })),
    ...ENDFIELD_GUIDE_ARTICLES.slice(0, 8).map((g) => ({
      title: `${g.title} — Arknights: Endfield Wiki`,
      link: `${SITE_URL}/arknights-endfield/guides/${g.slug}`,
      description: g.lead,
      category: 'Arknights: Endfield',
    })),
    ...NTE_GUIDE_ARTICLES.slice(0, 6).map((g) => ({
      title: `${g.title} — NTE Wiki`,
      link: `${SITE_URL}/nte/guides/${g.slug}`,
      description: g.lead,
      category: 'NTE',
    })),
    ...STELLA_SORA_GUIDE_ARTICLES.slice(0, 6).map((g) => ({
      title: `${g.title} — Stella Sora Wiki`,
      link: `${SITE_URL}/stella-sora/guides/${g.slug}`,
      description: g.lead,
      category: 'Stella Sora',
    })),
    ...AZUR_PROMILIA_GUIDE_ARTICLES.map((g) => ({
      title: `${g.title} — Azur Promilia Wiki`,
      link: `${SITE_URL}/azur-promilia/guides/${g.slug}`,
      description: g.lead,
      category: 'Azur Promilia',
    })),
  ];

  const guideItems: RssFeedItem[] = indexableGuides.map((g) => ({
    title: `${g.title} — Star Savior Wiki`,
    link: `${SITE_URL}/starsavior/guides/${g.slug}`,
    description: g.lead,
    category: g.category,
  }));

  const topCharacterItems: RssFeedItem[] = dataset.characters
    .filter((c) => {
      const tier = c.staticData?.appMediaTier || c.overallTier;
      return tier === 'SSS' || tier === 'SS';
    })
    .slice(0, 20)
    .map((c) => ({
      title: `${c.name} Build, Tier & Best Arcana — Star Savior Wiki`,
      link: `${SITE_URL}/starsavior/characters/${c.slug}`,
      description: `${c.name} (${c.rarity} ${c.element} ${c.role}) evaluation: ${c.staticData?.appMediaTier || c.overallTier} Overall tier, best PvE & PvP equipment sets, Rescue Journey Arcana deck, and Lv.200 stats.`,
      category: 'Character Build',
    }));

  const xml = renderRssFeedXml(
    [...coreItems, ...multiGameGuideItems, ...guideItems, ...topCharacterItems],
    SITE_LASTMOD_ISO
  );

  return new Response(xml, {
    status: 200,
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Last-Modified': new Date(SITE_LASTMOD_ISO).toUTCString(),
      'Cache-Control': 'public, max-age=60, s-maxage=3600, stale-while-revalidate=86400',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}
