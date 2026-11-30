import type {
  StellaSoraCharacter,
  StellaSoraFaqItem,
  StellaSoraRedeemCode,
  StellaSoraRerollEntry,
  StellaSoraTeamComp,
} from '@/domain/stella-sora';

export const STELLA_SORA_GAME = {
  slug: 'stella-sora',
  name: 'Stella Sora',
  shortName: 'Stella Sora',
  iconUrl: '/banners/home/icons/portal_icon_041.webp',
  bannerUrl: '/banners/games/stella-sora-official-en.webp',
  developer: 'Yostar',
  platforms: 'PC · iOS · Android',
  patchLabel: 'Live Global & JP',
} as const;

export const STELLA_SORA_CHARACTERS: ReadonlyArray<StellaSoraCharacter> = [
  {
    slug: 'origin-seina',
    name: 'Firstlight Noya',
    jpName: '原点セイナ',
    element: 'Light',
    role: 'Attacker',
    attackType: 'Melee',
    shortRole: 'Light · Melee Attacker',
    tier: 'SS',
    portraitUrl: '/banners/portraits/stella-sora/origin-seina.webp',
    summary:
      'Dual-stance Light frontline carry switching between Greatsword DEF-pierce normal attacks and rapid Longsword skill combos scaling with Max HP.',
  },
  {
    slug: 'fuyuka',
    name: 'Fuyuka',
    jpName: 'フユカ',
    element: 'Fire',
    role: 'Attacker',
    attackType: 'Melee',
    shortRole: 'Fire · Melee Attacker',
    tier: 'SS',
    portraitUrl: '/banners/portraits/stella-sora/fuyuka.webp',
    summary:
      'Top Fire Main Attacker whose loaded-magazine basic attacks shred waves while her homing ultimate lands full hits even on mobile bosses.',
  },
  {
    slug: 'chitose',
    name: 'Chitose',
    jpName: 'チトセ',
    element: 'Water',
    role: 'Attacker',
    attackType: 'Melee',
    shortRole: 'Water · Melee Attacker',
    tier: 'S',
    portraitUrl: '/banners/portraits/stella-sora/chitose.webp',
    summary:
      'High-mobility Water swordswoman supporting both sustained basic-attack DPS builds and burst boss break specializations.',
  },
  {
    slug: 'shia',
    name: 'Shia',
    jpName: 'シア',
    element: 'Light',
    role: 'Attacker',
    attackType: 'Ranged',
    shortRole: 'Light · Ranged Attacker',
    tier: 'S',
    portraitUrl: '/banners/portraits/stella-sora/shia.webp',
    summary:
      'Autonomous drone-assisted Light marksman delivering uninterrupted DPS while repositioning and pinpointing ground-targeted ultimates.',
  },
  {
    slug: 'nazuna',
    name: 'Nazuna',
    jpName: 'ナズナ',
    element: 'Earth',
    role: 'Supporter',
    attackType: 'Ranged',
    shortRole: 'Earth · Supporter',
    tier: 'S',
    portraitUrl: '/banners/portraits/stella-sora/nazuna.webp',
    summary:
      'Essential Earth Supporter whose random slot draws either boost party firepower or restore full Trekker HP between Monolith floors.',
  },
  {
    slug: 'nazuka',
    name: 'Nazuka',
    jpName: 'ナツカ',
    element: 'Wind',
    role: 'Balancer',
    attackType: 'Ranged',
    shortRole: 'Wind · Ranged Balancer',
    tier: 'S',
    portraitUrl: '/banners/portraits/stella-sora/nazuka.webp',
    summary:
      'Versatile Wind Balancer combining off-field fire support with enemy slow zones across floral field AoE zones.',
  },
  {
    slug: 'sparkle',
    name: 'Sparkla',
    jpName: 'スパクル',
    element: 'Earth',
    role: 'Attacker',
    attackType: 'Ranged',
    shortRole: 'Earth · Ranged Attacker',
    tier: 'S',
    portraitUrl: '/banners/portraits/stella-sora/sparkle.webp',
    summary:
      'Technical Earth Attacker rewarding disciplined tap vs. hold skill inputs with soaring sustained DPS when built properly.',
  },
  {
    slug: 'chaton',
    name: 'Chaton',
    jpName: 'シャトン',
    element: 'Fire',
    role: 'Attacker',
    attackType: 'Ranged',
    shortRole: 'Fire · Ranged Attacker',
    tier: 'S',
    portraitUrl: '/banners/portraits/stella-sora/chaton.webp',
    summary:
      'Smooth Fire marksman converting normal attacks into ultimate-scaled damage after activation for dependable sustained clears.',
  },
  {
    slug: 'karin',
    name: 'Karin',
    jpName: 'カリン',
    element: 'Dark',
    role: 'Attacker',
    attackType: 'Ranged',
    shortRole: 'Dark · Ranged Attacker',
    tier: 'S',
    portraitUrl: '/banners/portraits/stella-sora/karin.webp',
    summary:
      'Mark-focused Dark DPS who chains basic attacks onto marked targets, synergy-scaling with dual normal+ultimate Loss Records.',
  },
  {
    slug: 'ellie',
    name: 'Allie',
    jpName: 'エリー',
    element: 'Water',
    role: 'Attacker',
    attackType: 'Melee',
    shortRole: 'Water · Melee Attacker',
    tier: 'S',
    portraitUrl: '/banners/portraits/stella-sora/ellie.webp',
    summary:
      'Flexible Water Attacker triggering gauge-free follow-up ultimates from main skill activations in either Sweep or Purge routes.',
  },
  {
    slug: 'eleanor',
    name: 'Eleanor',
    jpName: 'エレノア',
    element: 'Dark',
    role: 'Attacker',
    attackType: 'Melee',
    shortRole: 'Dark · Melee Attacker',
    tier: 'A',
    portraitUrl: '/banners/portraits/stella-sora/eleanor.webp',
    summary:
      'Dependable frontline Dark striker delivering balanced AoE slashes and consistent elemental seal procs.',
  },
  {
    slug: 'hotaru',
    name: 'Firefly',
    jpName: 'ホタル',
    element: 'Fire',
    role: 'Attacker',
    attackType: 'Ranged',
    shortRole: 'Fire · Ranged Attacker',
    tier: 'A',
    portraitUrl: '/banners/portraits/stella-sora/hotaru.webp',
    summary:
      'Steady Fire Attacker pairing well with Ignition buffs for mid-game Monolith floors.',
  },
  {
    slug: 'otoha',
    name: 'Otoha',
    jpName: 'オトハ',
    element: 'Wind',
    role: 'Attacker',
    attackType: 'Ranged',
    shortRole: 'Wind · Ranged Attacker',
    tier: 'A',
    portraitUrl: '/banners/portraits/stella-sora/otoha.webp',
    summary:
      'Agile Wind carry who pairs cleanly with Nazuka and Nanoha to maintain uninterrupted elemental mark uptime.',
  },
  {
    slug: 'tona',
    name: 'Donna',
    jpName: 'トーナ',
    element: 'Water',
    role: 'Supporter',
    attackType: 'Ranged',
    shortRole: 'Water · Supporter',
    tier: 'A',
    portraitUrl: '/banners/portraits/stella-sora/tona.webp',
    summary:
      'Key Aqua Support generating pickup delivery buffs during combat; essential alongside Chitose and Freesia.',
  },
  {
    slug: 'wraith',
    name: 'Wraith',
    jpName: 'レイス',
    element: 'Dark',
    role: 'Attacker',
    attackType: 'Ranged',
    shortRole: 'Dark · Ranged Attacker',
    tier: 'A',
    portraitUrl: '/banners/portraits/stella-sora/wraith.webp',
    summary:
      'Long-range Dark Trekker offering steady backline pressure in Umbra squads.',
  },
  {
    slug: 'grey',
    name: 'Gerie',
    jpName: 'グレイ',
    element: 'Earth',
    role: 'Attacker',
    attackType: 'Melee',
    shortRole: 'Earth · Melee Attacker',
    tier: 'A',
    portraitUrl: '/banners/portraits/stella-sora/grey.webp',
    summary:
      'High-value Start Dash Earth Attacker gaining sharp damage bonuses while fighting inside her deployed domain circle.',
  },
  {
    slug: 'minerva',
    name: 'Minova',
    jpName: 'ミネルバ',
    element: 'Light',
    role: 'Balancer',
    attackType: 'Melee',
    shortRole: 'Light · Balancer',
    tier: 'A',
    portraitUrl: '/banners/portraits/stella-sora/minerva.webp',
    summary:
      'Core standard 5-Star Light Balancer anchoring Light squads alongside Firstlight Noya and Shia.',
  },
  {
    slug: 'nanoha',
    name: 'Nanoha',
    jpName: 'ナノハ',
    element: 'Wind',
    role: 'Attacker',
    attackType: 'Melee',
    shortRole: 'Wind · Melee Attacker',
    tier: 'A',
    portraitUrl: '/banners/portraits/stella-sora/nanoha.webp',
    summary:
      'Fast melee Wind Trekker well suited to starter Ventus comps and fluid dash combos.',
  },
  {
    slug: 'freesia',
    name: 'Freesia',
    jpName: 'フリージア',
    element: 'Water',
    role: 'Balancer',
    attackType: 'Melee',
    shortRole: 'Water · Balancer',
    tier: 'B',
    portraitUrl: '/banners/portraits/stella-sora/freesia.webp',
    summary:
      'Dedicated Water Balancer whose off-field support slots directly into flagship Chitose Aqua teams.',
  },
  {
    slug: 'chixia',
    name: 'Chixia',
    jpName: 'チーシア',
    element: 'Fire',
    role: 'Balancer',
    attackType: 'Melee',
    shortRole: 'Fire · Balancer',
    tier: 'B',
    portraitUrl: '/banners/portraits/stella-sora/chixia.webp',
    summary:
      'Top Start Dash Flame Balancer combining sweeping brush combos with multi-hit flame bursts.',
  },
];

