import type { LiveGameCardProps } from '@/components/micro/LiveGameCard';

export interface HomeNavLink {
  readonly label: string;
  readonly href: string;
  readonly isRoute?: boolean;
  readonly active?: boolean;
}

export interface SidebarGuideArticle {
  readonly title: string;
  readonly href: string;
  readonly thumbUrl: string;
}

export interface SidebarPickupGroup {
  readonly game: string;
  readonly hubHref: string;
  readonly bannerUrl: string;
  readonly articles: ReadonlyArray<SidebarGuideArticle>;
}

export interface FooterLinkItem {
  readonly label: string;
  readonly href: string;
}

export const HOME_NAV_LINKS: ReadonlyArray<HomeNavLink> = [
  { label: 'TOP', href: '#top', active: true },
  { label: 'Strategy Wikis', href: '#strategy-wikis' },
  { label: 'Release Calendar', href: '#upcoming-calendar' },
  { label: 'App Rankings', href: '#appstore-rankings' },
  { label: 'Top Games', href: '#recommended-ranking' },
  { label: 'Endfield', href: '/arknights-endfield', isRoute: true },
  { label: 'Silver Palace', href: '/silver-palace', isRoute: true },
  { label: 'NTE', href: '/nte', isRoute: true },
  { label: 'Azur Promilia', href: '/azur-promilia', isRoute: true },
  { label: 'Star Savior', href: '/starsavior', isRoute: true },
];

/**
 * LOCKED TOP 5 HEADER CAROUSEL SLUGS — DO NOT MODIFY UNLESS EXPLICITLY REQUESTED BY USER.
 * Keeps the top hero carousel stable at exactly 5 featured gacha games regardless of how many
 * additional strategy wikis are added to the portal below.
 */
export const LOCKED_TOP_5_CAROUSEL_HREFS: ReadonlyArray<string> = [
  '/arknights-endfield',
  '/silver-palace',
  '/nte',
  '/azur-promilia',
  '/starsavior',
];

