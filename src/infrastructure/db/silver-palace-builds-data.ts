import type {
  SilverPalaceCharacter,
  SilverPalaceCharacterBuild,
  SilverPalaceContentGuide,
  SilverPalaceGearSetEntry,
  SilverPalaceRedeemCode,
  SilverPalaceTeamComp,
  SilverPalaceWeaponEntry,
} from '@/domain/silver-palace';
import { SILVER_PALACE_CHARACTERS } from './silver-palace-data';

export const SILVER_PALACE_WEAPONS: ReadonlyArray<SilverPalaceWeaponEntry> = [
  {
    slug: 'mystery-of-flame-in-stone',
    name: 'Mystery of Flame in Stone',
    tier: 'SS',
    identity: 'Outlaw · 5★ Limited BiS',
    mainStats: 'Max HP 5,250 · Max ATK 525 · CRIT Rate +48%',
    imageUrl: '/banners/equipment/silver-palace/mystery-of-flame-in-stone.webp',
    bestUsers: ['cinderella'],
    summary:
      "Cinderella's signature 5-star Outlaw Motive: boosts CRIT Rate by +48%, adds +4.8% Ignis DMG per Normal Attack (up to 10 stacks), and grants all 10 stacks plus +67.2% CRIT DMG right after Ultimate (Max Refine).",
  },
  {
    slug: 'mystery-of-daydream',
    name: 'Mystery of Daydream',
    tier: 'SS',
    identity: 'Witness · 5★ Support BiS',
    mainStats: 'Max HP 5,250 · Max ATK 525 · Energy Regen +60%',
    imageUrl: '/banners/equipment/silver-palace/mystery-of-daydream.webp',
    bestUsers: ['cynthia-ii', 'argos', 'grimm'],
    summary:
      'Cynthia II signature 5-star Witness Motive (available via Standard banner & 14-day Reprise login): grants +60% Ultimate Energy Charge, +20% self ATK on Ambush, and +20% Team ATK for 50s on Ultimate.',
  },
  {
    slug: 'mystery-of-order-and-punishment',
    name: 'Mystery of Order and Punishment',
    tier: 'SS',
    identity: 'Hero · 5★ Fulmen/Striker',
    mainStats: 'Max HP 5,250 · Max ATK 525 · Resonance CRIT +48%',
    imageUrl: '/banners/equipment/silver-palace/mystery-of-order-and-punishment.webp',
    bestUsers: ['rex', 'the-detective', 'alf'],
    summary:
      'Rex signature 5-star Hero Motive: raises Resonance CRIT by +48% and grants +48% (+96% additional while on-field) Resonance CRIT Multiplier after Ambush triggers.',
  },
  {
    slug: 'mystery-of-hidden-gears',
    name: 'Mystery of Hidden Gears',
    tier: 'SS',
    identity: 'Guardian · 5★ Break / Support',
    mainStats: 'Max HP 5,250 · Max ATK 525 · Suppression DMG +40%',
    imageUrl: '/banners/equipment/silver-palace/mystery-of-hidden-gears.webp',
    bestUsers: ['gratia', 'alf', 'bentham'],
    summary:
      'Signature 5-star Guardian Motive amplifying Suppression DMG by +40%, adding +20% on Charged hits, and stacking +6% Purify DMG (up to 9 stacks) on Skill hits.',
  },
  {
    slug: 'mystery-of-love-and-death',
    name: 'Mystery of Love and Death',
    tier: 'SS',
    identity: 'Deceased · 5★ Team Buff',
    mainStats: 'Max HP 5,250 · Max ATK 525 · Squad ATK +20% (5 stacks)',
    imageUrl: '/banners/equipment/silver-palace/mystery-of-love-and-death.webp',
    bestUsers: ['cordelia', 'morgane', 'cinderella'],
    summary:
      '5-star Deceased Motive amplifying heavy Suppression hits and granting +4% Team ATK per Skill hit (stacking 5 times for +20% Team ATK for 50s).',
  },
  {
    slug: 'mystery-of-chivalry',
    name: 'Mystery of Chivalry',
    tier: 'SS',
    identity: 'Guardian · 5★ Tinsley BiS',
    mainStats: 'Max HP 5,250 · Max ATK 525 · Break & Guardian Synergy',
    imageUrl: '/banners/equipment/silver-palace/mystery-of-chivalry.webp',
    bestUsers: ['tinsley', 'gratia', 'lorin', 'firtho', 'susan', 'feys'],
    summary:
      'Tinsley signature 5-star Guardian Motive from Oz School of Metallurgy boosting Toughness break acceleration, Slowed resonance uptime, and Guardian defensive utility.',
  },
  {
    slug: 'mystery-of-the-office',
    name: 'Mystery of the Office',
    tier: 'S',
    identity: 'Deceased · 5★ Morgane BiS',
    mainStats: 'Max HP 5,250 · Max ATK 525 · Resonance & Skill Utility',
    imageUrl: '/banners/equipment/silver-palace/mystery-of-the-office.webp',
    bestUsers: ['morgane', 'cordelia'],
    summary:
      "Hunters' Guild 5-star Deceased Motive amplifying Resonance Support debuff pressure, skill energy cycling, and off-field multi-hit scaling.",
  },
  {
    slug: 'mystery-of-false-heart',
    name: 'Mystery of False Heart',
    tier: 'S',
    identity: 'Witness · 4★ Budget Support',
    mainStats: 'Max HP 3,675 · Max ATK 367 · Energy Regen +42%',
    imageUrl: '/banners/equipment/silver-palace/mystery-of-false-heart.webp',
    bestUsers: ['argos', 'cynthia-ii', 'grimm', 'firtho', 'skink'],
    summary:
      'Accessible 4-star Witness Motive boosting Ultimate Charge Efficiency by +42% and granting +6% Team ATK per Ultimate (up to 2 stacks for 50s).',
  },
];

