import type {
  AzurPromiliaAnimaEntry,
  AzurPromiliaCharacter,
  AzurPromiliaCharacterBuild,
  AzurPromiliaContentGuide,
  AzurPromiliaKiboGuideEntry,
} from '@/domain/azur-promilia';
import { AZUR_PROMILIA_CHARACTERS } from './azur-promilia-data';

export const AZUR_PROMILIA_ANIMAS: ReadonlyArray<AzurPromiliaAnimaEntry> = [
  {
    name: 'Secret Ritual Under the Moon',
    targetRole: 'Assault',
    tier: 'SS',
    mainStats: 'Crit DMG +50.0% · EX & Crit Amp',
    bestUsers: 'Tushan Xiaoyu, Rubina, Maple',
    summary:
      'AppMedia #1 SS Assault Anima providing massive 50% Crit DMG scaling for hypercarry Assault triggers.',
  },
  {
    name: 'Kitchen Secret',
    targetRole: 'Assault',
    tier: 'SS',
    mainStats: 'EX Intensity 270 · Skill Combo Scaling',
    bestUsers: 'Morwyn, Lan Xiangzi, Tushan Xiaoyu',
    summary:
      'Top Assault EX Anima maximizing EX Intensity multipliers for Morwyn Break/Assault rotations and melee carries.',
  },
  {
    name: 'Thoughts Flapping in the Night',
    targetRole: 'Burst',
    tier: 'SS',
    mainStats: 'ATK +24.0% · Water Sigil & Burst Bonus',
    bestUsers: 'Shalle, Abby, Peipei',
    summary:
      'Premier Burst Anima amplifying ATK% and Water Sigil detonation windows across wave-clear encounters.',
  },
  {
    name: 'Newborn',
    targetRole: 'Support',
    tier: 'SS',
    mainStats: 'HP +30.0% · Wood Sigil & Team Speed',
    bestUsers: 'Metsa, Faranta',
    summary:
      'Must-have Support Anima strengthening Wood Sigils, party speed buffs, and sustained healing utility.',
  },
  {
    name: 'Voice of Spirit',
    targetRole: 'Support',
    tier: 'S',
    mainStats: 'HP +30.0% · Persistent Party Regen & DEF',
    bestUsers: 'Luruka, Metsa, Faranta',
    summary:
      'Signature Luruka Support Anima elevating squad survival and defensive buff uptime across Endgame Raids.',
  },
  {
    name: 'Under Azure Skies',
    targetRole: 'Break',
    tier: 'S',
    mainStats: 'Break Value 180 · Armor Shatter Scaling',
    bestUsers: 'Terara, Morwyn, Casbel',
    summary:
      'High-impact Break Anima rapidly stripping elite super-armor gauges so Assault carries deal full Crit burst.',
  },
  {
    name: 'Energy Supply',
    targetRole: 'Break',
    tier: 'S',
    mainStats: 'Break Value 180 · Partner Energy Battery',
    bestUsers: 'Abby, Casbel, Han Youyou',
    summary:
      'Consistent Break/Energy Anima keeping Partner switches and Kibo Ultimates humming smoothly.',
  },
];

export const AZUR_PROMILIA_KIBO_GUIDE: ReadonlyArray<AzurPromiliaKiboGuideEntry> = [
  {
    category: 'Starter Kibo Trio',
    title: 'Prioritize Starry Fox / Blaze Hatchling Starter',
    element: 'Fire / Wind Flex',
    highlight: 'Early Exploration + Sigil Matching',
    note: 'Pick your starter Kibo to cover whichever element your opening 3-character squad lacks for easy Sigil Chains.',
  },
  {
    category: 'Best Traversal Mounts',
    title: 'Skyglider Griffin & Stormhound Dasher',
    element: 'Wind / Thunder',
    highlight: 'Fast Map Farming & Aerial Shortcuts',
    note: 'Dedicated aerial and sprint Mount Kibos cut daily material gathering loops in half across Promilia regions.',
  },
  {
    category: 'Combat Partner Pairing',
    title: 'Element-Matched Partner Kibos',
    element: 'Same Element as Main Carry',
    highlight: 'Forces Sigil Resonance',
    note: 'Match active Partner Kibo element with your Main Carry to double Sigil Charge speed without consuming character cooldowns.',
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
];

export function getAzurPromiliaCharacterBuild(slug: string): AzurPromiliaCharacterBuild | null {
  const ch: AzurPromiliaCharacter | undefined = AZUR_PROMILIA_CHARACTERS.find((item) => item.slug === slug);
  if (!ch) return null;

  const matchedAnimas = AZUR_PROMILIA_ANIMAS.filter(
    (a) => a.targetRole === ch.role || a.bestUsers.toLowerCase().includes(ch.name.toLowerCase())
  );
  const animaPool = matchedAnimas.length >= 2 ? matchedAnimas : AZUR_PROMILIA_ANIMAS.slice(0, 3);
  const bestAnimas = animaPool.slice(0, 3).map((a, idx) => ({
    name: a.name,
    rank: idx === 0 ? 'BiS Pick' : `${a.tier} Alt`,
    stats: a.mainStats,
    reason: a.summary,
  }));

  return {
    overview: `${ch.summary} Deploys in V1.0 as a ${ch.tier}-Tier ${
      ch.secondaryElement ? `${ch.element}/${ch.secondaryElement}` : ch.element
    } ${ch.role} unit.`,
    bestAnimas,
    sigilAndKibo: [
      {
        name: `${ch.element} Resonance Sigil Set`,
        pieces: `4-Piece Elemental Sigils · ${ch.role} Mainstats`,
        priorityStats: ch.role === 'Support' ? 'HP% > Speed > Energy Regen' : 'Crit Rate > Crit DMG > ATK% > Elemental DMG%',
        note: `Accelerates ${ch.element} Sigil Resonance bursts while feeding Partner swaps.`,
      },
      {
        name: `Synced ${ch.element} Combat Kibo`,
        pieces: 'Active Kibo Slot + Mount Flex',
        priorityStats: 'Affinity > Partner Skill DMG > Break',
        note: `Match a ${ch.element} Partner Kibo so Kibo attacks extend ${ch.name} elemental aura uptime cleanly.`,
      },
    ],
    skillPriority: [
      {
        name: ch.role === 'Support' ? 'Support Skill & Aura Buff' : 'Partner Swap & Burst Skill',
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
      `Lead with ${ch.role === 'Support' ? ch.name : 'your Support/Break unit'} to apply initial ${ch.element} marks.`,
      `Summon synced Partner Kibo alongside ${ch.name} Skill chains to force a Sigil Resonance detonation.`,
      `Spend full EX Burst during enemy armor-break windows and refresh buffs on cooldown.`,
    ],
  };
}
