import type {
  NteCharacter,
  NteCharacterBuild,
  NteContentGuide,
  NteGearSetEntry,
  NteWeaponEntry,
} from '@/domain/nte';
import { NTE_CHARACTERS } from './nte-data';

export const NTE_WEAPONS: ReadonlyArray<NteWeaponEntry> = [
  {
    slug: 'b-side-of-the-moon',
    name: 'B-Side of the Moon',
    tier: 'SS',
    arcDisc: 'Liquid',
    mainStats: 'ATK 570 · Crit Rate & Skill DMG',
    bestUsers: ['akane-rin'],
    summary:
      'Akane Rin signature Ver 1.4 5-Star Liquid Arc Disc from the Sun-Moon-Star Special Scout. Maximizes wide-area Propagation burst and empowers enhanced skill rotations.',
  },
  {
    slug: 'crimson-flash',
    name: 'Crimson Flash',
    tier: 'SS',
    arcDisc: 'Liquid',
    mainStats: 'ATK 512 · Crit Rate & Dodge Buff',
    bestUsers: ['akane-rin', 'daffodil'],
    summary:
      'High-value 4-Star/standard Liquid alternative praised on AppMedia for fluid handling and reliable Phase/Dark normal + skill uptime.',
  },
  {
    slug: 'eclipse-nocturne',
    name: 'Eclipse Nocturne',
    tier: 'SS',
    arcDisc: 'Solid',
    mainStats: 'ATK 564 · Curse & Finisher DMG',
    bestUsers: ['zanko', 'kurobane', 'shinku'],
    summary:
      'Premier Solid Arc Disc accelerating Finisher charge and scaling Curse/Light heavy-hit combos across boss phases.',
  },
  {
    slug: 'dawn-requiem',
    name: 'Dawn Requiem',
    tier: 'SS',
    arcDisc: 'Liquid',
    mainStats: 'ATK 560 · Anomaly Mastery',
    bestUsers: ['lacrimosa', 'irohi'],
    summary:
      'Top Liquid Arc Disc amplifying Esper Link reaction multipliers for Sigil Overlay hypercarries and high-frequency healers.',
  },
  {
    slug: 'spirit-lantern-arc',
    name: 'Spirit Lantern Arc',
    tier: 'SS',
    arcDisc: 'Gas',
    mainStats: 'ATK 498 · Team ATK & Energy Regen',
    bestUsers: ['rinko', 'zero', 'sagiri'],
    summary:
      'Best-in-slot Gas support Arc Disc generating team Esper energy after triggering any Mudburn or Surge Charge reaction.',
  },
  {
    slug: 'surge-capacitor',
    name: 'Surge Capacitor',
    tier: 'S',
    arcDisc: 'Plasma',
    mainStats: 'ATK 540 · Delay & Crit DMG',
    bestUsers: ['chaos', 'hathor', 'nanally', 'shade'],
    summary:
      'Consistent Plasma Arc Disc rewarding frequent dodge counters and Finisher triggers with stacking Crit DMG.',
  },
  {
    slug: 'pitch-black-youth',
    name: 'Pitch-Black Youth Fantasy',
    tier: 'S',
    arcDisc: 'Liquid',
    mainStats: 'ATK 490 · Flat ATK Scaling',
    bestUsers: ['akane-rin', 'lacrimosa'],
    summary:
      'Accessible F2P Liquid fallback delivering straightforward ATK% scaling until you acquire B-Side of the Moon.',
  },
  {
    slug: 'cursebound-prism',
    name: 'Cursebound Prism',
    tier: 'S',
    arcDisc: 'Gas',
    mainStats: 'ATK 485 · DEF Shred & Shielding',
    bestUsers: ['adler', 'hania', 'xun'],
    summary:
      'Versatile Gas utility disc strengthening party shields and extending enemy DEF-down windows during Mudburn loops.',
  },
  {
    slug: 'breaker-core-mk4',
    name: 'Breaker Core Mk.IV',
    tier: 'S',
    arcDisc: 'Solid',
    mainStats: 'ATK 510 · Boss Break Efficiency',
    bestUsers: ['hakuzo', 'taygedo', 'jiuyuan'],
    summary:
      'Dedicated stagger Solid Arc Disc built for Sub-DPS and frontline brawlers breaking elite shields quickly.',
  },
  {
    slug: 'hethereau-standard-disc',
    name: 'Hethereau Standard Disc',
    tier: 'A',
    arcDisc: 'Gas',
    mainStats: 'ATK 455 · HP & Early Clear',
    bestUsers: ['mint', 'edgar', 'skia'],
    summary:
      'Dependable early-story progression disc easily refinable while completing Hethereau anomaly commissions.',
  },
];

