export interface SidebarCharacterEntry {
  readonly name: string;
  readonly href: string;
  readonly portraitUrl: string;
}

export interface SidebarPopularArticle {
  readonly title: string;
  readonly href: string;
  readonly thumbUrl: string;
}

export interface SidebarQuickLink {
  readonly label: string;
  readonly href: string;
}

export interface WikiSidebarMetadata {
  readonly bannerUrl: string;
  readonly bannerObjectPosition: string;
  readonly featuredCharacters: ReadonlyArray<SidebarCharacterEntry>;
  readonly featuredEquipment: ReadonlyArray<SidebarQuickLink>;
  readonly quickGuides: ReadonlyArray<SidebarQuickLink>;
  readonly popularArticles: ReadonlyArray<SidebarPopularArticle>;
  readonly latestUpdates: ReadonlyArray<SidebarPopularArticle>;
}

export const ALL_LIVE_WIKI_ICONS: ReadonlyArray<{
  readonly slug: string;
  readonly name: string;
  readonly href: string;
  readonly iconUrl: string;
}> = [
  {
    slug: 'arknights-endfield',
    name: 'Endfield',
    href: '/arknights-endfield',
    iconUrl: '/banners/home/icons/portal_icon_012.jpeg',
  },
  {
    slug: 'silver-palace',
    name: 'Silver Palace',
    href: '/silver-palace',
    iconUrl: '/banners/home/icons/portal_icon_087.webp',
  },
  {
    slug: 'azur-promilia',
    name: 'Azur Promilia',
    href: '/azur-promilia',
    iconUrl: '/banners/home/icons/portal_icon_080.webp',
  },
  {
    slug: 'nte',
    name: 'NTE',
    href: '/nte',
    iconUrl: '/banners/home/icons/portal_icon_037.webp',
  },
  {
    slug: 'stella-sora',
    name: 'Stella Sora',
    href: '/stella-sora',
    iconUrl: '/banners/home/icons/portal_icon_041.webp',
  },
  {
    slug: 'ananta',
    name: 'ANANTA',
    href: '/ananta',
    iconUrl: '/banners/home/icons/portal_icon_116.webp',
  },
  {
    slug: 'starsavior',
    name: 'Star Savior',
    href: '/starsavior',
    iconUrl: '/banners/home/icons/portal_icon_026.webp',
  },
];

