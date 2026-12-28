import type {
  AnantaCharacter,
  AnantaFaction,
  AnantaFaqItem,
  AnantaPcSpecRow,
  AnantaSystemTopic,
} from '../../domain/ananta';

export type {
  AnantaCharacter,
  AnantaCharacterBuild,
  AnantaCharacterStatus,
  AnantaContentGuide,
  AnantaFaction,
  AnantaFaqItem,
  AnantaPcSpecRow,
  AnantaRedeemCode,
  AnantaSearchDataset,
  AnantaSystemTopic,
  AnantaTeamComp,
} from '../../domain/ananta';

export const ANANTA_GAME = {
  slug: 'ananta',
  name: 'ANANTA',
  formerTitle: 'Project Mugen',
  subtitle: 'Urban Open-World Action RPG (No Character Gacha)',
  developer: 'Naked Rain (NetEase Games)',
  publisher: 'NetEase Games',
  launchDateLabel: 'January 15, 2027 · 02:00 UTC (Global Launch)',
  launchIso: '2027-01-15T02:00:00Z',
  platforms: ['PC (Steam & NetEase Launcher)', 'PlayStation 5', 'iOS', 'Android'],
  cities: ['Nova City', 'Chongxiao (Lingyun)'],
  iconUrl: '/banners/home/icons/portal_icon_116.webp',
  bannerUrl: '/banners/games/ananta-official-en.webp',
  updatedAt: 'Dec 28, 2026',
  statusLabel: 'Global Launch Hub · Jan 15, 2027 · 02:00 UTC',
} as const;

export const ANANTA_GALLERY: ReadonlyArray<{ readonly src: string; readonly label: string }> = [
  { src: '/banners/games/ananta-2.webp', label: 'Chongxiao Open-World Skyline' },
  { src: '/banners/games/ananta-3.webp', label: 'Nova City Grapple Traversal' },
  { src: '/banners/games/ananta-4.webp', label: 'Squad Action & District Encounters' },
];

