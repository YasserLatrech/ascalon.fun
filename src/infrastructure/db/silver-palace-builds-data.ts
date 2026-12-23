import type {
  SilverPalaceCharacter,
  SilverPalaceCharacterBuild,
  SilverPalaceContentGuide,
  SilverPalaceRedeemCode,
  SilverPalaceTeamComp,
} from '../../domain/silver-palace';
import { SILVER_PALACE_CHARACTERS } from './silver-palace-data';
import {
  SILVER_PALACE_CATALYSTS,
  SILVER_PALACE_EPIPHANIES,
  SILVER_PALACE_GEAR_SETS,
  SILVER_PALACE_WEAPONS,
} from './silver-palace-equipment-data';

export {
  SILVER_PALACE_CATALYSTS,
  SILVER_PALACE_EPIPHANIES,
  SILVER_PALACE_GEAR_SETS,
  SILVER_PALACE_WEAPONS,
};

export const SILVER_PALACE_CODES: ReadonlyArray<SilverPalaceRedeemCode> = [
  {
    code: 'SILVERPALACE1214',
    status: 'Expired',
    rewards: '1,600 Reactor Crystals, 30,000 Ounce, Implement & Upgrade Materials',
    deadline: 'Expired Dec 21, 2026 23:59 JST (Launch Gift)',
    platformNote: 'Redeem via In-Game Settings -> Account (PC/Android/PS5) or Official Exchange Site (iOS)',
  },
  {
    code: 'JPOOH',
    status: 'Active',
    rewards: '2× The Science of All Things Vol. II, 2× Gold Bookmark of Simulation, 20,000 Ounce',
    deadline: 'Global Launch Active',
  },
  {
    code: 'SP777',
    status: 'Active',
    rewards: '2× The Science of All Things Vol. II, 2× Gold Bookmark of Simulation, 20,000 Ounce',
    deadline: 'Global Launch Active',
  },
  {
    code: 'SP888',
    status: 'Active',
    rewards: '2× The Science of All Things Vol. II, 2× Gold Bookmark of Simulation, 20,000 Ounce',
    deadline: 'Global Launch Active',
  },
  {
    code: 'SP1214',
    status: 'Active',
    rewards: '2× The Science of All Things Vol. II, 2× Gold Bookmark of Simulation, 20,000 Ounce',
    deadline: 'Dec 31, 2026',
  },
  {
    code: 'SILVERGIFT',
    status: 'Active',
    rewards: '2× The Science of All Things Vol. II, 2× Gold Bookmark of Simulation, 20,000 Ounce',
    deadline: 'Ongoing Launch Window',
  },
  {
    code: 'SILVERPALACESPB',
    status: 'Active',
    rewards: '3× The Science of All Things Vol. II, 3× Gold Bookmark of Simulation, 20,000 Ounce',
    deadline: 'Ongoing Launch Window',
  },
];

export const SILVER_PALACE_TEAMS: ReadonlyArray<SilverPalaceTeamComp> = [
  {
    id: 'ignis-red-rose-hypercarry',
    name: 'T0 Premium Ignis Burn Core (Red Rose Variant)',
    attributeFocus: 'Ignis',
    badge: 'Best Endgame Clear (SS)',
    memberSlugs: ['cinderella', 'cordelia', 'red-rose', 'gratia'],
    substituteSlug: 'cynthia-ii',
    substituteNote: 'Swap Cynthia II in before pulling limited Support Red Rose, or run Firtho over Gratia if sustain pressure spikes.',
    rotationSummary:
      'Open on Gratia (Flowing Shield) + Red Rose (War of the Roses Crimson Bloom +20% Team DMG & Grand Finale +40–60% Team CRIT DMG), shred boss Toughness with Cordelia’s Rose Chainsaw, then swap Cinderella in on Tactical Assault for Quenched chainsword bursts and All to Ashes Executions.',
  },
  {
    id: 'ignis-quenched-hypercarry',
    name: 'T0 Launch Ignis Quenched Hypercarry (F2P Core)',
    attributeFocus: 'Ignis',
    badge: '100% Launch Clear (SS)',
    memberSlugs: ['cinderella', 'cordelia', 'cynthia-ii', 'gratia'],
    substituteSlug: 'firtho',
    substituteNote: 'Swap Firtho (4★ story reward) into slot 4 before pulling Gratia, or swap Alf into slot 2 early.',
    rotationSummary:
      'Deploy Gratia’s Flowing Shield & Spear of Glory for team energy + barrier, swap Cynthia II for Sweetness Overload (+15% DMG taken) and Crescent Boon grouping, break Toughness with free Cordelia, then unleash Cinderella’s 12s Quenched burst.',
  },
  {
    id: 'fulmen-rex-resonance',
    name: 'Fulmen Rage Resonance Execution Squad',
    attributeFocus: 'Fulmen',
    badge: 'Boss Burst (S)',
    memberSlugs: ['rex', 'lorin', 'morgane', 'gratia'],
    substituteSlug: 'cynthia-ii',
    substituteNote: 'Cynthia II or Grimm slot cleanly into Morgane/support slots depending on banner luck; Tinsley upgrades Breaker slot.',
    rotationSummary:
      'Stack Gratia’s shield battery and Morgane’s Torment +18% Resonance CRIT buff, shred Toughness with Lorin (Street Smarts) or Tinsley, then unleash Rex’s Adaptive Rule into Nunchucks Law and Thunderous Judgement.',
  },
  {
    id: 'detective-gravitas-starter',
    name: 'The Detective Gravitas Skill CRIT (Starter Friendly)',
    attributeFocus: 'Gravitas',
    badge: 'Starter & Bosses (S)',
    memberSlugs: ['the-detective', 'tinsley', 'susan', 'feys'],
    substituteSlug: 'gratia',
    substituteNote: 'Cordelia covers Breaker before Tinsley; Cynthia II and Gratia raise ceiling further.',
    rotationSummary:
      'Charge Gravitas shred via Susan (Clockfeather Longbow + Final Delivery +15% Gravitas DMG), maintain Feys’s shield safety, break with Tinsley’s Parameter Adjustment, then swap The Detective on Tactical Assault into Raven Slayer Hold shots.',
  },
  {
    id: 'glacies-control-f2p',
    name: 'Glacies Resonance Freeze Control (Login Core)',
    attributeFocus: 'Glacies',
    badge: 'Zero-Cost Core (S)',
    memberSlugs: ['bentham', 'tinsley', 'argos', 'gratia'],
    substituteSlug: 'cynthia-ii',
    substituteNote: 'Cynthia II + Bentham unlock free from the 14-Day Reprise Login Calendar.',
    rotationSummary:
      'Stack Inebriated (+10–20% Glacies DMG taken) with Argos, strip Toughness with Tinsley, shield with Gratia, and weave Bentham’s Spot Check & Unflinching Order into Glacies Resonance procs.',
  },
  {
    id: 'radiatio-detective-break',
    name: 'Radiatio Detective Dual-Sustain Break Squad',
    attributeFocus: 'Radiatio',
    badge: 'Radiatio Clear (S)',
    memberSlugs: ['the-detective', 'captain-kaboom', 'skink', 'firtho'],
    substituteSlug: 'tinsley',
    substituteNote: 'Swap Tinsley over Captain Kaboom when facing heavy multi-phase Toughness gauges.',
    rotationSummary:
      'Maintain Firtho’s Serum Effect (+12% Team ATK +30% Energy), strip Toughness with Captain Kaboom’s Calliper Charges, stack Skink’s From the Abyss (+15% Radiatio DMG) + Shadow Gaze (+8% DMG), and execute on The Detective.',
  },
  {
    id: 'fulmen-rex-triple-support',
    name: 'Fulmen Rex & Double-Support Execution Core',
    attributeFocus: 'Fulmen',
    badge: 'Fulmen Core (S)',
    memberSlugs: ['rex', 'lorin', 'grimm', 'gucia'],
    substituteSlug: 'tinsley',
    substituteNote: 'Upgrade Lorin to Tinsley or Gucia to Morgane / Cynthia II as your 5★ roster expands.',
    rotationSummary:
      'Build Scoop & Relentless Tail (+10–20% Fulmen DMG taken) with Grimm and +10% Alba/Resonance Utility on Gucia, crack boss bars with Lorin’s Silverfist Wallop, then unleash Rex’s Nunchucks Law.',
  },
  {
    id: 'ignis-alf-budget-core',
    name: 'Ignis Starter Tutorial Squad (Alf Carry)',
    attributeFocus: 'Ignis',
    badge: 'Day-1 F2P (A)',
    memberSlugs: ['alf', 'cordelia', 'cynthia-ii', 'morgane'],
    substituteSlug: 'cinderella',
    substituteNote: 'Swap Cinderella directly into Alf’s hypercarry slot once you pull her limited banner.',
    rotationSummary:
      'Trigger Morgane’s Torment Resonance CRIT (+18%) and Cynthia II’s Sweetness Overload (+15% DMG taken), break with free Cordelia, then slide-shot Alf’s Zeroth Shell into Artless Strike.',
  },
];

export const SILVER_PALACE_CONTENT_GUIDES: ReadonlyArray<SilverPalaceContentGuide> = [
  {
    id: 'day1-progression-roadmap',
    title: 'Launch Day-1 Roadmap: Unlocking Mail, Revelations & 14-Day Reprise Login',
    category: 'Launch Priority',
    summary:
      'Reach Act 1 Scene 2 to unlock your Mailbox, pre-registration 4-star Cordelia, the 6 active launch codes (JPOOH, SP777, SP888, SP1214, SILVERGIFT, SILVERPALACESPB; SILVERPALACE1214 expired Dec 21 JST), and the Reprise login path yielding free Bentham, Cynthia II, and 5★ The Daydream Mystery.',
    bullets: [
      'Complete Act 1 Scene 2 before claiming launch gift mail or pulling Repertoires banners.',
      'Reprise Login Milestones award Bentham (Day 2), 5★ Cynthia II (Day 3), and her signature 5★ Motive The Daydream Mystery (Day 14).',
      'Upgrade Main DPS Potential Breaks and Key Methods before raising secondary supports.',
    ],
  },
  {
    id: 'reputation-before-stamina',
    title: 'Push Crisis Level & Reputation Rank Before Farming Lv.70 Implements',
    category: 'Account Economy',
    summary:
      'Silver Palace armor sets (Implements) have fixed per-tier stats with zero random substat RNG—wait until higher Crisis Level bosses drop Orange Lv.70 gear before dumping stamina.',
    bullets: [
      'Story & exploration cases award massive Account EXP (Crisis Level) for low stamina.',
      'Unlock Orange Lv.70 drop brackets (Lv.20 / Lv.40 / Lv.60 / Lv.70) before heavy Implement farming.',
      'Never summon on Standard Repertoires with Reactor Crystals; spend Standard Tickets & Save for 100-pity limited Repertoires.',
    ],
  },
  {
    id: 'implements-epiphanies-catalysts',
    title: 'Equipment Guide: Motives, 4pc Implements, 5★ Epiphanies & Reactor Catalysts',
    category: 'Equipment Systems',
    summary:
      'Every character equips 4 distinct layers: 1 Identity-matched Motive, 4 Implements (no 2pc bonus exists), 1 Epiphany book (fixed core + 4 rollable Addendums), and 3 Tactical Assault Reactor Catalysts.',
    bullets: [
      'Implements occupy Head, Neck, Secondary Weapon, and Accessory slots; Refine 0→5 doubles every piece’s second fixed stat line.',
      'There are NO 2-piece Implement set bonuses—always field a full matching 4-piece set.',
      'Epiphanies grant a massive Lv.60/70 main stat + 3 fixed substats + unique effect, plus 4 Addendums to tune CRIT/ATK/Energy.',
      'Catalysts occupy Socket 1 (1 Power), Socket 2 (2 Power), Socket 3 (4 Power) inside a team Power Budget (3→7→14) and trigger on Tactical Assault.',
    ],
  },
  {
    id: 'reactor-resonance-break',
    title: 'Combat Execution: Tactical Assault Swaps, Toughness Break & Parry Timing',
    category: 'Combat Loop',
    summary:
      'Silver Palace rewards fast Tactical Assault mid-animation swaps over solo field hogging; supports and Breakers share Reactor Energy generation.',
    bullets: [
      'Triggering a Tactical Assault swap executes all slotted Reactor Catalysts simultaneously.',
      'Parrying yellow-flash attacks staggers bosses rapidly and fills Stamina, Overheat, or Gravity Overdrive.',
      'Save Ultimates & Hold Finishers until Break Suppressors (Tinsley, Cordelia, Lorin, Captain Kaboom) shatter enemy Toughness.',
    ],
  },
  {
    id: 'assistant-resume-5star-selector',
    title: 'Free 5★ Character Selector (Assistant Resume) Priority',
    category: 'Selector Guide',
    summary:
      'Priority ranking for the free 5★ Assistant Resume character exchange: pick an unowned standard 5★ first to broaden team options.',
    bullets: [
      'SS Priority: Gratia (universal Glacies shield/heal/energy support) and Tinsley (top Resonance Breaker).',
      'S Priority: Rex (Fulmen Resonance Striker) and Morgane (Resonance Support).',
      'A Priority: Cynthia II (already obtainable free via 14-day Reprise login rewards).',
    ],
  },
  {
    id: 'motive-5star-selector',
    title: 'Free 5★ Motive Selector (Mindless Mystery Collection) Priority',
    category: 'Selector Guide',
    summary:
      'Priority guide for the free 5★ Motive exchange: Motives only trigger passive effects on matching Identity characters, so pair with your 50-pull standard or Assistant Resume unit.',
    bullets: [
      '#1 Overall Pick: The Unrecognised Gear Mystery (constant +20% Break DMG, rising to +30% after Charged Attack hits) — best for Tinsley and Lorin.',
      'Character Matchups: The Chivalry Mystery (Gratia/Faith; 4★ subs: Pseudo-Family or Shrewd Mystery), Order & Punishment (Rex/Fuu), Love & Death (Morgane), Daydream (Cynthia II/Argus/Grimm).',
    ],
  },
];

// ================= DETERMINISTIC LOOKUP & FORMAT HELPERS =================

const weaponMap = new Map(SILVER_PALACE_WEAPONS.map((w) => [w.slug, w]));
const gearMap = new Map(SILVER_PALACE_GEAR_SETS.map((g) => [g.id, g]));
const epiphanyMap = new Map(SILVER_PALACE_EPIPHANIES.map((e) => [e.slug, e]));
const catalystMap = new Map(SILVER_PALACE_CATALYSTS.map((c) => [c.slug, c]));
const charLookupMap = new Map(SILVER_PALACE_CHARACTERS.map((c) => [c.slug, c]));

const MAT = (slug: string) => `/banners/equipment/silver-palace/materials/${slug}.webp`;

const ATTR_CONCENTRATE: Record<string, { name: string; slug: string }> = {
  Ignis: { name: 'Rectified High-Temp Concentrate', slug: 'rectified-high-temp-concentrate' },
  Glacies: { name: 'Rectified Condensate Concentrate', slug: 'rectified-condensate-concentrate' },
  Fulmen: { name: 'Rectified Conductive Concentrate', slug: 'rectified-conductive-concentrate' },
  Gravitas: { name: 'Rectified Darkmatter Concentrate', slug: 'rectified-darkmatter-concentrate' },
  Radiatio: { name: 'Rectified Decay Concentrate', slug: 'rectified-decay-concentrate' },
  Ferrugo: { name: 'Rectified Ferrugo Concentrate', slug: 'rectified-ferrugo-concentrate' },
  Alba: { name: 'Rectified Essence Concentrate', slug: 'rectified-essence-concentrate' },
};

const ID_MAT_PREFIX: Record<string, { prefix: string; label: string }> = {
  Hero: { prefix: 'heros', label: "Hero's" },
  Guardian: { prefix: 'guardians', label: "Guardian's" },
  Outlaw: { prefix: 'outlaws', label: "Outlaw's" },
  Victim: { prefix: 'victims', label: "Victim's" },
  Saviour: { prefix: 'saviours', label: "Saviour's" },
  Witness: { prefix: 'witnesss', label: "Witness's" },
};

function makeWeaponRef(slug: string, rank: string, reason: string) {
  const w = weaponMap.get(slug)!;
  return {
    name: w.name,
    rank,
    stats: w.mainStats,
    imageUrl: w.imageUrl,
    imageAspect: w.imageAspect ?? ('portrait' as const),
    rarity: w.rarity === '5★' ? 'SS' : 'S',
    href: `/silver-palace/weapons-gear#${w.slug}`,
    reason,
  };
}

function makeGearRef(id: string, note: string, isAlt = false) {
  const g = gearMap.get(id)!;
  return {
    name: g.name,
    pieces: g.pieces,
    priorityStats: g.priorityStats,
    imageUrl: g.imageUrl,
    rarity: isAlt ? 'S' : 'SS',
    href: `/silver-palace/weapons-gear#${g.id}`,
    note: `${g.focus} ${note}`,
  };
}

function makeSlotStatsFromSet(setId: string) {
  const g = gearMap.get(setId)!;
  if (!g.pieceItems) return [];
  return g.pieceItems.map((pc) => ({
    slot: pc.slot,
    stat: `${pc.name} — ${pc.stat}`,
    iconUrl: pc.imageUrl,
  }));
}

function makeEpiphanyRef(slug: string, rank: string, addendumPriority: string) {
  const ep = epiphanyMap.get(slug)!;
  return {
    name: ep.name,
    rank,
    level: ep.level,
    mainStat: ep.mainStat,
    substats: ep.substats,
    effect: `${ep.effectName}: ${ep.effect}`,
    addendumPriority,
    imageUrl: ep.imageUrl,
    rarity: ep.tier,
    href: `/silver-palace/weapons-gear#epiphany-${ep.slug}`,
  };
}

function makeCatalystBuild(slugs: [string, string, string]) {
  const weights = [
    { socket: 'Socket 1', powerCost: '1 Power' },
    { socket: 'Socket 2', powerCost: '2 Power' },
    { socket: 'Socket 3', powerCost: '4 Power' },
  ];
  return slugs.map((slug, idx) => {
    const cat = catalystMap.get(slug)!;
    return {
      socket: weights[idx].socket,
      powerCost: weights[idx].powerCost,
      name: cat.name,
      element: cat.element,
      timing: cat.timing,
      effect: cat.effect,
      imageUrl: cat.imageUrl,
    };
  });
}

type MaterialTierItem = {
  readonly name: string;
  readonly qty: string;
  readonly tierBreakdown: string;
  readonly slug: string;
};

type MaterialTierLine = readonly [
  MaterialTierItem,
  MaterialTierItem,
  MaterialTierItem,
  MaterialTierItem,
];

function makeMaterials(
  ch: SilverPalaceCharacter,
  spec: {
    commonMat: { name: string; slug: string };
    tieredLine: MaterialTierLine;
    bossMat?: { name: string; slug: string } | null;
  },
) {
  const conc = ATTR_CONCENTRATE[ch.attribute];
  const idInfo = ID_MAT_PREFIX[ch.identity || 'Hero'];
  const skillItems = [
    { name: 'Ounce (Methods Currency)', qty: '1,204,750 Ounce', imageUrl: MAT('ounce') },
    { name: `${idInfo.label} Instinct (2★)`, qty: '35× (Skills Lv.2–3 + Passive)', imageUrl: MAT(`${idInfo.prefix}-instinct`) },
    { name: `${idInfo.label} Insight (3★)`, qty: '32× (8 per Active Skill)', imageUrl: MAT(`${idInfo.prefix}-insight`) },
    { name: `${idInfo.label} Gauntlet (4★)`, qty: '32× (8 per Active Skill)', imageUrl: MAT(`${idInfo.prefix}-challenge`) },
    { name: `${idInfo.label} Legacy (5★)`, qty: '52× (13 per Active Skill)', imageUrl: MAT(`${idInfo.prefix}-legacy`) },
    ...(spec.bossMat
      ? [{ name: `${spec.bossMat.name} (Boss)`, qty: '36× (9 per Active Skill)', imageUrl: MAT(spec.bossMat.slug) }]
      : []),
    { name: 'Twin Argent Strands (5★)', qty: '4× (1 per Active Skill Lv.10)', imageUrl: MAT('twin-argent-strands') },
  ];

  return {
    totalOunce: spec.bossMat
      ? '1,558,750 Ounce Total (354,000 Potential Break + 1,204,750 Methods · 360 Items)'
      : '1,558,750 Ounce Total (354,000 Potential Break + 1,204,750 Methods · 324 Items, No Boss Mat)',
    ascensionItems: [
      { name: 'Ounce (Potential Break)', qty: '354,000 Ounce', tierBreakdown: 'Lv.20–70: 6k / 18k / 30k / 60k / 96k / 144k', imageUrl: MAT('ounce') },
      { name: conc.name, qty: '47× Total', tierBreakdown: 'Lv.20–70: 1 / 2 / 4 / 8 / 12 / 20', imageUrl: MAT(conc.slug) },
      { name: spec.commonMat.name, qty: '93× Total', tierBreakdown: 'Lv.20–70: 3 / 5 / 10 / 15 / 25 / 35', imageUrl: MAT(spec.commonMat.slug) },
      ...spec.tieredLine.map((tierMat) => ({
        name: tierMat.name,
        qty: tierMat.qty,
        tierBreakdown: tierMat.tierBreakdown,
        imageUrl: MAT(tierMat.slug),
      })),
    ],
    skillItems,
  };
}

