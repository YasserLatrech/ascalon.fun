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
    imageUrl: '/banners/equipment/nte/b-side-of-the-moon.webp',
    bestUsers: ['akane-rin'],
    summary:
      'Akane Rin signature Ver 1.4 5-Star Liquid Arc Disc from the Sun-Moon-Star Special Scout. Maximizes wide-area Propagation burst and empowers enhanced skill rotations.',
  },
  {
    slug: 'swift-cotton',
    name: 'Swift Cotton',
    tier: 'SS',
    arcDisc: 'Liquid',
    mainStats: 'ATK 512 · Crit Rate & Dodge Buff',
    imageUrl: '/banners/equipment/nte/swift-cotton.webp',
    bestUsers: ['akane-rin', 'lacrimosa', 'irohi'],
    summary:
      'Top accessible Liquid Arc Disc for Akane Rin, Lacrimosa, and Iroi, boosting fluid handling and enhanced skill uptime.',
  },
  {
    slug: 'false-gate',
    name: 'False Gate',
    tier: 'SS',
    arcDisc: 'Liquid',
    mainStats: 'ATK 556 · Healing & Support Amp',
    imageUrl: '/banners/equipment/nte/false-gate.webp',
    bestUsers: ['irohi'],
    summary:
      'Iroi best-in-slot Liquid Arc Disc reinforcing Spirit healing output, team survivability, and smooth Esper Link cycling.',
  },
  {
    slug: 'pitch-black-youth',
    name: 'Pitch-Black Youth Fantasy',
    tier: 'SS',
    arcDisc: 'Liquid',
    mainStats: 'ATK 490 · Flat ATK Scaling',
    imageUrl: '/banners/equipment/nte/pitch-black-youth.webp',
    bestUsers: ['daffodil', 'irohi', 'akane-rin'],
    summary:
      'Top SS Liquid Arc Disc for Daffodil and strong alternative for Iroi and Akane Rin, delivering reliable ATK% and break-window scaling.',
  },
  {
    slug: 'heart-eating-blade',
    name: 'Heart-Eating Blade',
    tier: 'SS',
    arcDisc: 'Gas',
    mainStats: 'ATK 564 · Curse & Mudburn DMG',
    imageUrl: '/banners/equipment/nte/heart-eating-blade.webp',
    bestUsers: ['zanko'],
    summary:
      'Zankou signature Gas Arc Disc accelerating Finisher charge and scaling stacked Curse Mudburn bursts across boss phases.',
  },
  {
    slug: 'crime-and-punishment',
    name: 'Crime and Punishment',
    tier: 'SS',
    arcDisc: 'Gas',
    mainStats: 'ATK 560 · Sub-DPS & Follow-Up Amp',
    imageUrl: '/banners/equipment/nte/crime-and-punishment.webp',
    bestUsers: ['kurobane'],
    summary:
      'Blackbird signature Gas Arc Disc multiplying off-field follow-up bursts and Esper Link reaction chains.',
  },
  {
    slug: 'walkies-doggo',
    name: 'Walkies Doggo',
    tier: 'SS',
    arcDisc: 'Gas',
    mainStats: 'ATK 505 · Sub-DPS & Break Amp',
    imageUrl: '/banners/equipment/nte/walkies-doggo.webp',
    bestUsers: ['sagiri', 'kurobane', 'zanko'],
    summary:
      'Sakiri best-in-slot SS Gas Arc Disc and reliable secondary option for Blackbird and Zankou with easy activation and boss-stagger bonus damage.',
  },
  {
    slug: 'astro-caller',
    name: 'Astro Caller',
    tier: 'SS',
    arcDisc: 'Plasma',
    mainStats: 'ATK 498 · Team ATK & Energy Regen',
    imageUrl: '/banners/equipment/nte/astro-caller.webp',
    bestUsers: ['rinko'],
    summary:
      'Linko signature Plasma Arc Disc generating team Esper energy after triggering Mudburn or Surge Charge reactions.',
  },
  {
    slug: 'flame-soul-hurricane',
    name: 'Flame Soul Hurricane',
    tier: 'SS',
    arcDisc: 'Plasma',
    mainStats: 'ATK 520 · Surge & Delay Crit',
    imageUrl: '/banners/equipment/nte/flame-soul-hurricane.webp',
    bestUsers: ['hathor', 'rinko'],
    summary:
      'Hathor best-in-slot SS Plasma Arc Disc rewarding frequent dodge counters and Finisher triggers with stacking Crit DMG.',
  },
  {
    slug: 'crimson-mirage',
    name: 'Crimson Mirage',
    tier: 'SS',
    arcDisc: 'Collect',
    mainStats: 'ATK 562 · Light / Finisher Amp',
    imageUrl: '/banners/equipment/nte/crimson-mirage.webp',
    bestUsers: ['shinku'],
    summary:
      'Shinku signature Collect Arc Disc surging Surge Charge rotations and Finisher burst multipliers.',
  },
  {
    slug: 'omni-desire',
    name: 'Omni-Desire',
    tier: 'SS',
    arcDisc: 'Collect',
    mainStats: 'ATK 545 · Anomaly Mastery & CRIT',
    imageUrl: '/banners/equipment/nte/omni-desire.webp',
    bestUsers: ['chaos', 'shinku'],
    summary:
      'Chaos best-in-slot SS Collect Arc Disc and co-best option for Shinku amplifying Esper Link multipliers and burst windows.',
  },
  {
    slug: 'indomitable-brocade',
    name: 'Indomitable Brocade',
    tier: 'S',
    arcDisc: 'Plasma',
    mainStats: 'ATK 495 · Team Support & Shield',
    imageUrl: '/banners/equipment/nte/indomitable-brocade.webp',
    bestUsers: ['rinko', 'nanally', 'hathor'],
    summary:
      'Reliable S-rank Plasma support disc boosting party barrier potency and Energy Regen on Link swaps.',
  },
];

