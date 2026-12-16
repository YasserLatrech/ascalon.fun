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
  readonly className?: string;
}

export interface FooterColumn {
  readonly heading: string;
  readonly links: ReadonlyArray<FooterLinkItem>;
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
        thumbUrl: '/banners/portraits/endfield/akekuri.webp',
      },
      {
        title: 'Starter Reroll Guide & Target Pulls',
        href: '/arknights-endfield/reroll',
        thumbUrl: '/banners/portraits/endfield/arclight.webp',
      },
      {
        title: 'Weapons & Gear Equipment Catalog',
        href: '/arknights-endfield/weapons-gear',
        thumbUrl: '/banners/equipment/endfield/art-dictator.webp',
      },
      {
        title: 'Best Endgame Squad Formations',
        href: '/arknights-endfield/teams',
        thumbUrl: '/banners/portraits/endfield/alesh.webp',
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
        thumbUrl: '/banners/portraits/silver-palace/alf.webp',
      },
      {
        title: '100-Pity Gacha & Reroll Strategy',
        href: '/silver-palace/gacha-reroll',
        thumbUrl: '/banners/portraits/silver-palace/argos.webp',
      },
      {
        title: 'Motives & Equipment Database',
        href: '/silver-palace/weapons-gear',
        thumbUrl: '/banners/equipment/silver-palace/mystery-of-daydream.webp',
      },
      {
        title: 'Combat Mechanics & Team Builds',
        href: '/silver-palace/combat-guide',
        thumbUrl: '/banners/portraits/silver-palace/bentham.webp',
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
        thumbUrl: '/banners/portraits/nte-v2/akane-rin.webp',
      },
      {
        title: 'Arc Discs & Weapons Database',
        href: '/nte/weapons-gear',
        thumbUrl: '/banners/equipment/nte/astro-caller.webp',
      },
      {
        title: 'Best Elemental Team Comps',
        href: '/nte/teams',
        thumbUrl: '/banners/portraits/nte-v2/adler.webp',
      },
      {
        title: 'NTE Starter Reroll & Pull Guide',
        href: '/nte/reroll',
        thumbUrl: '/banners/equipment/nte/crimson-mirage.webp',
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
        thumbUrl: '/banners/portraits/azur-promilia/abby.webp',
      },
      {
        title: 'Anima & Kibo Companion Catalog',
        href: '/azur-promilia/anima-kibo',
        thumbUrl: '/banners/equipment/azur-promilia/ceresia.webp',
      },
      {
        title: 'Best Selector Picks & Reroll Guide',
        href: '/azur-promilia/selectors',
        thumbUrl: '/banners/portraits/azur-promilia/anais.webp',
      },
      {
        title: 'Recommended Party Formations',
        href: '/azur-promilia/teams',
        thumbUrl: '/banners/portraits/azur-promilia/casbel.webp',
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
        thumbUrl: '/banners/portraits/stella-sora/chitose.webp',
      },
      {
        title: 'Best Discs & Equipment Builds',
        href: '/stella-sora/discs',
        thumbUrl: '/banners/equipment/stella-sora/afternoon-rain.webp',
      },
      {
        title: 'Elemental Team Formations',
        href: '/stella-sora/teams',
        thumbUrl: '/banners/portraits/stella-sora/chixia.webp',
      },
      {
        title: 'Beginner Reroll & Strategy Guides',
        href: '/stella-sora/reroll',
        thumbUrl: '/banners/portraits/stella-sora/eleanor.webp',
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
        thumbUrl: '/banners/home/icons/portal_icon_026.webp',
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
    thumbUrl: '/banners/portraits/ananta/aileen.webp',
  },
  {
    title: 'Endfield AIC Factory & Automation Guide',
    href: '/arknights-endfield/aic-factory',
    thumbUrl: '/banners/games/endfield-hero.webp',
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

export const HOME_FOOTER_COLUMNS: ReadonlyArray<FooterColumn> = [
  {
    heading: 'Live Game Wikis',
    links: [
      { label: 'Endfield Hub', href: '/arknights-endfield', className: 'text-yellow-300 font-bold hover:underline' },
      { label: 'Endfield Tier List', href: '/arknights-endfield/tier-list', className: 'text-yellow-300 hover:underline' },
      { label: 'Silver Palace Hub', href: '/silver-palace', className: 'text-amber-300 font-bold hover:underline' },
      { label: 'Silver Palace Tier List', href: '/silver-palace/tier-list', className: 'text-amber-300 hover:underline' },
      { label: 'Silver Palace Gacha', href: '/silver-palace/gacha-reroll', className: 'text-amber-300 hover:underline' },
      { label: 'Silver Palace Combat', href: '/silver-palace/combat-guide', className: 'text-amber-300 hover:underline' },
      { label: 'NTE Hub', href: '/nte', className: 'text-purple-300 font-bold hover:underline' },
      { label: 'NTE Tier List', href: '/nte/tier-list', className: 'text-purple-300 hover:underline' },
      { label: 'NTE Codes', href: '/nte/codes', className: 'text-purple-300 hover:underline' },
      { label: 'Azur Promilia Hub', href: '/azur-promilia', className: 'text-teal-300 font-bold hover:underline' },
      { label: 'Azur Promilia Tier List', href: '/azur-promilia/tier-list', className: 'text-teal-300 hover:underline' },
      { label: 'Stella Sora Hub', href: '/stella-sora', className: 'text-rose-300 font-bold hover:underline' },
      { label: 'Stella Sora Tier List', href: '/stella-sora/tier-list', className: 'text-rose-300 hover:underline' },
      { label: 'Stella Sora Teams', href: '/stella-sora/teams', className: 'text-rose-300 hover:underline' },
      { label: 'ANANTA Hub', href: '/ananta', className: 'text-sky-300 font-bold hover:underline' },
      { label: 'ANANTA Characters', href: '/ananta/characters', className: 'text-sky-300 hover:underline' },
      { label: 'ANANTA No-Gacha', href: '/ananta/gameplay', className: 'text-sky-300 hover:underline' },
      { label: 'ANANTA PC Specs', href: '/ananta/pc-specs', className: 'text-sky-300 hover:underline' },
      { label: 'Star Savior Hub', href: '/starsavior', className: 'text-emerald-300 font-bold hover:underline' },
      { label: 'Blue Archive Hub', href: '/blue-archive', className: 'text-sky-300 font-bold hover:underline' },
      { label: 'Blue Archive Tier List', href: '/blue-archive/tier-list', className: 'text-sky-300 hover:underline' },
      { label: 'Wizardry Daphne Hub', href: '/wizardry-daphne', className: 'text-amber-300 font-bold hover:underline' },
      { label: 'Wizardry Tier List', href: '/wizardry-daphne/tier-list', className: 'text-amber-300 hover:underline' },
      { label: 'G Gen Eternal Hub', href: '/g-generation-eternal', className: 'text-blue-300 font-bold hover:underline' },
      { label: 'G Gen Eternal Tier List', href: '/g-generation-eternal/tier-list', className: 'text-blue-300 hover:underline' },
    ],
  },
  {
    heading: 'Star Savior Guides & Tools',
    links: [
      { label: 'PvE Tier List', href: '/starsavior/tier-list' },
      { label: 'Reroll Guide', href: '/starsavior/reroll' },
      { label: 'PvP Tier List', href: '/starsavior/guides/pvp-tier-list' },
      { label: '61 Characters', href: '/starsavior/characters' },
      { label: '85 Arcana', href: '/starsavior/arcana' },
      { label: 'Best SR Units', href: '/starsavior/guides/sr-characters' },
      { label: 'Best SR Arcana', href: '/starsavior/guides/sr-arcana' },
      { label: 'Coupon Codes', href: '/starsavior/guides/promo-codes' },
      { label: 'Dress Lacy (Dec 3)', href: '/starsavior/guides/dress-lacy-release-build' },
      { label: 'Cosmo Gate P8', href: '/starsavior/guides/cosmo-gate' },
      { label: 'Cube Palace', href: '/starsavior/guides/cube-palace' },
      { label: 'Rescue Journey Hard', href: '/starsavior/guides/rescue-journey-hard' },
      { label: 'Banner Pull Guide', href: '/starsavior/guides/which-gacha-to-pull' },
      { label: 'Event Checker', href: '/starsavior/guides/event-choice-checker' },
      { label: 'Gacha Rates', href: '/starsavior/guides/gacha-rates' },
      { label: 'Blessing Farming', href: '/starsavior/guides/blessing-farming' },
      { label: 'Lv.200 Stats', href: '/starsavior/guides/character-stats-list' },
      { label: 'Voice Actors (CV)', href: '/starsavior/guides/voice-actors' },
    ],
  },
  {
    heading: 'Star Savior Top Builds',
    links: [
      { label: 'All Star Savior Guides', href: '/starsavior/guides' },
      { label: 'Amora', href: '/starsavior/characters/amora' },
      { label: 'Witch of Favoritism', href: '/starsavior/characters/witch-of-favoritism' },
      { label: 'Guile', href: '/starsavior/characters/guile' },
      { label: 'Bride Carmen', href: '/starsavior/characters/bride-carmen' },
      { label: 'Maid Ceres', href: '/starsavior/characters/maid-ceres' },
      { label: 'Bunnygirl Charlotte', href: '/starsavior/characters/bunny-charles' },
      { label: 'Professor M', href: '/starsavior/characters/professor-m' },
      { label: 'Smile: Sunshine Cat', href: '/starsavior/characters/swimsuit-smile' },
      { label: 'Dress Asherah', href: '/starsavior/characters/dress-asherah' },
      { label: 'Dana', href: '/starsavior/characters/dana' },
    ],
  },
];
