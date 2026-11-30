import type {
  SilverPalaceCharacter,
  SilverPalaceFaqItem,
} from '../../domain/silver-palace';

export type {
  SilverPalaceAttribute,
  SilverPalaceBetaTier,
  SilverPalaceCharacter,
  SilverPalaceFaqItem,
  SilverPalaceRole,
} from '../../domain/silver-palace';

export const SILVER_PALACE_GAME = {
  slug: 'silver-palace',
  name: 'Silver Palace',
  subtitle: 'Victorian-Fantasy Detective Open-World Action RPG',
  developer: 'Silver Studio (Happy Elements)',
  publisher: 'Elementa Games',
  engine: 'Unreal Engine 5',
  setting: 'Silvernia (Silverium Energy Metropolis)',
  launchDateLabel: 'December 14, 2026 (Global Launch)',
  launchIso: '2026-12-14T00:00:00+09:00',
  platforms: ['PC (Official Client & Epic Games Store)', 'PlayStation 5', 'iOS', 'Android'],
  iconUrl: '/banners/home/icons/portal_icon_087.webp',
  bannerUrl: '/banners/games/silver-palace-hero-detective.jpg',
  updatedAt: 'Nov 30, 2026 (AppMedia Sync)',
  statusLabel: 'Pre-Launch Guide Hub (Dec 14, 2026)',
} as const;

export const SILVER_PALACE_GALLERY: ReadonlyArray<{ readonly src: string; readonly label: string }> = [
  { src: '/banners/games/silver-palace-2.webp', label: 'Silvernia Victorian Streetscape' },
  { src: '/banners/games/silver-palace-3.webp', label: 'Real-Time Action & Swap Combat' },
  { src: '/banners/games/silver-palace-4.webp', label: 'Detective Investigation Gameplay' },
];