function makeReplacements(items: ReadonlyArray<{ slug: string; note: string }>) {
  return items
    .map((item) => {
      const target = charLookupMap.get(item.slug);
      if (!target) return null;
      return {
        slug: target.slug,
        name: target.name,
        attribute: `${target.attribute} · ${target.rarity || '5★'}`,
        portraitUrl: target.portraitUrl || '/banners/portraits/silver-palace/cinderella.webp',
        note: item.note,
        href: `/silver-palace/characters/${target.slug}`,
      };
    })
    .filter((x): x is NonNullable<typeof x> => Boolean(x));
}

const CLAW_LINE: MaterialTierLine = [
  { name: 'Crude Metal-Blooded Claw (2★)', qty: '3× Total', tierBreakdown: 'Break 1 (Lv.20): 3×', slug: 'crude-metal-blooded-claw' },
  { name: 'Intact Metal-Blooded Claw (3★)', qty: '8× Total', tierBreakdown: 'Break 2 (Lv.30): 3× · Break 3 (Lv.40): 5×', slug: 'intact-metal-blooded-claw' },
  { name: 'Rare Metal-Blooded Claw (4★)', qty: '13× Total', tierBreakdown: 'Break 4 (Lv.50): 5× · Break 5 (Lv.60): 8×', slug: 'rare-metal-blooded-claw' },
  { name: 'Heirloom Metal-Blooded Claw (5★)', qty: '5× Total', tierBreakdown: 'Break 6 (Lv.70): 5×', slug: 'heirloom-metal-blooded-claw' },
];
const CHAIN_LINE: MaterialTierLine = [
  { name: 'Old Chains (2★)', qty: '3× Total', tierBreakdown: 'Break 1 (Lv.20): 3×', slug: 'old-chains' },
  { name: 'Mass-Produced Chains (3★)', qty: '8× Total', tierBreakdown: 'Break 2 (Lv.30): 3× · Break 3 (Lv.40): 5×', slug: 'mass-produced-chains' },
  { name: 'Newly-Forged Chains (4★)', qty: '13× Total', tierBreakdown: 'Break 4 (Lv.50): 5× · Break 5 (Lv.60): 8×', slug: 'artificed-chains-c542e200f4' },
  { name: 'Artificed Chains (5★)', qty: '5× Total', tierBreakdown: 'Break 6 (Lv.70): 5×', slug: 'artificed-chains' },
];
const RECEIVER_LINE: MaterialTierLine = [
  { name: 'Broken Signal Receiver (2★)', qty: '3× Total', tierBreakdown: 'Break 1 (Lv.20): 3×', slug: 'broken-signal-receiver' },
  { name: 'Intact Signal Receiver (3★)', qty: '8× Total', tierBreakdown: 'Break 2 (Lv.30): 3× · Break 3 (Lv.40): 5×', slug: 'intact-signal-receiver' },
  { name: 'Special Signal Receiver (4★)', qty: '13× Total', tierBreakdown: 'Break 4 (Lv.50): 5× · Break 5 (Lv.60): 8×', slug: 'special-signal-receiver' },
  { name: 'Customised Signal Receiver (5★)', qty: '5× Total', tierBreakdown: 'Break 6 (Lv.70): 5×', slug: 'customised-signal-receiver' },
];
const MAID_TAG_LINE: MaterialTierLine = [
  { name: 'Intern Maid Name Tag (2★)', qty: '3× Total', tierBreakdown: 'Break 1 (Lv.20): 3×', slug: 'intern-maid-nameplate' },
  { name: 'Official Maid Name Tag (3★)', qty: '8× Total', tierBreakdown: 'Break 2 (Lv.30): 3× · Break 3 (Lv.40): 5×', slug: 'official-maid-nameplate' },
  { name: 'Advanced Maid Name Tag (4★)', qty: '13× Total', tierBreakdown: 'Break 4 (Lv.50): 5× · Break 5 (Lv.60): 8×', slug: 'royal-maid-nameplate-db6dfb333c' },
  { name: 'Royal Maid Name Tag (5★)', qty: '5× Total', tierBreakdown: 'Break 6 (Lv.70): 5×', slug: 'royal-maid-nameplate' },
];
const POWER_CORE_LINE: MaterialTierLine = [
  { name: 'Damaged Power Core (2★)', qty: '3× Total', tierBreakdown: 'Break 1 (Lv.20): 3×', slug: 'damaged-power-core' },
  { name: 'Short-Circuited Power Core (3★)', qty: '8× Total', tierBreakdown: 'Break 2 (Lv.30): 3× · Break 3 (Lv.40): 5×', slug: 'short-circuited-power-core' },
  { name: 'Complete Power Core (4★)', qty: '13× Total', tierBreakdown: 'Break 4 (Lv.50): 5× · Break 5 (Lv.60): 8×', slug: 'complete-power-core' },
  { name: 'Custom Power Core (5★)', qty: '5× Total', tierBreakdown: 'Break 6 (Lv.70): 5×', slug: 'custom-power-core' },
];
const BOSS_CHAINSWORD = { name: 'Everburning Chainsword', slug: 'everburning-chain-sword' };
const BOSS_EMBRYO = { name: 'Embryo in a Bottle', slug: 'embryo-in-a-bottle' };

type CharBuildDetailSpec = {
  readonly overview?: string;
  readonly ratings?: SilverPalaceCharacterBuild['ratings'];
  readonly strengths?: ReadonlyArray<string>;
  readonly weapons: ReadonlyArray<ReturnType<typeof makeWeaponRef>>;
  readonly primarySetId: string;
  readonly altSetId?: string;
  readonly gearNote: string;
  readonly altGearNote?: string;
  readonly substatPriority: string;
  readonly epiphanies: ReadonlyArray<ReturnType<typeof makeEpiphanyRef>>;
  readonly catalysts: [string, string, string];
  readonly skillKits: NonNullable<SilverPalaceCharacterBuild['skillKits']>;
  readonly skillPriority: SilverPalaceCharacterBuild['skillPriority'];
  readonly dupePriority: SilverPalaceCharacterBuild['dupePriority'];
  readonly materialsSpec: Parameters<typeof makeMaterials>[1];
  readonly teamReplacements?: ReadonlyArray<{ slug: string; note: string }>;
  readonly rotationSteps: ReadonlyArray<string>;
};

// ================= ALL 20 VERIFIED CHARACTER BUILD SPECS =================

