import type {
  AzurPromiliaCharacter,
  AzurPromiliaFaqItem,
  AzurPromiliaRedeemCode,
  AzurPromiliaRerollEntry,
  AzurPromiliaSelectorEntry,
  AzurPromiliaSystemTopic,
  AzurPromiliaTeamComp,
} from '../../domain/azur-promilia';

export type {
  AzurPromiliaCharacter,
  AzurPromiliaElement,
  AzurPromiliaFaqItem,
  AzurPromiliaRedeemCode,
  AzurPromiliaRerollEntry,
  AzurPromiliaRerollTier,
  AzurPromiliaRole,
  AzurPromiliaSearchDataset,
  AzurPromiliaSelectorEntry,
  AzurPromiliaSystemTopic,
  AzurPromiliaTeamComp,
  AzurPromiliaTier,
} from '../../domain/azur-promilia';

export const AZUR_PROMILIA_GAME = {
  slug: 'azur-promilia',
  name: 'Azur Promilia',
  subtitle: 'Creature-Companion Fantasy Open-World Action RPG (Version 1.0 Live in Asia)',
  developer: 'Manjuu Games',
  publisher: 'Manjuu / Yostar',
  launchDateLabel: 'Published Nov 26, 2026 (Asia: CN/JP/KR/TW) · Global Open Beta Summer 2027',
  platforms: ['PC', 'PlayStation 5', 'iOS', 'Android'],
  iconUrl: '/banners/home/icons/portal_icon_080.webp',
  bannerUrl: '/banners/games/azur-promilia-official.webp',
  updatedAt: 'Dec 22, 2026',
  statusLabel: 'Version 1.0 · Dec 17 Patch',
} as const;