export const SILVER_PALACE_GEAR_SETS: ReadonlyArray<SilverPalaceGearSetEntry> = [
  {
    id: 'ignis-reactor-set',
    name: 'Ignis Scorching Verdict Set',
    pieces: '4-Piece Set (Head · Necklace · Sub-Weapon · Accessory)',
    focus: 'Boosts Ignis DMG and Quenched sweeping skill scaling during Execution bursts.',
    bestUsers: 'Cinderella, Cordelia, Alf',
    priorityStats: 'Fixed High-Difficulty Gold Drops · Ignis DMG% > Crit > ATK%',
  },
  {
    id: 'glacies-reactor-set',
    name: 'Glacies Frostcrown Protocol Set',
    pieces: '4-Piece Set (Head · Necklace · Sub-Weapon · Accessory)',
    focus: 'Amplifies Glacies Resonance damage against chilled and frozen bosses.',
    bestUsers: 'Bentham, Argos, Gratia (Hybrid)',
    priorityStats: 'Gold Boss Drops · Glacies DMG% > Crit DMG > Energy',
  },
  {
    id: 'fulmen-reactor-set',
    name: 'Fulmen Stormbreaker Set',
    pieces: '4-Piece Set (Head · Necklace · Sub-Weapon · Accessory)',
    focus: 'Increases Toughness break efficiency and Rage-enhanced Lightning burst.',
    bestUsers: 'Rex, Lorin, Grimm',
    priorityStats: 'Gold Boss Drops · Fulmen DMG% > Break% > Crit Rate',
  },
  {
    id: 'gravitas-reactor-set',
    name: 'Silvernia Deduction Tactician Set',
    pieces: '4-Piece Set (Head · Necklace · Sub-Weapon · Accessory)',
    focus: 'Enhances Tactical Assault swap damage, Parry energy gain, and balanced Crit output.',
    bestUsers: 'The Detective, Tinsley, Susan, Captain Kaboom',
    priorityStats: 'Gold Boss Drops · ATK% > Crit Rate > Parry Gauge',
  },
  {
    id: 'house-luna-vestments',
    name: 'House Luna Resonance Vestments',
    pieces: '4-Piece Set (Head · Necklace · Sub-Weapon · Accessory)',
    focus: 'Extends party barrier / healing effectiveness and shares team-wide DMG buffs.',
    bestUsers: 'Gratia, Cynthia II, Morgane, Firtho, Feys',
    priorityStats: 'Gold Boss Drops · Energy Regen > HP% > Shield / Heal%',
  },
];

export const SILVER_PALACE_CODES: ReadonlyArray<SilverPalaceRedeemCode> = [
  {
    code: 'SILVERPALACE1214',
    status: 'Active',
    rewards:
      'Reactor Crystal ×1,600, Ounce ×30,000, Study of All Things (Intro) ×40, Scheme Paper Bookmark ×40, Instinct Chest ×10, Standard Polymer Solution ×4, Immortal Chainsword ×1, Homunculus Embryo ×1, Twin Silver Stream ×1',
    deadline: 'Until Dec 21, 2026 23:59 JST',
    platformNote: 'Global Launch Celebration Code',
  },
  {
    code: 'SP777',
    status: 'Active',
    rewards: 'Ounce ×20,000, Gilded Deduction Bookmark ×2, Study of All Things (Advanced) ×2',
    deadline: 'Active · Launch Promo Code',
    platformNote: 'All Platforms',
  },
  {
    code: 'SP888',
    status: 'Active',
    rewards: 'Ounce ×20,000, Gilded Deduction Bookmark ×2, Study of All Things (Advanced) ×2',
    deadline: 'Active · Launch Promo Code',
    platformNote: 'All Platforms',
  },
  {
    code: 'SP1214',
    status: 'Active',
    rewards: 'Ounce ×20,000, Gilded Deduction Bookmark ×2, Study of All Things (Advanced) ×2',
    deadline: 'Active · Launch Promo Code',
    platformNote: 'All Platforms',
  },
  {
    code: 'SILVERGIFT',
    status: 'Active',
    rewards: 'Ounce ×20,000, Gilded Deduction Bookmark ×2, Study of All Things (Advanced) ×2',
    deadline: 'Active · Launch Promo Code',
    platformNote: 'All Platforms',
  },
  {
    code: 'SILVERPALACESPB',
    status: 'Expired',
    rewards: 'Ounce ×20,000, Gilded Deduction Bookmark ×3, Study of All Things (Advanced) ×3',
    deadline: 'Expired / Unverified (Dec 15, 2026)',
    platformNote: 'All Platforms',
  },
];

