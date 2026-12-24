import type {
  StellaSoraCharacter,
  StellaSoraCharacterBuild,
  StellaSoraContentGuide,
  StellaSoraDiscEntry,
  StellaSoraEmblemEntry,
  StellaSoraQuizEntry,
  StellaSoraResearchUpgrade,
} from '@/domain/stella-sora';
import { STELLA_SORA_CHARACTERS } from './stella-sora-data';

export const STELLA_SORA_DISCS: ReadonlyArray<StellaSoraDiscEntry> = [
  {
    slug: 'hanabi-fireworks',
    name: 'Fireworks',
    tier: 'SSS',
    element: 'Fire',
    mainStats: 'Base ATK · Fire DMG',
    imageUrl: '/banners/equipment/stella-sora/hanabi-fireworks.webp',
    source: 'Pickup / Selector Pool',
    summary: 'Fire Loss Record tailored to bullet-magazine users like Fuyuka and Amber; excels in normal-attack builds with assist skill DMG buffs.',
  },
  {
    slug: 'blank-sea-chart',
    name: 'Blank Sea Chart',
    tier: 'SSS',
    element: 'Fire',
    mainStats: 'Base ATK · Ultimate DMG',
    imageUrl: '/banners/equipment/stella-sora/blank-sea-chart.webp',
    source: 'Pickup / Selector Pool',
    summary: 'High-impact Fire party Loss Record granting a timed shield on skill activation and high sustained firepower while above 50% HP.',
  },
  {
    slug: 'what-lies-ahead',
    name: 'What Lies Ahead',
    tier: 'SSS',
    element: 'Dark',
    mainStats: 'Base ATK · Dark DMG',
    imageUrl: '/banners/equipment/stella-sora/what-lies-ahead.webp',
    source: 'Pickup / Selector Pool',
    summary: 'Core Dark party Loss Record providing permanent shield uptime via support/summon Mark triggers; strong synergy with Mistique.',
  },
  {
    slug: 'afternoon-rain',
    name: 'Afternoon Rain',
    tier: 'SSS',
    element: 'Water',
    mainStats: 'Base ATK · Ultimate DMG',
    imageUrl: '/banners/equipment/stella-sora/afternoon-rain.webp',
    source: 'Pickup / Selector Pool',
    summary: 'Water party Loss Record granting no-cooldown shields on Ultimate activation; pairs strongly with Teresa support skills.',
  },
  {
    slug: 'drifting-on-waves',
    name: 'Drifting on Waves',
    tier: 'SSS',
    element: 'Light',
    mainStats: 'Base ATK · Light DMG',
    imageUrl: '/banners/equipment/stella-sora/drifting-on-waves.webp',
    source: 'Pickup / Selector Pool',
    summary: 'Top Light Loss Record boosting Light DMG and applying Light vulnerability debuffs to enemies upon casting Ultimate.',
  },
  {
    slug: 'sound-of-old-pond',
    name: 'Sound of an Old Pond',
    tier: 'SSS',
    element: 'Water',
    mainStats: 'Base ATK · Water DMG',
    imageUrl: '/banners/equipment/stella-sora/sound-of-old-pond.webp',
    source: 'Pickup / Selector Pool',
    summary: 'Premier Water Loss Record scaling Water DMG further whenever Water Seals detonate.',
  },
  {
    slug: 'midnight-fallen-angel',
    name: 'Midnight Fallen Angel',
    tier: 'SS',
    element: 'Light',
    mainStats: 'Base ATK · Light DMG',
    imageUrl: '/banners/equipment/stella-sora/midnight-fallen-angel.webp',
    source: 'Standard Loss Record Pool',
    summary: 'Universal Light Loss Record boosting Normal, Skill, and Ultimate hits plus Light vulnerability debuffs.',
  },
  {
    slug: 'witchs-elixir',
    name: "Witch's Elixir",
    tier: 'SS',
    element: 'Dark',
    mainStats: 'Base ATK · Dark DMG',
    imageUrl: '/banners/equipment/stella-sora/witchs-elixir.webp',
    source: 'Standard Loss Record Pool',
    summary: 'Strong Umbra Loss Record tailored to Dark Support synergies and Mistique mark chains.',
  },
  {
    slug: 'pain-is-salvation',
    name: 'Pain is Salvation',
    tier: 'SS',
    element: 'Earth',
    mainStats: 'Base ATK · Earth DMG',
    imageUrl: '/banners/equipment/stella-sora/pain-is-salvation.webp',
    source: 'Standard Loss Record Pool',
    summary: 'Highly versatile Terra disc triggering extra damage procs on Earth Seal activation; ideal on Gerie normal-attack builds.',
  },
  {
    slug: 'seeking-the-strong',
    name: 'Seeking the Strong',
    tier: 'S',
    element: 'Water',
    mainStats: 'Base ATK · Boss & Elite DMG+',
    imageUrl: '/banners/equipment/stella-sora/seeking-the-strong.webp',
    source: '5-Star Selection Box',
    summary: 'Reliable boss-killer Water Loss Record obtained cleanly via the 5-Star Loss Record Selection ticket.',
  },
  {
    slug: 'lemonade-and-black-tea',
    name: 'Lemonade & Black Tea',
    tier: 'S',
    element: 'Wind',
    mainStats: 'Base ATK · Fate Card Scaling',
    imageUrl: '/banners/equipment/stella-sora/lemonade-and-black-tea.webp',
    source: 'Chivalry Medal Shop',
    summary: 'Free-to-farm Wind exchange disc surging inside Skeleton Demon Defense & Fate Card stages.',
  },
  {
    slug: 'one-shot-certainty',
    name: 'One-Shot Certainty',
    tier: 'S',
    element: 'Fire',
    mainStats: 'Base ATK · Fire Fate Card Amp',
    imageUrl: '/banners/equipment/stella-sora/one-shot-certainty.webp',
    source: 'Chivalry Medal Shop',
    summary: 'Accessible Chivalry Medal Fire disc for early Ignis accounts building toward Fireworks.',
  },
  {
    slug: 'midnight-bell',
    name: 'Midnight Bell',
    tier: 'S',
    element: 'Dark',
    mainStats: 'Base ATK · Dark Fate Card Amp',
    imageUrl: '/banners/equipment/stella-sora/midnight-bell.webp',
    source: 'Chivalry Medal Shop',
    summary: 'Dependable shop Umbra Loss Record scaling cleanly during weekly Skeleton Demon Defense.',
  },
  {
    slug: 'secret-of-happiness',
    name: 'Secret of Happiness',
    tier: 'S',
    element: 'Wind',
    mainStats: 'Base ATK · Skill & Event Amp',
    imageUrl: '/banners/equipment/stella-sora/wish-of-wishing-star.webp',
    source: 'Dec 2026 Pickup Banner',
    summary: 'December 2026 Loss Record featured alongside Kaede in the Blossoming Chunyan Village Tale event.',
  },
];