const BUILD_SPECS: Record<string, CharBuildDetailSpec> = {
  cinderella: {
    overview:
      'Cinderella (Ashley) is the undisputed SS / T0 limited hypercarry of Silver Palace’s launch meta, pairing invulnerability frames inside Re-Smelt with devastating melee/ranged Quenched Chainsword fire and explosive All to Ashes finishers.',
    ratings: [
      { label: 'Overall Tier', value: 'SS', isTier: true },
      { label: 'Story / Map', value: 'SS', isTier: true },
      { label: 'Boss Hunt', value: 'SS', isTier: true },
      { label: 'Build Effort', value: 'Low (Fixed Gear)', isTier: false },
    ],
    strengths: [
      'Unmatched 12s Quenched burst loop combining Chainsword combos, i-frame Re-Smelt sprays, and All to Ashes finishers.',
      'Reaches effortless >100% effective CRIT with Embers and Flame (+48% CRIT DMG) + The Burning Stone Mystery (+48% CRIT Rate / +67.2% CRIT DMG).',
      'Pairs smoothly both with premium Red Rose Ignis amplification and 100%-accessible F2P Cordelia + Cynthia II comps.',
    ],
    weapons: [
      makeWeaponRef('the-burning-stone-mystery', 'SS (Signature)', 'BiS limited Outlaw 5★: CRIT Rate +24%→48%, Ultimate grants 10 Ignis DMG stacks, unlocking +33.6%→67.2% CRIT DMG.'),
      makeWeaponRef('the-little-red-riding-hood-mystery', 'S (Alt 5★)', 'Strong standard 5★ Outlaw Motive: +14%→28% ATK and stacking ATK buffs per hit during her multi-hit Quenched window.'),
      makeWeaponRef('the-toiling-bees-mystery', 'S (Budget 4★)', 'Best F2P 4★ Outlaw placeholder: +14%→28% ATK and +25.2%→50.4% Basic Attack DMG after casting Ultimate.'),
    ],
    primarySetId: 'embers-and-flame',
    altSetId: 'queen-s-divine-right'.replace('queen-s', 'queens'),
    gearNote: 'Mandatory endgame 4pc for Cinderella: Casting Carriage of Conflagration boosts CRIT DMG +48% for the entire Quenched burst.',
    altGearNote: 'Temporary progression 4pc if Queen’s Divine Right drops earlier during Tactical Assault swaps.',
    substatPriority: 'No Implement RNG Substats · Epiphany Addenda: CRIT DMG > CRIT Rate > ATK% > Ignis DMG%',
    epiphanies: [
      makeEpiphanyRef('cinderella', 'SS (BiS Sig)', 'CRIT DMG > ATK% > Ignis DMG% (Converts CRIT Rate >100% into Bonus ATK%)'),
      makeEpiphanyRef('the-last-leaf', 'S (Alt 5★)', 'CRIT Rate > CRIT DMG > ATK% (Universal CRIT DMG scaler before Cinderella Epiphany drops)'),
    ],
    catalysts: ['vulkanash', 'sulfate', 'alkali'],
    skillKits: [
      { slot: 'Basic Attack', name: 'Double-Quenched Blade', resourceNote: 'Vengeful Flame 80 / Overheat 120', description: '5-strike Ignis combo (1–5: 49.39%→67.44%+33.72%×2; builds 4–6 Vengeful Flame/hit, +5/s). In Quenched: 4 rapid flaming slashes granting 20/20/20/60 Overheat (4th negates DMG); full 120 Overheat unleashes Enhanced Charged Attack (208.24%×2). Execution: 769.01%+59.97.', methodNodes: ['ATK +1.60%', 'Ignis DMG +2.00%'] },
      { slot: 'Skill', name: 'Re-Smelt (Quenched)', resourceNote: 'Blazing Ash 102 (+12/s)', description: 'Hold >=25 Vengeful Flame to spray machine-gun fire (23.08%×20 total at full fuel, negates incoming DMG during rapid fire). In Quenched at 102 Blazing Ash: Skill: Quenched leaps & barrages (56.45%×4+23.72%×9) with landing immunity.', methodNodes: ['ATK +1.60%', 'Ignis DMG +2.00%', 'CRIT Rate +3.60%'] },
      { slot: 'Ultimate', name: 'Carriage of Conflagration', resourceNote: '12s Quenched Duration', description: 'Enters Quenched state for 12s dealing 13.51% Ignis activation + 13.51%/s burn DMG; recasting or timer expiry triggers All to Ashes chariot detonation (4.46%×9+182.81%).', methodNodes: ['ATK +1.60%', 'Ignis DMG +2.00%'] },
      { slot: 'Tactical Assault', name: 'Thermal Contact', resourceNote: 'Swap Entry', description: 'Leaping fiery kick (188.78%×2 Ignis DMG) activating all slotted Reactor Catalysts cleanly.', methodNodes: ['ATK +1.60%', 'Ignis DMG +2.00%', 'CRIT Rate +3.60%'] },
      { slot: 'Passive', name: 'Thermal Rampage', resourceNote: 'Active During Quenched', description: 'Grants +12% ATK whenever Cinderella fights inside her enhanced Quenched stance.', methodNodes: ['ATK +1.60%', 'Ignis DMG +2.00%'] },
    ],
    skillPriority: [
      { name: 'Skill — Re-Smelt & Quenched', priority: '1st (Max)', note: 'Primary burst scaling and Enhanced Charged enabler inside Quenched.' },
      { name: 'Basic Attack — Double-Quenched Blade', priority: '2nd', note: 'Drives Lv. MAX Enhanced Charged Attacks (208.24%×2) and Execution scaling.' },
      { name: 'Ultimate — Carriage of Conflagration', priority: '3rd', note: 'Triggers 12s Quenched stance and All to Ashes nuke.' },
    ],
    dupePriority: [
      { level: 'Psyche I · Riddle-Sealed Heart', impact: 'High', summary: 'Blazing Ash fills +92% faster in Quenched; Skill: Quenched deals +80% Final DMG & chains directly to BA4.' },
      { level: 'Psyche II · The Stolen Silver Allegory', impact: 'Best Value', summary: 'Enhanced Charged Attack +40% Final DMG & pauses Quenched timer; full Re-Smelt refunds 40 Vengeful Flame; Skill: Quenched adds +60 Overheat.' },
      { level: 'Psyche III · Forgotten Ant', impact: 'High', summary: 'Each Enhanced Charged Attack adds +100% Final DMG to All to Ashes (stacks 3 times).' },
      { level: 'Psyche IV · Fleeting Arcane', impact: 'Medium', summary: 'Tactical Assault increases ATK by +30% for 25s.' },
      { level: 'Psyche V · Desperate Will', impact: 'High', summary: 'Entering Quenched increases entire team’s Ignis DMG by +15% for 50s.' },
      { level: 'Psyche VI · Forged in Tears and Flame', impact: 'Endgame', summary: 'Enhanced Charged Attack restores +9 Ult Energy; attacks ignore 55% DEF in Quenched with stronger grouping.' },
    ],
    materialsSpec: { commonMat: { name: 'Golden Bough Mistletoe', slug: 'gold-mistletoe' }, tieredLine: CLAW_LINE, bossMat: BOSS_CHAINSWORD },
    teamReplacements: [
      { slug: 'red-rose', note: 'Premium Ignis upgrade over Cynthia II in boss sprints (+20% Team DMG & +40–60% Team CRIT DMG).' },
      { slug: 'firtho', note: 'Accessible Ch.2-3 healer replacement for Gratia in high-damage endgame domains.' },
    ],
    rotationSteps: [
      'Apply Gratia Flowing Shield & Cynthia II/Red Rose buffs while Cordelia shatters boss Toughness.',
      'Swap Cinderella on Tactical Assault (Thermal Contact) to trigger Vulkanash + Sulfate Catalysts.',
      'Cast Carriage of Conflagration -> Alternate Re-Smelt / BA4 -> Hold Enhanced Charged Attack -> detonate All to Ashes before swapping.',
    ],
  },

  gratia: {
    overview:
      'Gratia is Silver Palace’s universal SS / T0 Sustain Healer & Shield Battery, providing massive HP-scaling 50s barriers, +45% opening Ultimate Charge Efficiency, and team-wide +8% DMG amplification.',
    ratings: [
      { label: 'Overall Tier', value: 'SS', isTier: true },
      { label: 'Shield & Sustain', value: 'SS', isTier: true },
      { label: 'Team Flex', value: 'SS', isTier: true },
      { label: 'Dupe Reliance', value: 'Very Low', isTier: false },
    ],
    strengths: [
      'Passive Silverium Blessing grants +45% Ultimate Charge Efficiency on battle entry plus +4 Reactor Energy per BA hit.',
      '50-second team barrier via Flowing Shield covers multi-rotation boss windows with near-100% uptime.',
      'Fits literally every launch archetype (Ignis Cinderella, Fulmen Rex, Gravitas Detective, Glacies Bentham).',
    ],
    weapons: [
      makeWeaponRef('the-chivalry-mystery', 'SS (Signature)', 'Signature 5★ Guardian Motive: Max HP +16%→32%; granting shields buffs Team ATK +5%→10% & Team Ult Charge Eff +5%→10% (50s).'),
      makeWeaponRef('the-wild-ones-mystery', 'S (Best 4★)', 'Optimal accessible 4★ Guardian pick: Ult Charge Efficiency +21%→42% and +5%→10% Team ATK when shielding.'),
      makeWeaponRef('the-heart-rate-mystery', 'A (Stat Flex)', 'Highest 4★ HP option (+14%→28% Max HP) when pure barrier thickness outweighs energy regen.'),
    ],
    primarySetId: 'city-grime-alliance',
    altSetId: 'retainers-code',
    gearNote: 'BiS 4pc for Gratia: Glacies hits stack Floral Clusters (max 10); Flowing Shield converts them into +10% Team ATK & +15% Team Ult Charge Efficiency (50s).',
    altGearNote: 'Strong universal alternate if running non-Glacies shielding triggers (+10.5% Team Ult Charge & +7% ATK).',
    substatPriority: 'No Implement RNG Substats · Epiphany Addenda: HP% > Ult Charge Efficiency > DEF%',
    epiphanies: [
      makeEpiphanyRef('the-barber-of-meadow', 'SS (BiS Support)', 'HP% > Ult Charge Eff > ATK% (Grants Max HP +24% and stacking Aria +2%→10% Team DMG)'),
      makeEpiphanyRef('farewell-chivalrous-age', 'S (Shield Alt)', 'HP% > Ult Charge Eff (Further +20% HP and +20% Ult DMG on shield procs)'),
    ],
    catalysts: ['stone', 'dry-ice', 'alumalloy'],
    skillKits: [
      { slot: 'Basic Attack', name: 'Blunted Blade', resourceNote: 'Muscle Memory 100 / Stalwart Fury', description: '5-strike Glacies combo (4th/5th build 15/25 Muscle Memory, +5/s). Hold Parry enters Frostshield Block (-50% DMG taken), building Stalwart Fury for Frostshield Slam counter.', methodNodes: ['Max HP +1.60%', 'Ult Charge Eff +3.00%'] },
      { slot: 'Skill', name: 'Flowing Shield', resourceNote: '50s Squad Barrier', description: 'Consumes Muscle Memory to deal 89.40% Glacies DMG and grant all allies a massive 50s shield scaling off 9.95% Max HP + 1,175.4 (at Lv.10).', methodNodes: ['Max HP +1.60%', 'Ult Charge Eff +3.00%', 'DEF +3.00%'] },
      { slot: 'Ultimate', name: 'Spear of Glory', resourceNote: '+8% Team DMG (50s)', description: 'Hurls spiral Silverium lance for 130.35%+7.52%×16 Glacies DMG while empowering entire squad’s DMG by +8% for 50s.', methodNodes: ['Max HP +1.60%', 'Ult Charge Eff +3.00%'] },
      { slot: 'Tactical Assault', name: 'Severe Deterrent', resourceNote: '44.88% + Counterforce', description: 'Deals 44.88% Glacies DMG on swap; absorbing a hit triggers automatic 44.88% Counterforce counterstrike.', methodNodes: ['Max HP +1.60%', 'Ult Charge Eff +3.00%', 'DEF +3.00%'] },
      { slot: 'Passive', name: 'Silverium Blessing', resourceNote: 'Team Energy Battery', description: 'Tactical Assault lifts Max HP +12% (50s). At battle start, entire squad gains +45% Ultimate Charge Efficiency and +4 Reactor Energy per BA hit (0.5s CD).', methodNodes: ['Max HP +1.60%', 'Ult Charge Eff +3.00%'] },
    ],
    skillPriority: [
      { name: 'Skill — Flowing Shield', priority: '1st (Max)', note: 'Scales party barrier value directly off Gratia’s Max HP.' },
      { name: 'Passive — Silverium Blessing', priority: '2nd', note: 'Powers team-wide Ult Charge Efficiency & Reactor Energy battery.' },
      { name: 'Ultimate — Spear of Glory', priority: '3rd', note: 'Maintains +8% 50s squad DMG amplification cleanly.' },
    ],
    dupePriority: [
      { level: 'Psyche I · Bewildered Bunny Knight', impact: 'Solid', summary: 'Increases Flowing Shield squad barrier strength by +20%.' },
      { level: 'Psyche II · The Foolish and the Brave', impact: 'Spike', summary: 'Severe Deterrent +6% DMG; Counterforce makes hit targets take +4% more DMG for 50s.' },
      { level: 'Psyche III · Failed Hopes', impact: 'High', summary: 'Severe Deterrent multiplier +50% and fully charges Stalwart Fury immediately.' },
      { level: 'Psyche IV · The Eight Virtues', impact: 'Medium', summary: 'After a successful Parry, deal +24% DMG vs the attacker for 10s.' },
      { level: 'Psyche V · Under Your Guidance', impact: 'Best Value', summary: '+25% Ultimate Charge Efficiency; casting Ultimate grants entire squad +20% ATK for 50s.' },
      { level: 'Psyche VI · Throneside Honour', impact: 'Endgame', summary: 'Flowing Shield +20% DMG; hitting enemies with it lifts Ultimate DMG by +24% for 10s.' },
    ],
    materialsSpec: { commonMat: { name: 'Ephemeral Electrified Core', slug: 'quick-electrified-core' }, tieredLine: CHAIN_LINE, bossMat: BOSS_CHAINSWORD },
    teamReplacements: [
      { slug: 'firtho', note: 'Swaps cleanly for sustained healing in corrosive / DoT pressure stages.' },
    ],
    rotationSteps: [
      'Start on Gratia to trigger Silverium Blessing (+45% Team Ult Charge), land a quick BA combo to charge Floral Clusters, then press Flowing Shield (50s barrier).',
      'Whenever Spear of Glory is full, cast immediately for the 50s +8% Team DMG aura.',
      'Swap via Tactical Assault cleanly into your Breaker or Main DPS.',
    ],
  },

  tinsley: {
    overview:
      'Tinsley (Oz School of Metallurgy) is Silver Palace’s SS / T0 Apex Resonance Breaker: innate +250 Break Exploit, +35% Resonance RES Penetration, and +20 Reactor Energy on Stun make her top-tier across every boss encounter.',
    ratings: [
      { label: 'Overall Tier', value: 'SS', isTier: true },
      { label: 'Toughness Break', value: 'SS', isTier: true },
      { label: 'Team Flex', value: 'SS', isTier: true },
      { label: 'Dupe Reliance', value: 'Low', isTier: false },
    ],
    strengths: [
      'Passive Collected Findings gives +250 Break Exploit, +35% Resonance RES Penetration, and +20 Reactor Energy whenever an enemy is Stunned.',
      'Artillery Form Triple Steel Shots apply Piercing Gaze (up to 12 stacks), detonated cleanly by Recalibration.',
      'Universal slot-in Breaker for Cinderella, Rex, Detective, Bentham, or Alf squads.',
    ],
    weapons: [
      makeWeaponRef('the-unrecognised-gear-mystery', 'SS (Signature)', 'Signature 5★ Guardian Motive: Break DMG +20%→40%, Charged hit +10%→20% Break DMG (20s), and Skill hits stack Alba DMG +3%→6% (max 9).'),
      makeWeaponRef('the-cinderella-mystery', 'S (Alt 5★)', 'Standard 5★ Guardian sub-DPS Motive (+14%→28% ATK & +20%→40% DMG vs enemies <50% HP).'),
      makeWeaponRef('the-formalism-mystery', 'S (4★ Budget)', 'Accessible 4★ Break Guardian Motive (+14%→28% Break DMG baseline).'),
    ],
    primarySetId: 'centuries-of-wisdom',
    altSetId: 'elitism',
    gearNote: 'Signature 4pc for Tinsley: 9 Alba Skill hits stack Precise Planning into an explosive +24% Break DMG buff for 20s.',
    altGearNote: 'Quick-stacking Skill-cast Break DMG alternative (+12%×2 Break DMG for 20s).',
    substatPriority: 'No Implement RNG Substats · Epiphany Addenda: Break Exploit > ATK% > Alba DMG% > CRIT Rate',
    epiphanies: [
      makeEpiphanyRef('song-of-the-paladin', 'SS (BiS Lv.70)', 'Break Exploit +130 · Stun Buildup +25% · Converts Stun Buildup >100% into +36% ATK'),
      makeEpiphanyRef('resurrected-monstrosity', 'S (Lv.20 Starter)', 'Break Exploit +100 · Immediate +0.3% Stun Buildup Bonus per Break Exploit >180 (max +60%)'),
    ],
    catalysts: ['asphaltnium', 'lead', 'nitric-acid'],
    skillKits: [
      { slot: 'Basic Attack', name: 'Mechanised Axe', resourceNote: 'Triple Steel Shot (3)', description: '3-hit Alba cleave (3rd hit, Dodge Counter, and Charged attacks generate 1 Triple Steel Shot). Taking hits while charging triggers Charged Signature Move (-40% DMG taken).', methodNodes: ['Break Exploit +50', 'Break DMG +2.80%'] },
      { slot: 'Skill', name: 'Parameter Adjustment', resourceNote: 'Artillery Form (-60% DMG Taken)', description: 'Enters Artillery Form firing Triple Steel Shots (72.84%×3, +3 Piercing Gaze, cap 12) and full-clip Multi-Alloy Heavy Shot (280.36%, +3 stacks).', methodNodes: ['Break Exploit +50', 'Break DMG +2.80%', 'Alba DMG +4.00%'] },
      { slot: 'Ultimate', name: 'Recalibration', resourceNote: 'Piercing Gaze Detonation', description: 'Fires Ultima Round (134.77% + 26.21% per Piercing Gaze stack up to 12 stacks) for huge Alba Break & burst damage.', methodNodes: ['Break Exploit +50', 'Break DMG +2.80%'] },
      { slot: 'Tactical Assault', name: 'Ultra-Efficient Design', resourceNote: '+1 Triple Steel Shot', description: 'Bombards target for 144.96%×2 Alba DMG and immediately chambers 1 Triple Steel Shot.', methodNodes: ['Break Exploit +50', 'Break DMG +2.80%', 'Alba DMG +4.00%'] },
      { slot: 'Passive', name: 'Collected Findings', resourceNote: 'Self-Fueling Breaker', description: '+250 Break Exploit & +35% Resonance RES Penetration baseline; stunning an enemy refunds 20 Reactor Energy (24s CD); Artillery Form adds +12% Break DMG (20s).', methodNodes: ['Break Exploit +50', 'Break DMG +2.80%'] },
    ],
    skillPriority: [
      { name: 'Skill — Parameter Adjustment', priority: '1st (Max)', note: 'Primary Toughness shred engine & Multi-Alloy Heavy Shot scaling.' },
      { name: 'Passive — Collected Findings', priority: '2nd', note: 'Amplifies team Reactor Energy loop on every Stun trigger.' },
      { name: 'Ultimate — Recalibration', priority: '3rd', note: 'Cash-in nuke once Piercing Gaze reaches 12 stacks.' },
    ],
    dupePriority: [
      { level: 'Psyche I · A Glimpse of Genius', impact: 'High', summary: 'Applying Piercing Gaze grants +8% DMG for 20s (max 2 stacks).' },
      { level: 'Psyche II · Blueprints, Formulae, and Intuition', impact: 'High', summary: 'Triple Steel Shot Final DMG +15%; each hit adds +4% to next Ultimate (max 6 stacks).' },
      { level: 'Psyche III · A Prison of Gears', impact: 'Medium', summary: 'Entering Artillery Form boosts DMG +15% for 15s.' },
      { level: 'Psyche IV · The Measure of Truth', impact: 'Medium', summary: 'Tactical Assault boosts ATK +15% for 20s.' },
      { level: 'Psyche V · A Voyage Inward', impact: 'High', summary: 'Multi-Alloy Heavy Shot grants entire team +15% Alba DMG for 50s.' },
      { level: 'Psyche VI · Glimmer Within', impact: 'Best Value', summary: 'Charged Signature Move hit grants +25% DMG (20s); Ultimate Final DMG +20%.' },
    ],
    materialsSpec: { commonMat: { name: 'Recyclable Whitesand', slug: 'recyclable-whitesand' }, tieredLine: RECEIVER_LINE, bossMat: BOSS_CHAINSWORD },
    teamReplacements: [
      { slug: 'lorin', note: 'Free Story Ch.1-1 Fulmen Breaker option on Rex squads.' },
      { slug: 'cordelia', note: 'Free Pre-Reg Ignis Breaker option on Cinderella hypercarry squads.' },
    ],
    rotationSteps: [
      'Swap Tinsley in on Tactical Assault (Ultra-Efficient Design) -> immediately press Parameter Adjustment to unload Triple Steel Shots.',
      'Weave Charged BA3 into Multi-Alloy Heavy Shot to stack Piercing Gaze toward 12.',
      'Cast Recalibration as the boss’s Toughness collapses, then swap out cleanly into your Main Striker.',
    ],
  },

  'red-rose': {
    overview:
      'Red Rose ("The Rose as an Engine of War") is Silver Palace’s limited 5★ Ignis Saviour Skill Support, purpose-built to hypercharge Cinderella with +20% Team DMG, +40–60% Team CRIT DMG on Grand Finale, and stacking Ignis DMG.',
    ratings: [
      { label: 'Overall Tier', value: 'S', isTier: true },
      { label: 'Ignis Support', value: 'SS', isTier: true },
      { label: 'Boss Speedrun', value: 'SS', isTier: true },
      { label: 'Dupe Reliance', value: 'Low (V = Spike)', isTier: false },
    ],
    strengths: [
      'Crimson Bloom delivers a 50s +20% Team DMG buff alongside Grand Finale’s massive 50s +40% (up to +60% scaling off ATK) Team CRIT DMG.',
      'Paired with Flora and Fate (+12% ATK to Ignis allies) and signature The Bloodbath Mystery (+20% Team Ignis DMG), she nearly doubles Cinderella’s burst ceiling.',
      'Rose Bloom detonations passively stack up to +10% Team Ignis DMG (50s).',
    ],
    weapons: [
      makeWeaponRef('the-bloodbath-mystery', 'SS (Signature)', 'Limited 5★ Saviour signature: ATK +22%→44%, TA Ignis DMG +12%→24%, Skill stacks +10%→20% Team Ignis DMG for 50s.'),
      makeWeaponRef('the-snow-white-mystery', 'S (Alt 5★)', 'Standard 5★ Saviour alternate: +21%→42% Ult Charge Efficiency & +8%→16% Team ATK on Ultimate.'),
      makeWeaponRef('the-ivory-tower-mystery', 'S (Best 4★)', 'Accessible 4★ Saviour support option boosting Ult Charge Efficiency & Concentration Team ATK.'),
    ],
    primarySetId: 'flora-and-fate',
    altSetId: 'born-with-a-silver-spoon',
    gearNote: 'Signature 4pc in Cinderella/Cordelia comps: Dealing Ignis DMG gives all Ignis teammates +12% ATK for 50s.',
    altGearNote: 'Universal +18% Ult Charge Efficiency +12% Team ATK option if running non-Ignis DPS carries.',
    substatPriority: 'No Implement RNG Substats · Epiphany Addenda: Ult Charge Eff > ATK% (Target 2,000 ATK for full +20% bonus Ult CRIT DMG)',
    epiphanies: [
      makeEpiphanyRef('the-red-shoes', 'SS (BiS Support)', 'Ult Charge Eff +30% · Ultimate grants entire squad up to +42% Sanguine Step CRIT DMG (3 stacks)'),
      makeEpiphanyRef('frustrations-of-youth', 'S (Ignis Flex)', 'Ult Charge Eff +30% · Transfers Ignis DMG% to Ignis teammates'),
    ],
    catalysts: ['vulkanash', 'sulfate', 'alkali'],
    skillKits: [
      { slot: 'Basic Attack', name: 'Akimbo Overture', resourceNote: 'Rose Petals (6 Cap)', description: '5-strike concealed-firearms combo; 3rd and 5th hits generate 1 and 2 Rose Petals.', methodNodes: ['ATK +1.60%', 'Ult Charge Eff +3.00%'] },
      { slot: 'Skill', name: 'War of the Roses', resourceNote: 'Crimson Bloom (+20% Team DMG)', description: 'Consumes 6 Rose Petals for multi-strike Ignis DMG and Bright Rhythm (10s). Hold BA during Bright Rhythm to fire Crimson Bloom (spawns 3 Rose Blooms & buffs whole team DMG +20% for 50s).', methodNodes: ['ATK +1.60%', 'Ult Charge Eff +3.00%', 'ATK +3.00%'] },
      { slot: 'Ultimate', name: 'Grand Finale', resourceNote: '+40–60% Team CRIT DMG', description: 'Grants whole team +40% CRIT DMG for 50s (plus +1% per 100 Red Rose ATK up to +20% more) and spawns 8 Rose Blooms exploding after 5s or Ignis hits.', methodNodes: ['ATK +1.60%', 'Ult Charge Eff +3.00%'] },
      { slot: 'Tactical Assault', name: 'Epic Debut', resourceNote: '+6 Rose Petals', description: 'Deals Ignis DMG on swap entry and immediately fills all 6 Rose Petals for instant War of the Roses -> Crimson Bloom.', methodNodes: ['ATK +1.60%', 'Ult Charge Eff +3.00%', 'ATK +3.00%'] },
      { slot: 'Passive', name: 'Onstage Preparation', resourceNote: '+2% Ignis DMG ×5', description: 'Rose Bloom detonations empower entire team’s Ignis DMG by +2% per stack for 50s (max 5 stacks).', methodNodes: ['ATK +1.60%', 'Ult Charge Eff +3.00%'] },
    ],
    skillPriority: [
      { name: 'Ultimate — Grand Finale', priority: '1st (Max)', note: 'Primary 50s +40–60% Team CRIT DMG buff.' },
      { name: 'Skill — War of the Roses', priority: '2nd', note: 'Triggers Crimson Bloom (+20% Team DMG) and spawns Rose Blooms.' },
      { name: 'Passive — Onstage Preparation', priority: '3rd', note: 'Stacks passive Ignis DMG across Rose Bloom bursts.' },
    ],
    dupePriority: [
      { level: 'Psyche I · A Prelude in Scarlet', impact: 'High', summary: 'Crimson Bloom spawns 3 extra Rose Blooms; Passive buff scales +50% stronger with +5 max stacks.' },
      { level: 'Psyche II · Sanguine Mark', impact: 'Spike', summary: 'Ultimate grants the entire team 10% DEF Ignore for 50s.' },
      { level: 'Psyche III · Floral Shadow', impact: 'Medium', summary: 'Rose Blooms deal +100% Final DMG; dodging leaves a Rose Bloom behind.' },
      { level: 'Psyche IV · Love’s Affliction', impact: 'Medium', summary: 'Doubles Rose Petals gained from Basic Attacks; Crimson Bloom +100% Final DMG.' },
      { level: 'Psyche V · Death’s Malediction', impact: 'Best Value', summary: 'Casting Skill grants entire squad +18% CRIT Rate for 50s.' },
      { level: 'Psyche VI · A Blooming Finale', impact: 'Endgame', summary: 'All Red Rose attacks ignore 40% DEF; Ultimate amplifies team Ignis DMG +18% for 50s.' },
    ],
    materialsSpec: { commonMat: { name: 'Can Conch', slug: 'can-conch' }, tieredLine: MAID_TAG_LINE, bossMat: BOSS_EMBRYO },
    teamReplacements: [
      { slug: 'cynthia-ii', note: 'Run Red Rose alongside Cynthia II for double-support hypercarry Cinderella records when skipping sustain.' },
    ],
    rotationSteps: [
      'Swap Red Rose in via Tactical Assault (Epic Debut) to gain all 6 Rose Petals instantly.',
      'Press Skill (War of the Roses) -> Hold Basic Attack cleanly to trigger Crimson Bloom (+20% Team DMG & Rose Blooms).',
      'Activate Grand Finale (+40–60% Team CRIT DMG) and immediately Tactical-Swap into Cinderella.',
    ],
  },

  'the-detective': {
    overview:
      'Protagonist The Detective (Hugin & Munin variants) is a zero-cost S-tier Gravitas Skill Striker excelling at piercing Raven Slayer Hold shots, Time Dilation crowd control, and lethal Parry Executions.',
    ratings: [
      { label: 'Overall Tier', value: 'S', isTier: true },
      { label: 'Story / Map', value: 'SS', isTier: true },
      { label: 'Boss Hunt', value: 'S', isTier: true },
      { label: 'F2P Value', value: 'Free Starter', isTier: false },
    ],
    strengths: [
      'Completely free 5-star starter with seamless melee sword + revolver gunplay and strong Parry synergy.',
      'Gravity Overdrive (100) charges an ultra-high-multiplier Hold Raven Slayer shot enhanced by Occam’s Razor (+12% ATK).',
      'Time Dilation field inside Ultimate slows dangerous boss attack strings for safer Parries.',
    ],
    weapons: [
      makeWeaponRef('the-doppelganger-mystery', 'SS (Signature)', 'Hero 5★ signature Motive: Highest base ATK (551), +16%→32% ATK, +10%→20% Gravitas DMG on TA, and up to +40% Skill DMG stacks.'),
      makeWeaponRef('the-peter-pan-mystery', 'S (Alt 5★)', 'Standard 5★ Hero Motive granting +14%→28% ATK and 4 stacks of Innocence Skill DMG on Tactical Assault.'),
      makeWeaponRef('the-hatching-fledgling-mystery', 'S (Best 4★)', 'Best F2P 4★ Hero Motive: flat +14%→28% ATK paired with +25%→50% unconditional Skill DMG.'),
    ],
    primarySetId: 'queens-divine-right',
    altSetId: 'hey-jack',
    gearNote: 'Signature 4pc for Detective: Tactical Assault boosts Skill DMG +15% and adds +12% DMG (16s) when CRIT Rate >50%.',
    altGearNote: 'Break/Parry flex set when dodging/parrying red & yellow flashes for All In stacks.',
    substatPriority: 'No Implement RNG Substats · Epiphany Addenda: CRIT Rate (Target >50%) > CRIT DMG > ATK% > Gravitas DMG%',
    epiphanies: [
      makeEpiphanyRef('the-last-leaf', 'SS (BiS CRIT)', 'DMG Bonus +18% · CRIT Rate +15% & converts CRIT Rate >50% into up to +125% CRIT DMG'),
      makeEpiphanyRef('the-murders-in-morgue-street', 'S (Gravitas Sig)', 'ATK +24% · Gravitas DMG +28% on TA & stacks up to +24% Ultimate DMG'),
    ],
    catalysts: ['wolframite', 'galena', 'antimony'],
    skillKits: [
      { slot: 'Basic Attack', name: 'Double-Edged Sword: Truth & Deceit', resourceNote: 'Ammunition (6 Caps)', description: '5-strike Gravitas combo (1st/3rd grant 1 Ammo, 5th grants 2). Charged Attack grants 2 Ammo + 15 Gravity Overdrive.', methodNodes: ['ATK +1.60%', 'Gravitas DMG +2.00%'] },
      { slot: 'Skill', name: 'Raven Slayer', resourceNote: 'Gravity Overdrive (100)', description: 'Press spends 1 Ammo for 3-stage revolver strikes (10/20/30 Gravity Overdrive). At full 100 Gravity Overdrive, Hold Skill fires a massive piercing shot (387.93% at Lv.10).', methodNodes: ['ATK +1.60%', 'Gravitas DMG +2.00%', 'CRIT Rate +3.60%'] },
      { slot: 'Ultimate', name: '"One-Half" of a Retaliation', resourceNote: '3s Time Dilation Field', description: 'Deals Gravitas DMG (308.35%+44.05%×3 at Lv.1) and deploys a Gravity Field slowing enemies while pulsing continuous Gravitas DMG.', methodNodes: ['ATK +1.60%', 'Gravitas DMG +2.00%'] },
      { slot: 'Tactical Assault', name: 'Thus Spake the Raven', resourceNote: '+1 Ammunition', description: 'Rapid 6-hit Gravitas swap strike restoring 1 Ammunition cleanly.', methodNodes: ['ATK +1.60%', 'Gravitas DMG +2.00%', 'CRIT Rate +3.60%'] },
      { slot: 'Passive', name: "Occam's Razor", resourceNote: 'Parry & Hold Buff', description: 'Hold Skill hits stack +6% ATK for 10s (max 2 stacks = +12% ATK). Yellow-flash Parry restores +5 Gravity Overdrive.', methodNodes: ['ATK +1.60%', 'Gravitas DMG +2.00%'] },
    ],
    skillPriority: [
      { name: 'Skill — Raven Slayer', priority: '1st (Max)', note: 'Scales Hold Skill piercing burst (387.93%) directly.' },
      { name: 'Ultimate — "One-Half" of a Retaliation', priority: '2nd', note: 'Main AoE multiplier & Gravity Field setup.' },
      { name: 'Basic Attack — Truth & Deceit', priority: '3rd', note: 'Fuels Ammunition, Gravity Overdrive, and Executions.' },
    ],
    dupePriority: [
      { level: 'Psyche I · Detectives’ Golden Age', impact: 'High', summary: 'Tactical Assault boosts the next 2 Hold Skills by +58% DMG.' },
      { level: 'Psyche II · Crow Flies the Nest', impact: 'Medium', summary: 'Skill hits grant +12% ATK for 16s (max 2 stacks).' },
      { level: 'Psyche III · Falling From the Heights', impact: 'Solid', summary: 'TA & Skill mark enemies; Hold Skill deals +18% extra DMG to marked targets.' },
      { level: 'Psyche IV · Defying Gravity', impact: 'High', summary: '+15% Ultimate DMG and extends Gravity Field duration by +2s.' },
      { level: 'Psyche V · True Reflections', impact: 'High', summary: 'Tactical Assault grants entire squad +15% ATK for 50s.' },
      { level: 'Psyche VI · Thought and Memory', impact: 'Best Value', summary: 'First enemy hit by Hold Skill takes +50% Final DMG.' },
    ],
    materialsSpec: { commonMat: { name: 'Golden Bough Mistletoe', slug: 'gold-mistletoe' }, tieredLine: CLAW_LINE, bossMat: BOSS_CHAINSWORD },
    teamReplacements: [
      { slug: 'gratia', note: 'Strongest survival swap over Feys while adding +45% opening Ult Charge.' },
      { slug: 'cynthia-ii', note: 'Free Day-3 buffer pushing Detective Hold Skill numbers higher.' },
    ],
    rotationSteps: [
      'Stack Gratia/Feys shields and Susan’s Gravitas debuffs/RES shred while Tinsley breaks boss Toughness.',
      'Swap Detective in on Tactical Assault (triggers Wolframite proximity DMG + Antimony Parry CRITs) and fire 3 quick Raven Slayer taps.',
      'At 100 Gravity Overdrive, unleash Hold Raven Slayer -> cast Ultimate Time Dilation field before rotating.',
    ],
  },

  'cynthia-ii': {
    overview:
      'Free Day-3 5-star Alba Universal Support Cynthia II ("The Goldbud") pairs with her Day-14 free signature The Daydream Mystery to deliver +15% Enemy DMG Taken (Sweetness Overload), +12% Team DMG, and 5s AoE grouping pulls.',
    ratings: [
      { label: 'Overall Tier', value: 'SS', isTier: true },
      { label: 'Universal Buff', value: 'SS', isTier: true },
      { label: 'Crowd Control', value: 'S', isTier: true },
      { label: 'F2P Value', value: 'Free Login 5★', isTier: false },
    ],
    strengths: [
      'Completely free 5-star Unit (Day 3) + 5-star Signature Motive (Day 14 Reprise Login).',
      'Sweetness Overload applies a rare 40s +15% DMG Taken debuff on targets, stacking multiplicatively with Fluffy (+12% Team DMG).',
      'Passive Toast’s Lament negates 1 incoming hit every 10s, saving careless dodge windows.',
    ],
    weapons: [
      makeWeaponRef('the-daydream-mystery', 'SS (Free Sig)', 'Claimable free on Day 14 Login: Ult Charge Efficiency +30%→60%; TA grants holder +10%→20% ATK & Ult buffs Team ATK +10%→20% (50s).'),
      makeWeaponRef('the-sleeping-beauty-mystery', 'S (Alt 5★)', 'Standard 5★ Witness option giving allies +8%→16% Bonus DMG (50s) directly after Tactical Assault.'),
      makeWeaponRef('the-duplicity-mystery', 'S (Budget 4★)', 'Strong 4★ Witness bridge before Day 14 (+42% Ult Charge & +6% Team ATK).'),
    ],
    primarySetId: 'born-with-a-silver-spoon',
    altSetId: 'the-pre-argent-light',
    gearNote: 'Signature universal 4pc: +18% Ult Charge Efficiency and +12% Team ATK (50s) every time Crescent Boon is cast.',
    altGearNote: 'Upgrade option for CRIT-focused Cinderella / Detective squads: TA adds +20.2% Team CRIT DMG (50s) at >=125% Ult Charge.',
    substatPriority: 'No Implement RNG Substats · Epiphany Addenda: Ult Charge Eff (Target >=125%) > Max HP% > ATK%',
    epiphanies: [
      makeEpiphanyRef('the-metamorphosis', 'SS (BiS Combo)', 'Ult Charge Eff +30% · Next ally Tactical Assault bursts +41.5% Resonance CRIT Multiplier (16s)'),
      makeEpiphanyRef('the-barber-of-meadow', 'S (Universal Aria)', 'Max HP +24% · Off-field Crescent hits stack Aria (+10% Team DMG)'),
    ],
    catalysts: ['asphaltnium', 'lead', 'alkali'],
    skillKits: [
      { slot: 'Basic Attack', name: 'Plushie Vassals', resourceNote: 'Sweetness (100 Cap)', description: '5-strike Alba combo (4th rolling dash grants 25 Sweetness/s, +2.5/s). At 100 Sweetness, Charged Attack throws sweetie bomb inflicting Sweetness Overload (+15% DMG taken, 40s).', methodNodes: ['Max HP +1.60%', 'Ult Charge Eff +3.00%'] },
      { slot: 'Skill', name: "Cakeball's Frolic", resourceNote: 'Fluffiness (100 Cap)', description: 'Leaping Strike bounces (76.26%, timed dial prompt for Highlighted Strike 115.92%) building 25 Fluffiness. At 100, Boosted Strike (190.34%) grants Fluffy (+12% Team DMG, 50s).', methodNodes: ['Max HP +1.60%', 'Ult Charge Eff +3.00%', 'DEF +3.00%'] },
      { slot: 'Ultimate', name: 'Crescent Boon', resourceNote: '5s Grouping Pull', description: 'Throws crescent boomerang (36.55%+10.96%×5) pulling enemies together continuously for 5s and priming Daydream / Silver Spoon team ATK buffs.', methodNodes: ['Max HP +1.60%', 'Ult Charge Eff +3.00%'] },
      { slot: 'Tactical Assault', name: "Golden Bough's Present", resourceNote: 'Instant 100 Fluffiness', description: 'Deals 58.97%×2 Alba DMG and immediately fills Fluffiness to 100 for instant Boosted Skill activation.', methodNodes: ['Max HP +1.60%', 'Ult Charge Eff +3.00%', 'DEF +3.00%'] },
      { slot: 'Passive', name: "Toast's Lament", resourceNote: 'Hit Shield (10s CD)', description: 'Sir Toast the Knight absorbs and negates 1 incoming enemy hit cleanly (10s cooldown).', methodNodes: ['Max HP +1.60%', 'Ult Charge Eff +3.00%'] },
    ],
    skillPriority: [
      { name: "Skill — Cakeball's Frolic", priority: '1st (Max)', note: 'Maintains Fluffy +12% Team DMG uptime alongside sub-DPS bounces.' },
      { name: 'Basic Attack — Plushie Vassals', priority: '2nd', note: 'Sweeps Sweetness Overload (+15% Enemy DMG taken) debuffs cleanly.' },
      { name: 'Ultimate — Crescent Boon', priority: '3rd', note: 'Groups waves & triggers The Daydream Mystery / Silver Spoon ATK buffs.' },
    ],
    dupePriority: [
      { level: 'Psyche I · Rising Crescent', impact: 'Best Value', summary: 'Sweetness Overload causes affected enemies to take +15% MORE DMG (+30% total vulnerability).' },
      { level: 'Psyche II · To the Moonlit Court', impact: 'High', summary: '+30% Ult Charge Efficiency; Ultimate lasts 8s and continuously applies Sweetness Overload automatically.' },
      { level: 'Psyche III · The Captured Moon', impact: 'High', summary: 'Ultimate increases entire team’s ATK by +15% for 50s.' },
      { level: 'Psyche IV · Lone Lunar Shadow', impact: 'Medium', summary: 'Boosts Crescent Boon Ultimate DMG by +30%.' },
      { level: 'Psyche V · Moon Freed From Mortal Dust', impact: 'High', summary: 'Boosted Leaping Strike raises all teammates’ DMG by +15% for 50s.' },
      { level: 'Psyche VI · Moonbound Howl', impact: 'Endgame', summary: '4th BA takes 50% less DMG with hyper-armor; extra hit + stronger pull vs Sweetness Overload targets.' },
    ],
    materialsSpec: { commonMat: { name: 'Can Conch', slug: 'can-conch' }, tieredLine: MAID_TAG_LINE, bossMat: BOSS_EMBRYO },
    teamReplacements: [
      { slug: 'firtho', note: 'Run Cynthia II + Gratia/Firtho on every Cinderella & Rex core.' },
    ],
    rotationSteps: [
      'Enter via Tactical Assault (instant 100 Fluffiness) -> press Skill immediately for Boosted Leaping Strike (+12% Team DMG).',
      'Land one Charged Sweetness Bomb (if <P2) to apply Sweetness Overload (+15% Enemy DMG Taken for 40s).',
      'Cast Crescent Boon Ultimate to pull mobs & activate The Daydream Mystery (+20% Team ATK) before swapping to Carry.',
    ],
  },

  rex: {
    overview:
      'Rex (River Constabulary) is Silver Palace’s premier S-tier Fulmen Resonance Striker, banking Rage via Composite Club into sweeping Dual Truncheons, Nunchucks Law invulnerability frames, and huge Thunderous Judgement bursts.',
    ratings: [
      { label: 'Overall Tier', value: 'S', isTier: true },
      { label: 'Resonance Burst', value: 'SS', isTier: true },
      { label: 'Single Target', value: 'S', isTier: true },
      { label: 'Dupe Reliance', value: 'Medium (P2/P6)', isTier: false },
    ],
    strengths: [
      'Highest natural Resonance Efficiency (+40.8% from Righteous Spirit) and enormous Resonance CRIT scaling with The Ordinance Mystery (+144% Multiplier).',
      'Nunchucks Law grants full invulnerability during multi-hit lightning bursts.',
      'To Serve and Protect adds up to +57.6% Resonance CRIT Multiplier at >=50% Resonance CRIT.',
    ],
    weapons: [
      makeWeaponRef('the-ordinance-mystery', 'SS (Signature)', 'Signature 5★ Hero Motive: Resonance CRIT +24%→48%; TA grants +24%→48% & on-field grants +48%→96% Resonance CRIT Multiplier.'),
      makeWeaponRef('the-doppelganger-mystery', 'S (Alt 5★)', 'Generalist 5★ Hero ATK Motive (+16%→32% ATK & +10%×4 Skill DMG) if missing Ordinance.'),
      makeWeaponRef('the-stolen-silver-mystery', 'S (Best 4★)', 'Best 4★ Fulmen Hero option: +14%→28% ATK & +18%→36% Bonus DMG on Resonance Effect hits.'),
    ],
    primarySetId: 'to-serve-and-protect',
    altSetId: 'illusion-of-life',
    gearNote: 'Mandatory BiS 4pc for Rex: Resonance CRIT Multiplier +28.8%, doubling to +57.6% whenever Resonance CRIT >=50%.',
    altGearNote: 'Temporary 4pc bridge stacking up to +40.5% Resonance CRIT Multiplier.',
    substatPriority: 'No Implement RNG Substats · Epiphany Addenda: Resonance CRIT (Hit >=50% Threshold) > Res CRIT Mult > Fulmen DMG%',
    epiphanies: [
      makeEpiphanyRef('the-cursed-hound', 'SS (BiS Sig)', 'DMG Bonus +18% · +24% ATK & Thunderclap scales +22% DMG off Max HP under Thunderous Fury'),
      makeEpiphanyRef('flattery-and-honesty', 'S (Lv.70 Res)', 'DMG Bonus +19.5% · Converts Resonance CRIT >50% into up to +125% Resonance CRIT Multiplier'),
    ],
    catalysts: ['asphaltnium', 'lead', 'nitric-acid'],
    skillKits: [
      { slot: 'Basic Attack', name: 'Composite Club', resourceNote: 'Rage (120 Cap, +1/s)', description: '4-strike Fulmen combo (2nd/3rd/4th grant 18/28/20 Rage). Chains Whirling Strike / Dashing Cleave after Truncheons (-20% DMG taken).', methodNodes: ['ATK +1.60%', 'Fulmen DMG +2.00%'] },
      { slot: 'Skill', name: 'Adaptive Rule', resourceNote: 'Dual -> Extended -> Nunchucks Law', description: 'Dual Truncheons spends 60 Rage (18.13%×4 + Volt Charge) -> Extended Truncheon (60 Rage, 26.59%×3 + Volt Charge). Full charges unleash Nunchucks Law (47.93%×6, invulnerable).', methodNodes: ['ATK +1.60%', 'Fulmen DMG +2.00%', 'Res CRIT +3.60%'] },
      { slot: 'Ultimate', name: 'Thunderous Judgement', resourceNote: '+120 Rage Instant', description: 'Coordinated police K-9 lightning strike dealing 37.87%×11 Fulmen DMG and refilling all 120 Rage immediately.', methodNodes: ['ATK +1.60%', 'Fulmen DMG +2.00%'] },
      { slot: 'Tactical Assault', name: 'Exemplar Enforcer', resourceNote: '+1 Volt Charge', description: 'Drops onto field dealing 17.95%×8 Fulmen DMG and generating +1 Volt Charge.', methodNodes: ['ATK +1.60%', 'Fulmen DMG +2.00%', 'Res CRIT +3.60%'] },
      { slot: 'Passive', name: 'Righteous Spirit', resourceNote: '+40.8% Resonance Eff.', description: 'Dual Truncheons grants +6% ATK for 16s (max 2 stacks = +12% ATK) and boosts Resonance Efficiency by +40.8%.', methodNodes: ['ATK +1.60%', 'Fulmen DMG +2.00%'] },
    ],
    skillPriority: [
      { name: 'Skill — Adaptive Rule (Nunchucks Law)', priority: '1st (Max)', note: 'Primary lightning multi-hit spender.' },
      { name: 'Ultimate — Thunderous Judgement', priority: '2nd', note: 'Major AoE nuke & instant +120 Rage reset.' },
      { name: 'Passive — Righteous Spirit', priority: '3rd', note: 'Powers Fulmen Resonance & +12% ATK loop.' },
    ],
    dupePriority: [
      { level: 'Psyche I · Iron Superintendent', impact: 'High', summary: 'Tactical Assault restores all 120 Rage; hits grant +2% Fulmen DMG for 8s (max 4).' },
      { level: 'Psyche II · Naval Governance', impact: 'Best Value', summary: '+8% Resonance RES Penetration; Dual & Extended Truncheons refund Rage once every 10s.' },
      { level: 'Psyche III · Darkened White', impact: 'High', summary: 'Gaining Rage stacks +2.5% ATK for 8s (max 4 stacks).' },
      { level: 'Psyche IV · Righteous Clause', impact: 'Spike', summary: 'Truncheons & TA stack +14% Resonance CRIT Multiplier (20s, max 2).' },
      { level: 'Psyche V · Model Enforcer', impact: 'High', summary: 'Nunchucks Law grants entire squad +18% Resonance CRIT for 60s.' },
      { level: 'Psyche VI · Evil Eradicator', impact: 'Endgame', summary: '+15% Resonance RES Penetration; Nunchucks Law drops an extra 201.4% ATK lightning bolt.' },
    ],
    materialsSpec: { commonMat: { name: 'Golden Bough Mistletoe', slug: 'gold-mistletoe' }, tieredLine: CLAW_LINE, bossMat: BOSS_CHAINSWORD },
    teamReplacements: [
      { slug: 'tinsley', note: 'BiS 5★ upgrade over Lorin when enemy Toughness gauges demand rapid breaks.' },
      { slug: 'cynthia-ii', note: 'Sub in Cynthia II or Gratia for smoother utility when Rex handles solo Fulmen carries.' },
    ],
    rotationSteps: [
      'Stack Morgane’s Torment Resonance CRIT buff & Lorin/Tinsley boss break bar.',
      'Enter via Tactical Assault (+1 Volt Charge) -> Dual Truncheons -> Extended Truncheon -> Nunchucks Law.',
      'Cast Thunderous Judgement (+120 Rage) and immediately cycle Dual/Extended Truncheons again inside Shock/Break windows.',
    ],
  },

  morgane: {
    overview:
      'Morgane ("The Mind Witch") is an S-tier 5★ Ferrugo Victim Resonance Support fueling Resonance Strikers (Rex, Bentham, Alf) with +18% Team Resonance CRIT, +12% Team DMG, and lingering off-field floral pressure.',
    ratings: [
      { label: 'Overall Tier', value: 'S', isTier: true },
      { label: 'Resonance Buff', value: 'SS', isTier: true },
      { label: 'Off-Field Utility', value: 'S', isTier: true },
      { label: 'Dupe Reliance', value: 'P1 Boosts Ceiling', isTier: false },
    ],
    strengths: [
      'Passive Mind in Flood gives entire squad +18% Resonance CRIT for 50s upon Torment detonation.',
      'Ultimate The End Draws Nigh keeps a giant bloom attacking off-field for 15s and finishes with Truth Undenied (+12% Team DMG, 50s).',
      'Signature The Love and Death Mystery adds +20% Team ATK and +60% Ultimate Charge Efficiency.',
    ],
    weapons: [
      makeWeaponRef('the-love-and-death-mystery', 'SS (Signature)', 'Signature 5★ Victim Motive: Ult Charge Efficiency +30%→60%; TA grants Ferrugo DMG +20% & Skill stacks +2%→4% Team ATK (max 5 = +20%).'),
      makeWeaponRef('the-little-mermaid-mystery', 'S (Alt 5★)', 'Free/Standard 5★ Victim alternative granting +21%→42% Ult Charge & +8%→16% Team ATK via Hopeless Love.'),
      makeWeaponRef('the-prosperity-mystery', 'S (Best 4★)', 'Best F2P 4★ Victim Motive stacking up to +10% Team ATK on any damage tick.'),
    ],
    primarySetId: 'born-with-a-silver-spoon',
    altSetId: 'seance-whispers',
    gearNote: 'Signature support 4pc: +18% Ult Charge Efficiency + 12% Team ATK (50s) after casting The End Draws Nigh.',
    altGearNote: 'Massive Resonance-focused swap alternate: TA grants entire squad +20.2% Resonance CRIT Multiplier (50s).',
    substatPriority: 'No Implement RNG Substats · Epiphany Addenda: Ult Charge Eff >=125% > Resonance CRIT > Max HP%',
    epiphanies: [
      makeEpiphanyRef('the-barber-of-meadow', 'SS (BiS Support)', 'Max HP +24% · Off-field Ultimate flower ticks effortlessly stack full Aria (+10% Team DMG)'),
      makeEpiphanyRef('the-sword-in-silvernia', 'S (Resonance)', 'Ult Charge Eff +30% · Triggers +10% Team DMG whenever Resonance Effects fire'),
    ],
    catalysts: ['asphaltnium', 'lead', 'nitric-acid'],
    skillKits: [
      { slot: 'Basic Attack', name: 'Drifting Blossoms, Entwining Vines', resourceNote: 'Torment (10 Stacks)', description: '5-strike Ferrugo combo (3rd pulls enemies, 4th/5th inflict Torment). Charged Attack detonates 10 Torment stacks (5.00%×10 bonus Ferrugo DMG).', methodNodes: ['Max HP +1.60%', 'Ult Charge Eff +3.00%'] },
      { slot: 'Skill', name: 'Reality Revealed', resourceNote: 'Thoughts (150 Cap, +3/s)', description: 'At >=50 Thoughts, drains 10/0.2s dealing rapid hits (5.00%×3+6.54%×13) while stacking Torment quickly.', methodNodes: ['Max HP +1.60%', 'Ult Charge Eff +3.00%', 'DEF +3.00%'] },
      { slot: 'Ultimate', name: 'The End Draws Nigh', resourceNote: 'Off-Field 15s Blossom', description: 'Transforms into giant floral turret (9.00%+5.10%×30+17.99%), attacks off-field for 15s after swap, and detonates into Truth Undenied (+12% Team DMG, 50s).', methodNodes: ['Max HP +1.60%', 'Ult Charge Eff +3.00%'] },
      { slot: 'Tactical Assault', name: 'Soul Projection', resourceNote: '+50 Thoughts', description: 'Saw-blade dash (10.99%×10 Ferrugo DMG) generating +50 Thoughts for instant Reality Revealed channeling.', methodNodes: ['Max HP +1.60%', 'Ult Charge Eff +3.00%', 'DEF +3.00%'] },
      { slot: 'Passive', name: 'Mind in Flood', resourceNote: '+18% Team Res CRIT', description: 'Detonating 10 Torment stacks via Charged Attack grants all allies +18% Resonance CRIT for 50s.', methodNodes: ['Max HP +1.60%', 'Ult Charge Eff +3.00%'] },
    ],
    skillPriority: [
      { name: 'Ultimate — The End Draws Nigh', priority: '1st (Max)', note: 'Primary off-field multiplier & 50s Truth Undenied team aura.' },
      { name: 'Skill — Reality Revealed', priority: '2nd', note: 'Fastest way to stack 10 Torment & Team ATK buffs on The Love and Death Mystery.' },
      { name: 'Passive — Mind in Flood', priority: '3rd', note: 'Unlocks team-wide +18% Resonance CRIT uptime.' },
    ],
    dupePriority: [
      { level: 'Psyche I · One With the Tomb', impact: 'Best Value', summary: 'Detonating Torment with Charged Attack gives whole squad +36% Resonance CRIT Multiplier (50s).' },
      { level: 'Psyche II · Duality of Insight', impact: 'High', summary: 'Tactical Assault grants entire squad +7.5% Resonance RES Penetration (50s).' },
      { level: 'Psyche III · Until the Soul Perishes', impact: 'High', summary: 'Ultimate grants Truth Undenied (+12% Team DMG) immediately; Torment detonation +42% Final DMG.' },
      { level: 'Psyche IV · The Sleepless', impact: 'Medium', summary: '+42% Skill Final DMG.' },
      { level: 'Psyche V · From Darkness and Depths', impact: 'High', summary: 'Any Charged Attack grants entire team +36% Resonance CRIT Multiplier (50s).' },
      { level: 'Psyche VI · Entwined by Life and Death', impact: 'High', summary: '+47% Ultimate Final DMG.' },
    ],
    materialsSpec: { commonMat: { name: 'Can Conch', slug: 'can-conch' }, tieredLine: MAID_TAG_LINE, bossMat: null },
    teamReplacements: [
      { slug: 'gratia', note: 'Swap Gratia in alongside Rex + Morgane + Lorin when needing shields.' },
    ],
    rotationSteps: [
      'Swap Morgane via Tactical Assault (+50 Thoughts) -> hold Skill Reality Revealed briefly to apply 10 Torment.',
      'Fire Charged Attack to detonate Torment (+18% Team Resonance CRIT, 50s).',
      'Cast The End Draws Nigh and swap immediately into Rex or Bentham while the flower continues firing off-field.',
    ],
  },

  firtho: {
    overview:
      'Firtho ("The Medical Lancet") is Silver Palace’s top 4★ Sustain Healer, earned free from Story Ch. 2-3. Combines burst + HoT healing, +12% Team ATK via Serum Effect, and +30% opening Team Ultimate Charge Efficiency.',
    ratings: [
      { label: 'Overall Tier', value: 'S', isTier: true },
      { label: 'Healing Output', value: 'SS', isTier: true },
      { label: 'Team Utility', value: 'S', isTier: true },
      { label: 'F2P Value', value: 'Free Ch.2-3', isTier: false },
    ],
    strengths: [
      'Hold Second Heart builds 8 stacks of Serum Effect (+1.5%×8 = +12% Team ATK for 50s) alongside strong burst + 12s HoT healing.',
      'Taking a hit while holding Hold Second Heart negates damage and jumps straight to 8 stacks!',
      'Passive Pain Management delivers +30% Team Ultimate Charge Efficiency and +4 Reactor Energy per BA hit.',
    ],
    weapons: [
      makeWeaponRef('the-heart-rate-mystery', 'SS (Signature)', '4★ Guardian signature Motive: Max HP +14%→28%, healing grants +6% Team ATK and +9.6% Team Ult Charge Efficiency (50s).'),
      makeWeaponRef('the-chivalry-mystery', 'S (Stat 5★)', '5★ Guardian HP stick (+16%→32% Max HP) scaling Second Heart heals even higher.'),
      makeWeaponRef('the-resurrection-mystery', 'A (Energy 4★)', 'Early event energy Motive pushing opening +24%→54% Ult Charge Efficiency.'),
    ],
    primarySetId: 'born-with-a-silver-spoon',
    altSetId: 'hippocratic-oath',
    gearNote: 'BiS team buffer 4pc: +18% Ult Charge Efficiency + 12% Team ATK (50s) after casting Visage of Death.',
    altGearNote: 'Dedicated healing-amplified 4pc giving Healing Bonus +8% and +7% Team ATK on heal + 7% Team Ult Charge.',
    substatPriority: 'No Implement RNG Substats · Epiphany Addenda: Max HP% > Healing Bonus > Ult Charge Eff',
    epiphanies: [
      makeEpiphanyRef('return-from-the-underworld', 'SS (BiS Healer)', 'Ult Charge Eff +30% · Healing targets grants Heartfelt Elegy (+2%×6 = +12% ATK)'),
      makeEpiphanyRef('diamond-necklace', 'S (CRIT Support)', 'Max HP +24% · Transfers portion of CRIT DMG (+16%→42% Team CRIT DMG) upon healing'),
    ],
    catalysts: ['tin', 'acetic-acid', 'stone'],
    skillKits: [
      { slot: 'Basic Attack', name: 'Amputation Saw', resourceNote: 'Special Serum (18 Cap)', description: '6-strike Radiatio combo generating 0.5–1 Special Serum per strike (+1/s regen).', methodNodes: ['ATK +1.60%', 'Ult Charge Eff +3.00%'] },
      { slot: 'Skill', name: 'Second Heart', resourceNote: '+12% Team ATK & Heal + HoT', description: 'Press (6 Serum, 59.15%) or Hold (18 Serum, 224.76%) draining HP every 0.2s to stack Serum Effect (+1.5% ATK, 50s, max 8) + team heal (3.54% HP+418.8 + 12s HoT). Getting hit negates DMG & maxes 8 stacks!', methodNodes: ['ATK +1.60%', 'Ult Charge Eff +3.00%', 'Healing Bonus +2.40%'] },
      { slot: 'Ultimate', name: 'Visage of Death', resourceNote: '246.86% Burst', description: 'Massive Radiatio surgical burst (246.86% at Lv. MAX) triggering Silver Spoon +12% Team ATK buff.', methodNodes: ['ATK +1.60%', 'Ult Charge Eff +3.00%'] },
      { slot: 'Tactical Assault', name: 'Law of Exchange', resourceNote: 'Multi-Hit Entry', description: 'Delivers fast swap combo (37.74%+7.55%×5+50.32%) triggering Tactical Catalysts cleanly.', methodNodes: ['ATK +1.60%', 'Ult Charge Eff +3.00%', 'Healing Bonus +2.40%'] },
      { slot: 'Passive', name: 'Pain Management', resourceNote: '-15% DMG & +30% Energy', description: 'During Serum Effect, -15% DMG taken; battle start grants team +30% Ultimate Charge Efficiency and +4 Reactor Energy per BA hit (0.5s CD).', methodNodes: ['ATK +1.60%', 'Ult Charge Eff +3.00%'] },
    ],
    skillPriority: [
      { name: 'Skill — Second Heart', priority: '1st (Max)', note: 'Scales burst healing, 12s HoT, and Serum Effect ATK stacks.' },
      { name: 'Passive — Pain Management', priority: '2nd', note: 'Provides +30% Team Ult Charge Efficiency.' },
      { name: 'Ultimate — Visage of Death', priority: '3rd', note: 'Fast 50s team ATK trigger on Silver Spoon.' },
    ],
    dupePriority: [
      { level: 'Psyche I · Pathologist', impact: 'High', summary: '+10% Healing Bonus; Serum Effect reduces DMG taken by another 10%.' },
      { level: 'Psyche II · Fate-Defying Lancet', impact: 'Best Value', summary: '+12% Resonance CRIT while Serum Effect is active.' },
      { level: 'Psyche III · Shadow of the Heart', impact: 'Medium', summary: 'Hold Skill increases Basic Attack DMG +18% for 16s.' },
      { level: 'Psyche IV · Early Cooperation', impact: 'Best Value', summary: 'Hold Skill generates +2 Ult Charge per buff stack applied.' },
      { level: 'Psyche V · Detective and Doctor', impact: 'Best Value', summary: 'Ultimate grants entire squad +10% Radiatio DMG for 50s.' },
      { level: 'Psyche VI · Shared Days', impact: 'High', summary: '+26% Hold Skill DMG; +25% next Ult DMG per enemy hit (max 75%).' },
    ],
    materialsSpec: { commonMat: { name: 'Ephemeral Electrified Core', slug: 'quick-electrified-core' }, tieredLine: CHAIN_LINE, bossMat: BOSS_CHAINSWORD },
    teamReplacements: [
      { slug: 'gratia', note: 'BiS 5★ shield & +45% Team Energy alternative when shield mitigation beats healing.' },
      { slug: 'feys', note: 'Gravitas shield-focused sustain alternative in Detective comps.' },
    ],
    rotationSteps: [
      'Swap Firtho in before incoming boss telegraphs and Hold Second Heart (free 8-stack negate if struck) to buff +12% Team ATK + heal.',
      'Weave quick Amputation Saws when energy is low (+4 Reactor Energy/hit), then cast Visage of Death.',
      'Swap into Main DPS while Acetic Acid / Tin Catalysts stabilize HP bars.',
    ],
  },

  'captain-kaboom': {
    overview:
      'Captain Kaboom ("Of Tinkers and Tunes") is an S-tier 4★ Radiatio Saviour Skill Breaker from UMI wielding a 3-stage Pressure Calliper to shred boss Toughness bars and refund Reactor Energy.',
    ratings: [
      { label: 'Overall Tier', value: 'S', isTier: true },
      { label: 'Toughness Break', value: 'SS', isTier: true },
      { label: 'Sub-DPS', value: 'S', isTier: true },
      { label: 'Dupe Reliance', value: 'P1 / P5 Strong', isTier: false },
    ],
    strengths: [
      '+250 Break Exploit passive alongside +20 Reactor Energy restored on enemy Stun.',
      '3-stage Charged Faulty Part Removal reaches 315.93% multiplier while slashing incoming DMG by 50%.',
      'Signature 4★ The Would-Be Adult Mystery stacks up to +36% Radiatio DMG cleanly.',
    ],
    weapons: [
      makeWeaponRef('the-would-be-adult-mystery', 'SS (Signature 4★)', '4★ Saviour signature Motive: Break DMG +14%→28%; Charged Attack hits stack +3%→6% Radiatio DMG (max 6).'),
      makeWeaponRef('the-mind-palace-mystery', 'S (Alt 4★)', 'ATK +14%→28% with +18%→36% Basic & Skill DMG after Charged Attacks.'),
      makeWeaponRef('the-snow-white-mystery', 'S (Utility 5★)', 'Optional 5★ Saviour pick if running team-support Sub-DPS builds.'),
    ],
    primarySetId: 'cogs-of-the-city',
    altSetId: 'elitism',
    gearNote: 'Signature 4pc for Kaboom: Instant +220 Break Exploit pushes total over the 500 threshold for +8.4% Break DMG + 12% Accessory CRIT Rate.',
    altGearNote: 'Alternate Skill-spam Break set granting +24% Break DMG.',
    substatPriority: 'No Implement RNG Substats · Epiphany Addenda: Break Exploit > ATK% > Radiatio DMG% > CRIT DMG',
    epiphanies: [
      makeEpiphanyRef('the-castaways-tale', 'SS (BiS Sig)', 'ATK +24% · Radiatio DMG +10% & Fatal Shadow stacks +125% CRIT DMG'),
      makeEpiphanyRef('the-fall-of-the-house-of-rot', 'S (Break Alt)', 'Break Exploit +120 · Converts excess Break Exploit >180 into +30% DMG Bonus'),
    ],
    catalysts: ['asphaltnium', 'lead', 'alkali'],
    skillKits: [
      { slot: 'Basic Attack', name: 'Maintenance Calliper', resourceNote: 'Pressure Gauge (90 Cap)', description: '4-strike Radiatio combo (+15 Pressure/swing). Charged Lv.1–3 Rotary Cleanse (up to ×9 hits) ends in Faulty Part Removal (315.93%, -50% DMG taken).', methodNodes: ['Break Exploit +50', 'Break DMG +2.80%'] },
      { slot: 'Skill', name: "Captain's Ambush", resourceNote: 'Air Pump Battery (60 Cap)', description: 'Charges forward for 181.69%×2 Radiatio Break DMG and immediately fills 60 Pressure Gauge.', methodNodes: ['Break Exploit +50', 'Break DMG +2.80%', 'Radiatio DMG +4.00%'] },
      { slot: 'Ultimate', name: 'Explosive Bear', resourceNote: '325.06% Break Nuke', description: 'Detonates clockwork explosive bear for massive 325.06% Radiatio DMG.', methodNodes: ['Break Exploit +50', 'Break DMG +2.80%'] },
      { slot: 'Tactical Assault', name: 'Maintenance Support', resourceNote: '+60 Pressure', description: '4-hit drop attack (72.84%×4) refilling 60 Pressure for instant Charged Lv.3 Faulty Part Removal.', methodNodes: ['Break Exploit +50', 'Break DMG +2.80%', 'Radiatio DMG +4.00%'] },
      { slot: 'Passive', name: 'Repair Toolbox', resourceNote: '+250 Break Exploit', description: '+250 Break Exploit baseline; stunning restores +20 Reactor Energy (24s CD); spending Pressure boosts Break DMG +12% (8s).', methodNodes: ['Break Exploit +50', 'Break DMG +2.80%'] },
    ],
    skillPriority: [
      { name: 'Basic Attack — Maintenance Calliper', priority: '1st (Max)', note: 'Scales Charged Lv.3 Faulty Part Removal (315.93%) & Rotary Cleanse.' },
      { name: 'Skill — Captain’s Ambush', priority: '2nd', note: 'Instant Pressure reload + heavy Toughness chunk.' },
      { name: 'Ultimate — Explosive Bear', priority: '3rd', note: 'Finisher Burst & P5 Team Radiatio DMG trigger.' },
    ],
    dupePriority: [
      { level: 'Psyche I · Spinotrode Mender', impact: 'Best Value', summary: 'Charge Lv.3 Faulty Part Removal deals +15% Final DMG.' },
      { level: 'Psyche II · City Worker Bee', impact: 'High', summary: '2nd BA hit gives +20% Charged DMG (8s), widens AoE & adds enemy pull.' },
      { level: 'Psyche III · Beyond City Lights', impact: 'High', summary: 'Ultimate Explosive Bear deals +60% DMG.' },
      { level: 'Psyche IV · Small Stature, Big Spirit', impact: 'Medium', summary: 'Tactical Assault grants +10% Radiatio DMG for 20s.' },
      { level: 'Psyche V · Root Cause of the Fault', impact: 'Best Value', summary: 'Ultimate grants entire squad +10% Radiatio DMG for 50s.' },
      { level: 'Psyche VI · Home Is Where the Kaboom Is', impact: 'Best Value', summary: 'Charged Attacks ignore 16% DEF; Charge Lv.3 Faulty Part Removal refunds 30 Pressure.' },
    ],
    materialsSpec: { commonMat: { name: 'Recyclable Whitesand', slug: 'recyclable-whitesand' }, tieredLine: CHAIN_LINE, bossMat: BOSS_EMBRYO },
    teamReplacements: [
      { slug: 'cordelia', note: 'Free Ignis Skill Breaker pairing cleanly in Cinderella Ignis comps.' },
      { slug: 'tinsley', note: 'Premium 5★ Alba Breaker substitute with stronger RES penetration.' },
    ],
    rotationSteps: [
      'Enter on Tactical Assault (Maintenance Support, +60 Pressure) -> immediately Charge Lv.3 Rotary Cleanse into Faulty Part Removal.',
      'Press Skill Captain’s Ambush to refill Pressure -> repeat Charge Lv.3 or cast Explosive Bear to shatter boss Toughness.',
    ],
  },

  cordelia: {
    overview:
      'Cordelia ("Hard Times") is a free pre-registration S-tier 4★ Ignis Victim Skill Breaker and Cinderella’s core budget partner, shredding boss Toughness via Chainsaw Speed charges and Special Parry stamina loops.',
    ratings: [
      { label: 'Overall Tier', value: 'S', isTier: true },
      { label: 'Cinderella Partner', value: 'SS', isTier: true },
      { label: 'Toughness Break', value: 'S', isTier: true },
      { label: 'F2P Value', value: 'Free Pre-Reg', isTier: false },
    ],
    strengths: [
      'Shreds Ignis-weak & neutral boss bars rapidly with multi-hit Rose Chainsaw Charged sweeps and saw blade pursuits.',
      'Special Parry on BA3 rewards +40 Chainsaw Speed and +90 Stamina, fueling non-stop Lesson Served rides.',
      'Synergizes naturally with Flora and Fate / Cinderella Ignis resonance comps.',
    ],
    weapons: [
      makeWeaponRef('the-love-and-death-mystery', 'SS (BiS 5★)', '5★ Victim Motive maximizing team ATK% (+20%) & Skill damage alongside Cinderella.'),
      makeWeaponRef('the-wingbeats-among-towers-mystery', 'S (Signature 4★)', '4★ Victim signature: +14%→28% ATK & +50.4% Charged Attack DMG after 20 rapid Skill hits.'),
      makeWeaponRef('the-adolescence-mystery', 'S (Stamina 4★)', 'Tailored Stamina-spending 4★: expending Stamina on Lesson Served stacks up to +36% Ignis DMG.'),
    ],
    primarySetId: 'cogs-of-the-city',
    altSetId: 'flora-and-fate',
    gearNote: 'Signature Breaker 4pc: +220 Break Exploit pushes total over 500 for +8.4% Break DMG + 12% CRIT Rate.',
    altGearNote: 'Mono-Ignis buffer 4pc gifting +12% ATK to Cinderella & Red Rose for 50s.',
    substatPriority: 'No Implement RNG Substats · Epiphany Addenda: Break Exploit > ATK% > Ignis DMG% > CRIT Rate',
    epiphanies: [
      makeEpiphanyRef('resurrected-monstrosity', 'SS (BiS Breaker)', 'Break Exploit +100 · Grants up to +60% Stun Buildup Bonus off Break Exploit >180'),
      makeEpiphanyRef('the-fall-of-the-house-of-rot', 'S (Lv.60 Break)', 'Break Exploit +120 · Scales +30% DMG Bonus off excess Break Exploit'),
    ],
    catalysts: ['vulkanash', 'sulfate', 'asphaltnium'],
    skillKits: [
      { slot: 'Basic Attack', name: 'Comic-Style Chainsaw', resourceNote: 'Chainsaw Speed (120 Cap)', description: '4-strike Ignis combo (+10 Chainsaw Speed/hit, decays 5/s). BA3 Special Parry gives +40 Speed & +90 Stamina. Charged spenders consume 40/80 Speed for 20-hit revving saw bursts.', methodNodes: ['Break Exploit +50', 'Break DMG +2.80%'] },
      { slot: 'Skill', name: 'Lesson Served', resourceNote: 'Stamina-to-Speed Ride', description: 'Rides revving chainsaw draining Stamina (4/0.1s) to build +1 Speed (+2 on hit), finishing with heavy Ignis cleave.', methodNodes: ['Break Exploit +50', 'Break DMG +2.80%', 'Ignis DMG +4.00%'] },
      { slot: 'Ultimate', name: 'Operation Mischief', resourceNote: '+80 Chainsaw Speed', description: 'Unleashes explosive 160%+40%×4 combo restoring +80 Chainsaw Speed cleanly.', methodNodes: ['Break Exploit +50', 'Break DMG +2.80%'] },
      { slot: 'Tactical Assault', name: 'Break Time', resourceNote: '3-Hit Drop Break', description: 'Fast Ignis chainsaw slam (41.11%×3 at Lv.1) triggering Squad Catalysts cleanly.', methodNodes: ['Break Exploit +50', 'Break DMG +2.80%', 'Ignis DMG +4.00%'] },
      { slot: 'Passive', name: 'Hatching Schemes', resourceNote: '+20 Reactor Energy', description: 'At >=40 Chainsaw Speed, BA hits deal an extra Ignis strike; stunning an enemy grants +20 Reactor Energy (24s CD).', methodNodes: ['Break Exploit +50', 'Break DMG +2.80%'] },
    ],
    skillPriority: [
      { name: 'Basic Attack — Comic-Style Chainsaw', priority: '1st (Max)', note: 'Governs Stage-2 Charged Break saw multipliers.' },
      { name: 'Skill — Lesson Served', priority: '2nd', note: 'Primary Stamina-to-Speed Break builder & 20-hit proc engine.' },
      { name: 'Ultimate — Operation Mischief', priority: '3rd', note: 'Massive instant +80 Chainsaw Speed & Execution setup.' },
    ],
    dupePriority: [
      { level: 'Psyche I · Bad Kid’s Debut', impact: 'Best Value', summary: 'Chainsaw Speed no longer decays while not attacking—huge QoL fix.' },
      { level: 'Psyche II · Elite’s Challenge', impact: 'Best Value', summary: '+30% Charged Attack Final DMG.' },
      { level: 'Psyche III · Flower Beneath a Jagged Edge', impact: 'Low', summary: 'Tactical Assault increases Break DMG +3% for 16s.' },
      { level: 'Psyche IV · Untrimmed Buds', impact: 'Medium', summary: '+20% Skill Final DMG.' },
      { level: 'Psyche V · Leader of Idiots', impact: 'High', summary: 'Tactical Assault grants entire squad +15% Ignis DMG for 50s.' },
      { level: 'Psyche VI · Beyond Campus Walls', impact: 'High', summary: '+50% Ultimate Final DMG.' },
    ],
    materialsSpec: { commonMat: { name: 'Recyclable Whitesand', slug: 'recyclable-whitesand' }, tieredLine: RECEIVER_LINE, bossMat: null },
    teamReplacements: [
      { slug: 'tinsley', note: 'Premium 5★ upgrade when breaking non-Ignis endgame bosses.' },
      { slug: 'captain-kaboom', note: 'Strong Radiatio Skill Breaker substitute with Pressure Charged bursts.' },
    ],
    rotationSteps: [
      'Swap Cordelia on Tactical Assault -> rev Lesson Served briefly (or cast Operation Mischief) to exceed 80 Chainsaw Speed.',
      'Hold Basic Attack for Stage-2 Charged Chainsaw saw-blades to crack boss Toughness (restoring +20 Reactor Energy).',
      'Immediately Tactical-Swap into Cinderella to maximize full-duration Quenched burst on the stunned boss.',
    ],
  },

  alf: {
    overview:
      'Alf ("A Story Truly Yours") is the guaranteed tutorial 4★ Ignis Hero Resonance Striker (Break Specialist), offering +40% Resonance Efficiency, shotgun slide chains, and +14% Stun Buildup Efficiency early.',
    ratings: [
      { label: 'Overall Tier', value: 'A', isTier: true },
      { label: 'Early Carry', value: 'S', isTier: true },
      { label: 'Breaker / Stun', value: 'S', isTier: true },
      { label: 'Dupe Reliance', value: 'Low', isTier: false },
    ],
    strengths: [
      'Passive Maid in Training provides +40% Resonance Efficiency and +20% Skill DMG on Reserve-Ammo Zeroth Shell entry.',
      'High-frequency Shotgun & Flamethrower swaps stack Till Death Do Us Part’s Lovelark (+30% cross-type DMG) cleanly.',
    ],
    weapons: [
      makeWeaponRef('the-curiosity-mystery', 'S (Signature 4★)', '4★ Hero signature Motive: ATK +14%→28% & Skill raises Ignis DMG +18%→36% for 16s.'),
      makeWeaponRef('the-peter-pan-mystery', 'S (Alt 5★)', 'Standard 5★ Hero Motive lifting ATK +28% and stacking Skill DMG via Innocence.'),
      makeWeaponRef('the-doppelganger-mystery', 'SS (Best 5★)', 'Apex 5★ Hero ATK/Skill stat-stick if unassigned.'),
    ],
    primarySetId: 'illusion-of-life',
    altSetId: 'embers-and-flame',
    gearNote: 'Signature Resonance Striker 4pc: Dealing DMG stacks +13.5%×3 = +40.5% Resonance CRIT Multiplier.',
    altGearNote: 'Accessible CRIT DMG alternative paired with Ultimate Burst.',
    substatPriority: 'No Implement RNG Substats · Epiphany Addenda: ATK% > Resonance CRIT Mult > Ignis DMG%',
    epiphanies: [
      makeEpiphanyRef('till-death-do-us-part', 'SS (BiS Sig)', 'ATK +24% · Ignis DMG +10% & weaves +30% cross-type DMG (Basic -> Skill -> Ult)'),
      makeEpiphanyRef('flattery-and-honesty', 'S (Lv.70 Res)', 'DMG Bonus +19.5% · Resonance CRIT overflow converter'),
    ],
    catalysts: ['vulkanash', 'lead', 'sulfate'],
    skillKits: [
      { slot: 'Basic Attack', name: 'Novice Shotgun', resourceNote: 'Reserve Ammo / Special Ammo (6)', description: '3-hit shotgun combo giving 1/2/3 Reserve Ammo. At >=6 Special Ammo, Hold BA fires Artless Strike.', methodNodes: ['ATK +1.60%', 'Ignis DMG +2.00%'] },
      { slot: 'Skill', name: 'Zeroth Shell', resourceNote: 'Slide-Shot + Headbutt', description: 'Slides forward firing Reserve Ammo to build Special Ammo per shot; empty clip chains into closing Headbutt (+25.99% + stun).', methodNodes: ['ATK +1.60%', 'Ignis DMG +2.00%', 'Res CRIT +3.60%'] },
      { slot: 'Ultimate', name: 'Flare of Enlightenment', resourceNote: '+6 Special Ammo', description: 'Launches flamethrower cone dealing 204% Ignis DMG (Lv.1) and refilling all 6 Special Ammo.', methodNodes: ['ATK +1.60%', 'Ignis DMG +2.00%'] },
      { slot: 'Tactical Assault', name: 'Dustproof Magazine', resourceNote: '+6 Reserve Ammo', description: 'Shotgun drop attack (82.5%) refilling all 6 Reserve Ammo immediately.', methodNodes: ['ATK +1.60%', 'Ignis DMG +2.00%', 'Res CRIT +3.60%'] },
      { slot: 'Passive', name: 'Maid in Training', resourceNote: '+40% Resonance Eff.', description: 'Dodge/Parry after shotgun fires 1 extra Reserve shot; entering Zeroth Shell at >=5 Ammo grants +20% Skill DMG (4s) + +14% Stun Buildup Eff & +40% Resonance Eff.', methodNodes: ['ATK +1.60%', 'Ignis DMG +2.00%'] },
    ],
    skillPriority: [
      { name: 'Skill — Zeroth Shell', priority: '1st (Max)', note: 'Converts Reserve Ammo into rapid multi-hits & Special Ammo.' },
      { name: 'Basic Attack — Novice Shotgun', priority: '2nd', note: 'Fuels Artless Strike Hold finisher.' },
      { name: 'Ultimate — Flare of Enlightenment', priority: '3rd', note: 'Instant +6 Special Ammo refill.' },
    ],
    dupePriority: [
      { level: 'Psyche I · Maid No. 49', impact: 'Best Value', summary: '+28% Tactical Assault Final DMG (Headbutt fills all 6 Reserve Ammo on JP).' },
      { level: 'Psyche II · Boundless Curiosity', impact: 'Low', summary: '+15% Ultimate Final DMG.' },
      { level: 'Psyche III · Abandoned Cat Effect', impact: 'Medium', summary: '+11% Artless Strike Final DMG.' },
      { level: 'Psyche IV · Blank Page', impact: 'Medium', summary: 'Tactical Assault increases Resonance CRIT +7% for 16s.' },
      { level: 'Psyche V · A Story Truly Yours', impact: 'Best Value', summary: 'Ultimate buffs entire squad’s Ignis DMG +15% for 40–50s.' },
      { level: 'Psyche VI · Sacrificial Sincerity', impact: 'High', summary: '+11% unconditional Final DMG.' },
    ],
    materialsSpec: { commonMat: { name: 'Ephemeral Electrified Core', slug: 'quick-electrified-core' }, tieredLine: CLAW_LINE, bossMat: BOSS_CHAINSWORD },
    teamReplacements: [
      { slug: 'cinderella', note: 'Flagship T0 limited Ignis hypercarry upgrade over Alf.' },
      { slug: 'cordelia', note: 'Primary free Ignis Breaker partner feeding Alf or Cinderella squads.' },
    ],
    rotationSteps: [
      'Swap Alf in on Tactical Assault (+6 Reserve Ammo) -> immediately fire Zeroth Shell Slide Shots.',
      'Cast Flare of Enlightenment (+6 Special Ammo) -> Hold BA for Artless Strike.',
    ],
  },

  argos: {
    overview:
      'Argos ("The Eye of Argos") is a 4★ Glacies Witness Universal Support specializing in Inebriation (+10%–20% Glacies DMG taken) fields alongside +8% Team DMG from Bartending Insight.',
    ratings: [
      { label: 'Overall Tier', value: 'A', isTier: true },
      { label: 'Glacies Support', value: 'S', isTier: true },
      { label: 'Team Buffs', value: 'S', isTier: true },
      { label: 'Dupe Reliance', value: 'P1 Core', isTier: false },
    ],
    strengths: [
      'Overflowing Champagne during Tipsy applies Inebriation (+10% Glacies DMG taken, doubled to +20% at Psyche I).',
      'Bartending Insight + The Festival Drinks Mystery stack +8% Team DMG & +10% Team ATK.',
    ],
    weapons: [
      makeWeaponRef('the-festival-drinks-mystery', 'S (Signature 4★)', '4★ Witness signature: +21%→42% Ult Charge Efficiency & +5%→10% Team ATK on Ultimate.'),
      makeWeaponRef('the-daydream-mystery', 'SS (Best 5★)', '5★ Witness upgrade boosting Ult Charge +60% & Team ATK +20%.'),
      makeWeaponRef('the-sleeping-beauty-mystery', 'S (Alt 5★)', 'Standard 5★ Witness pick granting +16% allies DMG on TA.'),
    ],
    primarySetId: 'born-with-a-silver-spoon',
    altSetId: 'seance-whispers',
    gearNote: 'Signature universal 4pc giving +18% Ult Charge Efficiency + 12% Team ATK (50s).',
    altGearNote: 'Strong Resonance-team variant beside Bentham (+20.2% Team Resonance CRIT Mult).',
    substatPriority: 'No Implement RNG Substats · Epiphany Addenda: Ult Charge Eff >=125% > HP% > Glacies DMG%',
    epiphanies: [
      makeEpiphanyRef('the-barber-of-meadow', 'SS (BiS Support)', 'Max HP +24% · Off-field domain ticks stack Aria (+10% Team DMG)'),
      makeEpiphanyRef('the-tragedy-of-man', 'S (Mono Glacies)', 'Ult Charge Eff +25% · +50% Resonance CRIT Multiplier to Glacies allies'),
    ],
    catalysts: ['dry-ice', 'cryoflux', 'alumalloy'],
    skillKits: [
      { slot: 'Basic Attack', name: 'Cane and Spirits', resourceNote: 'Champagne Bubbles (6)', description: '3-strike cane combo generating +1/2/3 Champagne Bubbles cleanly (3rd grants ranged guard).', methodNodes: ['Max HP +1.60%', 'Ult Charge Eff +3.00%'] },
      { slot: 'Skill', name: 'Celebratory Champagne', resourceNote: 'Tipsy -> Inebriation (+10% Glacies)', description: 'Spends Bubbles for Sparkling domain (5s, Tipsy +5% Glacies DMG taken) or Overflowing Champagne during Tipsy for Inebriation (+10% Glacies DMG taken for 50s).', methodNodes: ['Max HP +1.60%', 'Ult Charge Eff +3.00%', 'DEF +3.00%'] },
      { slot: 'Ultimate', name: 'The Eye of Argos', resourceNote: '10s Tipsy State + 6 Bubbles', description: 'Deals 20.19%×10 Glacies DMG while triggering Tipsy (10s) and filling 6 Champagne Bubbles.', methodNodes: ['Max HP +1.60%', 'Ult Charge Eff +3.00%'] },
      { slot: 'Tactical Assault', name: 'Screwdriver', resourceNote: '+3 Bubbles', description: 'Multi-hit swap strike (19.85%×2+9.92%×4+59.54%) building +3 Champagne Bubbles.', methodNodes: ['Max HP +1.60%', 'Ult Charge Eff +3.00%', 'DEF +3.00%'] },
      { slot: 'Passive', name: 'Bartending Insight', resourceNote: '+8% Team DMG (50s)', description: 'Casting The Eye of Argos grants all teammates +8% Bonus DMG for 50s.', methodNodes: ['Max HP +1.60%', 'Ult Charge Eff +3.00%'] },
    ],
    skillPriority: [
      { name: 'Skill — Celebratory Champagne', priority: '1st (Max)', note: 'Applies 50s Tipsy & Inebriation Glacies debuffs.' },
      { name: 'Ultimate — The Eye of Argos', priority: '2nd', note: 'Triggers Silver Spoon, Bartending Insight, and refills 6 Bubbles.' },
      { name: 'Tactical Assault — Screwdriver', priority: '3rd', note: 'Rapid Bubble prep.' },
    ],
    dupePriority: [
      { level: 'Psyche I · City Wanderer', impact: 'Best Value', summary: 'Doubles Inebriation’s extra Glacies DMG taken bonus (+20%).' },
      { level: 'Psyche II · Non-Violent Communication', impact: 'Medium', summary: '+20% Brimming/Overflowing Champagne Final DMG.' },
      { level: 'Psyche III · Self-Fulfilling Prophecy', impact: 'High', summary: 'Ultimate grants entire squad +10% ATK for 50s.' },
      { level: 'Psyche IV · Perceptual Blindness', impact: 'Medium', summary: '+17% Ultimate Final DMG.' },
      { level: 'Psyche V · Old Reserves', impact: 'Best Value', summary: 'Ultimate boosts team Glacies DMG by +15% for 50s.' },
      { level: 'Psyche VI · All-Seeing Eye', impact: 'Medium', summary: '+10% personal Final DMG while Tipsy.' },
    ],
    materialsSpec: { commonMat: { name: 'Can Conch', slug: 'can-conch' }, tieredLine: POWER_CORE_LINE, bossMat: BOSS_EMBRYO },
    teamReplacements: [
      { slug: 'cynthia-ii', note: 'Universal free Day-3 5★ Witness support upgrade when Argos’s Glacies shred isn’t required.' },
      { slug: 'gratia', note: 'Core 5★ shield + Energy sustain partner completing Bentham Freeze teams.' },
    ],
    rotationSteps: [
      'Enter via Tactical Assault (Screwdriver) -> cast The Eye of Argos (+6 Bubbles + Tipsy 10s + +8% Team DMG).',
      'Press Skill Celebratory Champagne immediately to apply 50s Inebriation, then swap into Bentham.',
    ],
  },

  lorin: {
    overview:
      'Lorin (River Constabulary) is the free Story Ch. 1-1 4★ Fulmen Resonance Breaker featuring Street Smarts & Combat Instinct gauges to stagger bosses beside Rex.',
    ratings: [
      { label: 'Overall Tier', value: 'S', isTier: true },
      { label: 'Rex Partner', value: 'SS', isTier: true },
      { label: 'Toughness Break', value: 'S', isTier: true },
      { label: 'F2P Value', value: 'Free Ch.1-1', isTier: false },
    ],
    strengths: [
      '+250 Break Exploit, +35% Resonance RES Penetration, and +20 Reactor Energy on Stun.',
      'Hold Silverfist Wallop unloads Combat Instinct charges for heavy Fulmen Break pressure.',
      'At Psyche V, grants +10% Team Fulmen DMG for 50s directly empowering Rex.',
    ],
    weapons: [
      makeWeaponRef('the-formalism-mystery', 'S (Signature 4★)', '4★ Guardian signature: Break DMG +14%→28% & Dodging stacks Fulmen DMG +9%→18% (max 2).'),
      makeWeaponRef('the-unrecognised-gear-mystery', 'SS (BiS 5★)', 'Best offensive Break 5★ Guardian Motive if unassigned.'),
      makeWeaponRef('the-cinderella-mystery', 'S (Alt 5★)', 'Strong ATK & <50% HP finisher Motive.'),
    ],
    primarySetId: 'elitism',
    altSetId: 'cogs-of-the-city',
    gearNote: 'Signature Breaker 4pc: Casting Strategic Retreat stacks +12%×2 = +24% Break DMG for 20s.',
    altGearNote: 'Alternate +220 Break Exploit & +8.4% Break DMG set.',
    substatPriority: 'No Implement RNG Substats · Epiphany Addenda: Break Exploit > ATK% > Fulmen DMG% > Res CRIT',
    epiphanies: [
      makeEpiphanyRef('thunderous-strike', 'SS (BiS Sig)', 'ATK +24% · Break Exploit +100 & Dodge/Parry triggers Fearless Blade (+50% Stun Buildup Bonus)'),
      makeEpiphanyRef('song-of-the-paladin', 'S (Break 5★)', 'Break Exploit +130 · +25% Stun Buildup & +36% ATK conversion'),
    ],
    catalysts: ['asphaltnium', 'lead', 'nitric-acid'],
    skillKits: [
      { slot: 'Basic Attack', name: 'Reflex Fist', resourceNote: 'Street Smarts (60, +6/s)', description: '5-strike electric boxing combo (2/2/10/6/20 Street Smarts). Sway dodge-cancel chains cleanly into BA3/BA5.', methodNodes: ['Break Exploit +50', 'Break DMG +2.80%'] },
      { slot: 'Skill', name: 'Strategic Retreat', resourceNote: 'Combat Instinct (2 Cap)', description: 'Press at 60 Street Smarts for 20.45%×8 uppercut (+1 Combat Instinct). Hold at 2 Instinct for Silverfist Wallop (31.11%×9).', methodNodes: ['Break Exploit +50', 'Break DMG +2.80%', 'Fulmen DMG +4.00%'] },
      { slot: 'Ultimate', name: 'Non-Lethal Current', resourceNote: '+1 Combat Instinct', description: 'Heavy 278.13% Fulmen shockwave building +1 Combat Instinct immediately.', methodNodes: ['Break Exploit +50', 'Break DMG +2.80%'] },
      { slot: 'Tactical Assault', name: 'Conflict Interception', resourceNote: 'Full Street Smarts (60)', description: 'Drops in with 14.74%×6+58.96% combo refilling all 60 Street Smarts.', methodNodes: ['Break Exploit +50', 'Break DMG +2.80%', 'Fulmen DMG +4.00%'] },
      { slot: 'Passive', name: 'Judgemental Intuition', resourceNote: '+250 Break Exploit', description: '+250 Break Exploit, +35% Resonance RES Penetration, +20 Reactor Energy on Stun (24s CD), and +12% Break DMG after Skill (5s).', methodNodes: ['Break Exploit +50', 'Break DMG +2.80%'] },
    ],
    skillPriority: [
      { name: 'Skill — Strategic Retreat', priority: '1st (Max)', note: 'Primary uppercut & Silverfist Wallop Toughness shredder.' },
      { name: 'Ultimate — Non-Lethal Current', priority: '2nd', note: 'Huge single hit & fast Combat Instinct stack.' },
      { name: 'Passive — Judgemental Intuition', priority: '3rd', note: 'Powers Resonance Penetration & Break loops.' },
    ],
    dupePriority: [
      { level: 'Psyche I · Model Chief Inspector', impact: 'Medium', summary: 'Strategic Retreat lifts next Ultimate Final DMG +10%.' },
      { level: 'Psyche II · Bar Regular', impact: 'Medium', summary: '+12% Strategic Retreat Final DMG.' },
      { level: 'Psyche III · Unresolved Sin', impact: 'High', summary: 'Sway boosts Basic Attack DMG +40% for 5s.' },
      { level: 'Psyche IV · Unerring Justice', impact: 'Medium', summary: 'Tactical Assault raises ATK +8% for 20s.' },
      { level: 'Psyche V · Fist of the Rising Dawn', impact: 'Best Value', summary: 'Ultimate grants entire squad +10% Fulmen DMG for 50s.' },
      { level: 'Psyche VI · Sound Sleeper', impact: 'Best Value', summary: '+15% Ultimate Charge Efficiency and +145% Ultimate DMG.' },
    ],
    materialsSpec: { commonMat: { name: 'Recyclable Whitesand', slug: 'recyclable-whitesand' }, tieredLine: RECEIVER_LINE, bossMat: BOSS_CHAINSWORD },
    teamReplacements: [
      { slug: 'tinsley', note: 'BiS 5★ Alba Breaker upgrade if you pull Tinsley for Rex or Bentham squads.' },
      { slug: 'captain-kaboom', note: 'Alternate 4★ Breaker for Detective / Radiatio boss encounters.' },
    ],
    rotationSteps: [
      'Swap Lorin on Tactical Assault (Conflict Interception) -> instant Press Skill into Sway or Non-Lethal Current for 2 Combat Instinct.',
      'Hold Skill for Silverfist Wallop to stagger the boss, then Tactical-Swap immediately into Rex.',
    ],
  },

  bentham: {
    overview:
      'Bentham ("The Quartz Net") is an accessible Day-2 login 4★ Glacies Outlaw Resonance Striker weaving whip combos and Liquid Assets into extra Glacies Resonance procs.',
    ratings: [
      { label: 'Overall Tier', value: 'A', isTier: true },
      { label: 'F2P Resonance', value: 'S', isTier: true },
      { label: 'Freeze Team', value: 'S', isTier: true },
      { label: 'F2P Value', value: 'Free Day-2', isTier: false },
    ],
    strengths: [
      'Passive Set Schedule triggers 2 extra Glacies Resonance Effect DMG ticks automatically.',
      'Anchors dedicated Glacies Resonance Freeze team comps (Bentham + Tinsley + Argos + Gratia).',
      'Pairs with free Day-3 Cynthia II for a zero-gacha launch core.',
    ],
    weapons: [
      makeWeaponRef('the-office-mystery', 'S (Signature 4★)', '4★ Outlaw signature: ATK +14%→28%; Skill activations stack +6%→12% Glacies DMG (max 3 = +36%).'),
      makeWeaponRef('the-little-red-riding-hood-mystery', 'S (Alt 5★)', 'Strong 5★ multi-hit ATK stacker across 28-hit Unflinching Order bursts.'),
      makeWeaponRef('the-burning-stone-mystery', 'SS (CRIT 5★)', 'Pure CRIT stat-stick if unassigned from Cinderella.'),
    ],
    primarySetId: 'illusion-of-life',
    altSetId: 'the-hunter-and-the-hunted',
    gearNote: 'Signature Resonance Striker 4pc: Dealing DMG stacks +13.5%×3 = +40.5% Resonance CRIT Multiplier.',
    altGearNote: 'Energy-CRIT alternate boosting ATK +12% above 150% Ult Charge Efficiency.',
    substatPriority: 'No Implement RNG Substats · Epiphany Addenda: Resonance CRIT > Res CRIT Mult > Glacies DMG%',
    epiphanies: [
      makeEpiphanyRef('killing-that-which-you-love', 'SS (BiS Sig)', 'ATK +24% · Stacks Weave Dance & detonates Pomegranate Kiss for 100 Glacies Resonance'),
      makeEpiphanyRef('flattery-and-honesty', 'S (Lv.70 Res)', 'DMG Bonus +19.5% · Converts excess Resonance CRIT into Multiplier'),
    ],
    catalysts: ['alumalloy', 'dry-ice', 'lead'],
    skillKits: [
      { slot: 'Basic Attack', name: 'Hidden Blade', resourceNote: 'Funds (80, +1/s)', description: '4-strike whip combo (building Funds 1.5–10/hit), Parry chains 1–3, and multi-hit Charged Signature Move.', methodNodes: ['ATK +1.60%', 'Glacies DMG +2.00%'] },
      { slot: 'Skill', name: 'Spot Check', resourceNote: 'Liquid Assets (6 Cap)', description: 'Two 40-Fund whips (14.83%×2+22.25%×2 & 15.39%×3+18.81%×3) generating 2 Liquid Assets each.', methodNodes: ['ATK +1.60%', 'Glacies DMG +2.00%', 'Res CRIT +3.60%'] },
      { slot: 'Ultimate', name: 'Unflinching Order', resourceNote: '28-Hit Glacies Barrage', description: 'Unleashes 13.71%×28 sweeping whip storm maximizing multi-hit Resonance triggers.', methodNodes: ['ATK +1.60%', 'Glacies DMG +2.00%'] },
      { slot: 'Tactical Assault', name: 'Emergency Meeting', resourceNote: '4-Hit Entry', description: 'Swap strike (30.38%×2+45.57%×2) activating Reactor Catalysts and Set Schedule ATK buff.', methodNodes: ['ATK +1.60%', 'Glacies DMG +2.00%', 'Res CRIT +3.60%'] },
      { slot: 'Passive', name: 'Set Schedule', resourceNote: 'Extra Glacies Resonance', description: 'TA grants +6% ATK, Skill adds +2%×3 (+12% ATK total, 16s); triggering Glacies Resonance fires 2 extra Resonance hits.', methodNodes: ['ATK +1.60%', 'Glacies DMG +2.00%'] },
    ],
    skillPriority: [
      { name: 'Skill — Spot Check', priority: '1st (Max)', note: 'Fast Funds-to-Liquid Asset builder & Set Schedule activator.' },
      { name: 'Ultimate — Unflinching Order', priority: '2nd', note: '28-hit storm triggering Killing That Which You Love.' },
      { name: 'Basic Attack — Hidden Blade', priority: '3rd', note: 'Charged Signature Move chains cleanly inside Freeze windows.' },
    ],
    dupePriority: [
      { level: 'Psyche I · Orchestrator', impact: 'Best Value', summary: 'BA4 gives 1 Liquid Asset & chains directly into Spot Check’s 2nd strike.' },
      { level: 'Psyche II · Meshing Gears', impact: 'Medium', summary: '+10% Charged Attack Signature Move Final DMG.' },
      { level: 'Psyche III · Curse of Knowledge', impact: 'Best Value', summary: 'Ultimate grants full 6 Liquid Assets; Skill 2nd strike gives +1 extra Asset.' },
      { level: 'Psyche IV · Price of Ascension', impact: 'Low', summary: 'BA hits grant +5% Charged DMG for 16s (max 2 stacks).' },
      { level: 'Psyche V · The Invisible Hand', impact: 'Best Value', summary: 'Triggering Resonance grants entire squad +15% Glacies DMG for 50s.' },
      { level: 'Psyche VI · Aloof Balance', impact: 'Medium', summary: '+10% Final DMG on Ultimate & Charged Signature Move.' },
    ],
    materialsSpec: { commonMat: { name: 'Ephemeral Electrified Core', slug: 'quick-electrified-core' }, tieredLine: CLAW_LINE, bossMat: BOSS_CHAINSWORD },
    teamReplacements: [
      { slug: 'cynthia-ii', note: 'Free Day-3 buffer swapping smoothly alongside Bentham & Gratia.' },
    ],
    rotationSteps: [
      'Stack Argos’s Inebriation (+20% P1 Glacies DMG taken), Tinsley’s break, and Gratia’s shield.',
      'Swap Bentham in on Emergency Meeting -> chain Spot Check 1 & 2 into Unflinching Order.',
    ],
  },

  grimm: {
    overview:
      'Grimm ("Silver-tongued Headliner") is a 4★ Fulmen Witness Universal Support from S.T.A.T.S. pairing off-field photography triggers with Relentless Tail (+10%–20% Fulmen DMG taken) on Rex squads.',
    ratings: [
      { label: 'Overall Tier', value: 'A', isTier: true },
      { label: 'Fulmen Support', value: 'S', isTier: true },
      { label: 'Off-Field Utility', value: 'S', isTier: true },
      { label: 'Dupe Reliance', value: 'P1 / P2 Strong', isTier: false },
    ],
    strengths: [
      'Automatically snaps enemy photos from off-field whenever teammates Tactical Assault (Joint Reporting: +5%→15% Fulmen DMG).',
      'Relentless Tail inflicts +10% (P1: +20%) Fulmen DMG taken for 50s.',
    ],
    weapons: [
      makeWeaponRef('the-flashbulb-mystery', 'S (Signature 4★)', '4★ Witness signature: +21%→42% Ult Charge & Skill stacks +3%→6% Team Fulmen DMG (max 2).'),
      makeWeaponRef('the-daydream-mystery', 'SS (Best 5★)', 'Best 5★ Witness upgrade (+60% Ult Charge & +20% Team ATK).'),
      makeWeaponRef('the-duplicity-mystery', 'S (Budget 4★)', 'Solid Witness Ult-to-ATK substitute.'),
    ],
    primarySetId: 'born-with-a-silver-spoon',
    altSetId: 'the-pre-argent-light',
    gearNote: 'Signature universal 4pc giving +18% Ult Charge Efficiency & +12% Team ATK (50s).',
    altGearNote: 'Upgrade option lifting Team CRIT DMG +20.2% on Tactical Assault.',
    substatPriority: 'No Implement RNG Substats · Epiphany Addenda: Ult Charge Eff >=125% > HP% > Fulmen DMG%',
    epiphanies: [
      makeEpiphanyRef('death-of-a-clerk', 'SS (BiS Fulmen)', 'Ult Charge Eff +30% · Ultimate grants entire team +10% Fulmen DMG for 40s'),
      makeEpiphanyRef('the-barber-of-meadow', 'S (Team Aria)', 'Max HP +24% · Off-field Joint Reporting stacks Aria'),
    ],
    catalysts: ['asphaltnium', 'lead', 'nitric-acid'],
    skillKits: [
      { slot: 'Basic Attack', name: 'Compact Handgun', resourceNote: 'Scoop (60) / Battery (3)', description: '5-strike combo (4–10 Scoop/hit) plus Charged Camera Snapshot (consumes 3 Battery for +40% Fulmen DMG 15s).', methodNodes: ['Max HP +1.60%', 'Ult Charge Eff +3.00%'] },
      { slot: 'Skill', name: 'Explosive Scoop', resourceNote: 'Relentless Tail (+10% Fulmen)', description: 'Spends 30 Scoop (31.18%×2) chaining within 10s (15.43%×3) for Relentless Tail (+10% Fulmen DMG taken, 50s); snaps off-field Joint Reporting (+5% Fulmen DMG, 20s) on ally TA.', methodNodes: ['Max HP +1.60%', 'Ult Charge Eff +3.00%', 'Max HP +3.00%'] },
      { slot: 'Ultimate', name: 'Airborne Scoop', resourceNote: 'Full Expose', description: 'Deals 51.60% Fulmen DMG (Lv.1) activating Live Recording & Born With a Silver Spoon.', methodNodes: ['Max HP +1.60%', 'Ult Charge Eff +3.00%'] },
      { slot: 'Tactical Assault', name: 'Undercover Inquiry', resourceNote: 'Instant 60 Scoop', description: 'Drops in dealing 26.57%+8.86%×3 and refilling all 60 Scoop immediately.', methodNodes: ['Max HP +1.60%', 'Ult Charge Eff +3.00%', 'Max HP +3.00%'] },
      { slot: 'Passive', name: 'Live Recording', resourceNote: '+8% Team DMG (50s)', description: 'Casting Ultimate increases entire team’s DMG by +8% for 50s.', methodNodes: ['Max HP +1.60%', 'Ult Charge Eff +3.00%'] },
    ],
    skillPriority: [
      { name: 'Skill — Explosive Scoop', priority: '1st (Max)', note: 'Applies Relentless Tail & off-field Joint Reporting.' },
      { name: 'Ultimate — Airborne Scoop', priority: '2nd', note: 'Activates Live Recording + Death of a Clerk.' },
      { name: 'Tactical Assault — Undercover Inquiry', priority: '3rd', note: 'Instant 60 Scoop fill.' },
    ],
    dupePriority: [
      { level: 'Psyche I · Mouthpiece or Propagandist?', impact: 'Best Value', summary: 'Increases Relentless Tail Fulmen DMG taken debuff by +10% (+20% total).' },
      { level: 'Psyche II · The Spotlight Effect', impact: 'Best Value', summary: 'Increases Joint Reporting off-field Fulmen DMG buff by +10% (+15% total).' },
      { level: 'Psyche III · Spiral of Silence', impact: 'High', summary: '+18% Skill DMG.' },
      { level: 'Psyche IV · The Three Languages', impact: 'Low', summary: 'Tactical Assault raises ATK +15% for 20s.' },
      { level: 'Psyche V · The Singing Bone', impact: 'Best Value', summary: 'Ultimate grants entire squad +10% Fulmen DMG for 50s.' },
      { level: 'Psyche VI · True Accounts', impact: 'High', summary: '+100% Ultimate DMG; BA deals +50% DMG vs Relentless Tail targets.' },
    ],
    materialsSpec: { commonMat: { name: 'Can Conch', slug: 'can-conch' }, tieredLine: MAID_TAG_LINE, bossMat: BOSS_EMBRYO },
    teamReplacements: [
      { slug: 'morgane', note: 'Swap Morgane for extra Resonance CRIT in Rex + Tinsley squads.' },
      { slug: 'cynthia-ii', note: 'Universal Alba buffer pairing alongside Grimm or covering his slot cleanly.' },
    ],
    rotationSteps: [
      'Swap Grimm on Undercover Inquiry (+60 Scoop) -> tap Skill twice to apply Relentless Tail (50s).',
      'Cast Airborne Scoop Ultimate -> immediately swap into Rex cleanly.',
    ],
  },

  gucia: {
    overview:
      'Gucia ("From the Ivory Tower") is a 4★ Alba Saviour Resonance Support using Research Fever stacks to apply +10% Alba DMG taken while delivering +8% Team DMG and Concentration ATK buffs.',
    ratings: [
      { label: 'Overall Tier', value: 'A', isTier: true },
      { label: 'Alba Support', value: 'S', isTier: true },
      { label: 'Team Flex', value: 'A', isTier: true },
      { label: 'Dupe Reliance', value: 'P1 Strong', isTier: false },
    ],
    strengths: [
      'Metaphysical Inquiry increases enemy Alba DMG taken by +10% for 50s alongside +8% Team DMG on Unknown Species Detected.',
      'Pairs with Saviour Motives (The Ivory Tower / The Snow White Mystery) and Psyche I (+24% Team Resonance CRIT Multiplier).',
    ],
    weapons: [
      makeWeaponRef('the-ivory-tower-mystery', 'S (Signature 4★)', '4★ Saviour signature: +21%→42% Ult Charge; TA/Skill grants Concentration (+3%→6%×2 Team ATK, 50s).'),
      makeWeaponRef('the-snow-white-mystery', 'S (Alt 5★)', '5★ Saviour upgrade (+21%→42% Ult Charge & +8%→16% Team ATK on Ult).'),
      makeWeaponRef('the-fine-stitches-mystery', 'A (Support 4★)', 'Universal Saviour energy option if Ivory Tower is unpulled.'),
    ],
    primarySetId: 'born-with-a-silver-spoon',
    altSetId: 'seance-whispers',
    gearNote: 'Signature universal 4pc giving +18% Ult Charge Efficiency & +12% Team ATK (50s).',
    altGearNote: 'Resonance-focused alternative granting +20.2% Team Resonance CRIT Multiplier on TA.',
    substatPriority: 'No Implement RNG Substats · Epiphany Addenda: Ult Charge Eff >=125% > HP% > ATK%',
    epiphanies: [
      makeEpiphanyRef('the-metamorphosis', 'SS (BiS Support)', 'Ult Charge Eff +30% · Testing Records lifts ally Tactical Assault Resonance CRIT Mult +41.5%'),
      makeEpiphanyRef('the-sword-in-silvernia', 'S (Resonance)', 'Ult Charge Eff +30% · Grants +10% Team DMG after Resonance triggers'),
    ],
    catalysts: ['asphaltnium', 'lead', 'alkali'],
    skillKits: [
      { slot: 'Basic Attack', name: 'Sample Extractor Lamp', resourceNote: 'Research Fever / Theoretical Framework (300)', description: 'Lantern swings building Research Fever up to 300 cap cleanly.', methodNodes: ['Max HP +1.60%', 'Ult Charge Eff +3.00%'] },
      { slot: 'Skill', name: 'Metaphysical Inquiry', resourceNote: '+10% Alba DMG Taken (50s)', description: 'Deals 27.20% Alba DMG (Lv.1), sparks 10% firefly procs, and marks targets with +10% Alba DMG taken for 50s.', methodNodes: ['Max HP +1.60%', 'Ult Charge Eff +3.00%', 'DEF +3.00%'] },
      { slot: 'Ultimate', name: 'Unknown Species Detected', resourceNote: '+8% Team DMG (50s)', description: 'Deals 64.00% Alba burst (Lv.1) amplifying all teammates’ DMG by +8% for 50s.', methodNodes: ['Max HP +1.60%', 'Ult Charge Eff +3.00%'] },
      { slot: 'Tactical Assault', name: 'Interdisciplinary', resourceNote: 'Research Refill (150/300)', description: 'Swap strike (9.49%×2+12.65%) surging Research Fever directly to 150/300.', methodNodes: ['Max HP +1.60%', 'Ult Charge Eff +3.00%', 'DEF +3.00%'] },
      { slot: 'Passive', name: 'Academite', resourceNote: 'Luminance ATK', description: 'Stacks Luminance granting +6% ATK (max 2 stacks).', methodNodes: ['Max HP +1.60%', 'Ult Charge Eff +3.00%'] },
    ],
    skillPriority: [
      { name: 'Ultimate — Unknown Species Detected', priority: '1st (Max)', note: 'Primary +8% Team DMG & Silver Spoon ATK trigger.' },
      { name: 'Skill — Metaphysical Inquiry', priority: '2nd', note: 'Applies 50s Alba vulnerability & Ivory Tower Concentration.' },
      { name: 'Tactical Assault — Interdisciplinary', priority: '3rd', note: 'Fuels Research thresholds cleanly.' },
    ],
    dupePriority: [
      { level: 'Psyche I · Supernatural Enthusiast', impact: 'Best Value', summary: 'Ultimate grants entire squad +24% Resonance CRIT Multiplier for 50s.' },
      { level: 'Psyche II · Protégé', impact: 'High', summary: 'Tactical Assault boosts whole team’s DMG by +10% for 50s.' },
      { level: 'Psyche III · Nothing Hidden Under the Sun', impact: 'High', summary: '+30% Skill DMG.' },
      { level: 'Psyche IV · Apprentice From Afar', impact: 'Medium', summary: 'Skill boosts next Ultimate DMG by +50%.' },
      { level: 'Psyche V · Leaving the Ivory Tower', impact: 'Best Value', summary: 'Ultimate raises entire team’s ATK by +10% for 50s.' },
      { level: 'Psyche VI · To Life Unknown', impact: 'Medium', summary: 'Skills & Ultimate ignore 18% enemy Alba RES.' },
    ],
    materialsSpec: { commonMat: { name: 'Can Conch', slug: 'can-conch' }, tieredLine: POWER_CORE_LINE, bossMat: BOSS_EMBRYO },
    teamReplacements: [
      { slug: 'morgane', note: '5★ Resonance Support upgrade offering +18% Team Resonance CRIT & off-field DMG.' },
      { slug: 'cynthia-ii', note: 'Free Day-3 5★ Universal Support alternative on Rex & Alf teams.' },
    ],
    rotationSteps: [
      'Swap Gucia via Interdisciplinary -> press Metaphysical Inquiry (+10% Alba DMG taken, Concentration stack).',
      'Cast Unknown Species Detected (+8% Team DMG, Silver Spoon ATK) and swap into Main DPS.',
    ],
  },

  susan: {
    overview:
      'Susan ("The Songless Bird, Lost") is a 4★ Gravitas Guardian Universal Support tailored for The Detective, delivering +15% Team Gravitas DMG on Final Delivery alongside +8% Team DMG + pull grouping on Urgent Delivery.',
    ratings: [
      { label: 'Overall Tier', value: 'A', isTier: true },
      { label: 'Detective Support', value: 'SS', isTier: true },
      { label: 'Crowd Pull', value: 'S', isTier: true },
      { label: 'Dupe Reliance', value: 'Low (P1/P5 Boost)', isTier: false },
    ],
    strengths: [
      'Delivers +15% Team Gravitas DMG (Final Delivery) + +8% Team DMG (Urgent Delivery) + pull grouping in one kit.',
      'Pairs with The Silent Rain Mystery (+6% Team Gravitas DMG) for a zero-waste mono-Gravitas shell around The Detective.',
    ],
    weapons: [
      makeWeaponRef('the-silent-rain-mystery', 'S (Signature 4★)', '4★ Guardian signature: +21%→42% Ult Charge & Skill stacks +3%→6% Team Gravitas DMG (50s).'),
      makeWeaponRef('the-wild-ones-mystery', 'S (General 4★)', 'Good general Ult Charge battery when Gravitas isn’t your carry.'),
      makeWeaponRef('the-chivalry-mystery', 'S (HP 5★)', 'High HP Guardian 5★ stick if unassigned.'),
    ],
    primarySetId: 'born-with-a-silver-spoon',
    altSetId: 'the-pre-argent-light',
    gearNote: 'Signature universal 4pc giving +18% Ult Charge Efficiency & +12% Team ATK (50s).',
    altGearNote: 'Upgrade CRIT DMG buffer (+20.2% Team CRIT DMG on TA) beside The Detective.',
    substatPriority: 'No Implement RNG Substats · Epiphany Addenda: Ult Charge Eff >=125% > Gravitas DMG% > ATK%',
    epiphanies: [
      makeEpiphanyRef('frustrations-of-youth', 'SS (BiS Mono-Gravitas)', 'Ult Charge Eff +30% · Shares Gravitas DMG% bonus with The Detective'),
      makeEpiphanyRef('the-red-shoes', 'S (Team CRIT DMG)', 'Ult Charge Eff +30% · Grants Sanguine Step (+14%×3 Team CRIT DMG) on Ult'),
    ],
    catalysts: ['wolframite', 'asphaltnium', 'alkali'],
    skillKits: [
      { slot: 'Basic Attack', name: 'Clockfeather Longbow', resourceNote: 'Silver Letter Pull', description: '5-strike longbow combo plus Charged Silver Letter (104.17% Lv.1 with AoE pull triggering Map Marker).', methodNodes: ['ATK +1.60%', 'Ult Charge Eff +3.00%'] },
      { slot: 'Skill', name: 'Receipt Confirmed', resourceNote: 'Single (6) & Multi-Delivery (2)', description: 'Tap fires triple feather volley (+1 Multi-Delivery, 9.37%×3); Hold unleashes Hidden-Pattern Missive (5.25%×5+11.25%).', methodNodes: ['ATK +1.60%', 'Ult Charge Eff +3.00%', 'ATK +3.00%'] },
      { slot: 'Ultimate', name: 'Final Delivery', resourceNote: '+15% Team Gravitas DMG (50s)', description: 'Explosive arrow volley (49.73%×2) pulling mobs and boosting whole team Gravitas DMG +15% for 50s.', methodNodes: ['ATK +1.60%', 'Ult Charge Eff +3.00%'] },
      { slot: 'Tactical Assault', name: 'Urgent Delivery', resourceNote: '+8% Team DMG (50s) + Pull', description: 'Launches swap salvo (17.88%×3+35.75%) pulling targets and boosting Team DMG +8% for 50s.', methodNodes: ['ATK +1.60%', 'Ult Charge Eff +3.00%', 'ATK +3.00%'] },
      { slot: 'Passive', name: 'Map Marker', resourceNote: 'Route Plan (+12% DMG, 5s)', description: 'Pulling enemies activates Route Plan granting +12% DMG for 5s.', methodNodes: ['ATK +1.60%', 'Ult Charge Eff +3.00%'] },
    ],
    skillPriority: [
      { name: 'Ultimate — Final Delivery', priority: '1st (Max)', note: 'Primary 50s +15% Team Gravitas DMG amplifier & pull.' },
      { name: 'Tactical Assault — Urgent Delivery', priority: '2nd', note: 'Triggers +8% Team DMG (50s) instantly on swap.' },
      { name: 'Skill — Receipt Confirmed', priority: '3rd', note: 'Activates Silent Rain Gravitas buff.' },
    ],
    dupePriority: [
      { level: 'Psyche I · Silent Messenger', impact: 'Best Value', summary: 'Charged Attack reduces hit enemies’ Gravitas RES by 10% for 50s.' },
      { level: 'Psyche II · Wordless Riddle', impact: 'Low', summary: '+15% Ultimate DMG.' },
      { level: 'Psyche III · Lost in the Tide’s Roar', impact: 'High', summary: 'At battle start, grants entire squad +14% Skill DMG.' },
      { level: 'Psyche IV · Wings of the Lost', impact: 'Low', summary: '+25% Charged Attack DMG.' },
      { level: 'Psyche V · Leader’s Ballad', impact: 'Best Value', summary: 'Hidden-Pattern Missive grants entire team +15% Gravitas DMG for 50s.' },
      { level: 'Psyche VI · Winged Bringer of Fortune', impact: 'Medium', summary: '+15% ATK for 16s after Hidden-Pattern Missive.' },
    ],
    materialsSpec: { commonMat: { name: 'Ephemeral Electrified Core', slug: 'quick-electrified-core' }, tieredLine: CHAIN_LINE, bossMat: BOSS_CHAINSWORD },
    teamReplacements: [
      { slug: 'red-rose', note: 'High-impact 5★ buffer option alongside Detective or Cinderella comps.' },
      { slug: 'cynthia-ii', note: 'Core free Day-3 support pairing next to Susan on Detective teams.' },
    ],
    rotationSteps: [
      'Swap Susan in via Urgent Delivery (+8% Team DMG, pull) -> tap/Hold Receipt Confirmed -> fire Charged Silver Letter (if P1 for -10% Gravitas RES).',
      'Cast Final Delivery (+15% Team Gravitas DMG) and swap immediately into The Detective.',
    ],
  },

  feys: {
    overview:
      'Feys ("A Ship Adrift") is a 4★ Gravitas Guardian Sustain Healer from MISS providing DEF-scaling 50s squad barriers, +8% Team ATK on Stress Relief, and +30% Team Ultimate Charge Efficiency.',
    ratings: [
      { label: 'Overall Tier', value: 'A', isTier: true },
      { label: 'Shield & Sustain', value: 'S', isTier: true },
      { label: 'Team Flex', value: 'S', isTier: true },
      { label: 'Dupe Reliance', value: 'P1 Adds Regen', isTier: false },
    ],
    strengths: [
      'Grants thick 50s squad shield (69.6% DEF + 588) plus +8% Team ATK via Stress Relief and +30% opening Team Ultimate Charge Efficiency.',
      'Becomes a hybrid Shielder + Healer at Psyche I (10s DEF-scaling team HoT regen).',
    ],
    weapons: [
      makeWeaponRef('the-chivalry-mystery', 'SS (BiS 5★)', 'Best 5★ shield Guardian Motive granting +10% Team ATK & +10% Team Ult Charge Efficiency when shielding.'),
      makeWeaponRef('the-clever-tricks-mystery', 'S (Signature 4★)', '4★ DEF-scaling Guardian Motive: DEF +14%→28%, entry +8% Team Ult Charge & Shield +6% Team ATK.'),
      makeWeaponRef('the-wild-ones-mystery', 'S (Budget 4★)', 'Energy-focused shield Motive (+42% Ult Charge & +10% Team ATK).'),
    ],
    primarySetId: 'retainers-code',
    altSetId: 'born-with-a-silver-spoon',
    gearNote: 'BiS shielder 4pc: Tactical Assault grants team Pure Grace (+10.5% Ult Charge) & shielding grants +7% Team ATK (50s).',
    altGearNote: 'Strong universal alternate giving +18% Ult Charge + 12% Team ATK on Ultimate.',
    substatPriority: 'No Implement RNG Substats · Epiphany Addenda: HP% > DEF% > Ult Charge Eff (Shield scales on DEF; Retainer’s pieces carry HP%)',
    epiphanies: [
      makeEpiphanyRef('farewell-chivalrous-age', 'SS (BiS Shield)', 'Max HP +24% · Shielding triggers Kite Shield (+20% next Ult DMG)'),
      makeEpiphanyRef('the-barber-of-meadow', 'S (Team Aria)', 'Max HP +24% · +20% Ult Charge & off-field DMG Aura'),
    ],
    catalysts: ['stone', 'tin', 'acetic-acid'],
    skillKits: [
      { slot: 'Basic Attack', name: 'Multi-Purpose Briefcase', resourceNote: 'Languor (120 Cap)', description: '4-strike Gravitas briefcase combo building 15/30/30/45 Languor cleanly.', methodNodes: ['DEF +1.60%', 'Ult Charge Eff +3.00%'] },
      { slot: 'Skill', name: 'Sub-Maximum Effort', resourceNote: 'Stress Relief 50s Shield', description: 'Tosses grenade (18.93%) entering firing stance (-50% DMG taken) before ending in Stress Relief (35.34% + 50s squad barrier = 69.60% DEF + 588).', methodNodes: ['DEF +1.60%', 'Ult Charge Eff +3.00%', 'DEF +3.00%'] },
      { slot: 'Ultimate', name: 'No More Slacking', resourceNote: 'Burst Swing', description: 'Deals 24.13% Gravitas burst (Lv.1) cycling Retainer / Silver Spoon buffs cleanly.', methodNodes: ['DEF +1.60%', 'Ult Charge Eff +3.00%'] },
      { slot: 'Tactical Assault', name: 'Temporary Effort', resourceNote: '+120 Languor Instant', description: '3-hit swap attack (27.07%×3) refilling all 120 Languor immediately.', methodNodes: ['DEF +1.60%', 'Ult Charge Eff +3.00%', 'DEF +3.00%'] },
      { slot: 'Passive', name: 'Idle Time', resourceNote: '+30% Energy & +8% ATK', description: 'Stress Relief grants entire team +8% ATK (50s); battle entry gives +30% Team Ult Charge Efficiency + 4 Reactor Energy/BA hit.', methodNodes: ['DEF +1.60%', 'Ult Charge Eff +3.00%'] },
    ],
    skillPriority: [
      { name: 'Skill — Sub-Maximum Effort', priority: '1st (Max)', note: 'Scales 50s DEF shield barrier & Stress Relief buff.' },
      { name: 'Passive — Idle Time', priority: '2nd', note: 'Team-wide Ult Charge battery + ATK boost.' },
      { name: 'Ultimate — No More Slacking', priority: '3rd', note: 'Nice DEF-scaling burst at P6.' },
    ],
    dupePriority: [
      { level: 'Psyche I · Beaming Service', impact: 'High', summary: 'Relaxed Mind heals team per second for 10s (35 + 4.15% DEF).' },
      { level: 'Psyche II · Tactical Idleness', impact: 'Best Value', summary: 'Relaxed Mind grants entire team +10% ATK for 50s.' },
      { level: 'Psyche III · Abyss of Insincerity', impact: 'Low', summary: '+40% Stress Relief Final DMG.' },
      { level: 'Psyche IV · Pragmatic Survival Skills', impact: 'Low', summary: 'Tactical Assault raises Gravitas DMG +10% for 20s.' },
      { level: 'Psyche V · Dulled Edge', impact: 'Best Value', summary: 'Ultimate grants entire squad +10% Gravitas DMG for 50s.' },
      { level: 'Psyche VI · Impregnable Harbour', impact: 'High', summary: '+200% Ultimate DMG; Parry Counter restores +60 Languor.' },
    ],
    materialsSpec: { commonMat: { name: 'Ephemeral Electrified Core', slug: 'quick-electrified-core' }, tieredLine: CHAIN_LINE, bossMat: BOSS_CHAINSWORD },
    teamReplacements: [
      { slug: 'gratia', note: 'Premier 5★ shield & +45% Energy upgrade directly over Feys.' },
      { slug: 'firtho', note: 'Free Story Ch. 2-3 Radiatio healer alternative with +12% Team ATK Serum stacks.' },
    ],
    rotationSteps: [
      'Swap Feys via Temporary Effort (+120 Languor) -> use Sub-Maximum Effort cleanly for Stress Relief (+50s squad shield & +8% Team ATK).',
      'Swap directly into The Detective or Main Striker while Retainer’s Code adds +10.5% Ult Charge & +7% ATK.',
    ],
  },

  skink: {
    overview:
      'Skink ("The Honeyed Tongue") is a 4★ Radiatio Outlaw Universal Support from Crag Edgers bringing 6-knife Chilling Malice combos, +15% Team Radiatio DMG, and +8% Team DMG from Shadow Gaze.',
    ratings: [
      { label: 'Overall Tier', value: 'A', isTier: true },
      { label: 'Radiatio Support', value: 'S', isTier: true },
      { label: 'Buff Synergy', value: 'S', isTier: true },
      { label: 'Dupe Reliance', value: 'P1 / P3 Value', isTier: false },
    ],
    strengths: [
      'From the Abyss boosts Team Radiatio DMG by +15% (50s), pairing naturally with Captain Kaboom + Firtho comps.',
      'Hold Chilling Malice grants invulnerability frames + Shadow Gaze (+8% Team DMG, 50s).',
      'Equipping The Scaled Sojourner Mystery stacks another +12% Team Radiatio DMG (50s).',
    ],
    weapons: [
      makeWeaponRef('the-scaled-sojourner-mystery', 'S (Signature 4★)', '4★ Outlaw signature: +21%→42% Ult Charge Efficiency; Ultimate buffs Team Radiatio DMG +6%→12% (50s).'),
      makeWeaponRef('the-mechanical-creations-mystery', 'S (Universal 4★)', 'Best non-Radiatio Outlaw buffer (+42% Ult Charge & +10% Team ATK on Skill).'),
      makeWeaponRef('the-little-red-riding-hood-mystery', 'A (Alt 5★)', 'General 5★ Outlaw stat-stick if unassigned.'),
    ],
    primarySetId: 'born-with-a-silver-spoon',
    altSetId: 'the-pre-argent-light',
    gearNote: 'Signature universal 4pc giving +18% Ult Charge Efficiency & +12% Team ATK (50s) after casting From the Abyss.',
    altGearNote: 'Solid alternate granting +20.2% Team CRIT DMG (50s) above 125% Ult Charge.',
    substatPriority: 'No Implement RNG Substats · Epiphany Addenda: Ult Charge Eff >=125% > ATK% (Feeds Villainous Crown) > Radiatio DMG%',
    epiphanies: [
      makeEpiphanyRef('villainous-crown', 'SS (BiS Lv.70)', 'Ult Charge Eff +32.5% · Converts Skink’s ATK gains (+1%/100 ATK up to +30%) into Team ATK for Radiatio allies'),
      makeEpiphanyRef('the-barber-of-meadow', 'S (Universal)', 'Max HP +24% · Off-field Ult Charge & Team DMG stacks'),
    ],
    catalysts: ['asphaltnium', 'galena', 'alkali'],
    skillKits: [
      { slot: 'Basic Attack', name: 'Umbral Edge', resourceNote: 'Throwing Knives (6 Cap)', description: '4-strike claw combo (+1 Throwing Knife on 4th / +2 on Shadow Conceal dodge) up to 6 Knives.', methodNodes: ['ATK +1.60%', 'Ult Charge Eff +3.00%'] },
      { slot: 'Skill', name: 'Chilling Malice', resourceNote: 'Invuln Hold (6 Knives)', description: 'Tap 3 claw slashes (12.00%×2+11.50%). Hold spends all 6 Knives cleanly (14.40%×4+19.20%×2) with full invulnerability.', methodNodes: ['ATK +1.60%', 'Ult Charge Eff +3.00%', 'Max HP +3.00%'] },
      { slot: 'Ultimate', name: 'From the Abyss', resourceNote: '+15% Team Radiatio DMG', description: 'Deals 59.60% Radiatio AoE (Lv.1) amplifying team Radiatio DMG by +15% for 50s.', methodNodes: ['ATK +1.60%', 'Ult Charge Eff +3.00%'] },
      { slot: 'Tactical Assault', name: 'Erasure', resourceNote: '+2 Throwing Knives', description: 'Triple knife dash (19.50%×3) refilling +2 Throwing Knives immediately.', methodNodes: ['ATK +1.60%', 'Ult Charge Eff +3.00%', 'Max HP +3.00%'] },
      { slot: 'Passive', name: 'Shadow Gaze', resourceNote: '+8% Team DMG (50s)', description: 'Finishing a 6-knife Hold Chilling Malice grants the entire team +8% Bonus DMG for 50s.', methodNodes: ['ATK +1.60%', 'Ult Charge Eff +3.00%'] },
    ],
    skillPriority: [
      { name: 'Ultimate — From the Abyss', priority: '1st (Max)', note: 'Primary 50s +15% Radiatio DMG & Silver Spoon trigger.' },
      { name: 'Skill — Chilling Malice', priority: '2nd', note: 'Triggers Shadow Gaze (+8% Team DMG, 50s).' },
      { name: 'Passive — Shadow Gaze', priority: '3rd', note: 'Core team buff uptime.' },
    ],
    dupePriority: [
      { level: 'Psyche I · Outlaw', impact: 'Best Value', summary: 'Grants entire squad +10% Radiatio DMG immediately at battle start.' },
      { level: 'Psyche II · Sandswept Dream', impact: 'Low', summary: '+15% Ultimate DMG.' },
      { level: 'Psyche III · Slaughter of Kin', impact: 'Best Value', summary: 'Ultimate grants entire squad +15% Ultimate Charge Efficiency for 50s.' },
      { level: 'Psyche IV · Venomous Lineage', impact: 'Low', summary: '+15% Hold Skill DMG.' },
      { level: 'Psyche V · The Call of Home', impact: 'High', summary: 'Ultimate lowers enemy Radiatio RES by 15%.' },
      { level: 'Psyche VI · Golden Wish', impact: 'High', summary: 'Gaining Throwing Knives stacks Envenom (+1% DMG for 16s, max 12).' },
    ],
    materialsSpec: { commonMat: { name: 'Can Conch', slug: 'can-conch' }, tieredLine: MAID_TAG_LINE, bossMat: BOSS_CHAINSWORD },
    teamReplacements: [
      { slug: 'firtho', note: 'Mandatory free Radiatio sustain healer anchor beside Skink & Captain Kaboom.' },
      { slug: 'cynthia-ii', note: 'Generalist 5★ buffer alternative if running mixed-attribute squads.' },
    ],
    rotationSteps: [
      'Swap Skink in on Erasure -> build 6 Throwing Knives -> Hold Chilling Malice (Shadow Gaze +8% Team DMG).',
      'Cast From the Abyss (+15% Radiatio DMG + The Scaled Sojourner +12%) and swap to Captain Kaboom.',
    ],
  },
};