export const NTE_GEAR_SETS: ReadonlyArray<NteGearSetEntry> = [
  {
    id: 'street-fist-king',
    name: 'Street Fist King (Drive Core)',
    bonus: '2pc: Phase/ATK +12% · 4pc: +26% Enhanced Skill & Propagation DMG after Esper Link',
    mainStats: 'Body: Crit Rate/DMG · Core: Phase DMG% · Drive: ATK%',
    substats: 'Crit Rate > Crit DMG > ATK% > Anomaly Charge',
    imageUrl: '/banners/equipment/nte/street-fist-king.webp',
    recommendedFor: 'Akane Rin, Chaos, Hathor, Aurelia',
  },
  {
    id: 'devils-blood-curse',
    name: 'Devil’s Blood: Curse Regiment',
    bonus: '2pc: Curse/Dark DMG +12% · 4pc: +30% Mudburn & Sigil Overlay reaction scaling',
    mainStats: 'Body: Crit Rate/DMG · Core: Curse/Dark DMG% · Drive: ATK% / Mastery',
    substats: 'Crit DMG > Crit Rate > Anomaly Mastery > ATK%',
    imageUrl: '/banners/equipment/nte/devils-blood-curse.webp',
    recommendedFor: 'Zankou, Blackbird, Lacrimosa, Fadia',
  },
  {
    id: 'lost-light',
    name: 'Lost Light Drive Circuit',
    bonus: '2pc: Light DMG +12% · 4pc: Refills 18% Finisher Gauge on Genesis / Surge Charge',
    mainStats: 'Body: Crit Rate · Core: Light DMG% · Drive: ATK%',
    substats: 'Crit Rate > Energy Regen > ATK% > Crit DMG',
    imageUrl: '/banners/equipment/nte/lost-light.webp',
    recommendedFor: 'Shinku, Esper Zero, Hotori',
  },
  {
    id: 'forest-firefly-heart',
    name: 'Forest Firefly Heart Attire',
    bonus: '2pc: Healing & Shield +15% · 4pc: +20% Team ATK for 12s after Support Skill',
    mainStats: 'Body: Healing% / HP% · Core: HP% / Energy · Drive: Energy Regen',
    substats: 'Energy Regen > HP% > DEF% > Effect Hit',
    imageUrl: '/banners/equipment/nte/forest-firefly-heart.webp',
    recommendedFor: 'Iroi, Linko, Sakiri, Adler, Haniel',
  },
  {
    id: 'sonic-hedgehog',
    name: 'Sonic Hedgehog Drive Block',
    bonus: '2pc: Break Efficiency +15% · 4pc: Team Crit DMG +18% when target Staggers',
    mainStats: 'Body: Crit Rate · Core: Break% / ATK% · Drive: ATK%',
    substats: 'Break Efficiency > Crit Rate > ATK% > Crit DMG',
    imageUrl: '/banners/equipment/nte/sonic-hedgehog.webp',
    recommendedFor: 'Daffodil, Baizan, Jiuyuan, Baicang',
  },
];