export const STELLA_SORA_REROLL_ENTRIES: ReadonlyArray<StellaSoraRerollEntry> = [
  {
    slug: 'chixia',
    tier: 'SS',
    note: '#1 Start Dash target alongside Gerie and Nazuna. Excels in multi-hit Flame clearing and pairs seamlessly with Fuyuka.',
  },
  {
    slug: 'grey',
    tier: 'SS',
    note: 'Premier Earth Start Dash DPS dealing boosted domain damage around deployed traps; key partner for Nazuna.',
  },
  {
    slug: 'nazuna',
    tier: 'SS',
    note: 'Must-have Earth Supporter for Monolith sustain thanks to on-demand party healing between waves.',
  },
  {
    slug: 'freesia',
    tier: 'S',
    note: 'Strong Water Balancer prioritized when building around Chitose in the Aqua composition.',
  },
  {
    slug: 'nanoha',
    tier: 'S',
    note: 'Fast Wind starter carry offering smooth early progression for Ventus squads.',
  },
  {
    slug: 'minerva',
    tier: 'S',
    note: 'Only standard 5-Star Light Balancer—lock in if targeting a Firstlight Noya + Shia Lux squad.',
  },
  {
    slug: 'tona',
    tier: 'A',
    note: 'High-impact Aqua delivery buffer to keep on the same Start Dash draw as Chitose or Freesia.',
  },
  {
    slug: 'otoha',
    tier: 'A',
    note: 'Solid Wind secondary carry pairing smoothly with Nazuka.',
  },
  {
    slug: 'wraith',
    tier: 'A',
    note: 'Reliable Umbra backline unit when paired with Karin or Dark SR supports.',
  },
];