export const STELLA_SORA_EMBLEMS: ReadonlyArray<StellaSoraEmblemEntry> = [
  {
    id: 'light-pierce-emblem',
    name: 'Light Resistance Pierce Emblem',
    element: 'Light',
    slotFocus: 'Slot 1: Light Pierce · Slot 2: Main Skill Lv+ · Slot 3: Talent Lv+',
    imageUrl: '/banners/equipment/stella-sora/light-emblem.webp',
    bestUsers: 'Origin Seina, Mia, Nanoha',
    priorityStats: 'Light Pierce > Max HP% (Seina) > Skill Lv+ > Crit DMG',
  },
  {
    id: 'ignis-barrage-emblem',
    name: 'Ignis Loaded-Barrage Emblem',
    element: 'Fire',
    slotFocus: 'Slot 1: Fire Pierce · Slot 2: Normal Attack Lv+ · Slot 3: Talent Lv+',
    imageUrl: '/banners/equipment/stella-sora/fire-emblem.webp',
    bestUsers: 'Fuyuka, Chixia, Kohaku',
    priorityStats: 'Fire Pierce > Normal Attack Lv+ > Fire DMG% > Crit Rate',
  },
  {
    id: 'aqua-evade-emblem',
    name: 'Aqua Seal & Evade Emblem',
    element: 'Water',
    slotFocus: 'Slot 1: Water Pierce · Slot 2: Normal/Skill Lv+ · Slot 3: Support SP Gain',
    imageUrl: '/banners/equipment/stella-sora/water-emblem.webp',
    bestUsers: 'Chitose, Allie, Iris',
    priorityStats: 'Water Pierce > Normal Attack Lv+ > Crit DMG > Support SP',
  },
  {
    id: 'ventus-tempo-emblem',
    name: 'Ventus Domain Tempo Emblem',
    element: 'Wind',
    slotFocus: 'Slot 1: Wind Pierce · Slot 2: Main Skill Lv+ · Slot 3: Support SP Gain',
    imageUrl: '/banners/equipment/stella-sora/wind-emblem.webp',
    bestUsers: 'Nazuka, Kaede, Shia',
    priorityStats: 'Wind Pierce > Skill Lv+ > ATK% > Support SP Gain',
  },
  {
    id: 'terra-seal-emblem',
    name: 'Terra Seal Shatter Emblem',
    element: 'Earth',
    slotFocus: 'Slot 1: Earth Pierce · Slot 2: Skill/Hold Lv+ · Slot 3: Talent Lv+',
    imageUrl: '/banners/equipment/stella-sora/earth-emblem.webp',
    bestUsers: 'Gerie, Sparkla, Nazuna',
    priorityStats: 'Earth Pierce > Skill Lv+ > Crit DMG > ATK%',
  },
  {
    id: 'umbra-mark-emblem',
    name: 'Umbra Seal & SP Support Emblem',
    element: 'Dark',
    slotFocus: 'Slot 1: Dark Pierce · Slot 2: Main Skill Lv+ · Slot 3: Support SP Efficiency',
    imageUrl: '/banners/equipment/stella-sora/dark-emblem.webp',
    bestUsers: 'Mistick, Cosette, Karin',
    priorityStats: 'Dark Pierce > Support SP Gain Efficiency > Ultimate DMG',
  },
];