export const NTE_GEAR_SETS: ReadonlyArray<NteGearSetEntry> = [
  {
    id: 'propagation-edge',
    name: 'Phase Propagation Edge',
    bonus: '2pc: Phase DMG +12% · 4pc: +24% Skill & Propagation DMG after Esper Link',
    mainStats: 'Body: Crit Rate/DMG · Core: Phase DMG% · Drive: ATK%',
    substats: 'Crit Rate > Crit DMG > ATK% > Anomaly Charge',
    recommendedFor: 'Akane Rin, Chaos, Hathor, Aurelia',
  },
  {
    id: 'mudburn-echo',
    name: 'Mudburn Echo Regiment',
    bonus: '2pc: Curse/Dark DMG +12% · 4pc: +30% Mudburn & Sigil Overlay reaction scaling',
    mainStats: 'Body: Crit Rate/DMG · Core: Curse/Dark DMG% · Drive: ATK% / Mastery',
    substats: 'Crit DMG > Crit Rate > Anomaly Mastery > ATK%',
    recommendedFor: 'Zankou, Lacrimosa, Blackbird, Fadia',
  },
  {
    id: 'surge-resonance',
    name: 'Surge Resonance Circuit',
    bonus: '2pc: Light DMG +12% · 4pc: Refills 18% Finisher Gauge on Genesis / Surge Charge',
    mainStats: 'Body: Crit Rate · Core: Light DMG% · Drive: ATK%',
    substats: 'Crit Rate > Energy Regen > ATK% > Crit DMG',
    recommendedFor: 'Shinku, Esper Zero, Hotori',
  },
  {
    id: 'spirit-sanctuary',
    name: 'Spirit Sanctuary Attire',
    bonus: '2pc: Healing & Shield +15% · 4pc: +20% Team ATK for 12s after Support Skill',
    mainStats: 'Body: Healing% / HP% · Core: HP% / Energy · Drive: Energy Regen',
    substats: 'Energy Regen > HP% > DEF% > Effect Hit',
    recommendedFor: 'Iroi, Linko, Sakiri, Adler, Haniel',
  },
  {
    id: 'breaker-impact',
    name: 'Anomaly Breaker Harness',
    bonus: '2pc: Break Efficiency +15% · 4pc: Team Crit DMG +18% when target Staggers',
    mainStats: 'Body: Crit Rate · Core: Break% / ATK% · Drive: ATK%',
    substats: 'Break Efficiency > Crit Rate > ATK% > Crit DMG',
    recommendedFor: 'Daffodil, Jiuyuan, Baicang, Chiz',
  },
];

export const NTE_GACHA_BANNERS: ReadonlyArray<{
  readonly title: string;
  readonly priority: string;
  readonly window: string;
  readonly featured: string;
  readonly summary: string;
}> = [
  {
    title: 'Akane Rin Limited Pickup Scout',
    priority: '★★★★★ Pull Priority',
    window: 'Ver 1.4 Featured Rotation',
    featured: 'Akane Rin (SS Phase Main DPS)',
    summary:
      'Highest-value Ver 1.4 character banner. Secures the #1 Phase Propagation hypercarry before rolling weapon scouts.',
  },
  {
    title: 'Sun-Moon-Star Special Arc Disc Scout',
    priority: '★★★★☆ Weapon Priority',
    window: 'Ver 1.4 Featured Rotation',
    featured: 'B-Side of the Moon (Signature Liquid Arc Disc)',
    summary:
      'Worth targeting once Akane Rin is secured to unlock her 570-ATK Crit signature disc and empower live-area slashes.',
  },
];