export const STELLA_SORA_TEAMS: ReadonlyArray<StellaSoraTeamComp> = [
  {
    id: 'aqua-chitose',
    name: 'Chitose Aqua Evade Comp',
    elementFocus: 'Water',
    mainSlug: 'chitose',
    supportSlugs: ['freesia', 'tona'],
    substituteSlug: 'ellie',
    substituteNote: 'Run Allie as secondary Water main if Chitose is unavailable; prioritize dodge-reset final strikes and Donna support letters.',
    buildNotes:
      'Pick Hydra/Shadow Mirror potential traits on Chitose to weave basic attacks cleanly after skills while picking up Donna delivery buffs.',
  },
  {
    id: 'ignis-fuyuka',
    name: 'Fuyuka Ignis Burst Comp',
    elementFocus: 'Fire',
    mainSlug: 'fuyuka',
    supportSlugs: ['chixia', 'chaton'],
    substituteSlug: 'hotaru',
    substituteNote: 'Firefly substitutes cleanly into the second Ignis support slot during early account progression.',
    buildNotes:
      'Maintain bullet stacks on Fuyuka via Main Skill uptime and drop homing Ultimates immediately when bosses stagger.',
  },
  {
    id: 'lux-origin-seina',
    name: 'Firstlight Noya Lux Dual-Stance',
    elementFocus: 'Light',
    mainSlug: 'origin-seina',
    supportSlugs: ['shia', 'minerva'],
    substituteSlug: 'tona',
    substituteNote: 'Pair HP-scaling Loss Records on Firstlight Noya while Shia drones add continuous Light pressure.',
    buildNotes:
      'Alternate Greatsword piercing ultimates and rapid Longsword skill combos while scaling Max HP & Light Pierce traits.',
  },
  {
    id: 'ventus-nazuka',
    name: 'Nazuka Ventus Floral Comp',
    elementFocus: 'Wind',
    mainSlug: 'nazuka',
    supportSlugs: ['nanoha', 'otoha'],
    substituteSlug: 'tona',
    substituteNote: 'Keep enemies slowed inside floral fields so Nanoha and Otoha land full multi-hit strings.',
    buildNotes:
      'Drop floral slow fields centered on elite waves before unleashing Nanoha dash rotations.',
  },
  {
    id: 'terra-sparkle',
    name: 'Sparkla Terra Control Comp',
    elementFocus: 'Earth',
    mainSlug: 'sparkle',
    supportSlugs: ['nazuna', 'grey'],
    substituteSlug: 'chixia',
    substituteNote: 'Nazuna heals between Monolith stages while Gerie anchors tight arena fights.',
    buildNotes:
      'Commit strictly to either tap-skill or hold-skill potential trees on Sparkla and summon Nazuna hearts when topping off HP.',
  },
  {
    id: 'umbra-karin',
    name: 'Karin Umbra Mark Comp',
    elementFocus: 'Dark',
    mainSlug: 'karin',
    supportSlugs: ['wraith', 'eleanor'],
    substituteSlug: 'nazuna',
    substituteNote: 'Slot any utility healer on high-damage Monolith endurance floors.',
    buildNotes:
      'Build Hunting Instinct stacks for continuous Dark marks and equip Loss Records boosting both Normal Attack and Ultimate damage.',
  },
];