export const AZUR_PROMILIA_CHARACTERS: ReadonlyArray<AzurPromiliaCharacter> = [
  // SS (Tier 0)
  {
    slug: 'minamoto-chiyo',
    name: 'Minamoto Chiyo',
    jpName: '源千代',
    element: 'Dark',
    role: 'Burst',
    shortRole: 'Dark · Burst',
    tier: 'SS',
    portraitUrl: '/banners/portraits/azur-promilia/minamoto-chiyo.webp',
    summary:
      'Dark Burst attacker consuming Hellfire stacks for Demon Hand coordinated follow-ups after her 3rd Basic Attack (+50% Demon Hand DMG with 2+ Dark Sigils). Star-Echo and Star-Ult hits shorten Charge time, making it easy to refill Hellfire with max-charged attacks.',
  },
  {
    slug: 'tushan-xiaoyu',
    name: 'Tushan Xiaoyu',
    jpName: '塗山小玉',
    element: 'Wind',
    secondaryElement: 'Light',
    role: 'Assault',
    shortRole: 'Wind/Light · Assault',
    tier: 'SS',
    portraitUrl: '/banners/portraits/azur-promilia/tushan-xiaoyu.webp',
    summary:
      'High-damage Wind/Light Assault hypercarry combining lethal AoE EX attacks with enhanced normal & charged attacks after her Star Ult and passive ATK/EX scaling.',
  },
  {
    slug: 'protagonist',
    name: 'Protagonist',
    jpName: '主人公',
    element: 'None',
    role: 'Amplify',
    shortRole: 'None · Amplify',
    tier: 'SS',
    portraitUrl: '/banners/portraits/azur-promilia/protagonist.webp',
    summary:
      'Premier universal Amplify support copying the last acquired elemental Sigil to fit any squad while boosting team ATK, DEF penetration, and all-element enemy damage taken.',
  },

  // S (Tier 1)
  {
    slug: 'rubina',
    name: 'Rubina',
    jpName: 'ルビーナ',
    element: 'Fire',
    secondaryElement: 'Thunder',
    role: 'Assault',
    shortRole: 'Fire/Thunder · Assault',
    tier: 'SS',
    portraitUrl: '/banners/portraits/azur-promilia/rubina.webp',
    summary:
      'Promoted to SS Tier-0: ammo-driven Fire/Thunder ranged Assault DPS unleashing rapid enhanced shots that stack Crit Rate while refilling full ammo bursts via Star Ult.',
  },
  {
    slug: 'shalle',
    name: 'Shalle',
    jpName: 'シャル',
    element: 'Water',
    secondaryElement: 'Light',
    role: 'Burst',
    shortRole: 'Water/Light · Burst',
    tier: 'A',
    portraitUrl: '/banners/portraits/azur-promilia/shalle.webp',
    summary:
      'Water/Light Burst specialist grouping enemies cleanly before chaining high-multiplier Light Star Ults and Sigil-fueled spear throws.',
  },
  {
    slug: 'luruka',
    name: 'Luruka',
    jpName: 'ルルカ',
    element: 'Water',
    secondaryElement: 'Ice',
    role: 'Support',
    shortRole: 'Water/Ice · Support',
    tier: 'S',
    portraitUrl: '/banners/portraits/azur-promilia/luruka.webp',
    summary:
      'Summon-based Water/Ice Support whose spirits sustain attacks, raise squad Crit Rate, taunt foes, and continue AoE healing off-field.',
  },
  {
    slug: 'morwyn',
    name: 'Morwyn',
    jpName: 'モーレン',
    element: 'Thunder',
    secondaryElement: 'Wind',
    role: 'Assault',
    shortRole: 'Thunder/Wind · Assault',
    tier: 'S',
    portraitUrl: '/banners/portraits/azur-promilia/morwyn.webp',
    summary:
      'High-tempo Thunder/Wind Assault carry chaining rapid Thunder EX procs and Skill cooldown resets via Star Ult combos.',
  },
  {
    slug: 'metsa',
    name: 'Metsa',
    jpName: 'メーツァ',
    element: 'Wood',
    secondaryElement: 'Wind',
    role: 'Support',
    shortRole: 'Wood/Wind · Support',
    tier: 'S',
    portraitUrl: '/banners/portraits/azur-promilia/metsa.webp',
    summary:
      'Top Wood/Wind Support providing team-wide exit/Ult healing alongside crowd grouping and Defense shred on charged attacks.',
  },

  // A (Tier 2)
  {
    slug: 'peipei',
    name: 'Peipei',
    jpName: 'ペイペイ',
    element: 'Earth',
    secondaryElement: 'Light',
    role: 'Burst',
    shortRole: 'Earth/Light · Burst',
    tier: 'A',
    portraitUrl: '/banners/portraits/azur-promilia/peipei.webp',
    summary:
      'Earth/Light Burst attacker grouping enemies into scaling heavy strikes with self-ramping Defense penetration.',
  },
  {
    slug: 'casbel',
    name: 'Casbel',
    jpName: 'キャスベル',
    element: 'Thunder',
    secondaryElement: 'Dark',
    role: 'Break',
    shortRole: 'Thunder/Dark · Break',
    tier: 'S',
    portraitUrl: '/banners/portraits/azur-promilia/casbel.webp',
    summary:
      'Promoted to S Tier-1: Thunder/Dark Break specialist accelerating Stance Break efficiency squad-wide and shredding gauge bars on Star Ult.',
  },
  {
    slug: 'lan-xiangzi',
    name: 'Lan Xiangzi',
    jpName: '蘭香子',
    element: 'Dark',
    secondaryElement: 'Ice',
    role: 'Amplify',
    shortRole: 'Dark/Ice · Amplify',
    tier: 'A',
    portraitUrl: '/banners/portraits/azur-promilia/lan-xiangzi.webp',
    summary:
      'Dark/Ice Amplify buffer deploying off-field coffin attacks that evolve mid-rotation to stack team-wide ATK buffs.',
  },
  {
    slug: 'maple',
    name: 'Maple',
    jpName: 'メイプル',
    element: 'Light',
    secondaryElement: 'Wood',
    role: 'Amplify',
    shortRole: 'Light/Wood · Amplify',
    tier: 'A',
    portraitUrl: '/banners/portraits/azur-promilia/maple.webp',
    summary:
      'Light/Wood Amplify support applying Light Sigils and an EX-intensity magic circle paired with Light/Wood elemental buffs.',
  },
  {
    slug: 'anais',
    name: 'Anais',
    jpName: 'アニス',
    element: 'Light',
    secondaryElement: 'Earth',
    role: 'Support',
    shortRole: 'Light/Earth · Support',
    tier: 'B',
    portraitUrl: '/banners/portraits/azur-promilia/anais.webp',
    summary:
      'Light/Earth Support blending burst instant healing and HoT regeneration with squad ATK and heavy-attack damage buffs.',
  },
  {
    slug: 'kataru',
    name: 'Kataru',
    jpName: 'カタル',
    element: 'Earth',
    secondaryElement: 'Fire',
    role: 'Amplify',
    shortRole: 'Earth/Fire · Amplify',
    tier: 'B',
    portraitUrl: '/banners/portraits/azur-promilia/kataru.webp',
    summary:
      'Defensive Earth/Fire Shield Support passing sturdy Star Ult barriers to swap-ins while amplifying enemy damage taken on switch-out.',
  },
  {
    slug: 'mity',
    name: 'Mity',
    jpName: 'ミィティ',
    element: 'Thunder',
    role: 'Amplify',
    shortRole: 'Thunder · Amplify',
    tier: 'A',
    portraitUrl: '/banners/portraits/azur-promilia/mity.webp',
    summary:
      'Thunder bow Amplify support excelling in multi-target waves with bouncing Lightning arrows and continuous team Star Ult energy regen.',
  },
  {
    slug: 'terara',
    name: 'Terara',
    jpName: 'テララ',
    element: 'Fire',
    secondaryElement: 'Wind',
    role: 'Assault',
    shortRole: 'Fire/Wind · Assault',
    tier: 'B',
    portraitUrl: '/banners/portraits/azur-promilia/terara.webp',
    summary:
      'Bruiser Fire/Wind Assault attacker pairing Flame Dance poise resistance with self-healing chained heavy strikes.',
  },
  {
    slug: 'han-youyou',
    name: 'Han Youyou',
    jpName: '寒悠悠',
    element: 'Fire',
    secondaryElement: 'Wood',
    role: 'Amplify',
    shortRole: 'Fire/Wood · Amplify',
    tier: 'B',
    portraitUrl: '/banners/portraits/azur-promilia/han-youyou.webp',
    summary:
      'Fire/Wood Amplify support boosting squad EX intensity through firework detonations and just-parries while feeding Fire Sigils.',
  },

  // B (Tier 3)
  {
    slug: 'abby',
    name: 'Abby',
    jpName: 'アビィ',
    element: 'Water',
    secondaryElement: 'Wood',
    role: 'Break',
    shortRole: 'Water/Wood · Break',
    tier: 'A',
    portraitUrl: '/banners/portraits/azur-promilia/abby.webp',
    summary:
      'Water/Wood Break attacker shredding stance gauges with charged chains and Water Sigil generation.',
  },
  {
    slug: 'faranta',
    name: 'Faranta',
    jpName: 'ファランタ',
    element: 'Wind',
    secondaryElement: 'Thunder',
    role: 'Break',
    shortRole: 'Wind/Thunder · Break',
    tier: 'A',
    portraitUrl: '/banners/portraits/azur-promilia/faranta.webp',
    summary:
      'Promoted to A Tier-2: Wind/Thunder Break unit building squad Crit Damage on follow-up chains while shattering boss stance bars.',
  },
  {
    slug: 'nono',
    name: 'Nono',
    jpName: 'ノノ',
    element: 'Earth',
    role: 'Break',
    shortRole: 'Earth · Break',
    tier: 'B',
    portraitUrl: '/banners/portraits/azur-promilia/nono.webp',
    summary:
      'Earth Breaker specializing in shortcut max-charge heavy strikes for rapid stance breaks and Earth EX procs.',
  },
  {
    slug: 'symphoria',
    name: 'Symphoria',
    jpName: 'シンフォーリア',
    element: 'Wind',
    secondaryElement: 'Wood',
    role: 'Burst',
    shortRole: 'Wind/Wood · Burst',
    tier: 'C',
    portraitUrl: '/banners/portraits/azur-promilia/symphoria.webp',
    summary:
      'Wind/Wood companion-linked attacker scaling EX damage via multi-hit coordinated strikes with her partner.',
  },
  {
    slug: 'lily',
    name: 'Lily',
    jpName: 'リリィ',
    element: 'Wind',
    role: 'Amplify',
    shortRole: 'Wind · Amplify',
    tier: 'C',
    portraitUrl: '/banners/portraits/azur-promilia/lily.webp',
    summary:
      'Wind Amplify counter-support capable of automated just-guard ripostes and incoming-hit damage mitigation on swap.',
  },
  {
    slug: 'pompom',
    name: 'Pompom',
    jpName: 'ポンポン',
    element: 'Fire',
    secondaryElement: 'Earth',
    role: 'Burst',
    shortRole: 'Fire/Earth · Burst',
    tier: 'C',
    portraitUrl: '/banners/portraits/azur-promilia/pompom.webp',
    summary:
      'Niche Fire/Earth Burst buffer amplifying Fire/Earth damage, heavy attacks, and Earth Sigil supply via Star Ult.',
  },
];