export const SILVER_PALACE_TEAMS: ReadonlyArray<SilverPalaceTeamComp> = [
  {
    id: 'ignis-quenched-hypercarry',
    name: 'Cinderella Ignis Burn Core (Launch #1 Meta)',
    attributeFocus: 'Ignis',
    badge: '★★★★★ Meta Ceiling',
    memberSlugs: ['cinderella', 'cordelia', 'cynthia-ii', 'gratia'],
    substituteSlug: 'firtho',
    substituteNote: 'Swap free/4-star healer Firtho in for Gratia if you have not pulled Gratia yet.',
    rotationSummary:
      'Open with Gratia barrier + energy battery, stack enemy Vulnerability with Cynthia II, shatter Toughness with Cordelia, then unleash Cinderella 12s Quenched burst sweeps.',
  },
  {
    id: 'detective-gravitas-core',
    name: 'The Detective Gravitas Core (F2P Friendly)',
    attributeFocus: 'Gravitas',
    badge: '★★★★☆ Story & Boss Clear',
    memberSlugs: ['the-detective', 'tinsley', 'susan', 'feys'],
    substituteSlug: 'gratia',
    substituteNote: 'Gratia or Cynthia II cleanly upgrades Feys when extra barriers or Vulnerability buffs are preferred.',
    rotationSummary:
      'Free protagonist The Detective pairs with Susan Gravitas DMG amplification, Tinsley rapid Alba Toughness breaking, and Feys mono-Gravitas healing.',
  },
  {
    id: 'fulmen-rage-resonance',
    name: 'Rex Fulmen Resonance Burst',
    attributeFocus: 'Fulmen',
    badge: '★★★★☆ Boss Break Specialist',
    memberSlugs: ['rex', 'lorin', 'grimm', 'gratia'],
    substituteSlug: 'cynthia-ii',
    substituteNote: 'Swap Cynthia II in for Grimm or Lorin for pure universal DMG amplification.',
    rotationSummary:
      'Strip Toughness bars with Story free unit Lorin, trigger Shock Resonance via Grimm under Gratia barriers, then unload Rex multi-charge Rage Execution bursts.',
  },
  {
    id: 'glacies-freeze-control',
    name: 'Bentham Glacies Freeze Control',
    attributeFocus: 'Glacies',
    badge: '★★★☆☆ Safe Progression',
    memberSlugs: ['bentham', 'tinsley', 'argos', 'gratia'],
    substituteSlug: 'morgane',
    substituteNote: 'Slot Morgane for Tinsley to boost party-wide Resonance DMG against slower bosses.',
    rotationSummary:
      'Maintain continuous Chill/Freeze lockdown with Tinsley Slowed + Argos Glacies Resonance under Gratia shields so Bentham channels uninterrupted combos.',
  },
];

export const SILVER_PALACE_CONTENT_GUIDES: ReadonlyArray<SilverPalaceContentGuide> = [
  {
    id: 'day1-progression-roadmap',
    title: 'Day-1 Progression, Reputation Rank & Phase Plan',
    category: 'Launch Roadmap',
    summary:
      'Fastest Day-1 progression route across Silvernia to unlock Revelations, farming domains, and Reputation tiers without wasting stamina.',
    bullets: [
      'Push Main Story through Act 1 Scene 2 ("Case File") first to unlock Mail, Redeem Codes, and the Revelations banner menu.',
      'Prioritize Reputation Rank and Phase Plan milestones—several material domains and Silvernia fast-travel hubs remain locked behind Phase steps.',
      'Redeem SILVERPALACE1214 before Dec 22, 2026 00:59 JST for 1,600 Reactor Crystals and early weapon/progression materials.',
    ],
  },
  {
    id: 'launch-reroll-guide',
    title: 'Launch Reroll Route (35–60 Min) & Stopping Line',
    category: 'Reroll Guide',
    summary:
      'When to reroll in Silver Palace, exact Act 1 Scene 2 unlock timing, and why most players can settle quickly thanks to starter guarantees.',
    bullets: [
      'One reroll cycle takes 35–60 minutes because the opening Silvernia investigation and combat tutorial must clear Act 1 Scene 2.',
      'Target #1: Limited Ignis Striker Cinderella (SS/T0). Ideal secondary pulls: Gratia (universal shield/energy) or Cordelia.',
      'If you do not want multi-account/server rerolling, use the guaranteed starter 5-star + Cynthia II login milestones + Firtho 4-star sustain.',
    ],
  },
  {
    id: 'motive-weapons-substats',
    title: 'Motives (Weapons) & Character Investment Priority',
    category: 'Gear & Motives',
    summary:
      'How to invest Ounce, Study of All Things XP, and Monologue Motive pulls across your primary 4-character Silvernia squad.',
    bullets: [
      'Level your primary Main DPS (Cinderella, Rex, or The Detective) and their Motive first—spreading resources across 6+ units stalls Phase clears.',
      'For Striker and Resonance DPS units, prioritize Crit Rate > Crit DMG > ATK% > Elemental Resonance DMG.',
      'For Survival & Support units like Gratia, Firtho, and Cynthia II, invest in Energy Regen, HP%/DEF%, and Shield/Heal scaling.',
    ],
  },
  {
    id: 'reactor-resonance-break',
    title: 'Reactor Attribute Resonance & Execution Break Loop',
    category: 'Combat Mastery',
    summary:
      'How matching Reactor Attributes, Break Suppressors, and timed Parries multiply boss burst damage.',
    bullets: [
      'Bring 2 characters of the same Reactor Attribute (such as Ignis Cinderella + Cordelia) to charge Elemental Resonance far faster.',
      'Use Break Suppressors and timed Parries to drain enemy Toughness bars quickly, triggering Execution windows where buffs double.',
      'Swap mid-animation during heavy skills so your outgoing character finishes their strike alongside the incoming character for Tactical Assaults.',
    ],
  },
  {
    id: 'daily-stamina-routine',
    title: 'Daily Loop & Silvernia Investigation Checklist',
    category: 'Daily Loop',
    summary:
      'High-efficiency 15-minute daily routine balancing combat stamina, Curious Deductions, and Reputation commissions.',
    bullets: [
      'Clear daily Reputation commissions and Phase Plan tasks before spending extra stamina on lower-tier material stages.',
      'Use Casual Mode strike warnings when learning new boss Parry timings in high-difficulty challenges.',
      'Check Mailbox daily for launch celebration Ounce, Bookmarks, and milestone rewards.',
    ],
  },
];

