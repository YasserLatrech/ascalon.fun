import { parseUpcomingReleaseIso } from './jst-time';
import type {
  HomeStrategyWiki,
  HomeUpcomingGame,
} from './schemas';

interface RoadmapBlueprint {
  readonly id: string;
  readonly title: string;
  readonly titleJa: string;
  readonly iconUrl: string;
  readonly platform: string;
  readonly href: string;
  readonly isInternal: boolean;
  readonly wikiStatus: 'live' | 'next' | 'planned';
  readonly launchWindow: string;
  readonly publisher: string;
  readonly roadmapReason: string;
  readonly baseVotes?: number;
}

const PRIORITY_ROADMAP_BLUEPRINTS: ReadonlyArray<RoadmapBlueprint> = [
  {
    id: 'star-savior',
    title: 'Star Savior',
    titleJa: 'スタセイ',
    iconUrl: '/banners/home/icons/portal_icon_026.webp',
    platform: 'Console / PC · Mobile',
    href: '/starsavior',
    isInternal: true,
    wikiStatus: 'live',
    launchWindow: 'LIVE NOW',
    publisher: 'STUDIOBSIDE',
    roadmapReason:
      'Flagship active wiki on Ascalon.fun: 61 Saviors, 85 Arcana cards, Tier List, Reroll Guide, promo codes, Event Checker, and verified strategy guides.',
  },
  {
    id: 'arknights-endfield',
    title: 'Arknights: Endfield',
    titleJa: 'アークナイツ：エンドフィールド',
    iconUrl: '/banners/home/icons/portal_icon_012.jpeg',
    platform: 'Console / PC · Mobile',
    href: '/arknights-endfield',
    isInternal: true,
    wikiStatus: 'live',
    launchWindow: 'LIVE NOW',
    publisher: 'Mountain Contour / GRYPHLINE',
    roadmapReason:
      'Active strategy hub for published global & Steam tactical RPG: 36-operator live tier list (Laevatain, Ardelia, Yvonne) and Talos-II AIC Factory automation guide.',
  },
  {
    id: 'azur-promilia',
    title: 'Azur Promilia',
    titleJa: 'アズールプロミリア',
    iconUrl: '/banners/home/icons/portal_icon_080.webp',
    platform: 'Console / PC · Mobile',
    href: '/azur-promilia',
    isInternal: true,
    wikiStatus: 'live',
    launchWindow: 'LIVE · ASIA',
    publisher: 'Manjuu / Yostar',
    roadmapReason:
      'Active Version 1.0 hub (published Nov 26 in Asia, Global Open Beta Summer 2027): S-Tier Tushan Xiaoyu tier list, 90/80 Observations pity (no 50/50) & Kibo guide.',
  },
  {
    id: 'nte',
    title: 'NTE',
    titleJa: 'NTE',
    iconUrl: '/banners/home/icons/portal_icon_037.webp',
    platform: 'Console / PC · Mobile',
    href: '/nte',
    isInternal: true,
    wikiStatus: 'live',
    launchWindow: 'LIVE · VER 1.4',
    publisher: 'Hotta Studio / Perfect World',
    roadmapReason:
      'Active Ver 1.4 urban supernatural RPG hub: 24-Esper tier list (SS Akane Rin, Irohi, Lacrimosa), reroll priorities, Esper Link party squads & active redeem codes.',
  },
  {
    id: 'stella-sora',
    title: 'Stella Sora',
    titleJa: 'ステラソラ',
    iconUrl: '/banners/home/icons/portal_icon_041.webp',
    platform: 'Console / PC · Mobile',
    href: '/stella-sora',
    isInternal: true,
    wikiStatus: 'live',
    launchWindow: 'LIVE NOW',
    publisher: 'Yostar',
    roadmapReason:
      'Active Yostar action RPG wiki: 41-Trekker tier list (SS Firstlight Noya & Fuyuka), Start Dash reroll picks, 6 elemental 3-Trekker squads & serial code archive.',
  },
  {
    id: 'silver-palace',
    title: 'Silver Palace',
    titleJa: '白銀の城',
    iconUrl: '/banners/home/icons/portal_icon_087.webp',
    platform: 'Console / PC · Mobile',
    href: '/silver-palace',
    isInternal: true,
    wikiStatus: 'live',
    launchWindow: 'LIVE NOW',
    publisher: 'Elementa / Silver Studio',
    roadmapReason:
      'Active Dec 14, 2026 global launch wiki across PC, PS5, iOS & Android: 6 active redeem codes (SILVERPALACE1214), 20 character build guides, 4 meta teams, Revelations 100-pull pity & combat mechanics.',
  },
  {
    id: 'ananta',
    title: 'ANANTA (Project Mugen)',
    titleJa: '無限大Ananta',
    iconUrl: '/banners/home/icons/portal_icon_116.webp',
    platform: 'Console / PC · Mobile',
    href: '/ananta',
    isInternal: true,
    wikiStatus: 'live',
    launchWindow: 'LIVE HUB · JAN 15',
    publisher: 'Naked Rain / NetEase Games',
    roadmapReason:
      'Active launch hub for Jan 15, 2027 global release: story-unlocked no-gacha roster (11 characters), Nova City & Chongxiao systems, stamina-free traversal & PC baseline specs.',
  },
  {
    id: 'blue-archive',
    title: 'Blue Archive',
    titleJa: 'ブルアカ',
    iconUrl: '/banners/games/blue-archive-icon.webp',
    platform: 'PC · Mobile',
    href: '/blue-archive',
    isInternal: true,
    wikiStatus: 'live',
    launchWindow: 'LIVE NOW',
    publisher: 'Nexon Games / Yostar',
    roadmapReason:
      'Active strategy wiki covering top 20 SSS/SS ★3 Students (Dress Hina, Swimsuit Hoshino, Kisaki, Rio, Armed Aris), Limited Dash reroll priorities, 200-pull spark rules, and Total Assault raid teams.',
  },
  {
    id: 'wizardry-daphne',
    title: 'Wizardry Variants Daphne',
    titleJa: 'ウィザードリィ ダフネ',
    iconUrl: '/banners/games/wizardry-daphne-icon.webp',
    platform: 'PC (Steam) · Mobile',
    href: '/wizardry-daphne',
    isInternal: true,
    wikiStatus: 'live',
    launchWindow: 'LIVE NOW',
    publisher: 'Drecom',
    roadmapReason:
      'Active 3D dungeon crawler wiki covering top 20 Legendary Adventurers (Alice, Lanavaille, Yuzunamiki, Abenius), 6-member Front/Back parties, Dec 17 Monk patch, and Tavern invite codes.',
  },
  {
    id: 'g-generation-eternal',
    title: 'SD Gundam G Generation Eternal',
    titleJa: 'ジージェネエターナル',
    iconUrl: '/banners/games/g-generation-eternal-icon.webp',
    platform: 'Mobile App',
    href: '/g-generation-eternal',
    isInternal: true,
    wikiStatus: 'live',
    launchWindow: 'LIVE NOW',
    publisher: 'Bandai Namco',
    roadmapReason:
      'Active mecha gacha strategy wiki covering top 20 SSS/SS UR Mobile Suits (God Gundam, Barbatos Lupus Rex, Wing Zero EW, 00 Raiser, Todesritter), Master League S19 squads, and 500-Diamond invite codes.',
  },
  {
    id: 'fate-grand-order',
    title: 'Fate/Grand Order',
    titleJa: 'フェイト／グランドオーダー',
    iconUrl: '/banners/games/fate-grand-order-icon.webp',
    platform: 'Mobile App',
    href: '/fate-grand-order',
    isInternal: true,
    wikiStatus: 'live',
    launchWindow: 'LIVE NOW',
    publisher: 'Aniplex / LASENGLE',
    roadmapReason:
      'Complete 90++ Servant tier list (U-Olga Marie, Koyanskaya of Light, Oberon, Lord Logres, Castoria), 330-pull pity rules, Buster/Arts looping & Immortal stall systems, and Christmas 2026 banners.',
  },
  {
    id: 'arknights',
    title: 'Arknights',
    titleJa: 'アークナイツ',
    iconUrl: '/banners/games/arknights-icon.webp',
    platform: 'Mobile App',
    href: '/arknights',
    isInternal: true,
    wikiStatus: 'live',
    launchWindow: 'LIVE NOW',
    publisher: 'Yostar / Hypergryph',
    roadmapReason:
      'Active CC#5 tactical tower defense wiki featuring top 24 ★6 Operators (Kal’tsit Esperanta, Wang, SilverAsh Alter, Tragodia, Wiš’adel), 150/300/120 pity rules, and Generalist & Sui Siblings squads.',
  },
  {
    id: 'slime-isekai-memories',
    title: 'Slime: Isekai Memories',
    titleJa: '転生したらスライムだった件 魔王と竜の建国譚',
    iconUrl: '/banners/games/slime-isekai-memories-icon.webp',
    platform: 'Mobile App',
    href: '/slime-isekai-memories',
    isInternal: true,
    wikiStatus: 'live',
    launchWindow: 'LIVE NOW',
    publisher: 'BANDAI NAMCO / WFS',
    roadmapReason:
      'Demon Pirates On Stage! wiki covering top EX Battle & Protector units (Blood Luminous, Labyrinth Veldora, Pirate Carrera, Azure Rain), 5-min rerolls, 1+5 Soul Orb squads & active promo codes.',
  },
  {
    id: 'monster-strike',
    title: 'Monster Strike',
    titleJa: 'モンスターストライク',
    iconUrl: '/banners/games/monster-strike-icon.webp',
    platform: 'Mobile App',
    href: '/monster-strike',
    isInternal: true,
    wikiStatus: 'live',
    launchWindow: 'LIVE NOW',
    publisher: 'MIXI',
    roadmapReason:
      'Dual-axis Low/Mid vs. High-Difficulty SSS–B monster tier list (Rinne, Carmilla, Eris, Masamune, Neo), 12.0% ★5–6 Godfest rates, Web Shop Free ★6 Guaranteed Gacha & top Regular units.',
  },
  {
    id: 'puzzle-and-dragons',
    title: 'Puzzle & Dragons',
    titleJa: 'パズル＆ドラゴンズ',
    iconUrl: '/banners/games/puzzle-and-dragons-icon.webp',
    platform: 'Mobile App',
    href: '/puzzle-and-dragons',
    isInternal: true,
    wikiStatus: 'live',
    launchWindow: 'LIVE NOW',
    publisher: 'GungHo',
    roadmapReason:
      'Strongest Leaders & Subs tier list led by Magnard, Yuirin, Maomao & Jinshi, Trial Dark Kali & G Phoenix, 59.0% Super Godfest breakdown, Trump Kingdom rerolls & Coral Challenge teams.',
  },
  {
    id: 'pixel-heroes',
    title: 'Pixel Heroes',
    titleJa: 'ドット勇者',
    iconUrl: '/banners/games/pixel-heroes-icon.webp',
    platform: 'Mobile App',
    href: '/pixel-heroes',
    isInternal: true,
    wikiStatus: 'live',
    launchWindow: 'LIVE NOW',
    publisher: 'EFUN / HaoPlay',
    roadmapReason:
      'Primal, Supreme & Radiant SSS–A tier rankings (Seki, Cain & Luna, Wendy, Manti, Theodore, Natsu, Lucy), Sun/Moon Stargazing odds, 6 Formations & all 23 permanent Gift Codes.',
  },
  {
    id: 'shironeko-project',
    title: 'Shironeko Project',
    titleJa: '白猫プロジェクト',
    iconUrl: '/banners/games/shironeko-project-icon.webp',
    platform: 'Mobile App',
    href: '/shironeko-project',
    isInternal: true,
    wikiStatus: 'live',
    launchWindow: 'LIVE NOW',
    publisher: 'COLOPL',
    roadmapReason:
      'Top SSS–S NEW WORLD’S tier rankings (Ruushe, Vio, Rouge, Christmas 2026 Sierra/Nagi/Exelia, Overlord & Hololive collabs), Signature weapon pairings & 10+1 Stamp Card odds.',
  },
  {
    id: 'inazuma-cross',
    title: 'Inazuma Eleven Cross',
    titleJa: 'イナズマイレブンクロス',
    iconUrl: '/banners/games/inazuma-cross-icon.webp',
    platform: 'Mobile App',
    href: '/inazuma-cross',
    isInternal: true,
    wikiStatus: 'live',
    launchWindow: 'LIVE NOW',
    publisher: 'LEVEL5 / Aiming',
    roadmapReason:
      'Half-Anniversary SSS–S tier list (Kirino, Kino Aki, Gazel, Shuu, Haru, Hakuryuu), 10/10 Adult Endou & Sasanami formations, unlimited Story 2-1 redraws & 7,000 Dia Ball serial codes.',
  },
  {
    id: 'shinovi-nexus',
    title: 'Shinobi NEXUS: Senran Kagura',
    titleJa: 'シノビNEXUS',
    iconUrl: '/banners/games/shinovi-nexus-icon.webp',
    platform: 'Mobile / DMM PC',
    href: '/shinovi-nexus',
    isInternal: true,
    wikiStatus: 'live',
    launchWindow: 'LIVE NOW',
    publisher: 'Marvelous / HPG',
    roadmapReason:
      'All 27 ranked launch & China Dress cards (Kira, Sara, Kurumi, Benihime), +400% Guard-Break meta teams, 2-min Mobile Reroll + Infinite Tutorial Redraw & 3,000+ free Shinobi Souls.',
  },
  {
    id: 'kin-gtr',
    title: 'Kinnikuman: Gokutag Ranbu',
    titleJa: 'キン肉マン 極・タッグ乱舞',
    iconUrl: '/banners/games/kin-gtr-icon.webp',
    platform: 'Mobile App',
    href: '/kin-gtr',
    isInternal: true,
    wikiStatus: 'live',
    launchWindow: 'LIVE NOW',
    publisher: 'COPRO',
    roadmapReason:
      '2.5th Anniversary SSS–SS Chojin & Support tier lists (Zebra, Neptuneman, Akuma Shogun, The Man), Fated/Perfect/Devil 6-unit tag teams, 60-pull tutorial redraw & active Present Codes.',
  },
  {
    id: 'bang-dream-on',
    title: 'BanG Dream! Our Notes',
    titleJa: 'バンドリ！アワーノーツ',
    iconUrl: '/banners/games/bang-dream-on-icon.webp',
    platform: 'Mobile App',
    href: '/bang-dream-on',
    isInternal: true,
    wikiStatus: 'live',
    launchWindow: 'LIVE NOW',
    publisher: 'Bushiroad',
    roadmapReason:
      'Top 26 SSS–S member cards led by 155% PERFECT+ Halloween Taki & Winter Soyo, Ave Mujica & MyGO!!!!! band builds, 1-min 33-pull rerolls & Lumiere de Noel event coverage.',
  },
  {
    id: 'honkai-nexus-anima',
    title: 'Honkai: Nexus Anima',
    titleJa: '崩壊：ネクサスアニマ',
    iconUrl: '/banners/home/icons/portal_icon_122.webp',
    platform: 'Console / PC · Mobile',
    href: '/#strategy-wikis',
    isInternal: false,
    wikiStatus: 'next',
    launchWindow: 'Spring 2027',
    publisher: 'HoYoverse',
    roadmapReason:
      'Selected as Next Wiki for Spring 2027 (561+ votes). Built-in Anima tier list, synergy calculator & banner pity tracker queued for launch.',
  },
  {
    id: 'limit-zero-breakers',
    title: 'Limit Zero Breakers',
    titleJa: 'リミットゼロ ブレイカーズ',
    iconUrl: '/banners/home/icons/portal_icon_094.webp',
    platform: 'Console / PC · Mobile',
    href: '/#strategy-wikis',
    isInternal: false,
    wikiStatus: 'planned',
    launchWindow: '2026 Planned',
    publisher: 'VIC GAME STUDIOS / NCSoft',
    roadmapReason:
      'Cel-shaded anime boss-action RPG queued for character tier list, break-gauge guides, and fast reroll coverage.',
  },
  {
    id: 'tougen-anki-crimson-inferno',
    title: 'Tougen Anki: Crimson Inferno',
    titleJa: '桃源暗鬼 Crimson Inferno',
    iconUrl: '/banners/home/icons/portal_icon_132.png',
    platform: 'Mobile App',
    href: '/#strategy-wikis',
    isInternal: false,
    wikiStatus: 'planned',
    launchWindow: 'TBA',
    publisher: 'Com2uS',
    roadmapReason:
      'Anime IP turn-based 3D RPG (423+ votes) queued for Day-1 reroll rankings, starter SSR priorities & team building.',
  },
  {
    id: 'digimon-alysion',
    title: 'Digimon Alysion',
    titleJa: 'デジモンアリシオン',
    iconUrl: '/banners/home/icons/portal_icon_107.webp',
    platform: 'Mobile App',
    href: '/#strategy-wikis',
    isInternal: false,
    wikiStatus: 'planned',
    launchWindow: '2026 Planned',
    publisher: 'Bandai Namco',
    roadmapReason:
      'Competitive digital card game (361+ votes) queued for meta deck lists, card database & drafting guides.',
  },
  {
    id: 'fate-trigger-the-novita',
    title: 'Fate Trigger: The Novita',
    titleJa: '運命のトリガー: The Novita',
    iconUrl: '/banners/home/icons/portal_icon_133.png',
    platform: 'Console / PC · Mobile',
    href: '/#strategy-wikis',
    isInternal: false,
    wikiStatus: 'planned',
    launchWindow: 'TBA',
    publisher: 'Saroasis Studios / Level Infinite',
    roadmapReason:
      'UE5 anime hero tactical shooter queued for Awakener tier rankings, skill loadouts & weapon recoil meta.',
  },
  {
    id: 'petit-planet',
    title: 'Petit Planet',
    titleJa: 'プチプラネット',
    iconUrl: '/banners/home/icons/portal_icon_086.jpg',
    platform: 'Mobile App',
    href: '/#strategy-wikis',
    isInternal: false,
    wikiStatus: 'planned',
    launchWindow: 'Dec 4, 2026',
    publisher: 'HoYoverse',
    roadmapReason:
      'HoYoverse cozy planet simulation launching Dec 4, 2026 — queued for neighbor gifts, crafting recipes & collection tracker.',
  },
  {
    id: 'final-fantasy-xiv-mobile',
    title: 'Final Fantasy XIV Mobile',
    titleJa: 'ファイナルファンタジーXIV モバイル',
    iconUrl: '/banners/home/icons/portal_icon_144.jpg',
    platform: 'Mobile App',
    href: '/#strategy-wikis',
    isInternal: false,
    wikiStatus: 'planned',
    launchWindow: 'TBA',
    publisher: 'Lightspeed / SQUARE ENIX',
    roadmapReason:
      'Official mobile adaptation of FFXIV — planned job rotation guides, raid unlocks & crafting leveling paths.',
  },
  {
    id: 'sea-of-remnants',
    title: 'Sea of Remnants',
    titleJa: 'シー オブ レムナンツ',
    iconUrl: '/banners/home/icons/portal_icon_097.webp',
    platform: 'Console / PC · Mobile',
    href: '/#strategy-wikis',
    isInternal: false,
    wikiStatus: 'planned',
    launchWindow: '2026 Planned',
    publisher: 'Joker Studio',
    roadmapReason:
      'Oceanic adventure RPG by Identity V creators — queued for crewmates tier list & ship exploration routes.',
  },
  {
    id: 'ragnarok-online-3',
    title: 'Ragnarok Online 3',
    titleJa: 'ラグナロクオンライン３',
    iconUrl: '/banners/home/icons/portal_icon_145.webp',
    platform: 'Mobile App',
    href: '/#strategy-wikis',
    isInternal: false,
    wikiStatus: 'planned',
    launchWindow: 'TBA',
    publisher: 'Gravity / GungHo',
    roadmapReason:
      'Cross-platform MMORPG revival queued for class job trees, stat calculators & MVP boss drop tables.',
  },
  {
    id: 'terbis',
    title: 'TERBIS',
    titleJa: 'TERBIS（テルビス）',
    iconUrl: '/banners/home/icons/portal_icon_150.jpg',
    platform: 'Mobile App',
    href: '/#strategy-wikis',
    isInternal: false,
    wikiStatus: 'planned',
    launchWindow: 'TBA',
    publisher: 'Webzen',
    roadmapReason:
      '2D anime fantasy gacha RPG queued for reroll priority, elemental counters & character skill multipliers.',
  },
];