export const AZUR_PROMILIA_GACHA_SPECS = {
  systemName: 'Observations',
  characterBanner:
    "Destiny Observation (Light's Memory) — 90-pull hard pity, ~0.8% base 5★ rate, NO 50/50 (first 5★ is guaranteed featured)",
  animaBanner:
    "Bond Observation (Dream's Memory) — 80-pull hard pity, NO 50/50 on limited Anima spirits",
  standardBanner:
    "Order Observation (Star's Memory) — Standard selector milestones at 50 & 200 pulls; Beginner Banner discounts 30 pulls to 24 tickets",
} as const;

export const AZUR_PROMILIA_SYSTEMS: ReadonlyArray<AzurPromiliaSystemTopic> = [
  {
    id: 'kibo-capture',
    title: 'Kibo Companions (100% Open-World Capture, Zero Gacha)',
    summary:
      'Capture Kibo across the world with Starlink and Stella Cards; Kibo never dilute character banners and double as combat partners, Kibo Duel fighters, and Homestead automation workers.',
  },
  {
    id: 'sigils-overlimit',
    title: '3-Unit Swaps, Sigils & Overlimit Combat',
    summary:
      'Supports and Kibo generate element-specific Sigils while carries consume Sigils for Overlimit bursts, paired with Stance Break (200% damage window), dodge, and parry timing.',
  },
  {
    id: 'homestead',
    title: 'Homestead Farming & Star Journey Records',
    summary:
      'Assign spare Kibo to automated gathering, farming, and crafting loops that fuel account progression alongside guided Star Journey Record milestones.',
  },
];