export const NTE_CONTENT_GUIDES: ReadonlyArray<NteContentGuide> = [
  {
    id: 'off-orbit-dusk-ring',
    title: 'Off-Orbit Endgame: Dusk Ring Line (Lv.65)',
    category: 'Endgame Content',
    summary:
      'Bi-weekly high-difficulty boss challenge rewarding Square Stones and upgrade mats; weak to Light and Phase anomalies.',
    bullets: [
      'Stage Conditions: Lv.65 bosses Weak to Light & Phase — deploy Akane Rin Phase or Shinku Surge Charge cores.',
      'Recommended AppMedia Squad: Chaos + Hathor + Hotori + Haniel (Swap Fadia for sustain or Esper Zero for instant Esper Link).',
      'Always trigger Delay reactions right before elite charge attacks to extend your damage window.',
    ],
  },
  {
    id: 'pixel-overflow-clear',
    title: 'Pixel Overflow & Multi-Wave Modes',
    category: 'Wave Content',
    summary:
      'Fast-paced timed wave-clear arena where enemy grouping and off-field AoE Sub-DPS uptime determine S-Rank speed clears.',
    bullets: [
      'Bring Sakiri or Linko to pull spread-out spawns into a tight cluster before swapping to Akane Rin or Zankou.',
      'Equip 4pc Surge Resonance on Light carriers to cycle Finishers back-to-back between wave spawns.',
    ],
  },
  {
    id: 'stamina-boost-farming',
    title: 'Stamina Boost & Material Priority',
    category: 'Progression',
    summary:
      'Double-reward Stamina Boost windows multiply Square Stone economy—save your stored batteries for Gear Sets & Skill mats.',
    bullets: [
      'Max out your main carries Ascension & Weapon Level first before farming 4pc Gear Set substats.',
      'Clear Hethereau commission shops weekly for free 4-Star Arc Disc refinement cores.',
    ],
  },
  {
    id: 'ver14-first-week',
    title: 'New Player Ver 1.4 First-Week Roadmap',
    category: 'Beginner Guide',
    summary:
      'Fastest Day-1 to Endgame account progression covering story unlocks, code redemption, and Anomaly Link mastery.',
    bullets: [
      'Redeem NTEGIFT, COMEBACK, DRAGONGIRL, and LACRIMOSA0603 immediately after clearing the tutorial.',
      'Invest resources strictly in 1 core 4-Esper squad (1 Main DPS, 1 Sub-DPS, 1 Reaction Enabler, 1 Healer/Buffer) until Level 50.',
    ],
  },
];

const NTE_SIGNATURE_OVERRIDES: Record<string, Partial<NteCharacterBuild>> = {
  'akane-rin': {
    overview:
      'Akane Rin is Ver 1.4 best Phase Main DPS. Once your team triggers a Delay Esper Link, her Harmonize and Live-Area skills refresh Delay automatically every 3s for nonstop wide-area annihilation.',
    bestWeapons: [
      {
        name: 'B-Side of the Moon',
        rank: 'SS (BiS)',
        stats: 'ATK 570 · Crit Rate',
        reason: 'Signature Liquid disc maximizing Propagation skill bursts and enhanced slash scaling.',
      },
      {
        name: 'Crimson Flash',
        rank: 'S',
        stats: 'ATK 512 · Crit DMG',
        reason: 'Best non-signature 4-Star option for fluid combo speed and consistent Phase DPS.',
      },
      {
        name: 'Pitch-Black Youth Fantasy',
        rank: 'A (F2P)',
        stats: 'ATK 490 · ATK%',
        reason: 'Easy-to-refine starter Liquid disc until signature upgrade.',
      },
    ],
    dupePriority: [
      { level: 'C1 (1st Awakening)', impact: 'High', summary: 'Extends Delay aura uptime and widens Live-Area AoE radius.' },
      { level: 'C2 (2nd Awakening)', impact: 'Spike', summary: 'Significantly boosts Finisher multiplier against Delayed bosses.' },
      { level: 'C4 / C6', impact: 'Endgame', summary: 'Turns Akane Rin into a self-sustaining hypercarry across Off-Orbit stages.' },
    ],
  },
  irohi: {
    overview:
      'Iroi is NTE premier Spirit Support, combining full-team healing, emergency revive utility, and fast Finisher rotation support across every endgame team.',
    bestWeapons: [
      { name: 'Dawn Requiem', rank: 'SS (BiS)', stats: 'ATK 560 · Mastery', reason: 'Amplifies Spirit Link sustain and buff duration.' },
      { name: 'Spirit Lantern Arc', rank: 'S', stats: 'ATK 498 · Energy', reason: 'Smooths team Ultimate cycling inside Surge Charge comps.' },
    ],
  },
  zanko: {
    overview:
      'Zankou anchors Curse Mudburn squads by allowing Mudburn reaction stacks to layer directly onto bosses when paired with Linko and Sakiri.',
    bestWeapons: [
      { name: 'Eclipse Nocturne', rank: 'SS (BiS)', stats: 'ATK 564 · Curse DMG', reason: 'Maximizes stacked Mudburn & Finisher burst output.' },
      { name: 'Breaker Core Mk.IV', rank: 'S', stats: 'ATK 510 · Break', reason: 'Strong backup Solid disc for break-heavy Dusk Ring Line bosses.' },
    ],
  },
};

