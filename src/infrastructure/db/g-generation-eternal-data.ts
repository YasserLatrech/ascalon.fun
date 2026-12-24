import type { GachaWikiDataset } from '@/domain/gacha-wiki';

export const G_GENERATION_ETERNAL_DATASET: GachaWikiDataset = {
  game: {
    slug: 'g-generation-eternal',
    name: 'SD Gundam G Generation Eternal',
    shortName: 'G Gen Eternal',
    alternateNames: ['G Generation Eternal', 'SD Gundam Eternal'],
    publisher: 'Bandai Namco Entertainment',
    genre: ['Tactical Strategy RPG', 'Mecha Gacha RPG'],
    platforms: ['iOS', 'Android'],
    patchLabel: 'Dec 24, 2026 · Master League S19 Live & Dec 31 UR Preview',
    updatedAt: 'Dec 24, 2026',
    iconUrl: '/banners/games/g-generation-eternal-icon.webp',
    bannerUrl: '/banners/games/g-generation-eternal-hero.webp',
    cardBannerUrl: '/banners/games/g-generation-eternal-hero.webp',
    accentHex: '#60a5fa',
    activePillClass: 'border-blue-300/80 bg-[#60a5fa]',
    unitPluralLabel: 'Mobile Suits',
    unitSingularLabel: 'Mobile Suit',
    elementLabel: 'Unit Type',
    roleLabel: 'Series',
    weaponLabel: 'Signature Trait',
    hubIntro:
      'Complete English strategy wiki for SD Gundam G Generation Eternal (updated Dec 24, 2026). Covers the top 20 SSS and SS UR Mobile Suits led by God Gundam, Barbatos Lupus Rex, Wing Zero EW, 00 Raiser, V2 Assault-Buster, and Todesritter, Master League S19 (now live), Missing Link & Legend/Oberon banners ending Dec 31, and the Dec 31 New Year Limited URs (G-Self Perfect Pack, Destiny Gundam Spec II, Kabakali) alongside the Lacus/Destiny rerun.',
    footerNote: 'SD Gundam G Generation Eternal Strategy Wiki, UR Tier List & Master League Squads.',
  },
  menuBanners: [
    {
      key: 'tier-list',
      label: 'Best Units Tier List',
      href: '/g-generation-eternal/tier-list',
      imageUrl: '/banners/menu/g-generation-eternal/tier-list.webp',
    },
    {
      key: 'reroll',
      label: 'Reroll Tier List',
      href: '/g-generation-eternal/reroll',
      imageUrl: '/banners/menu/g-generation-eternal/reroll.webp',
    },
    {
      key: 'characters',
      label: 'All UR Mobile Suits',
      href: '/g-generation-eternal/characters',
      imageUrl: '/banners/menu/g-generation-eternal/characters.webp',
    },
    {
      key: 'teams',
      label: 'Best Squad Comps',
      href: '/g-generation-eternal/teams',
      imageUrl: '/banners/menu/g-generation-eternal/teams.webp',
    },
    {
      key: 'codes',
      label: 'Invite & Codes',
      href: '/g-generation-eternal/codes',
      imageUrl: '/banners/menu/g-generation-eternal/codes.webp',
    },
  ],
  gachaBanners: [
    {
      id: 'ggen-missing-link',
      title: 'Missing Link Pickup: Limited UR Todesritter & Qubeley (ZZ)',
      period: 'Until Dec 31, 2026 (11:29 JST)',
      priority: 'S',
      bannerUrl: '/banners/gacha/g-generation-eternal/missing-link.webp',
      summary:
        'Headlined by SSS Limited Attack UR Todesritter (Turn-1 Guaranteed Crit + Guts + Chloe Auto-CS double kills), alongside standard Quin Mantha (Annerose) and Limited Qubeley (ZZ) rerun.',
      featuredNames: ['Todesritter', 'Qubeley (ZZ)', 'Quin Mantha'],
    },
    {
      id: 'ggen-legend-oberon',
      title: 'Legend Gundam & Oberon Pickup Assembly',
      period: 'Until Dec 31, 2026 (11:29 JST)',
      priority: 'B',
      bannerUrl: '/banners/gacha/g-generation-eternal/legend-oberon.webp',
      summary:
        'Features standard UR Legend Gundam (S) and Support Oberon (S) alongside Large-Scale Offensive Vol. 3 and Destiny Impulse R Fierce Enemy Assault. Lower priority than Missing Link and the Dec 31 New Year Limited URs.',
      featuredNames: ['Legend Gundam', 'Oberon'],
    },
    {
      id: 'ggen-master-league-19',
      title: 'Dec 31 New Year Limited URs (G-Self / Destiny Spec II) & Master League S19',
      period: 'Master League S19 Live · New URs Dec 31, 2026',
      priority: 'S',
      bannerUrl: '/banners/gacha/g-generation-eternal/livestream.webp',
      summary:
        'Master League S19 is now live. Starting Dec 31, Limited UR G-Self (Perfect Pack), Limited UR Destiny Gundam Spec II, and permanent UR Kabakali debut alongside the Lacus & Destiny rerun — hold Diamonds for New Year Limited specs.',
      featuredNames: ['Destiny Gundam Spec II', 'G-Self (Perfect Pack)', 'Kabakali'],
    },
  ],
  rerollSummary:
    'Rerolling in SD Gundam G Generation Eternal focuses on pairing a top UR Supporter (ideally Beltorchika for Psycommu squads) + Limited UR Mobile Suit (like Todesritter) from your Pickup pulls BEFORE locking in your infinite-redraw Guaranteed UR 10-Pull (targeting Sazabi or a tag-matched Aerial-capable UR).',
  rerollPoints: [
    {
      highlight: 'Step 1: Pull Pickup / Premium First',
      text: 'Aim for Limited SSS Todesritter (or permanent SSS Sazabi / Char’s Zaku II Origin / Psycho Haro) PLUS a top UR Supporter like Beltorchika before touching the infinite redraw.',
    },
    {
      highlight: 'Step 2: Lock Guaranteed Redraw UR',
      text: 'Use the infinite-redraw Guaranteed UR 10-Pull to grab a high-mobility UR Mobile Suit (ideally Aerial-capable) that shares a Tag with your UR Supporter.',
    },
    {
      highlight: 'Bonus 500 Diamonds',
      text: 'Enter an active Invite Code within 7 days (168 hours) of starting via Menu -> Friend Invite for 500 free Diamonds.',
    },
  ],
  pityHeaders: ['Assembly Banner', 'UR Unit Rate', 'UR Supporter Rate', 'Exchange Ceiling'],
  pityRows: [
    ['Pickup Unit Assembly', '3.0% UR Units', '1.0% UR Supporters', '200 Exchange Points (Unit) / 300 (Supporter)'],
    ['Infinite Redraw Starter 10-Pull', '1 Guaranteed Permanent UR', 'N/A', 'Unlimited Redraws Until Confirmed'],
    ['Premium Assembly', '3.0% UR Units', '1.0% UR Supporters', '200 Exchange Points'],
  ],
  units: [
    {
      slug: 'god-gundam',
      name: 'God Gundam',
      rarity: 'UR (Limited)',
      tier: 'SSS',
      element: 'Attack',
      role: 'Mobile Fighter G Gundam',
      shortRole: 'Range-3/5 Melee Nuker',
      weaponOrClass: 'Attack · Domon Kasshu',
      portraitUrl: '/banners/portraits/g-generation-eternal/god-gundam.webp',
      summary:
        'Top-tier Limited Attack UR combining explosive Range-3 EX burst with unexpected Range-5 ranged coverage. Piloted by Domon Kasshu for effortless MP/Tension management.',
      strengths: [
        'Ultra-high multiplier Range-3 EX deletes bosses cleanly.',
        'Range-5 backup weapon prevents awkward melee dead zones.',
        'Domon Kasshu keeps Super High Tension active effortlessly.',
      ],
      bestEquipment: [
        { name: 'Domon Kasshu (Signature Pilot)', rank: 'BiS', stats: 'Melee ATK + MP Boost', reason: 'Maintains effortless Tension for peak EX multipliers.' },
      ],
      gearRecommendation: {
        name: 'Melee Power + Mobility Option Parts',
        pieces: 'Attack Loadout',
        priorityStats: 'ATK > Mobility > EN',
        note: 'Prioritize EX Weapon Level 5 immediately for massive single-target burst.',
      },
      skillPriority: [
        { name: 'EX Burst Weapon', priority: 'Max (Lv.5)', note: 'Primary boss finisher.' },
        { name: 'Range-5 Backup Armament', priority: 'High', note: 'Covers counterattack ranges.' },
      ],
      dupePriority: [
        { level: '1★ Limit Break (+20% Stats)', impact: 'Huge', summary: 'First Limit Break gives the single biggest raw stat leap in G Gen Eternal.' },
      ],
    },
    {
      slug: 'barbatos-lupus-rex',
      name: 'Gundam Barbatos Lupus Rex',
      rarity: 'UR (Limited)',
      tier: 'SSS',
      element: 'Attack',
      role: 'Iron-Blooded Orphans',
      shortRole: '100% Crit Power-7000',
      weaponOrClass: 'Attack · Mikazuki Augus',
      portraitUrl: '/banners/portraits/g-generation-eternal/barbatos-lupus-rex.webp',
      summary:
        'Ferocious Limited Attack UR featuring a base 25% EX Crit Rate that turns into 100% guaranteed criticals with Mikazuki Augus — backed by 7,000 Weapon Power and flexible Range 4.',
      strengths: [
        'Guaranteed 100% Crit EX with Mikazuki Augus removes RNG completely.',
        '7,000 Power at Range 4 out-ranges standard melee attackers.',
        'Dominates single-target bosses and Master League duels.',
      ],
      bestEquipment: [
        { name: 'Mikazuki Augus (Signature Pilot)', rank: 'BiS', stats: 'Crit Rate + Melee Scaling', reason: 'Locks EX into 100% guaranteed critical hits.' },
      ],
      gearRecommendation: {
        name: 'Crit DMG + Raw ATK Option Parts',
        pieces: 'Hypercarry Setup',
        priorityStats: 'ATK > Crit DMG > EN',
        note: 'Because Mikazuki guarantees crits, pure ATK and Crit DMG mods shine brightest.',
      },
      skillPriority: [
        { name: 'EX Tail/Mace Finisher', priority: 'Max (Lv.5)', note: '7,000 Power guaranteed crit nuke.' },
      ],
      dupePriority: [
        { level: '1★–3★ Limit Break', impact: 'Huge', summary: 'Scales guaranteed-crit burst straight to the ceiling.' },
      ],
    },
    {
      slug: 'wing-zero-ew',
      name: 'Wing Gundam Zero (EW)',
      rarity: 'UR (Limited)',
      tier: 'SSS',
      element: 'Attack',
      role: 'Gundam Wing: EW',
      shortRole: 'Post-Move 4-Tile MAP',
      weaponOrClass: 'Attack · Heero Yuy',
      portraitUrl: '/banners/portraits/g-generation-eternal/wing-zero-ew.webp',
      summary:
        'Revolutionary Limited Attack UR boasting Range-5 EX sniping and the game’s iconic post-movement 4-tile surrounding MAP weapon — annihilating clustered enemy waves in one turn.',
      strengths: [
        'Post-movement surrounding 4-tile MAP weapon lets you reposition and nuke freely.',
        'Range-5 EX safely punishes bosses outside standard counterattack range.',
        'Elite performance across both Eternal Road and Master League.',
      ],
      bestEquipment: [
        { name: 'Heero Yuy (EW Pilot)', rank: 'BiS', stats: 'Ranged ATK + Chance Step', reason: 'Maximizes Twin Buster Rifle MAP and EX damage.' },
      ],
      gearRecommendation: {
        name: 'Ranged ATK + EN Recovery Parts',
        pieces: 'MAP Sweeper Setup',
        priorityStats: 'ATK > EN > Mobility',
        note: 'Upgrade both EX and the post-move MAP weapon to Lv.5.',
      },
      skillPriority: [
        { name: 'Twin Buster Rifle MAP', priority: 'Max (Lv.5)', note: 'Unrivaled post-move AoE wipe.' },
        { name: 'Range-5 EX Skill', priority: 'Max (Lv.5)', note: 'Safe boss sniping.' },
      ],
      dupePriority: [
        { level: '1★ Limit Break', impact: 'Huge', summary: 'Pushes MAP weapon into clean one-shot kills.' },
      ],
    },
    {
      slug: '00-raiser',
      name: '00 Raiser',
      rarity: 'UR (Limited)',
      tier: 'SSS',
      element: 'Defense',
      role: 'Mobile Suit Gundam 00',
      shortRole: 'Undying Bruiser Tank',
      weaponOrClass: 'Defense · Setsuna F. Seiei',
      portraitUrl: '/banners/portraits/g-generation-eternal/00-raiser.webp',
      summary:
        'The undisputed #1 Defense UR in G Generation Eternal. Packs Attack-class firepower inside a tough Defense frame with an HP-0 revival heal that makes it a nightmare in Master League.',
      strengths: [
        'Out-damages many pure Attack URs while absorbing heavy support defense hits.',
        'Triggers HP recovery upon hitting 0 HP — steals wins in Master League.',
        'High mobility and strong GN Field survivability.',
      ],
      bestEquipment: [
        { name: 'Setsuna F. Seiei (Signature Pilot)', rank: 'BiS', stats: 'Defense + Counter ATK', reason: 'Maximizes lethal counterattacks and survival.' },
      ],
      gearRecommendation: {
        name: 'HP + ATK Bruiser Parts',
        pieces: 'Frontline Tank/DPS',
        priorityStats: 'HP > ATK > DEF',
        note: 'Anchor your Master League frontline with 00 Raiser to bait and counter enemy carries.',
      },
      skillPriority: [
        { name: 'EX Weapon', priority: 'Max (Lv.5)', note: 'Punishes attackers with lethal counter damage.' },
      ],
      dupePriority: [
        { level: '1★–3★ Limit Break', impact: 'Huge', summary: 'Massive HP and counter-kill breakpoint gains.' },
      ],
    },
    {
      slug: 'altron-ew',
      name: 'Altron Gundam (EW)',
      rarity: 'UR (Limited)',
      tier: 'SSS',
      element: 'Support',
      role: 'Gundam Wing: EW',
      shortRole: 'DPS-Class Support UR',
      weaponOrClass: 'Support · Chang Wufei',
      portraitUrl: '/banners/portraits/g-generation-eternal/altron-ew.webp',
      summary:
        'Elite Limited Support UR that hits as hard as a dedicated Attack mobile suit while feeding lethal Support Attacks and debuffs onto priority bosses.',
      strengths: [
        'Support-class utility paired with Attack-tier raw damage multipliers.',
        'Long reach Dragon Fangs trigger effortless Support Attacks.',
      ],
      bestEquipment: [
        { name: 'Chang Wufei (EW Pilot)', rank: 'BiS', stats: 'Support Count + ATK', reason: 'Maximizes follow-up Support bursts.' },
      ],
      gearRecommendation: {
        name: 'ATK + EN Support Setup',
        pieces: 'Offensive Support',
        priorityStats: 'ATK > EN > Mobility',
        note: 'Level EX weapon first so every Support Attack chunks boss HP bars.',
      },
      skillPriority: [
        { name: 'EX Support Weapon', priority: 'Max (Lv.5)', note: 'Primary follow-up burst.' },
      ],
      dupePriority: [
        { level: '1★ Limit Break', impact: 'High', summary: 'Major boost to support damage.' },
      ],
    },
    {
      slug: 'v2-assault-buster',
      name: 'V2 Assault-Buster Gundam',
      rarity: 'UR (Limited)',
      tier: 'SSS',
      element: 'Attack',
      role: 'Victory Gundam',
      shortRole: '3x Chance Step Sweeper',
      weaponOrClass: 'Attack · Uso Ewin',
      portraitUrl: '/banners/portraits/g-generation-eternal/v2-assault-buster.webp',
      summary:
        'Unstoppable sweeping powerhouse packing 7,200 Power at Range 4 plus an unconditional Chance Step enabling up to 3 total Chance Steps per turn for unmatched wave annihilation.',
      strengths: [
        '7,200 Weapon Power at Range 4 shreds high-DEF bosses.',
        'Up to 3 Chance Steps per turn (including unconditional CS) sweeps entire maps solo.',
        'Top-tier beam defense and high mobility.',
      ],
      bestEquipment: [
        { name: 'Uso Ewin (Signature Pilot)', rank: 'BiS', stats: 'Chance Step + Ranged ATK', reason: 'Unlocks maximum 3-CS chain turns.' },
      ],
      gearRecommendation: {
        name: 'ATK + EN Sustainability Parts',
        pieces: 'Multi-CS Carry',
        priorityStats: 'ATK > EN > Mobility',
        note: 'Equip EN recovery parts so V2AB never stalls mid-chain on Turn 1–2.',
      },
      skillPriority: [
        { name: 'EX Assault-Buster Burst', priority: 'Max (Lv.5)', note: '7,200 Power core finisher.' },
      ],
      dupePriority: [
        { level: '1★–3★ Limit Break', impact: 'Huge', summary: 'Guarantees clean kills to chain every Chance Step.' },
      ],
    },
    {
      slug: 'zanspine',
      name: 'Zanspine',
      rarity: 'UR (Limited)',
      tier: 'SSS',
      element: 'Support',
      role: 'G Generation / V Gundam',
      shortRole: 'MAP-CS Support Engine',
      weaponOrClass: 'Support · G Gen Original',
      portraitUrl: '/banners/portraits/g-generation-eternal/zanspine.webp',
      summary:
        'One-of-a-kind Limited Support UR whose MAP weapon grants an extra Chance Step — effectively reaching up to 3 Chance Steps per turn from a Support slot.',
      strengths: [
        'MAP weapon Chance Step effect lets a Support unit chain up to 3 actions per turn.',
        'Covers massive map areas for Support Attacks and debuff spreading.',
      ],
      bestEquipment: [
        { name: 'Signature Support Pilot', rank: 'BiS', stats: 'EN + Support Range', reason: 'Fuels repeat MAP and Support Attack chains.' },
      ],
      gearRecommendation: {
        name: 'EN + ATK Support Setup',
        pieces: 'MAP Support',
        priorityStats: 'EN > ATK > Mobility',
        note: 'Pair with V2 Assault-Buster to sweep entire Eternal Road maps in two turns.',
      },
      skillPriority: [
        { name: 'MAP Weapon & EX Skill', priority: 'Max (Lv.5)', note: 'Core CS loop and support debuff.' },
      ],
      dupePriority: [
        { level: '1★ Limit Break', impact: 'High', summary: 'Boosts MAP kill range.' },
      ],
    },
    {
      slug: 'reborns-gundam',
      name: 'Reborns Gundam',
      rarity: 'UR (Limited)',
      tier: 'SSS',
      element: 'Support',
      role: 'Mobile Suit Gundam 00',
      shortRole: 'All-Mode Pinnacle Support',
      weaponOrClass: 'Support · Ribbons Almark',
      portraitUrl: '/banners/portraits/g-generation-eternal/reborns-gundam.webp',
      summary:
        'Premier all-around Limited Support UR dominating everything from daily farming to high-difficulty Eternal Road and Master League with flexible cannon/mobile-suit attack profiles.',
      strengths: [
        'Top-ranked Support utility across both high-difficulty bosses and daily farming.',
        'High base stats and strong ranged debuff coverage.',
      ],
      bestEquipment: [
        { name: 'Ribbons Almark (Signature Pilot)', rank: 'BiS', stats: 'Support Count + Ranged ATK', reason: 'Maximizes multi-support boss turns.' },
      ],
      gearRecommendation: {
        name: 'Ranged ATK + EN Parts',
        pieces: 'All-Rounder Support',
        priorityStats: 'ATK > EN > Mobility',
        note: 'Fits virtually any endgame squad lacking a premier Support anchor.',
      },
      skillPriority: [
        { name: 'EX Support Weapon', priority: 'Max (Lv.5)', note: 'Top debuff + support burst.' },
      ],
      dupePriority: [
        { level: '1★ Limit Break', impact: 'High', summary: 'Major all-stat spike.' },
      ],
    },
    {
      slug: 'todesritter',
      name: 'Todesritter',
      rarity: 'UR (Limited)',
      tier: 'SSS',
      rerollTier: 'SS',
      element: 'Attack',
      role: 'Gundam Missing Link',
      shortRole: 'T1 Auto-Crit + Guts',
      weaponOrClass: 'Attack · Chloe Croce',
      portraitUrl: '/banners/portraits/g-generation-eternal/todesritter.webp',
      summary:
        'Current banner headline SSS Limited Attack UR! Combines a Turn-1 Guaranteed Critical Ultimate Skill, built-in Guts survival, and Chloe’s automatic Chance Step to guarantee two immediate kills.',
      strengths: [
        'Turn-1 Guaranteed Crit + Guts survival crushes Master League openers.',
        'Chloe Croce’s Auto Chance Step guarantees two full-power bursts on Turn 1.',
        'Featured on the live Missing Link Pickup banner until Dec 31, 2026 — top current reroll target!',
      ],
      bestEquipment: [
        { name: 'Chloe Croce (Signature Pilot)', rank: 'BiS', stats: 'Auto-CS + Crit Burst', reason: 'Unlocks guaranteed double-kill openers.' },
      ],
      gearRecommendation: {
        name: 'ATK + Crit DMG Burst Parts',
        pieces: 'Turn-1 Assassin',
        priorityStats: 'ATK > Crit DMG > Mobility',
        note: 'Top current pickup priority for both new accounts and Master League climbers.',
      },
      skillPriority: [
        { name: 'EX / Ultimate Skill', priority: 'Max (Lv.5)', note: 'Guaranteed Turn-1 Crit nuke.' },
      ],
      dupePriority: [
        { level: '1★ Limit Break', impact: 'Huge', summary: 'Makes Turn-1 double-kills automatic against even high-LB league tanks.' },
      ],
    },
    {
      slug: 'zeta-gundam',
      name: 'Zeta Gundam',
      rarity: 'UR (Limited)',
      tier: 'SS',
      element: 'Attack',
      role: 'Mobile Suit Zeta Gundam',
      shortRole: 'Peak Kamille Burst',
      weaponOrClass: 'Attack · Kamille Bidan',
      portraitUrl: '/banners/portraits/g-generation-eternal/zeta-gundam.webp',
      summary:
        'Superbly balanced Range-4 Attack UR whose instant burst skyrockets to top-tier peaks when piloted by Kamille Bidan, anchoring Indomitable Tag squads in Master League S19.',
      strengths: [
        'Ideal balance of Range 4 safety and top-class burst power.',
        'Kamille Bidan unlocks huge spike damage.',
        'Core attacker in Indomitable Tag Master League formations.',
      ],
      bestEquipment: [
        { name: 'Kamille Bidan (Signature Pilot)', rank: 'BiS', stats: 'Burst ATK + Newtype', reason: 'Unlocks peak Waverider Crash burst.' },
      ],
      gearRecommendation: {
        name: 'ATK + Mobility Parts',
        pieces: 'Range-4 Carry',
        priorityStats: 'ATK > Mobility > EN',
        note: 'Core pick for Bright Noa Indomitable Tag squads.',
      },
      skillPriority: [
        { name: 'EX Waverider Burst', priority: 'Max (Lv.5)', note: 'Primary spike damage.' },
      ],
      dupePriority: [
        { level: '1★ Limit Break', impact: 'High', summary: 'Clean 20% stat boost.' },
      ],
    },
    {
      slug: 'hi-nu-gundam',
      name: 'Hi-Nu Gundam',
      rarity: 'UR (Limited)',
      tier: 'SS',
      element: 'Attack',
      role: 'CCA-MSV',
      shortRole: 'Long-Range Fin Funnel',
      weaponOrClass: 'Attack · Amuro Ray',
      portraitUrl: '/banners/portraits/g-generation-eternal/hi-nu-gundam.webp',
      summary:
        'Long-range sniper Attack UR whose EX scales higher the farther you stand from the target, paired with a 3×5 linear MAP weapon and +1 Range when Amuro hits Super High Tension.',
      strengths: [
        'Distance-scaling EX + Amuro Range +1 lets you snipe safely beyond counterattack range.',
        '3×5 linear MAP weapon slices neatly through boss escorts.',
      ],
      bestEquipment: [
        { name: 'Amuro Ray (CCA Pilot)', rank: 'BiS', stats: 'Range +1 at Max Tension', reason: 'Turns Hi-Nu into an untouchable artillery carry.' },
      ],
      gearRecommendation: {
        name: 'Ranged ATK + EN Parts',
        pieces: 'Long-Range Sniper',
        priorityStats: 'ATK > EN > Mobility',
        note: 'Always attack at maximum tile distance to trigger full EX scaling.',
      },
      skillPriority: [
        { name: 'EX Fin Funnel Barrage & MAP', priority: 'Max (Lv.5)', note: 'Core sniper & line clear.' },
      ],
      dupePriority: [
        { level: '1★ Limit Break', impact: 'High', summary: 'Maximizes long-range kill thresholds.' },
      ],
    },
    {
      slug: 'awakened-unicorn',
      name: 'Awakened Unicorn Gundam',
      rarity: 'UR (Limited)',
      tier: 'SS',
      element: 'Support',
      role: 'Gundam UC',
      shortRole: '3x Support & 40% Debuff',
      weaponOrClass: 'Support · Banagher Links',
      portraitUrl: '/banners/portraits/g-generation-eternal/awakened-unicorn.webp',
      summary:
        'High-end Support UR unlocking 3 Support Attacks per turn with Banagher plus an enormous 40% damage-amplifying debuff that skyrockets team boss bursts.',
      strengths: [
        '3 Support Attacks per turn with signature pilot.',
        '40% debuff multiplier turns boss phases into quick meltdowns.',
      ],
      bestEquipment: [
        { name: 'Banagher Links (Awakened Pilot)', rank: 'BiS', stats: '3x Support Count', reason: 'Unlocks triple support triggers.' },
      ],
      gearRecommendation: {
        name: 'EN + ATK Support Setup',
        pieces: 'Debuff Support',
        priorityStats: 'EN > ATK > Mobility',
        note: 'Always fire Awakened Unicorn first to apply the 40% debuff before main carries act.',
      },
      skillPriority: [
        { name: 'EX 40% Debuff Weapon', priority: 'Max (Lv.5)', note: 'Reaches peak debuff ratio.' },
      ],
      dupePriority: [
        { level: '1★ Limit Break', impact: 'Medium', summary: 'Strong stat and EN boost.' },
      ],
    },
    {
      slug: 'destiny-gundam',
      name: 'Destiny Gundam',
      rarity: 'UR (Limited)',
      tier: 'SS',
      element: 'Attack',
      role: 'Gundam SEED DESTINY',
      shortRole: '8,000+ Power Boss Nuke',
      weaponOrClass: 'Attack · Shinn Asuka',
      portraitUrl: '/banners/portraits/g-generation-eternal/destiny-gundam.webp',
      summary:
        'Explosive short-to-mid range Attack UR packing over 8,000 EX Weapon Power (Range 1–3), with Shinn Asuka completely negating the EX’s MP-drain drawback.',
      strengths: [
        'Over 8,000 base Weapon Power delivers some of the largest single hits in the game.',
        'Shinn Asuka cancels the MP penalty so Destiny stays at peak Tension.',
      ],
      bestEquipment: [
        { name: 'Shinn Asuka (Signature Pilot)', rank: 'BiS', stats: 'MP Drain Nullification', reason: 'Removes EX Tension drawback.' },
      ],
      gearRecommendation: {
        name: 'Raw ATK + Mobility Parts',
        pieces: 'Melee Boss Killer',
        priorityStats: 'ATK > Mobility > EN',
        note: 'Close distance fast and delete priority bosses in a single hit.',
      },
      skillPriority: [
        { name: '8,000+ Power EX Finisher', priority: 'Max (Lv.5)', note: 'Core boss nuke.' },
      ],
      dupePriority: [
        { level: '1★ Limit Break', impact: 'Huge', summary: 'Amplifies absurd 8,000 Power scaling.' },
      ],
    },
    {
      slug: 'gundam-dx',
      name: 'Gundam Double X',
      rarity: 'UR (Limited)',
      tier: 'SS',
      element: 'Attack',
      role: 'After War Gundam X',
      shortRole: '2x6 Wide Satellite MAP',
      weaponOrClass: 'Attack · Garrod Ran',
      portraitUrl: '/banners/portraits/g-generation-eternal/gundam-dx.webp',
      summary:
        'Devastating One-Shot Kill Tag Attack UR featuring a wide 2×6 Twin Satellite Cannon MAP weapon that pairs brilliantly with Garrod Ran’s zero-ammo-consumption pilot skill.',
      strengths: [
        'Massive 2×6 rectangular MAP weapon erases entire enemy lines.',
        'Garrod’s no-ammo-cost skill enables repeat Satellite Cannon firings.',
        'Core attacker in Master League S19 One-Shot Kill squads.',
      ],
      bestEquipment: [
        { name: 'Garrod Ran (Signature Pilot)', rank: 'BiS', stats: 'Ammo Conservation', reason: 'Fires extra Twin Satellite bursts.' },
      ],
      gearRecommendation: {
        name: 'Ranged ATK + EN Parts',
        pieces: 'MAP Cannon Setup',
        priorityStats: 'ATK > EN > Mobility',
        note: 'Pair with Lacus Clyne & Eternal supporter in One-Shot Kill teams.',
      },
      skillPriority: [
        { name: 'Twin Satellite Cannon MAP', priority: 'Max (Lv.5)', note: 'Massive AoE wipe.' },
      ],
      dupePriority: [
        { level: '1★ Limit Break', impact: 'High', summary: 'Raises MAP one-shot range.' },
      ],
    },
    {
      slug: 'age-2-normal',
      name: 'Gundam AGE-2 Normal',
      rarity: 'UR (Limited)',
      tier: 'SS',
      element: 'Support',
      role: 'Mobile Suit Gundam AGE',
      shortRole: '3x Support & 40% Debuff',
      weaponOrClass: 'Support · Asemu Asuno',
      portraitUrl: '/banners/portraits/g-generation-eternal/age-2-normal.webp',
      summary:
        'High-tempo Limited Support UR rivaling Awakened Unicorn with 3 Support Attacks via its dedicated pilot and a massive 40% debuff multiplier.',
      strengths: [
        '3 Support Attacks per turn + 40% damage debuff.',
        'High mobility adapts cleanly to space and atmospheric maps.',
      ],
      bestEquipment: [
        { name: 'Asemu Asuno (Signature Pilot)', rank: 'BiS', stats: '3x Support Count', reason: 'Maximizes follow-up damage.' },
      ],
      gearRecommendation: {
        name: 'EN + Mobility Support Setup',
        pieces: 'High-Tempo Support',
        priorityStats: 'EN > ATK > Mobility',
        note: 'Apply its 40% debuff early in the turn order.',
      },
      skillPriority: [
        { name: 'EX 40% Debuff Weapon', priority: 'Max (Lv.5)', note: 'Peak boss debuff.' },
      ],
      dupePriority: [
        { level: '1★ Limit Break', impact: 'Medium', summary: 'Extra bulk and support damage.' },
      ],
    },
    {
      slug: 'phenex-ntd',
      name: 'Unicorn Gundam 03 Phenex (NT-D)',
      rarity: 'UR (Limited)',
      tier: 'SS',
      element: 'Attack',
      role: 'Gundam NT / UC',
      shortRole: 'Hit-and-Run Range-5',
      weaponOrClass: 'Attack · Psycommu',
      portraitUrl: '/banners/portraits/g-generation-eternal/phenex-ntd.webp',
      summary:
        'Ultra-agile Attack UR blending Range-5 EX sniping, post-attack re-movement (hit-and-run) via its Ultimate Skill, and a crisp 3×3 MAP attack.',
      strengths: [
        'Post-attack movement lets Phenex strike from Range 5 and retreat completely out of danger.',
        '3×3 MAP weapon clears grouped formations effortlessly.',
      ],
      bestEquipment: [
        { name: 'Signature NT Pilot', rank: 'BiS', stats: 'Mobility + Ranged ATK', reason: 'Enhances hit-and-run repositioning.' },
      ],
      gearRecommendation: {
        name: 'ATK + Mobility Parts',
        pieces: 'Skirmisher Setup',
        priorityStats: 'ATK > Mobility > EN',
        note: 'Abuse post-attack retreat in tough Eternal Road survival maps.',
      },
      skillPriority: [
        { name: 'Range-5 EX & 3×3 MAP', priority: 'Max (Lv.5)', note: 'Primary hit-and-run tools.' },
      ],
      dupePriority: [
        { level: '1★ Limit Break', impact: 'High', summary: 'Stronger sniper finishes.' },
      ],
    },
    {
      slug: 'nightingale',
      name: 'Nightingale',
      rarity: 'UR (Limited)',
      tier: 'SS',
      element: 'Support',
      role: 'CCA-MSV',
      shortRole: 'Range-6 & MAP Debuffer',
      weaponOrClass: 'Support · Red Tag Core',
      portraitUrl: '/banners/portraits/g-generation-eternal/nightingale.webp',
      summary:
        'Dominating Support UR featuring wide AoE MAP debuffing and an unmatched Range-6 debuff weapon — serving as the linchpin of Master League S19 Red Tag formations.',
      strengths: [
        'Range-6 debuff weapon reaches bosses safely from across the battlefield.',
        'MAP weapon debuffs entire enemy squads simultaneously.',
        'Core engine for Marida Cruz Red Tag teams.',
      ],
      bestEquipment: [
        { name: 'Char Aznable (CCA Pilot)', rank: 'BiS', stats: 'Psycommu + Support ATK', reason: 'Maximizes funnel debuff coverage.' },
      ],
      gearRecommendation: {
        name: 'EN + ATK Red-Tag Support',
        pieces: 'Long-Range Support',
        priorityStats: 'EN > ATK > HP',
        note: 'Pair with Neo Zeong and Quin Mantha in Red Tag squads.',
      },
      skillPriority: [
        { name: 'Range-6 Debuff & MAP', priority: 'Max (Lv.5)', note: 'Core team amplifier.' },
      ],
      dupePriority: [
        { level: '1★ Limit Break', impact: 'High', summary: 'Boosts bulky frontline presence.' },
      ],
    },
    {
      slug: 'strike-noir',
      name: 'Strike Noir Gundam',
      rarity: 'UR (Permanent)',
      tier: 'SS',
      rerollTier: 'S',
      element: 'Support',
      role: 'Gundam SEED STARGAZER',
      shortRole: '#1 Permanent Support UR',
      weaponOrClass: 'Support · Permanent Pool',
      portraitUrl: '/banners/portraits/g-generation-eternal/strike-noir.webp',
      summary:
        'The highest-ranked Permanent-pool Support UR in the entire game! Offers reliable follow-up bursts and versatile tag coverage without requiring Limited banners.',
      strengths: [
        'Top permanent-pool Support UR — accessible via standard pulls and off-banner spooks.',
        'Consistent multi-range support damage and debuff utility.',
      ],
      bestEquipment: [
        { name: 'Sven Cal Bayang (Signature Pilot)', rank: 'BiS', stats: 'Support ATK + Mobility', reason: 'Sharp dual-pistol/beam follow-ups.' },
      ],
      gearRecommendation: {
        name: 'ATK + EN Support Setup',
        pieces: 'Standard Support',
        priorityStats: 'ATK > EN > Mobility',
        note: 'Fantastic permanent-pool pull for new and F2P commanders.',
      },
      skillPriority: [
        { name: 'EX Support Weapon', priority: 'Max (Lv.5)', note: 'Core follow-up damage.' },
      ],
      dupePriority: [
        { level: '1★ Limit Break', impact: 'Medium', summary: 'Great F2P stat scaling.' },
      ],
    },
    {
      slug: 'f91-twin-vsbr',
      name: 'Gundam F91 (Twin VSBR)',
      rarity: 'UR (Limited)',
      tier: 'SS',
      element: 'Attack',
      role: 'Gundam F91 MSV',
      shortRole: 'First-Hit Null & Move-6',
      weaponOrClass: 'Attack · Psycommu / Indomitable',
      portraitUrl: '/banners/portraits/g-generation-eternal/f91-twin-vsbr.webp',
      summary:
        'Top Master League PvP monster featuring a First-Hit Damage Nullification Ultimate Skill and Movement 6 while above 75% HP — dominating both Psycommu and Indomitable Tag squads.',
      strengths: [
        'First-Hit Damage Nullification shrugs off enemy Turn-1 sniper traps completely.',
        'Movement 6 at ≥75% HP reaches enemy backlines before opponents react.',
        'Dual-tag superstar in Master League Season 19.',
      ],
      bestEquipment: [
        { name: 'Seabook Arno (Signature Pilot)', rank: 'BiS', stats: 'Evasion + Ranged Burst', reason: 'Protects ≥75% HP Move-6 threshold.' },
      ],
      gearRecommendation: {
        name: 'Mobility + ATK League Setup',
        pieces: 'PvP Sweeper',
        priorityStats: 'ATK > Mobility > Evasion',
        note: 'Star unit in both Beltorchika Psycommu and Bright Indomitable League squads.',
      },
      skillPriority: [
        { name: 'Twin VSBR EX Burst', priority: 'Max (Lv.5)', note: 'High-penetration beam finisher.' },
      ],
      dupePriority: [
        { level: '1★–3★ Limit Break', impact: 'Huge', summary: 'Huge Master League win-rate boost.' },
      ],
    },
    {
      slug: 'fa-hyaku-shiki-kai',
      name: 'Full Armor Hyaku Shiki Kai',
      rarity: 'UR (Limited)',
      tier: 'SS',
      element: 'Attack',
      role: 'M-MSV',
      shortRole: 'Range-5 + Purge Survival',
      weaponOrClass: 'Attack · Armor Purge',
      portraitUrl: '/banners/portraits/g-generation-eternal/fa-hyaku-shiki-kai.webp',
      summary:
        'Ultra-durable artillery Attack UR boasting Range-5 EX sniping, a wide 3×6 MAP cannon, 40% Physical & Beam damage reduction, and an Armor Purge escape mechanic that cheats death.',
      strengths: [
        '40% Physical/Beam reduction + Armor Purge gives tank-grade survivability in an Attack slot.',
        'Range-5 EX plus massive 3×6 MAP cannon dominates long-range skirmishes.',
      ],
      bestEquipment: [
        { name: 'High-Ranged Newtype Pilot', rank: 'BiS', stats: 'Ranged ATK + EN', reason: 'Maximizes 3×6 MAP and Range-5 EX.' },
      ],
      gearRecommendation: {
        name: 'Ranged ATK + HP Parts',
        pieces: 'Armored Artillery',
        priorityStats: 'ATK > EN > HP',
        note: 'Hard-to-kill sniper that anchors attrition fights effortlessly.',
      },
      skillPriority: [
        { name: '3×6 MAP Cannon & Range-5 EX', priority: 'Max (Lv.5)', note: 'Core long-range firepower.' },
      ],
      dupePriority: [
        { level: '1★ Limit Break', impact: 'High', summary: 'Amplifies both armor durability and MAP damage.' },
      ],
    },
  ],
  teams: [
    {
      id: 'ggen-psycommu-s19',
      name: 'Master League S19: Psycommu Tag Squad',
      metaLabel: 'Master League S19 · Beltorchika Supporter',
      summary:
        'Built around Beltorchika Irma & Audhumla Supporter: Gundam F91 (Twin VSBR) rushes with Move 6 and First-Hit Null while Hi-Nu Gundam, Phenex NT-D, and Nightingale rain Range 5–6 Psycommu bursts and debuffs.',
      memberSlugs: ['f91-twin-vsbr', 'hi-nu-gundam', 'phenex-ntd', 'nightingale', 'awakened-unicorn'],
      substituteSlug: 'todesritter',
      substituteNote: 'Slot in Limited Todesritter for guaranteed Turn-1 Auto-CS double kills.',
    },
    {
      id: 'ggen-oneshot-s19',
      name: 'Master League S19: One-Shot Kill Burst Squad',
      metaLabel: 'Master League S19 · Lacus & Eternal',
      summary:
        'Hyper-offensive burst lineup pairing Gundam Double X’s 2×6 Satellite MAP with God Gundam, Barbatos Lupus Rex (100% Crit), Wing Zero EW (post-move MAP), and V2 Assault-Buster (3x CS) to erase teams on Turn 1.',
      memberSlugs: ['gundam-dx', 'god-gundam', 'barbatos-lupus-rex', 'wing-zero-ew', 'v2-assault-buster'],
      substituteSlug: 'destiny-gundam',
      substituteNote: 'Bring Destiny Gundam whenever you need 8,000+ Power single-target boss nukes.',
    },
    {
      id: 'ggen-indomitable-s19',
      name: 'Master League S19: Indomitable Endurance Squad',
      metaLabel: 'Master League S19 · Bright & Gryps II',
      summary:
        'Attrition and counterattack juggernaut anchored by 00 Raiser’s HP-0 revival and Full Armor Hyaku Shiki Kai’s Armor Purge, backed by Zeta Gundam, F91 Twin VSBR, and Reborns Gundam support.',
      memberSlugs: ['00-raiser', 'fa-hyaku-shiki-kai', 'zeta-gundam', 'f91-twin-vsbr', 'reborns-gundam'],
      substituteSlug: 'strike-noir',
      substituteNote: 'Permanent-pool Strike Noir slots cleanly into the Support position for F2P commanders.',
    },
  ],
  codes: [
    {
      code: 'AJKURZHMRYNX7Q',
      status: 'Active',
      rewards: 'Diamonds ×500 (Friend Invite Starter Bonus)',
      deadline: 'Within 7 Days (168h) of Account Start',
      platformNote: 'Menu -> Friend Invite -> Enter Invite Code (after Gundam Stage 1-2)',
    },
    {
      code: 'AE54CNMBS6YZ8A',
      status: 'Active',
      rewards: 'Diamonds ×500 (Friend Invite Starter Bonus)',
      deadline: 'Within 7 Days (168h) of Account Start',
      platformNote: 'Menu -> Friend Invite -> Enter Invite Code',
    },
    {
      code: 'AFHEUXXDKBBNZJ',
      status: 'Active',
      rewards: 'Diamonds ×500 (Friend Invite Starter Bonus)',
      deadline: 'Within 7 Days (168h) of Account Start',
      platformNote: 'Menu -> Friend Invite -> Enter Invite Code',
    },
    {
      code: 'AAQ8V8K24AEETW',
      status: 'Active',
      rewards: 'Diamonds ×500 (Friend Invite Starter Bonus)',
      deadline: 'Within 7 Days (168h) of Account Start',
      platformNote: 'Menu -> Friend Invite -> Enter Invite Code',
    },
  ],
  codesIntroNote:
    'New commanders can enter an Invite Code within 7 days (168 hours) of account creation to claim 500 free Diamonds immediately.',
  redeemSteps: [
    'Clear the opening tutorial stages (Mobile Suit Gundam 1-2) to unlock the main home Menu.',
    'Tap Menu (bottom-right) and select Friend Invite.',
    'Open the Enter Invite Code tab within 7 days (168 hours) of starting your account.',
    'Paste an active code above, confirm, and collect 500 Diamonds from your Present Box.',
  ],
  faqs: [
    {
      q: 'What are the strongest SSS UR Mobile Suits in SD Gundam G Generation Eternal?',
      a: 'Top SSS UR Mobile Suits as of Dec 16, 2026 include God Gundam, Gundam Barbatos Lupus Rex, Wing Gundam Zero (EW), 00 Raiser, Altron Gundam (EW), V2 Assault-Buster, Zanspine, Reborns Gundam, and Limited Todesritter.',
    },
    {
      q: 'How should I reroll in SD Gundam G Generation Eternal?',
      a: 'Pull on the active Pickup banner first (targeting Limited Todesritter or a top UR Supporter like Beltorchika), then use the Infinite Redraw Guaranteed UR 10-Pull to pick a tag-matched permanent UR Mobile Suit.',
    },
    {
      q: 'How do I claim 500 free Diamonds with an invite code?',
      a: 'Within 7 days (168 hours) of starting, clear Stage 1-2, open Menu -> Friend Invite -> Enter Invite Code, and paste an active invite code.',
    },
  ],
};
