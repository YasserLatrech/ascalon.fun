import type {
  AnantaCharacter,
  AnantaCharacterBuild,
  AnantaContentGuide,
  AnantaGearSetEntry,
  AnantaRedeemCode,
  AnantaTeamComp,
  AnantaWeaponEntry,
} from '@/domain/ananta';
import { ANANTA_CHARACTERS } from './ananta-data';

export const ANANTA_WEAPONS: ReadonlyArray<AnantaWeaponEntry> = [
  {
    slug: 'cat-express-mallet',
    name: 'Cat Express Kinetic Mallet',
    rarity: 'SS',
    kitType: 'Morphing Hammer / Vehicle',
    mainStats: 'Heavy Impact · Bike Morph Speed',
    imageUrl: '/banners/portraits/ananta/taffy.webp',
    bestUsers: ['taffy'],
    summary:
      'Taffy signature morphing weapon balancing high stagger street hits with instant highway motorcycle transformation.',
  },
  {
    slug: 'grapple-hook-rig',
    name: 'ACD Skyhook Grapple Rig',
    rarity: 'SS',
    kitType: 'Aerial Traversal / Counter',
    mainStats: 'Aerial Velocity · Plunge & Throw DMG',
    imageUrl: '/banners/portraits/ananta/the-captain.webp',
    bestUsers: ['the-captain'],
    summary:
      'The Captain flagship grapple-rig unlocking rapid rooftop swings, mid-air enemy yanks, and environmental prop slams.',
  },
  {
    slug: 'lingyun-gauntlets',
    name: 'Lingyun Sovereign Gauntlets',
    rarity: 'SS',
    kitType: 'Martial Arts / Anomaly',
    mainStats: 'Combo Crit · Boss Stagger Rate',
    imageUrl: '/banners/portraits/ananta/wei-yinglong.webp',
    bestUsers: ['wei-yinglong'],
    summary:
      'Wei Yinglong traditional Chongxiao combat gloves amplifying heavy palm chains and Chaos containment finishers.',
  },
  {
    slug: 'ncca-heavy-breacher',
    name: 'NCCA Riot Breacher Mk.II',
    rarity: 'S',
    kitType: 'Armor Break / Heavy Arms',
    mainStats: 'Guard Break +28% · Counter DMG',
    imageUrl: '/banners/portraits/ananta/richie.webp',
    bestUsers: ['richie', 'lykaia'],
    summary:
      'Detective bureau tactical cannon tuned to shatter armored elite guards before 4-unit squad finishers.',
  },
  {
    slug: 'chaos-signal-deck',
    name: 'Veluxity Chaos Signal Deck',
    rarity: 'S',
    kitType: 'Tech Hack / Recon',
    mainStats: 'Signal Range · Team Swap Haste',
    imageUrl: '/banners/portraits/ananta/seymour.webp',
    bestUsers: ['seymour', 'shi-ye'],
    summary:
      'Handheld cyber-deck disrupting enemy Chaos barriers and feeding instant cooldown reduction across all 4 operatives.',
  },
  {
    slug: 'nightvision-street-kit',
    name: 'Dream Garden Recon Visor',
    rarity: 'S',
    kitType: 'Tracking / Crit Assist',
    mainStats: 'Weakspot Crit · Stealth Mobility',
    imageUrl: '/banners/portraits/ananta/aileen.webp',
    bestUsers: ['aileen', 'dila'],
    summary:
      'Urban investigation visor highlighting anomaly weakpoints and accelerating stamina-free wall-run pursuits.',
  },
  {
    slug: 'silver-yoyo-blades',
    name: 'Kinetic Yo-Yo Twin Blades',
    rarity: 'S',
    kitType: 'Mid-Range Combo Yo-Yo',
    mainStats: 'Multi-Hit Tempo · Crit Rate',
    imageUrl: '/banners/portraits/ananta/alan.webp',
    bestUsers: ['alan'],
    summary:
      'High-speed twin yo-yo blades built for juggling agile street mobs and chaining stylish aerial swaps.',
  },
  {
    slug: 'spectral-spray-can',
    name: 'Graffiti Flux Resonator',
    rarity: 'S',
    kitType: 'Area Zone / Utility',
    mainStats: 'Zone Radius · Debuff Duration',
    imageUrl: '/banners/portraits/ananta/bansy.webp',
    bestUsers: ['bansy'],
    summary:
      'Street-art Chaos applicator coating combat arenas in buff/debuff zones for Bansy and Nova City flyers.',
  },
];