function matchUpcomingMetadata(
  title: string,
  upcomingGames: ReadonlyArray<HomeUpcomingGame>
): HomeUpcomingGame | undefined {
  const lower = title.toLowerCase();
  return upcomingGames.find(
    (g) =>
      g.title.toLowerCase() === lower ||
      lower.includes(g.title.toLowerCase()) ||
      g.title.toLowerCase().includes(lower)
  );
}

/**
 * Produces the canonical Ascalon Strategy Wiki & Expansion Roadmap catalog:
 * - Active live wikis (`wikiStatus: 'live'`): Star Savior, Silver Palace & ANANTA (Project Mugen)
 * - Next queued wiki (`wikiStatus: 'next'`): Azur Promilia
 * - Remaining items showcase high-traffic future wikis & tracked catalog titles cleanly (`wikiStatus: 'planned'`)
 */
export function buildCuratedStrategyWikiRoadmap(
  rawWikis: ReadonlyArray<HomeStrategyWiki>,
  upcomingGames: ReadonlyArray<HomeUpcomingGame>
): HomeStrategyWiki[] {
  const seenTitles = new Set<string>();
  const result: HomeStrategyWiki[] = [];

  for (const bp of PRIORITY_ROADMAP_BLUEPRINTS) {
    const upMatch = matchUpcomingMetadata(bp.title, upcomingGames);
    const launchWindow =
      bp.wikiStatus === 'live' ? bp.launchWindow : upMatch?.releaseDate || bp.launchWindow;
    const launchIso =
      bp.wikiStatus !== 'live' && upMatch
        ? parseUpcomingReleaseIso(upMatch.releaseDate, upMatch.status) ?? undefined
        : bp.id === 'silver-palace'
          ? '2026-12-14T00:00:00+09:00'
          : bp.id === 'ananta'
            ? '2027-01-15T00:00:00+09:00'
            : undefined;

    seenTitles.add(bp.title.toLowerCase());
    result.push({
      id: bp.id,
      href: bp.href,
      title: bp.title,
      titleJa: bp.titleJa,
      iconUrl: bp.iconUrl,
      platform: bp.platform,
      isInternal: bp.isInternal,
      wikiStatus: bp.wikiStatus,
      launchWindow,
      launchIso,
      publisher: upMatch?.publisher || bp.publisher,
      roadmapReason: bp.roadmapReason,
      baseVotes: upMatch?.votes ?? bp.baseVotes ?? 0,
    });
  }

  for (const w of rawWikis) {
    const key = w.title.toLowerCase();
    if (seenTitles.has(key)) continue;
    seenTitles.add(key);

    const upMatch = matchUpcomingMetadata(w.title, upcomingGames);
    const slugId =
      w.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '') || 'queued-game';

    const normalizedPlatform =
      /\b(mobile|ios|android|pocket)\b/i.test(w.title) && w.platform === 'Console / PC'
        ? 'Mobile App'
        : w.platform;

    result.push({
      id: slugId,
      href: '/#strategy-wikis',
      title: w.title,
      titleJa: w.titleJa,
      iconUrl: w.iconUrl,
      platform: normalizedPlatform,
      isInternal: false,
      wikiStatus: 'planned',
      launchWindow: upMatch?.releaseDate || 'Expansion Queue',
      launchIso: upMatch
        ? parseUpcomingReleaseIso(upMatch.releaseDate, upMatch.status) ?? undefined
        : undefined,
      publisher: upMatch?.publisher || 'Featured Franchise',
      roadmapReason: `${w.title} (${normalizedPlatform}) is tracked in the Ascalon expansion backlog. Reader votes accelerate full tier list & character database production.`,
      baseVotes: upMatch?.votes ?? 0,
    });
  }

  return result;
}