export const LIVE_WIKI_GAMES: ReadonlyArray<LiveGameCardProps> = [
  {
    title: 'Arknights: Endfield',
    href: '/arknights-endfield',
    bannerUrl: '/banners/games/endfield-card-16x9.webp',
    objectPosition: 'object-[50%_20%]',
    iconUrl: '/banners/home/icons/portal_icon_012.jpeg',
    links: [
      { label: 'Tier List', href: '/arknights-endfield/tier-list' },
      { label: 'Reroll', href: '/arknights-endfield/reroll' },
      { label: 'Teams', href: '/arknights-endfield/teams' },
      { label: 'Codes', href: '/arknights-endfield/codes' },
    ],
  },
  {
    title: 'Silver Palace',
    href: '/silver-palace',
    bannerUrl: '/banners/games/silver-palace-hero-detective.jpg',
    objectPosition: 'object-[50%_20%]',
    iconUrl: '/banners/home/icons/portal_icon_087.webp',
    links: [
      { label: 'Tier List', href: '/silver-palace/tier-list' },
      { label: 'Characters', href: '/silver-palace/characters' },
      { label: 'Motives', href: '/silver-palace/weapons-gear' },
      { label: 'Codes', href: '/silver-palace/codes' },
    ],
  },
  {
    title: 'NTE (Neverness to Everness)',
    href: '/nte',
    bannerUrl: '/banners/games/nte-official-en.webp',
    objectPosition: 'object-center',
    iconUrl: '/banners/home/icons/portal_icon_037.webp',
    links: [
      { label: 'Tier List', href: '/nte/tier-list' },
      { label: 'Arc Discs', href: '/nte/weapons-gear' },
      { label: 'Teams', href: '/nte/teams' },
      { label: 'Codes', href: '/nte/codes' },
    ],
  },
  {
    title: 'Azur Promilia',
    href: '/azur-promilia',
    bannerUrl: '/banners/games/azur-promilia-official.webp',
    objectPosition: 'object-[28%_center]',
    iconUrl: '/banners/home/icons/portal_icon_080.webp',
    links: [
      { label: 'Tier List', href: '/azur-promilia/tier-list' },
      { label: 'Anima & Kibo', href: '/azur-promilia/anima-kibo' },
      { label: 'Teams', href: '/azur-promilia/teams' },
      { label: 'Codes', href: '/azur-promilia/codes' },
    ],
  },
  {
    title: 'Stella Sora',
    href: '/stella-sora',
    bannerUrl: '/banners/games/stella-sora-official.webp',
    objectPosition: 'object-center',
    iconUrl: '/banners/home/icons/portal_icon_041.webp',
    links: [
      { label: 'Tier List', href: '/stella-sora/tier-list' },
      { label: 'Discs', href: '/stella-sora/discs' },
      { label: 'Teams', href: '/stella-sora/teams' },
      { label: 'Codes', href: '/stella-sora/codes' },
    ],
  },
  {
    title: 'Star Savior',
    href: '/starsavior',
    bannerUrl: '/banners/starsavior/eyecatch/gameinfo_01.webp',
    objectPosition: 'object-top',
    iconUrl: '/banners/home/icons/portal_icon_026.webp',
    links: [
      { label: 'Tier List', href: '/starsavior/tier-list' },
      { label: 'Reroll', href: '/starsavior/reroll' },
      { label: 'Characters', href: '/starsavior/characters' },
      { label: 'Codes', href: '/starsavior/guides/promo-codes' },
    ],
  },
  {
    title: 'ANANTA',
    href: '/ananta',
    bannerUrl: '/banners/games/ananta-official-en.webp',
    objectPosition: 'object-[55%_25%]',
    iconUrl: '/banners/home/icons/portal_icon_116.webp',
    links: [
      { label: 'Characters', href: '/ananta/characters' },
      { label: 'Gear', href: '/ananta/weapons-gear' },
      { label: 'Teams', href: '/ananta/teams' },
      { label: 'PC Specs', href: '/ananta/pc-specs' },
    ],
  },
  {
    title: 'Blue Archive',
    href: '/blue-archive',
    bannerUrl: '/banners/games/blue-archive-card.webp',
    objectPosition: 'object-center',
    iconUrl: '/banners/games/blue-archive-icon.webp',
    links: [
      { label: 'Tier List', href: '/blue-archive/tier-list' },
      { label: 'Reroll', href: '/blue-archive/reroll' },
      { label: 'Students', href: '/blue-archive/characters' },
      { label: 'Teams', href: '/blue-archive/teams' },
    ],
  },
  {
    title: 'Wizardry Variants Daphne',
    href: '/wizardry-daphne',
    bannerUrl: '/banners/menu/wizardry-daphne/tier-list.webp',
    objectPosition: 'object-center',
    iconUrl: '/banners/games/wizardry-daphne-icon.webp',
    links: [
      { label: 'Tier List', href: '/wizardry-daphne/tier-list' },
      { label: 'Reroll', href: '/wizardry-daphne/reroll' },
      { label: 'Parties', href: '/wizardry-daphne/teams' },
      { label: 'Codes', href: '/wizardry-daphne/codes' },
    ],
  },
  {
    title: 'SD Gundam G Gen Eternal',
    href: '/g-generation-eternal',
    bannerUrl: '/banners/menu/g-generation-eternal/tier-list.webp',
    objectPosition: 'object-center',
    iconUrl: '/banners/games/g-generation-eternal-icon.webp',
    links: [
      { label: 'Tier List', href: '/g-generation-eternal/tier-list' },
      { label: 'Reroll', href: '/g-generation-eternal/reroll' },
      { label: 'Squads', href: '/g-generation-eternal/teams' },
      { label: 'Codes', href: '/g-generation-eternal/codes' },
    ],
  },
  {
    title: 'Fate/Grand Order',
    href: '/fate-grand-order',
    bannerUrl: '/banners/menu/fate-grand-order/tier-list.webp',
    objectPosition: 'object-center',
    iconUrl: '/banners/games/fate-grand-order-icon.webp',
    links: [
      { label: 'Tier List', href: '/fate-grand-order/tier-list' },
      { label: 'Reroll', href: '/fate-grand-order/reroll' },
      { label: 'Servants', href: '/fate-grand-order/characters' },
      { label: 'Teams', href: '/fate-grand-order/teams' },
    ],
  },
  {
    title: 'Arknights',
    href: '/arknights',
    bannerUrl: '/banners/menu/arknights/tier-list.webp',
    objectPosition: 'object-center',
    iconUrl: '/banners/games/arknights-icon.webp',
    links: [
      { label: 'Tier List', href: '/arknights/tier-list' },
      { label: 'Reroll', href: '/arknights/reroll' },
      { label: 'Operators', href: '/arknights/characters' },
      { label: 'Squads', href: '/arknights/teams' },
    ],
  },
  {
    title: 'Slime: Isekai Memories',
    href: '/slime-isekai-memories',
    bannerUrl: '/banners/menu/slime-isekai-memories/tier-list.webp',
    objectPosition: 'object-center',
    iconUrl: '/banners/games/slime-isekai-memories-icon.webp',
    links: [
      { label: 'Tier List', href: '/slime-isekai-memories/tier-list' },
      { label: 'Reroll', href: '/slime-isekai-memories/reroll' },
      { label: 'Squads', href: '/slime-isekai-memories/teams' },
      { label: 'Codes', href: '/slime-isekai-memories/codes' },
    ],
  },
  {
    title: 'Monster Strike',
    href: '/monster-strike',
    bannerUrl: '/banners/menu/monster-strike/tier-list.webp',
    objectPosition: 'object-center',
    iconUrl: '/banners/games/monster-strike-icon.webp',
    links: [
      { label: 'Tier List', href: '/monster-strike/tier-list' },
      { label: 'Godfest', href: '/monster-strike/reroll' },
      { label: 'Squads', href: '/monster-strike/teams' },
      { label: 'Free ★6', href: '/monster-strike/codes' },
    ],
  },
  {
    title: 'Puzzle & Dragons',
    href: '/puzzle-and-dragons',
    bannerUrl: '/banners/menu/puzzle-and-dragons/tier-list.webp',
    objectPosition: 'object-center',
    iconUrl: '/banners/games/puzzle-and-dragons-icon.webp',
    links: [
      { label: 'Tier List', href: '/puzzle-and-dragons/tier-list' },
      { label: 'Reroll', href: '/puzzle-and-dragons/reroll' },
      { label: 'Teams', href: '/puzzle-and-dragons/teams' },
      { label: 'Present', href: '/puzzle-and-dragons/codes' },
    ],
  },
  {
    title: 'Pixel Heroes',
    href: '/pixel-heroes',
    bannerUrl: '/banners/menu/pixel-heroes/tier-list.webp',
    objectPosition: 'object-center',
    iconUrl: '/banners/games/pixel-heroes-icon.webp',
    links: [
      { label: 'Tier List', href: '/pixel-heroes/tier-list' },
      { label: 'Stargate', href: '/pixel-heroes/reroll' },
      { label: 'Formations', href: '/pixel-heroes/teams' },
      { label: 'Codes', href: '/pixel-heroes/codes' },
    ],
  },
  {
    title: 'Shironeko Project',
    href: '/shironeko-project',
    bannerUrl: '/banners/menu/shironeko-project/tier-list.webp',
    objectPosition: 'object-center',
    iconUrl: '/banners/games/shironeko-project-icon.webp',
    links: [
      { label: 'Tier List', href: '/shironeko-project/tier-list' },
      { label: 'Reroll', href: '/shironeko-project/reroll' },
      { label: 'Weapons', href: '/shironeko-project/teams' },
      { label: 'Jewels', href: '/shironeko-project/codes' },
    ],
  },
  {
    title: 'Inazuma Eleven Cross',
    href: '/inazuma-cross',
    bannerUrl: '/banners/menu/inazuma-cross/tier-list.webp',
    objectPosition: 'object-center',
    iconUrl: '/banners/games/inazuma-cross-icon.webp',
    links: [
      { label: 'Tier List', href: '/inazuma-cross/tier-list' },
      { label: 'Reroll', href: '/inazuma-cross/reroll' },
      { label: 'Teams', href: '/inazuma-cross/teams' },
      { label: 'Codes', href: '/inazuma-cross/codes' },
    ],
  },
  {
    title: 'Shinobi NEXUS',
    href: '/shinovi-nexus',
    bannerUrl: '/banners/menu/shinovi-nexus/tier-list.webp',
    objectPosition: 'object-center',
    iconUrl: '/banners/games/shinovi-nexus-icon.webp',
    links: [
      { label: 'Tier List', href: '/shinovi-nexus/tier-list' },
      { label: 'Reroll', href: '/shinovi-nexus/reroll' },
      { label: 'Teams', href: '/shinovi-nexus/teams' },
      { label: 'Gifts', href: '/shinovi-nexus/codes' },
    ],
  },
  {
    title: 'Kinnikuman: Tag Brawl',
    href: '/kin-gtr',
    bannerUrl: '/banners/menu/kin-gtr/tier-list.webp',
    objectPosition: 'object-center',
    iconUrl: '/banners/games/kin-gtr-icon.webp',
    links: [
      { label: 'Tier List', href: '/kin-gtr/tier-list' },
      { label: 'Reroll', href: '/kin-gtr/reroll' },
      { label: 'Teams', href: '/kin-gtr/teams' },
      { label: 'Codes', href: '/kin-gtr/codes' },
    ],
  },
  {
    title: 'BanG Dream! Our Notes',
    href: '/bang-dream-on',
    bannerUrl: '/banners/menu/bang-dream-on/tier-list.webp',
    objectPosition: 'object-center',
    iconUrl: '/banners/games/bang-dream-on-icon.webp',
    links: [
      { label: 'Tier List', href: '/bang-dream-on/tier-list' },
      { label: 'Reroll', href: '/bang-dream-on/reroll' },
      { label: 'Teams', href: '/bang-dream-on/teams' },
      { label: 'Codes', href: '/bang-dream-on/codes' },
    ],
  },
];