export const STELLA_SORA_STAR_TOWER_QUIZ: ReadonlyArray<StellaSoraQuizEntry> = [
  { question: 'What do you think is good for health?', answer: 'A balanced diet', topic: 'Health Event' },
  { question: 'What should you quit for better health?', answer: 'A sedentary lifestyle', topic: 'Health Event' },
  { question: 'What should you eat lots of to stay healthy?', answer: 'Vegetables', topic: 'Health Event' },
  { question: 'What hour counts as staying up late?', answer: '0:00 (Midnight)', topic: 'Star Tower Lore' },
  { question: 'Which number does the Star Tower like best?', answer: 'Choose 3', topic: 'Star Tower Lore' },
  { question: 'What is 2 to the 10th power?', answer: '1024', topic: 'Arithmetic Prompt' },
  { question: 'What does staying true to desire mean?', answer: 'Not worrying about the future', topic: 'Desire Event' },
  { question: 'What kind of Trekker does she prefer?', answer: 'Someone true to their desires', topic: 'Desire Event' },
  { question: 'How many notes are in one octave?', answer: '12 notes', topic: 'Music Trivia' },
  { question: 'What does aiming with high aspirations mean?', answer: 'Make a plan and carry it out', topic: 'Ambition Event' },
  { question: 'What kind of Trekker does she want to talk with?', answer: 'Someone with high aspirations', topic: 'Ambition Event' },
  { question: 'How many faces does a cube have?', answer: '6 faces', topic: 'Geometry Prompt' },
];

