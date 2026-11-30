import type {
  StellaSoraCharacter,
  StellaSoraCharacterBuild,
  StellaSoraContentGuide,
  StellaSoraDiscEntry,
  StellaSoraQuizEntry,
  StellaSoraResearchUpgrade,
} from '@/domain/stella-sora';
import { STELLA_SORA_CHARACTERS } from './stella-sora-data';

export const STELLA_SORA_DISCS: ReadonlyArray<StellaSoraDiscEntry> = [
  {
    slug: 'hanabi-fireworks',
    name: 'Fireworks',
    tier: 'SS',
    element: 'Fire',
    mainStats: 'Base ATK · Fire DMG & Crit',
    source: 'Pickup / Selector Pool',
    summary: 'Premier Ignis Loss Record elevating normal-attack and burst scaling on Fuyuka & Chixia.',
  },
  {
    slug: 'blank-sea-chart',
    name: 'Blank Sea Chart',
    tier: 'SS',
    element: 'Water',
    mainStats: 'Base ATK · Water Evade & Normal DMG',
    source: 'Pickup / Selector Pool',
    summary: 'Core Aqua SS Loss Record built for Chitose dash-reset Final Strike rotations.',
  },
  {
    slug: 'what-lies-ahead',
    name: 'What Lies Ahead',
    tier: 'SS',
    element: 'Light',
    mainStats: 'Max HP · Light Skill & Stance DMG',
    source: 'Pickup / Selector Pool',
    summary: 'Best-in-slot SS Loss Record for Firstlight Noya (Origin Seina) whose slashes scale directly off Max HP.',
  },
  {
    slug: 'afternoon-rain',
    name: 'Afternoon Rain',
    tier: 'SS',
    element: 'Wind',
    mainStats: 'Base ATK · Wind Area & Speed',
    source: 'Pickup / Selector Pool',
    summary: 'Top Ventus SS Loss Record boosting Nazuka field DPS and squad skill tempo.',
  },
  {
    slug: 'drifting-on-waves',
    name: 'Drifting on Waves',
    tier: 'SS',
    element: 'Water',
    mainStats: 'Base ATK · Aqua Skill Multiplier',
    source: 'Pickup / Selector Pool',
    summary: 'High-impact SS Aqua disc amplifying Main Skill & free-Ultimate procs on Allie and Chitose.',
  },
  {
    slug: 'sound-of-old-pond',
    name: 'Sound of an Old Pond',
    tier: 'SS',
    element: 'Earth',
    mainStats: 'Base ATK · Terra Tap/Hold Amp',
    source: 'Pickup / Selector Pool',
    summary: 'Best Terra SS disc amplifying Sparkla skill combos and Gerie domain control.',
  },
  {
    slug: 'midnight-fallen-angel',
    name: 'Midnight Fallen Angel',
    tier: 'S',
    element: 'Light',
    mainStats: 'Base ATK · Light All-Hit Amp',
    source: 'Standard Loss Record Pool',
    summary: 'Universal Light Loss Record boosting Normal, Skill, and Ultimate hits plus Light vuln debuffs.',
  },
  {
    slug: 'witchs-elixir',
    name: "Witch's Elixir",
    tier: 'S',
    element: 'Dark',
    mainStats: 'Base ATK · Dark Mark & Summon Amp',
    source: 'Standard Loss Record Pool',
    summary: 'Strong Umbra Loss Record tailored to Dark Support synergies and Karin mark chains.',
  },
  {
    slug: 'pain-is-salvation',
    name: 'Pain is Salvation',
    tier: 'S',
    element: 'Earth',
    mainStats: 'Base ATK · Normal/Skill & Seal Trigger',
    source: 'Standard Loss Record Pool',
    summary: 'Highly versatile Terra disc triggering extra damage procs on Earth Seal activation; ideal on Gerie.',
  },
  {
    slug: 'seeking-the-strong',
    name: 'Seeking the Strong',
    tier: 'S',
    element: 'Water',
    mainStats: 'Base ATK · Boss & Elite DMG+',
    source: '5-Star Selection Box',
    summary: 'Reliable boss-killer Water Loss Record obtained cleanly via the 5-Star Loss Record Selection ticket.',
  },
  {
    slug: 'lemonade-and-black-tea',
    name: 'Lemonade & Black Tea',
    tier: 'A',
    element: 'Wind',
    mainStats: 'Base ATK · Fate Card Scaling',
    source: 'Chivalry Medal Shop',
    summary: 'Free-to-farm Wind exchange disc surging inside Skeleton Demon Defense & Fate Card stages.',
  },
  {
    slug: 'one-shot-certainty',
    name: 'One-Shot Certainty',
    tier: 'A',
    element: 'Fire',
    mainStats: 'Base ATK · Fire Fate Card Amp',
    source: 'Chivalry Medal Shop',
    summary: 'Accessible Chivalry Medal Fire disc for early Ignis accounts building toward Fireworks.',
  },
  {
    slug: 'midnight-bell',
    name: 'Midnight Bell',
    tier: 'A',
    element: 'Dark',
    mainStats: 'Base ATK · Dark Fate Card Amp',
    source: 'Chivalry Medal Shop',
    summary: 'Dependable shop Umbra Loss Record scaling cleanly during weekly Skeleton Demon Defense.',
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
];

const STELLA_SIGNATURE_OVERRIDES: Record<string, Partial<StellaSoraCharacterBuild>> = {
  'origin-seina': {
    overview:
      'Firstlight Noya (Origin Seina) tops AppMedia Light tier lists with dual Greatsword/Longsword stances whose slashes scale directly with Max HP and Light Resistance Penetration.',
    emblemSets: [
      {
        name: 'Longsword Continuous Skill Route',
        pieces: 'Potential Focus: Swordform Switch + Light Pierce',
        priorityStats: 'Max HP% > Light Pierce > Skill Level+ > Crit DMG',
        note: 'Time Second Main Skill activations right before cooldowns to stay locked in high-hits Longsword stance.',
      },
      {
        name: 'Greatsword Heavy Basic Route',
        pieces: 'Potential Focus: DEF Penetration + Normal Attack Amp',
        priorityStats: 'Max HP% > Normal Attack+ > Crit Rate',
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
  const discPool = matchedDiscs.length >= 2 ? matchedDiscs : STELLA_SORA_DISCS.slice(0, 3);
  const bestDiscs = discPool.slice(0, 3).map((d, idx) => ({
    name: d.name,
    rank: idx === 0 ? 'BiS (SS)' : `${d.tier} Alt`,
    stats: d.mainStats,
    reason: d.summary,
  }));

  const override = STELLA_SIGNATURE_OVERRIDES[ch.slug];

  return {
    overview: override?.overview ?? `${ch.summary} Functions as a core ${ch.element} ${ch.role} across ${ch.attackType} encounters.`,
    bestDiscs: override?.bestDiscs ?? bestDiscs,
    emblemSets: override?.emblemSets ?? [
      {
        name: `${ch.element} Specialist Emblem Setup`,
        pieces: `Main Role: ${ch.role} · Range: ${ch.attackType}`,
        priorityStats: `${ch.element} DMG% > Resistance Pierce > Main Skill Lv+ > Crit`,
        note: `Commit your Star Tower Snapshot strictly to one specialization path (Skill Burst or Normal DPS) to maximize multipliers.`,
      },
      {
        name: 'Sound Note Support Harmony',
        pieces: 'Loss Record Sub-Slot Sync',
        priorityStats: 'ATK% > Skill Haste > HP%',
        note: `Match ${ch.element} Sound Notes inside Star Tower floors so Loss Record assist passives stay 100% active.`,
      },
    ],
    skillPriority: [
      {
        name: ch.role === 'Supporter' ? 'Support Skill & Seal Application' : 'Main Skill',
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