export const FEATURED_TOP_5_CAROUSEL_GAMES: ReadonlyArray<LiveGameCardProps> =
  LOCKED_TOP_5_CAROUSEL_HREFS.map((href) =>
    LIVE_WIKI_GAMES.find((g) => g.href === href)
  ).filter((g): g is LiveGameCardProps => Boolean(g));

export const SIDEBAR_PICKUP_GUIDES: ReadonlyArray<SidebarPickupGroup> = [
  {
    game: 'Arknights: Endfield',
    hubHref: '/arknights-endfield',
    bannerUrl: '/banners/games/endfield-hero.webp',
    articles: [
      {
        title: 'Endfield Operator Tier List (36 Units)',
        href: '/arknights-endfield/tier-list',
        thumbUrl: '/banners/menu/endfield/tier-list.webp',
      },
      {
        title: 'Starter Reroll Guide & Target Pulls',
        href: '/arknights-endfield/reroll',
        thumbUrl: '/banners/menu/endfield/reroll.webp',
      },
      {
        title: 'Weapons & Gear Equipment Catalog',
        href: '/arknights-endfield/weapons-gear',
        thumbUrl: '/banners/menu/endfield/weapons-gear.webp',
      },
      {
        title: 'Best Endgame Squad Formations',
        href: '/arknights-endfield/teams',
        thumbUrl: '/banners/menu/endfield/teams.webp',
      },
    ],
  },
  {
    game: 'Silver Palace',
    hubHref: '/silver-palace',
    bannerUrl: '/banners/games/silver-palace-wiki-hero.webp',
    articles: [
      {
        title: 'Silver Palace Character Tier List',
        href: '/silver-palace/tier-list',
        thumbUrl: '/banners/menu/silver-palace/tier-list.webp',
      },
      {
        title: '100-Pity Gacha & Reroll Strategy',
        href: '/silver-palace/gacha-reroll',
        thumbUrl: '/banners/menu/silver-palace/gacha-reroll.webp',
      },
      {
        title: 'Motives & Equipment Database',
        href: '/silver-palace/weapons-gear',
        thumbUrl: '/banners/menu/silver-palace/weapons-gear.webp',
      },
      {
        title: 'Combat Mechanics & Team Builds',
        href: '/silver-palace/combat-guide',
        thumbUrl: '/banners/menu/silver-palace/combat-guide.webp',
      },
    ],
  },
  {
    game: 'NTE (Neverness to Everness)',
    hubHref: '/nte',
    bannerUrl: '/banners/games/nte-wiki-hero.webp',
    articles: [
      {
        title: 'NTE Esper Tier List (Ver 1.4 Meta)',
        href: '/nte/tier-list',
        thumbUrl: '/banners/menu/nte/tier-list.webp',
      },
      {
        title: 'Arc Discs & Weapons Database',
        href: '/nte/weapons-gear',
        thumbUrl: '/banners/menu/nte/weapons-gear.webp',
      },
      {
        title: 'Best Elemental Team Comps',
        href: '/nte/teams',
        thumbUrl: '/banners/menu/nte/teams.webp',
      },
      {
        title: 'NTE Starter Reroll & Pull Guide',
        href: '/nte/reroll',
        thumbUrl: '/banners/menu/nte/reroll.webp',
      },
    ],
  },
  {
    game: 'Azur Promilia',
    hubHref: '/azur-promilia',
    bannerUrl: '/banners/games/azur-promilia-wiki-hero.webp',
    articles: [
      {
        title: 'Azur Promilia Character Tier List',
        href: '/azur-promilia/tier-list',
        thumbUrl: '/banners/menu/azur-promilia/tier-list.webp',
      },
      {
        title: 'Anima & Kibo Companion Catalog',
        href: '/azur-promilia/anima-kibo',
        thumbUrl: '/banners/menu/azur-promilia/anima-kibo.webp',
      },
      {
        title: 'Best Selector Picks & Reroll Guide',
        href: '/azur-promilia/selectors',
        thumbUrl: '/banners/menu/azur-promilia/selectors.webp',
      },
      {
        title: 'Recommended Party Formations',
        href: '/azur-promilia/teams',
        thumbUrl: '/banners/menu/azur-promilia/teams.webp',
      },
    ],
  },
  {
    game: 'Stella Sora',
    hubHref: '/stella-sora',
    bannerUrl: '/banners/games/stella-sora-wiki-hero.webp',
    articles: [
      {
        title: 'Stella Sora Trekker Tier List',
        href: '/stella-sora/tier-list',
        thumbUrl: '/banners/menu/stella-sora/tier-list.webp',
      },
      {
        title: 'Best Discs & Equipment Builds',
        href: '/stella-sora/discs',
        thumbUrl: '/banners/menu/stella-sora/discs.webp',
      },
      {
        title: 'Elemental Team Formations',
        href: '/stella-sora/teams',
        thumbUrl: '/banners/menu/stella-sora/teams.webp',
      },
      {
        title: 'Beginner Reroll & Strategy Guides',
        href: '/stella-sora/reroll',
        thumbUrl: '/banners/menu/stella-sora/reroll.webp',
      },
    ],
  },
  {
    game: 'Star Savior',
    hubHref: '/starsavior',
    bannerUrl: '/banners/games/starsavior-wiki-hero.webp',
    articles: [
      {
        title: 'Star Savior PvE Tier List (59 Units)',
        href: '/starsavior/tier-list',
        thumbUrl: '/banners/starsavior/eyecatch/gameinfo_02.webp',
      },
      {
        title: 'PvP Arena Tier List & Meta',
        href: '/starsavior/guides/pvp-tier-list',
        thumbUrl: '/banners/starsavior/eyecatch/gameinfo_03.webp',
      },
      {
        title: '85 Arcana Tier List & Builds',
        href: '/starsavior/arcana',
        thumbUrl: '/banners/starsavior/eyecatch/golden_fantasia.webp',
      },
      {
        title: 'Cube Palace & Cosmo Gate P8 Guide',
        href: '/starsavior/guides/cube-palace',
        thumbUrl: '/banners/starsavior/eyecatch/gameinfo_01.webp',
      },
    ],
  },
];