export function getSilverPalaceCharacterBuild(slug: string): SilverPalaceCharacterBuild | null {
  const ch: SilverPalaceCharacter | undefined = SILVER_PALACE_CHARACTERS.find((item) => item.slug === slug);
  if (!ch) return null;

  const spec = BUILD_SPECS[ch.slug];
  if (!spec) return null;

  const isSupport = ch.role === 'Combat Support' || ch.role === 'Survival & Healing';
  const displayTier =
    ch.betaTier === 'T0'
      ? 'SS'
      : ch.betaTier === 'T0.5'
      ? 'S'
      : ch.betaTier === 'TBA'
      ? 'TBA'
      : 'A';

  const gearSets = [
    makeGearRef(spec.primarySetId, spec.gearNote, false),
    ...(spec.altSetId ? [makeGearRef(spec.altSetId, spec.altGearNote ?? 'Alternative progression or team-synergy 4pc.', true)] : []),
  ];

  const mainStatsBySlot = makeSlotStatsFromSet(spec.primarySetId);

  return {
    overview:
      spec.overview ??
      `${ch.summary} Operates under ${ch.faction} as a ${displayTier} ${ch.attribute} ${ch.combatStyle ?? ch.role}.`,
    ratings: spec.ratings ?? [
      { label: 'Overall Tier', value: displayTier, isTier: displayTier !== 'TBA' },
      { label: 'Story / Map', value: isSupport ? 'SS' : 'S', isTier: true },
      { label: 'Boss Hunt', value: ch.betaTier === 'T0' ? 'SS' : 'S', isTier: true },
      { label: 'Build Effort', value: 'Low (Fixed Gear)', isTier: false },
    ],
    strengths: spec.strengths ?? [
      'Deterministic Implement armor system: Orange Lv.70 drops share identical fixed stats (no random substat RNG; Refine 0→5 doubles the second stat line).',
      `Pair with a matching ${ch.attribute} ally or Breaker to accelerate Resonance Effects and Execution stun bursts.`,
    ],
    bestWeapons: spec.weapons,
    gearSets,
    epiphanies: spec.epiphanies,
    catalysts: makeCatalystBuild(spec.catalysts),
    catalystNote:
      'Catalysts sit inside a 3-socket Reactor (Socket 1 = 1 Power, Socket 2 = 2 Power, Socket 3 = 4 Power) sharing one squad Power budget (3 → 7 → 14 by Crisis Level) and trigger simultaneously on Tactical Assault swaps.',
    mainStatsBySlot,
    substatPriority: spec.substatPriority,
    skillKits: spec.skillKits,
    skillPriority: spec.skillPriority,
    dupePriority: spec.dupePriority,
    materials: makeMaterials(ch, spec.materialsSpec),
    teamReplacements: spec.teamReplacements ? makeReplacements(spec.teamReplacements) : undefined,
    rotationSteps: spec.rotationSteps,
  };
}