export const STELLA_SORA_TOWER_RESEARCH: ReadonlyArray<StellaSoraResearchUpgrade> = [
  { name: 'Lucky Coin', tier: 'Tower Research 1', effect: 'Makes your first Star Tower Upgrade Machine activation completely free.' },
  { name: 'Gold-Swallowing Trap', tier: 'Tower Research 2', effect: 'Spawns an Upgrade Machine at the convenience shop on Difficulty 4+ runs.' },
  { name: 'Set Protocol I', tier: 'Tower Research 3', effect: 'Reduces Upgrade Machine currency cost by 30 per activation.' },
  { name: 'Set Protocol II', tier: 'Tower Research 3', effect: 'Reduces Upgrade Machine currency cost by 60 per activation.' },
];

export const STELLA_SORA_CONTENT_GUIDES: ReadonlyArray<StellaSoraContentGuide> = [
  {
    id: 'star-tower-strategy',
    title: 'Star Tower Progression & Upgrade Machine',
    category: 'Core Endgame',
    summary:
      'Saving strong Star Tower Snapshot Records is the backbone of Stella Sora combat scaling and event clears.',
    bullets: [
      'Unlock Upgrade Machine early via Star Tower Research (Lucky Coin + Set Protocol) to compress reroll costs.',
      'Focus all Potential choices on a single route (Main Skill burst OR Basic Evade DPS) rather than splitting traits.',
      'Memorize or bookmark the Quiz Choice table above—correct answers grant free Potentials and Sound Notes.',
    ],
  },
  {
    id: 'emblem-sound-notes',
    title: 'Emblem Farming & Sound Note Caps',
    category: 'Character Building',
    summary:
      'Equipping high-tier Emblems with Normal Attack Level+, Pierce Res, and Elemental DMG defines endgame DPS ceilings.',
    bullets: [
      'Roll Emblems first for Resistance Penetration and Main Attack / Skill Level +2/+3 rolls.',
      'Match Sound Note harmonies inside Star Tower runs to activate secondary Support Loss Record passives.',
    ],
  },
  {
    id: 'beginner-daily-routine',
    title: 'Beginner Progression & Daily Routine',
    category: 'Beginner Guide',
    summary:
      'Fastest account Authority Leveling loop using Dispatch Missions, Cocochat bonding, and Motivation management.',
    bullets: [
      'Complete Starter Challenges early to unlock your free 5-Star Loss Record Selection Box.',
      'Keep your top 3-Trekker elemental core leveled to max cap before building a secondary element for Boss Raids.',
    ],
  },
  {
    id: 'dec2026-chunyan-village-kaede',
    title: 'Dec 2026 Event: Blossoming Chunyan Village Tale & Kaede',
    category: 'Dec 2026 Event',
    summary:
      'Overview of the December 4, 2026 maintenance event featuring new Trekker Kaede and the Secret of Happiness Loss Record banner.',
    bullets: [
      'Featured Dec 2026 Pickup Banners: New Trekker Kaede (CV: Ayaka Murata) and Loss Record "Secret of Happiness" alongside active rerun pickups.',
      'Clear event challenge stages early to trade event currency for Trekker ascension mats, Emblems, and pulls before shop reset.',
    ],
  },
  {
    id: 'fast-reroll-routes',
    title: 'Fast Reroll: 33-Pull (10 Min) vs 54–64-Pull (15–20 Min) Route',
    category: 'Reroll Strategy',
    summary:
      'Step-by-step fast guest reroll routes comparing quick 10-minute resets with Authority Lv.2 extended pulls and deferred Redraw locking.',
    bullets: [
      '33-Pull Route (~10 min): Log in as Guest, finish intro, defer Start Dash Redraw via top-left Back button, claim Mail pulls, and roll Pickup/Standard banners.',
      '54–64-Pull Route (~15–20 min): Push Authority Level to Lv.2 for extra launch tickets before deciding whether to keep the account.',
      'Always roll Pickup/Standard pulls BEFORE finalizing your Start Dash Infinite Redraw so you never accidentally lock a duplicate.',
    ],
  },
];