export const SIDEBAR_HIGHLIGHT_GUIDES: ReadonlyArray<SidebarGuideArticle> = [
  {
    title: 'ANANTA Full Character Roster & No-Gacha Guide',
    href: '/ananta/characters',
    thumbUrl: '/banners/games/ananta-official-en.webp',
  },
  {
    title: 'ANANTA Weapons, Gear & PC Specs',
    href: '/ananta/weapons-gear',
    thumbUrl: '/banners/games/ananta-4.webp',
  },
  {
    title: 'Endfield AIC Factory & Automation Guide',
    href: '/arknights-endfield/aic-factory',
    thumbUrl: '/banners/menu/endfield/aic-factory.webp',
  },
  {
    title: 'Star Savior Dress Lacy Build & Banner Guide',
    href: '/starsavior/guides/dress-lacy-release-build',
    thumbUrl: '/banners/starsavior/eyecatch/gameinfo_01.webp',
  },
  {
    title: 'Silver Palace Redeem Codes & Launch Rewards',
    href: '/silver-palace/codes',
    thumbUrl: '/banners/games/silver-palace-hero-detective.jpg',
  },
];

export const UPCOMING_WINDOWS = [
  'ALL',
  'November 2026',
  'December 2026',
  'Within 2026',
  'January 2027',
  'February 2027',
  'Within 2027',
  'Within 2029',
  'TBA',
] as const;

export const HOME_FOOTER_LINKS: ReadonlyArray<FooterLinkItem> = [
  { label: 'Portal Top', href: '/' },
  { label: 'Strategy Wikis', href: '/#strategy-wikis' },
  { label: 'Release Calendar', href: '/#upcoming-calendar' },
  { label: 'App Rankings', href: '/#appstore-rankings' },
  { label: 'About & Policy', href: '/about' },
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Terms of Use', href: '/terms' },
  { label: 'Sitemap', href: '/sitemap.xml' },
  { label: 'RSS Feed', href: '/feed.xml' },
];
