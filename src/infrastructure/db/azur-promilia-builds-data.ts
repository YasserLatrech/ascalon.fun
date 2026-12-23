import type {
  AzurPromiliaAnimaEntry,
  AzurPromiliaCharacter,
  AzurPromiliaCharacterBuild,
  AzurPromiliaContentGuide,
  AzurPromiliaKiboGuideEntry,
  AzurPromiliaSigilSetEntry,
} from '@/domain/azur-promilia';
import { AZUR_PROMILIA_CHARACTERS } from './azur-promilia-data';

export const AZUR_PROMILIA_ANIMAS: ReadonlyArray<AzurPromiliaAnimaEntry> = [
  {
    slug: 'phantom-blade-slash',
    name: 'Phantom Blade Slash',
    targetRole: 'Burst',
    tier: 'SS',
    mainStats: 'HP 3,600 · ATK 650 · Crit DMG +50.0%',
    imageUrl: '/banners/equipment/azur-promilia/phantom-blade-slash.webp',
    bestUsers: 'Minamoto Chiyo',
    summary:
      'Signature 5★ Anima for Minamoto Chiyo. While holding 2+ Dark Sigils, Charged Attack, Resonance Skill, and Star Ult hits grant 1/2/3 Sharp Blade stacks (+10% Crit Rate and +28% Crit DMG per stack, max 4 stacks, 12s duration, 3s trigger CD).',
  },
  {
    slug: 'rainy-courtyard',
    name: 'Rainy Courtyard',
    targetRole: 'Burst',
    tier: 'S',
    mainStats: 'HP 2,700 · ATK 492 · DEF 108 · Crit DMG +37.5%',
    imageUrl: '/banners/equipment/azur-promilia/rainy-courtyard.webp',
    bestUsers: 'Minamoto Chiyo',
    summary:
      '4★ Burst Anima granting +30% Crit Rate for 12s when the wielder activates their Star-Echo Skill. Recommended substitute Anima for Minamoto Chiyo.',
  },
  {
    slug: 'secret-ritual-under-the-moon',
    name: 'Secret Ritual Under the Moon',
    targetRole: 'Assault',
    tier: 'SS',
    mainStats: 'Crit DMG +50.0% · EX & Crit Amp',
    imageUrl: '/banners/equipment/azur-promilia/secret-ritual-under-the-moon.webp',
    bestUsers: 'Tushan Xiaoyu, Rubina, Maple',
    summary:
      'Top SS Assault Anima providing massive 50% Crit DMG scaling for hypercarry Assault triggers.',
  },
  {
    slug: 'kitchen-secret',
    name: 'Kitchen Secret',
    targetRole: 'Assault',
    tier: 'SS',
    mainStats: 'EX Intensity 270 · Skill Combo Scaling',
    imageUrl: '/banners/equipment/azur-promilia/kitchen-secret.webp',
    bestUsers: 'Morwyn, Lan Xiangzi, Tushan Xiaoyu',
    summary:
      'Top Assault EX Anima maximizing EX Intensity multipliers for Morwyn Break/Assault rotations and melee carries.',
  },
  {
    slug: 'thoughts-flapping-in-the-night',
    name: 'Thoughts Flapping in the Night',
    targetRole: 'Burst',
    tier: 'SS',
    mainStats: 'ATK +24.0% · Water Sigil & Burst Bonus',
    imageUrl: '/banners/equipment/azur-promilia/thoughts-flapping-in-the-night.webp',
    bestUsers: 'Shalle, Abby, Peipei',
    summary:
      'Premier Burst Anima amplifying ATK% and Water Sigil detonation windows across wave-clear encounters.',
  },
  {
    slug: 'newborn',
    name: 'Newborn',
    targetRole: 'Support',
    tier: 'SS',
    mainStats: 'HP +30.0% · Wood Sigil & Team Speed',
    imageUrl: '/banners/equipment/azur-promilia/newborn.webp',
    bestUsers: 'Metsa, Faranta',
    summary:
      'Must-have Support Anima strengthening Wood Sigils, party speed buffs, and sustained healing utility.',
  },
  {
    slug: 'voice-of-spirit',
    name: 'Voice of Spirit',
    targetRole: 'Support',
    tier: 'S',
    mainStats: 'HP +30.0% · Persistent Party Regen & DEF',
    imageUrl: '/banners/equipment/azur-promilia/voice-of-spirit.webp',
    bestUsers: 'Luruka, Metsa, Faranta',
    summary:
      'Signature Luruka Support Anima elevating squad survival and defensive buff uptime across Endgame Raids.',
  },
  {
    slug: 'under-azure-skies',
    name: 'Under Azure Skies',
    targetRole: 'Break',
    tier: 'S',
    mainStats: 'Break Value 180 · Armor Shatter Scaling',
    imageUrl: '/banners/equipment/azur-promilia/under-azure-skies.webp',
    bestUsers: 'Terara, Morwyn, Casbel',
    summary:
      'High-impact Break Anima rapidly stripping elite super-armor gauges so Assault carries deal full Crit burst.',
  },
  {
    slug: 'energy-supply',
    name: 'Energy Supply',
    targetRole: 'Break',
    tier: 'S',
    mainStats: 'Break Value 180 · Partner Energy Battery',
    imageUrl: '/banners/equipment/azur-promilia/energy-supply.webp',
    bestUsers: 'Abby, Casbel, Han Youyou',
    summary:
      'Consistent Break/Energy Anima keeping Partner switches and Kibo Ultimates humming smoothly.',
  },
  {
    slug: 'dream-of-a-thousand-dawns',
    name: 'Dream of a Thousand Dawns',
    targetRole: 'Amplify',
    tier: 'S',
    mainStats: 'HP 3,492 · ATK 635 · DEF 173 · Special 270',
    imageUrl: '/banners/equipment/azur-promilia/dream-of-a-thousand-dawns.webp',
    bestUsers: 'Lan Xiangzi, Protagonist',
    summary:
      'Signature 5★ Amplify Anima for Lan Xiangzi. Dealing Dark DMG increases team ATK by +8.8% (max 5 stacks, 20s duration, 2.8s CD).',
  },
  {
    slug: 'thorough-cleaning',
    name: 'Thorough Cleaning!',
    targetRole: 'Break',
    tier: 'S',
    mainStats: 'HP 3,708 · ATK 635 · DEF 148 · Special 180',
    imageUrl: '/banners/equipment/azur-promilia/thorough-cleaning.webp',
    bestUsers: 'Casbel',
    summary:
      'Signature 5★ Break Anima for Casbel. Consuming Thunder or Dark Sigils via Charged Attacks grants +18% Break Efficiency (24s); consuming them via Star Ult grants +24% team Crit Rate (24s).',
  },
];