export const STELLA_SORA_CODES: ReadonlyArray<StellaSoraRedeemCode> = [
  {
    code: 'MAO2025XMAS',
    status: 'Expired',
    rewards: 'Star Shards x900, Luxury Gift Selection Box x1',
    deadline: 'Expired Jan 13, 2026 (Archive Record)',
  },
];

export const STELLA_SORA_FAQS: ReadonlyArray<StellaSoraFaqItem> = [
  {
    q: 'Who are the SS-Tier Trekkers in Stella Sora right now?',
    a: 'AppMedia places Firstlight Noya (Light Melee Attacker) and Fuyuka (Fire Melee Attacker) at the top of the current Main Trekker Tier List, followed closely by Chitose, Shia, and Nazuka.',
  },
  {
    q: 'Who should I pick in the Start Dash Infinite Redraw gacha?',
    a: 'Chixia, Gerie, and Nazuna are the top Start Dash reroll picks per AppMedia, while Freesia, Nanoha, and Minova serve as strong secondary targets matching your chosen elemental squad.',
  },
  {
    q: 'How are Stella Sora teams structured?',
    a: 'Every squad runs 1 Main active Trekker supported by 2 off-field Support Trekkers of the matching element to stack elemental seals and trigger potential synergies inside the Star Tower.',
  },
  {
    q: 'Where do I enter Stella Sora serial codes?',
    a: 'Visit the official Stella Sora portal website, open More -> Serial Code Exchange, enter your player UID and code, and claim rewards from your in-game mailbox.',
  },
];