const SILVER_PALACE_SIGNATURE_OVERRIDES: Record<string, Partial<SilverPalaceCharacterBuild>> = {
  cinderella: {
    overview:
      'Top-tier Ignis Skill Carry (HP 4,830 · ATK 566 · DEF 811 · CRIT Rate 5% / DMG 50% · VA: Chika Anzai). Switch seamlessly between melee Chainsword combos and ranged Sweeping fire with invulnerability frames inside her Quenched Ultimate.',
    ratings: [
      { label: 'Overall Tier', value: 'SS', isTier: true },
      { label: 'Boss Execution', value: 'SS', isTier: true },
      { label: 'AoE Sweep', value: 'SS', isTier: true },
      { label: 'Dupe Reliance', value: 'Low (Complete Base)', isTier: false },
    ],
    strengths: [
      'Hold-Skill Sweeping Barrage grants generous invulnerability frames while clearing grouped enemies.',
      'Quenched Ultimate boosts ATK and pulses arena-wide Ignis damage every second even during boss dashes.',
      'Armor in Silver Palace uses fixed per-rarity stats (no substat RNG)—farm Gold 4pc Ignis sets at peak difficulty.',
    ],
    bestWeapons: [
      {
        name: 'Mystery of Flame in Stone',
        rank: 'SS (BiS)',
        stats: 'HP 5,250 · ATK 525 · CRIT +48%',
        imageUrl: '/banners/equipment/silver-palace/mystery-of-flame-in-stone.webp',
        imageAspect: 'card',
        rarity: 'SS',
        href: '/silver-palace/weapons-gear#mystery-of-flame-in-stone',
        reason: 'Official Outlaw signature Motive: Normal Attacks stack Ignis DMG (10x), Ultimate jumps to 10 stacks + massive CRIT DMG.',
      },
      {
        name: 'Mystery of Love and Death',
        rank: 'S (Alt 5★)',
        stats: 'HP 5,250 · ATK 525 · Squad ATK +20%',
        imageUrl: '/banners/equipment/silver-palace/mystery-of-love-and-death.webp',
        imageAspect: 'card',
        rarity: 'SS',
        href: '/silver-palace/weapons-gear#mystery-of-love-and-death',
        reason: 'Strong 5-star team buff alternative when paired with Cordelia or Morgane Ignis squads.',
      },
      {
        name: 'Mystery of Order and Punishment',
        rank: 'S (Flex)',
        stats: 'HP 5,250 · ATK 525 · Res CRIT +48%',
        imageUrl: '/banners/equipment/silver-palace/mystery-of-order-and-punishment.webp',
        imageAspect: 'card',
        rarity: 'S',
        href: '/silver-palace/weapons-gear#mystery-of-order-and-punishment',
        reason: 'High-value 5-star standard Motive alternative with strong on-field crit scaling.',
      },
    ],
    gearSets: [
      {
        name: 'Ignis Scorching Verdict Set',
        pieces: '4-Piece Set (Gold Drop)',
        priorityStats: 'Fixed Gold Stats · Ignis DMG% + Crit Rate/DMG',
        rarity: 'SS',
        href: '/silver-palace/weapons-gear#ignis-reactor-set',
        note: 'Farm highest-difficulty boss drops for 4 Gold pieces—Head, Necklace, Sub-Weapon, and Accessory—all have deterministic stats.',
      },
      {
        name: 'Silvernia Deduction Tactician Set',
        pieces: '4-Piece Bridge',
        priorityStats: 'ATK% + Tactical Swap Damage',
        rarity: 'S',
        href: '/silver-palace/weapons-gear#gravitas-reactor-set',
        note: 'Fast story progression bridge while pushing Reputation Rank up to max gear-drop domains.',
      },
    ],
    dupePriority: [
      { level: 'Dupe 1 (R1)', impact: 'High', summary: 'Extends Quenched Crit consistency across multi-bar boss Execution phases.' },
      { level: 'Dupe 2 (R2)', impact: 'Spike', summary: 'Boosts Ignis sweeping skill damage and energy cycling speed.' },
      { level: 'Dupe 4 / Max', impact: 'Endgame', summary: 'Unlocks peak AoE hypercarry scaling for endgame trials.' },
    ],
  },
  gratia: {
    overview:
      'Gratia is the premier defensive & utility anchor of the Dec 14 launch meta, combining thick team-wide barriers with Ultimate charge acceleration that fits every Ignis, Glacies, and Fulmen comp.',
    ratings: [
      { label: 'Overall Tier', value: 'SS', isTier: true },
      { label: 'Shield & Sustain', value: 'SS', isTier: true },
      { label: 'Team Flex', value: 'SS', isTier: true },
      { label: 'Dupe Reliance', value: 'Very Low', isTier: false },
    ],
    bestWeapons: [
      {
        name: 'Mystery of Hidden Gears',
        rank: 'SS (BiS)',
        stats: 'HP 5,250 · ATK 525 · Guardian 5★',
        imageUrl: '/banners/equipment/silver-palace/mystery-of-hidden-gears.webp',
        imageAspect: 'card',
        rarity: 'SS',
        href: '/silver-palace/weapons-gear#mystery-of-hidden-gears',
        reason: 'Premier 5-star Guardian Motive enhancing break pressure and sustained defensive cycling.',
      },
      {
        name: 'Mystery of False Heart',
        rank: 'S (4★)',
        stats: 'HP 3,675 · ATK 367 · Energy Regen +42%',
        imageUrl: '/banners/equipment/silver-palace/mystery-of-false-heart.webp',
        imageAspect: 'card',
        rarity: 'S',
        href: '/silver-palace/weapons-gear#mystery-of-false-heart',
        reason: 'Accessible 4-star Witness Motive for pure Ultimate energy recharge and Team ATK.',
      },
    ],
  },
  'cynthia-ii': {
    overview:
      'Free login milestone buffer Cynthia II supercharges party ATK and aerial skill damage across any Ignis or Fulmen squad.',
    bestWeapons: [
      {
        name: 'Mystery of Daydream',
        rank: 'SS (Signature)',
        stats: 'HP 5,250 · ATK 525 · Energy Regen +60%',
        imageUrl: '/banners/equipment/silver-palace/mystery-of-daydream.webp',
        imageAspect: 'card',
        rarity: 'SS',
        href: '/silver-palace/weapons-gear#mystery-of-daydream',
        reason: 'Cynthia II signature 5-star Motive (+20% Team ATK for 50s on Ultimate). Claimable via 14-day Reprise login.',
      },
      {
        name: 'Mystery of False Heart',
        rank: 'S (4★)',
        stats: 'HP 3,675 · ATK 367 · Energy Regen +42%',
        imageUrl: '/banners/equipment/silver-palace/mystery-of-false-heart.webp',
        imageAspect: 'card',
        rarity: 'S',
        href: '/silver-palace/weapons-gear#mystery-of-false-heart',
        reason: 'Strong 4-star Witness placeholder while refining Mystery of Daydream.',
      },
    ],
  },
  tinsley: {
    overview:
      'SS-tier 5-star Alba Break Suppressor from Oz School of Metallurgy (HP 5,040 · ATK 545 · DEF 780 · VA: Tomori Kusunoki). Rapidly shatters boss Toughness gauges while inflicting Slowed and Resonance damage across any launch squad.',
    ratings: [
      { label: 'Overall Tier', value: 'SS', isTier: true },
      { label: 'Toughness Break', value: 'SS', isTier: true },
      { label: 'Team Flex', value: 'SS', isTier: true },
      { label: 'Dupe Reliance', value: 'Low (Self-Contained)', isTier: false },
    ],
    bestWeapons: [
      {
        name: 'Mystery of Chivalry',
        rank: 'SS (Signature)',
        stats: 'HP 5,250 · ATK 525 · Guardian 5★',
        imageUrl: '/banners/equipment/silver-palace/mystery-of-chivalry.webp',
        imageAspect: 'card',
        rarity: 'SS',
        href: '/silver-palace/weapons-gear#mystery-of-chivalry',
        reason: 'Tinsley signature 5-star Guardian Motive amplifying Toughness Break pressure and off-field Resonance.',
      },
      {
        name: 'Mystery of Hidden Gears',
        rank: 'S (Alt 5★)',
        stats: 'HP 5,250 · ATK 525 · Suppression +40%',
        imageUrl: '/banners/equipment/silver-palace/mystery-of-hidden-gears.webp',
        imageAspect: 'card',
        rarity: 'SS',
        href: '/silver-palace/weapons-gear#mystery-of-hidden-gears',
        reason: 'Excellent 5-star Guardian alternative stacking Suppression & Purify DMG on Charged swaps.',
      },
    ],
  },
  morgane: {
    overview:
      "S-tier 5-star Ferrugo Combat Support from Hunters' Guild (HP 5,460 · ATK 380 · DEF 721 · VA: Satsuki Yukino). Empowers Resonance carries with persistent Ferrugo debuffs and squad-wide amplification.",
    bestWeapons: [
      {
        name: 'Mystery of the Office',
        rank: 'S (Signature)',
        stats: 'HP 5,250 · ATK 525 · Deceased 5★',
        imageUrl: '/banners/equipment/silver-palace/mystery-of-the-office.webp',
        imageAspect: 'card',
        rarity: 'SS',
        href: '/silver-palace/weapons-gear#mystery-of-the-office',
        reason: 'Morgane official 5-star Deceased Motive boosting Resonance Support debuff uptime and energy gain.',
      },
      {
        name: 'Mystery of Love and Death',
        rank: 'SS (Team Buff)',
        stats: 'HP 5,250 · ATK 525 · Squad ATK +20%',
        imageUrl: '/banners/equipment/silver-palace/mystery-of-love-and-death.webp',
        imageAspect: 'card',
        rarity: 'SS',
        href: '/silver-palace/weapons-gear#mystery-of-love-and-death',
        reason: 'Grants up to +20% Team ATK for 50s across sustained Deceased Skill activations.',
      },
    ],
  },
  cordelia: {
    overview:
      'S-tier 4-star Ignis Skill Breaker gifted free via pre-registration milestones (Oz School of Metallurgy · VA: Fairouz Ai). Forms the optimal early partner alongside Cinderella by combining Ignis sub-DPS output with fast Break accumulation.',
    bestWeapons: [
      {
        name: 'Mystery of Love and Death',
        rank: 'SS (BiS 5★)',
        stats: 'HP 5,250 · ATK 525 · Squad ATK +20%',
        imageUrl: '/banners/equipment/silver-palace/mystery-of-love-and-death.webp',
        imageAspect: 'card',
        rarity: 'SS',
        href: '/silver-palace/weapons-gear#mystery-of-love-and-death',
        reason: 'Maximizes team ATK% buffing and Suppression burst damage alongside Cinderella.',
      },
      {
        name: 'Mystery of the Office',
        rank: 'S (Alt 5★)',
        stats: 'HP 5,250 · ATK 525 · Deceased 5★',
        imageUrl: '/banners/equipment/silver-palace/mystery-of-the-office.webp',
        imageAspect: 'card',
        rarity: 'S',
        href: '/silver-palace/weapons-gear#mystery-of-the-office',
        reason: 'Strong 5-star Deceased Motive alternative focused on skill rotation tempo.',
      },
    ],
  },
  'the-detective': {
    overview:
      'Protagonist The Detective anchors Gravitas & flexible launch squads with fast Parry windows, reliable Execution multipliers, and zero gacha investment.',
    bestWeapons: [
      {
        name: 'Mystery of Order and Punishment',
        rank: 'SS (BiS)',
        stats: 'HP 5,250 · ATK 525 · Hero 5★',
        imageUrl: '/banners/equipment/silver-palace/mystery-of-order-and-punishment.webp',
        imageAspect: 'card',
        rarity: 'SS',
        href: '/silver-palace/weapons-gear#mystery-of-order-and-punishment',
        reason: 'Compatible Hero Motive stacking massive on-field Resonance CRIT multipliers.',
      },
      {
        name: 'Mystery of Hidden Gears',
        rank: 'S (Alt)',
        stats: 'HP 5,250 · ATK 525 · Suppression +40%',
        imageUrl: '/banners/equipment/silver-palace/mystery-of-hidden-gears.webp',
        imageAspect: 'card',
        rarity: 'S',
        href: '/silver-palace/weapons-gear#mystery-of-hidden-gears',
        reason: 'Reliable 5-star alternative for Charged Suppression combos.',
      },
    ],
  },
  rex: {
    overview:
      'Rex dominates single-target Fulmen boss hunts by banking multi-charge Rage gauges and detonating massive Shock Execution combos.',
    bestWeapons: [
      {
        name: 'Mystery of Order and Punishment',
        rank: 'SS (Signature)',
        stats: 'HP 5,250 · ATK 525 · Res CRIT +48%',
        imageUrl: '/banners/equipment/silver-palace/mystery-of-order-and-punishment.webp',
        imageAspect: 'card',
        rarity: 'SS',
        href: '/silver-palace/weapons-gear#mystery-of-order-and-punishment',
        reason: 'Rex official 5-star Hero signature Motive unlocking +96% on-field Resonance CRIT multiplier.',
      },
      {
        name: 'Mystery of Hidden Gears',
        rank: 'S (Alt)',
        stats: 'HP 5,250 · ATK 525 · Suppression +40%',
        imageUrl: '/banners/equipment/silver-palace/mystery-of-hidden-gears.webp',
        imageAspect: 'card',
        rarity: 'S',
        href: '/silver-palace/weapons-gear#mystery-of-hidden-gears',
        reason: 'Secondary 5-star break-focused alternative for Toughness-heavy bosses.',
      },
    ],
  },
};