export const AZUR_PROMILIA_FAQS: ReadonlyArray<AzurPromiliaFaqItem> = [
  {
    q: 'Who are the highest-ranked characters in Azur Promilia V1.0?',
    a: 'Minamoto Chiyo (Dark Burst), Tushan Xiaoyu (Wind/Light Assault), Rubina (Fire/Thunder Assault), and Protagonist (Universal Amplify) lead SS Tier-0, followed by Casbel, Luruka, Morwyn, and Metsa in S Tier-1.',
  },
  {
    q: 'Does Azur Promilia have a 50/50 gacha system?',
    a: 'No. Following beta feedback, limited Destiny Observation character banners (90-pull hard pity) and Bond Observation Anima banners (80-pull hard pity) guarantee the featured 5-star with zero 50/50 coin-flip.',
  },
  {
    q: 'Is Azur Promilia already released?',
    a: 'Yes — Version 1.0 published on November 26, 2026 across Mainland China, Japan, South Korea, Taiwan, Hong Kong, and Macao on PC, PS5, iOS, and Android. Global Open Beta is set for Summer 2027.',
  },
  {
    q: 'Do you pull Kibo creature companions from the gacha?',
    a: 'No. Kibo are caught natively during open-world exploration using Starlink and Stella Cards.',
  },
];

export const AZUR_PROMILIA_REROLL_ENTRIES: ReadonlyArray<AzurPromiliaRerollEntry> = [
  {
    slug: 'minamoto-chiyo',
    tier: 'SS',
    note: 'Top limited Dark Burst carry from the Dec 17 patch: lethal Demon Hand follow-ups, smooth Hellfire cycling, and zero 50/50 on Destiny Observation. Pairs cleanly with Casbel & Luruka.',
  },
  {
    slug: 'tushan-xiaoyu',
    tier: 'SS',
    note: 'Consensus #1 V1.0 reroll goal: unmatched Wind/Light Assault hypercarry damage, AoE EX bursts, and zero 50/50 on Destiny Observation.',
  },
  {
    slug: 'rubina',
    tier: 'S',
    note: 'Top standard ranged DPS stacking Crit Rate through enhanced Fire/Thunder ammo shots.',
  },
  {
    slug: 'shalle',
    tier: 'S',
    note: 'Strong Water/Light Burst lead capable of heavy AoE Star Ult damage when paired with Abby & Luruka.',
  },
  {
    slug: 'luruka',
    tier: 'S',
    note: 'Premier multi-element Amplify/Healer raising Max HP, DEF, and element RES while supplying Water/Light Sigils.',
  },
  {
    slug: 'morwyn',
    tier: 'S',
    note: 'High-impact Thunder/Earth Break specialist cutting enemy stagger gauges rapidly while buffing Heavy Attack DPS.',
  },
  {
    slug: 'metsa',
    tier: 'S',
    note: 'High-tempo Wind/Wood Support feeding Wind Sigils, Wind DMG buffs, and ATK speed across hypercarry rotations.',
  },
  {
    slug: 'casbel',
    tier: 'A',
    note: 'Reliable Thunder/Wood Break + ATK buffer doubling as a strong Metsa alternative in electro/wind squads.',
  },
  {
    slug: 'lan-xiangzi',
    tier: 'A',
    note: 'Versatile Wood/Ice melee Assault carry with Dodge Counter healing and high mobility.',
  },
  {
    slug: 'peipei',
    tier: 'B',
    note: 'Usable Fire/Wood Break bruiser early on, though easily replaced in limited endgame teams.',
  },
  {
    slug: 'abby',
    tier: 'B',
    note: 'Water/Ice Burst pick best utilized as a sub-DPS partner inside Shalle freeze/vaporize setups.',
  },
  {
    slug: 'faranta',
    tier: 'B',
    note: 'Wood/Wind healer-support with revive utility; outclassed offensively by Metsa and Protagonist.',
  },
];