export const SILVER_PALACE_CHARACTERS: ReadonlyArray<SilverPalaceCharacter> = [
  {
    slug: 'cinderella',
    name: 'Cinderella',
    faction: 'Fableborne',
    role: 'Striker DPS',
    shortRole: 'Ignis · Striker',
    attribute: 'Ignis',
    betaTier: 'T0',
    portraitUrl: '/banners/portraits/silver-palace/cinderella.webp',
    fullArtUrl: '/banners/portraits/silver-palace/full/cinderella.webp',
    summary:
      'Consensus #1 CBT2 DPS carry praised for top raw damage multipliers, wide AoE coverage, enemy grouping, and a 12-second Quenched enhanced damage window with built-in CRIT buffs.',
    resourceMechanic: 'Quenched 12s Enhanced Burst State',
  },
  {
    slug: 'red-rose',
    name: 'Red Rose',
    faction: 'Royalty and Aristocracy',
    role: 'Combat Support',
    shortRole: 'Ignis · Support',
    attribute: 'Ignis',
    betaTier: 'T0',
    portraitUrl: '/banners/portraits/silver-palace/red-rose.webp',
    fullArtUrl: '/banners/portraits/silver-palace/full/red-rose.webp',
    summary:
      'Premier T0 Combat Support in CBT2 offering high-value team offensive utility and seamless Ignis synergy alongside Cinderella.',
  },
  {
    slug: 'the-detective',
    name: 'The Detective',
    faction: "The Raven's Claws",
    role: 'Striker DPS',
    shortRole: 'Gravitas · Striker',
    attribute: 'Gravitas',
    betaTier: 'T0',
    portraitUrl: '/banners/portraits/silver-palace/the-detective.webp',
    fullArtUrl: '/banners/portraits/silver-palace/full/the-detective.webp',
    summary:
      'Protagonist unit (Hugin & Munin variants) serving as a strong baseline Gravitas Striker DPS across story investigations and boss encounters.',
  },
  {
    slug: 'rex',
    name: 'Rex',
    faction: 'River Constabulary',
    role: 'Resonance DPS',
    shortRole: 'Fulmen · Resonance',
    attribute: 'Fulmen',
    betaTier: 'T0',
    portraitUrl: '/banners/portraits/silver-palace/rex.webp',
    fullArtUrl: '/banners/portraits/silver-palace/full/rex.webp',
    summary:
      'Reliable Fulmen Resonance DPS highlighted in beta testing for aggressive Rage-powered multi-charge skill chaining.',
    resourceMechanic: 'Rage Gauge (Builder / Spender)',
  },
  {
    slug: 'bentham',
    name: 'Bentham',
    faction: 'United Mining Industry',
    role: 'Resonance DPS',
    shortRole: 'Glacies · Resonance',
    attribute: 'Glacies',
    betaTier: 'T0.5',
    portraitUrl: '/banners/portraits/silver-palace/bentham.webp',
    fullArtUrl: '/banners/portraits/silver-palace/full/bentham.webp',
    summary:
      'Strong Glacies Resonance DPS ranked T0.5 in CBT2 consensus as an off-element or freeze-team carry option.',
  },
  {
    slug: 'gucia',
    name: 'Gucia',
    faction: 'CBT2 Roster',
    role: 'Flex / Unconfirmed',
    shortRole: 'Variable · Flex',
    attribute: 'Variable',
    betaTier: 'T0.5',
    portraitUrl: '/banners/portraits/silver-palace/gucia.webp',
    fullArtUrl: '/banners/portraits/silver-palace/full/gucia.webp',
    summary:
      'Placed in T0.5 across CBT2 Dichotomy test evaluations as a flexible secondary carry and team enabler.',
  },
  {
    slug: 'argos',
    name: 'Argos',
    faction: 'MISS',
    role: 'Combat Support',
    attribute: 'Glacies',
    betaTier: 'T1',
    portraitUrl: '/banners/portraits/silver-palace/argos.webp',
    fullArtUrl: '/banners/portraits/silver-palace/full/argos.webp',
    summary:
      'Specialized Glacies Combat Support attached to the MISS faction, supporting elemental resonance rotations.',
  },
  {
    slug: 'alf',
    name: 'Alf',
    faction: 'MISS',
    role: 'Break Suppressor',
    attribute: 'Ignis',
    betaTier: 'T1',
    portraitUrl: '/banners/portraits/silver-palace/alf.webp',
    fullArtUrl: '/banners/portraits/silver-palace/full/alf.webp',
    summary:
      'Ignis Break Suppressor focused on accelerating enemy toughness depletion to set up team Execution finishers.',
  },
  {
    slug: 'cynthia-ii',
    name: 'Cynthia II',
    faction: 'House Luna',
    role: 'Combat Support',
    attribute: 'Alba',
    betaTier: 'T1',
    portraitUrl: '/banners/portraits/silver-palace/cynthia-ii.webp',
    fullArtUrl: '/banners/portraits/silver-palace/full/cynthia-ii.webp',
    summary:
      'Alba-attribute Combat Support from House Luna tuned for specialized squad compositions and resonance uptime.',
  },
  {
    slug: 'grimm',
    name: 'Grimm',
    faction: 'S.T.A.T.S.',
    role: 'Combat Support',
    attribute: 'Fulmen',
    betaTier: 'T1',
    portraitUrl: '/banners/portraits/silver-palace/grimm.webp',
    fullArtUrl: '/banners/portraits/silver-palace/full/grimm.webp',
    summary:
      'Fulmen Combat Support from S.T.A.T.S. (Surveillance, Tracking and Troubleshooting Services), pairing naturally with Rex.',
  },
  {
    slug: 'firtho',
    name: 'Firtho',
    faction: 'The Corner Clinic',
    role: 'Survival & Healing',
    attribute: 'Radiatio',
    betaTier: 'T1',
    portraitUrl: '/banners/portraits/silver-palace/firtho.webp',
    fullArtUrl: '/banners/portraits/silver-palace/full/firtho.webp',
    summary:
      'Radiatio Survival & Healing specialist providing sustain and defensive stability for high-pressure boss fights.',
  },
  {
    slug: 'gratia',
    name: 'Gratia',
    faction: 'Royalty and Aristocracy',
    role: 'Survival & Healing',
    attribute: 'Glacies',
    betaTier: 'T1',
    portraitUrl: '/banners/portraits/silver-palace/gratia.webp',
    fullArtUrl: '/banners/portraits/silver-palace/full/gratia.webp',
    summary:
      'Glacies Survival & Healing support tied to Royalty and Aristocracy, pairing well with Glacies carries like Bentham.',
  },
  {
    slug: 'lorin',
    name: 'Lorin',
    faction: 'Silvernia Investigative Cast',
    role: 'Flex / Unconfirmed',
    attribute: 'Variable',
    betaTier: 'T1',
    portraitUrl: '/banners/portraits/silver-palace/lorin.webp',
    fullArtUrl: '/banners/portraits/silver-palace/full/lorin.webp',
    summary:
      'Early spotlight beta fighter utilizing a custom Street Smarts builder/spender gauge to weave frequent multi-charge skills.',
    resourceMechanic: 'Street Smarts Gauge (Builder / Spender)',
  },
  {
    slug: 'captain-kaboom',
    name: 'Captain Kaboom',
    faction: 'CBT2 Roster',
    role: 'Flex / Unconfirmed',
    attribute: 'Variable',
    betaTier: 'T1',
    portraitUrl: '/banners/portraits/silver-palace/captain-kaboom.webp',
    fullArtUrl: '/banners/portraits/silver-palace/full/captain-kaboom.webp',
    summary:
      'Featured in CBT2 Dichotomy roster evaluations as a niche/situational sub-DPS pick requiring tailored squad synergy.',
  },
];