export function getNteCharacterBuild(slug: string): NteCharacterBuild | null {
  const ch: NteCharacter | undefined = NTE_CHARACTERS.find((item) => item.slug === slug);
  if (!ch) return null;

  const isSupport = ch.role === 'Support';
  const defaultGear = isSupport
    ? [
        {
          name: 'Spirit Sanctuary Attire',
          pieces: '4-Piece Set',
          priorityStats: 'Energy Regen > HP% > Effect Hit > DEF%',
          note: `Empowers ${ch.name} party sustain and triggers +20% Team ATK buffs on Support Skill activation.`,
        },
        {
          name: 'Anomaly Breaker Harness (2pc Flex)',
          pieces: '2-Piece + 2-Piece',
          priorityStats: 'Energy Regen > Break% > HP%',
          note: 'Viable budget mix while farming a full 4pc Spirit Sanctuary set.',
        },
      ]
    : [
        {
          name: ch.element === 'Curse' || ch.element === 'Dark' ? 'Mudburn Echo Regiment' : ch.element === 'Light' ? 'Surge Resonance Circuit' : 'Phase Propagation Edge',
          pieces: '4-Piece Set',
          priorityStats: 'Crit Rate > Crit DMG > ATK% > Anomaly Mastery',
          note: `Best-in-slot 4pc gear set tuned for ${ch.element} ${ch.role} multipliers and Esper Link bursts.`,
        },
        {
          name: 'Anomaly Breaker Harness',
          pieces: '2-Piece Combo',
          priorityStats: 'Crit Rate > Break Efficiency > ATK%',
          note: 'Strong 2pc pairing when fighting high-shield Dusk Ring Line bosses.',
        },
      ];

  const matchingDiscs = NTE_WEAPONS.filter(
    (w) => w.arcDisc === ch.arcDisc || w.bestUsers.includes(ch.slug)
  );
  const discList = (matchingDiscs.length >= 2 ? matchingDiscs : NTE_WEAPONS.slice(0, 3))
    .slice(0, 3)
    .map((w, idx) => ({
      name: w.name,
      rank: idx === 0 ? 'BiS Pick' : w.tier === 'SS' ? 'Alt SS' : `${w.tier} Option`,
      stats: w.mainStats,
      reason: w.summary,
    }));

  const override = NTE_SIGNATURE_OVERRIDES[ch.slug];

  return {
    overview: override?.overview ?? `${ch.summary} Excels inside ${ch.element} Esper Link setups using ${ch.arcDisc} Arc Discs.`,
    bestWeapons: override?.bestWeapons ?? discList,
    gearSets: override?.gearSets ?? defaultGear,
    skillPriority: [
      {
        name: isSupport ? 'Special Skill & Team Buffs' : 'Enhanced Skill & Main Combo',
        priority: '1st (Max)',
        note: `Primary source of ${ch.name} value in Ver 1.4 anomaly clears.`,
      },
      {
        name: 'Finisher (Ultimate)',
        priority: '2nd (Lv.8+)',
        note: 'Massive burst window triggered immediately after Esper Link reactions.',
      },
      {
        name: 'Normal Attack & Passive',
        priority: '3rd',
        note: 'Level consistently once core Skill & Finisher breakpoints are unlocked.',
      },
    ],
    dupePriority: override?.dupePriority ?? [
      {
        level: 'C1 (1st Awakening)',
        impact: 'High Value',
        summary: `Improves rotation fluidity and ${ch.element} resource generation.`,
      },
      {
        level: 'C2 (2nd Awakening)',
        impact: 'Strong Spike',
        summary: 'Boosts Esper Link reaction damage and core Finisher scaling.',
      },
    ],
    rotationSteps: isSupport
      ? [
          `Open with ${ch.name} Special Skill to trigger team buffs or enemy grouping before swapping.`,
          `Trigger ${ch.element} Esper Link on cooldown so your Main DPS unlocks full 4pc gear bonuses.`,
          `Save Finisher for boss stagger windows or emergency party recovery.`,
        ]
      : [
          `Have your Support apply opening debuffs and trigger ${ch.element} Esper Link.`,
          `Switch to ${ch.name} and unleash empowered Special Skill chains inside the buff window.`,
          `Unload ${ch.name} Finisher as soon as enemy shields break or Mudburn/Propagation stacks peak.`,
        ],
  };
}