export const ANANTA_GEAR_SETS: ReadonlyArray<AnantaGearSetEntry> = [
  {
    id: 'acd-tactical-tuning',
    name: 'ACD Directorate Combat Tuning',
    pieces: '4-Slot District Loadout',
    focus: 'Boosts 4-operative swap finishers, environmental throw DMG, and Crit consistency.',
    bestUsers: 'The Captain, Taffy, Seymour, Alan',
    priorityStats: 'ATK% > Crit Rate > Swap Cooldown > Stagger',
  },
  {
    id: 'lingyun-martial-tuning',
    name: 'Chongxiao Temple Heritage Set',
    pieces: '4-Slot Martial Loadout',
    focus: 'Amplifies melee combo chains, Counter strikes, and anomaly containment burst.',
    bestUsers: 'Wei Yinglong, Richie',
    priorityStats: 'Crit DMG > Physical/Combo% > Guard Break',
  },
  {
    id: 'ncca-breach-rig',
    name: 'NCCA Urban Enforcement Rig',
    pieces: '4-Slot Utility Loadout',
    focus: 'Accelerates boss shield cracking and boosts squad damage during Stagger windows.',
    bestUsers: 'Richie, Lykaia, Shi Ye, Dila',
    priorityStats: 'Guard Break > Energy / Tempo > HP%',
  },
  {
    id: 'stamina-free-mobility',
    name: 'Nova City Parkour & Vehicle Module',
    pieces: '2-Slot Mobility Chip',
    focus: 'Boosts grapple swing speed, bike boost recovery, and parkour plunge impact.',
    bestUsers: 'All Operatives (Exploration Flex)',
    priorityStats: 'Grapple Velocity > Vehicle Handling > Plunge DMG',
  },
];

export const ANANTA_TEAMS: ReadonlyArray<AnantaTeamComp> = [
  {
    id: 'acd-nova-core',
    name: 'ACD Nova City Launch Core',
    cityFocus: 'Nova City',
    badge: 'Story Launch Squad',
    memberSlugs: ['the-captain', 'taffy', 'richie', 'seymour'],
    substituteSlug: 'shi-ye',
    substituteNote: 'Swap Shi Ye in for Seymour when prioritizing tactical tech buffs over signal hacking.',
    rotationSummary:
      'Traverse city rooftops with The Captain and Taffy, crack enemy shields via Richie heavy brawling, and leverage Seymour Chaos tracking for squad burst windows.',
  },
  {
    id: 'chongxiao-heritage-squad',
    name: 'Chongxiao & Strategy Core',
    cityFocus: 'Chongxiao (Lingyun)',
    badge: 'Boss & Anomaly',
    memberSlugs: ['wei-yinglong', 'shi-ye', 'the-captain', 'taffy'],
    substituteSlug: 'lykaia',
    substituteNote: 'Bring Lykaia for urban vehicle chase chapters and multi-district objectives.',
    rotationSummary:
      'Anchor boss fights with Wei Yinglong martial arts pressure while Shi Ye coordinates tactical support and The Captain handles aerial reposition swaps.',
  },
  {
    id: 'urban-traversal-express',
    name: 'High-Speed Urban Traversal Squad',
    cityFocus: 'Nova City',
    badge: 'Speed & Exploration',
    memberSlugs: ['taffy', 'alan', 'bansy', 'the-captain'],
    substituteSlug: 'richie',
    substituteNote: 'Rotate Richie in when street exploration shifts into heavy elite combat.',
    rotationSummary:
      'Chain Taffy’s Mallet-to-Bike highway dashes with The Captain’s grapple swings while Alan yo-yo combos and Bansy street tech clear open-world Chaos pockets.',
  },
  {
    id: 'district-control-ops',
    name: 'District Control & Investigation Ops',
    cityFocus: 'Nova City',
    badge: 'Story & Nightlife',
    memberSlugs: ['richie', 'seymour', 'lykaia', 'aileen'],
    substituteSlug: 'dila',
    substituteNote: 'Slot Dila in as a flexible 4th operative during late-chapter district investigations.',
    rotationSummary:
      'Combine NCCA detective brawling from Richie with Seymour intel scanning and Aileen/Lykaia urban network utility across Downtown and Veluxity Zone.',
  },
];