export const AZUR_PROMILIA_SIGIL_SETS: ReadonlyArray<AzurPromiliaSigilSetEntry> = [
  {
    id: 'heros-protection',
    name: 'Hero’s Protection Accessory Set',
    pieces: '3-Piece Craftable Accessories',
    focus: 'Accelerates Elemental Sigil charges and amplifies Partner Burst detonations by +25%.',
    imageUrl: '/banners/equipment/azur-promilia/heros-protection.webp',
    bestUsers: 'Shalle, Abby, Peipei, Faranta',
    priorityStats: 'Crit Rate > Crit DMG > Elemental DMG% > ATK%',
  },
  {
    id: 'sunstrike-ring',
    name: 'Sunstrike Assault Ring Set',
    pieces: '3-Piece Assault Accessories',
    focus: 'Scales EX Intensity & multi-hit Basic/Skill Crit bursts on frontline Assault carries.',
    imageUrl: '/banners/equipment/azur-promilia/sunstrike-ring.webp',
    bestUsers: 'Tushan Xiaoyu, Rubina, Morwyn, Lan Xiangzi',
    priorityStats: 'Crit Rate > Crit DMG > EX Intensity > ATK%',
  },
  {
    id: 'holy-radiance-grace',
    name: 'Holy Radiance Grace Support Set',
    pieces: '3-Piece Support Accessories',
    focus: 'Boosts party Speed, Shield/Heal scaling, and shares ATK% after Partner swaps.',
    imageUrl: '/banners/equipment/azur-promilia/holy-radiance-grace.webp',
    bestUsers: 'Metsa, Luruka, Faranta',
    priorityStats: 'Energy Regen > HP% > Speed > DEF%',
  },
  {
    id: 'waves-of-starriver',
    name: 'Waves of Star-River Break Set',
    pieces: '3-Piece Break Accessories',
    focus: 'Dramatically increases Break Value against heavy boss super-armor bars.',
    imageUrl: '/banners/equipment/azur-promilia/waves-of-starriver.webp',
    bestUsers: 'Terara, Casbel, Han Youyou',
    priorityStats: 'Break Value > Crit Rate > Energy Regen',
  },
];