export const NTE_GACHA_BANNERS: ReadonlyArray<{
  readonly title: string;
  readonly bannerUrl: string;
  readonly priority: string;
  readonly window: string;
  readonly featured: string;
  readonly summary: string;
}> = [
  {
    title: 'Akane Rin Limited Pickup Scout',
    bannerUrl: '/banners/gacha/nte/akane-rin.webp',
    priority: '★★★★★ Pull Priority',
    window: 'Ver 1.4 Featured Rotation',
    featured: 'Akane Rin (SS Phase Main DPS)',
    summary:
      'Highest-value Ver 1.4 character banner. Secures the #1 Phase Propagation hypercarry before rolling weapon scouts.',
  },
  {
    title: 'Sun-Moon-Star Special Arc Disc Scout',
    bannerUrl: '/banners/gacha/nte/arc-disc.webp',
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
      'Recommended Squad: Chaos + Hathor + Hotori + Haniel (Swap Fadia for sustain or Esper Zero for instant Esper Link).',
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
      'Redeem active codes NTEGIFT and COMEBACK immediately after clearing the tutorial.',
      'Invest resources strictly in 1 core 4-Esper squad (1 Main DPS, 1 Sub-DPS, 1 Reaction Enabler, 1 Healer/Buffer) until Level 50.',
    ],
  },
  {
    id: 'reroll-stopping-line',
    title: '1-Hour Reroll Strategy & S-Rank Stopping Line',
    category: 'Reroll Strategy',
    summary:
      'How to evaluate Ver 1.4 opening pulls across the ~1-hour tutorial route and when to lock in your account immediately.',
    bullets: [
      'Because each full NTE reroll takes up to ~1 hour through opening Hethereau City missions, stop immediately once you pull 1 SS-Tier anchor (Akane Rin, Exe, or Iroi).',
      'Pairing Akane Rin with a universal S-Tier Standard pickup (Sakiri, Hathor, or Daffodil) is the gold-standard Ver 1.4 starting line.',
      'Redeem NTEGIFT and COMEBACK as soon as Menu unlocks to squeeze extra Square Stones and Void Dice into your opening banner.',
    ],
  },
  {
    id: 'hethereau-urban-economy',
    title: 'Hethereau Urban Economy, Property & Vehicle Upgrades',
    category: 'City Systems',
    summary:
      'Converting Beetle Coins, Fans, and Hethereau real estate shops into steady Square Stones and upgrade mats.',
    bullets: [
      'Redeem Fans & Beetle Coin promo codes early to unlock shop tiers and vehicle tuning in Hethereau districts.',
      'Complete weekly city commissions and vehicle challenges alongside Stamina spending so your 4-Esper squad stays funded for Level 60+ ascensions.',
    ],
  },
];