export const ANANTA_CONTENT_GUIDES: ReadonlyArray<AnantaContentGuide> = [
  {
    id: 'jan15-launch-prep',
    title: 'Jan 15 Global Launch Prep & Pre-Registration Checklist',
    category: 'Launch Prep',
    summary:
      'Everything to prepare before ANANTA’s January 15, 2027 worldwide release across PC (Steam / NetEase Launcher), PlayStation 5, iOS, and Android.',
    bullets: [
      'Confirm wishlist and pre-registration on your target store (Steam, PlayStation Store, App Store, or Google Play) to receive launch mail perks.',
      'Reserve ~40 GB on an SSD for Windows PC (16 GB RAM / GTX 1060 6GB baseline) to keep high-speed city asset streaming hitch-free.',
      'Plan cross-platform account linking through NetEase Account at login so PC/PS5/Mobile progression shares seamlessly.',
    ],
  },
  {
    id: 'no-gacha-unlock-roadmap',
    title: 'No-Gacha Roster Unlocks & Monetization Economy',
    category: 'No-Gacha Guide',
    summary:
      'How ANANTA’s story-unlocked character progression replaces character banners—and what optional cosmetics, vehicles, and housing actually cover.',
    bullets: [
      'All confirmed playable operatives (including The Captain, Taffy, Richie, Seymour, Shi Ye, and Wei Yinglong) unlock via story chapters and district quests—zero rerolling needed.',
      'Optional spending focuses purely on character outfits, custom vehicles, and Nova City / Chongxiao housing decor rather than character dupes.',
      'Prioritize completing ACD task-force story arcs early to expand your 4-character swap roster as quickly as possible.',
    ],
  },
  {
    id: 'dual-cities-exploration',
    title: 'Dual Cities Guide: Nova City & Chongxiao (Lingyun)',
    category: 'World Exploration',
    summary:
      'District breakdown across modern Nova City hubs and traditional Chongxiao landmarks highlighted in official previews.',
    bullets: [
      'Nova City: Focus on Downtown, Weilan Lake, Mingpu District, and Veluxity Zone for ACD investigations, Dream Garden nightlife, and vehicle challenges.',
      'Chongxiao (Lingyun): Explore Longqi Village and Bachong Pagoda with Wei Yinglong to uncover traditional heritage quests and Chaos rifts.',
      'Use stamina-free parkour, wall-running, grappling swings, and vehicles to collect district landmarks without energy downtime.',
    ],
  },
  {
    id: 'traversal-combat-mastery',
    title: 'Stamina-Free Grapple, Vehicle & 4-Unit Combat Swaps',
    category: 'Combat Guide',
    summary:
      'Mastering interactive urban environments, improvised weapon pickups, and seamless 4-character combat switching.',
    bullets: [
      'Chain aerial grapple launches straight into plunging strikes or environmental object throws during Chaos boss encounters.',
      'Trigger character-specific mobility tools—like Taffy’s Mallet-to-Bike transformation—to close distance or kite heavy boss attacks.',
      'Rotate all 4 squad members continuously to overlap cooldowns and break elite enemy guards.',
    ],
  },
  {
    id: 'crossplay-ssd-tuning',
    title: 'Cross-Platform Settings & Pre-Load Optimization',
    category: 'Tech Setup',
    summary:
      'Recommended graphics and storage checks ahead of Jan 15 pre-download windows.',
    bullets: [
      'Install on NVMe/SATA SSD rather than HDD to prevent open-world traversal pop-in during high-speed driving or grappling.',
      'Cap background overlays on GTX 1060 / 16 GB RAM rigs and favor Medium-High shadows with DLSS/FSR upscaling where supported.',
    ],
  },
];

export const ANANTA_CODES: ReadonlyArray<AnantaRedeemCode> = [
  {
    code: 'PRE-REG-MILESTONE',
    status: 'Pre-Reg',
    rewards: 'Global Pre-Registration Cosmetic, Vehicle Customization Kit & Starting City Credits (Distributed via Launch Mail)',
    deadline: 'Unlocks at Global Launch (Jan 15, 2027)',
    platformNote: 'PC · PS5 · iOS · Android',
  },
  {
    code: 'LAUNCH-CODES-PENDING',
    status: 'Upcoming',
    rewards: 'Live Day-1 Cosmetic, Housing & Vehicle Serial Codes will be added here on Jan 15, 2027 (No Character Gacha Pulls Required)',
    deadline: 'Tracking Launch Broadcasts & Official X',
    platformNote: 'All Platforms',
  },
];