export const ANANTA_CHARACTERS: ReadonlyArray<AnantaCharacter> = [
  {
    slug: 'the-captain',
    name: 'The Captain',
    faction: 'ACD Task Force',
    city: 'Nova City',
    status: 'Confirmed Roster',
    role: 'Protagonist / Task Force Lead',
    shortRole: 'ACD Lead',
    portraitUrl: '/banners/portraits/ananta/the-captain.webp',
    fullArtUrl: '/banners/portraits/ananta/full/the-captain.jpg',
    summary:
      'Playable protagonist leading a cash-strapped Anti-Chaos Directorate squad, improvising on the fly with fast aerial grappling across Nova City.',
  },
  {
    slug: 'taffy',
    name: 'Taffy',
    faction: 'Cat Express',
    city: 'Nova City',
    status: 'Confirmed Roster',
    role: 'ACD Courier & Bruiser',
    shortRole: 'Courier · Bruiser',
    portraitUrl: '/banners/portraits/ananta/taffy.webp',
    fullArtUrl: '/banners/portraits/ananta/full/taffy.webp',
    summary:
      'Creator of the million-follower "Yeet Squad" account who swings a giant mallet that transforms into a rideable motorcycle for city traversal.',
    signatureNote: 'Mallet-to-Bike Traversal',
  },
  {
    slug: 'richie',
    name: 'Richie',
    faction: 'ACD / NCCA',
    city: 'Nova City',
    status: 'Confirmed Roster',
    role: 'Field Operative & Brawler',
    shortRole: 'NCCA Brawler',
    portraitUrl: '/banners/portraits/ananta/richie.webp',
    fullArtUrl: '/banners/portraits/ananta/full/richie.jpg',
    summary:
      'Relentless crime fighter tied to the Nova City Crime Agency who handles anomalies head-on with heavy fist combat and investigative grit.',
  },
  {
    slug: 'seymour',
    name: 'Seymour',
    faction: 'Eonbug',
    city: 'Nova City',
    status: 'Confirmed Roster',
    role: 'Hacker & Signal Tracker',
    shortRole: 'Hacker · Tracker',
    portraitUrl: '/banners/portraits/ananta/seymour.webp',
    fullArtUrl: '/banners/portraits/ananta/full/seymour.jpg',
    summary:
      'Masked tech specialist operating out of a mobile RV setup, tracking Chaos anomalies and supporting squad intel from the underground Eonbug collective.',
  },
  {
    slug: 'shi-ye',
    name: 'Shi Ye',
    faction: 'Independent Ally',
    city: 'Nova City',
    status: 'Confirmed Roster',
    role: 'Strategist & Tech Backer',
    shortRole: 'Strategist',
    portraitUrl: '/banners/portraits/ananta/shi-ye.webp',
    fullArtUrl: '/banners/portraits/ananta/full/shi-ye.jpg',
    summary:
      'Well-connected longtime friend of the Captain providing technology, funding, and contingency plans behind major ACD operations.',
  },
  {
    slug: 'wei-yinglong',
    name: 'Wei Yinglong',
    faction: 'Lingyun Temple',
    city: 'Chongxiao (Lingyun)',
    status: 'Confirmed Roster',
    role: '21st Director of Lingyun',
    shortRole: 'Lingyun Director',
    portraitUrl: '/banners/portraits/ananta/wei-yinglong.webp',
    fullArtUrl: '/banners/portraits/ananta/full/wei-yinglong.jpg',
    summary:
      "Oversees village affairs and temple duties in Longqi Village, bridging Chongxiao's traditional heritage with rising Chaos disturbances.",
  },
  {
    slug: 'lykaia',
    name: 'Lykaia',
    faction: 'Nova City Government',
    city: 'Nova City',
    status: 'Trailer-Teased',
    role: 'Prime Minister of Nova City',
    portraitUrl: '/banners/portraits/ananta/lykaia.webp',
    fullArtUrl: '/banners/portraits/ananta/full/lykaia.webp',
    summary:
      'High-profile Nova City leader featured in character deep-dives and exploration showcases tied to urban vehicle and district storylines.',
  },
  {
    slug: 'aileen',
    name: 'Aileen',
    faction: 'Dream Garden',
    city: 'Nova City',
    status: 'Trailer-Teased',
    role: 'Dream Garden Manager',
    portraitUrl: '/banners/portraits/ananta/aileen.webp',
    fullArtUrl: '/banners/portraits/ananta/full/aileen.webp',
    summary:
      'Manager linked to the Dream Garden faction highlighted in promotional showcases of Nova City nightlife and side activities.',
  },
  {
    slug: 'alan',
    name: 'Alan',
    faction: 'Nova City Cast',
    city: 'Nova City',
    status: 'Trailer-Teased',
    role: 'Yo-Yo Combatant',
    portraitUrl: '/banners/portraits/ananta/alan.webp',
    fullArtUrl: '/banners/portraits/ananta/full/alan.webp',
    summary:
      'Charismatic social butterfly showcased in early media waves wielding agile yo-yo combat techniques.',
  },
  {
    slug: 'bansy',
    name: 'Bansy',
    faction: 'Nova City Cast',
    city: 'Nova City',
    status: 'Trailer-Teased',
    role: 'Street Artist',
    portraitUrl: '/banners/portraits/ananta/bansy.webp',
    fullArtUrl: '/banners/portraits/ananta/full/bansy.webp',
    summary:
      'Urban street artist teased across multi-city trailers and promotional art waves.',
  },
  {
    slug: 'dila',
    name: 'Dila',
    faction: 'Nova City Cast',
    city: 'Nova City',
    status: 'Trailer-Teased',
    role: 'Teased Squad Member',
    portraitUrl: '/banners/portraits/ananta/dila.webp',
    fullArtUrl: '/banners/portraits/ananta/full/dila.webp',
    summary:
      'Additional playable cast member revealed during promotional trailer and early beta previews.',
  },
];

export const ANANTA_FACTIONS: ReadonlyArray<AnantaFaction> = [
  {
    name: 'ACD (Anti-Chaos Directorate)',
    summary: 'Primary task force led by The Captain to investigate and contain supernatural Chaos incidents.',
  },
  {
    name: 'NCCA (Nova City Crime Agency)',
    summary: 'Official Nova City law-enforcement and investigative authority tied to operatives like Richie.',
  },
  {
    name: 'Cat Express',
    summary: 'High-speed urban delivery collective where Taffy operates between district courier runs.',
  },
  {
    name: 'Eonbug',
    summary: 'Underground tech and hacker group connected to Seymour’s signal-tracking RV operations.',
  },
  {
    name: 'Dream Garden',
    summary: 'Entertainment and urban nightlife faction managed by Aileen in Nova City.',
  },
  {
    name: 'Black Metal Crew & Delirium Block',
    summary: 'Street subculture and district crews shaping urban side quests and exploration encounters.',
  },
];