export const WIKI_SIDEBAR_METADATA: Record<string, WikiSidebarMetadata> = {
  'arknights-endfield': {
    bannerUrl: '/banners/games/endfield-hero.webp',
    bannerObjectPosition: 'object-[50%_20%]',
    featuredCharacters: [
      { name: 'Su', href: '/arknights-endfield/operators/su', portraitUrl: '/banners/portraits/endfield/su.webp' },
      { name: 'Lino', href: '/arknights-endfield/operators/lino', portraitUrl: '/banners/portraits/endfield/lino.webp' },
      { name: 'Okugi', href: '/arknights-endfield/operators/okugi', portraitUrl: '/banners/portraits/endfield/okugi.webp' },
      { name: 'Minho', href: '/arknights-endfield/operators/minho', portraitUrl: '/banners/portraits/endfield/minho.webp' },
      { name: 'Gilberta', href: '/arknights-endfield/operators/gilberta', portraitUrl: '/banners/portraits/endfield/gilberta.webp' },
    ],
    featuredEquipment: [
      { label: 'Thermite Cutter', href: '/arknights-endfield/weapons-gear#thermite-cutter' },
      { label: 'Clavenger', href: '/arknights-endfield/weapons-gear#clavenger' },
      { label: 'Flameforge', href: '/arknights-endfield/weapons-gear#flameforge' },
      { label: 'Art Dictator', href: '/arknights-endfield/weapons-gear#art-dictator' },
    ],
    quickGuides: [
      { label: 'Ver 1.7 Special Scouts', href: '/arknights-endfield/reroll#gacha-schedule' },
      { label: '120-Pull Pity Breakdown', href: '/arknights-endfield/reroll#pity-rates' },
      { label: 'Factory Construction Route', href: '/arknights-endfield/guides#camp-construction-guide' },
      { label: 'Essence Substat Farming', href: '/arknights-endfield/guides#essence-substat-farming' },
    ],
    popularArticles: [
      {
        title: 'Strongest Operator Tier List (36 Ranked)',
        href: '/arknights-endfield/tier-list',
        thumbUrl: '/banners/menu/endfield/tier-list.webp',
      },
      {
        title: 'Gacha Schedule, Special Scouts & Reroll Priority',
        href: '/arknights-endfield/reroll',
        thumbUrl: '/banners/menu/endfield/reroll.webp',
      },
      {
        title: 'Best 4★/5★/6★ Weapons & Armor Sets',
        href: '/arknights-endfield/weapons-gear',
        thumbUrl: '/banners/menu/endfield/weapons-gear.webp',
      },
      {
        title: 'Best Team Formations & Arts Synergies',
        href: '/arknights-endfield/teams',
        thumbUrl: '/banners/menu/endfield/teams.webp',
      },
      {
        title: 'AIC Factory Automation & Blueprint Guide',
        href: '/arknights-endfield/aic-factory',
        thumbUrl: '/banners/menu/endfield/aic-factory.webp',
      },
    ],
    latestUpdates: [
      {
        title: 'Su Build Guide: Best Weapons, Gear & Teams',
        href: '/arknights-endfield/operators/su',
        thumbUrl: '/banners/portraits/endfield/su.webp',
      },
      {
        title: 'Gilberta Special Scout & Support Build',
        href: '/arknights-endfield/operators/gilberta',
        thumbUrl: '/banners/portraits/endfield/gilberta.webp',
      },
      {
        title: 'Recommended Valley Blueprints & Final Layouts',
        href: '/arknights-endfield/guides#recommended-blueprints',
        thumbUrl: '/banners/portraits/endfield/okugi.webp',
      },
      {
        title: 'Ver 1.7 Active Redeem Codes & Oroberyl Drops',
        href: '/arknights-endfield/codes',
        thumbUrl: '/banners/portraits/endfield/minho.webp',
      },
    ],
  },
  'silver-palace': {
    bannerUrl: '/banners/games/silver-palace-wiki-hero.webp',
    bannerObjectPosition: 'object-[50%_20%]',
    featuredCharacters: [
      { name: 'Cinderella', href: '/silver-palace/characters/cinderella', portraitUrl: '/banners/portraits/silver-palace/cinderella.webp' },
      { name: 'Gratia', href: '/silver-palace/characters/gratia', portraitUrl: '/banners/portraits/silver-palace/gratia.webp' },
      { name: 'Tinsley', href: '/silver-palace/characters/tinsley', portraitUrl: '/banners/portraits/silver-palace/tinsley.webp' },
      { name: 'The Detective', href: '/silver-palace/characters/the-detective', portraitUrl: '/banners/portraits/silver-palace/the-detective.webp' },
      { name: 'Rex', href: '/silver-palace/characters/rex', portraitUrl: '/banners/portraits/silver-palace/rex.webp' },
    ],
    featuredEquipment: [
      { label: 'Mystery of Flame in Stone', href: '/silver-palace/weapons-gear#mystery-of-flame-in-stone' },
      { label: 'Mystery of Chivalry', href: '/silver-palace/weapons-gear#mystery-of-chivalry' },
      { label: 'Mystery of Daydream', href: '/silver-palace/weapons-gear#mystery-of-daydream' },
      { label: 'Mystery of Order & Punishment', href: '/silver-palace/weapons-gear#mystery-of-order-and-punishment' },
    ],
    quickGuides: [
      { label: '100-Pull No-50/50 Pity Rules', href: '/silver-palace/gacha-reroll#pity-rates' },
      { label: 'Day-1 Reroll Stopping Line', href: '/silver-palace/gacha-reroll#reroll-tier-list' },
      { label: 'Act 1 Scene 2 Roadmap', href: '/silver-palace/guides#day1-progression-roadmap' },
      { label: 'Reactor Execution Break Loop', href: '/silver-palace/guides#reactor-resonance-break' },
    ],
    popularArticles: [
      {
        title: 'Silver Palace SS–A Launch Tier List',
        href: '/silver-palace/tier-list',
        thumbUrl: '/banners/menu/silver-palace/tier-list.webp',
      },
      {
        title: 'Revelations 100-Pull Pity & No-50/50 Reroll Guide',
        href: '/silver-palace/gacha-reroll',
        thumbUrl: '/banners/menu/silver-palace/gacha-reroll.webp',
      },
      {
        title: 'Signature 5★ Motives & Armor Sets Catalog',
        href: '/silver-palace/weapons-gear',
        thumbUrl: '/banners/menu/silver-palace/weapons-gear.webp',
      },
      {
        title: 'Tactical Assault & Toughness Break Combat Guide',
        href: '/silver-palace/combat-guide',
        thumbUrl: '/banners/menu/silver-palace/combat-guide.webp',
      },
      {
        title: 'Dec 14 Active Launch Codes & Crystal Rewards',
        href: '/silver-palace/codes',
        thumbUrl: '/banners/equipment/silver-palace/mystery-of-hidden-gears.webp',
      },
    ],
    latestUpdates: [
      {
        title: 'Cinderella T0 Ignis Build, Motives & Teams',
        href: '/silver-palace/characters/cinderella',
        thumbUrl: '/banners/portraits/silver-palace/cinderella.webp',
      },
      {
        title: 'Ignis Quenched Hypercarry Launch Team Comp',
        href: '/silver-palace/teams#ignis-quenched-hypercarry',
        thumbUrl: '/banners/portraits/silver-palace/cordelia.webp',
      },
      {
        title: 'Gratia Shield & Energy Support Build',
        href: '/silver-palace/characters/gratia',
        thumbUrl: '/banners/portraits/silver-palace/gratia.webp',
      },
      {
        title: 'Fixed Gold Reactor Gear Slots Explained',
        href: '/silver-palace/guides#motive-weapons-substats',
        thumbUrl: '/banners/equipment/silver-palace/mystery-of-daydream.webp',
      },
    ],
  },
  'azur-promilia': {
    bannerUrl: '/banners/games/azur-promilia-wiki-hero.webp',
    bannerObjectPosition: 'object-[32%_center]',
    featuredCharacters: [
      { name: 'Tushan Xiaoyu', href: '/azur-promilia/characters/tushan-xiaoyu', portraitUrl: '/banners/portraits/azur-promilia/tushan-xiaoyu.webp' },
      { name: 'Protagonist', href: '/azur-promilia/characters/protagonist', portraitUrl: '/banners/portraits/azur-promilia/protagonist.webp' },
      { name: 'Rubina', href: '/azur-promilia/characters/rubina', portraitUrl: '/banners/portraits/azur-promilia/rubina.webp' },
      { name: 'Shalle', href: '/azur-promilia/characters/shalle', portraitUrl: '/banners/portraits/azur-promilia/shalle.webp' },
      { name: 'Maple', href: '/azur-promilia/characters/maple', portraitUrl: '/banners/portraits/azur-promilia/maple.webp' },
    ],
    featuredEquipment: [
      { label: 'Secret Ritual Under the Moon', href: '/azur-promilia/anima-kibo#secret-ritual-under-the-moon' },
      { label: 'Kitchen Secret', href: '/azur-promilia/anima-kibo#kitchen-secret' },
      { label: "Hero's Protection Sigil", href: '/azur-promilia/anima-kibo#heros-protection' },
      { label: 'Sunstrike Ring Sigil', href: '/azur-promilia/anima-kibo#sunstrike-ring' },
    ],
    quickGuides: [
      { label: 'Observations Pity Ceilings', href: '/azur-promilia/gacha-kibo#pity-rates' },
      { label: 'Reroll Priority Tier List', href: '/azur-promilia/reroll#reroll-tier-list' },
      { label: 'Early Starlight Progression', href: '/azur-promilia/guides#starlight-level-early' },
      { label: 'Homestead Satiety & Breeding', href: '/azur-promilia/guides#homestead-satiety' },
    ],
    popularArticles: [
      {
        title: 'Azur Promilia V1.0 Character Tier List (22 Units)',
        href: '/azur-promilia/tier-list',
        thumbUrl: '/banners/menu/azur-promilia/tier-list.webp',
      },
      {
        title: 'Observations No-50/50 Pity & Kibo Systems',
        href: '/azur-promilia/gacha-kibo',
        thumbUrl: '/banners/menu/azur-promilia/gacha-kibo.webp',
      },
      {
        title: 'V1.0 Reroll Tier List & Peach Blossom Banner',
        href: '/azur-promilia/reroll',
        thumbUrl: '/banners/menu/azur-promilia/reroll.webp',
      },
      {
        title: 'Anima Weapons & Companion Catalog',
        href: '/azur-promilia/anima-kibo',
        thumbUrl: '/banners/menu/azur-promilia/anima-kibo.webp',
      },
      {
        title: 'Best 5★ Selector Milestones & Launch Picks',
        href: '/azur-promilia/selectors',
        thumbUrl: '/banners/menu/azur-promilia/selectors.webp',
      },
    ],
    latestUpdates: [
      {
        title: 'Tushan Xiaoyu Build: Anima, Sigils & Kibo',
        href: '/azur-promilia/characters/tushan-xiaoyu',
        thumbUrl: '/banners/portraits/azur-promilia/tushan-xiaoyu.webp',
      },
      {
        title: 'Maple Starter DPS Build & Fire Synergies',
        href: '/azur-promilia/characters/maple',
        thumbUrl: '/banners/portraits/azur-promilia/maple.webp',
      },
      {
        title: 'Elemental Resonance Party Lineups',
        href: '/azur-promilia/teams',
        thumbUrl: '/banners/portraits/azur-promilia/shalle.webp',
      },
      {
        title: 'Daily Satiety & Commission Checklist',
        href: '/azur-promilia/guides#daily-checklist',
        thumbUrl: '/banners/portraits/azur-promilia/protagonist.webp',
      },
    ],
  },
  nte: {
    bannerUrl: '/banners/games/nte-wiki-hero.webp',
    bannerObjectPosition: 'object-center',
    featuredCharacters: [
      { name: 'Akane Rin', href: '/nte/characters/akane-rin', portraitUrl: '/banners/portraits/nte-v2/akane-rin.webp' },
      { name: 'Blackbird', href: '/nte/characters/kurobane', portraitUrl: '/banners/portraits/nte-v2/kurobane.webp' },
      { name: 'Linko', href: '/nte/characters/rinko', portraitUrl: '/banners/portraits/nte-v2/rinko.webp' },
      { name: 'Zankou', href: '/nte/characters/zanko', portraitUrl: '/banners/portraits/nte-v2/zanko.webp' },
      { name: 'Daffodil', href: '/nte/characters/daffodil', portraitUrl: '/banners/portraits/nte-v2/daffodil.webp' },
    ],
    featuredEquipment: [
      { label: 'B-Side of the Moon', href: '/nte/weapons-gear#b-side-of-the-moon' },
      { label: 'Swift Cotton', href: '/nte/weapons-gear#swift-cotton' },
      { label: 'Heart-Eating Blade', href: '/nte/weapons-gear#heart-eating-blade' },
      { label: 'Astro Caller', href: '/nte/weapons-gear#astro-caller' },
    ],
    quickGuides: [
      { label: 'Ver 1.4 Pickup Banners', href: '/nte/reroll#gacha-schedule' },
      { label: 'Esper Pity & Guarantee Math', href: '/nte/reroll#pity-rates' },
      { label: 'Off-Orbit Dusk Ring Guide', href: '/nte/guides#off-orbit-dusk-ring' },
      { label: 'Stamina Boost Farming', href: '/nte/guides#stamina-boost-farming' },
    ],
    popularArticles: [
      {
        title: 'NTE Esper Tier List (Ver 1.4 Meta)',
        href: '/nte/tier-list',
        thumbUrl: '/banners/menu/nte/tier-list.webp',
      },
      {
        title: 'NTE Reroll Priority, Banners & Stopping Line',
        href: '/nte/reroll',
        thumbUrl: '/banners/menu/nte/reroll.webp',
      },
      {
        title: 'Arc Discs & Equipment Sets Catalog',
        href: '/nte/weapons-gear',
        thumbUrl: '/banners/menu/nte/weapons-gear.webp',
      },
      {
        title: 'Ver 1.4 Elemental Squads & Rotations',
        href: '/nte/teams',
        thumbUrl: '/banners/menu/nte/teams.webp',
      },
      {
        title: 'Active NTE Redeem Codes & Square Stones',
        href: '/nte/codes',
        thumbUrl: '/banners/menu/nte/codes.webp',
      },
    ],
    latestUpdates: [
      {
        title: 'Akane Rin Build: Best Arc Discs & Gears',
        href: '/nte/characters/akane-rin',
        thumbUrl: '/banners/portraits/nte-v2/akane-rin.webp',
      },
      {
        title: 'Blackbird Burst DPS Build & Rotation',
        href: '/nte/characters/kurobane',
        thumbUrl: '/banners/portraits/nte-v2/kurobane.webp',
      },
      {
        title: 'Pixel Overflow Clear Guide',
        href: '/nte/guides#pixel-overflow-clear',
        thumbUrl: '/banners/portraits/nte-v2/rinko.webp',
      },
      {
        title: 'Daffodil Anomaly Synergy Guide',
        href: '/nte/characters/daffodil',
        thumbUrl: '/banners/portraits/nte-v2/daffodil.webp',
      },
    ],
  },
  'stella-sora': {
    bannerUrl: '/banners/games/stella-sora-wiki-hero.webp',
    bannerObjectPosition: 'object-center',
    featuredCharacters: [
      { name: 'Firstlight Noya', href: '/stella-sora/characters/origin-seina', portraitUrl: '/banners/portraits/stella-sora/origin-seina.webp' },
      { name: 'Fuyuka', href: '/stella-sora/characters/fuyuka', portraitUrl: '/banners/portraits/stella-sora/fuyuka.webp' },
      { name: 'Chitose', href: '/stella-sora/characters/chitose', portraitUrl: '/banners/portraits/stella-sora/chitose.webp' },
      { name: 'Shia', href: '/stella-sora/characters/shia', portraitUrl: '/banners/portraits/stella-sora/shia.webp' },
      { name: 'Nazuna', href: '/stella-sora/characters/nazuna', portraitUrl: '/banners/portraits/stella-sora/nazuna.webp' },
    ],
    featuredEquipment: [
      { label: 'Hanabi Fireworks', href: '/stella-sora/discs#hanabi-fireworks' },
      { label: 'Blank Sea Chart', href: '/stella-sora/discs#blank-sea-chart' },
      { label: 'What Lies Ahead', href: '/stella-sora/discs#what-lies-ahead' },
      { label: 'Midnight Fallen Angel', href: '/stella-sora/discs#midnight-fallen-angel' },
    ],
    quickGuides: [
      { label: 'Start Dash Infinite Redraw', href: '/stella-sora/reroll#which-banner' },
      { label: 'Trekker Pity & Sparks', href: '/stella-sora/reroll#pity-rates' },
      { label: 'Star Tower Ascension Route', href: '/stella-sora/guides#star-tower-strategy' },
      { label: 'Emblem Sound Notes Priority', href: '/stella-sora/guides#emblem-sound-notes' },
    ],
    popularArticles: [
      {
        title: 'Stella Sora Trekker Tier List (41 Units)',
        href: '/stella-sora/tier-list',
        thumbUrl: '/banners/menu/stella-sora/tier-list.webp',
      },
      {
        title: 'Start Dash Infinite Redraw & Reroll Tier List',
        href: '/stella-sora/reroll',
        thumbUrl: '/banners/menu/stella-sora/reroll.webp',
      },
      {
        title: 'Loss Records (Discs) & Emblem Stats',
        href: '/stella-sora/discs',
        thumbUrl: '/banners/menu/stella-sora/discs.webp',
      },
      {
        title: '6 Elemental 3-Trekker Team Formations',
        href: '/stella-sora/teams',
        thumbUrl: '/banners/menu/stella-sora/teams.webp',
      },
      {
        title: 'Star Tower Event Quiz & Emblem Guide',
        href: '/stella-sora/guides',
        thumbUrl: '/banners/menu/stella-sora/guides.webp',
      },
    ],
    latestUpdates: [
      {
        title: 'Firstlight Noya Build & Loss Records',
        href: '/stella-sora/characters/origin-seina',
        thumbUrl: '/banners/portraits/stella-sora/origin-seina.webp',
      },
      {
        title: 'Fuyuka Ignis Burst Build & Emblems',
        href: '/stella-sora/characters/fuyuka',
        thumbUrl: '/banners/portraits/stella-sora/fuyuka.webp',
      },
      {
        title: 'Shia Build & 3-Trekker Team Roles',
        href: '/stella-sora/characters/shia',
        thumbUrl: '/banners/portraits/stella-sora/shia.webp',
      },
      {
        title: 'Active Stella Sora Codes & Rewards',
        href: '/stella-sora/codes',
        thumbUrl: '/banners/portraits/stella-sora/nazuna.webp',
      },
    ],
  },
  ananta: {
    bannerUrl: '/banners/games/ananta-official-en.webp',
    bannerObjectPosition: 'object-[55%_25%]',
    featuredCharacters: [
      { name: 'The Captain', href: '/ananta/characters/the-captain', portraitUrl: '/banners/portraits/ananta/the-captain.webp' },
      { name: 'Taffy', href: '/ananta/characters/taffy', portraitUrl: '/banners/portraits/ananta/taffy.webp' },
      { name: 'Richie', href: '/ananta/characters/richie', portraitUrl: '/banners/portraits/ananta/richie.webp' },
      { name: 'Seymour', href: '/ananta/characters/seymour', portraitUrl: '/banners/portraits/ananta/seymour.webp' },
      { name: 'Shi Ye', href: '/ananta/characters/shi-ye', portraitUrl: '/banners/portraits/ananta/shi-ye.webp' },
    ],
    featuredEquipment: [
      { label: 'Cat Express Mallet', href: '/ananta/weapons-gear#cat-express-mallet' },
      { label: 'Grapple Hook Rig', href: '/ananta/weapons-gear#grapple-hook-rig' },
      { label: 'Lingyun Gauntlets', href: '/ananta/weapons-gear#lingyun-gauntlets' },
      { label: 'ACD Tactical Tuning', href: '/ananta/weapons-gear#acd-tactical-tuning' },
    ],
    quickGuides: [
      { label: 'Jan 15 Launch Checklist', href: '/ananta/guides#jan15-launch-prep' },
      { label: 'No-Gacha Unlock Roadmap', href: '/ananta/guides#no-gacha-unlock-roadmap' },
      { label: 'Dual Cities Exploration', href: '/ananta/guides#dual-cities-exploration' },
      { label: 'Active Release Codes', href: '/ananta/codes' },
    ],
    popularArticles: [
      {
        title: 'ANANTA Story-Unlocked Roster (11 Characters)',
        href: '/ananta/characters',
        thumbUrl: '/banners/games/ananta-official-en.webp',
      },
      {
        title: 'No-Gacha Unlock System & Customization Guide',
        href: '/ananta/gameplay',
        thumbUrl: '/banners/games/ananta-2.webp',
      },
      {
        title: 'Weapons, Vehicles & Loadout Gear Guide',
        href: '/ananta/weapons-gear',
        thumbUrl: '/banners/portraits/ananta/the-captain.webp',
      },
      {
        title: 'Nova City PC System Requirements (Min/Rec)',
        href: '/ananta/pc-specs',
        thumbUrl: '/banners/games/ananta-3.webp',
      },
      {
        title: 'Best Squad Combinations & Open-World Combos',
        href: '/ananta/teams',
        thumbUrl: '/banners/portraits/ananta/taffy.webp',
      },
    ],
    latestUpdates: [
      {
        title: 'The Captain Loadout & Grapple Rig Build',
        href: '/ananta/characters/the-captain',
        thumbUrl: '/banners/portraits/ananta/the-captain.webp',
      },
      {
        title: 'Taffy Delivery Hammer Build & Synergies',
        href: '/ananta/characters/taffy',
        thumbUrl: '/banners/portraits/ananta/taffy.webp',
      },
      {
        title: 'Richie Squad Role & Weapons Guide',
        href: '/ananta/characters/richie',
        thumbUrl: '/banners/portraits/ananta/richie.webp',
      },
      {
        title: 'Shi Ye Open-World Traversal & Build',
        href: '/ananta/characters/shi-ye',
        thumbUrl: '/banners/portraits/ananta/shi-ye.webp',
      },
    ],
  },
  starsavior: {
    bannerUrl: '/banners/games/starsavior-wiki-hero.webp',
    bannerObjectPosition: 'object-top',
    featuredCharacters: [],
    featuredEquipment: [],
    quickGuides: [],
    popularArticles: [
      {
        title: 'Strongest Character Tier List (61 Ranked)',
        href: '/starsavior/tier-list',
        thumbUrl: '/banners/starsavior/eyecatch/rank_chars.webp',
      },
      {
        title: 'Reroll Tier List & Infinite Redraw Guide',
        href: '/starsavior/reroll',
        thumbUrl: '/banners/starsavior/eyecatch/rank_reroll.webp',
      },
      {
        title: 'Strongest Arcana Card Tier List (85 Cards)',
        href: '/starsavior/arcana',
        thumbUrl: '/banners/starsavior/eyecatch/rank_arcana.webp',
      },
      {
        title: 'PvP Gauntlet Arena Tier List & Counters',
        href: '/starsavior/guides/pvp-tier-list',
        thumbUrl: '/banners/starsavior/eyecatch/rank_pvp.webp',
      },
      {
        title: 'Rescue Journey Hard Mode Mechanics Guide',
        href: '/starsavior/guides/rescue-journey-guide',
        thumbUrl: '/banners/starsavior/eyecatch/gameinfo_02.webp',
      },
    ],
    latestUpdates: [
      {
        title: 'Active Coupon Codes & Free Pull Rewards',
        href: '/starsavior/guides/promo-codes',
        thumbUrl: '/banners/starsavior/eyecatch/valentine_event.webp',
      },
      {
        title: 'Cube Palace & Special Operations Guide',
        href: '/starsavior/guides/cube-palace',
        thumbUrl: '/banners/starsavior/eyecatch/golden_fantasia.webp',
      },
      {
        title: 'Recommended SR Characters & Budget Builds',
        href: '/starsavior/guides/sr-characters',
        thumbUrl: '/banners/starsavior/eyecatch/rank_sr_chars.webp',
      },
      {
        title: 'Journey Event Choice Checker Interactive Tool',
        href: '/starsavior/guides/event-choice-checker',
        thumbUrl: '/banners/starsavior/eyecatch/rank_sr_arcana.webp',
      },
    ],
  },
};