const NTE_SIGNATURE_OVERRIDES: Record<string, Partial<NteCharacterBuild>> = {
  'akane-rin': {
    overview:
      'Akane Rin is Ver 1.4 best Phase Main DPS. Once your team triggers a Delay Esper Link, her Harmonize and Live-Area skills refresh Delay automatically every 3s for nonstop wide-area annihilation.',
    ratings: [
      { label: 'Overall Tier', value: 'SS', isTier: true },
      { label: 'Element', value: 'Phase', isTier: false },
      { label: 'Arc Disc', value: 'Liquid', isTier: false },
    ],
    bestWeapons: [
      {
        name: 'B-Side of the Moon',
        rank: 'SS (BiS)',
        stats: 'ATK 570 · Crit Rate',
        imageUrl: '/banners/equipment/nte/b-side-of-the-moon.webp',
        rarity: 'SS',
        href: '/nte/weapons-gear#b-side-of-the-moon',
        reason: 'Signature Liquid disc maximizing Propagation skill bursts and enhanced slash scaling.',
      },
      {
        name: 'Swift Cotton',
        rank: 'S',
        stats: 'ATK 512 · Crit DMG',
        imageUrl: '/banners/equipment/nte/swift-cotton.webp',
        rarity: 'SS',
        href: '/nte/weapons-gear#swift-cotton',
        reason: 'Top non-signature 4-Star option for fluid combo speed and consistent Phase DPS.',
      },
      {
        name: 'Pitch-Black Youth Fantasy',
        rank: 'A (F2P)',
        stats: 'ATK 490 · ATK%',
        imageUrl: '/banners/equipment/nte/pitch-black-youth.webp',
        rarity: 'S',
        href: '/nte/weapons-gear#pitch-black-youth',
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
      {
        name: 'False Gate',
        rank: 'SS (BiS)',
        stats: 'ATK 556 · Support Amp',
        imageUrl: '/banners/equipment/nte/false-gate.webp',
        rarity: 'SS',
        href: '/nte/weapons-gear#false-gate',
        reason: 'Best-in-slot Liquid Arc Disc reinforcing Spirit healing output and Esper Link cycling.',
      },
      {
        name: 'Pitch-Black Youth Fantasy',
        rank: 'SS (Alt)',
        stats: 'ATK 490 · Flat ATK',
        imageUrl: '/banners/equipment/nte/pitch-black-youth.webp',
        rarity: 'SS',
        href: '/nte/weapons-gear#pitch-black-youth',
        reason: 'Strong alternative Liquid disc providing accessible offensive and sustain scaling.',
      },
      {
        name: 'Swift Cotton',
        rank: 'SS (Alt)',
        stats: 'ATK 512 · Dodge Buff',
        imageUrl: '/banners/equipment/nte/swift-cotton.webp',
        rarity: 'SS',
        href: '/nte/weapons-gear#swift-cotton',
        reason: 'Smooths dodge handling and enhanced skill uptime.',
      },
    ],
  },
  zanko: {
    overview:
      'Zankou anchors Curse Mudburn squads by allowing Mudburn reaction stacks to layer directly onto bosses when paired with Linko and Sakiri.',
    bestWeapons: [
      {
        name: 'Heart-Eating Blade',
        rank: 'SS (BiS)',
        stats: 'ATK 564 · Curse DMG',
        imageUrl: '/banners/equipment/nte/heart-eating-blade.webp',
        rarity: 'SS',
        href: '/nte/weapons-gear#heart-eating-blade',
        reason: 'Maximizes stacked Mudburn & Finisher burst output.',
      },
      {
        name: 'Walkies Doggo',
        rank: 'S',
        stats: 'ATK 505 · Sub-DPS',
        imageUrl: '/banners/equipment/nte/walkies-doggo.webp',
        rarity: 'S',
        href: '/nte/weapons-gear#walkies-doggo',
        reason: 'Strong backup Gas disc for break-heavy Dusk Ring Line bosses.',
      },
    ],
  },
};

export function getNteCharacterBuild(slug: string): NteCharacterBuild | null {
  const ch: NteCharacter | undefined = NTE_CHARACTERS.find((item) => item.slug === slug);
  if (!ch) return null;

  const isSupport = ch.role === 'Support';
  const primarySet = isSupport
    ? NTE_GEAR_SETS[3]
    : ch.element === 'Curse' || ch.element === 'Dark'
    ? NTE_GEAR_SETS[1]
    : ch.element === 'Light'
    ? NTE_GEAR_SETS[2]
    : NTE_GEAR_SETS[0];

  const defaultGear = isSupport
    ? [
        {
          name: primarySet.name,
          pieces: '4-Piece Set',
          priorityStats: primarySet.substats,
          imageUrl: primarySet.imageUrl,
          rarity: 'SS',
          href: `/nte/weapons-gear#${primarySet.id}`,
          note: `Empowers ${ch.name} party sustain and triggers +20% Team ATK buffs on Support Skill activation.`,
        },
        {
          name: NTE_GEAR_SETS[4].name,
          pieces: '2-Piece + 2-Piece',
          priorityStats: 'Energy Regen > Break% > HP%',
          imageUrl: NTE_GEAR_SETS[4].imageUrl,
          rarity: 'S',
          href: `/nte/weapons-gear#${NTE_GEAR_SETS[4].id}`,
          note: `Viable budget mix while farming a full 4pc ${primarySet.name} set.`,
        },
      ]
    : [
        {
          name: primarySet.name,
          pieces: '4-Piece Set',
          priorityStats: primarySet.substats,
          imageUrl: primarySet.imageUrl,
          rarity: 'SS',
          href: `/nte/weapons-gear#${primarySet.id}`,
          note: `Best-in-slot 4pc gear set tuned for ${ch.element} ${ch.role} multipliers and Esper Link bursts.`,
        },
        {
          name: NTE_GEAR_SETS[4].name,
          pieces: '2-Piece Combo',
          priorityStats: 'Crit Rate > Break Efficiency > ATK%',
          imageUrl: NTE_GEAR_SETS[4].imageUrl,
          rarity: 'S',
          href: `/nte/weapons-gear#${NTE_GEAR_SETS[4].id}`,
          note: 'Strong 2pc pairing when fighting high-shield Dusk Ring Line bosses.',
        },
      ];

  const matchingDiscs = NTE_WEAPONS.filter(
    (w) => w.arcDisc === ch.arcDisc || w.bestUsers.includes(ch.slug)
  ).sort((a, b) => Number(b.bestUsers.includes(ch.slug)) - Number(a.bestUsers.includes(ch.slug)));
  const discPool = matchingDiscs.length >= 2 ? matchingDiscs : [
    ...(matchingDiscs.length > 0 ? matchingDiscs : []),
    ...NTE_WEAPONS.filter((w) => !matchingDiscs.includes(w)),
  ];
  const discList = discPool.slice(0, 3).map((w, idx) => ({
    name: w.name,
    rank: idx === 0 ? 'BiS Pick' : w.tier === 'SS' ? 'Alt SS' : `${w.tier} Option`,
    stats: w.mainStats,
    imageUrl: w.imageUrl,
    rarity: w.tier,
    href: `/nte/weapons-gear#${w.slug}`,
    reason: w.summary,
  }));

  const override = NTE_SIGNATURE_OVERRIDES[ch.slug];

  return {
    overview: override?.overview ?? `${ch.summary} Excels inside ${ch.element} Esper Link setups using ${ch.arcDisc} Arc Discs.`,
    ratings: override?.ratings ?? [
      { label: 'Overall Tier', value: ch.tier, isTier: true },
      { label: 'Element', value: ch.element, isTier: false },
      { label: 'Arc Disc', value: ch.arcDisc, isTier: false },
    ],
    strengths: [
      `Matches ${ch.arcDisc} Arc Disc passives—refining strong 4-Star A-rank discs competes closely with base S-ranks.`,
      `4pc ${primarySet.name} maximizes ${ch.element} Esper Link reaction damage windows.`,
      'Coordinate swaps so Finishers land immediately after Mudburn, Delay, or Surge Charge procs.',
    ],
    bestWeapons: override?.bestWeapons ?? discList,
    gearSets: override?.gearSets ?? defaultGear,
    mainStatsBySlot: [
      { slot: 'Drive Core (4pc)', stat: primarySet.name, iconUrl: primarySet.imageUrl },
      { slot: 'Body Piece', stat: isSupport ? 'Healing Bonus% / HP%' : 'Crit Rate / Crit DMG' },
      { slot: 'Drive Block', stat: isSupport ? 'Energy Regen' : `${ch.element} DMG% / Anomaly Mastery`, iconUrl: NTE_GEAR_SETS[4].imageUrl },
      { slot: 'Arc Disc Slot', stat: `${ch.arcDisc} Signature Resonance`, iconUrl: (override?.bestWeapons?.[0] ?? discList[0])?.imageUrl },
    ],
    substatPriority: primarySet.substats,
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