export const AZUR_PROMILIA_KIBO_GUIDE: ReadonlyArray<AzurPromiliaKiboGuideEntry> = [
  {
    slug: 'leidos',
    category: 'Dedicated Partner Kibo',
    title: 'Leidos (Signature Support & Sigil Battery)',
    element: 'Wood / Wind Flex',
    highlight: 'Signature Kibo Synergy',
    imageUrl: '/banners/equipment/azur-promilia/leidos.webp',
    note: 'Signature Partner Kibo — generates fast elemental Sigil stacks without consuming character cooldowns.',
  },
  {
    slug: 'frogremi',
    category: 'Wind Sigil Enabler',
    title: 'Frogremi (Musician Kibo Support)',
    element: 'Wind',
    highlight: 'Triggers Wind Sigil Resonance',
    imageUrl: '/banners/equipment/azur-promilia/frogremi.webp',
    note: 'Casts Kibo special skills that lock in Wind Sigil Resonance chains for Tushan Xiaoyu & Morwyn.',
  },
  {
    slug: 'flunefi',
    category: 'Elemental Buffer Kibo',
    title: 'Flunefi & Ceresia (Damage & Defense Pair)',
    element: 'Wind / Nature',
    highlight: 'Party Buff + Defensive Scaling',
    imageUrl: '/banners/equipment/azur-promilia/flunefi.webp',
    note: 'Pairs elemental damage amps with steady defensive buffs for longer Endgame Raid survivability.',
  },
  {
    slug: 'usugane-oni',
    category: 'Signature Dark Burst Kibo',
    title: 'Usugane-oni (No.159A — Minamoto Chiyo Partner)',
    element: 'Dark / Fire',
    highlight: 'Mind’s Eye (+22% Crit DMG) & Hellfire Barrage',
    imageUrl: '/banners/equipment/azur-promilia/usugane-oni.webp',
    note: 'Signature Dark/Fire Kibo for Minamoto Chiyo. Mind’s Eye grants +22% Crit DMG, while Hellfire Barrage deals 397.5% Dark DMG with a 5s Bind followed by a 485.6% Dark DMG wave inflicting +4% DMG taken for 16s.',
  },
  {
    slug: 'nebulion',
    category: 'Dark Partner Kibo (0★ Chiyo)',
    title: 'Nebulion (Luruka Team Partner)',
    element: 'Dark',
    highlight: 'Umbral Aura (+14% Dark DMG) & Chaos Nebula',
    imageUrl: '/banners/equipment/azur-promilia/nebulion.webp',
    note: 'Recommended for 0★ Minamoto Chiyo (Luruka team). Traits: Chaos Nebula (20% chance for Poison/Laceration/Freeze/Paralyze after Kibo Special) and Umbral Aura (+14% Dark DMG for self & partner, 15s). Fixed Skill fires 10 missiles (77.3% ATK Dark DMG each) plus a 773.1% ATK dark vortex.',
  },
  {
    slug: 'nightfall',
    category: 'Dark Support Kibo (1★+ Chiyo)',
    title: 'Nightfall (Lan Xiangzi Team Partner)',
    element: 'Dark',
    highlight: '+1.5%–7.5% Crit Rate Buff & Laceration',
    imageUrl: '/banners/equipment/azur-promilia/nightfall.webp',
    note: 'Recommended for 1★+ Minamoto Chiyo (Lan Xiangzi team). Traits: Wild Bite (7% lifesteal) and Shadow Dance (+22% Crit DMG vs Lacerated foes). Fixed Skill raises self & Dark partner Crit Rate by 1.5% (+0.2% per 100 Base ATK, max 7.5%, 16s), deals two 501.6% ATK Dark strikes inflicting Laceration (2% ATK/s, max 3 stacks, 30s), and heals 100% ATK.',
  },
];