const ANANTA_SIGNATURE_OVERRIDES: Record<string, Partial<AnantaCharacterBuild>> = {
  taffy: {
    overview:
      'Taffy is one of ANANTA’s flagship ACD operatives—wielding a heavy kinetic mallet in melee combat that morphs directly into a high-speed motorcycle for seamless Nova City traversal.',
    ratings: [
      { label: 'Story Unlock', value: 'Free Roster', isTier: false },
      { label: 'Exploration', value: 'SS', isTier: true },
      { label: 'Stagger / DPS', value: 'SS', isTier: true },
      { label: 'Gacha Cost', value: 'Zero (No Char Gacha)', isTier: false },
    ],
    bestWeapons: [
      {
        name: 'Cat Express Kinetic Mallet',
        rank: 'SS (Signature)',
        stats: 'Heavy Impact · Bike Morph Speed',
        imageUrl: '/banners/portraits/ananta/taffy.webp',
        rarity: 'SS',
        href: '/ananta/weapons-gear#cat-express-mallet',
        reason: 'Default signature morphing weapon balancing high stagger hits and instant highway bike conversion.',
      },
      {
        name: 'ACD Skyhook Grapple Rig',
        rank: 'S (Flex)',
        stats: 'Aerial Velocity · Plunge DMG',
        imageUrl: '/banners/portraits/ananta/the-captain.webp',
        rarity: 'SS',
        href: '/ananta/weapons-gear#grapple-hook-rig',
        reason: 'Pairs cleanly when switching between vertical rooftop chases and street brawls.',
      },
    ],
  },
  'the-captain': {
    overview:
      'The Captain leads the Anti-Chaos Directorate squad across Nova City, pairing versatile grapple-hook aerial mobility with rapid combo swaps and environmental counterstrikes.',
    bestWeapons: [
      {
        name: 'ACD Skyhook Grapple Rig',
        rank: 'SS (Signature)',
        stats: 'Aerial Velocity · Plunge & Throw DMG',
        imageUrl: '/banners/portraits/ananta/the-captain.webp',
        rarity: 'SS',
        href: '/ananta/weapons-gear#grapple-hook-rig',
        reason: 'Core ACD protagonist grapple kit enabling mid-air yanks and interactive prop slams.',
      },
      {
        name: 'Veluxity Chaos Signal Deck',
        rank: 'S (Support)',
        stats: 'Swap Haste · Signal Range',
        imageUrl: '/banners/portraits/ananta/seymour.webp',
        rarity: 'S',
        href: '/ananta/weapons-gear#chaos-signal-deck',
        reason: 'Boosts 4-unit swap tempo during prolonged district boss encounters.',
      },
    ],
  },
  'wei-yinglong': {
    overview:
      'As the 21st Director of Lingyun Temple in Chongxiao, Wei Yinglong anchors traditional martial-arts combos and heavy anomaly containment across Longqi Village.',
    bestWeapons: [
      {
        name: 'Lingyun Sovereign Gauntlets',
        rank: 'SS (Signature)',
        stats: 'Combo Crit · Boss Stagger Rate',
        imageUrl: '/banners/portraits/ananta/wei-yinglong.webp',
        rarity: 'SS',
        href: '/ananta/weapons-gear#lingyun-gauntlets',
        reason: 'Amplifies rapid palm strikes and heavy Chongxiao anomaly containment bursts.',
      },
      {
        name: 'NCCA Riot Breacher Mk.II',
        rank: 'S (Alt)',
        stats: 'Guard Break +28% · Counter DMG',
        imageUrl: '/banners/portraits/ananta/richie.webp',
        rarity: 'S',
        href: '/ananta/weapons-gear#ncca-heavy-breacher',
        reason: 'Useful hybrid armor-shredding mod for co-op Nova City raids.',
      },
    ],
  },
};