export const AZUR_PROMILIA_TEAMS: ReadonlyArray<AzurPromiliaTeamComp> = [
  {
    id: 'minamoto-chiyo-dark-burst',
    name: 'Minamoto Chiyo Dark Team (0★ & 1★+)',
    elementFocus: 'Dark',
    badge: 'DEC 17 PATCH',
    mainSlug: 'minamoto-chiyo',
    subSlug: 'casbel',
    supportSlug: 'luruka',
    substituteSlug: 'lan-xiangzi',
    kiboNote: '0★: Nebulion / Hellmask / Black-White Muan · 1★+: Nightfall / Hellmask / Black-White Muan',
    summary: 'At 0★, pair with Casbel and Luruka for Crit Rate buffs (Chiyo equips Nebulion for +14% Dark DMG and Dark vulnerability). At 1★+ (+30% self Crit Rate), swap Luruka for Lan Xiangzi and switch Chiyo to Nightfall to avoid overcapping Crit Rate.',
  },
  {
    id: 'tushan-xiaoyu-meta',
    name: 'Tushan Xiaoyu Wind/Light Meta',
    elementFocus: 'Wind',
    badge: 'META #1',
    mainSlug: 'tushan-xiaoyu',
    subSlug: 'protagonist',
    supportSlug: 'maple',
    substituteSlug: 'metsa',
    kiboNote: 'Morfela (Main) · Frogremi (Sub & Support)',
    summary: 'Protagonist copies Wind/Light Sigils while Maple feeds Wind DMG & SP regen so Tushan Xiaoyu chains enhanced EX bursts.',
  },
  {
    id: 'morwyn-electro',
    name: 'Morwyn Electro Break Squad',
    elementFocus: 'Thunder',
    badge: 'STAGGER BREAK',
    mainSlug: 'morwyn',
    subSlug: 'mity',
    supportSlug: 'metsa',
    substituteSlug: 'casbel',
    kiboNote: 'Elec-Cutter (Main) · Radiva / Furnefy (Support)',
    summary: 'Mity & Metsa feed rapid Break pressure while Casbel can swap in to add Thunder Sigils + team ATK during Break windows.',
  },
  {
    id: 'rubina-fire-thunder',
    name: 'Rubina Fire/Thunder Ranged',
    elementFocus: 'Fire',
    badge: 'CRIT ASSAULT',
    mainSlug: 'rubina',
    subSlug: 'han-youyou',
    supportSlug: 'luruka',
    kiboNote: 'Ember-Cub / Spark-Owl · Hydro Kibo Support',
    summary: 'Unload Rubina enhanced crit ammo barrages under Han Youyou off-field pressure and Luruka survivability.',
  },
  {
    id: 'shalle-water-burst',
    name: 'Shalle Water/Light Burst',
    elementFocus: 'Water',
    badge: 'WATER NUKE',
    mainSlug: 'shalle',
    subSlug: 'abby',
    supportSlug: 'luruka',
    kiboNote: 'Tide-Fin / Hydro-Sprite (Water Sigil Stack)',
    summary: 'Abby stacks Water/Ice Sigils alongside Luruka while Shalle unleashes huge AoE Burst Star Ultimates.',
  },
  {
    id: 'terara-balanced',
    name: 'Terara Ice/Light All-Rounder',
    elementFocus: 'Ice',
    badge: 'F2P FRIENDLY',
    mainSlug: 'terara',
    subSlug: 'han-youyou',
    supportSlug: 'metsa',
    kiboNote: 'Frost-Puff · Gale-Wing Kibo',
    summary: 'Easy-to-assemble launch lineup using starter Terara parry counters alongside reliable buffs from Han Youyou & Metsa.',
  },
  {
    id: 'symphoria-flex',
    name: 'Symphoria Companion Sync',
    elementFocus: 'Wind',
    badge: 'BUDGET FLEX',
    mainSlug: 'symphoria',
    subSlug: 'protagonist',
    supportSlug: 'metsa',
    kiboNote: 'Dual Wind Kibo Partners',
    summary: 'Coordinated partner strikes pair Protagonist Sigil mimicry with Metsa Wind DMG buffs.',
  },
];