export const AZUR_PROMILIA_CONTENT_GUIDES: ReadonlyArray<AzurPromiliaContentGuide> = [
  {
    id: 'starlight-level-early',
    title: 'Early-Game Progression & Starlight Leveling',
    category: 'Beginner Guide',
    summary:
      'How to unlock all Homestead plots, Observation banners, and high-tier Endgame farming stages in V1.0.',
    bullets: [
      'Complete Main Story commissions + Field Chest routes early to push Starlight Rank past key dungeon gates.',
      'Hold your 5-Star Character & Anima Selector Tickets until after finishing initial Novice/Observation pulls.',
    ],
  },
  {
    id: 'homestead-satiety',
    title: 'Homestead Farming & Kibo Satiety Recovery',
    category: 'Homestead Guide',
    summary:
      'Automating crop harvests, crafting Kibo stamina meals, and assigning element-matched Kibo workers.',
    bullets: [
      'Assign Wood/Earth Kibos with Gathering traits to auto-water fields while Fire Kibos power smelter crafting.',
      'Feed cooked Satiety rations regularly so stationed Homestead Kibos never pause production overnight.',
    ],
  },
  {
    id: 'daily-checklist',
    title: 'Daily Routine & Upgrade Priority',
    category: 'Daily Loop',
    summary:
      'Optimal 10-minute daily stamina spend prioritizing Character Ascension, Sigils, and Kibo training before substat rolling.',
    bullets: [
      'Level Main Carry + Anima first, then upgrade your top Partner Kibo passive skills.',
      'Focus Sigil farming only after unlocking highest-tier V1.0 guaranteed rarity domains.',
    ],
  },
  {
    id: 'reroll-walkthrough',
    title: 'Reroll Walkthrough (30–60 Min Guest Delete vs Skip Verdict)',
    category: 'Reroll Strategy',
    summary:
      'Reroll timing breakdown: when guest-account rerolling makes sense and why most players can skip straight into progression.',
    bullets: [
      'Each Azur Promilia reroll cycle takes 30–60 minutes because story & Observation unlocks are gated behind opening Promilia exploration.',
      'If rerolling, log in as Guest, claim pre-registration Mail rewards (4-Star Anise + Innocent Traces), redeem AZPR1126, and target active limited pickup Minamoto Chiyo (SS).',
      'Reset via Title Screen -> Menu -> Delete User Data; if skipping reroll, lean on the 90/80 no-50/50 pity and 5-Star Selectors (Metsa/Rubina/Luruka).',
    ],
  },
  {
    id: 'kibo-capture-breeding',
    title: 'Kibo Capture, Mounts & Shiny Breeding Guide',
    category: 'Kibo Mastery',
    summary:
      'How to catch high-affinity Kibos in the field, unlock flying/dash mounts, and optimize Homestead egg hatching for Shiny variants.',
    bullets: [
      'Lower wild Kibo HP below 30% and match element-type Starlinks to improve capture consistency on rare elite spawns.',
      'Unlock Skyglider Griffin & Stormhound Dasher mount Kibos early to halve daily chest, ore, and material routes.',
      'Pair matching high-trait Kibos in Homestead Breeding Pens to pass down combat passives and chase rare Shiny mutations.',
    ],
  },
  {
    id: 'hunting-festival-dec17',
    title: 'Blades Ring! The Hunting Festival Guide',
    category: 'Event Guide',
    summary:
      'Progression walkthrough for the Blades Ring! The Hunting Festival event alongside Minamoto Chiyo’s release.',
    bullets: [
      'Pick from 4 Training options (Mind’s Eye, Iai, Counter, Subdue) after checking stat gains, Uni cost, and remaining SP.',
      'You get 3 Travels per day — prioritize encounters that recruit support companions early.',
      'Open the Adventurer’s Guild via Hunting Pass and the event shop via Shopping Mastery.',
    ],
  },
];