export function getAnantaCharacterBuild(slug: string): AnantaCharacterBuild | null {
  const ch: AnantaCharacter | undefined = ANANTA_CHARACTERS.find((item) => item.slug === slug);
  if (!ch) return null;

  const override = ANANTA_SIGNATURE_OVERRIDES[ch.slug];
  const fallbackWeapon =
    ANANTA_WEAPONS.find((w) => w.bestUsers.includes(ch.slug)) ?? ANANTA_WEAPONS[4];

  const primaryGear =
    ch.city.includes('Chongxiao')
      ? ANANTA_GEAR_SETS[1]
      : ch.faction.includes('NCCA')
      ? ANANTA_GEAR_SETS[2]
      : ANANTA_GEAR_SETS[0];

  return {
    overview:
      override?.overview ??
      `${ch.summary} Unlocked via story/exploration progression (no character gacha) in ${ch.city}.`,
    ratings: override?.ratings ?? [
      { label: 'Roster Status', value: ch.status, isTier: false },
      { label: 'Combat Impact', value: ch.status === 'Confirmed Roster' ? 'SS' : 'S', isTier: true },
      { label: 'City Utility', value: 'S', isTier: true },
      { label: 'Gacha Pulls', value: 'None Required', isTier: false },
    ],
    strengths: [
      `Zero character gacha: ${ch.name} joins your roster naturally through ${ch.city} story & district progress.`,
      'Stamina-free grappling, wall-running, and improvised prop throws tie directly into 4-character swap resets.',
      `Pairs inside ${ch.faction} rotations for fast guard breaks and vehicle/rooftop exploration.`,
    ],
    bestWeapons: override?.bestWeapons ?? [
      {
        name: fallbackWeapon.name,
        rank: 'SS (Signature)',
        stats: fallbackWeapon.mainStats,
        imageUrl: fallbackWeapon.imageUrl,
        rarity: fallbackWeapon.rarity,
        href: `/ananta/weapons-gear#${fallbackWeapon.slug}`,
        reason: fallbackWeapon.summary,
      },
      {
        name: ANANTA_WEAPONS[4].name,
        rank: 'S (ACD Mod)',
        stats: ANANTA_WEAPONS[4].mainStats,
        imageUrl: ANANTA_WEAPONS[4].imageUrl,
        rarity: 'S',
        href: `/ananta/weapons-gear#${ANANTA_WEAPONS[4].slug}`,
        reason: 'Enhances 4-unit squad swap synergy and environmental throw damage.',
      },
    ],
    gearSets: [
      {
        name: primaryGear.name,
        pieces: primaryGear.pieces,
        priorityStats: primaryGear.priorityStats,
        rarity: 'SS',
        href: `/ananta/weapons-gear#${primaryGear.id}`,
        note: `Optimizes ${ch.name}'s field rotation across ${ch.city} Chaos encounters.`,
      },
      {
        name: ANANTA_GEAR_SETS[3].name,
        pieces: ANANTA_GEAR_SETS[3].pieces,
        priorityStats: ANANTA_GEAR_SETS[3].priorityStats,
        rarity: 'S',
        href: `/ananta/weapons-gear#${ANANTA_GEAR_SETS[3].id}`,
        note: 'Smooths rooftop chases, grapple swings, and district exploration challenges.',
      },
    ],
    mainStatsBySlot: [
      { slot: 'Signature Kit / Armament', stat: `${ch.role} Scaling & Counter Impact` },
      { slot: 'Tactical Core', stat: 'ATK% / Combo Crit Multiplier' },
      { slot: 'District Armor Plate', stat: 'Guard Break & Swap Haste' },
      { slot: 'Mobility Module', stat: 'Grapple Velocity / Vehicle Boost' },
    ],
    substatPriority: 'ATK% > Crit Rate > Squad Swap Haste > Guard Break Efficiency',
    skillPriority: [
      {
        name: 'Signature Action / Swap Skill',
        priority: '1st (Max)',
        note: `Primary damage and utility driver for ${ch.name} inside 4-operative swaps.`,
      },
      {
        name: 'Chaos Finisher / Ultimate',
        priority: '2nd',
        note: 'High-impact burst window after staggering anomalies or throwing urban props.',
      },
      {
        name: 'Traversal & Basic Combos',
        priority: '3rd',
        note: 'Smooths parkour, grapple strikes, and vehicle pursuit transitions.',
      },
    ],
    dupePriority: [
      {
        level: 'Story Unlock (Base)',
        impact: 'Complete Kit',
        summary: 'Zero character gacha—full playable unit unlocks naturally via story and city progression.',
      },
      {
        level: 'District Mastery',
        impact: 'Progression',
        summary: `Raise ${ch.city} affinity & tactical mods via gameplay missions instead of paid dupes.`,
      },
    ],
    rotationSteps: [
      `Initiate encounters with aerial grapple or environmental prop throws while exploring ${ch.city}.`,
      `Use ${ch.name}'s core ${ch.role} skills to build stagger and pressure boss defenses.`,
      'Swap across your 4-character squad continuously to chain ACD/Lingyun combo finishers.',
    ],
  };
}