const STELLA_SIGNATURE_OVERRIDES: Record<string, Partial<StellaSoraCharacterBuild>> = {
  'origin-seina': {
    overview:
      'Firstlight Noya (Origin Seina) tops Light tier lists with dual Greatsword/Longsword stances whose slashes scale directly with Max HP and Light Resistance Penetration.',
    emblemSets: [
      {
        name: 'Longsword Continuous Skill Route',
        pieces: 'Potential Focus: Swordform Switch + Light Pierce',
        priorityStats: 'Max HP% > Light Pierce > Skill Level+ > Crit DMG',
        imageUrl: '/banners/equipment/stella-sora/light-emblem.webp',
        rarity: 'SS',
        href: '/stella-sora/discs#light-pierce-emblem',
        note: 'Time Second Main Skill activations right before cooldowns to stay locked in high-hits Longsword stance.',
      },
      {
        name: 'Greatsword Heavy Basic Route',
        pieces: 'Potential Focus: DEF Penetration + Normal Attack Amp',
        priorityStats: 'Max HP% > Normal Attack+ > Crit Rate',
        imageUrl: '/banners/equipment/stella-sora/light-emblem.webp',
        rarity: 'S',
        href: '/stella-sora/discs#light-pierce-emblem',
        note: 'High burst single-hit option against slow armored bosses.',
      },
    ],
  },
  fuyuka: {
    overview:
      'Fuyuka leads Fire squads with bullet-reloading basic combos triggered after her Main Skill plus a target-tracking Ultimate that never whiffs agile bosses.',
    emblemSets: [
      {
        name: 'Ignis Loaded-Combo Tree',
        pieces: 'Potential Focus: Ammo Capacity + Ultimate Tracking',
        priorityStats: 'Fire DMG% > ATK% > Normal Attack Level+ > Crit DMG',
        imageUrl: '/banners/equipment/stella-sora/fire-emblem.webp',
        rarity: 'SS',
        href: '/stella-sora/discs#ignis-barrage-emblem',
        note: 'Maintain 100% loaded bullet uptime between skills to shred Star Tower waves.',
      },
    ],
  },
  chitose: {
    overview:
      'Chitose anchors flagship Aqua teams via high-speed evades canceling into Final Strikes, weaving Serpent Phantoms that detonate Water Seals continuously.',
  },
};

