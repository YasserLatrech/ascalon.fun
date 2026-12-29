import type { GachaWikiDataset } from '@/domain/gacha-wiki';

export const ARKNIGHTS_DATASET: GachaWikiDataset = {
  game: {
    slug: 'arknights',
    name: 'Arknights',
    shortName: 'Arknights',
    alternateNames: ['Arknights', 'AK'],
    publisher: 'Yostar / Hypergryph',
    genre: ['Tactical Tower Defense RPG', 'Strategy RPG', 'Gacha RPG'],
    platforms: ['iOS', 'Android'],
    patchLabel: 'Dec 24, 2026 · Crystallized Chaos & Mlynar Standard Shop',
    updatedAt: 'Dec 24, 2026',
    iconUrl: '/banners/games/arknights-icon.webp',
    bannerUrl: '/banners/games/arknights-hero.webp',
    cardBannerUrl: '/banners/menu/arknights/tier-list.webp',
    accentHex: '#0284c7',
    activePillClass: 'border-sky-300/80 bg-[#0284c7]',
    unitPluralLabel: 'Operators',
    unitSingularLabel: 'Operator',
    elementLabel: 'Class',
    roleLabel: 'Branch / Role',
    weaponLabel: 'Rarity',
    hubIntro:
      'Complete English strategy wiki for Arknights (updated Dec 29, 2026 · Crystallized Chaos, Standard Mlynar/Baseline & Kernel Hellagur/Mudrock rotation). Covers the top 24 SSS, SS+, and SS ★6 Operators led by Kal’tsit Esperanta, Wang, SilverAsh Alter, Tragodia, and Wiš’adel, exact 50/150/300/120-pull pity ceilings, meta squads, and Certificate Shop priorities.',
    footerNote: 'Arknights Strategy Wiki, Operator Tier List & Tactical Squad Formations.',
  },
  menuBanners: [
    {
      key: 'tier-list',
      label: 'Operator Tier List',
      href: '/arknights/tier-list',
      imageUrl: '/banners/menu/arknights/tier-list.webp',
    },
    {
      key: 'reroll',
      label: 'Reroll & Pity',
      href: '/arknights/reroll',
      imageUrl: '/banners/menu/arknights/reroll.webp',
    },
    {
      key: 'characters',
      label: 'All Operators',
      href: '/arknights/characters',
      imageUrl: '/banners/menu/arknights/characters.webp',
    },
    {
      key: 'teams',
      label: 'Best Squads',
      href: '/arknights/teams',
      imageUrl: '/banners/menu/arknights/teams.webp',
    },
    {
      key: 'codes',
      label: 'Certs & Rewards',
      href: '/arknights/codes',
      imageUrl: '/banners/menu/arknights/codes.webp',
    },
  ],
  gachaBanners: [
    {
      id: 'ak-crystallized-chaos',
      title: 'Crystallized Chaos — Event Standard Headhunting (Afriza)',
      period: 'Dec 17 – Dec 31, 2026 03:59 JST',
      priority: 'A',
      bannerUrl: '/banners/gacha/arknights/crystallized-chaos.webp',
      summary:
        'Single featured ★6 pickup for A-tier Bomber Caster ★6 Afriza (with ★5 Pedro & Cairn). Standard single-PU rule guarantees your next ★6 is Afriza if missed within 150 pulls.',
      featuredNames: ['Afriza', 'Pedro', 'Cairn'],
    },
    {
      id: 'ak-standard-dec',
      title: 'Standard Headhunting (Mlynar & Baseline Certificate Shop)',
      period: 'Dec 18, 2026 – Jan 1, 2027 03:59 JST',
      priority: 'B',
      bannerUrl: '/banners/gacha/arknights/joint-operation.webp',
      summary:
        'Mlynar and Baseline are available in the Distinction Certificate Shop during this rotation — use gold certificates instead of Orundum and save pulls for quarterly Limited banners.',
      featuredNames: ['Mlynar', 'Baseline'],
    },
    {
      id: 'ak-kernel-dec29',
      title: 'Kernel Headhunting (Hellagur & Mudrock Rerun)',
      period: 'Dec 29, 2026 – Jan 12, 2027',
      priority: 'C',
      bannerUrl: '/banners/gacha/arknights/kernel-pool.webp',
      summary:
        'Kernel rotation featuring ★6 Hellagur and Mudrock alongside ★5 Andreana, Istina, and Ptilopsis. Spend Kernel Certificates rather than Orundum and save pulls for upcoming January Limited Headhunting.',
      featuredNames: ['Hellagur', 'Mudrock', 'Andreana', 'Istina', 'Ptilopsis'],
    },
  ],
  rerollSummary:
    'Rerolling in Arknights takes 15–20 minutes per Guest run (retire 0-1 for Start Dash, or clear TR-4 for active Event/Limited banners, then claim New Doctor Supply Mail). Generally, it is best to skip deep rerolling outside quarterly Limited banners (Jan/Apr/Jul/Oct) because E2 promotions require weeks of progression and lower-rarity squads clear cleanly.',
  rerollPoints: [
    {
      highlight: 'Top Reroll Lineup',
      text: 'Tier SS: Pramanix Alter. Tier S: Orchid Alter, Closure, Zima Alter, Haruka, Tragodia, Narantuya, Logos, and Ascalon.',
    },
    {
      highlight: 'Guest Account Rule & Time',
      text: 'Always log in as a Guest until your pulls lock in (~15–20 min per run); never bind a Yostar ID or social account during trial rolls.',
    },
    {
      highlight: 'Pity & Guarantee Mechanics',
      text: '★6 base rate is 2.0%, ramping every pull past 50 without a ★6 (shared across Standard/Event Standard, separate in Kernel, zero carryover in Limited).',
    },
  ],
  pityHeaders: ['Headhunting Banner Type', 'Base ★6 / ★5 Rates', 'Soft Pity Ramp', 'Hard Ceiling / Spark'],
  pityRows: [
    ['Event Standard (Single PU)', '2% ★6 · 8% ★5 (600 Orundum/pull)', 'Starts after 50 pulls w/o ★6', 'If missed in 150 pulls, next ★6 is guaranteed to be featured ★6'],
    ['Limited Headhunting (Jan/Apr/Jul/Oct)', '2% ★6 (70% Dual-PU)', '50-pull ramp (No carryover)', '300 pulls exchanges directly for featured or past Limited ★6'],
    ['Collab Crossover Headhunting', '2% ★6 (Single Collab PU)', '50-pull ramp (No carryover)', '120 pulls guarantees Collab ★6 (100 pulls after 20 free tickets)'],
    ['Kernel Headhunting', '2% ★6 · 8% ★5', 'Independent Kernel counter', 'Use 180 Gold Certificates directly in Shop rather than Orundum'],
  ],
  units: [
    {
      slug: 'kaltsit-esperanta',
      name: 'Kal’tsit (Esperanta)',
      rarity: '★6',
      tier: 'SSS',
      element: 'Medic / Supporter',
      role: 'Sky Healer (True DMG + Redeploy)',
      shortRole: 'Tier 0 Redeploy & True DMG Anchor',
      weaponOrClass: 'Medic/Supporter · Sky Healer',
      portraitUrl: '/banners/portraits/arknights/kaltsit-esperanta.webp',
      summary:
        'Unmatched SSS utility able to redeploy up to 2 allies inside her attack range, unleash ranged AoE True Damage + Slow, sustain allied operators, and handle anti-air threats simultaneously.',
      strengths: [
        'Deploys/redeploys 2 allies into tactical positions within range, bypassing strict tile timing.',
        'Ranged AoE True Damage melts high-DEF/high-RES bosses effortlessly.',
        'Covers both ally healing and anti-air pressure while controlling lanes via Slow.',
      ],
      bestEquipment: [
        { name: 'Primary Signature Module (Max Level)', rank: 'BiS', stats: 'Talent & Redeploy Utility', reason: 'Unlocks peak SP tempo and range uptime.' },
      ],
      gearRecommendation: {
        name: 'Mastery S3 & S2 + Module Priority',
        pieces: 'E2 Lv.90 · M6 · Module Lv.3',
        priorityStats: 'S3 True DMG Burst > S2 Sustain Rotation > Talent',
        note: 'Top E2 promotion target for universal story, Annihilation, and Contingency Contract clears.',
      },
      skillPriority: [
        { name: 'Skill 3 (Ranged AoE True Damage)', priority: 'M3 First', note: 'Core boss and elite wave deletion tool.' },
        { name: 'Skill 2 (Hybrid Sustain & Slow)', priority: 'M3 Second', note: 'Premier lane holding cycle.' },
      ],
      dupePriority: [
        { level: 'Pot 1 Complete', impact: 'Standard', summary: 'Delivers 100% of redeploy & True Damage utility at Potential 1.' },
      ],
    },
    {
      slug: 'wang',
      name: 'Wang',
      rarity: '★6 (Limited)',
      tier: 'SSS',
      element: 'Specialist',
      role: 'Trapmaster · Mapwide Arts',
      shortRole: 'Tier 0 Mapwide Go-Stone Nuker',
      weaponOrClass: 'Specialist · Trapmaster (Limited)',
      portraitUrl: '/banners/portraits/arknights/wang.webp',
      summary:
        'SSS Sui Limited Trapmaster placing Go-stone traps for devastating Arts bursts anywhere on the map while ignoring enemy RES via talent, hitting aerial enemies, and applying slows.',
      strengths: [
        'Mapwide trap placement clears threats across disconnected lanes without taking ground deployment slots.',
        'Passive RES ignore ensures Arts traps punch cleanly through heavy casters and bosses.',
        'Pairs inside Sui Siblings comps alongside Shu and Yu to activate teamwide ATK/SP buffs.',
      ],
      bestEquipment: [
        { name: 'Trapmaster Module Lv.3', rank: 'BiS', stats: 'Extra Trap Stock + Lower DP', reason: 'Critical for non-stop trap chaining on multi-lane maps.' },
      ],
      gearRecommendation: {
        name: 'Trapmaster Burst + Sui Resonance',
        pieces: 'E2 Lv.90 · M6 · Module Lv.3',
        priorityStats: 'S3 Burst > S2 Control > Trapmaster Module',
        note: 'One of the highest-priority spark targets during Sui Limited cycles.',
      },
      skillPriority: [
        { name: 'Main Go-Stone Arts Burst Skill', priority: 'M3 First', note: 'Maximizes mapwide burst multipliers.' },
      ],
      dupePriority: [
        { level: 'Pot 1 Complete', impact: 'Standard', summary: 'No potentials required for Sui synergy or mapwide trap clears.' },
      ],
    },
    {
      slug: 'silverash-alter',
      name: 'SilverAsh (Alter)',
      rarity: '★6',
      tier: 'SSS',
      element: 'Vanguard',
      role: 'Tactical Vanguard · Omni Utility',
      shortRole: 'Cost Reduction + Stealth Reveal',
      weaponOrClass: 'Vanguard · Limited/Core',
      portraitUrl: '/banners/portraits/arknights/silverash-alter.webp',
      summary:
        'All-in-one SSS Vanguard combining DP cost reduction, wide Stealth reveal, Fragile debuffing, initial SP acceleration, and Kjerag faction sustainability.',
      strengths: [
        'Trims deployment DP costs while dumping initial SP on allies for instant opening bursts.',
        'Reveals Stealth and stamps Fragile so hypercarries like Wiš’adel or Exusiai Alter vaporize bosses immediately.',
        'Boosts Kjerag survivability naturally alongside Pramanix Alter.',
      ],
      bestEquipment: [
        { name: 'Vanguard Utility Module Lv.3', rank: 'BiS', stats: 'Reduced Redeploy / Buff Scaling', reason: 'Enhances opening tempo and Fragile uptime.' },
      ],
      gearRecommendation: {
        name: 'Opening DP & Burst Amplifier',
        pieces: 'E2 Lv.90 · M3 · Module Lv.3',
        priorityStats: 'Stealth/Fragile Uptime > Opening DP Curve',
        note: 'Anchors almost every Generalist endgame 12-operator fleet.',
      },
      skillPriority: [
        { name: 'Core Team Tempo & Fragile Skill', priority: 'M3 First', note: 'Unlocks maximum opening SP & debuff windows.' },
      ],
      dupePriority: [
        { level: 'Pot 1 Fully Functional', impact: 'Optional (-1 DP)', summary: 'DP potentials help speed-runners slightly; P1 dominates general play.' },
      ],
    },
    {
      slug: 'tragodia',
      name: 'Tragodia',
      rarity: '★6 (Standard)',
      tier: 'SSS',
      rerollTier: 'S',
      element: 'Supporter',
      role: 'Ritualist · Path Lure & Nervous Impairment',
      shortRole: 'True-DMG Impairment Controller',
      weaponOrClass: 'Supporter · Ritualist',
      portraitUrl: '/banners/portraits/arknights/tragodia.webp',
      summary:
        'SSS Standard Ritualist Supporter who manipulates enemy pathing via lures, blocks, Slows, and Binds while solo-proccing Nervous Impairment for near-True-Damage lockdown.',
      strengths: [
        'Forces dangerous bosses into prolonged detours/bind loops.',
        'Solo Nervous Impairment procs deliver massive fixed-value damage piercing absurd DEF/RES.',
        'Obtainable inside Standard/Event headhunting pools as a premier S-rank reroll target.',
      ],
      bestEquipment: [
        { name: 'Ritualist Elemental Impairment Module Lv.3', rank: 'BiS', stats: 'Impairment Build Speed', reason: 'Cuts required attacks per burst trigger.' },
      ],
      gearRecommendation: {
        name: 'Crowd Control & Elemental Burst',
        pieces: 'E2 Lv.60–90 · M3–M6',
        priorityStats: 'Impairment Application Speed > Lure Cooldown',
        note: 'Huge problem-solver on Contingency Contract & high-risk EX boss maps.',
      },
      skillPriority: [
        { name: 'S2 / S3 Lure & Impairment Loop', priority: 'M3 First', note: 'Prioritize whichever skill drives fastest solo Nervous Impairment.' },
      ],
      dupePriority: [
        { level: 'Pot 1 Complete', impact: 'Standard', summary: 'Impairment thresholds function identically at Potential 1.' },
      ],
    },
    {
      slug: 'wisadel',
      name: 'Wiš’adel',
      rarity: '★6 (Limited)',
      tier: 'SSS',
      element: 'Sniper',
      role: 'Flinger · Physical AoE Stun',
      shortRole: 'Unrivaled Physical AoE Carry',
      weaponOrClass: 'Sniper · Flinger (Limited)',
      portraitUrl: '/banners/portraits/arknights/wisadel.webp',
      summary:
        'Reigning SSS Physical AoE powerhouse whose ammo-based S3 saturates screens with colossal splash explosions and Stuns while hiding behind Revenant’s Shadow Camouflage.',
      strengths: [
        'Camouflage near Revenant’s Shadow prevents enemy casters/snipers from targeting her cleanly.',
        'Ammo-based S3 hits both ground elites and aerial waves with massive splash multipliers and Stun.',
        'Deletes entire Integrated Strategies runs and Story chapters almost unassisted.',
      ],
      bestEquipment: [
        { name: 'Flinger Module Lv.3', rank: 'BiS', stats: 'Aftershock Scaling + Talent', reason: 'Drastically expands AoE splash burst per shot.' },
      ],
      gearRecommendation: {
        name: 'Pure S3 Burst + Module Lv.3',
        pieces: 'E2 Lv.90 · S3M3 · Module Lv.3',
        priorityStats: 'Attack Scaling > Camouflage Uptime',
        note: 'If building towards 300 Limited Spark on anniversary pools, Wiš’adel remains priority #1.',
      },
      skillPriority: [
        { name: 'Skill 3 (Explosion of Dawn)', priority: 'M3 Immediately', note: 'Highest single-button carry skill in Arknights.' },
        { name: 'Skill 2', priority: 'M3 Optional', note: 'Strong sustained splash cycle between heavy boss waves.' },
      ],
      dupePriority: [
        { level: 'Pot 1 Complete', impact: 'Minor Stat Gains', summary: 'Already breaks maps clean at Potential 1.' },
      ],
    },
    {
      slug: 'closure',
      name: 'Closure',
      rarity: '★6',
      tier: 'SS',
      rerollTier: 'S',
      element: 'Vanguard',
      role: 'Tactician · DP Debt & Refund',
      shortRole: 'Instant Fast-Deploy Enabler',
      weaponOrClass: 'Vanguard · Tactician',
      portraitUrl: '/banners/portraits/arknights/closure.webp',
      summary:
        'Top SS+ Tactician Vanguard who lets Doctors pre-borrow deployment cost early on tight DP stages while slashing cost burden by 40% for expensive endgame operators.',
      strengths: [
        'Pre-borrows DP cost to deploy expensive carries immediately at stage start.',
        '40% DP refund streamlines deployment loops across tight DP risks.',
        'Top S-rank starter target if pulling during her debut/pickup cycles.',
      ],
      bestEquipment: [
        { name: 'Tactician DP Efficiency Module', rank: 'BiS', stats: 'DP Tempo + Reinforcement', reason: 'Sharpens early wave setup.' },
      ],
      gearRecommendation: {
        name: 'Fast-Deploy DP Tempo Build',
        pieces: 'E2 Lv.60–90 · M3',
        priorityStats: 'Cost Refund Tempo > Tactical Reinforcement',
        note: 'Reduces pressure dramatically when running high-cost ★6 squads.',
      },
      skillPriority: [
        { name: 'DP Debt & 40% Refund Skill', priority: 'M3 First', note: 'Core reason Closure transforms early opening sequences.' },
      ],
      dupePriority: [
        { level: 'Pot 1 Standard', impact: 'Optional (-1 DP)', summary: 'Effect triggers cleanly at P1.' },
      ],
    },
    {
      slug: 'chen-red-blade',
      name: 'Ch’en (Red Blade)',
      rarity: '★6',
      tier: 'SS',
      rerollTier: 'A',
      element: 'Guard',
      role: 'Arts Fighter · Max-HP % Boss Killer',
      shortRole: 'Infinite-Cycle Arts Duelist',
      weaponOrClass: 'Guard · Arts Fighter',
      portraitUrl: '/banners/portraits/arknights/chen-red-blade.webp',
      summary:
        'SS+ Arts Fighter shredding extreme-HP bosses with percentage-max-HP scaling, lightning-fast skill cycling, infinite duration on kills, self-healing, and guaranteed physical/arts dodge.',
      strengths: [
        'Max-HP% Arts damage deletes high-DEF/high-HP Contingency Contract elites cleanly.',
        'Guaranteed dodge + self-healing allow risky solo duels against lethal bosses.',
        'Continuous duration extension while securing kills anchors extended waves.',
      ],
      bestEquipment: [
        { name: 'Arts Fighter Module Lv.3', rank: 'BiS', stats: 'RES Ignore + ATK', reason: 'Increases boss shred consistency.' },
      ],
      gearRecommendation: {
        name: 'Self-Sustaining Arts Duelist',
        pieces: 'E2 Lv.90 · M6',
        priorityStats: 'Skill Cycle Uptime > ATK/Max HP',
        note: 'Excels in solo lane holding and high-risk boss bursting.',
      },
      skillPriority: [
        { name: 'Boss Max-HP% & Infinite Cycle Skills', priority: 'M3 First', note: 'Max core DPS and sustain activations.' },
      ],
      dupePriority: [
        { level: 'Pot 1 Baseline', impact: 'Standard', summary: 'Full max-HP shred works right at P1.' },
      ],
    },
    {
      slug: 'pramanix-alter',
      name: 'Pramanix (Alter)',
      rarity: '★6',
      tier: 'SS',
      rerollTier: 'SS',
      element: 'Caster',
      role: 'Wide-Range Infinite AFK / Freeze',
      shortRole: '#1 Current Reroll Caster',
      weaponOrClass: 'Caster · Core Meta',
      portraitUrl: '/banners/portraits/arknights/pramanix-alter.webp',
      summary:
        'The #1 SS-tier Reroll pick and SS+ meta Caster sporting enormous range, comfortable infinite-duration AFK clearing, Snow-pile Slow + DoT zones, and unique Freeze utility behind Defenders.',
      strengths: [
        'Easy infinite-duration skill wipes standard and event waves effortlessly (newbie-friendly AFK).',
        'Creates Snow-pile terrain inflicting Slow and continuous DoT.',
        'Line-based Freeze stops rushing elites cold at blocking choke points.',
      ],
      bestEquipment: [
        { name: 'Caster Arts Module Lv.3', rank: 'BiS', stats: 'ASPD & Arts Damage', reason: 'Accelerates Snow-pile & Freeze cycling.' },
      ],
      gearRecommendation: {
        name: 'Infinite AFK & Crowd Control Build',
        pieces: 'E2 Lv.90 · M3 · Module Lv.3',
        priorityStats: 'Infinite Skill Mastery > Talent Slow Scaling',
        note: 'Synergizes directly with SilverAsh Alter’s Kjerag survivability passive.',
      },
      skillPriority: [
        { name: 'Infinite-Duration AFK Clear Skill', priority: 'M3 First', note: 'Staple skill across daily story and farming.' },
      ],
      dupePriority: [
        { level: 'Pot 1 Complete', impact: 'Standard', summary: 'Single copy delivers top reroll and endgame performance.' },
      ],
    },
    {
      slug: 'hoshiguma-alter',
      name: 'Hoshiguma (Alter)',
      rarity: '★6',
      tier: 'SS',
      element: 'Defender',
      role: 'Arts Protector · Anti-Death Intercept',
      shortRole: 'Undying Arts Protector Tank',
      weaponOrClass: 'Defender · Arts Protector',
      portraitUrl: '/banners/portraits/arknights/hoshiguma-alter.webp',
      summary:
        'SS+ Arts Protector tanking overwhelming magic and physical hits alike — dishing solid Arts counter-damage, refusing to die at 0 HP, and intercepting fatal blows meant for adjacent allies.',
      strengths: [
        'Natural anti-Arts resilience plugs traditional Defender weaknesses against heavy Caster waves.',
        'Refusal to fall at 0 HP + fatal-blow interception rescues squishy high-ground hypercarries.',
        'Deals real Arts pressure while holding multi-enemy blocks cleanly.',
      ],
      bestEquipment: [
        { name: 'Arts Protector Module Lv.3', rank: 'BiS', stats: 'Max HP + RES + Block', reason: 'Stretches anti-death guard duration.' },
      ],
      gearRecommendation: {
        name: 'Frontline Immortal Intercept Tank',
        pieces: 'E2 Lv.90 · M3 · Module Lv.3',
        priorityStats: 'HP Pool > DEF/RES > Skill Uptime',
        note: 'Standard blocker across endgame 12-operator Generalist squads.',
      },
      skillPriority: [
        { name: 'Intercept & Arts Counter Skill', priority: 'M3 First', note: 'Guarantees choke hold survivability under boss fire.' },
      ],
      dupePriority: [
        { level: 'Pot 1 Complete', impact: 'Standard', summary: 'Undying threshold operates identically at P1.' },
      ],
    },
    {
      slug: 'haruka',
      name: 'Haruka',
      rarity: '★6',
      tier: 'SS',
      rerollTier: 'S',
      element: 'Supporter',
      role: 'Abjurer · Infinite Healing + Sanctuary',
      shortRole: 'Top Endgame Sustain & SP Battery',
      weaponOrClass: 'Supporter · Abjurer',
      portraitUrl: '/banners/portraits/arknights/haruka.webp',
      summary:
        'SS+ Abjurer Supporter and top S-tier reroll target generating massive infinite-skill healing plus Sanctuary damage mitigation — unlocking 3-target healing and teamwide SP supply once her Module is active.',
      strengths: [
        'Infinite skill sustain + Sanctuary keeps frontlines alive where normal Medics struggle.',
        'Module upgrades turn her into a simultaneous 3-target healer + SP battery.',
        'High utility in both Sui/Generalist squads and high-difficulty boss gauntlets.',
      ],
      bestEquipment: [
        { name: 'Abjurer SP & Multi-Heal Module Lv.3', rank: 'BiS', stats: '3-Target Heal + SP Supply', reason: 'Essential upgrade transforming her support ceiling.' },
      ],
      gearRecommendation: {
        name: 'Sustain Sanctuary & SP Engine',
        pieces: 'E2 Lv.60–90 · M3 · Module Lv.3',
        priorityStats: 'Module Lv.3 > Infinite Heal Skill',
        note: 'Promote and build Module promptly — Module unlocks the critical SP supply passive.',
      },
      skillPriority: [
        { name: 'Infinite Sanctuary Heal Skill', priority: 'M3 First', note: 'Mandatory for sustained lane endurance.' },
      ],
      dupePriority: [
        { level: 'Pot 1 Viable', impact: 'Low', summary: 'Module and Masteries provide 95% of her power.' },
      ],
    },
    {
      slug: 'exusiai-alter',
      name: 'Exusiai (New Covenant)',
      rarity: '★6 (Limited)',
      tier: 'SS',
      element: 'Specialist',
      role: 'Geek · Redeploy Bypass & Ammo DPS',
      shortRole: 'Instant Cooldown Reset + Burst',
      weaponOrClass: 'Specialist · Geek (Limited)',
      portraitUrl: '/banners/portraits/arknights/exusiai-alter.webp',
      summary:
        'SS+ Limited Geek who bypasses ally redeployment timers to snap defeated/retreated heavy-hitters right back onto the field, deals ferocious ammo burst (stealing ASPD), and doubles Laterano ammo ally firepower.',
      strengths: [
        'Ignores redeployment downtime so dead or cycled burst carries return immediately.',
        'High ammo-based DPS + steals ally ASPD for rapid firing.',
        'Doubles Laterano ammo-skill user effectiveness (massive synergy with Lemuel).',
      ],
      bestEquipment: [
        { name: 'Geek ASPD & Ammo Module Lv.3', rank: 'BiS', stats: 'Attack Speed + Ammo Bonus', reason: 'Maximizes skill rotation and Laterano buffing.' },
      ],
      gearRecommendation: {
        name: 'Redeploy Manipulation & Laterano Core',
        pieces: 'E2 Lv.90 · M6',
        priorityStats: 'Redeploy Utility > Ammo Burst Scaling',
        note: 'Pair directly with Lemuel and SilverAsh Alter in burst-heavy Generalist comps.',
      },
      skillPriority: [
        { name: 'Ammo Barrage & Redeploy Skill', priority: 'M3 First', note: 'Unlocks instant boss phase skips.' },
      ],
      dupePriority: [
        { level: 'Pot 1 Complete', impact: 'Standard', summary: 'Redeploy reset mechanics function cleanly at P1.' },
      ],
    },
    {
      slug: 'mon3tr',
      name: 'Mon3tr',
      rarity: '★6',
      tier: 'SS',
      rerollTier: 'A',
      element: 'Medic',
      role: 'Chain Medic · +56 ASPD Buffer & True DMG',
      shortRole: 'ASPD Engine + Boss True DMG',
      weaponOrClass: 'Medic · Chain Medic',
      portraitUrl: '/banners/portraits/arknights/mon3tr.webp',
      summary:
        'SS+ Chain Medic pumping up to +56 ASPD across allied carries alongside a ferocious True Damage burst skill capable of carving through the toughest endgame elites.',
      strengths: [
        '+56 Attack Speed buff dramatically boosts Exusiai Alter, Lemuel, and Wiš’adel outputs.',
        'Chain healing weaves sustain cleanly between ranged & melee operators.',
        'On-demand True Damage burst punches straight through extreme DEF/RES threats.',
      ],
      bestEquipment: [
        { name: 'Chain Medic Module Lv.3', rank: 'BiS', stats: 'Heal Jump Count + Buff Uptime', reason: 'Keeps ASPD buffs and chain healing widespread.' },
      ],
      gearRecommendation: {
        name: 'ASPD Chain Support & Burst Hybrid',
        pieces: 'E2 Lv.90 · M6',
        priorityStats: 'ASPD Buff Skill > True DMG Burst',
        note: 'Staple Medic choice in modern 12-op Generalist fleets.',
      },
      skillPriority: [
        { name: 'ASPD Buffer & True Damage Burst', priority: 'M3 First', note: 'Prioritize primary burst & ASPD cooldowns.' },
      ],
      dupePriority: [
        { level: 'Pot 1 Sufficient', impact: 'Optional', summary: 'Max ASPD buff ceiling triggers cleanly at Potential 1.' },
      ],
    },
    {
      slug: 'shu',
      name: 'Shu',
      rarity: '★6 (Limited)',
      tier: 'SS',
      element: 'Defender',
      role: 'Guardian · Heal, Regen & Teleport Lock',
      shortRole: 'Sui Faction Tank + Teleport',
      weaponOrClass: 'Defender · Guardian (Limited)',
      portraitUrl: '/banners/portraits/arknights/shu.webp',
      summary:
        'Premier SS+ Limited Healing Defender providing massive healing, HP regen/Sanctuary tiles, S3 teleportation lock onto sowed tiles, and the signature Sui faction passive (+12% ATK & +1 SP/4s when fielding 4 Sui operators).',
      strengths: [
        'S3 teleports escaping bosses/elites straight back onto her sowed tiles, preventing leaks.',
        'Anchors the famous 4-Sui teamwide ATK + automatic SP recovery aura (+12% ATK, 1 SP/4s).',
        'Combines 3-block durability with wide AoE Sanctuary healing.',
      ],
      bestEquipment: [
        { name: 'Guardian Module Lv.3', rank: 'BiS', stats: 'Healing Amp + Sanctuary Power', reason: 'Strengthens sowed-tile team healing.' },
      ],
      gearRecommendation: {
        name: 'Sowed-Tile Sustain & Teleport Lock',
        pieces: 'E2 Lv.90 · S3M3 · S1M3',
        priorityStats: 'S3 Teleport Control > S1 Comfort Heal',
        note: 'Cornerstone Defender for both Generalist and Sui Siblings squads.',
      },
      skillPriority: [
        { name: 'Skill 3 (Teleport & Tile Buff)', priority: 'M3 First', note: 'Stops leaks cleanly while buffing all ground/ranged ops.' },
        { name: 'Skill 1 (Auto Healing)', priority: 'M3 Second', note: 'Best AFK solo-lane sustain.' },
      ],
      dupePriority: [
        { level: 'Pot 1 Complete', impact: 'Minor (-1 DP)', summary: 'All Sui buffs and teleports work completely at Potential 1.' },
      ],
    },
    {
      slug: 'orchid-alter',
      name: 'Orchid (Alter)',
      rarity: '★6',
      tier: 'S',
      rerollTier: 'S',
      element: 'Specialist',
      role: 'Fast-Redeploy · Burst Assassin',
      shortRole: 'Helidrop Assassin Core',
      weaponOrClass: 'Specialist · Executor',
      portraitUrl: '/banners/portraits/arknights/orchid-alter.webp',
      summary:
        'Agile SS-tier / S-mapped Fast-Redeploy specialist who excels at surgical assassination across disconnected map corners — highly dependent on equipping her Module Lv.3 to unlock full power.',
      strengths: [
        'Rapid redeployment drops burst assassination anywhere without locking permanent lanes.',
        'Ranked S on the starter reroll list for immediate early/mid-game stage solving.',
      ],
      bestEquipment: [
        { name: 'Executor Module Lv.3 (Mandatory)', rank: 'BiS', stats: 'Huge Helidrop Scaling', reason: 'Required investment to unlock full burst potential.' },
      ],
      gearRecommendation: {
        name: 'Helidrop Fast-Redeploy Setup',
        pieces: 'E2 Lv.60–90 · M3 · Module Lv.3',
        priorityStats: 'Module Lv.3 Priority > Main Burst Skill',
        note: 'Do not neglect her Module — Module Lv.3 is essential to unlock full damage output.',
      },
      skillPriority: [
        { name: 'Primary Helidrop Burst Skill', priority: 'M3 First', note: 'Shortens drop-to-kill time on key casters/siegers.' },
      ],
      dupePriority: [
        { level: 'Pot 1 Strong', impact: 'Optional (-1–2s Redeploy)', summary: 'Redeploy potential helps tight CC timings cleanly.' },
      ],
    },
    {
      slug: 'zima-alter',
      name: 'Zima (Alter)',
      rarity: '★6',
      tier: 'S',
      rerollTier: 'S',
      element: 'Guard',
      role: 'Earthshaker · Infinite AFK Splash',
      shortRole: 'Easy Infinite-Skill Guard',
      weaponOrClass: 'Guard · Earthshaker',
      portraitUrl: '/banners/portraits/arknights/zima-alter.webp',
      summary:
        'Accessible S-tier Guard and S-rank starter pick offering fast SP warm-up into an effortless infinite-duration AoE skill paired with talent-driven Slow + splash shockwaves.',
      strengths: [
        'Fast SP startup into a comfortable zero-micro infinite-duration skill.',
        'Talent Slow + splash lets her lock down dense chaff & elite lanes simultaneously.',
      ],
      bestEquipment: [
        { name: 'Earthshaker Module Lv.3', rank: 'BiS', stats: 'Splash Radius & ATK', reason: 'Widens AoE lane coverage.' },
      ],
      gearRecommendation: {
        name: 'Infinite AFK Frontline Anchor',
        pieces: 'E2 Lv.90 · M3',
        priorityStats: 'Infinite Skill Uptimes > Atk Stats',
        note: 'Ideal melee comfort pick for new Doctors and chill clearing.',
      },
      skillPriority: [
        { name: 'Infinite-Duration AoE Skill', priority: 'M3 First', note: 'Drastically cuts initial warm-up SP.' },
      ],
      dupePriority: [
        { level: 'Pot 1 Sufficient', impact: 'Standard', summary: 'Zero potential requirement.' },
      ],
    },
    {
      slug: 'togawa-sakiko',
      name: 'Togawa Sakiko',
      rarity: '★6 (Collab)',
      tier: 'S',
      element: 'Guard',
      role: 'Lord · Physical/Arts Dual Swap',
      shortRole: 'DEF/RES-Ignoring Lord Guard',
      weaponOrClass: 'Guard · Lord (Collab)',
      portraitUrl: '/banners/portraits/arknights/togawa-sakiko.webp',
      summary:
        'Versatile S-tier collab Lord Guard capable of switching between Physical and Arts outputs depending on skill choice, ignoring partial DEF/RES, and enjoying extended reach via talent.',
      strengths: [
        'Partial DEF/RES ignore prevents sudden walling against armored bosses.',
        'Switches damage profiles freely between Physical & Arts per stage requirements.',
        'Extended attack reach + Generalist 12-op roster presence.',
      ],
      bestEquipment: [
        { name: 'Lord Guard Module Lv.3', rank: 'BiS', stats: 'Ranged Penalty Removal + ATK', reason: 'Eliminates damage drop-off on distant targets.' },
      ],
      gearRecommendation: {
        name: 'Hybrid Lord Reach Setup',
        pieces: 'E2 Lv.90 · M6 · Module Lv.3',
        priorityStats: 'Ranged Penalty Mitigation > Skill Rotation',
        note: 'Strong multi-tool frontline DPS in top Generalist endgame fleets.',
      },
      skillPriority: [
        { name: 'Arts/Physical Flex Burst Skill', priority: 'M3 First', note: 'Maximizes dual-profile scaling.' },
      ],
      dupePriority: [
        { level: 'Pot 1 Complete', impact: 'Collab', summary: 'Pull at 120-pull collab ceiling; no duplicates required.' },
      ],
    },
    {
      slug: 'lemuen',
      name: 'Lemuel (Lemuen)',
      rarity: '★6',
      tier: 'S',
      rerollTier: 'A',
      element: 'Sniper',
      role: 'Deadeye · Armor-Piercing High Ground',
      shortRole: 'High-Priority Deadeye Carry',
      weaponOrClass: 'Sniper · Deadeye',
      portraitUrl: '/banners/portraits/arknights/lemuen.webp',
      summary:
        'Devastating S-tier armor-piercing Deadeye Sniper whose S1–S3 kits provide tremendous map coverage — especially deadlier when her charged S3 links up with Exusiai Alter’s Laterano ammo amplification.',
      strengths: [
        'Huge high-ground range deletes priority casters, mortar trucks, and bosses safely.',
        'Charged S3 bursts cleanly past armored elites alongside Exusiai Alter.',
      ],
      bestEquipment: [
        { name: 'Deadeye Module Lv.3', rank: 'BiS', stats: 'Armor-Pierce + Crit Scaling', reason: 'Amplifies single-shot lethality.' },
      ],
      gearRecommendation: {
        name: 'Armor-Piercing Sniper Overkill',
        pieces: 'E2 Lv.90 · S3M3 · S2M3',
        priorityStats: 'S3 Multiplier > Module Armor Pierce',
        note: 'Best paired directly with Exusiai Alter for full Laterano synergy.',
      },
      skillPriority: [
        { name: 'Skill 3 (Charged Shot)', priority: 'M3 First', note: 'Core boss-sniping burst.' },
      ],
      dupePriority: [
        { level: 'Pot 1 Complete', impact: 'Minor', summary: 'Functions effortlessly at P1.' },
      ],
    },
    {
      slug: 'yu',
      name: 'Yu',
      rarity: '★6 (Limited)',
      tier: 'S',
      element: 'Defender',
      role: 'Primal Protector · Burn & Team Durability',
      shortRole: 'Burn Tank & Sui Core',
      weaponOrClass: 'Defender · Primal Protector (Limited)',
      portraitUrl: '/banners/portraits/arknights/yu.webp',
      summary:
        'S-tier Limited Primal Protector tank specializing in Burn elemental application, robust HP/Elemental recovery, and global team durability — serving as a prime cornerstone inside Sui Siblings comps.',
      strengths: [
        'Triggers heavy Burn elemental bursts against armored ground clusters.',
        'Provides HP + Elemental damage recovery and broad team survivability.',
        'Counts cleanly toward Shu’s 4-Sui teamwide ATK & SP generation threshold.',
      ],
      bestEquipment: [
        { name: 'Primal Protector Module Lv.3', rank: 'BiS', stats: 'Burn Build + DEF/RES', reason: 'Accelerates Burn trigger cycles.' },
      ],
      gearRecommendation: {
        name: 'Elemental Tank + Sui Synergy',
        pieces: 'E2 Lv.90 · M3',
        priorityStats: 'Burn Detonation > Sustain Uptime',
        note: 'Pairs naturally with Shu, Wang, and Nymph/Logos in elemental/Sui lineups.',
      },
      skillPriority: [
        { name: 'Burn Application & Tanking Skill', priority: 'M3 First', note: 'Maximizes elemental burst tempo.' },
      ],
      dupePriority: [
        { level: 'Pot 1 Complete', impact: 'Standard', summary: 'Full Burn & Sui utility enabled at P1.' },
      ],
    },
    {
      slug: 'lappland-decadenza',
      name: 'Lappland the Decadenza',
      rarity: '★6 (Limited)',
      tier: 'S',
      element: 'Caster',
      role: 'Mech-Accord · Global Drone CC',
      shortRole: 'Global Fear/Slow Caster',
      weaponOrClass: 'Caster · Mech-Accord (Limited)',
      portraitUrl: '/banners/portraits/arknights/lappland-decadenza.webp',
      summary:
        'S-tier Limited Mech-Accord Caster patrolling the entire battlefield with S1/S3 global-range drones, shredding lanes remotely with Fear and Slow crowd control.',
      strengths: [
        'S1 and S3 drones strike threats globally across separated spawn lanes.',
        'Applies Fear and Slow to stall aggressive rushers before they hit frontline blockers.',
      ],
      bestEquipment: [
        { name: 'Mech-Accord Module Lv.3', rank: 'BiS', stats: 'Drone ATK Lock Ceiling', reason: 'Raises sustained global drone pressure.' },
      ],
      gearRecommendation: {
        name: 'Global Drone Saturation',
        pieces: 'E2 Lv.90 · S3M3 · S1M3',
        priorityStats: 'Global S3 Drones > AFK S1',
        note: 'Fan-favorite Limited Caster in long-map Annihilation & IS runs.',
      },
      skillPriority: [
        { name: 'Skill 3 (Global Drone Blitz)', priority: 'M3 First', note: 'Locks down mapwide rushes cleanly.' },
      ],
      dupePriority: [
        { level: 'Pot 1 Complete', impact: 'Standard', summary: 'Performs mapwide clears cleanly at Potential 1.' },
      ],
    },
    {
      slug: 'nymph',
      name: 'Nymph',
      rarity: '★6',
      tier: 'S',
      element: 'Caster',
      role: 'Primal Caster · Necrosis Fear Burst',
      shortRole: 'Necrosis Elemental Nuker',
      weaponOrClass: 'Caster · Primal Caster',
      portraitUrl: '/banners/portraits/arknights/nymph.webp',
      summary:
        'Hard-hitting S-tier Primal Caster combining lofty skill multipliers, Necrosis elemental burst triggers, and Fear crowd control that sends terrifying elites marching backward.',
      strengths: [
        'High Necrosis elemental burst chunks through high-HP/high-RES bosses.',
        'Fear pushes approaching bosses and swarms backward toward choke zones.',
      ],
      bestEquipment: [
        { name: 'Primal Caster Module Lv.3', rank: 'BiS', stats: 'Necrosis Amp + Elemental ATK', reason: 'Elevates Necrosis trigger thresholds.' },
      ],
      gearRecommendation: {
        name: 'Necrosis Burst & Reverse Fear',
        pieces: 'E2 Lv.90 · S2M3 · S3M3',
        priorityStats: 'Necrosis Burst vs Fear Reverse Utility',
        note: 'Key Necrosis specialist alongside Logos or Virtuosa.',
      },
      skillPriority: [
        { name: 'S2 Fear Lock / S3 Necrosis Detonation', priority: 'M3 First', note: 'Build S2 for stall maps, S3 for pure DPS.' },
      ],
      dupePriority: [
        { level: 'Pot 1 Complete', impact: 'Standard', summary: 'Delivers massive Necrosis burst straight at P1.' },
      ],
    },
    {
      slug: 'logos',
      name: 'Logos',
      rarity: '★6',
      tier: 'S',
      rerollTier: 'S',
      element: 'Caster',
      role: 'Core Caster · RES Shred & S3 Shield/Slow',
      shortRole: 'All-in-One Caster Anchor',
      weaponOrClass: 'Caster · Core Caster',
      portraitUrl: '/banners/portraits/arknights/logos.webp',
      summary:
        'Signature S-tier Core Caster and S-tier reroll target doing everything simultaneously: wide Slows, RES shred, Arts Fragility, conditional S1 instant execution, and projectile-slowing S3 AoE bursts.',
      strengths: [
        'Strips enemy RES and stamps Arts Fragility, amplifying every caster ally on screen.',
        'Skill 1 executes weakened chaff automatically (effortless AFK clearing).',
        'Skill 3 slows incoming projectiles while deleting multi-target Arts waves cleanly.',
      ],
      bestEquipment: [
        { name: 'Core Caster Delta Module Lv.3', rank: 'BiS', stats: 'Necrosis + RES Ignore', reason: 'Massive DPS boost adding elemental chip + RES ignore.' },
      ],
      gearRecommendation: {
        name: 'Delta-Module Omni Arts Build',
        pieces: 'E2 Lv.90 · S1M3 & S3M3 · Delta Mod Lv.3',
        priorityStats: 'S3 Boss Shred > S1 AFK Execution > Delta Mod',
        note: 'One of the single highest-value Standard ★6 investments in the entire Caster class.',
      },
      skillPriority: [
        { name: 'Skill 3 (AoE Burst + Projectile Slow)', priority: 'M3 First', note: 'Premier high-risk boss wave skill.' },
        { name: 'Skill 1 (AFK Auto-Execute)', priority: 'M3 Second', note: 'Unmatched farming comfort.' },
      ],
      dupePriority: [
        { level: 'Pot 1 Amazing', impact: 'Standard', summary: 'Already operates at full power at Potential 1.' },
      ],
    },
    {
      slug: 'eyjafjalla-alter',
      name: 'Eyjafjalla the Hvít Aska',
      rarity: '★6 (Limited)',
      tier: 'S',
      element: 'Medic',
      role: 'Wandering Medic · Global Healing & Elemental Cure',
      shortRole: '#1 Global Elemental Medic',
      weaponOrClass: 'Medic · Wandering Medic (Limited)',
      portraitUrl: '/banners/portraits/arknights/eyjafjalla-alter.webp',
      summary:
        'Cornerstone S-tier Limited Wandering Medic delivering unmatched Elemental Injury curing and global-range S3 map healing — shutting down Burn, Nervous Impairment, and Necrosis stages effortlessly.',
      strengths: [
        'Skill 3 heals operators anywhere on the map while erasing Elemental damage gauges.',
        'Passive Wandering Medic tick recovery shields frontlines against constant chip/poison aura maps.',
      ],
      bestEquipment: [
        { name: 'Wandering Medic Module Lv.3', rank: 'BiS', stats: 'Elemental Cure Rate + ATK', reason: 'Handles heavy Burn/Nervous maps smoothly.' },
      ],
      gearRecommendation: {
        name: 'Global Heal & Elemental Protection',
        pieces: 'E2 Lv.60–90 · S1M3 · S3M3',
        priorityStats: 'S1 Constant AFK Heal > S3 Global Burst',
        note: 'S1 handles 90% of general content passively while S3 trivializes boss gauntlets.',
      },
      skillPriority: [
        { name: 'Skill 1 (Permanent Elemental Regen)', priority: 'M3 First', note: 'Zero-effort continuous healing.' },
        { name: 'Skill 3 (Global Heal Sweep)', priority: 'M3 Second', note: 'Emergency mapwide rescue.' },
      ],
      dupePriority: [
        { level: 'Pot 1 Complete', impact: 'Standard', summary: 'Elemental immunity works completely at P1.' },
      ],
    },
    {
      slug: 'ines',
      name: 'Ines',
      rarity: '★6',
      tier: 'S',
      rerollTier: 'A',
      element: 'Vanguard',
      role: 'Agent · Stealth Reveal, Bind & ATK Steal',
      shortRole: 'Utility Agent Vanguard Staple',
      weaponOrClass: 'Vanguard · Agent',
      portraitUrl: '/banners/portraits/arknights/ines.webp',
      summary:
        'Perennial S-tier Agent Vanguard combining rapid DP print, wide Stealth reveal via shadow sentinels, AoE Slow/Bind crowd control, and ATK stealing.',
      strengths: [
        'Permanent Stealth reveal + Bind + Slow controls opening rushers effortlessly on any tile.',
        'Low-cost fast-redeploy cycle fits both opening DP gen and mid-stage sentinel scouting.',
        'Core Vanguard alongside SilverAsh Alter in endgame 12-operator Generalist rosters.',
      ],
      bestEquipment: [
        { name: 'Agent Module Lv.3', rank: 'BiS', stats: 'Stealth Range & ATK Steal', reason: 'Expands early lane safety.' },
      ],
      gearRecommendation: {
        name: 'Fast-Deploy Sentinel & DP Engine',
        pieces: 'E2 Lv.60–90 · S2M3 · S3M3',
        priorityStats: 'S2 Sustained Print & Stealth > S3 Helidrop Bind',
        note: 'Remains relevant from Story Ch.1 through max-risk Contingency Contract.',
      },
      skillPriority: [
        { name: 'Skill 2 (Camo DP & ATK Steal)', priority: 'M3 First', note: 'Standard everyday Vanguard skill.' },
      ],
      dupePriority: [
        { level: 'Pot 1 Optimal', impact: 'Optional (-1 DP)', summary: 'All stealth and bind utility unlocked immediately at P1.' },
      ],
    },
    {
      slug: 'texas-omertosa',
      name: 'Texas the Omertosa',
      rarity: '★6 (Limited)',
      tier: 'S',
      element: 'Specialist',
      role: 'Executor · Low-Cost Arts Helidrop & RES Shred',
      shortRole: 'Signature Fast-Redeploy Nuker',
      weaponOrClass: 'Specialist · Executor (Limited)',
      portraitUrl: '/banners/portraits/arknights/texas-omertosa.webp',
      summary:
        'Iconic S-tier Limited Executor dropping rapid Arts AoE/ST bursts, double Stuns/Silence utility, and RES shredding anywhere across the battlefield for negligible DP.',
      strengths: [
        'Resets skill upon securing a kill — tearing through whole squadrons of casters or drones per drop.',
        'Drops in instantly on 8-DP cycles with Stun (S3) or RES shred single-target S2 burst.',
      ],
      bestEquipment: [
        { name: 'Executor Module Lv.3', rank: 'BiS', stats: 'Zero HP Loss + Burst Amp', reason: 'Critical durability and assassination boost.' },
      ],
      gearRecommendation: {
        name: 'Surgical Arts Helidrop Assassin',
        pieces: 'E2 Lv.90 · S2M3 & S3M3 · Module Lv.3',
        priorityStats: 'S3 AoE Stun Bomb > S2 ST RES Shred',
        note: 'Pair alongside Orchid Alter or Ines for unstoppable fast-redeploy tempo.',
      },
      skillPriority: [
        { name: 'Skill 3 (Sword Rain AoE Stun)', priority: 'M3 First', note: 'Interrupts casters and aerial swarms anywhere.' },
        { name: 'Skill 2 (Single-Target RES Shred)', priority: 'M3 Second', note: 'Melts bulky bosses alongside Caster bursts.' },
      ],
      dupePriority: [
        { level: 'Pot 1 Core', impact: 'High Value (-2s / -1 DP)', summary: 'Potentials feel nice on tight redeploy cycles, though P1 handles 99% cleanly.' },
      ],
    },
  ],
  teams: [
    {
      id: 'ak-generalist-meta',
      name: 'Generalist Meta 12-Op All-Clear Fleet',
      metaLabel: 'All-Purpose Endgame · 12-Op Core',
      summary:
        'Flagship 12-operator Generalist roster combining Ines + SilverAsh Alter for opening DP/Stealth reveal, Hoshiguma Alter + Shu on ground blocks, and Kal’tsit Esperanta + Wiš’adel + Exusiai Alter + Pramanix Alter + Haruka + Mon3tr + Tragodia + Wang + Togawa Sakiko to dismantle every Story, Event, and CC stage.',
      memberSlugs: ['ines', 'silverash-alter', 'hoshiguma-alter', 'shu', 'wisadel', 'kaltsit-esperanta', 'wang', 'tragodia', 'pramanix-alter', 'haruka', 'exusiai-alter', 'mon3tr'],
      substituteSlug: 'togawa-sakiko',
      substituteNote:
        'Standard 12-unit Generalist Meta list runs Ines, Togawa Sakiko, Hoshiguma Alter, Pramanix Alter, Haruka, Exusiai Alter, SilverAsh Alter, Shu, Wiš’adel, Mon3tr, Tragodia, and Wang (with Kal’tsit Esperanta / Logos slotting dynamically for Pure True DMG or Arts Shred).',
    },
    {
      id: 'ak-sui-siblings',
      name: 'Sui Siblings Faction Buff Squad',
      metaLabel: 'Faction Synergy · +12% ATK & +1 SP/4s',
      summary:
        'Fielding Shu alongside 3 more Sui siblings (Wang, Yu, and Ling/Chongyue/Nian/Dusk) triggers Shu’s permanent faction blessing granting +12% ATK and 1 automatic SP every 4 seconds to ALL deployed operators on the field.',
      memberSlugs: ['shu', 'wang', 'yu', 'haruka', 'logos', 'eyjafjalla-alter'],
      substituteSlug: 'wisadel',
      substituteNote:
        'Core 4-Sui shell includes Shu + Wang + Yu + Ling/Nian/Chongyue/Dusk; Haruka, Logos, or Wiš’adel take full advantage of the global SP/4s battery.',
    },
    {
      id: 'ak-arts-elemental-burst',
      name: 'Laterano Ammo & Elemental Impairment Squad',
      metaLabel: 'Boss Shred · Redeploy + Impairment + True DMG',
      summary:
        'Stacks SilverAsh Alter Stealth/Fragile with Exusiai Alter’s doubled Laterano ammo amplification for Lemuel, while Tragodia and Nymph force Nervous/Necrosis elemental bursts past extreme armor/RES walls.',
      memberSlugs: ['exusiai-alter', 'lemuen', 'silverash-alter', 'tragodia', 'nymph', 'mon3tr'],
      substituteSlug: 'logos',
      substituteNote:
        'Slot Logos (Delta Module Lv.3) for instant RES shred and projectile slowdown during dense boss barrages.',
    },
    {
      id: 'ak-redeploy-abyssal-flex',
      name: 'Helidrop Control & Low-DP Endurance Relay',
      metaLabel: 'Fast-Redeploy & Boss Delay · Flex Core',
      summary:
        'Pairs Closure’s 40% cost debt/refund with Texas the Omertosa, Orchid Alter, and Ch’en (Red Blade) to surgically drop assassinations everywhere while Eyjafjalla the Hvít Aska protects the whole map cleanly.',
      memberSlugs: ['closure', 'texas-omertosa', 'orchid-alter', 'chen-red-blade', 'lappland-decadenza', 'eyjafjalla-alter'],
      substituteSlug: 'ines',
      substituteNote:
        'Also look into classic Abyssal Hunters (Gladiia + Ulpianus + Specter the Unchained + Skadi) or Blemishine/Kafka/Erato Sleep Stall when your barracks features faction specialists.',
    },
  ],
  codes: [],
  codesIntroNote:
    'Arknights does not use active public serial promo codes. Instead, Doctors unlock guaranteed ★6 Operators and resources cleanly through Senior Certificates (180 Gold Certs in the shop), New Doctor Supply Mail + ★5 Selector, and the Recruitment Tag System.',
  redeemSteps: [
    'Claim New Doctor Supply Mail (starter supplies + ★5 Selector ticket) immediately after clearing early tutorial stages (0-1 / TR-4).',
    'Never waste Orundum on Kernel/Standard rotation pools unless targeting a debut — exchange 180 Senior (Gold) Certificates directly for featured ★6 Operators.',
    'Check Recruitment tags daily before refreshing (Top Operator / Senior Operator tags guarantee ★6 or ★5 pulls).',
    'Save Orundum for quarterly Limited Headhunting pools (Jan / Apr / Jul / Oct) or 120-pull Collab guarantees.',
  ],
  faqs: [
    {
      q: 'Should new Doctors reroll in Arknights?',
      a: 'Most players should skip heavy rerolling outside quarterly Limited banners (January, April, July, October) because Elite 2 promotion takes 2–4 weeks for beginners and ★4–★5 units clear early chapters cleanly. If rerolling anyway via Guest login (~15–20 min), target Pramanix Alter (SS) or Logos / Tragodia / Closure (S).',
    },
    {
      q: 'How does pity work across Standard, Limited, and Collab banners?',
      a: 'After 50 pulls without a ★6, odds ramp up per pull until a ★6 drops. Standard/Event Standard shares soft pity AND guarantees the single featured ★6 as your next ★6 after 150 misses. Limited banners do NOT carry over soft pity and spark at 300 pulls; Collab banners guarantee the featured Collab ★6 at 120 pulls (100 pulls after 20 free pulls).',
    },
    {
      q: 'Which Cert Shop operators are worth 180 Gold Certificates?',
      a: 'Buy high-impact core ★6 Operators (like Ines, Eyjafjalla, or missing meta Specialists/Casters) directly for 180 Senior Certificates rather than burning Orundum on Kernel or Standard rotation banners.',
    },
  ],
};
