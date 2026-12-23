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
  updatedAt: 'Dec 23, 2026',
  statusLabel: 'Version 1.0 · Dec 17 Patch',
} as const;

export const AZUR_PROMILIA_CHARACTERS: ReadonlyArray<AzurPromiliaCharacter> = [
  // SS (Tier 0) — 4 units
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
      'Ammo-driven Fire/Thunder ranged Assault DPS unleashing rapid enhanced shots that consume Sigils for sustained burst while boosting Crit stats via talents and Anima.',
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

  // S (Tier 1) — 4 units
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
      'Thunder/Dark Break specialist accelerating Stance Break efficiency squad-wide and shredding gauge bars on Star Ult.',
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

  // A (Tier 2) — 7 units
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
      'Wind/Thunder Break unit building squad Crit Damage on follow-up chains while shattering boss stance bars.',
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

  // B (Tier 3) — 5 units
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

  // C (Tier 4) — 3 units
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
    'Blade Concealing a Flame Heart (Destiny Observation) — Dec 17, 2026 – Jan 5, 2027. 90-pull hard pity, ~0.8% base 5★ rate, NO 50/50 (first 5★ is guaranteed Minamoto Chiyo).',
  animaBanner:
    'Lone Sword to Its Sheath (Bond Observation) — Dec 17, 2026 – Jan 5, 2027. 80-pull hard pity, NO 50/50 (first 5★ is guaranteed Phantom Blade Slash).',
  standardBanner:
    "Order Observation (Star's Memory) — Standard selector milestones at 50 & 200 pulls; Beginner Banner discounts 30 pulls to 24 tickets.",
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
    note: 'Dark Burst — current Dec 17 – Jan 5 limited Destiny Observation pickup; Hellfire + Demon Hand coordinated damage, zero 50/50 at 90 pulls.',
  },
  {
    slug: 'rubina',
    tier: 'S',
    note: 'Fire/Thunder Assault — high-tempo enhanced ammo attacks & Crit Rate scaling.',
  },
  {
    slug: 'luruka',
    tier: 'S',
    note: 'Water/Ice Support — summon spirits providing off-field AoE healing, Crit Rate buffs, and taunt.',
  },
  {
    slug: 'morwyn',
    tier: 'S',
    note: 'Thunder/Wind Assault — rapid Thunder EX procs and Star Ult skill resets.',
  },
  {
    slug: 'metsa',
    tier: 'S',
    note: 'Wood/Wind Support — team healing, crowd grouping, and DEF shred on charged attacks.',
  },
  {
    slug: 'casbel',
    tier: 'A',
    note: 'Thunder/Dark Break — raises squad Stance Break efficiency and shreds boss stance bars.',
  },
  {
    slug: 'lan-xiangzi',
    tier: 'A',
    note: 'Dark/Ice Amplify — off-field coffin attacks stacking team ATK buffs; top partner for Minamoto Chiyo.',
  },
  {
    slug: 'shalle',
    tier: 'A',
    note: 'Water/Light Burst — enemy grouping into high-multiplier Light Star Ult bursts.',
  },
  {
    slug: 'peipei',
    tier: 'B',
    note: 'Earth/Light Burst — enemy grouping and self-ramping DEF penetration.',
  },
  {
    slug: 'abby',
    tier: 'B',
    note: 'Water/Wood Break — stance gauge shredding and Water Sigil generation.',
  },
  {
    slug: 'faranta',
    tier: 'B',
    note: 'Wind/Thunder Break — stance break efficiency and follow-up squad Crit DMG buffs.',
  },
];