export const ANANTA_SYSTEMS: ReadonlyArray<AnantaSystemTopic> = [
  {
    id: 'no-character-gacha',
    title: 'Zero Character Gacha (Story-Unlocked Roster)',
    summary:
      'NetEase confirmed playable characters are unlocked progressively through story and exploration instead of character banner pulls; optional monetization centers on cosmetics, vehicles, and housing.',
  },
  {
    id: 'traversal',
    title: 'Stamina-Free Urban Traversal & Morphing Gear',
    summary:
      'Sprint, climb, swim, parkour, drive cars, and whip-swing across skyscrapers with zero stamina cap—paired with character mobility quirks like Taffy’s mallet converting directly into a motorcycle.',
  },
  {
    id: 'combat',
    title: 'Real-Time 4-Character Squad Swapping',
    summary:
      'Traverse the city as one lead character and seamlessly swap across a four-unit squad during major encounters and boss fights to chain elemental/skill combos and environmental hits.',
  },
  {
    id: 'dual-cities',
    title: 'Dual Metropolises: Nova City & Chongxiao (Lingyun)',
    summary:
      'Split your investigations between Nova City districts (Downtown, Weilan Lake, Mingpu District, Veluxity Zone) and Chongxiao’s scenic traditional hubs (Longqi Village, Bachong Pagoda).',
  },
];

export const ANANTA_PC_SPECS: ReadonlyArray<AnantaPcSpecRow> = [
  {
    label: 'Operating System',
    spec: 'Windows 10 (64-bit)',
    recommended: 'Windows 10 / 11 (64-bit)',
  },
  {
    label: 'Processor (CPU)',
    spec: 'Intel Core i5-9400F / AMD Ryzen 7 3700X',
    recommended: 'Intel Core i7-12700K / AMD Ryzen 9 9900X',
  },
  {
    label: 'Graphics (GPU)',
    spec: 'NVIDIA GeForce GTX 1060 (6GB VRAM)',
    recommended: 'NVIDIA GeForce RTX 3080 (DLSS planned)',
  },
  {
    label: 'Memory (RAM)',
    spec: '16 GB RAM',
    recommended: '32 GB RAM',
  },
  {
    label: 'DirectX',
    spec: 'Version 11',
    recommended: 'Version 11',
  },
  {
    label: 'Storage',
    spec: '~40 GB available space (SSD recommended)',
    recommended: '~100 GB available space (SSD recommended)',
  },
];

export const ANANTA_LAUNCH_TIMES: ReadonlyArray<{
  readonly region: string;
  readonly localTime: string;
}> = [
  { region: 'UTC (Global)', localTime: 'Jan 15, 2027 · 02:00 UTC' },
  { region: 'US East (EST)', localTime: 'Jan 14, 2027 · 9:00 PM EST' },
  { region: 'US West (PST)', localTime: 'Jan 14, 2027 · 6:00 PM PST' },
  { region: 'Europe (CET)', localTime: 'Jan 15, 2027 · 3:00 AM CET' },
  { region: 'Japan / Korea (JST/KST)', localTime: 'Jan 15, 2027 · 11:00 AM JST' },
];

export const ANANTA_FAQS: ReadonlyArray<AnantaFaqItem> = [
  {
    q: 'When does ANANTA (Project Mugen) launch globally?',
    a: 'ANANTA launches globally on January 15, 2027 at 02:00 UTC (January 14 evening in US time zones: 9:00 PM EST / 6:00 PM PST) across PC (Steam & NetEase launcher), PlayStation 5, iOS, and Android.',
  },
  {
    q: 'Does ANANTA have character gacha banners?',
    a: 'No. Developers confirmed playable characters unlock naturally through story progression and exploration rather than character gacha pulls, with monetization focused on cosmetics, vehicles, and housing.',
  },
  {
    q: 'What are the minimum and recommended PC requirements for ANANTA?',
    a: 'Minimum specs list Windows 10 64-bit, i5-9400F / Ryzen 7 3700X, GTX 1060 6GB, 16 GB RAM, DirectX 11, and ~40 GB storage. Recommended specs list Windows 10/11 64-bit, i7-12700K / Ryzen 9 9900X, RTX 3080, 32 GB RAM, and ~100 GB SSD storage.',
  },
  {
    q: 'Does ANANTA support controllers and cross-save?',
    a: 'Steam lists Partial Controller Support with Xbox, DualShock, and DualSense controllers supported (USB noted for PlayStation pads). Cross-platform play and progression tie to your NetEase account across PC, PS5, iOS, and Android.',
  },
];