export const AZUR_PROMILIA_SELECTORS: ReadonlyArray<AzurPromiliaSelectorEntry> = [
  {
    slug: 'morwyn',
    priority: 'Top DPS',
    partnerSlugs: ['metsa', 'mity'],
    animaName: "Kitchen's Secret",
    note: '#1 Standard Attack/Break selector target for accounts lacking a dedicated Thunder/Earth carry; pairs best with Metsa.',
  },
  {
    slug: 'rubina',
    priority: 'Top DPS',
    partnerSlugs: ['luruka', 'han-youyou'],
    animaName: 'Moonlit Secret Ritual',
    note: 'Premier ranged Fire/Thunder selector pick with self-stacking Crit Rate and clean Partner synergy with Luruka.',
  },
  {
    slug: 'shalle',
    priority: 'Top DPS',
    partnerSlugs: ['abby', 'luruka'],
    animaName: 'Thoughts Fluttering in Night',
    note: 'Top Water AoE Burst selector choice; shines immediately when paired with Abby & Luruka.',
  },
  {
    slug: 'metsa',
    priority: 'Top Support',
    partnerSlugs: ['tushan-xiaoyu', 'morwyn', 'faranta'],
    animaName: 'Newbirth',
    note: 'Top overall Support selector — best-in-slot Wind & Speed buffer for Tushan Xiaoyu and flexible across Standard teams.',
  },
  {
    slug: 'luruka',
    priority: 'Top Support',
    partnerSlugs: ['rubina', 'shalle'],
    animaName: 'Call of the Spirit',
    note: 'Universal defense/HP healer-buffer elevating Rubina, Shalle, and high-pressure Endgame survival.',
  },
  {
    slug: 'casbel',
    priority: 'Solid Flex',
    partnerSlugs: ['lan-xiangzi', 'morwyn'],
    animaName: 'Thorough Cleaning!',
    note: 'Strong Thunder Sigil & Break battery if you already picked up Lan Xiangzi or Morwyn.',
  },
  {
    slug: 'lan-xiangzi',
    priority: 'Solid Flex',
    partnerSlugs: ['casbel', 'metsa'],
    animaName: 'Dream of a Thousand Dawns',
    note: 'Smooth Wood/Ice melee Assault carry with Dodge Counter healing; best paired with Casbel.',
  },
  {
    slug: 'abby',
    priority: 'Solid Flex',
    partnerSlugs: ['shalle'],
    animaName: 'Energy Resupply',
    note: 'Specialized Water/Ice partner picked mainly to complete a Shalle squad.',
  },
  {
    slug: 'faranta',
    priority: 'Solid Flex',
    partnerSlugs: ['metsa'],
    animaName: 'Beneath the Azure Sky',
    note: 'Defensive Wood/Wind revive support when extra safety matters, though Metsa takes priority.',
  },
  {
    slug: 'peipei',
    priority: 'Avoid',
    partnerSlugs: ['metsa'],
    animaName: 'N/A (Save Selector)',
    note: 'Avoid spending your 5★ selector on Peipei — pick an S-tier carry/support or build around live limited Dark Burst carry Minamoto Chiyo.',
  },
];

export const AZUR_PROMILIA_CODES: ReadonlyArray<AzurPromiliaRedeemCode> = [
  {
    code: 'AZPR1126',
    status: 'Active',
    rewards: 'Secret Rainbow Crystals ×300, Astral Vein Crystals ×30, Uni ×6,000',
    deadline: 'Valid until Nov 26, 2027 23:59 JST',
    platformNote: 'All Platforms',
  },
];