export const AZUR_PROMILIA_TEAMS: ReadonlyArray<AzurPromiliaTeamComp> = [
  {
    id: 'minamoto-chiyo-dark-burst',
    name: 'Minamoto Chiyo Dark Team (0★ & 1★+)',
    elementFocus: 'Dark',
    badge: '',
    mainSlug: 'minamoto-chiyo',
    subSlug: 'casbel',
    supportSlug: 'luruka',
    substituteSlug: 'lan-xiangzi',
    kiboNote: '0★: Nebulion / Hellmask / Black-White Muan · 1★+: Nightfall / Hellmask / Black-White Muan',
    summary:
      'At 0★, pair with Casbel and Luruka for Crit Rate buffs (Chiyo equips Nebulion for +14% Dark DMG and Dark vulnerability). At 1★+ (+30% self Crit Rate), swap Luruka for Lan Xiangzi and switch Chiyo to Nightfall to avoid overcapping Crit Rate.',
  },
  {
    id: 'tushan-xiaoyu-meta',
    name: 'Tushan Xiaoyu Wind/Light Squad',
    elementFocus: 'Wind',
    badge: '',
    mainSlug: 'tushan-xiaoyu',
    subSlug: 'protagonist',
    supportSlug: 'maple',
    substituteSlug: 'metsa',
    kiboNote: 'Morfela / Frogremi / Frogremi',
    summary:
      'Protagonist copies Wind/Light Sigils while Maple feeds Wind DMG & EX buffs so Tushan Xiaoyu chains enhanced EX bursts (Metsa can sub for Maple for extra Wind Sigils and Wind DMG buff on Star Ult).',
  },
  {
    id: 'rubina-fire-thunder',
    name: 'Rubina Fire/Thunder Squad',
    elementFocus: 'Fire',
    badge: '',
    mainSlug: 'rubina',
    subSlug: 'protagonist',
    supportSlug: 'casbel',
    substituteSlug: 'faranta',
    kiboNote: 'Dragblaze / Radiva / Nine-Tails of Dream Blossom',
    summary:
      'Protagonist supplies copied Fire/Thunder Sigils while Casbel accelerates Stance Break (swap in Faranta for higher Break on bosses, or Mity for extra Thunder Sigils in general play).',
  },
  {
    id: 'morwyn-electro',
    name: 'Morwyn Thunder/Wind Squad',
    elementFocus: 'Thunder',
    badge: '',
    mainSlug: 'morwyn',
    subSlug: 'mity',
    supportSlug: 'casbel',
    substituteSlug: 'metsa',
    kiboNote: 'Elec-Cutter / Radiva / Rurunefi',
    summary:
      'Mity feeds Thunder Sigils and Star Ult energy while Casbel drives Stance Break (swap in Metsa for healing, grouping, and DEF shred).',
  },
  {
    id: 'shalle-water-burst',
    name: 'Shalle Water/Light Burst Squad',
    elementFocus: 'Water',
    badge: '',
    mainSlug: 'shalle',
    subSlug: 'abby',
    supportSlug: 'luruka',
    substituteSlug: 'protagonist',
    kiboNote: 'Yellow Albi / Azdran / Amaltheia',
    summary:
      'Abby shreds stance gauges and feeds Water Sigils alongside Luruka healing/Crit buffs while Shalle delivers Water/Light Burst Ults (Protagonist can sub in for universal Sigil supply and all-element DMG boost).',
  },
  {
    id: 'terara-balanced',
    name: 'Terara Fire/Wind Squad',
    elementFocus: 'Fire',
    badge: '',
    mainSlug: 'terara',
    subSlug: 'han-youyou',
    supportSlug: 'metsa',
    substituteSlug: 'protagonist',
    kiboNote: 'Dragblaze / Crimsol / Ceresia',
    summary:
      'Han Youyou supplies Fire Sigils and EX intensity buffs alongside Metsa healing and grouping while Terara chains Flame Dance heavy strikes (Protagonist can sub for Han Youyou).',
  },
  {
    id: 'symphoria-flex',
    name: 'Symphoria Wind/Wood Squad',
    elementFocus: 'Wind',
    badge: '',
    mainSlug: 'symphoria',
    subSlug: 'protagonist',
    supportSlug: 'metsa',
    substituteSlug: 'lily',
    kiboNote: 'Morfela / Foundy / Frogremi',
    summary:
      "Protagonist copies Wind Sigils alongside Metsa buffs for Symphoria's multi-hit companion attacks (Lily can sub for Protagonist to supply Wind Sigils and Protection shields).",
  },
];

export const AZUR_PROMILIA_SELECTORS: ReadonlyArray<AzurPromiliaSelectorEntry> = [
  {
    slug: 'morwyn',
    priority: 'Top DPS',
    partnerSlugs: ['casbel', 'metsa'],
    animaName: 'Kitchen Secret',
    note: 'Thunder/Wind Assault carry with rapid Thunder EX procs and Star Ult cooldown resets; pairs best with Casbel or Metsa.',
  },
  {
    slug: 'rubina',
    priority: 'Top DPS',
    partnerSlugs: ['casbel', 'protagonist'],
    animaName: 'Secret Ritual Under the Moon',
    note: 'SS-tier ranged Fire/Thunder Assault DPS with sustained Sigil-fueled enhanced shots; pairs cleanly with Casbel & Protagonist.',
  },
  {
    slug: 'shalle',
    priority: 'Top DPS',
    partnerSlugs: ['abby', 'luruka'],
    animaName: 'Thoughts Flapping in the Night',
    note: 'Water/Light AoE Burst attacker; excels when paired with Abby & Luruka for Water Sigil generation and Crit/healing buffs.',
  },
  {
    slug: 'metsa',
    priority: 'Top Support',
    partnerSlugs: ['peipei', 'morwyn', 'tushan-xiaoyu'],
    animaName: 'Newborn',
    note: 'Top Wood/Wind Support offering team healing, crowd grouping, and DEF shred across Peipei, Morwyn, and Tushan Xiaoyu squads.',
  },
  {
    slug: 'luruka',
    priority: 'Top Support',
    partnerSlugs: ['shalle', 'minamoto-chiyo'],
    animaName: 'Voice of Spirit',
    note: 'Water/Ice summon Support providing off-field AoE healing, Crit Rate buffs, and taunt for Shalle and 0★ Minamoto Chiyo.',
  },
  {
    slug: 'casbel',
    priority: 'Solid Flex',
    partnerSlugs: ['morwyn', 'rubina', 'minamoto-chiyo'],
    animaName: 'Thorough Cleaning!',
    note: 'S-tier Thunder/Dark Break specialist accelerating squad Stance Break efficiency for Morwyn, Rubina, and Minamoto Chiyo.',
  },
  {
    slug: 'lan-xiangzi',
    priority: 'Solid Flex',
    partnerSlugs: ['minamoto-chiyo', 'casbel'],
    animaName: 'Dream of a Thousand Dawns',
    note: 'Dark/Ice Amplify buffer stacking team-wide ATK buffs via off-field coffin attacks; top partner for Minamoto Chiyo.',
  },
  {
    slug: 'abby',
    priority: 'Solid Flex',
    partnerSlugs: ['shalle', 'luruka'],
    animaName: 'Energy Supply',
    note: 'Water/Wood Break partner for Shalle, shredding stance gauges while feeding Water Sigils.',
  },
  {
    slug: 'faranta',
    priority: 'Solid Flex',
    partnerSlugs: ['rubina', 'casbel'],
    animaName: 'Under Azure Skies',
    note: 'Wind/Thunder Break unit raising squad Crit DMG on follow-up chains while shattering boss stance bars.',
  },
  {
    slug: 'peipei',
    priority: 'Avoid',
    partnerSlugs: ['metsa'],
    animaName: 'Save Selector',
    note: 'Earth/Light Burst unit; lowest priority compared to SS/S selector picks.',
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
