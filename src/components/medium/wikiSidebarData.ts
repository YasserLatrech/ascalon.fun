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
  {
    slug: 'blue-archive',
    name: 'Blue Archive',
    href: '/blue-archive',
    iconUrl: '/banners/games/blue-archive-icon.webp',
  },
  {
    slug: 'wizardry-daphne',
    name: 'Wizardry',
    href: '/wizardry-daphne',
    iconUrl: '/banners/games/wizardry-daphne-icon.webp',
  },
  {
    slug: 'g-generation-eternal',
    name: 'G Gen Eternal',
    href: '/g-generation-eternal',
    iconUrl: '/banners/games/g-generation-eternal-icon.webp',
  },
  {
    slug: 'fate-grand-order',
    name: 'FGO',
    href: '/fate-grand-order',
    iconUrl: '/banners/games/fate-grand-order-icon.webp',
  },
  {
    slug: 'arknights',
    name: 'Arknights',
    href: '/arknights',
    iconUrl: '/banners/games/arknights-icon.webp',
  },
  {
    slug: 'slime-isekai-memories',
    name: 'Slime IM',
    href: '/slime-isekai-memories',
    iconUrl: '/banners/games/slime-isekai-memories-icon.webp',
  },
  {
    slug: 'monster-strike',
    name: 'Monst',
    href: '/monster-strike',
    iconUrl: '/banners/games/monster-strike-icon.webp',
  },
  {
    slug: 'puzzle-and-dragons',
    name: 'P&D',
    href: '/puzzle-and-dragons',
    iconUrl: '/banners/games/puzzle-and-dragons-icon.webp',
  },
  {
    slug: 'pixel-heroes',
    name: 'Pixel Heroes',
    href: '/pixel-heroes',
    iconUrl: '/banners/games/pixel-heroes-icon.webp',
  },
  {
    slug: 'shironeko-project',
    name: 'Shironeko',
    href: '/shironeko-project',
    iconUrl: '/banners/games/shironeko-project-icon.webp',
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
        thumbUrl: '/banners/games/endfield-card-16x9.webp',
      },
      {
        title: 'Gilberta Special Scout & Support Build',
        href: '/arknights-endfield/operators/gilberta',
        thumbUrl: '/banners/menu/endfield/reroll.webp',
      },
      {
        title: 'Recommended Valley Blueprints & Final Layouts',
        href: '/arknights-endfield/guides#recommended-blueprints',
        thumbUrl: '/banners/menu/endfield/aic-factory.webp',
      },
      {
        title: 'Ver 1.7 Active Redeem Codes & Oroberyl Drops',
        href: '/arknights-endfield/codes',
        thumbUrl: '/banners/menu/endfield/codes.webp',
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
        thumbUrl: '/banners/games/silver-palace-2.webp',
      },
    ],
    latestUpdates: [
      {
        title: 'Cinderella T0 Ignis Build, Motives & Teams',
        href: '/silver-palace/characters/cinderella',
        thumbUrl: '/banners/menu/silver-palace/characters.webp',
      },
      {
        title: 'Ignis Quenched Hypercarry Launch Team Comp',
        href: '/silver-palace/teams#ignis-quenched-hypercarry',
        thumbUrl: '/banners/menu/silver-palace/teams.webp',
      },
      {
        title: 'Gratia Shield & Energy Support Build',
        href: '/silver-palace/characters/gratia',
        thumbUrl: '/banners/games/silver-palace-hero-detective.jpg',
      },
      {
        title: 'Fixed Gold Reactor Gear Slots Explained',
        href: '/silver-palace/guides#motive-weapons-substats',
        thumbUrl: '/banners/menu/silver-palace/weapons-gear.webp',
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
        thumbUrl: '/banners/games/azur-promilia-official.webp',
      },
      {
        title: 'Maple Starter DPS Build & Fire Synergies',
        href: '/azur-promilia/characters/maple',
        thumbUrl: '/banners/menu/azur-promilia/tier-list.webp',
      },
      {
        title: 'Elemental Resonance Party Lineups',
        href: '/azur-promilia/teams',
        thumbUrl: '/banners/menu/azur-promilia/teams.webp',
      },
      {
        title: 'Daily Satiety & Commission Checklist',
        href: '/azur-promilia/guides#daily-checklist',
        thumbUrl: '/banners/menu/azur-promilia/anima-kibo.webp',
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
        thumbUrl: '/banners/games/nte-official-en.webp',
      },
      {
        title: 'Blackbird Burst DPS Build & Rotation',
        href: '/nte/characters/kurobane',
        thumbUrl: '/banners/menu/nte/tier-list.webp',
      },
      {
        title: 'Pixel Overflow Clear Guide',
        href: '/nte/guides#pixel-overflow-clear',
        thumbUrl: '/banners/menu/nte/guides.webp',
      },
      {
        title: 'Daffodil Anomaly Synergy Guide',
        href: '/nte/characters/daffodil',
        thumbUrl: '/banners/menu/nte/teams.webp',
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
        thumbUrl: '/banners/games/stella-sora-official.webp',
      },
      {
        title: 'Fuyuka Ignis Burst Build & Emblems',
        href: '/stella-sora/characters/fuyuka',
        thumbUrl: '/banners/menu/stella-sora/tier-list.webp',
      },
      {
        title: 'Shia Build & 3-Trekker Team Roles',
        href: '/stella-sora/characters/shia',
        thumbUrl: '/banners/menu/stella-sora/teams.webp',
      },
      {
        title: 'Active Stella Sora Codes & Rewards',
        href: '/stella-sora/codes',
        thumbUrl: '/banners/menu/stella-sora/codes.webp',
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
        thumbUrl: '/banners/games/ananta-4.webp',
      },
      {
        title: 'Nova City PC System Requirements (Min/Rec)',
        href: '/ananta/pc-specs',
        thumbUrl: '/banners/games/ananta-3.webp',
      },
      {
        title: 'Best Squad Combinations & Open-World Combos',
        href: '/ananta/teams',
        thumbUrl: '/banners/games/ananta-hero.webp',
      },
    ],
    latestUpdates: [
      {
        title: 'The Captain Loadout & Grapple Rig Build',
        href: '/ananta/characters/the-captain',
        thumbUrl: '/banners/games/ananta-official-en.webp',
      },
      {
        title: 'Taffy Delivery Hammer Build & Synergies',
        href: '/ananta/characters/taffy',
        thumbUrl: '/banners/games/ananta-2.webp',
      },
      {
        title: 'Richie Squad Role & Weapons Guide',
        href: '/ananta/characters/richie',
        thumbUrl: '/banners/games/ananta-4.webp',
      },
      {
        title: 'Shi Ye Open-World Traversal & Build',
        href: '/ananta/characters/shi-ye',
        thumbUrl: '/banners/games/ananta-3.webp',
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
  'blue-archive': {
    bannerUrl: '/banners/games/blue-archive-hero.webp',
    bannerObjectPosition: 'object-center',
    featuredCharacters: [
      { name: 'Dress Hina', href: '/blue-archive/characters/dress-hina', portraitUrl: '/banners/portraits/blue-archive/dress-hina.webp' },
      { name: 'Swimsuit Hoshino', href: '/blue-archive/characters/swimsuit-hoshino', portraitUrl: '/banners/portraits/blue-archive/swimsuit-hoshino.webp' },
      { name: 'Kisaki', href: '/blue-archive/characters/kisaki', portraitUrl: '/banners/portraits/blue-archive/kisaki.webp' },
      { name: 'Rio', href: '/blue-archive/characters/rio', portraitUrl: '/banners/portraits/blue-archive/rio.webp' },
      { name: 'Armed Aris', href: '/blue-archive/characters/armed-aris', portraitUrl: '/banners/portraits/blue-archive/armed-aris.webp' },
    ],
    featuredEquipment: [
      { label: 'Explosive Raid Squad', href: '/blue-archive/teams#ba-explosive-raid' },
      { label: 'Piercing Boss Squad', href: '/blue-archive/teams#ba-piercing-raid' },
      { label: 'Mystic Railgun Squad', href: '/blue-archive/teams#ba-mystic-raid' },
    ],
    quickGuides: [
      { label: 'SSS Student Tier List', href: '/blue-archive/tier-list' },
      { label: 'Reroll Stopping Line', href: '/blue-archive/reroll' },
      { label: '200-Pull Spark Pity', href: '/blue-archive/reroll' },
      { label: 'Coupon Redemption', href: '/blue-archive/codes' },
    ],
    popularArticles: [
      {
        title: 'Blue Archive Student Tier List (Top 20 SSS/SS)',
        href: '/blue-archive/tier-list',
        thumbUrl: '/banners/menu/blue-archive/tier-list.webp',
      },
      {
        title: 'Reroll Tier List & Limited Dash Guide',
        href: '/blue-archive/reroll',
        thumbUrl: '/banners/menu/blue-archive/reroll.webp',
      },
      {
        title: 'Best Total Assault & Grand Assault Teams',
        href: '/blue-archive/teams',
        thumbUrl: '/banners/menu/blue-archive/teams.webp',
      },
    ],
    latestUpdates: [
      {
        title: 'Magical Heavy Caliber Rerun & Banners (Dec 16)',
        href: '/blue-archive/reroll',
        thumbUrl: '/banners/menu/blue-archive/codes.webp',
      },
      {
        title: 'All Top Student Build Guides & Equipment',
        href: '/blue-archive/characters',
        thumbUrl: '/banners/menu/blue-archive/characters.webp',
      },
    ],
  },
  'wizardry-daphne': {
    bannerUrl: '/banners/games/wizardry-daphne-hero.webp',
    bannerObjectPosition: 'object-center',
    featuredCharacters: [
      { name: 'Alice', href: '/wizardry-daphne/characters/alice', portraitUrl: '/banners/portraits/wizardry-daphne/alice.webp' },
      { name: 'Lanavaille', href: '/wizardry-daphne/characters/lanavaille', portraitUrl: '/banners/portraits/wizardry-daphne/lanavaille.webp' },
      { name: 'Yuzunamiki', href: '/wizardry-daphne/characters/yuzunamiki', portraitUrl: '/banners/portraits/wizardry-daphne/yuzunamiki.webp' },
      { name: 'Protagonist', href: '/wizardry-daphne/characters/protagonist', portraitUrl: '/banners/portraits/wizardry-daphne/protagonist.webp' },
      { name: '1.5th Anniv Abenius', href: '/wizardry-daphne/characters/anniv-abenius', portraitUrl: '/banners/portraits/wizardry-daphne/anniv-abenius.webp' },
    ],
    featuredEquipment: [
      { label: 'General Exploration Party', href: '/wizardry-daphne/teams#wd-general-party' },
      { label: 'Endgame Boss Party', href: '/wizardry-daphne/teams#wd-endgame-boss' },
      { label: 'Auto-Farm Speed Party', href: '/wizardry-daphne/teams#wd-auto-farm' },
    ],
    quickGuides: [
      { label: 'SSS Adventurer Tier List', href: '/wizardry-daphne/tier-list' },
      { label: 'Alice & Lanavaille Reroll', href: '/wizardry-daphne/reroll' },
      { label: 'Tavern Invite Passcodes', href: '/wizardry-daphne/codes' },
    ],
    popularArticles: [
      {
        title: 'Wizardry Variants Daphne Character Tier List',
        href: '/wizardry-daphne/tier-list',
        thumbUrl: '/banners/menu/wizardry-daphne/tier-list.webp',
      },
      {
        title: 'Best 6-Member Front & Back Party Comps',
        href: '/wizardry-daphne/teams',
        thumbUrl: '/banners/menu/wizardry-daphne/teams.webp',
      },
      {
        title: 'Active Tavern Invite Codes & Rewards',
        href: '/wizardry-daphne/codes',
        thumbUrl: '/banners/menu/wizardry-daphne/codes.webp',
      },
    ],
    latestUpdates: [
      {
        title: '1.5th Anniv Abenius Pickup & Monk Patch (Dec 16)',
        href: '/wizardry-daphne/reroll',
        thumbUrl: '/banners/menu/wizardry-daphne/reroll.webp',
      },
      {
        title: 'All 20 Top Legendary Adventurer Builds',
        href: '/wizardry-daphne/characters',
        thumbUrl: '/banners/menu/wizardry-daphne/characters.webp',
      },
    ],
  },
  'g-generation-eternal': {
    bannerUrl: '/banners/games/g-generation-eternal-hero.webp',
    bannerObjectPosition: 'object-center',
    featuredCharacters: [
      { name: 'God Gundam', href: '/g-generation-eternal/characters/god-gundam', portraitUrl: '/banners/portraits/g-generation-eternal/god-gundam.webp' },
      { name: 'Barbatos Lupus Rex', href: '/g-generation-eternal/characters/barbatos-lupus-rex', portraitUrl: '/banners/portraits/g-generation-eternal/barbatos-lupus-rex.webp' },
      { name: 'Wing Zero (EW)', href: '/g-generation-eternal/characters/wing-zero-ew', portraitUrl: '/banners/portraits/g-generation-eternal/wing-zero-ew.webp' },
      { name: '00 Raiser', href: '/g-generation-eternal/characters/00-raiser', portraitUrl: '/banners/portraits/g-generation-eternal/00-raiser.webp' },
      { name: 'Todesritter', href: '/g-generation-eternal/characters/todesritter', portraitUrl: '/banners/portraits/g-generation-eternal/todesritter.webp' },
    ],
    featuredEquipment: [
      { label: 'Psycommu Tag S19 Squad', href: '/g-generation-eternal/teams#ggen-psycommu-s19' },
      { label: 'One-Shot Kill Burst Squad', href: '/g-generation-eternal/teams#ggen-oneshot-s19' },
      { label: 'Indomitable Endurance Squad', href: '/g-generation-eternal/teams#ggen-indomitable-s19' },
    ],
    quickGuides: [
      { label: 'UR Mobile Suit Tier List', href: '/g-generation-eternal/tier-list' },
      { label: 'Infinite Redraw Reroll', href: '/g-generation-eternal/reroll' },
      { label: '500-Diamond Invite Codes', href: '/g-generation-eternal/codes' },
    ],
    popularArticles: [
      {
        title: 'Best UR Mobile Suit Tier List (Dec 16)',
        href: '/g-generation-eternal/tier-list',
        thumbUrl: '/banners/menu/g-generation-eternal/tier-list.webp',
      },
      {
        title: 'Reroll Tier List & Infinite Redraw Guide',
        href: '/g-generation-eternal/reroll',
        thumbUrl: '/banners/menu/g-generation-eternal/reroll.webp',
      },
      {
        title: 'Master League Season 19 Best Squads',
        href: '/g-generation-eternal/teams',
        thumbUrl: '/banners/menu/g-generation-eternal/teams.webp',
      },
    ],
    latestUpdates: [
      {
        title: 'Missing Link Todesritter & Legend Banners',
        href: '/g-generation-eternal/reroll',
        thumbUrl: '/banners/menu/g-generation-eternal/characters.webp',
      },
      {
        title: 'Active 500-Diamond Invite Codes',
        href: '/g-generation-eternal/codes',
        thumbUrl: '/banners/menu/g-generation-eternal/codes.webp',
      },
    ],
  },
  'fate-grand-order': {
    bannerUrl: '/banners/games/fate-grand-order-hero.webp',
    bannerObjectPosition: 'object-center',
    featuredCharacters: [
      { name: 'U-Olga Marie', href: '/fate-grand-order/characters/u-olga-marie', portraitUrl: '/banners/portraits/fate-grand-order/u-olga-marie.webp' },
      { name: 'Lord Logres', href: '/fate-grand-order/characters/lord-logres', portraitUrl: '/banners/portraits/fate-grand-order/lord-logres.webp' },
      { name: 'Koyanskaya of Light', href: '/fate-grand-order/characters/koyanskaya-light', portraitUrl: '/banners/portraits/fate-grand-order/koyanskaya-light.webp' },
      { name: 'Oberon', href: '/fate-grand-order/characters/oberon', portraitUrl: '/banners/portraits/fate-grand-order/oberon.webp' },
      { name: 'Castoria', href: '/fate-grand-order/characters/castoria', portraitUrl: '/banners/portraits/fate-grand-order/castoria.webp' },
    ],
    featuredEquipment: [
      { label: 'Anti-Purge Immortal Comp', href: '/fate-grand-order/teams#fgo-immortal-stall' },
      { label: 'Castoria Arts Loop System', href: '/fate-grand-order/teams#fgo-castoria-arts-loop' },
      { label: 'Koyanskaya Buster Loop', href: '/fate-grand-order/teams#fgo-koyanskaya-buster-loop' },
    ],
    quickGuides: [
      { label: '90++ Servant Tier List', href: '/fate-grand-order/tier-list' },
      { label: '330-Pull Pity & Reroll', href: '/fate-grand-order/reroll' },
      { label: 'Free ★5 Selector Guide', href: '/fate-grand-order/codes' },
    ],
    popularArticles: [
      {
        title: 'Best Servant Tier List (Christmas 2026)',
        href: '/fate-grand-order/tier-list',
        thumbUrl: '/banners/menu/fate-grand-order/tier-list.webp',
      },
      {
        title: '330-Pull Pity (900 SQ) & Reroll Guide',
        href: '/fate-grand-order/reroll',
        thumbUrl: '/banners/menu/fate-grand-order/reroll.webp',
      },
      {
        title: '90++ Loop Systems & Immortal Teams',
        href: '/fate-grand-order/teams',
        thumbUrl: '/banners/menu/fate-grand-order/teams.webp',
      },
    ],
    latestUpdates: [
      {
        title: 'All Ranked FGO Servants Database',
        href: '/fate-grand-order/characters',
        thumbUrl: '/banners/menu/fate-grand-order/characters.webp',
      },
      {
        title: 'Christmas 2026 Banners & Free ★5 Ticket',
        href: '/fate-grand-order/codes',
        thumbUrl: '/banners/menu/fate-grand-order/codes.webp',
      },
    ],
  },
  arknights: {
    bannerUrl: '/banners/games/arknights-hero.webp',
    bannerObjectPosition: 'object-center',
    featuredCharacters: [
      { name: 'Kal’tsit Esperanta', href: '/arknights/characters/kaltsit-esperanta', portraitUrl: '/banners/portraits/arknights/kaltsit-esperanta.webp' },
      { name: 'Wang', href: '/arknights/characters/wang', portraitUrl: '/banners/portraits/arknights/wang.webp' },
      { name: 'SilverAsh Alter', href: '/arknights/characters/silverash-alter', portraitUrl: '/banners/portraits/arknights/silverash-alter.webp' },
      { name: 'Tragodia', href: '/arknights/characters/tragodia', portraitUrl: '/banners/portraits/arknights/tragodia.webp' },
      { name: 'Wiš’adel', href: '/arknights/characters/wisadel', portraitUrl: '/banners/portraits/arknights/wisadel.webp' },
    ],
    featuredEquipment: [
      { label: 'Generalist 12-Op Meta Squad', href: '/arknights/teams#ak-generalist-meta' },
      { label: 'Sui Siblings Buff Comp', href: '/arknights/teams#ak-sui-siblings' },
      { label: 'Laterano Ammo & Elemental', href: '/arknights/teams#ak-arts-elemental-burst' },
    ],
    quickGuides: [
      { label: '★6 Operator Tier List', href: '/arknights/tier-list' },
      { label: '150 / 300-Pull Pity Math', href: '/arknights/reroll' },
      { label: 'Gold Cert Shop & Rewards', href: '/arknights/codes' },
    ],
    popularArticles: [
      {
        title: 'Arknights ★6 Operator Tier List (Dec 17)',
        href: '/arknights/tier-list',
        thumbUrl: '/banners/menu/arknights/tier-list.webp',
      },
      {
        title: 'Reroll Priority & 50/150/300 Pity Rules',
        href: '/arknights/reroll',
        thumbUrl: '/banners/menu/arknights/reroll.webp',
      },
      {
        title: 'Generalist Meta & Sui Siblings Squads',
        href: '/arknights/teams',
        thumbUrl: '/banners/menu/arknights/teams.webp',
      },
    ],
    latestUpdates: [
      {
        title: 'Top 24 Meta Operators Directory',
        href: '/arknights/characters',
        thumbUrl: '/banners/menu/arknights/characters.webp',
      },
      {
        title: 'CC#5 Headhunting Priority & Gold Certs',
        href: '/arknights/codes',
        thumbUrl: '/banners/menu/arknights/codes.webp',
      },
    ],
  },
  'slime-isekai-memories': {
    bannerUrl: '/banners/games/slime-isekai-memories-hero.webp',
    bannerObjectPosition: 'object-center',
    featuredCharacters: [
      { name: 'Blood Luminous', href: '/slime-isekai-memories/characters/blood-luminous', portraitUrl: '/banners/portraits/slime-isekai-memories/blood-luminous.webp' },
      { name: 'Labyrinth Veldora', href: '/slime-isekai-memories/characters/labyrinth-veldora', portraitUrl: '/banners/portraits/slime-isekai-memories/labyrinth-veldora.webp' },
      { name: '4.5th Guy', href: '/slime-isekai-memories/characters/anniv45-guy', portraitUrl: '/banners/portraits/slime-isekai-memories/anniv45-guy.webp' },
      { name: 'Pirate Carrera', href: '/slime-isekai-memories/characters/pirate-carrera', portraitUrl: '/banners/portraits/slime-isekai-memories/pirate-carrera.webp' },
      { name: 'Azure Rain', href: '/slime-isekai-memories/characters/azure-rain', portraitUrl: '/banners/portraits/slime-isekai-memories/azure-rain.webp' },
    ],
    featuredEquipment: [
      { label: 'Demon Pirates Speed Squad', href: '/slime-isekai-memories/teams#slime-demon-pirates-speed' },
      { label: 'Labyrinth Dark Blue-Loop', href: '/slime-isekai-memories/teams#slime-labyrinth-dark-aoe' },
      { label: 'Octagram Earth/Fire Boss', href: '/slime-isekai-memories/teams#slime-octagram-earth-fire' },
    ],
    quickGuides: [
      { label: 'Battle & Protector Tier List', href: '/slime-isekai-memories/tier-list' },
      { label: '5-Min Fast Reroll Guide', href: '/slime-isekai-memories/reroll' },
      { label: 'Active Webstore & Keyword Codes', href: '/slime-isekai-memories/codes' },
    ],
    popularArticles: [
      {
        title: 'Best Battle & Protector Tier List (Dec 15)',
        href: '/slime-isekai-memories/tier-list',
        thumbUrl: '/banners/menu/slime-isekai-memories/tier-list.webp',
      },
      {
        title: 'Demon Pirates Reroll Guide & Rates',
        href: '/slime-isekai-memories/reroll',
        thumbUrl: '/banners/menu/slime-isekai-memories/reroll.webp',
      },
      {
        title: 'Mirror Trials 1+5 Soul Orb Teams',
        href: '/slime-isekai-memories/teams',
        thumbUrl: '/banners/menu/slime-isekai-memories/teams.webp',
      },
    ],
    latestUpdates: [
      {
        title: 'All Ranked EX Battle & Protectors',
        href: '/slime-isekai-memories/characters',
        thumbUrl: '/banners/menu/slime-isekai-memories/characters.webp',
      },
      {
        title: 'Active Web Store & Keyword Codes',
        href: '/slime-isekai-memories/codes',
        thumbUrl: '/banners/menu/slime-isekai-memories/codes.webp',
      },
    ],
  },
  'monster-strike': {
    bannerUrl: '/banners/games/monster-strike-hero.webp',
    bannerObjectPosition: 'object-center',
    featuredCharacters: [
      { name: 'Rinne', href: '/monster-strike/characters/rinne', portraitUrl: '/banners/portraits/monster-strike/rinne.webp' },
      { name: 'Carmilla', href: '/monster-strike/characters/carmilla', portraitUrl: '/banners/portraits/monster-strike/carmilla.webp' },
      { name: 'Eris', href: '/monster-strike/characters/eris', portraitUrl: '/banners/portraits/monster-strike/eris.webp' },
      { name: 'Masamune', href: '/monster-strike/characters/masamune', portraitUrl: '/banners/portraits/monster-strike/masamune.webp' },
      { name: 'Neo', href: '/monster-strike/characters/neo', portraitUrl: '/banners/portraits/monster-strike/neo.webp' },
    ],
    featuredEquipment: [
      { label: 'Rinne Omni Speed Fleet', href: '/monster-strike/teams#ms-all-content-rinne' },
      { label: 'Dawnbreak & Stellar Tomb Core', href: '/monster-strike/teams#ms-endgame-dawnbreak' },
      { label: 'Neo Reflection Ring Squad', href: '/monster-strike/teams#ms-neo-synergy-water' },
    ],
    quickGuides: [
      { label: 'Dual-Axis Monster Tier List', href: '/monster-strike/tier-list' },
      { label: 'Super Beast Godfest & Reroll', href: '/monster-strike/reroll' },
      { label: 'Web Shop Free ★6 Gacha', href: '/monster-strike/codes' },
    ],
    popularArticles: [
      {
        title: 'Strongest Monster Tier List (Rinne #1)',
        href: '/monster-strike/tier-list',
        thumbUrl: '/banners/menu/monster-strike/tier-list.webp',
      },
      {
        title: 'Super Beast & Fierce Beast Godfest Rates',
        href: '/monster-strike/reroll',
        thumbUrl: '/banners/menu/monster-strike/reroll.webp',
      },
      {
        title: 'Dawnbreak & Omni Fleet Builds',
        href: '/monster-strike/teams',
        thumbUrl: '/banners/menu/monster-strike/teams.webp',
      },
    ],
    latestUpdates: [
      {
        title: 'Top 22 Monsters & Regulars Catalog',
        href: '/monster-strike/characters',
        thumbUrl: '/banners/menu/monster-strike/characters.webp',
      },
      {
        title: 'Web Shop Free ★6 Orb Guide',
        href: '/monster-strike/codes',
        thumbUrl: '/banners/menu/monster-strike/codes.webp',
      },
    ],
  },
  'puzzle-and-dragons': {
    bannerUrl: '/banners/games/puzzle-and-dragons-hero.webp',
    bannerObjectPosition: 'object-center',
    featuredCharacters: [
      { name: 'Magnard', href: '/puzzle-and-dragons/characters/magnard', portraitUrl: '/banners/portraits/puzzle-and-dragons/magnard.webp' },
      { name: 'Yuirin', href: '/puzzle-and-dragons/characters/yuirin', portraitUrl: '/banners/portraits/puzzle-and-dragons/yuirin.webp' },
      { name: 'Maomao & Jinshi', href: '/puzzle-and-dragons/characters/maomao-and-jinshi', portraitUrl: '/banners/portraits/puzzle-and-dragons/maomao-and-jinshi.webp' },
      { name: 'Trial Dark Kali', href: '/puzzle-and-dragons/characters/trial-dark-kali', portraitUrl: '/banners/portraits/puzzle-and-dragons/trial-dark-kali.webp' },
      { name: 'Dain', href: '/puzzle-and-dragons/characters/dain', portraitUrl: '/banners/portraits/puzzle-and-dragons/dain.webp' },
    ],
    featuredEquipment: [
      { label: 'Magnard Awakening Skyfall Team', href: '/puzzle-and-dragons/teams#pd-magnard-sss' },
      { label: 'Maomao x Nosferad Column Comp', href: '/puzzle-and-dragons/teams#pd-maomao-nosferad' },
      { label: 'Uryu x Byakuya Light T-Match', href: '/puzzle-and-dragons/teams#pd-uryu-byakuya-light' },
    ],
    quickGuides: [
      { label: 'Strongest Leaders & Subs', href: '/puzzle-and-dragons/tier-list' },
      { label: '59.0% Super Godfest & Reroll', href: '/puzzle-and-dragons/reroll' },
      { label: 'Free ★9 Present & Colosseums', href: '/puzzle-and-dragons/codes' },
    ],
    popularArticles: [
      {
        title: 'Strongest Leaders Tier List (Dec 2026)',
        href: '/puzzle-and-dragons/tier-list',
        thumbUrl: '/banners/menu/puzzle-and-dragons/tier-list.webp',
      },
      {
        title: 'Trump Kingdom & Godfest Reroll',
        href: '/puzzle-and-dragons/reroll',
        thumbUrl: '/banners/menu/puzzle-and-dragons/reroll.webp',
      },
      {
        title: 'Endgame Team Templates & Badges',
        href: '/puzzle-and-dragons/teams',
        thumbUrl: '/banners/menu/puzzle-and-dragons/teams.webp',
      },
    ],
    latestUpdates: [
      {
        title: 'Top 22 Leaders, Subs & Assists',
        href: '/puzzle-and-dragons/characters',
        thumbUrl: '/banners/menu/puzzle-and-dragons/characters.webp',
      },
      {
        title: 'Thanksgiving ★9 Present & Quests',
        href: '/puzzle-and-dragons/codes',
        thumbUrl: '/banners/menu/puzzle-and-dragons/codes.webp',
      },
    ],
  },
  'pixel-heroes': {
    bannerUrl: '/banners/games/pixel-heroes-hero.webp',
    bannerObjectPosition: 'object-center',
    featuredCharacters: [
      { name: 'Seki', href: '/pixel-heroes/characters/seki', portraitUrl: '/banners/portraits/pixel-heroes/seki.webp' },
      { name: 'Cain & Luna', href: '/pixel-heroes/characters/cain-and-luna', portraitUrl: '/banners/portraits/pixel-heroes/cain-and-luna.webp' },
      { name: 'Wendy', href: '/pixel-heroes/characters/wendy', portraitUrl: '/banners/portraits/pixel-heroes/wendy.webp' },
      { name: 'Manti', href: '/pixel-heroes/characters/manti', portraitUrl: '/banners/portraits/pixel-heroes/manti.webp' },
      { name: 'Theodore', href: '/pixel-heroes/characters/theodore', portraitUrl: '/banners/portraits/pixel-heroes/theodore.webp' },
    ],
    featuredEquipment: [
      { label: 'Formation 1 · 2-2-2 Supreme Meta', href: '/pixel-heroes/teams#px-formation-1-meta' },
      { label: 'Formation 3 · 3-2-1 Vanguard', href: '/pixel-heroes/teams#px-formation-3-bruiser' },
      { label: 'Formation 5 · 1-4-1 Hyper Cleave', href: '/pixel-heroes/teams#px-formation-5-assault' },
    ],
    quickGuides: [
      { label: 'Primal & Supreme Tier List', href: '/pixel-heroes/tier-list' },
      { label: 'Sun / Moon Stargaze Odds', href: '/pixel-heroes/reroll' },
      { label: 'All 23 Active Gift Codes', href: '/pixel-heroes/codes' },
    ],
    popularArticles: [
      {
        title: 'Best Heroes Tier List (Seki / Wendy)',
        href: '/pixel-heroes/tier-list',
        thumbUrl: '/banners/menu/pixel-heroes/tier-list.webp',
      },
      {
        title: 'Stargaze Wheel & Diamond Pulls',
        href: '/pixel-heroes/reroll',
        thumbUrl: '/banners/menu/pixel-heroes/reroll.webp',
      },
      {
        title: 'All 6 Team Formations Guide',
        href: '/pixel-heroes/teams',
        thumbUrl: '/banners/menu/pixel-heroes/teams.webp',
      },
    ],
    latestUpdates: [
      {
        title: 'All 23 Ranked Heroes & Collabs',
        href: '/pixel-heroes/characters',
        thumbUrl: '/banners/menu/pixel-heroes/characters.webp',
      },
      {
        title: '23 Permanent Gift Codes (vip3000)',
        href: '/pixel-heroes/codes',
        thumbUrl: '/banners/menu/pixel-heroes/codes.webp',
      },
    ],
  },
  'shironeko-project': {
    bannerUrl: '/banners/games/shironeko-project-hero.webp',
    bannerObjectPosition: 'object-center',
    featuredCharacters: [
      { name: 'Ruushe', href: '/shironeko-project/characters/ruushe', portraitUrl: '/banners/portraits/shironeko-project/ruushe.webp' },
      { name: 'Vio', href: '/shironeko-project/characters/vio', portraitUrl: '/banners/portraits/shironeko-project/vio.webp' },
      { name: 'Rouge', href: '/shironeko-project/characters/rouge', portraitUrl: '/banners/portraits/shironeko-project/rouge.webp' },
      { name: 'Sierra (Xmas)', href: '/shironeko-project/characters/sierra-xmas2026', portraitUrl: '/banners/portraits/shironeko-project/sierra-xmas2026.webp' },
      { name: 'Ainz Ooal Gown', href: '/shironeko-project/characters/ainz', portraitUrl: '/banners/portraits/shironeko-project/ainz.webp' },
    ],
    featuredEquipment: [
      { label: 'Dec 2026 Score 10.0 Apex Trio', href: '/shironeko-project/teams#sn-grand-apex-core' },
      { label: 'Christmas 2026 Tri-Weapon', href: '/shironeko-project/teams#sn-xmas-2026-squad' },
      { label: 'Overlord Nazarick Squad', href: '/shironeko-project/teams#sn-overlord-collab-nazarick' },
    ],
    quickGuides: [
      { label: 'SSS Character Tier List', href: '/shironeko-project/tier-list' },
      { label: '10+1 Stamp Card & Rerolls', href: '/shironeko-project/reroll' },
      { label: 'Rune Memory Jewel Farming', href: '/shironeko-project/codes' },
    ],
    popularArticles: [
      {
        title: 'Character Tier List (Score 10.0 Trio)',
        href: '/shironeko-project/tier-list',
        thumbUrl: '/banners/menu/shironeko-project/tier-list.webp',
      },
      {
        title: 'Xmas 2026 Stamp Card & Rerolls',
        href: '/shironeko-project/reroll',
        thumbUrl: '/banners/menu/shironeko-project/reroll.webp',
      },
      {
        title: 'Best Signature Weapons & Builds',
        href: '/shironeko-project/teams',
        thumbUrl: '/banners/menu/shironeko-project/teams.webp',
      },
    ],
    latestUpdates: [
      {
        title: 'Top 22 NEW WORLD’S Roster',
        href: '/shironeko-project/characters',
        thumbUrl: '/banners/menu/shironeko-project/characters.webp',
      },
      {
        title: 'Rune Memory & 4-for-1 Weapon Trade',
        href: '/shironeko-project/codes',
        thumbUrl: '/banners/menu/shironeko-project/codes.webp',
      },
    ],
  },
  'inazuma-cross': {
    bannerUrl: '/banners/games/inazuma-cross-hero.webp',
    bannerObjectPosition: 'object-center',
    featuredCharacters: [
      { name: 'Shuu (Tezcat)', href: '/inazuma-cross/characters/shuu', portraitUrl: '/banners/portraits/inazuma-cross/shuu.webp' },
      { name: 'Kirino Ranmaru', href: '/inazuma-cross/characters/kirino-ranmaru', portraitUrl: '/banners/portraits/inazuma-cross/kirino-ranmaru.webp' },
      { name: 'Kino Aki', href: '/inazuma-cross/characters/kino-aki', portraitUrl: '/banners/portraits/inazuma-cross/kino-aki.webp' },
      { name: 'Gazel', href: '/inazuma-cross/characters/gazel', portraitUrl: '/banners/portraits/inazuma-cross/gazel.webp' },
      { name: 'Hakuryuu', href: '/inazuma-cross/characters/hakuryuu', portraitUrl: '/banners/portraits/inazuma-cross/hakuryuu.webp' },
    ],
    featuredEquipment: [
      { label: 'Adult Endou Counter (Shuu + Hakuryuu)', href: '/inazuma-cross/teams#inazuma-adult-endou-go1' },
      { label: 'Sasanami 2-Top (Sakurazaki + Haru)', href: '/inazuma-cross/teams#inazuma-sasanami-two-top' },
      { label: 'Kira Hitomiko Wind/Wood (Gazel + Nero)', href: '/inazuma-cross/teams#inazuma-kira-hitomiko-gazel' },
    ],
    quickGuides: [
      { label: 'Half-Anni SSS–S Tier List', href: '/inazuma-cross/tier-list' },
      { label: 'Story 2-1 Unlimited Redraw Guide', href: '/inazuma-cross/reroll' },
      { label: 'Active 7,000 Dia Ball Codes', href: '/inazuma-cross/codes' },
    ],
    popularArticles: [
      {
        title: 'Character Tier List (Kirino / Kino Aki / Shuu)',
        href: '/inazuma-cross/tier-list',
        thumbUrl: '/banners/menu/inazuma-cross/tier-list.webp',
      },
      {
        title: 'Half-Anni Reroll & 3-BT Awakening Guide',
        href: '/inazuma-cross/reroll',
        thumbUrl: '/banners/menu/inazuma-cross/reroll.webp',
      },
      {
        title: 'Best 10/10 Meta Formations',
        href: '/inazuma-cross/teams',
        thumbUrl: '/banners/menu/inazuma-cross/teams.webp',
      },
    ],
    latestUpdates: [
      {
        title: 'Top 33 SSS–S Roster & Hiden-sho',
        href: '/inazuma-cross/characters',
        thumbUrl: '/banners/menu/inazuma-cross/characters.webp',
      },
      {
        title: 'HALFMAJIDEKANSHA + VRX2026 Codes',
        href: '/inazuma-cross/codes',
        thumbUrl: '/banners/menu/inazuma-cross/codes.webp',
      },
    ],
  },
  'shinovi-nexus': {
    bannerUrl: '/banners/games/shinovi-nexus-hero.webp',
    bannerObjectPosition: 'object-center',
    featuredCharacters: [
      { name: 'Benihime (Swimsuit)', href: '/shinovi-nexus/characters/benihime-swimsuit', portraitUrl: '/banners/portraits/shinovi-nexus/benihime-swimsuit.webp' },
      { name: 'Kira (China Dress)', href: '/shinovi-nexus/characters/kirameki-china', portraitUrl: '/banners/portraits/shinovi-nexus/kirameki-china.webp' },
      { name: 'Kurumi (Swimsuit)', href: '/shinovi-nexus/characters/kurumi-swimsuit', portraitUrl: '/banners/portraits/shinovi-nexus/kurumi-swimsuit.webp' },
      { name: 'Sara (Swimsuit)', href: '/shinovi-nexus/characters/sara-swimsuit', portraitUrl: '/banners/portraits/shinovi-nexus/sara-swimsuit.webp' },
      { name: 'Touka (Swimsuit)', href: '/shinovi-nexus/characters/touka-swimsuit', portraitUrl: '/banners/portraits/shinovi-nexus/touka-swimsuit.webp' },
    ],
    featuredEquipment: [
      { label: 'Yin Slash Core (Benihime + Touka)', href: '/shinovi-nexus/teams#shinovi-yin-slash-phys' },
      { label: 'Ken Rip Core (Kurumi + Aizen)', href: '/shinovi-nexus/teams#shinovi-ken-rip-phys' },
      { label: 'Sen Pierce Core (Kira China)', href: '/shinovi-nexus/teams#shinovi-sen-pierce-phys' },
    ],
    quickGuides: [
      { label: '27-Card Launch Tier List', href: '/shinovi-nexus/tier-list' },
      { label: '2-Min Reroll & 200-Pt Spark', href: '/shinovi-nexus/reroll' },
      { label: '3,000+ Free Souls & Redraw Info', href: '/shinovi-nexus/codes' },
    ],
    popularArticles: [
      {
        title: 'Card Tier List (Kira China / Benihime)',
        href: '/shinovi-nexus/tier-list',
        thumbUrl: '/banners/menu/shinovi-nexus/tier-list.webp',
      },
      {
        title: '2-Min Mobile Reroll & Spark Guide',
        href: '/shinovi-nexus/reroll',
        thumbUrl: '/banners/menu/shinovi-nexus/reroll.webp',
      },
      {
        title: 'Best +400% Guard-Break Teams',
        href: '/shinovi-nexus/teams',
        thumbUrl: '/banners/menu/shinovi-nexus/teams.webp',
      },
    ],
    latestUpdates: [
      {
        title: 'All 27 Ranked SSR–R Launch Cards',
        href: '/shinovi-nexus/characters',
        thumbUrl: '/banners/menu/shinovi-nexus/characters.webp',
      },
      {
        title: '3,000 Launch Souls & Gifts Check',
        href: '/shinovi-nexus/codes',
        thumbUrl: '/banners/menu/shinovi-nexus/codes.webp',
      },
    ],
  },
  'kin-gtr': {
    bannerUrl: '/banners/games/kin-gtr-hero.webp',
    bannerObjectPosition: 'object-center',
    featuredCharacters: [
      { name: 'Kinnikuman Zebra', href: '/kin-gtr/characters/kinnikuman-zebra', portraitUrl: '/banners/portraits/kin-gtr/kinnikuman-zebra.webp' },
      { name: 'Neptuneman (Revival)', href: '/kin-gtr/characters/neptuneman', portraitUrl: '/banners/portraits/kin-gtr/neptuneman.webp' },
      { name: 'Akuma Shogun', href: '/kin-gtr/characters/akuma-shogun', portraitUrl: '/banners/portraits/kin-gtr/akuma-shogun.webp' },
      { name: 'The Man', href: '/kin-gtr/characters/the-man', portraitUrl: '/banners/portraits/kin-gtr/the-man.webp' },
      { name: 'Super Phoenix', href: '/kin-gtr/characters/super-phoenix', portraitUrl: '/banners/portraits/kin-gtr/super-phoenix.webp' },
    ],
    featuredEquipment: [
      { label: 'Fated Princes (Zebra / Phoenix)', href: '/kin-gtr/teams#kin-fated-princes-unity' },
      { label: 'Perfect 6/6 (Neptuneman / The Man)', href: '/kin-gtr/teams#kin-perfect-chojin-66' },
      { label: 'Devil Dominion (Shogun + Silverman)', href: '/kin-gtr/teams#kin-devil-chojin-66' },
    ],
    quickGuides: [
      { label: '2.5th Anniv SSS–SS Tier List', href: '/kin-gtr/tier-list' },
      { label: '40–60 Pull Tutorial Redraw Guide', href: '/kin-gtr/reroll' },
      { label: 'WEB Store Present Codes', href: '/kin-gtr/codes' },
    ],
    popularArticles: [
      {
        title: 'Chojin Tier List (Zebra / Neptuneman)',
        href: '/kin-gtr/tier-list',
        thumbUrl: '/banners/menu/kin-gtr/tier-list.webp',
      },
      {
        title: 'Fast Tutorial Redraw & Potential Guide',
        href: '/kin-gtr/reroll',
        thumbUrl: '/banners/menu/kin-gtr/reroll.webp',
      },
      {
        title: 'Best 6-Member Faction Tag Teams',
        href: '/kin-gtr/teams',
        thumbUrl: '/banners/menu/kin-gtr/teams.webp',
      },
    ],
    latestUpdates: [
      {
        title: 'All 32 Ranked Chojin & Supports',
        href: '/kin-gtr/characters',
        thumbUrl: '/banners/menu/kin-gtr/characters.webp',
      },
      {
        title: '2.5th Anniv 2,500 Gems & Present Codes',
        href: '/kin-gtr/codes',
        thumbUrl: '/banners/menu/kin-gtr/codes.webp',
      },
    ],
  },
  'bang-dream-on': {
    bannerUrl: '/banners/games/bang-dream-on-hero.webp',
    bannerObjectPosition: 'object-center',
    featuredCharacters: [
      { name: 'Taki (Magic)', href: '/bang-dream-on/characters/taki-magic', portraitUrl: '/banners/portraits/bang-dream-on/taki-magic.webp' },
      { name: 'Soyo (Winter)', href: '/bang-dream-on/characters/soyo-winter', portraitUrl: '/banners/portraits/bang-dream-on/soyo-winter.webp' },
      { name: 'Sakiko (Goddess)', href: '/bang-dream-on/characters/sakiko-goddess', portraitUrl: '/banners/portraits/bang-dream-on/sakiko-goddess.webp' },
      { name: 'Rana (After Rain)', href: '/bang-dream-on/characters/rana-after-rain', portraitUrl: '/banners/portraits/bang-dream-on/rana-after-rain.webp' },
      { name: 'Anon (Present)', href: '/bang-dream-on/characters/anon-present', portraitUrl: '/banners/portraits/bang-dream-on/anon-present.webp' },
    ],
    featuredEquipment: [
      { label: 'Ave Mujica Meta (Sakiko + Uika)', href: '/bang-dream-on/teams#bd-ave-mujica-peak' },
      { label: 'MyGO!!!!! 155% / +47% Rana Lead', href: '/bang-dream-on/teams#bd-mygo-lumiere-push' },
      { label: 'Deep Blue Flex (Yuno / Tomoka)', href: '/bang-dream-on/teams#bd-deep-blue-crossband' },
    ],
    quickGuides: [
      { label: 'Card Tier List (155% SSS Carry)', href: '/bang-dream-on/tier-list' },
      { label: '1-Min 33-Pull Reroll & Odds', href: '/bang-dream-on/reroll' },
      { label: 'Serial Codes & Miracle Ticket', href: '/bang-dream-on/codes' },
    ],
    popularArticles: [
      {
        title: 'Strongest Cards Tier List (155% Meta)',
        href: '/bang-dream-on/tier-list',
        thumbUrl: '/banners/menu/bang-dream-on/tier-list.webp',
      },
      {
        title: 'Fast 1-Min Reroll & 3% / 6% Gacha Odds',
        href: '/bang-dream-on/reroll',
        thumbUrl: '/banners/menu/bang-dream-on/reroll.webp',
      },
      {
        title: 'Ave Mujica & MyGO!!!!! Band Builds',
        href: '/bang-dream-on/teams',
        thumbUrl: '/banners/menu/bang-dream-on/teams.webp',
      },
    ],
    latestUpdates: [
      {
        title: 'All 26 Ranked Cards & Band Leads',
        href: '/bang-dream-on/characters',
        thumbUrl: '/banners/menu/bang-dream-on/characters.webp',
      },
      {
        title: 'Serial Codes & SSR Miracle Selector',
        href: '/bang-dream-on/codes',
        thumbUrl: '/banners/menu/bang-dream-on/codes.webp',
      },
    ],
  },
};