export function getSilverPalaceCharacterBuild(slug: string): SilverPalaceCharacterBuild | null {
  const ch: SilverPalaceCharacter | undefined = SILVER_PALACE_CHARACTERS.find((item) => item.slug === slug);
  if (!ch) return null;

  const isSupport = ch.role === 'Combat Support' || ch.role === 'Survival & Healing';
  const isBreaker = ch.role === 'Break Suppressor';
  const override = SILVER_PALACE_SIGNATURE_OVERRIDES[ch.slug];

  const defaultWeapons = isSupport
    ? [
        {
          name: SILVER_PALACE_WEAPONS[1].name,
          rank: 'SS (BiS)',
          stats: 'HP 5,250 · ATK 525 · Energy +60%',
          imageUrl: SILVER_PALACE_WEAPONS[1].imageUrl,
          imageAspect: 'card' as const,
          rarity: 'SS',
          href: `/silver-palace/weapons-gear#${SILVER_PALACE_WEAPONS[1].slug}`,
          reason: SILVER_PALACE_WEAPONS[1].summary,
        },
        {
          name: SILVER_PALACE_WEAPONS[5].name,
          rank: 'S (4★)',
          stats: 'HP 3,675 · ATK 367 · Energy +42%',
          imageUrl: SILVER_PALACE_WEAPONS[5].imageUrl,
          imageAspect: 'card' as const,
          rarity: 'S',
          href: `/silver-palace/weapons-gear#${SILVER_PALACE_WEAPONS[5].slug}`,
          reason: SILVER_PALACE_WEAPONS[5].summary,
        },
      ]
    : isBreaker
    ? [
        {
          name: SILVER_PALACE_WEAPONS[3].name,
          rank: 'SS (BiS)',
          stats: 'HP 5,250 · ATK 525 · Suppression +40%',
          imageUrl: SILVER_PALACE_WEAPONS[3].imageUrl,
          imageAspect: 'card' as const,
          rarity: 'SS',
          href: `/silver-palace/weapons-gear#${SILVER_PALACE_WEAPONS[3].slug}`,
          reason: SILVER_PALACE_WEAPONS[3].summary,
        },
        {
          name: SILVER_PALACE_WEAPONS[2].name,
          rank: 'S (Alt)',
          stats: 'HP 5,250 · ATK 525 · Res CRIT +48%',
          imageUrl: SILVER_PALACE_WEAPONS[2].imageUrl,
          imageAspect: 'card' as const,
          rarity: 'S',
          href: `/silver-palace/weapons-gear#${SILVER_PALACE_WEAPONS[2].slug}`,
          reason: SILVER_PALACE_WEAPONS[2].summary,
        },
      ]
    : [
        {
          name: ch.attribute === 'Ignis' ? SILVER_PALACE_WEAPONS[0].name : SILVER_PALACE_WEAPONS[2].name,
          rank: 'SS (BiS)',
          stats: ch.attribute === 'Ignis' ? SILVER_PALACE_WEAPONS[0].mainStats : SILVER_PALACE_WEAPONS[2].mainStats,
          imageUrl:
            ch.attribute === 'Ignis'
              ? SILVER_PALACE_WEAPONS[0].imageUrl
              : SILVER_PALACE_WEAPONS[2].imageUrl,
          imageAspect: 'card' as const,
          rarity: 'SS',
          href:
            ch.attribute === 'Ignis'
              ? `/silver-palace/weapons-gear#${SILVER_PALACE_WEAPONS[0].slug}`
              : `/silver-palace/weapons-gear#${SILVER_PALACE_WEAPONS[2].slug}`,
          reason:
            ch.attribute === 'Ignis'
              ? SILVER_PALACE_WEAPONS[0].summary
              : SILVER_PALACE_WEAPONS[2].summary,
        },
        {
          name: SILVER_PALACE_WEAPONS[4].name,
          rank: 'S (Alt)',
          stats: SILVER_PALACE_WEAPONS[4].mainStats,
          imageUrl: SILVER_PALACE_WEAPONS[4].imageUrl,
          imageAspect: 'card' as const,
          rarity: 'S',
          href: `/silver-palace/weapons-gear#${SILVER_PALACE_WEAPONS[4].slug}`,
          reason: SILVER_PALACE_WEAPONS[4].summary,
        },
      ];

  const primaryGear = isSupport
    ? SILVER_PALACE_GEAR_SETS[4]
    : ch.attribute === 'Glacies'
    ? SILVER_PALACE_GEAR_SETS[1]
    : ch.attribute === 'Fulmen'
    ? SILVER_PALACE_GEAR_SETS[2]
    : ch.attribute === 'Ignis'
    ? SILVER_PALACE_GEAR_SETS[0]
    : SILVER_PALACE_GEAR_SETS[3];

  const defaultGear = [
    {
      name: primaryGear.name,
      pieces: primaryGear.pieces,
      priorityStats: primaryGear.priorityStats,
      rarity: 'SS',
      href: `/silver-palace/weapons-gear#${primaryGear.id}`,
      note: `${primaryGear.focus} Always equip highest-difficulty Gold pieces since Silver Palace gear stats are fixed per rarity.`,
    },
    {
      name: SILVER_PALACE_GEAR_SETS[3].name,
      pieces: '4-Piece Bridge',
      priorityStats: isSupport ? 'Energy Regen > HP%' : 'ATK% > Crit Rate > Parry Gauge',
      rarity: 'S',
      href: `/silver-palace/weapons-gear#${SILVER_PALACE_GEAR_SETS[3].id}`,
      note: 'Reliable progression set during Act 1–3 story and Reputation climbs.',
    },
  ];

  const defaultRatings = override?.ratings ?? [
    {
      label: 'Overall Tier',
      value:
        ch.betaTier === 'T0'
          ? 'SS'
          : ch.betaTier === 'T0.5'
          ? 'S'
          : ch.betaTier === 'TBA'
          ? 'TBA'
          : 'A',
      isTier: ch.betaTier !== 'TBA',
    },
    { label: 'Story / Map', value: isSupport ? 'SS' : 'S', isTier: true },
    { label: 'Boss Hunt', value: ch.betaTier === 'T0' ? 'SS' : ch.betaTier === 'TBA' ? 'TBA' : 'S', isTier: ch.betaTier !== 'TBA' },
    { label: 'Build Effort', value: 'Low (Fixed Gear Stats)', isTier: false },
  ];

  const mainStatsBySlot = [
    {
      slot: 'Head (Gear Slot 1)',
      stat: isSupport ? 'HP% / Fixed Defensive Core (Gold Boss Drop)' : `${ch.attribute} ATK / Crit Scaling (Gold Drop)`,
    },
    {
      slot: 'Necklace (Gear Slot 2)',
      stat: isSupport ? 'Energy Regen & Shield / Heal Potency' : `${ch.attribute} Resonance DMG%`,
    },
    {
      slot: 'Sub-Weapon (Gear Slot 3)',
      stat: isBreaker ? 'Toughness Break Efficiency & ATK' : 'Motive Synergy ATK & Crit Value',
    },
    {
      slot: 'Accessory (Gear Slot 4)',
      stat: isSupport ? 'Ultimate Charge Haste / HP%' : 'Crit Rate / Crit DMG Multiplier',
    },
  ];

  return {
    overview:
      override?.overview ??
      `${ch.summary} Operates under ${ch.faction} as a ${ch.betaTier} ${ch.attribute} ${ch.role}.`,
    ratings: defaultRatings,
    strengths: override?.strengths ?? [
      'Deterministic armor system: Gold drops in all 4 slots share identical fixed stats (zero RNG substat grinding).',
      `Pair with a matching ${ch.attribute} ally to accelerate Elemental Resonance and Execution stun windows.`,
      'Prioritize Reputation Rank and Method levels before spending heavy stamina on late-game Revelation sets.',
    ],
    bestWeapons: override?.bestWeapons ?? defaultWeapons,
    gearSets: override?.gearSets ?? defaultGear,
    mainStatsBySlot,
    substatPriority: isSupport
      ? 'No Random Substats · Prioritize Gold 4pc Set > Reputation Rank > Method Skill Levels'
      : 'No Random Substats · Prioritize Gold 4pc Set > Crit Motive > Method Skill Levels',
    skillPriority: [
      {
        name: isSupport ? 'Support Skill & Team Barrier/Buff' : 'Signature Skill & Resource Spender',
        priority: '1st (Max)',
        note: `Core multiplier for ${ch.name}'s primary ${ch.role} contribution.`,
      },
      {
        name: 'Ultimate / Execution Burst',
        priority: '2nd',
        note: 'Deploy immediately after enemy Toughness breaks for massive Execution scaling.',
      },
      {
        name: 'Normal & Charged Builder Combos',
        priority: '3rd',
        note: 'Generates resource gauge between Tactical Assault swaps.',
      },
    ],
    dupePriority: override?.dupePriority ?? [
      { level: 'Dupe 1 (R1)', impact: 'Solid', summary: `Smooths resource generation and core skill uptime for ${ch.name}.` },
      { level: 'Dupe 2 (R2)', impact: 'Strong', summary: 'Raises Elemental Resonance synergy and Execution burst ceiling.' },
      { level: 'Dupe 4 / Max', impact: 'Luxury', summary: 'Not required for F2P clears; save Revelations for new banner carries.' },
    ],
    rotationSteps: isSupport
      ? [
          `Swap ${ch.name} onto the field when enemy strike telegraphs appear to land a Parry for extra gauge.`,
          `Cast ${ch.name}'s Support Skill and Ultimate to layer shields, healing, or team-wide DMG buffs.`,
          'Swap mid-animation into your Break Suppressor or Main DPS to trigger a seamless Tactical Assault.',
        ]
      : [
          'Open with your team’s shield/support buffs and deplete enemy Toughness with Break skills or Parries.',
          `Swap ${ch.name} in mid-animation for a Tactical Assault and weave charged attacks to fill resource gauge.`,
          `Trigger ${ch.name}'s enhanced burst skills and Ultimate inside the stunned Execution window.`,
        ],
  };
}