export function getStellaSoraCharacterBuild(slug: string): StellaSoraCharacterBuild | null {
  const ch: StellaSoraCharacter | undefined = STELLA_SORA_CHARACTERS.find((item) => item.slug === slug);
  if (!ch) return null;

  const matchedDiscs = STELLA_SORA_DISCS.filter((d) => d.element === ch.element);
  const discPool = matchedDiscs.length >= 2 ? matchedDiscs : [
    ...(matchedDiscs.length > 0 ? matchedDiscs : []),
    ...STELLA_SORA_DISCS.filter((d) => !matchedDiscs.includes(d)),
  ];
  const bestDiscs = discPool.slice(0, 3).map((d, idx) => ({
    name: d.name,
    rank: idx === 0 ? `BiS (${d.tier})` : `${d.tier} Alt`,
    stats: d.mainStats,
    imageUrl: d.imageUrl,
    rarity: d.tier,
    href: `/stella-sora/discs#${d.slug}`,
    reason: d.summary,
  }));

  const emblemMatch =
    STELLA_SORA_EMBLEMS.find((e) => e.element === ch.element) ?? STELLA_SORA_EMBLEMS[0];
  const isSupport = ch.role === 'Supporter';
  const override = STELLA_SIGNATURE_OVERRIDES[ch.slug];

  return {
    overview: override?.overview ?? `${ch.summary} Functions as a core ${ch.element} ${ch.role} across ${ch.attackType} encounters.`,
    ratings: [
      { label: 'Overall Tier', value: ch.tier, isTier: true },
      { label: 'Element', value: ch.element, isTier: false },
      { label: 'Range / Role', value: `${ch.attackType} · ${ch.role}`, isTier: false },
    ],
    strengths: [
      `Pure-${ch.element} squads trigger Elemental Seal detonations—never mix conflicting elements on your main carry slot.`,
      `At Level 70+, farm Emblems (${emblemMatch.name}) targeting Resistance Pierce first, then Main Skill / Normal Level+ rolls.`,
      `Keep all Star Tower Snapshot Potentials focused on a single build route (${isSupport ? 'Support SP & Seals' : 'Main Skill or Normal DPS'}).`,
    ],
    bestDiscs: override?.bestDiscs ?? bestDiscs,
    emblemSets: override?.emblemSets ?? [
      {
        name: `${emblemMatch.name}`,
        pieces: emblemMatch.slotFocus,
        priorityStats: emblemMatch.priorityStats,
        imageUrl: emblemMatch.imageUrl,
        rarity: 'SS',
        href: `/stella-sora/discs#${emblemMatch.id}`,
        note: `Commit your Star Tower Snapshot strictly to one specialization path (Skill Burst or Normal DPS) to maximize multipliers.`,
      },
      {
        name: 'Sound Note Support Harmony',
        pieces: 'Loss Record Sub-Slot Sync',
        priorityStats: isSupport ? 'Support SP Efficiency > HP% > Skill Haste' : 'ATK% > Skill Haste > Crit Rate',
        imageUrl: bestDiscs[1]?.imageUrl ?? bestDiscs[0].imageUrl,
        rarity: 'S',
        href: `/stella-sora/discs#${discPool[1]?.slug ?? discPool[0].slug}`,
        note: `Match ${ch.element} Sound Notes inside Star Tower floors so Loss Record assist passives stay 100% active.`,
      },
    ],
    mainStatsBySlot: [
      { slot: 'Emblem Slot 1 (Lv.70+)', stat: `${ch.element} Resistance Pierce / Core DMG%`, iconUrl: emblemMatch.imageUrl },
      { slot: 'Emblem Slot 2 (Lv.70+)', stat: isSupport ? 'Support Skill Lv+ / Haste' : 'Main Skill Lv+ or Normal Attack Lv+' },
      { slot: 'Emblem Slot 3 (Lv.70+)', stat: isSupport ? 'Support SP Gain Efficiency' : 'Talent Level+ / Crit DMG' },
      { slot: 'Main Loss Record', stat: bestDiscs[0]?.stats || `${ch.element} Scaling`, iconUrl: bestDiscs[0]?.imageUrl },
    ],
    substatPriority: emblemMatch.priorityStats,
    skillPriority: [
      {
        name: isSupport ? 'Support Skill & Seal Application' : 'Main Skill',
        priority: '1st (Max)',
        note: `Backbone of ${ch.name} elemental seal generation and Potential tree procs.`,
      },
      {
        name: 'Ultimate Skill',
        priority: '2nd',
        note: 'Massive boss punish burst when enemy break gauges open.',
      },
      {
        name: 'Basic Attack & Talent',
        priority: '3rd',
        note: 'Level higher for Normal-Attack specialists such as Fuyuka and Chitose.',
      },
    ],
    dupePriority: [
      { level: 'Talent 1 (Awakening 1)', impact: 'Key Upgrade', summary: `Adds flat parameter scaling and smoothens ${ch.element} Seal cycling.` },
      { level: 'Talent 3 (Awakening 3)', impact: 'Spike', summary: 'Raises maximum skill cap and Potential burst damage noticeably.' },
    ],
    rotationSteps: [
      `Drop matching ${ch.element} Support skills first to apply elemental marks and pickup buffs.`,
      `Activate ${ch.name} Main Skill to trigger Potential form/ammo/field effects immediately.`,
      `Trigger Ultimate inside buff overlap and collect Star Tower delivery buffs when fighting elites.`,
    ],
  };
}