export const SILVER_PALACE_PILLARS = [
  {
    title: 'Combat Style',
    detail: 'Defines battlefield role: Striker DPS, Resonance DPS, Combat Support, Break Suppressor, or Survival & Healing.',
  },
  {
    title: 'Reactor Attribute',
    detail: 'Sets elemental damage affinity (Ignis, Glacies, Fulmen, Gravitas, Alba, Radiatio) and triggers specific Resonance Effects.',
  },
  {
    title: 'Identity & Motives',
    detail: 'Establishes faction allegiance in Silvernia and determines progression/equipment Motive synergies.',
  },
] as const;

export const SILVER_PALACE_GACHA_SPECS = {
  systemName: 'Revelations',
  characterBannerName: 'Repertoires',
  equipmentBannerName: 'Monologues (Motives)',
  characterBase5StarRate: '0.8% base (approx. 1.8% consolidated with guarantees)',
  characterHardPity: '100 Revelations (guarantees the featured limited 5-star unit)',
  weaponHardPity: '80 Revelations (guarantees a 5-star Motive)',
  fourStarGuarantee: 'Guaranteed 4-star character or item every 10 Revelations',
  pityStructure:
    'No traditional 50/50 coin-flip: 5-star appearance rate pools across standard units and the featured unit, with 100-pull hard ceiling guaranteeing the featured banner character. Pity carries over between limited banners on both Repertoires and Monologues.',
  preRegistrationRewards: [
    'In-game currency: Ounce',
    'Gacha pulls: Simulation Shots',
    'Character progression & upgrade materials',
    'Milestone reward: Free 4-star playable character',
  ],
} as const;

export const SILVER_PALACE_COMBAT_MECHANICS = [
  {
    id: 'squad-swaps',
    title: '4-Character Squads & Mid-Animation Tactical Assaults',
    summary:
      'Deploy four characters while actively controlling one on-field. Off-field members contribute passive buffs, debuffs, and shared resonance build-up. Swapping mid-combat (such as during charged attacks or heavy skills) leaves the outgoing unit finishing their animation alongside the incoming unit, triggering seamless Tactical Assault combos.',
  },
  {
    id: 'builder-spender',
    title: 'Builder / Spender Resource Loop (Zero Passive Waiting)',
    summary:
      'Overhauled after beta feedback, combat centers on aggressive resource generation rather than waiting on static cooldowns. Normal and charged basic attacks fill each character’s unique resource meter (like Lorin’s Street Smarts or Rex’s Rage), which fuels multi-charge skills—including brief on-field rotations for supports.',
  },
  {
    id: 'parry-execution',
    title: 'Parry, Dodge & Toughness Break Executions',
    summary:
      'Timing a Parry right before an enemy strike mitigates incoming damage, staggers attackers, and feeds resource bars. Sustained pressure depletes enemy Toughness/Stun gauges to unlock high-damage cinematic Executions with team-wide buffs.',
  },
  {
    id: 'detective-world',
    title: 'Curious Deductions, Traversal & Casual Mode',
    summary:
      'Beyond combat, explore Victorian Silvernia using grappling hooks, mounts, and stealth, inspect crime scenes, and solve branching "Curious Deductions" cases with multiple story outcomes. An optional Casual Mode adds strike warnings and simplified combo inputs.',
  },
] as const;

export const SILVER_PALACE_FAQS: ReadonlyArray<SilverPalaceFaqItem> = [
  {
    q: 'When is Silver Palace releasing globally?',
    a: 'Silver Palace launches globally on December 14, 2026 across PC (Official Client & Epic Games Store), PlayStation 5, iOS, and Android.',
  },
  {
    q: 'How does the Silver Palace gacha pity system work?',
    a: 'Pulls are called Revelations across Repertoires (characters, 100-pull hard pity with 0.8% base / ~1.8% consolidated 5-star rate) and Monologues (Motives/weapons, 80-pull hard pity). Instead of a standard 50/50 system, hitting the 100-pull ceiling guarantees the featured limited character, and pity carries over across limited banners.',
  },
  {
    q: 'Who are the strongest characters in the Silver Palace beta tier list?',
    a: 'In CBT2 Dichotomy testing, Cinderella (Ignis Striker DPS), Red Rose (Ignis Combat Support), The Detective (Gravitas Striker DPS), and Rex (Fulmen Resonance DPS) lead T0 consensus rankings, followed closely by Bentham and Gucia in T0.5.',
  },
  {
    q: 'What PC and mobile storage should I prepare for Silver Palace?',
    a: 'Because Silver Palace is an open-world action RPG built on Unreal Engine 5, plan for modern hardware and at least 30–50 GB of free storage ahead of final platform spec announcements.',
  },
];
