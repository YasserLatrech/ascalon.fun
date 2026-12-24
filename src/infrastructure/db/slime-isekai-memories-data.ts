import type { GachaWikiDataset } from '@/domain/gacha-wiki';

export const SLIME_ISEKAI_MEMORIES_DATASET: GachaWikiDataset = {
  game: {
    slug: 'slime-isekai-memories',
    name: 'Slime: Isekai Memories',
    shortName: 'Slime IM',
    alternateNames: ['That Time I Got Reincarnated as a Slime: ISEKAI Memories', 'TenSura IM', 'Maoryu'],
    publisher: 'BANDAI NAMCO / WFS',
    genre: ['3D Battle RPG', 'Nation-Building RPG', 'Gacha RPG'],
    platforms: ['iOS', 'Android'],
    patchLabel: 'Dec 24, 2026 · The Eminence in Shadow Collab & Demon Pirates',
    updatedAt: 'Dec 24, 2026',
    iconUrl: '/banners/games/slime-isekai-memories-icon.webp',
    bannerUrl: '/banners/games/slime-isekai-memories-hero.webp',
    cardBannerUrl: '/banners/menu/slime-isekai-memories/tier-list.webp',
    accentHex: '#0ea5e9',
    activePillClass: 'border-cyan-300/80 bg-[#0284c7]',
    unitPluralLabel: 'Characters',
    unitSingularLabel: 'Character',
    elementLabel: 'Element / Affinity',
    roleLabel: 'Class / Target',
    weaponLabel: 'Category',
    hubIntro:
      'Complete English strategy wiki for That Time I Got Reincarnated as a Slime: ISEKAI Memories (updated Dec 24, 2026). Covers the top 20 SSS/SS/S Battle Characters + core SSS Protectors led by Blood-Severing Luminous, Labyrinth Veldora, 4.5th Anniv. Guy Crimson, and Pirate Carrera, both live The Eminence in Shadow Collab banners (Part.1 Alpha & Beta, Part.2 Shadow until Jan 31, 2027) and Demon Pirates On Stage! Part.1–3, plus 5-minute rerolling and promo codes.',
    footerNote: 'Slime: Isekai Memories Strategy Wiki, Tier List, Protectors & Squad Builds.',
  },
  menuBanners: [
    {
      key: 'tier-list',
      label: 'Battle Tier List',
      href: '/slime-isekai-memories/tier-list',
      imageUrl: '/banners/menu/slime-isekai-memories/tier-list.webp',
    },
    {
      key: 'reroll',
      label: 'Reroll & Gacha',
      href: '/slime-isekai-memories/reroll',
      imageUrl: '/banners/menu/slime-isekai-memories/reroll.webp',
    },
    {
      key: 'characters',
      label: 'All Characters & Protectors',
      href: '/slime-isekai-memories/characters',
      imageUrl: '/banners/menu/slime-isekai-memories/characters.webp',
    },
    {
      key: 'teams',
      label: 'Best Squads',
      href: '/slime-isekai-memories/teams',
      imageUrl: '/banners/menu/slime-isekai-memories/teams.webp',
    },
    {
      key: 'codes',
      label: 'Promo Codes',
      href: '/slime-isekai-memories/codes',
      imageUrl: '/banners/menu/slime-isekai-memories/codes.webp',
    },
  ],
  gachaBanners: [
    {
      id: 'slime-demon-pirates-3',
      title: 'Demon Pirates On Stage! Part.3 (Pirate Carrera)',
      period: 'Until Jan 11, 2027',
      priority: 'SS',
      bannerUrl: '/banners/gacha/slime-isekai-memories/demon-pirates-part3.webp',
      summary:
        'Top-priority live banner featuring SS-rank Pirate Carrera with 3-turn Pierce-Crit buffs and 2-turn Skill Soul buffs usable on Omni orbs.',
      featuredNames: ['Pirate Carrera'],
    },
    {
      id: 'slime-eminence-collab-1',
      title: 'The Eminence in Shadow Collab Part.1 (Alpha & Beta)',
      period: 'Until Jan 31, 2027',
      priority: 'S',
      bannerUrl: '/banners/gacha/slime-isekai-memories/eminence-collab-1.webp',
      summary:
        'Limited collaboration scout featuring [First Seat of Shadow Garden] Alpha and [Second Seat of Shadow Garden] Beta. High value for Secret Skill charge teams and limited collectors.',
      featuredNames: ['Alpha', 'Beta'],
    },
    {
      id: 'slime-eminence-collab-2',
      title: 'The Eminence in Shadow Collab Part.2 (Shadow)',
      period: 'Until Jan 31, 2027',
      priority: 'S',
      bannerUrl: '/banners/gacha/slime-isekai-memories/eminence-collab-1.webp',
      summary:
        'Limited collaboration Part.2 scout headlined by Shadow. Compare against Pirate Carrera before spending Magicrystals.',
      featuredNames: ['Shadow'],
    },
    {
      id: 'slime-demon-pirates-2',
      title: 'Demon Pirates On Stage! Part.2 (Plunderer Esprit)',
      period: 'Until Jan 4, 2027',
      priority: 'S',
      bannerUrl: '/banners/gacha/slime-isekai-memories/demon-pirates-part2.webp',
      summary:
        'SS-rank anti-Fire Water AoE powerhouse tailored for Valor Cup and Hero’s Cup high scores; optional skip if your roster already handles Fire stages.',
      featuredNames: ['Plunderer Esprit'],
    },
    {
      id: 'slime-demon-pirates-1',
      title: 'Demon Pirates On Stage! Part.1 (Agera & Azure Rain)',
      period: 'Until Dec 28, 2026',
      priority: 'S',
      bannerUrl: '/banners/gacha/slime-isekai-memories/demon-pirates-part1.webp',
      summary:
        'Final days before Dec 28 close: features SSS Speed Protector Azure Rain (+100 max skill cost cap boost + Green/Omni conversion) alongside SS anti-Fire single-target nuker Agera.',
      featuredNames: ['Azure Rain', 'Agera'],
    },
  ],
  rerollSummary:
    'Rerolling in Slime: Isekai Memories takes 10 minutes on your initial run and ~5 minutes on repeat resets using the built-in Delete Game Data button + tutorial skip (no app reinstall required). Because ★5 Protectors only drop at 1% total odds and cannot appear in the Tutorial 10-pull, prioritize leaving rerolls with at least 1 strong ★5 Protector + 1+ synergistic ★5 Battle character.',
  rerollPoints: [
    {
      highlight: 'Tutorial Summon Limitation (0% Protector)',
      text: 'The opening Beginner Tutorial summon strictly drops ★5 Battle units. After the tutorial, claim Bingo & Gift Box Magicrystals + summon tickets to hunt a ★5 Protector + active featured banner stars.',
    },
    {
      highlight: 'Top Reroll Priority Targets',
      text: 'Battle SS: Pirate Carrera, Agera. Battle S: Plunderer Esprit, God Rimuru (permanent), Space Masked Hero. Protector SS/S: Graceful Velzard (permanent), Emils, New Year Shion, or featured Azure Rain.',
    },
    {
      highlight: 'In-App Fast Reset Method',
      text: 'Skip cutscenes during repeat loops, then tap Menu (bottom-left) -> Delete Game Data on the title screen to wipe and reroll in ~5 minutes.',
    },
  ],
  pityHeaders: ['Scout / Drop Category', '★5 Total Rate', 'Battle vs Protector Split', 'Cost & Squad Role'],
  pityRows: [
    ['Standard & Event Pickup Banners', '4.0% ★5 (30% ★4 · 66% ★3)', '3.0% Battle · 1.0% Protector', '30 Magicrystals / single · 300 Magicrystals / 10-pull'],
    ['Tutorial 10-Pull (First Encounter)', 'Guaranteed ★5 Battle Unit', '100% Battle Pool · 0% Protector', 'Use permanent Pool ★5 starter alongside post-tutorial Protector pulls'],
    ['Squad Deployment Structure', '1 Protector + 5 Battle Units', '3 Frontline + 2 Backline Swaps', 'Match Soul Orb conversions (Secret Skill / Skill / Protection) to Blessing'],
  ],
  units: [
    {
      slug: 'blood-luminous',
      name: 'Blood-Severing Luminous',
      rarity: 'EX ★5',
      tier: 'SSS',
      element: 'Fire',
      role: 'Physical · AoE Nuker',
      shortRole: 'Tier 0 Fire AoE Carry',
      weaponOrClass: 'Battle · EX ★5',
      portraitUrl: '/banners/portraits/slime-isekai-memories/blood-luminous.webp',
      summary:
        'Reigning SSS Fire Physical AoE destroyer firing a 475% Ultimate (2.5x Ult-of-Ults ceiling) loaded with AoE Death Ray, permanent +100% Earth-target damage, -80% Fire resistance down, and +170% EX Ult amplification.',
      strengths: [
        '475% AoE Ultimate backed by +170% EX Ult power obliterates Earth waves in one detonation.',
        'Applies -80% Fire resistance down and permanent +100% anti-Earth multiplier.',
        'Slots smoothly alongside Crimson Overlord Guy and 4.5th Anniv. Guy Crimson.',
      ],
      bestEquipment: [
        { name: 'Engraved Fire Physical Sword & Armor (★6 Awaken)', rank: 'BiS', stats: 'ATK + Fire Elemental Mastery', reason: 'Scales 2.5x AoE Ult burst to cap.' },
      ],
      gearRecommendation: {
        name: 'Fire Physical Burst Kit',
        pieces: 'Weapon + Armor + Charm (Elemental Affinity)',
        priorityStats: 'Base ATK % > Crit/Pierce Scaling > Initial Skill Gauge',
        note: 'Invest Skill Fusion & EX Ability Nodes early for Octagram / Fire teams.',
      },
      skillPriority: [
        { name: 'Skill 1 (Fire Res Down + Earth Multiplier)', priority: 'Lv.10 First', note: 'Primary pre-Ult burst amp.' },
        { name: 'Skill 2 (Death Ray / EX Ult Amp)', priority: 'Lv.10 Second', note: 'Locks in massive final wave explosions.' },
      ],
      dupePriority: [
        { level: 'EX Base Complete -> Lv.104/120 Bonus', impact: 'High', summary: 'Base EX ★5 destroys general Earth stages; awakening unlocks endgame Valor Cup scores.' },
      ],
    },
    {
      slug: 'labyrinth-veldora',
      name: 'Labyrinth Veldora',
      rarity: 'EX ★5',
      tier: 'SSS',
      element: 'Dark',
      role: 'Magic · AoE / +230% Dark Buffer',
      shortRole: 'Tier 0 Dark AoE + Buffer',
      weaponOrClass: 'Battle · EX ★5',
      portraitUrl: '/banners/portraits/slime-isekai-memories/labyrinth-veldora.webp',
      summary:
        'Unrivaled SSS Dark Magic AoE titan blending 475% (2.5x) Ult scaling and 100% self Ultimate Manifestation with an insane party-wide +230% Dark ATK boost, +100% Phys/Mag Dmg UP, and 2x Ult->Protector orb conversion + gauge copy.',
      strengths: [
        '+230% Dark ATK & +100% Phys/Mag boost turns any Dark squad into an apex nuking engine.',
        'Self Ultimate Manifestation (100%) + 475% AoE Ult melts Light bosses and waves effortlessly.',
        '2 Ult->Protection soul conversions + gauge copy loop accelerates Berserker Ramiris cleanly.',
      ],
      bestEquipment: [
        { name: 'Dark Magic Labyrinth Gear Set', rank: 'BiS', stats: 'Magic ATK + Dark Output', reason: 'Maximizes both nuke power and conversion uptime.' },
      ],
      gearRecommendation: {
        name: 'Dark Blue-Loop & Manifestation Kit',
        pieces: 'Event/Slime ★6 Dark Set',
        priorityStats: 'ATK > Protection Gauge Gain > Crit Rate',
        note: 'Flagship core of the Labyrinth / Dark Magic AoE team alongside Berserker Ramiris.',
      },
      skillPriority: [
        { name: 'Team +230% Dark ATK & Conversion Skill', priority: 'Lv.10 Immediately', note: 'Core squad engine buff.' },
      ],
      dupePriority: [
        { level: 'EX Base -> High Value Dupes', impact: 'High', summary: 'Worth investing awakening shards as Dark core anchor.' },
      ],
    },
    {
      slug: 'anniv45-guy',
      name: '4.5th Anniv. Guy Crimson',
      rarity: 'EX ★5',
      tier: 'SSS',
      element: 'Earth',
      role: 'Physical · Single-Target / Re-Activation',
      shortRole: 'Tier 0 +222% Omni Buffer',
      weaponOrClass: 'Battle · EX ★5',
      portraitUrl: '/banners/portraits/slime-isekai-memories/anniv45-guy.webp',
      summary:
        'Signature SSS boss-melter pairing an 800% (2x) Single-Target Ult with a massive party-wide +222% All-Element ATK boost (2T) and Battle Skill Re-activation, doubling allies’ critical skill turns.',
      strengths: [
        '+222% All-Element ATK for 2 full turns fits cleanly inside literally every elemental team.',
        'Battle Skill Re-activation lets teammates repeat critical buffs or orbital conversions twice.',
        '800% ST Ult delivers massive solo single-target finisher damage.',
      ],
      bestEquipment: [
        { name: 'Earth Physical Champion Blade', rank: 'BiS', stats: 'Base ATK + Skill Power', reason: 'Matches his 800% single-target finisher.' },
      ],
      gearRecommendation: {
        name: 'Universal Omni-Buffer & Boss Nuker',
        pieces: 'Full Earth ★6 Attacker Loadout',
        priorityStats: 'ATK > Defensive Utility (Stays Alive on Frontline)',
        note: 'Bring him anywhere you need double skill activations plus colossal multi-turn ATK buffs.',
      },
      skillPriority: [
        { name: '+222% All-Element Buff + Skill Re-activation', priority: 'Lv.10 Immediately', note: 'One of the highest-impact support skills in Slime IM.' },
      ],
      dupePriority: [
        { level: 'Lv.100 Utility Complete', impact: 'Standard', summary: '+222% buff and Skill Re-activation function 100% cleanly at base unlock.' },
      ],
    },
    {
      slug: 'anniv4-milim',
      name: '4th Anniv. Milim Nava',
      rarity: '★5 (EX)',
      tier: 'SSS',
      element: 'Water',
      role: 'Physical · Single-Target Nuker',
      shortRole: 'Water ST Burst & Backline Buffer',
      weaponOrClass: 'Battle · EX ★5',
      portraitUrl: '/banners/portraits/slime-isekai-memories/anniv4-milim.webp',
      summary:
        'Lethal SSS Water Physical single-target carry packing a 650% ST Ult (1.5x), self Dragon’s Glare focus, and a rare backline-inclusive +100% ATK & +100% Physical Dmg UP buff.',
      strengths: [
        'Hits all 5 battle units (including Vanguard/Rearguard backline) with +100% ATK & Physical Dmg UP.',
        'Crushing 650% Water ST burst excels on Fire raid bosses alongside Agera and Azure Rain.',
      ],
      bestEquipment: [
        { name: 'Water Physical Bracers / Weapon ★6', rank: 'BiS', stats: 'ATK + Water Output', reason: 'Boosts nuke ceiling against Fire bosses.' },
      ],
      gearRecommendation: {
        name: 'Water ST Raid Finisher',
        pieces: 'Water ★6 Physical Gear + Attack Charm',
        priorityStats: 'ATK > Water Output > Pierce',
        note: 'Pairs naturally with Demon Pirates Water carriers (Agera, Pirate Carrera, Azure Rain).',
      },
      skillPriority: [
        { name: 'Backline-Inclusive +100% ATK & Phys Buff', priority: 'Lv.10 First', note: 'Amplifies whole swap rotation cleanly.' },
      ],
      dupePriority: [
        { level: 'EX Base Solid', impact: 'Medium', summary: 'Strong single-target Water anchor right out of the box.' },
      ],
    },
    {
      slug: 'commander-blanc',
      name: 'Commander Blanc',
      rarity: '★5 (EX)',
      tier: 'SSS',
      element: 'Dark',
      role: 'Physical · AoE Shred & 0-Cost SP Engine',
      shortRole: '-140% Dark Res + 0pt Battery',
      weaponOrClass: 'Battle · EX ★5',
      portraitUrl: '/banners/portraits/slime-isekai-memories/commander-blanc.webp',
      summary:
        'Ultra-efficient SSS Dark AoE enabler delivering +100% Phys/Mag Dmg UP, massive -140% Dark-element resistance shred, and a **0-cost Skill Point boost** alongside +70% Ult orb damage amplification.',
      strengths: [
        '0pt Skill Point boost generates free SP without slowing Protector turn pacing.',
        '-140% Dark resistance down sky-rockets Labyrinth Veldora and Testarossa ceilings.',
        '+70% Secret Skill Orb damage buff makes Orange/Ult-focused loops lethal.',
      ],
      bestEquipment: [
        { name: 'Dark Attacker ★6 Rifle & Armor', rank: 'BiS', stats: 'ATK + Dark Multiplier', reason: 'Scales her 375% AoE Ult.' },
      ],
      gearRecommendation: {
        name: '0-Cost SP & Dark Shred Engine',
        pieces: 'Dark ★6 Physical Set',
        priorityStats: 'ATK > Starting SP Charm',
        note: 'Mandatory staple in both Demon Pirates and Labyrinth Dark AoE teams.',
      },
      skillPriority: [
        { name: '-140% Dark Res Down + +100% Phys/Mag Skill', priority: 'Lv.10 First', note: 'Core multiplier skill.' },
        { name: '0pt SP & Ult Soul +70% Skill', priority: 'Lv.10 Immediately', note: 'Free tempo engine every single clear.' },
      ],
      dupePriority: [
        { level: 'Base Lv.100 Complete', impact: 'High Team Value', summary: 'All shred and 0pt SP engine value activates immediately at base copy.' },
      ],
    },
    {
      slug: 'pirate-carrera',
      name: 'Pirate Carrera',
      rarity: 'EX ★5',
      tier: 'SS',
      rerollTier: 'SS',
      element: 'Space',
      role: 'Physical · AoE / Linked to Glory Enabler',
      shortRole: '#1 Current Banner & Reroll SS',
      weaponOrClass: 'Battle · EX ★5 (Demon Pirates Pt.3)',
      portraitUrl: '/banners/portraits/slime-isekai-memories/pirate-carrera.webp',
      summary:
        'Flagship Demon Pirates Part.3 headliner rated 5★ pull priority and Reroll SS: infinitely stacks +115/+15% weakness exploit for Linked to Glory allies, packs a 0-cost Green/Skill Soul +50% gauge & +100% SP + gauge copy, and grants +100% 3-turn Pierce-Crit rate + -110% resist shred.',
      strengths: [
        'Self-sufficient 3-turn +100% Pierce-Crit buff works anywhere — rare top-priority kit for nearly every account.',
        '0pt Skill boosts Green/Skill Soul gauge & SP +50%/+100% and copies gauge gains across turns.',
        'Infinitely stacks weakness multiplier for Linked to Glory Speed formations.',
      ],
      bestEquipment: [
        { name: 'Space Physical Blade & Demon Pirates Charm', rank: 'BiS', stats: 'ATK + Pierce-Crit Synergy', reason: 'Maximizes Turn 1–3 nuke setup.' },
      ],
      gearRecommendation: {
        name: 'Skill-Orb Loop & Pierce-Crit Setup',
        pieces: 'Space ★6 Physical Gear',
        priorityStats: 'Base ATK > Pierce Power Charm',
        note: 'Grab from Demon Pirates Part.3 after confirming Dec 17 Eminence in Shadow collab news.',
      },
      skillPriority: [
        { name: '0pt Green/Skill Gauge + SP Boost', priority: 'Lv.10 First', note: 'Free orbital engine powering Azure Rain & Plunderer Esprit.' },
        { name: '3-Turn +100% Pierce-Crit & -110% Shred', priority: 'Lv.10 First', note: 'Cornerstone offensive spike.' },
      ],
      dupePriority: [
        { level: 'EX Base Excellent', impact: 'Strong Value', summary: 'Utility buffers work amazingly straight out of Part.3 banner.' },
      ],
    },
    {
      slug: 'plunderer-esprit',
      name: 'Plunderer Esprit',
      rarity: 'EX ★5',
      tier: 'SS',
      rerollTier: 'S',
      element: 'Water',
      role: 'Physical · AoE / Anti-Fire Nuke',
      shortRole: 'Top Anti-Fire AoE Sweeper',
      weaponOrClass: 'Battle · EX ★5 (Demon Pirates Pt.2)',
      portraitUrl: '/banners/portraits/slime-isekai-memories/plunderer-esprit.webp',
      summary:
        'Premier anti-Fire AoE attacker featuring a 475% Ult (2.5x), self +150% anti-Fire damage, party +150% Pierce-Crit power UP, +140% Ult activation damage UP, and +110% ATK UP.',
      strengths: [
        'Combines seamlessly with Pirate Carrera (+100% Pierce-Crit rate) and Azure Rain for massive multi-target Water wipes.',
        'Ideal Valor Cup and Hero’s Cup anti-Fire AoE carry.',
      ],
      bestEquipment: [
        { name: 'Water Physical ★6 Gear', rank: 'BiS', stats: 'ATK + Anti-Fire Damage', reason: 'Maximizes 475% AoE Ult clears.' },
      ],
      gearRecommendation: {
        name: 'Anti-Fire Pierce-Crit AoE Build',
        pieces: 'Water ★6 Physical Loadout',
        priorityStats: 'ATK > Pierce-Crit Strength',
        note: 'Top Reroll S alternative if pulling Demon Pirates banners.',
      },
      skillPriority: [
        { name: 'Party +150% Pierce-Crit Power & +110% ATK', priority: 'Lv.10 First', note: 'Doubles Water AoE burst output.' },
      ],
      dupePriority: [
        { level: 'EX Base Complete', impact: 'Standard', summary: 'Great AoE nuker cleanly out of Pt.2 banner.' },
      ],
    },
    {
      slug: 'agera',
      name: 'Agera',
      rarity: 'EX ★5',
      tier: 'SS',
      rerollTier: 'SS',
      element: 'Water',
      role: 'Physical · ST / Speed 0-Gauge Ult',
      shortRole: '0-Cost ST Water Speed Finisher',
      weaponOrClass: 'Battle · EX ★5 (Demon Pirates Pt.1)',
      portraitUrl: '/banners/portraits/slime-isekai-memories/agera.webp',
      summary:
        'Deadly SS Reroll pick & Water ST finisher firing an 800% anti-Fire Ult (2x) powered by +190% Water ATK UP (2T), **Speed-type 0-gauge Ult launch**, and -130% Ult damage resist down (2T).',
      strengths: [
        '0-gauge Speed Ult capability lets Agera unleash 800% ST bursts without waiting for normal gauge fill.',
        '+190% Water ATK (2T) + -130% Ult resist down shreds Fire single bosses immediately.',
      ],
      bestEquipment: [
        { name: 'Water Physical ★6 Katana', rank: 'BiS', stats: 'ATK + Water Elem Output', reason: 'Boosts 800% ST boss kills.' },
      ],
      gearRecommendation: {
        name: 'Speed 0-Gauge ST Boss Killer',
        pieces: 'Water ★6 Attacker Set',
        priorityStats: 'ATK > Water Output',
        note: 'Featured on Demon Pirates Part.1 alongside SSS Protector Azure Rain.',
      },
      skillPriority: [
        { name: '+190% Water ATK & -130% Ult Resist Down', priority: 'Lv.10 First', note: 'Massive single-target amplifier.' },
      ],
      dupePriority: [
        { level: 'EX Base Viable', impact: 'Standard', summary: '0-gauge Ult mechanic makes him absurdly fast at base level.' },
      ],
    },
    {
      slug: 'crimson-guy',
      name: 'Crimson Overlord Guy',
      rarity: 'EX ★5',
      tier: 'SS',
      element: 'Fire',
      role: 'Physical · AoE / Octagram Enabler',
      shortRole: '1,500% Ult Self-Buff + Re-Activation',
      weaponOrClass: 'Battle · EX ★5',
      portraitUrl: '/banners/portraits/slime-isekai-memories/crimson-guy.webp',
      summary:
        'Explosive SS Octagram Fire AoE anchor who infinitely stacks Octagram weakness exploit and uses 200% Ultimate Manifestation to trigger a staggering **+1,500% Ult activation damage boost** plus Skill Re-activation.',
      strengths: [
        '+1,500% Ult activation buff via 200% Ultimate Manifestation crushes turn-count damage records.',
        'Includes Skill Re-activation & permanent Octagram weakness stacking.',
      ],
      bestEquipment: [
        { name: 'Fire Physical ★6 Gear', rank: 'BiS', stats: 'Base ATK + Fire Output', reason: 'Direct fuel for 1,500% Ult multiplier.' },
      ],
      gearRecommendation: {
        name: 'Octagram Ult Manifestation Nuke',
        pieces: 'Fire ★6 Attacker Set',
        priorityStats: 'ATK > Ult Gauge Gain',
        note: 'Core partner to Blood-Severing Luminous and 4.5th Anniv. Guy Crimson.',
      },
      skillPriority: [
        { name: '200% Ult Manifestation & Re-Activation Kit', priority: 'Lv.10 First', note: 'Enables extreme burst combos.' },
      ],
      dupePriority: [
        { level: 'EX Base Functional', impact: 'Standard', summary: 'Functions cleanly at base Octagram setup.' },
      ],
    },
    {
      slug: 'chronoa',
      name: 'Chronoa',
      rarity: 'EX ★5',
      tier: 'SS',
      element: 'Wind',
      role: 'Magic · ST / Skill Re-Activation & Gauge',
      shortRole: 'Wind Re-Activation & Gale Support',
      weaponOrClass: 'Battle · EX ★5',
      portraitUrl: '/banners/portraits/slime-isekai-memories/chronoa.webp',
      summary:
        'Premier SS Wind Magic ST nuker with 800% Ult (2x), Skill Re-activation, gauge copy, +30% All-Soul gauge, +10% team Ult gauge + Ult orb generation, and +150% Gale damage UP.',
      strengths: [
        'Combines 800% ST Wind Ult firepower with Skill Re-activation and team Ult orb generation.',
        'Multi-soul +30% gauge boost rescues clunky starting orb hands cleanly.',
      ],
      bestEquipment: [
        { name: 'Wind Magic ★6 Weapon & Charm', rank: 'BiS', stats: 'Magic ATK + Wind Mastery', reason: 'Maximizes Wind boss burst.' },
      ],
      gearRecommendation: {
        name: 'Wind Gale & Ult Generator',
        pieces: 'Wind ★6 Magic Gear',
        priorityStats: 'ATK > Wind Affinity',
        note: 'Fits cleanly in Peacekeeper Light/Wind crit squads.',
      },
      skillPriority: [
        { name: 'Re-Activation & +150% Gale Kit', priority: 'Lv.10 First', note: 'Signature tempo + burst combo.' },
      ],
      dupePriority: [
        { level: 'EX Base Complete', impact: 'Standard', summary: 'Supportive orb & re-activation kit triggers cleanly at Lv.100.' },
      ],
    },
    {
      slug: 'granbell',
      name: 'Granbell Rosso',
      rarity: 'EX ★5',
      tier: 'SS',
      element: 'Light',
      role: 'Magic · AoE / +250% Light ATK Engine',
      shortRole: '+250% Light & +222% Phys/Mag Buffer',
      weaponOrClass: 'Battle · EX ★5',
      portraitUrl: '/banners/portraits/slime-isekai-memories/granbell.webp',
      summary:
        'Massive SS Light Magic AoE anchor turning all orbs into Self orbs with AoE/Multi-hit follow-ups, stacking +250% Light ATK, +140% anti-Dark damage, and team +222% Phys/Mag ATK UP (2T).',
      strengths: [
        'Full hand -> Self orb transformation guarantees 6-card send bursts effortlessly.',
        '+250% Light ATK & +222% Phys/Mag ATK (2T) makes Light squads obliterate Dark challenges.',
      ],
      bestEquipment: [
        { name: 'Light Magic ★6 Set', rank: 'BiS', stats: 'Magic ATK + Light Output', reason: 'Capitalizes on 6-card Self-orb burst turns.' },
      ],
      gearRecommendation: {
        name: 'Light Self-Orb AoE Sweeper',
        pieces: 'Light ★6 Magic Gear',
        priorityStats: 'ATK > Light Affinity',
        note: 'Anchor Light AoE carry in Peacekeeper crit & pierce formations.',
      },
      skillPriority: [
        { name: 'All->Self Conversion + +222% Phys/Mag', priority: 'Lv.10 First', note: 'Guarantees explosive nuke turns.' },
      ],
      dupePriority: [
        { level: 'EX Base Excellent', impact: 'Medium', summary: 'Orb conversion & huge +222% buff operate fully at base unlock.' },
      ],
    },
    {
      slug: 'secretary-shion',
      name: 'First Secretary Shion',
      rarity: 'EX ★5',
      tier: 'SS',
      element: 'Light / Omni Utility',
      role: 'Crit Rate +100% & Orange Soul +100%',
      shortRole: '3-Turn Crit + Orange Soul Support',
      weaponOrClass: 'Battle · EX ★5',
      portraitUrl: '/banners/portraits/slime-isekai-memories/secretary-shion.webp',
      summary:
        'Elite SS offensive buffer supplying 3-turn +100% Crit Rate, -100% Crit Resistance Down, Orange/Ult Soul +100% gauge UP, gauge copy, and infinite weakness exploit scaling.',
      strengths: [
        'Guarantees 3 straight turns of critical hits with heavy -100% Crit resistance strip.',
        'Doubles Orange/Ult soul charge rates for ultra-fast EX Ult cycles.',
      ],
      bestEquipment: [
        { name: 'Element-Matched ★6 Attacker/Support Gear', rank: 'BiS', stats: 'ATK + Crit Charm', reason: 'Maintains survivability while feeding 3-turn buffs.' },
      ],
      gearRecommendation: {
        name: 'Guaranteed 3-Turn Crit Buffer',
        pieces: 'Defensive/SP Support Loadout',
        priorityStats: 'HP/DEF for Survival > ATK',
        note: 'Pairs naturally beside Granbell, Chloe, and Diablo Protectors.',
      },
      skillPriority: [
        { name: '3-Turn +100% Crit Rate & -100% Crit Res', priority: 'Lv.10 Immediately', note: 'Massive multiplier for any crit-scaling Ult.' },
      ],
      dupePriority: [
        { level: 'EX Base Complete', impact: 'Support Utility', summary: 'Crit/gauge kit requires zero duplicates.' },
      ],
    },
    {
      slug: 'maid-luminous',
      name: 'Maid Luminous',
      rarity: 'EX ★5',
      tier: 'SS',
      element: 'Earth',
      role: 'ST Nuker · Hard-Earth Shred & Revive',
      shortRole: '800% Earth ST + Resurrection',
      weaponOrClass: 'Battle · EX ★5',
      portraitUrl: '/banners/portraits/slime-isekai-memories/maid-luminous.webp',
      summary:
        'Unique SS Earth unit bringing an 800% (2x) ST Ult, -80% Hard-Earth resistance down, +80% EX Ult power boost (2T), 2 non-Omni->Omni orb conversions, and rare Resurrection sustain insurance.',
      strengths: [
        'Provides Resurrection buff while pumping 800% Earth ST + Hard-Earth debuff.',
        '2 Omni orb conversions stabilize difficult Mirror Trial or Jubilee turn hands.',
      ],
      bestEquipment: [
        { name: 'Earth ★6 Set', rank: 'BiS', stats: 'ATK + Earth Output', reason: 'Boosts ST finisher and Hard-Earth synergy.' },
      ],
      gearRecommendation: {
        name: 'Earth Debuff, Omni & Revive Kit',
        pieces: 'Earth ★6 Battle Gear',
        priorityStats: 'ATK > Survivability',
        note: 'Valuable safety + Earth debuffer in Mirror Trial B4F/B5F clears.',
      },
      skillPriority: [
        { name: '-80% Hard-Earth Shred & +80% EX Ult', priority: 'Lv.10 First', note: 'Maximizes Earth Octagram burst damage.' },
      ],
      dupePriority: [
        { level: 'EX Base Functional', impact: 'Medium', summary: 'Debuff, conversion, and Resurrection work right away.' },
      ],
    },
    {
      slug: 'pure-chloe',
      name: 'Pure Chloe Aubert',
      rarity: 'EX ★5',
      tier: 'SS',
      element: 'Wind / Peacekeeper',
      role: 'Pierce +100% / +100% SP Gain Buffer',
      shortRole: '3-Turn Pierce & SP Engine',
      weaponOrClass: 'Battle · EX ★5',
      portraitUrl: '/banners/portraits/slime-isekai-memories/pure-chloe.webp',
      summary:
        'Top-bracket SS Peacekeepers buffer piling infinite weakness exploit, +100% SP gain UP, gauge copy, permanent -30% Ult resistance down, and 3-turn +100% Pierce Rate + -50% Pierce Res Down.',
      strengths: [
        'Permanent -30% Ult resistance down adds unconditional multi-turn scaling to long fights.',
        '+100% SP gain + 3T guaranteed Pierce lets teammates afford expensive buff combos repeatedly.',
      ],
      bestEquipment: [
        { name: 'Sword King Leon Affinity ★6 Gear', rank: 'BiS', stats: 'HP/ATK + Pierce Charm', reason: 'Synergizes directly with Peacekeepers/Leon.' },
      ],
      gearRecommendation: {
        name: 'Permanent Shred + SP Battery',
        pieces: '★6 Battle Attacker/Buffer Set',
        priorityStats: 'Survival HP > ATK',
        note: 'Core engine of Peacekeepers Light/Wind Crit & Pierce setups.',
      },
      skillPriority: [
        { name: '+100% SP Gain + Permanent Ult Res Down', priority: 'Lv.10 First', note: 'Anchor skill enabling long high-difficulty runs.' },
      ],
      dupePriority: [
        { level: 'EX Base Complete', impact: 'Low Dupes Needed', summary: 'Full Pierce/SP support is online at unlock.' },
      ],
    },
    {
      slug: 'testarossa',
      name: 'Testarossa',
      rarity: 'EX ★5',
      tier: 'SS',
      element: 'Dark',
      role: 'AoE Nuker · Permanent +105% Ult Buff',
      shortRole: 'Primordial White +105% Ult',
      weaponOrClass: 'Battle · EX ★5',
      portraitUrl: '/banners/portraits/slime-isekai-memories/testarossa.webp',
      summary:
        'Regal SS AoE caster unlocking Primordial Lineage: White faction perks, 475% AoE Ult (2.5x), 50% self Fierce Might, and a **permanent +105% Ult activation damage UP** aura.',
      strengths: [
        'Permanent +105% Ult activation power scales indefinitely through Turn 5–10 Mirror Trial bursts.',
        'Pairs seamlessly with Commander Blanc and Labyrinth Veldora.',
      ],
      bestEquipment: [
        { name: 'Dark ★6 Weapon & Armor', rank: 'BiS', stats: 'Magic ATK + Ult Power', reason: 'Maximizes permanent Ult scaling.' },
      ],
      gearRecommendation: {
        name: 'Permanent Ult Ramp Carry',
        pieces: 'Dark ★6 Attacker Set',
        priorityStats: 'ATK > Ult Scaling',
        note: 'Excels in multi-turn endurance battles & Mirror Trials.',
      },
      skillPriority: [
        { name: 'Permanent +105% Ult Power Skill', priority: 'Lv.10 First', note: 'Cast on Turn 1–2 for permanent scaling.' },
      ],
      dupePriority: [
        { level: 'EX Base Solid', impact: 'Medium', summary: 'Permanent +105% aura carries smoothly.' },
      ],
    },
    {
      slug: 'leisure-rain',
      name: 'Leisure Rain',
      rarity: 'EX ★5',
      tier: 'SS',
      element: 'Water',
      role: 'ST Nuker · Primordial Blue & Synergy',
      shortRole: '+50% Perm Synergy + Cost Cut',
      weaponOrClass: 'Battle · EX ★5',
      portraitUrl: '/banners/portraits/slime-isekai-memories/leisure-rain.webp',
      summary:
        'Versatile SS Water single-target specialist providing Primordial Lineage: Blue (50%), permanent +50% Synergy power UP, self skill cost reduction, and Protector gauge boosts.',
      strengths: [
        'Trims her own skill SP costs while supercharging Synergy chains and Protector bar.',
        '800% (2x) ST Ult excels against stubborn single-target bosses.',
      ],
      bestEquipment: [
        { name: 'Water ★6 Weapon', rank: 'BiS', stats: 'ATK + Water Affinity', reason: 'Supports rapid ST Ult cycling.' },
      ],
      gearRecommendation: {
        name: 'Blue Synergy & Protector Fuel',
        pieces: 'Water ★6 Loadout',
        priorityStats: 'ATK > Synergy Charm',
        note: 'Great Primordial / Blue conversion partner.',
      },
      skillPriority: [
        { name: 'Perm +50% Synergy + Protector Gauge', priority: 'Lv.10 First', note: 'Smooths team rotation costs.' },
      ],
      dupePriority: [
        { level: 'EX Base Viable', impact: 'Standard', summary: 'Works smoothly at unlock.' },
      ],
    },
    {
      slug: 'dodomeki',
      name: 'Dodomeki',
      rarity: 'EX ★5',
      tier: 'SS',
      element: 'Space / Speed',
      role: 'Speed Converter & +100% Phys Buffer',
      shortRole: 'Speed->Omni + +50% Ult Gauge',
      weaponOrClass: 'Battle · EX ★5',
      portraitUrl: '/banners/portraits/slime-isekai-memories/dodomeki.webp',
      summary:
        'Backbone SS Speed-faction converter transforming 2 Speed orbs -> Omni, pumping +50% Ult gauge, +100% Physical ATK (3T), and stamping -65% Ult resistance down (3T) with infinite weakness stacking for Speed allies.',
      strengths: [
        'Directly enables Turn-1/2 Speed Ult rotations alongside Agera, Pirate Carrera, and Azure Rain.',
        '3-turn -65% Ult resistance down and +100% Physical ATK stack seamlessly on multi-turn setups.',
      ],
      bestEquipment: [
        { name: 'Speed/Space ★6 Support Kit', rank: 'BiS', stats: 'HP/DEF + Starting SP', reason: 'Keeps Speed engine running smoothly.' },
      ],
      gearRecommendation: {
        name: 'Speed-Faction Omni & Gauge Engine',
        pieces: 'Survival ★6 Set',
        priorityStats: 'SP Gain > Durability',
        note: 'Essential conversion partner inside Speed/Demon Pirates squads.',
      },
      skillPriority: [
        { name: 'Speed->Omni + +50% Ult Gauge Skill', priority: 'Lv.10 First', note: 'Mandatory orbital & gauge engine.' },
      ],
      dupePriority: [
        { level: 'EX Base Complete', impact: 'Low', summary: 'Conversion and 3-turn buff percentages operate fully at Lv.100.' },
      ],
    },
    {
      slug: 'boundary-emils',
      name: 'Boundary Emils',
      rarity: 'EX ★5',
      tier: 'SS',
      element: 'Dark / Charge',
      role: 'Charge Converter & -110% Ult Res Down',
      shortRole: 'Charge->Omni + Magic Amp',
      weaponOrClass: 'Battle · EX ★5',
      portraitUrl: '/banners/portraits/slime-isekai-memories/boundary-emils.webp',
      summary:
        'Core SS Charge-faction enabler converting 2 Charge orbs -> Omni, granting permanent +30% Ult damage UP, +110% Magic ATK UP (1T), and stamping a massive -110% Ult resistance down.',
      strengths: [
        '-110% Ult resistance down supercharges Magic/Charge EX Ults in Mirror Trials.',
        'Charge->Omni orb conversion + infinite weakness exploit empowers Magic burst squads.',
      ],
      bestEquipment: [
        { name: 'Dark/Charge Magic ★6 Set', rank: 'BiS', stats: 'Magic ATK + Durability', reason: 'Maintains buff/debuff consistency.' },
      ],
      gearRecommendation: {
        name: 'Charge-Faction Magic Amp',
        pieces: 'Magic ★6 Battle Gear',
        priorityStats: 'HP/ATK > SP Charm',
        note: 'Top partner for Charge Magic nukers.',
      },
      skillPriority: [
        { name: '-110% Ult Res Down & +110% Magic ATK', priority: 'Lv.10 First', note: 'Explodes final Ult burst damage.' },
      ],
      dupePriority: [
        { level: 'EX Base Complete', impact: 'Low', summary: 'Utility kits activate cleanly at base rarity.' },
      ],
    },
    {
      slug: 'azure-jaune',
      name: 'Azure Sea Jaune',
      rarity: '★5',
      tier: 'SS',
      element: 'Water / Synergy',
      role: 'ST · -120% Synergy Shred & +120% Ult',
      shortRole: '3-Turn +120% Ult/Synergy Debuffer',
      weaponOrClass: 'Battle · ★5',
      portraitUrl: '/banners/portraits/slime-isekai-memories/azure-jaune.webp',
      summary:
        'Compact SS Synergy debuffer bringing permanent Domination (15%), a huge 2-turn -120% Synergy resistance down, and 3-turn +120% Synergy Power + +120% Ult activation power.',
      strengths: [
        '-120% Synergy resist down + +120% Ult boost stacks ruthlessly for speed boss deletes.',
        'Regular ★5 pool availability (650% ST Ult) makes her easy to invest.',
      ],
      bestEquipment: [
        { name: 'Water/Synergy ★6 Gear', rank: 'BiS', stats: 'HP/ATK + Synergy Power', reason: 'Supports multi-turn Synergy chains.' },
      ],
      gearRecommendation: {
        name: 'Synergy Burst Support',
        pieces: 'Durability / ATK Hybrid Set',
        priorityStats: 'Survivability > ATK',
        note: 'Slot into Peacekeeper & Synergy boss-melting teams.',
      },
      skillPriority: [
        { name: '+120% Synergy/Ult Buff & -120% Shred', priority: 'Lv.10 First', note: 'Unlocks lethal 3-turn burst windows.' },
      ],
      dupePriority: [
        { level: 'Lv.100 Support Complete', impact: 'Low', summary: 'Skill percentages work completely without dupes.' },
      ],
    },
    {
      slug: 'sword-king-leon',
      name: 'Sword King Leon Cromwell',
      rarity: 'EX ★5',
      tier: 'S',
      element: 'Earth',
      role: 'Physical · AoE / Chloe Synergy',
      shortRole: '+200% Earth ATK & Omni Converter',
      weaponOrClass: 'Battle · EX ★5',
      portraitUrl: '/banners/portraits/slime-isekai-memories/sword-king-leon.webp',
      summary:
        'Strong S-tier Earth Physical AoE knight offering a 475% AoE Ult (2.5x), non-Omni->Omni orb conversion, +20% Ult gauge & cost reduction for himself and Chloe, plus +200% Earth ATK and +100% Ult power (2T).',
      strengths: [
        'Smooth non-Omni->Omni conversion keeps hands consistent on Earth squads.',
        '+200% Earth ATK (2T) pairs naturally with Pure Chloe, Maid Luminous, and 4.5th Anniv. Guy.',
      ],
      bestEquipment: [
        { name: 'Earth Physical ★6 Greatsword', rank: 'BiS', stats: 'ATK + Earth Output', reason: 'Boosts 2.5x AoE Ult cleaves.' },
      ],
      gearRecommendation: {
        name: 'Earth + Chloe Dual Engine',
        pieces: 'Earth ★6 Physical Gear',
        priorityStats: 'ATK > Earth Output',
        note: 'Ideal partner inside Octagram / Earth-Fire clears.',
      },
      skillPriority: [
        { name: '+200% Earth ATK & +100% Ult Power', priority: 'Lv.10 First', note: 'Core turn-burst buff.' },
      ],
      dupePriority: [
        { level: 'EX Base Functional', impact: 'Medium', summary: 'Clean utility & AoE DPS at unlock.' },
      ],
    },
    {
      slug: 'labyrinth-milim',
      name: 'Labyrinth Milim',
      rarity: 'EX ★5',
      tier: 'S',
      element: 'Dark',
      role: 'Dark Support · All-Res Down & Seeker Stack',
      shortRole: 'Labyrinth Weakness Stacker',
      weaponOrClass: 'Battle · EX ★5',
      portraitUrl: '/banners/portraits/slime-isekai-memories/labyrinth-milim.webp',
      summary:
        'Dedicated Labyrinth Dark partner featuring infinite weakness-exploit stacking for Labyrinth Explorer allies alongside All-Element Resistance Down debuffs for Dark burst teams.',
      strengths: [
        'Infinitely scales Labyrinth Veldora and Berserker Ramiris squads.',
        'All-Res Down elevates total team Ult damage effortlessly.',
      ],
      bestEquipment: [
        { name: 'Dark ★6 Battle Gear', rank: 'BiS', stats: 'ATK + HP', reason: 'Synergizes inside Veldora + Ramiris Dark loops.' },
      ],
      gearRecommendation: {
        name: 'Labyrinth Synergy Stacker',
        pieces: 'Dark ★6 Loadout',
        priorityStats: 'HP/DEF > ATK',
        note: 'Keep on frontline alongside Labyrinth Veldora.',
      },
      skillPriority: [
        { name: 'All-Res Down & Labyrinth Stack', priority: 'Lv.10 First', note: 'Core damage amp.' },
      ],
      dupePriority: [
        { level: 'EX Base Complete', impact: 'Low', summary: 'Stacking synergy works identically.' },
      ],
    },
    {
      slug: 'phantom-elmesia',
      name: 'Phantom Elmesia',
      rarity: 'EX ★5',
      tier: 'S',
      element: 'Dark',
      role: 'Magic · ST / Team ATK & Crit Power',
      shortRole: 'Dark Single-Target Burst',
      weaponOrClass: 'Battle · EX ★5',
      portraitUrl: '/banners/portraits/slime-isekai-memories/phantom-elmesia.webp',
      summary:
        'High-precision S-tier Dark Magic ST carry boosting party ATK + Critical Power cleanly while pairing directly with Labyrinth Veldora and Commander Blanc against Light raid bosses.',
      strengths: [
        'Strong single-target Magic multiplier complements Labyrinth Veldora’s AoE.',
        'Boosts party Crit Power and ATK cleanly.',
      ],
      bestEquipment: [
        { name: 'Dark Magic ★6 Equipment', rank: 'BiS', stats: 'Magic ATK + Dark Output', reason: 'Scales Light-boss execution.' },
      ],
      gearRecommendation: {
        name: 'Dark ST Boss Finisher',
        pieces: 'Dark ★6 Magic Set',
        priorityStats: 'ATK > Crit Power',
        note: 'Round out Labyrinth Dark teams cleanly for single-boss floors.',
      },
      skillPriority: [
        { name: 'Team ATK/Crit Power Buff', priority: 'Lv.10 First', note: 'Boosts Veldora & self ST turns.' },
      ],
      dupePriority: [
        { level: 'EX Base Functional', impact: 'Medium', summary: 'Strong at Lv.100.' },
      ],
    },
    {
      slug: 'azure-rain',
      name: 'Azure Rain (Protector)',
      rarity: 'EX ★5 (Protector)',
      tier: 'SSS',
      element: 'Water · Protector',
      role: 'All -> Green + 2 Omni · +100 Cost Cap',
      shortRole: 'Tier 0 Speed Protector',
      weaponOrClass: 'Protector · EX ★5 (Demon Pirates Pt.1)',
      portraitUrl: '/banners/portraits/slime-isekai-memories/azure-rain.webp',
      summary:
        'Premier SSS Speed Protector from Demon Pirates Part.1 converting full hands into Green + 2 Omni souls while granting +175% Phys/Mag ATK, -75% Azure Water res down, +100% SP gain, and a huge **+100 max skill cost cap boost**.',
      strengths: [
        'Full hand -> Green + 2 Omni loops Pirate Carrera, Plunderer Esprit, and Agera endlessly.',
        '+100 initial max Skill Cost Cap lets players stack ultra-expensive multi-buff burst turns.',
        '+175% Phys/Mag ATK & +100% SP gain make her one of the top general Protectors in 2026.',
      ],
      bestEquipment: [
        { name: 'Water/Speed ★6 Protector Talisman', rank: 'BiS', stats: 'HP + Starting Protection Gauge', reason: 'Triggers first Protector conversion turn earlier.' },
      ],
      gearRecommendation: {
        name: 'Speed Skill-Orb Cycle Protector',
        pieces: 'Water ★6 Protector Gear',
        priorityStats: 'Protection Gauge Tempo > HP/ATK',
        note: 'Highest-impact Protector pull currently active on Demon Pirates Part.1.',
      },
      skillPriority: [
        { name: 'Protector Skill (Green+Omni + +100 Cost Cap)', priority: 'Max First', note: 'Resets orbital Tempo and caps SP bursts.' },
      ],
      dupePriority: [
        { level: 'EX Base Game-Changer', impact: 'High Utility', summary: 'Crucial single copy (Protectors only have 1% pool rate).' },
      ],
    },
    {
      slug: 'berserker-ramiris',
      name: 'Berserker Ramiris (Protector)',
      rarity: 'EX ★5 (Protector)',
      tier: 'SSS',
      element: 'Dark · Protector',
      role: 'All -> Blue + 2 Omni · +20% Demon Lord Haki',
      shortRole: 'Tier 0 Blue-Orb Protector',
      weaponOrClass: 'Protector · EX ★5',
      portraitUrl: '/banners/portraits/slime-isekai-memories/berserker-ramiris.webp',
      summary:
        'Iconic SSS Labyrinth Protector converting full hands into Blue Protection orbs + 2 Omni, granting permanent +20% Demon Lord Haki, +100% SP gain, and continuous skill cost cap scaling alongside Labyrinth Veldora.',
      strengths: [
        'Enables nonstop turn-after-turn Blue Protection loops + stacking permanent buffs.',
        'Ideal partner for Labyrinth Veldora + Labyrinth Milim.',
      ],
      bestEquipment: [
        { name: 'Dark ★6 Protector Gear', rank: 'BiS', stats: 'HP + Blue Gauge Start', reason: 'Speeds Turn-1–2 Blue loop kickoff.' },
      ],
      gearRecommendation: {
        name: 'Blue Infinite Endurance Loop',
        pieces: 'Dark ★6 Protector Kit',
        priorityStats: 'HP Pool > Protection Gain',
        note: 'Defines the strongest Blue-orb Dark team in the game.',
      },
      skillPriority: [
        { name: 'Blue+Omni Conversion & Demon Lord Haki', priority: 'Max First', note: 'Core loop engine.' },
      ],
      dupePriority: [
        { level: 'EX Base Functional', impact: 'Standard', summary: 'Single copy runs the whole infinite Blue engine.' },
      ],
    },
    {
      slug: 'anniv45-velzard',
      name: '4.5th Anniv. Velzard (Protector)',
      rarity: 'EX ★5 (Protector)',
      tier: 'SSS',
      element: 'Universal · Protector',
      role: 'Debuff Immunity · +50% All-Gauge · +80% All-Elem',
      shortRole: 'Tier 0 Universal Protector',
      weaponOrClass: 'Protector · EX ★5',
      portraitUrl: '/banners/portraits/slime-isekai-memories/anniv45-velzard.webp',
      summary:
        'Universal SSS Anniversary Protector converting any hand into debuff-immune random orbs while feeding +50% all-soul gauge UP and +80% All-Element Dmg UP — slotting into Fire, Earth, Dark, Light, or Water teams indiscriminately.',
      strengths: [
        'Debuff-immune orb conversions defeat annoying Mirror Trial / boss orb-lock mechanics.',
        '+80% All-Element & +50% all-gauge works with every roster archetype.',
      ],
      bestEquipment: [
        { name: 'Universal High-Stat ★6 Protector Kit', rank: 'BiS', stats: 'ATK + HP', reason: 'Elevates front-team bulk across all elements.' },
      ],
      gearRecommendation: {
        name: 'All-Element Immune Protector',
        pieces: 'Universal ★6 Protector Gear',
        priorityStats: 'HP > Starting Protection Gauge',
        note: 'Most flexible universal Protector for multi-element Octagram squads.',
      },
      skillPriority: [
        { name: 'Protector All-Elem & Immune Conversion', priority: 'Max First', note: 'Universal teamwide multiplier.' },
      ],
      dupePriority: [
        { level: 'EX Base Complete', impact: 'Standard', summary: 'Full debuff immunity triggers cleanly at base copy.' },
      ],
    },
    {
      slug: 'sao-rimuru',
      name: 'SAO Rimuru (Protector)',
      rarity: 'EX ★5 (Protector)',
      tier: 'SSS',
      element: 'Universal / Blue · Protector',
      role: 'All -> Blue + 2 Omni · Perm +20% ATK · +100% Dmg',
      shortRole: 'Universal Blue-Orb Protector',
      weaponOrClass: 'Protector · EX ★5 (Collab)',
      portraitUrl: '/banners/portraits/slime-isekai-memories/sao-rimuru.webp',
      summary:
        'Universal SSS Protector turning all orbs to Blue + 2 Omni while stacking permanent +20% ATK and +100% Phys/Mag Dmg UP, letting mixed Peacekeeper / Light / Wind attackers ramp reliably.',
      strengths: [
        'Element-agnostic +20% stacking ATK + +100% Phys/Mag Dmg UP carries mixed Crit squads.',
        '2 Omni + Blue conversion accelerates multi-turn SP accumulation.',
      ],
      bestEquipment: [
        { name: 'Universal ★6 Protector Talisman', rank: 'BiS', stats: 'ATK + Protection Gain', reason: 'Keeps Blue loop tempo silky smooth.' },
      ],
      gearRecommendation: {
        name: 'Mixed Blue-Loop Peacekeepers Kit',
        pieces: 'Universal ★6 Protector Loadout',
        priorityStats: 'SP/Protection Gauge Tempo',
        note: 'Flexible Blue-orb anchor for Granbell, Chloe, and Chronoa.',
      },
      skillPriority: [
        { name: 'Blue+Omni Conversion & Stacking ATK', priority: 'Max First', note: 'Mandatory core.' },
      ],
      dupePriority: [
        { level: 'EX Base Complete', impact: 'Collab Limited', summary: 'Works completely at unlock.' },
      ],
    },
  ],
  teams: [
    {
      id: 'slime-demon-pirates-speed',
      name: 'Demon Pirates Speed / Anti-Fire ("Linked to Glory" Green-Loop)',
      metaLabel: 'Tier 0 Current Meta · 1 Protector + 5 Battle',
      summary:
        'Protector Azure Rain (+100 cost cap + All->Green/Omni 2) fuels Pirate Carrera’s 0pt Green/SP battery and 3-turn Pierce-Crit, letting Plunderer Esprit (AoE) and Agera (0-gauge Speed ST) shred Fire stages backed by Dodomeki and Commander Blanc.',
      memberSlugs: ['azure-rain', 'pirate-carrera', 'plunderer-esprit', 'agera', 'dodomeki', 'commander-blanc'],
      substituteSlug: 'anniv4-milim',
      substituteNote:
        'Swap Commander Blanc for 4th Anniv. Milim (+100% backline-inclusive Water/Phys buff) against pure Fire raid bosses.',
    },
    {
      id: 'slime-labyrinth-dark-aoe',
      name: 'Labyrinth Dark Magic Blue-Loop Burst Squad',
      metaLabel: 'Dark Meta · Infinite Blue Protection Cycle',
      summary:
        'Protector Berserker Ramiris loops Blue + Omni orbs cleanly with Labyrinth Veldora (+230% Dark ATK & Ult->Protector copy), while Labyrinth Milim, Phantom Elmesia, Commander Blanc (-140% Dark Res Down), and Testarossa (+105% perm Ult) shatter Light bosses.',
      memberSlugs: ['berserker-ramiris', 'labyrinth-veldora', 'labyrinth-milim', 'phantom-elmesia', 'commander-blanc', 'testarossa'],
      substituteSlug: 'azure-rain',
      substituteNote:
        'Sub Secretary Diablo Protector for Berserker Ramiris when running instant Turn-3 Secret Skill nuke rotations.',
    },
    {
      id: 'slime-octagram-earth-fire',
      name: 'Octagram Earth / Fire Boss Deletion Squad',
      metaLabel: 'Mirror Trials · Universal All-Element + Re-Activation',
      summary:
        'Protector 4.5th Anniv. Velzard prevents irritating boss orb-debuffs while 4.5th Anniv. Guy Crimson (+222% All-Element ATK + Skill Re-activation) double-activates Blood-Severing Luminous, Crimson Overlord Guy, Sword King Leon, and Maid Luminous (with Resurrection insurance).',
      memberSlugs: ['anniv45-velzard', 'anniv45-guy', 'blood-luminous', 'crimson-guy', 'sword-king-leon', 'maid-luminous'],
      substituteSlug: 'pirate-carrera',
      substituteNote:
        'Mix in Pirate Carrera whenever Pierce-Crit buffs help overcome high-DEF Earth/Fire boss thresholds.',
    },
    {
      id: 'slime-peacekeepers-light-wind',
      name: 'Peacekeepers Light-Wind Crit & Pierce Squad',
      metaLabel: 'Crit + Pierce · Mixed Elemental Ramp',
      summary:
        'Protector SAO Rimuru feeds Granbell (+250% Light ATK / 6-orb Self-conversion), Pure Chloe (+100% SP & 3T Pierce), Chronoa (Wind Re-activation), First Secretary Shion (3T +100% Crit), and Azure Sea Jaune (-120% Synergy Shred).',
      memberSlugs: ['sao-rimuru', 'granbell', 'pure-chloe', 'chronoa', 'secretary-shion', 'azure-jaune'],
      substituteSlug: 'testarossa',
      substituteNote:
        'Slot Testarossa over Jaune on multi-target Mirror Trial floors for permanent +105% Ult power scaling.',
    },
  ],
  codes: [
    {
      code: 'escapefromdungeon',
      status: 'Active',
      rewards: 'Rimuru-Float Food Item ×30',
      deadline: 'Active Until Mar 22, 2027 23:59',
      platformNote: 'Official Slime Web Store -> Promo Code Input',
    },
    {
      code: 'M5Q1C8VT',
      status: 'Active',
      rewards: 'Benimaru & Souei Alliance Stamp',
      deadline: 'Active Until Feb 27, 2027 23:59',
      platformNote: 'Official Slime Web Store -> Promo Code Input',
    },
    {
      code: 'leon',
      status: 'Active',
      rewards: 'Linked Quest Key (Ep.24 Unlock — also try leoncromwell)',
      deadline: 'Ongoing Keyword Code',
      platformNote: 'In-Game Home Left Menu (9-dot icon) -> Code Input',
    },
    {
      code: 'sariel',
      status: 'Active',
      rewards: 'Linked Quest Key (Ep.23 Unlock)',
      deadline: 'Ongoing Keyword Code',
      platformNote: 'In-Game Home Left Menu (9-dot icon) -> Code Input',
    },
    {
      code: 'charys',
      status: 'Active',
      rewards: 'Linked Quest Key (Ep.22 Unlock)',
      deadline: 'Ongoing Keyword Code',
      platformNote: 'In-Game Home Left Menu (9-dot icon) -> Code Input',
    },
    {
      code: 'shizueizawa',
      status: 'Active',
      rewards: 'Linked Quest Key (Ep.21 — alternate spelling: shizue / shizu)',
      deadline: 'Ongoing Keyword Code',
      platformNote: 'In-Game Home Left Menu (9-dot icon) -> Code Input',
    },
    {
      code: 'chronoa',
      status: 'Active',
      rewards: 'Linked Quest Key (Ep.20 Unlock)',
      deadline: 'Ongoing Keyword Code',
      platformNote: 'In-Game Home Left Menu (9-dot icon) -> Code Input',
    },
    {
      code: 'testarossa',
      status: 'Active',
      rewards: 'Linked Quest Key (Ep.17 Unlock)',
      deadline: 'Ongoing Keyword Code',
      platformNote: 'In-Game Home Left Menu (9-dot icon) -> Code Input',
    },
    {
      code: 'blanc',
      status: 'Active',
      rewards: 'Tempest Blue ×3 Town/Bond Bonus Item',
      deadline: 'Ongoing Keyword Code',
      platformNote: 'In-Game Home Left Menu (9-dot icon) -> Code Input',
    },
    {
      code: 'diablo',
      status: 'Active',
      rewards: 'Shion’s Special Cooking Bond Food (also try noir / ifrit)',
      deadline: 'Ongoing Keyword Code',
      platformNote: 'In-Game Home Left Menu (9-dot icon) -> Code Input',
    },
    {
      code: 'goldskull',
      status: 'Active',
      rewards: 'Protein Meat Flavor ×2 (also try mauvetitan / scarlet / bluedeath)',
      deadline: 'Ongoing Keyword Code',
      platformNote: 'In-Game Home Left Menu (9-dot icon) -> Code Input',
    },
    {
      code: 'raphael',
      status: 'Active',
      rewards: 'Linked Quest Key (Ep.9 — plus shion / souei / gabiru / kaijin / takoyaki)',
      deadline: 'Ongoing Keyword Code',
      platformNote: 'In-Game Home Left Menu (9-dot icon) -> Code Input',
    },
  ],
  codesIntroNote:
    'Slime: Isekai Memories supports two code channels: Official Web Store Promo Codes (escapefromdungeon, M5Q1C8VT) and 48+ ongoing in-game keyword phrases (Ep.1–24 Linked Quest Keys + food items such as blanc, goldskull, scarlett, diablo, raphael, shion, souei).',
  redeemSteps: [
    'In-Game Keyword Phrases (48+ Active): Tap the 9-dot Menu icon on the left side of the Town/Home screen -> select Code Input -> type lowercase keywords (e.g., leon, sariel, blanc, raphael, goldskull).',
    'Official Web Store Promo Codes (escapefromdungeon, M5Q1C8VT): Sign in to your bound Bandai Namco ID on the official Slime Web Store.',
    'Click Promo Code Input in the top-right Web Store navigation, enter the exact case-sensitive code, and collect rewards from your in-game Gift Box.',
  ],
  faqs: [
    {
      q: 'How fast is rerolling in Slime: Isekai Memories, and do I have to reinstall?',
      a: 'First reroll runs take ~10 minutes, and repeat runs take ~5 minutes with Tutorial Skip enabled. You never need to uninstall the app: tap the bottom-left Menu icon on the title screen and select Delete Game Data.',
    },
    {
      q: 'Why can’t I get a ★5 Protector in the tutorial 10-pull?',
      a: 'The opening Beginner Tutorial summon only drops ★5 Battle units (0% Protector pool). Always claim your post-tutorial Bingo/Gift Box Magicrystals & tickets to hunt a ★5 Protector (1% rate) + ★5 Battle partner before keeping an account.',
    },
    {
      q: 'Should I pull on the Demon Pirates banners or save for the Dec 17 collab?',
      a: 'Demon Pirates Part.3 (Pirate Carrera, active until Jan 11, 2027) is rated 5★ for her 3-turn Pierce-Crit and 0pt Skill Soul buffs, and Part.1 offers SSS Protector Azure Rain — hold Magicrystals until the Dec 17, 2026 The Eminence in Shadow collaboration reveal before deciding.',
    },
  ],
};