export function getAzurPromiliaCharacterBuild(slug: string): AzurPromiliaCharacterBuild | null {
  const ch: AzurPromiliaCharacter | undefined = AZUR_PROMILIA_CHARACTERS.find((item) => item.slug === slug);
  if (!ch) return null;

  const chNameLower = ch.name.toLowerCase();
  const tierWeight = (t: AzurPromiliaAnimaEntry['tier']) => (t === 'SS' ? 30 : t === 'S' ? 20 : 10);
  const matchedAnimas = AZUR_PROMILIA_ANIMAS.filter(
    (a) => a.targetRole === ch.role || a.bestUsers.toLowerCase().includes(chNameLower),
  ).sort((a, b) => {
    const score = (x: AzurPromiliaAnimaEntry) => {
      const direct = x.bestUsers.toLowerCase().includes(chNameLower) ? 100 : 0;
      const roleMatch = x.targetRole === ch.role ? 50 : 0;
      return direct + roleMatch + tierWeight(x.tier);
    };
    return score(b) - score(a);
  });
  const animaPool =
    matchedAnimas.length >= 2
      ? matchedAnimas
      : [
          ...matchedAnimas,
          ...AZUR_PROMILIA_ANIMAS.filter((a) => !matchedAnimas.includes(a)).sort(
            (a, b) => tierWeight(b.tier) - tierWeight(a.tier),
          ),
        ];
  const bestAnimas = animaPool.slice(0, 3).map((a, idx) => ({
    name: a.name,
    rank: idx === 0 ? 'BiS Pick' : `${a.tier} Alt`,
    stats: a.mainStats,
    imageUrl: a.imageUrl,
    rarity: a.tier,
    href: `/azur-promilia/anima-kibo#${a.slug}`,
    reason: a.summary,
  }));

  const primarySigil =
    ch.role === 'Support'
      ? AZUR_PROMILIA_SIGIL_SETS[2]
      : ch.role === 'Break'
      ? AZUR_PROMILIA_SIGIL_SETS[3]
      : ch.role === 'Assault'
      ? AZUR_PROMILIA_SIGIL_SETS[1]
      : AZUR_PROMILIA_SIGIL_SETS[0];

  const preferredKibo =
    ch.slug === 'minamoto-chiyo'
      ? (AZUR_PROMILIA_KIBO_GUIDE.find((k) => k.slug === 'usugane-oni') ?? AZUR_PROMILIA_KIBO_GUIDE[0])
      : AZUR_PROMILIA_KIBO_GUIDE[0];

  const isSupport = ch.role === 'Support';

  return {
    overview: `${ch.summary} Deploys in V1.0 as a ${ch.tier}-Tier ${
      ch.secondaryElement ? `${ch.element}/${ch.secondaryElement}` : ch.element
    } ${ch.role} unit.`,
    ratings: [
      { label: 'Overall Tier', value: ch.tier, isTier: true },
      { label: 'Element', value: ch.secondaryElement ? `${ch.element} / ${ch.secondaryElement}` : ch.element, isTier: false },
      { label: 'Combat Role', value: ch.role, isTier: false },
    ],
    strengths: [
      `No-50/50 90-pull character banner & 80-pull Anima pity make building ${ch.name} highly F2P-accessible.`,
      `Equipping an element-matched Partner Kibo doubles ${ch.element} Sigil Resonance frequency automatically.`,
      `Focus on ${primarySigil.name} before chasing minor endgame substat optimizations.`,
    ],
    bestAnimas,
    sigilAndKibo: [
      {
        name: ch.slug === 'minamoto-chiyo' ? `${primarySigil.name} (Equip Set: Hidden Blade's Momentum)` : `${primarySigil.name} (${ch.element})`,
        pieces: primarySigil.pieces,
        priorityStats: primarySigil.priorityStats,
        imageUrl: primarySigil.imageUrl,
        rarity: 'SS',
        href: `/azur-promilia/anima-kibo#${primarySigil.id}`,
        note: ch.slug === 'minamoto-chiyo'
          ? 'Crit-focused Hidden Blade’s Momentum set maximizes set bonus uptime via Crit Rate/Crit DMG. Substitute 4★ Anima: Rainy Courtyard (+37.5% Crit DMG; +30% Crit Rate for 12s on Star-Echo Skill).'
          : `${primarySigil.focus} Accelerates ${ch.element} Sigil Resonance bursts cleanly.`,
      },
      {
        name: ch.slug === 'minamoto-chiyo' ? preferredKibo.title : `Synced ${ch.element} Combat Kibo`,
        pieces: 'Active Partner Kibo + Mount Flex',
        priorityStats: 'Affinity > Partner Skill DMG > Break',
        imageUrl: preferredKibo.imageUrl,
        rarity: 'SS',
        href: `/azur-promilia/anima-kibo#${preferredKibo.slug}`,
        note: ch.slug === 'minamoto-chiyo'
          ? `${preferredKibo.note} In teams, use Nebulion at 0★ (Luruka team) for +14% Dark DMG aura, or Nightfall at 1★+ (Lan Xiangzi team) for Crit Rate buff & Laceration.`
          : `Match a ${ch.element} Partner Kibo so Kibo attacks extend ${ch.name} elemental aura uptime cleanly.`,
      },
    ],
    mainStatsBySlot: [
      { slot: 'Anima Slot', stat: bestAnimas[0]?.stats || `${ch.role} Scaling Anima`, iconUrl: bestAnimas[0]?.imageUrl },
      { slot: 'Earring & Ring Slot', stat: isSupport ? 'Energy Regen / HP%' : 'ATK% / Crit Rate', iconUrl: primarySigil.imageUrl },
      { slot: 'Resonance Bracelets', stat: isSupport ? 'Speed & Healing/DEF%' : `${ch.element} DMG% & Crit DMG` },
      { slot: 'Partner Kibo Slot', stat: ch.slug === 'minamoto-chiyo' ? 'Usugane-oni (No.159A)' : `${ch.element} Element-Matched Kibo`, iconUrl: preferredKibo.imageUrl },
    ],
    substatPriority: primarySigil.priorityStats,
    skillPriority: [
      {
        name: isSupport ? 'Support Skill & Aura Buff' : 'Partner Swap & Burst Skill',
        priority: '1st (Max)',
        note: `Primary driver for ${ch.name} team synergy and Sigil Resonance loops.`,
      },
      {
        name: 'Ultimate / EX Art',
        priority: '2nd',
        note: 'Deploy immediately after Break state triggers for full damage multiplier.',
      },
      {
        name: 'Basic & Dodge Counter',
        priority: '3rd',
        note: 'High priority for melee Assault carries like Tushan Xiaoyu & Lan Xiangzi.',
      },
    ],
    dupePriority: [
      { level: 'Overlimit 1', impact: 'Nice Spike', summary: `Adds smooth energy regeneration and lowers ${ch.element} downtime.` },
      { level: 'Overlimit 2+', impact: 'Luxury', summary: 'Boosts raw ceiling; V1.0 base copy clears all story & raid stages comfortably.' },
    ],
    rotationSteps: [
      `Lead with ${isSupport ? ch.name : 'your Support/Break unit'} to apply initial ${ch.element} marks.`,
      `Summon synced Partner Kibo alongside ${ch.name} Skill chains to force a Sigil Resonance detonation.`,
      `Spend full EX Burst during enemy armor-break windows and refresh buffs on cooldown.`,
    ],
  };
}
