import type { GachaWikiDataset } from '@/domain/gacha-wiki';

export const FATE_GRAND_ORDER_DATASET: GachaWikiDataset = {
  game: {
    slug: 'fate-grand-order',
    name: 'Fate/Grand Order',
    shortName: 'FGO',
    alternateNames: ['Fate/Grand Order', 'FGO'],
    publisher: 'Aniplex / LASENGLE',
    genre: ['Command Card RPG', 'Turn-Based RPG', 'Story RPG'],
    platforms: ['iOS', 'Android'],
    patchLabel: 'Jan 1, 2027 · New Year 2027 (Aozaki Touko & 56-Pool GSSR)',
    updatedAt: 'Jan 1, 2027',
    iconUrl: '/banners/games/fate-grand-order-icon.webp',
    bannerUrl: '/banners/games/fate-grand-order-hero.webp',
    cardBannerUrl: '/banners/menu/fate-grand-order/tier-list.webp',
    accentHex: '#2563eb',
    activePillClass: 'border-amber-300/80 bg-[#1d4ed8]',
    unitPluralLabel: 'Servants',
    unitSingularLabel: 'Servant',
    elementLabel: 'Class',
    roleLabel: 'NP Card Type',
    weaponLabel: 'Availability',
    hubIntro:
      'Complete English strategy wiki for Fate/Grand Order (updated Jan 1, 2027 · New Year 2027 Campaign Live). Covers the farming-weighted 90++ SSS/S/A Servant Tier List led by U-Olga Marie, Koyanskaya of Light, Oberon, and Lord Logres, active New Year 2027 Pickup featuring limited ★5 Caster Aozaki Touko (first-ever New Year Caster!), the 56-pool Gender × NP Type GSSR (up to 2 pulls), the 1-time Unsummoned ★5 Guaranteed GSSR, and full 330-pull pity rules.',
    footerNote: 'Fate/Grand Order Strategy Wiki, Servant Tier List & System Loop Comps.',
  },
  menuBanners: [
    {
      key: 'tier-list',
      label: 'Servant Tier List',
      href: '/fate-grand-order/tier-list',
      imageUrl: '/banners/menu/fate-grand-order/tier-list.webp',
    },
    {
      key: 'reroll',
      label: 'Reroll & Gacha',
      href: '/fate-grand-order/reroll',
      imageUrl: '/banners/menu/fate-grand-order/reroll.webp',
    },
    {
      key: 'characters',
      label: 'All Servants',
      href: '/fate-grand-order/characters',
      imageUrl: '/banners/menu/fate-grand-order/characters.webp',
    },
    {
      key: 'teams',
      label: 'Best Teams',
      href: '/fate-grand-order/teams',
      imageUrl: '/banners/menu/fate-grand-order/teams.webp',
    },
    {
      key: 'codes',
      label: 'Rewards & Selectors',
      href: '/fate-grand-order/codes',
      imageUrl: '/banners/menu/fate-grand-order/codes.webp',
    },
  ],
  gachaBanners: [
    {
      id: 'fgo-ny27-touko',
      title: 'New Year 2027 Pickup: Aozaki Touko (★5 Limited Caster)',
      period: 'Jan 1 – Jan 15, 2027 · 12:59 JST',
      priority: 'S',
      bannerUrl: '/banners/gacha/fate-grand-order/winter-camp.webp',
      summary:
        'First-ever Caster headliner for an FGO New Year banner! AoE Arts NP "Garan-no-Dou (Unframed Scarlet)" carries Sky-attribute Special Attack (OC) and adds AoE Buff Removal, NP Drain (+self NP), DEF Down, and Crit Stars while in Dark Deception state. S1 (Puppeteer EX) switches her NP card type to match a chosen ally (3T) + ATK Up/OC+2; S2 (Offensive Puppet A) grants target ally Q/A/B Up + Crit DMG + 30% NP charge; S3 (Bottomless Universe EX) enables 0% NP gauge firing or party NP support. Features new NY CEs (★5 Yakuyoke no Isshi, ★4 Akiruru Toshi no Kochira kara, ★3 Kohitsutachi no Chinmoku).',
      featuredNames: ['Aozaki Touko (Caster)'],
    },
    {
      id: 'fgo-ny27-gssr-56',
      title: 'New Year 2027 GSSR — 56 Pools (Gender × NP Type · Max 2 Pulls)',
      period: 'Jan 1 – Jan 15, 2027 · 12:59 JST',
      priority: 'SS',
      bannerUrl: '/banners/gacha/fate-grand-order/jeanne-atalante.webp',
      summary:
        '15 Paid Saint Quartz per 11-roll (+1 bonus Holy Grail each). Split into 56 tightly focused pools of just 3–4 limited ★5 Servants by Gender (Red/White) × NP Effect (AoE / Single Target / Support). You may pull up to 2 different pools (cannot pick the exact same pool twice).',
      featuredNames: ['56 Limited Pools', '+1 Holy Grail'],
    },
    {
      id: 'fgo-ny27-unsummoned-gssr',
      title: '2027 "First Time" ★5 Unsummoned Guaranteed GSSR (1 Pull)',
      period: 'Jan 1 – Jan 15, 2027 · 12:59 JST',
      priority: 'SS',
      bannerUrl: '/banners/gacha/fate-grand-order/christmas-2026.webp',
      summary:
        '15 Paid Saint Quartz, strictly 1 time per Master (+1 bonus Holy Grail). Guarantees 1 ★5 Servant you have never summoned before from the Permanent, Story-Locked, and Limited pool released through 2026. Excludes Space Ereshkigal, Sodom’s Beast/Draco, U-Olga Marie, and new Aozaki Touko.',
      featuredNames: ['Guaranteed New ★5', '+1 Holy Grail'],
    },
  ],
  rerollSummary:
    'Rerolling in Fate/Grand Order takes ~30 minutes per cycle with an uninstall/reinstall and 0.8% featured ★5 odds, so extensive ★5 rerolling is only advised when a top Limited unit like U-Olga Marie, Lord Logres, or Koyanskaya of Light is actively on pickup. Most new Masters should simply grab The Imaginary Element (or Kaleidoscope) in the Tutorial 10-roll, clear Fuyuki, and pick Zhuge Liang from the free ★5 Servant Selector.',
  rerollPoints: [
    {
      highlight: 'Tutorial 10-Roll Target',
      text: 'The opening Tutorial 10-summon cannot drop ★5 Servants. Target starter NP charge Craft Essences such as The Imaginary Element (or Winter Crystal / ★5 Kaleidoscope when rolling banner pools).',
    },
    {
      highlight: 'Best Accounts to Stop Immediately',
      text: 'Stop as soon as you pull an active top pickup ★5 (U-Olga Marie, Lord Logres, Koyanskaya of Light, Castoria, Oberon, or Morgan) OR either Kaleidoscope / The Black Grail.',
    },
    {
      highlight: 'Free ★5 Selector & Start Dash',
      text: 'Clear Singularity F (Fuyuki) to unlock the permanent Special Summon ticket (select Zhuge Liang for universal 50% NP charging). Players can also use the 12 Paid SQ Start Dash Guaranteed Summon within 30 days.',
    },
  ],
  pityHeaders: ['Summon System / Guarantee', '★5 Servant Rate', 'Featured Single PU', 'Pity Ceiling & Carryover'],
  pityRows: [
    ['Limited & Story Pickup Banners', '1.0% total ★5 Servant', '0.8% Featured ★5', 'Guaranteed on pull #330 (= 300 SQ/tickets spent = 900 SQ with +1 bonus per 10x)'],
    ['Guaranteed Summon Reset Rules', 'Repeat-Eligible (Post-9th Anniv)', 'Applies every 330 pulls', 'Resets immediately if featured ★5 drops early; zero carryover across banners or daily rotations'],
    ['Other Pool Rates', '★4 Servant: 3.0% · ★3: 40.0%', '★5 CE: 4.0% · ★4 CE: 12.0%', 'Tutorial roll excludes ★5 Servants; clear Fuyuki to claim free Permanent ★5 Servant Selector'],
  ],
  units: [
    {
      slug: 'u-olga-marie',
      name: 'U-Olga Marie',
      rarity: '★5 (Limited)',
      tier: 'SSS',
      rerollTier: 'SS',
      element: 'Beast',
      role: 'Buster AoE · Multi-Core Omni',
      shortRole: 'Omni-Role Anchor',
      weaponOrClass: 'Limited · Part 2 Finale',
      portraitUrl: '/banners/portraits/fate-grand-order/u-olga-marie.webp',
      summary:
        'Unmatched SSS omni-carry who covers Wave 1 clearing, massive party buffs, critical buster setups, and high-difficulty blitzing singlehandedly — delivering top results even at NP1.',
      strengths: [
        'Compressed utility handles both Wave 1/2 multi-core farming and high-difficulty speed clears.',
        'Massive party-wide attack, NP gain, and star generation elevate co-DPS units in 90++ 6-CE teams.',
        'High baseline multipliers make her one of the strongest NP1 investments in the entire roster.',
      ],
      bestEquipment: [
        { name: 'The Black Grail', rank: 'BiS', stats: 'NP Damage +60% (MLB +80%)', reason: 'Maximizes wave-clearing and boss blitz ceiling.' },
        { name: 'Cranking / Aerial Drive', rank: 'Alt', stats: 'Starting NP 50% + Buster/NP', reason: 'Enables effortless Turn-1 NP launch with support batteries.' },
      ],
      gearRecommendation: {
        name: 'Buster NP Ceiling & Multi-Core CE Setup',
        pieces: 'Event Bonus CE (90++) or Black Grail',
        priorityStats: 'Pure ATK Craft Essences > NP Damage > Buster Performance',
        note: 'Pair with Koyanskaya of Light or Lord Logres in multi-attacker 90++ compositions for flexible 3-turn clears.',
      },
      skillPriority: [
        { name: 'NP Charge & Party Offensive Buffs', priority: 'Max First', note: 'Unlock 10/10/10 + Append 2 (Mana Loading) first.' },
        { name: 'Self Buster / Star Utility', priority: 'High', note: 'Guarantees Turn-1 crit consistency.' },
      ],
      dupePriority: [
        { level: 'NP1 Baseline -> NP2 Sweet Spot', impact: 'High', summary: 'Works superbly at NP1; NP2+ unlocks comfortable 90++ neutral wave thresholds.' },
      ],
    },
    {
      slug: 'lord-logres',
      name: 'Lord Logres',
      rarity: '★5 (Limited)',
      tier: 'S',
      rerollTier: 'SS',
      element: 'Saber',
      role: 'Buster AoE · Support Buffer',
      shortRole: 'CD-Reduce Saber Core',
      weaponOrClass: 'Limited · Saber',
      portraitUrl: '/banners/portraits/fate-grand-order/lord-logres.webp',
      summary:
        'Premier S-tier Buster AoE Saber bringing party skill cooldown reduction, instant 50 critical stars, and Overcharge + NP buffs — heavily deployed across both 90++ nodes and challenge quests.',
      strengths: [
        'Party cooldown acceleration unlocks repeat skill activations on aggressive multi-core teams.',
        'Instant 50 critical stars guarantee lethal face-card follow-ups cleanly without external generators.',
        'Simultaneous Wave clear + Overcharge boost pairs naturally with Oberon and U-Olga Marie.',
      ],
      bestEquipment: [
        { name: 'The Black Grail', rank: 'BiS', stats: 'Pure ATK + NP Damage +60–80%', reason: 'Explodes Wave 2/3 NP scaling when paired with 50% event chargers.' },
        { name: 'Kaleidoscope / Traces of Christmases Past', rank: 'Core', stats: 'Starting NP Charge', reason: 'Fast Turn-1 setups during non-CE-locked quests.' },
      ],
      gearRecommendation: {
        name: 'Pure ATK Buster / NP Damage Setup',
        pieces: 'Level 100 ATK CE + Append 2',
        priorityStats: 'NP Damage > Buster Up > Cooldown Alignment',
        note: 'Unlock Append 2 Mana Loading immediately so CD reduction and 20% starting gauge line up seamlessly.',
      },
      skillPriority: [
        { name: 'Cooldown Reduction & Gauge Skill', priority: 'Max First', note: 'Defines multi-core system consistency.' },
        { name: '50-Star Burst & Buster Up', priority: 'High', note: 'Secures guaranteed crits on irregular enemy waves.' },
      ],
      dupePriority: [
        { level: 'NP1 Support / NP2 Main Clearer', impact: 'Medium-High', summary: 'NP1 already enables party CD manipulation and star drops; NP2 improves Wave 2/3 damage.' },
      ],
    },
    {
      slug: 'nemo-noah',
      name: 'Nemo / Noah',
      rarity: '★5 (Limited)',
      tier: 'S',
      element: 'Rider',
      role: 'Arts AoE',
      shortRole: '90++ Arts Rider',
      weaponOrClass: 'Limited · Rider',
      portraitUrl: '/banners/portraits/fate-grand-order/nemo-noah.webp',
      summary:
        'Standout S-rank Arts AoE Rider excelling in 90++ event farming and multi-wave raid nodes alongside Castoria systems.',
      strengths: [
        'Smooth Arts AoE NP refund enables comfortable 6-CE farming setups.',
        'Strong utility against Caster/mixed event waves.',
      ],
      bestEquipment: [
        { name: 'The Black Grail / Ocean Flyer', rank: 'BiS', stats: 'NP Damage + Arts Up', reason: 'Boosts Arts wave-clear thresholds.' },
      ],
      gearRecommendation: {
        name: 'Arts Loop / Event Damage CE',
        pieces: 'Event Damage CE or Black Grail',
        priorityStats: 'NP Gain > Arts Performance > NP Damage',
        note: 'Run alongside Altria Caster and Oberon on Caster-heavy 90++ nodes.',
      },
      skillPriority: [
        { name: 'NP Charge & Arts Buffs', priority: 'Max First', note: 'Required for 3-turn NP reload thresholds.' },
      ],
      dupePriority: [
        { level: 'NP2+ for 90++ Comfort', impact: 'Medium', summary: 'Higher NP levels raise refund margins on low-HP Assassin/Caster waves.' },
      ],
    },
    {
      slug: 'summer-lilith',
      name: 'Summer Lilith',
      rarity: '★5 (Limited)',
      tier: 'S',
      element: 'Rider',
      role: 'Quick AoE',
      shortRole: 'High-Speed Quick Rider',
      weaponOrClass: 'Limited · Summer',
      portraitUrl: '/banners/portraits/fate-grand-order/summer-lilith.webp',
      summary:
        'Top S-tier Quick AoE Rider tuned for crisp 90++ event wave clearing and high star-generation Quick bursts.',
      strengths: [
        'Fast Quick AoE clearing paired with strong crit star generation.',
        'Reliable damage coverage across Caster farming nodes.',
      ],
      bestEquipment: [
        { name: 'Traces of Christmases Past', rank: 'BiS', stats: 'Starting NP + Quick/NP Gain', reason: 'Smooths Turn-1 Quick looping.' },
      ],
      gearRecommendation: {
        name: 'Quick Performance + Starting Gauge',
        pieces: 'Pure ATK 50% Charge CE or Event Bonus',
        priorityStats: 'Quick Up > NP Damage > Critical Strength',
        note: 'Best backed by Summer Skadi / Skadi + Oberon.',
      },
      skillPriority: [
        { name: 'NP Battery & Quick/ATK Up', priority: 'Max First', note: 'Max battery levels before testing 3-turn loops.' },
      ],
      dupePriority: [
        { level: 'NP2 Target', impact: 'Medium', summary: 'Quick AoE carries appreciate NP2 for neutral 90++ waves.' },
      ],
    },
    {
      slug: 'tamamo-aria',
      name: 'Tamamo Aria',
      rarity: '★5 (Limited)',
      tier: 'S',
      element: 'Rider',
      role: 'Arts AoE',
      shortRole: 'Arts Rider Sweeper',
      weaponOrClass: 'Limited · Rider',
      portraitUrl: '/banners/portraits/fate-grand-order/tamamo-aria.webp',
      summary:
        'S-tier Arts AoE Rider providing dependable multi-wave Arts farming stability and Castoria-compatible refund.',
      strengths: [
        'Fits seamlessly into double Castoria or multi-core Arts farming routes.',
        'High utility across event drops and Treasure Vault quests.',
      ],
      bestEquipment: [
        { name: 'Smiling / Painting Summer / Black Grail', rank: 'BiS', stats: 'Arts + NP Damage', reason: 'Scales Arts AoE refund cleanly.' },
      ],
      gearRecommendation: {
        name: 'Arts AoE Farming Setup',
        pieces: 'Event Bonus CE or Black Grail',
        priorityStats: 'Arts Up > NP Gain > ATK',
        note: 'Unlock Append 2 for effortless Turn-1 NP launches.',
      },
      skillPriority: [
        { name: 'NP Battery & Arts Steroid', priority: 'Max First', note: 'Prioritize gauge scaling first.' },
      ],
      dupePriority: [
        { level: 'NP1 Viable / NP2 Comfort', impact: 'Medium', summary: 'NP1 works with Oberon Wave 3 finishing support.' },
      ],
    },
    {
      slug: 'koyanskaya-light',
      name: 'Koyanskaya of Light',
      rarity: '★5 (Limited)',
      tier: 'S',
      rerollTier: 'SS',
      element: 'Assassin',
      role: 'Buster Support / AoE',
      shortRole: 'Core Buster System Buffer',
      weaponOrClass: 'Limited · System Core',
      portraitUrl: '/banners/portraits/fate-grand-order/koyanskaya-light.webp',
      summary:
        'Mandatory pillar of FGO’s Buster Loop System: delivers a targeted 50% NP battery, 2-turn skill cooldown reduction, Buster + critical buffs, and Special Attack against Man-attribute foes.',
      strengths: [
        'Targeted 50% battery + 2-turn CD reduction lets 30%–50% chargers loop regardless of enemy wave size.',
        'Irreplaceable in irregular 1-1-1 and 2-1-2 90++ quests where Arts refund struggles.',
        'Works flawlessly straight out of the box at NP1 (also clears Wave 1 Rider waves with her AoE NP).',
      ],
      bestEquipment: [
        { name: 'Event Drop / Bond Bonus CE', rank: 'BiS', stats: '6-CE Event Efficiency', reason: 'Supports carry event CEs while your Buster DPS holds damage or 50% gauge.' },
        { name: 'Fragment of 2030 / Ox-Demon King', rank: 'Boss', stats: 'Stars/Turn or Buster Up', reason: 'High-difficulty crit-brawl utility.' },
      ],
      gearRecommendation: {
        name: 'Buster System Support Loadout',
        pieces: 'Event Bonus / Chaldea Lunchtime',
        priorityStats: 'Skill 1 Lv.10 (50% Battery & -2T CD) > Skill 3 > Skill 2',
        note: 'Strictly an NP1 priority summon — get Koyanskaya of Light alongside Castoria and Oberon before chasing NP2 copies.',
      },
      skillPriority: [
        { name: 'Skill 1 (50% Target Battery + -2T CD)', priority: 'Max Immediately', note: 'The Buster Loop System fails unless this reaches Lv.10.' },
        { name: 'Skill 3 (Buster 50% + Crit + Star Burst)', priority: 'Max First', note: 'Massive damage multiplier.' },
      ],
      dupePriority: [
        { level: 'NP1 Complete', impact: 'Low (Beyond NP1)', summary: '99% of Koyanskaya’s meta value lives in her Skills at NP1.' },
      ],
    },
    {
      slug: 'azrael',
      name: 'Azrael',
      rarity: '★5 (Limited)',
      tier: 'S',
      element: 'Assassin',
      role: 'Arts ST',
      shortRole: '90++ ST Boss Assassin',
      weaponOrClass: 'Limited · Assassin',
      portraitUrl: '/banners/portraits/fate-grand-order/azrael.webp',
      summary:
        'Top-bracket single-target Arts Assassin designed to delete bulky single Rider/Berserker final-wave bosses inside 90++ event nodes and high-difficulty encounters.',
      strengths: [
        'Huge single-target Arts boss burst bypasses inflated 90++ Wave 3 HP bars.',
        'Slots smoothly into Castoria + Oberon single-target multi-core comps.',
      ],
      bestEquipment: [
        { name: 'The Black Grail', rank: 'BiS', stats: 'NP Damage +60–80%', reason: 'Pairs directly with Oberon S3 for massive Wave 3 spikes.' },
      ],
      gearRecommendation: {
        name: 'ST Boss Burst CE Setup',
        pieces: 'The Black Grail or 50% Gauge Event CE',
        priorityStats: 'NP Damage > Arts Performance > Overcharge',
        note: 'Strong against bulky 90++ final-wave single targets.',
      },
      skillPriority: [
        { name: 'Battery & NP Damage Buffs', priority: 'Max First', note: 'Ensure consistent 100% Wave 2/3 activation.' },
      ],
      dupePriority: [
        { level: 'NP1 Solid / NP2 Boss Ceiling', impact: 'Medium', summary: 'NP1 handles supported ST waves; NP2 removes RNG on 1M+ HP bosses.' },
      ],
    },
    {
      slug: 'sakata-kintoki',
      name: 'Sakata Kintoki',
      rarity: '★5 (Limited)',
      tier: 'S',
      element: 'Berserker',
      role: 'Buster ST',
      shortRole: 'Fastest ST Speed-Nuker',
      weaponOrClass: 'Limited · Speed Meta',
      portraitUrl: '/banners/portraits/fate-grand-order/sakata-kintoki.webp',
      summary:
        'Legendary S-rank speed-farming Berserker combining one of the shortest NP animations in FGO with a native 50% self-battery and crushing single-target Buster damage.',
      strengths: [
        'Instant 50% self-charge + Append 2 = effortless NP access with 50% Event CEs or zero-gauge CEs + Oberon.',
        'Ultra-fast NP animation shaves seconds off every raid and 90++ single-boss clear.',
        'Berserker 1.5x universal class advantage hits nearly every boss node cleanly.',
      ],
      bestEquipment: [
        { name: 'The Black Grail', rank: 'BiS', stats: 'Pure ATK +80% NP Damage', reason: 'Industry-standard 90++ Wave 3 single-target delete button.' },
        { name: 'Aerial Drive / Cranking', rank: 'Alt', stats: '50% NP + Buster/NP Up', reason: 'Instant 100% charge when pairing with S2.' },
      ],
      gearRecommendation: {
        name: 'Single-Target Speed Burst Loadout',
        pieces: 'The Black Grail + Append 2 Lv.10',
        priorityStats: 'Atk Up (Animal Communication + Monstrous Strength) > Append 2',
        note: 'Level Skill 2 (50% Battery) and Skill 1 (ATK Up) to 10; ideal multi-core partner for Wave 2/3 single targets.',
      },
      skillPriority: [
        { name: 'Animal Communication (50% Battery)', priority: 'Max Immediately', note: 'Core reason Kintoki fits every 6-CE team.' },
        { name: 'Monstrous Strength (ATK Up)', priority: 'Max First', note: 'Stacks cleanly with Oberon & Koyanskaya.' },
      ],
      dupePriority: [
        { level: 'NP2 Recommended for Neutral 90++', impact: 'High', summary: 'Hard-hitting at NP1; NP2 makes Kintoki a universal neutral boss deleter.' },
      ],
    },
    {
      slug: 'summer-ibuki',
      name: 'Ibuki-Douji (Berserker)',
      rarity: '★5 (Limited)',
      tier: 'S',
      element: 'Berserker',
      role: 'Arts AoE',
      shortRole: '#1 Arts System Farmer',
      weaponOrClass: 'Limited · Summer Berserker',
      portraitUrl: '/banners/portraits/fate-grand-order/summer-ibuki.webp',
      summary:
        'Premier universal Arts AoE Berserker with a 50% self-battery, party cooldown manipulation utility, Earth-attribute Special Attack, and smooth Double Castoria looping across almost every class.',
      strengths: [
        '50% self NP charge + high Arts AoE hit-count easily clears 90/90+ nodes in 6-CE setups.',
        'Hits 1.5x universal Berserker advantage plus extra Earth-attribute Special Attack.',
        'Supports multi-core partners with strong party Arts/Buster offensive buffs.',
      ],
      bestEquipment: [
        { name: 'The Black Grail', rank: 'BiS', stats: 'Pure ATK +60–80% NP Damage', reason: 'Unlocks 90++ Wave 3 ceilings alongside Castoria + Oberon.' },
        { name: 'Ocean Flyer / Painting Summer', rank: 'Loop', stats: 'Starting NP + Arts/NP', reason: 'Smooths refund against 2-enemy Assassin/Berserker waves.' },
      ],
      gearRecommendation: {
        name: 'Double Castoria System Setup',
        pieces: 'Event Bonus CE or Black Grail',
        priorityStats: 'NP Charge Skill > Arts/Buster Buffs > Append 2',
        note: 'Top omni-farmer target if you already own Altria Caster (Castoria).',
      },
      skillPriority: [
        { name: '50% NP Charge Skill', priority: 'Max First', note: 'Mandatory Lv.10 for irregular waves.' },
        { name: 'Arts/Buster Party Buff', priority: 'High', note: 'Amplifies both self refund and co-DPS damage.' },
      ],
      dupePriority: [
        { level: 'NP2+ Huge Value', impact: 'High', summary: 'Upgrading NP levels stretches Double Castoria 6-CE farming into 90++ events.' },
      ],
    },
    {
      slug: 'lilith',
      name: 'Lilith',
      rarity: '★5 (Limited)',
      tier: 'S',
      rerollTier: 'A',
      element: 'Berserker',
      role: 'Quick ST',
      shortRole: 'Premier ST Quick Berserker',
      weaponOrClass: 'Limited · Berserker',
      portraitUrl: '/banners/portraits/fate-grand-order/lilith.webp',
      summary:
        'Highest-tier single-target Berserker firepower in the tier rankings. While peak spikes depend on Charm landing, her raw base stats hit severe damage breakpoints even at low NP/Grail levels.',
      strengths: [
        'Devastating single-target NP scaling vs Charm-vulnerable bosses.',
        'High base output lets newer Masters clear giant bosses cleanly even at NP1.',
      ],
      bestEquipment: [
        { name: 'The Black Grail', rank: 'BiS', stats: 'NP Damage +60–80%', reason: 'Pushes single-target Charm NP damage into overdrive.' },
      ],
      gearRecommendation: {
        name: 'Single-Target Quick Burst',
        pieces: 'Black Grail or 50% Charge Quick CE',
        priorityStats: 'NP Battery > Quick/Atk Up > Debuff Success',
        note: 'Ranked A on Reroll tier list as a strong starting single-target boss clearer.',
      },
      skillPriority: [
        { name: 'Charm & Self Damage Kit', priority: 'Max First', note: 'Essential to trigger full conditional NP scaling.' },
      ],
      dupePriority: [
        { level: 'NP1 Already Strong', impact: 'Medium', summary: 'Base stats carry NP1 well; NP2+ breaks Magic Resistance matchups.' },
      ],
    },
    {
      slug: 'summer-beni-enma',
      name: 'Summer Beni-Enma',
      rarity: '★5 (Limited)',
      tier: 'S',
      element: 'Berserker',
      role: 'Arts AoE',
      shortRole: '90++ Arts AoE Berserker',
      weaponOrClass: 'Limited · Summer Berserker',
      portraitUrl: '/banners/portraits/fate-grand-order/summer-beni-enma.webp',
      summary:
        'S-tier Arts AoE Berserker prized for clean Wave-clearing consistency, party utility, and universal class coverage in 90++ multi-core setups.',
      strengths: [
        'Universal Berserker AoE damage across multi-class farming nodes.',
        'Strong Arts utility pairs smoothly with Castoria.',
      ],
      bestEquipment: [
        { name: 'The Black Grail', rank: 'BiS', stats: 'NP Damage Up', reason: 'Maximizes neutral Wave 2/3 NP thresholds.' },
      ],
      gearRecommendation: {
        name: 'Arts Berserker Loop Kit',
        pieces: 'Event CE or Black Grail',
        priorityStats: 'Battery > Arts Up > Atk Up',
        note: 'Excellent alternative/partner to Summer Ibuki in Arts 90++ comps.',
      },
      skillPriority: [
        { name: 'NP Charge & Party Buffs', priority: 'Max First', note: 'Upgrade gauge and offensive buffs evenly.' },
      ],
      dupePriority: [
        { level: 'NP2+ Ideal for Omni-Farming', impact: 'Medium-High', summary: 'Helps cover non-niche 90++ neutral HP thresholds.' },
      ],
    },
    {
      slug: 'super-bunyan',
      name: 'Super Bunyan',
      rarity: '★5 (Limited)',
      tier: 'S',
      element: 'Alter Ego',
      role: 'Buster ST',
      shortRole: 'Fast Buster ST Cavalry DPS',
      weaponOrClass: 'Limited · Alter Ego',
      portraitUrl: '/banners/portraits/fate-grand-order/super-bunyan.webp',
      summary:
        'High-efficiency S-tier Alter Ego combining fast NP animations with targeted Cavalry/Foreigner single-target burst and party utility.',
      strengths: [
        'Covers Rider/Caster/Assassin/Berserker + Foreigner single bosses efficiently.',
        'Quick animation flow speeds up multi-turn event grinding.',
      ],
      bestEquipment: [
        { name: 'Aerial Drive / The Black Grail', rank: 'BiS', stats: 'NP Damage / Starting Gauge', reason: 'Supports Turn-1 multi-core burst.' },
      ],
      gearRecommendation: {
        name: 'Buster Multi-Core ST Setup',
        pieces: '50% Starting Charge or Event CE',
        priorityStats: 'Battery > Buster/Atk Buffs',
        note: 'Best on Cavalry 90++ nodes with co-DPS clears.',
      },
      skillPriority: [
        { name: 'NP Battery & Party Atk Support', priority: 'Max First', note: 'Enables 3-turn setups smoothly.' },
      ],
      dupePriority: [
        { level: 'NP1 Multi-Core / NP2 Main', impact: 'Medium', summary: 'Helpful against multi-class Rider/Caster final bosses.' },
      ],
    },
    {
      slug: 'ascalaphos',
      name: 'Ascalaphos',
      rarity: '★5 (Limited)',
      tier: 'S',
      rerollTier: 'A',
      element: 'Alter Ego',
      role: 'Arts AoE',
      shortRole: 'Arts Cavalry Sweeper',
      weaponOrClass: 'Limited · Alter Ego',
      portraitUrl: '/banners/portraits/fate-grand-order/ascalaphos.webp',
      summary:
        'Standout S-tier Arts AoE Alter Ego ranked A in starter reroll value for crushing Cavalry and mixed event farming waves.',
      strengths: [
        'Broad Alter Ego offensive advantage against Rider, Caster, Assassin, and Berserker waves.',
        'Consistent Arts NP looping alongside Castoria.',
      ],
      bestEquipment: [
        { name: 'The Black Grail / Dive to Blue', rank: 'BiS', stats: 'Arts + NP Damage', reason: 'Pushes Cavalry AoE wave clearing.' },
      ],
      gearRecommendation: {
        name: 'Arts AoE Alter Ego Setup',
        pieces: 'Black Grail or 50% Arts CE',
        priorityStats: 'NP Charge > Arts Up > NP Gain',
        note: 'Strong starter Cavalry omni-attacker alongside Zhuge Liang or Castoria.',
      },
      skillPriority: [
        { name: 'Battery & Arts Performance', priority: 'Max First', note: 'Locks in Turn-1 to Turn-3 NP consistency.' },
      ],
      dupePriority: [
        { level: 'NP1 Viable / NP2 Upgrade', impact: 'Medium', summary: 'Good damage bump on 1.5x Cavalry Advantage nodes.' },
      ],
    },
    {
      slug: 'oberon',
      name: 'Oberon',
      rarity: '★5 (Limited)',
      tier: 'S',
      rerollTier: 'A',
      element: 'Pretender',
      role: 'Buster Support / 70% Charger',
      shortRole: 'Mandatory Wave-3 Finisher',
      weaponOrClass: 'Limited · System Core',
      portraitUrl: '/banners/portraits/fate-grand-order/oberon.webp',
      summary:
        'Irreplaceable 70% total NP battery and massive NP Damage Boost multiplier for Wave 3 damage ceilings — slashing required DPS NP levels across Buster, Arts, Quick, and 90++ setups alike.',
      strengths: [
        '20% party battery + 50% targeted battery = 70% combined NP charge for final-wave DPS.',
        'Doubles active NP Damage Up multipliers on the final turn via Dreamlike Charisma / End of a Dream.',
        '100% effective straight at NP1 across almost every endgame 90++ event formation.',
      ],
      bestEquipment: [
        { name: 'Event Drop / Bond CE', rank: 'BiS', stats: 'Zero Gauge Needed', reason: 'Enters via Order Change on Wave 3 carrying pure bonus CEs.' },
        { name: 'Ox-Demon King / 50% Charge', rank: 'Alt', stats: 'Wave-1 Clear Support', reason: 'Only if launching Oberon’s own Wave 1/2 AoE NP.' },
      ],
      gearRecommendation: {
        name: 'Wave-3 Amplifier Loadout',
        pieces: 'Event Bonus / Bond CE',
        priorityStats: 'Skill 2 Lv.10 > Skill 3 Lv.10 > Skill 1 Lv.10',
        note: 'Mandatory NP1 pickup right alongside Castoria and Koyanskaya of Light.',
      },
      skillPriority: [
        { name: 'Evening Lark (50% Battery)', priority: 'Max Immediately', note: 'Grants exact 50%+20% battery math.' },
        { name: 'End of a Dream (NP Boost Doubler)', priority: 'Max Immediately', note: 'Unlocks unmatched Wave 3 burst.' },
      ],
      dupePriority: [
        { level: 'NP1 Complete', impact: 'Low (Beyond NP1)', summary: 'Nearly zero reason to chase NP2 unless using him as an AoE Knight/Berserker clearer.' },
      ],
    },
    {
      slug: 'phantasmoon',
      name: 'Phantasmoon',
      rarity: '★5 (Limited)',
      tier: 'S',
      element: 'Pretender',
      role: 'Buster ST',
      shortRole: 'Knight & Cavalry Boss DPS',
      weaponOrClass: 'Limited · Pretender',
      portraitUrl: '/banners/portraits/fate-grand-order/phantasmoon.webp',
      summary:
        'Premier S-tier single-target Pretender tearing through Sabers, Archers, Lancers, Alter Egos, and Berserkers in high-difficulty and 90++ boss waves.',
      strengths: [
        'Covers all three Knight classes simultaneously at Pretender advantage.',
        'Strong self-buff suite minimizes external support slots needed.',
      ],
      bestEquipment: [
        { name: 'The Black Grail', rank: 'BiS', stats: 'NP Damage Up', reason: 'Synergizes directly with Buster ST multi-core comps.' },
      ],
      gearRecommendation: {
        name: 'Buster Pretender ST Build',
        pieces: 'Black Grail or 50% Charge Event CE',
        priorityStats: 'Battery > Buster/NP Damage',
        note: 'Top choice whenever 90++ Wave 3 spawns Knight or Alter Ego bosses.',
      },
      skillPriority: [
        { name: 'NP Charge & Buster Boosts', priority: 'Max First', note: 'Priority skills for multi-core rotations.' },
      ],
      dupePriority: [
        { level: 'NP1 Solid / NP2 Endgame', impact: 'Medium', summary: 'NP2 trivializes 1.5x Knight boss thresholds.' },
      ],
    },
    {
      slug: 'himiko-iyo',
      name: 'Himiko & Iyo',
      rarity: '★5 (Limited)',
      tier: 'S',
      rerollTier: 'A',
      element: 'Pretender',
      role: 'Arts AoE · Crit-Brawl Enabler',
      shortRole: 'Double Card-Redraw Duo',
      weaponOrClass: 'Limited · Pretender',
      portraitUrl: '/banners/portraits/fate-grand-order/himiko-iyo.webp',
      summary:
        'Unique S-tier Arts AoE Pretender carrying two full Command Card redraw skills (including forcing all 5 drawn cards to belong to one chosen ally), enabling guaranteed 0-NP crit farming sweeps.',
      strengths: [
        'Targeted all-5-card lock guarantees critical Buster/Arts brawling on any wave cleanly.',
        'Dual deck manipulation bypasses gimmick NP-drain or high-resistance waves.',
      ],
      bestEquipment: [
        { name: 'Fragment of 2030 / The Black Grail', rank: 'BiS', stats: 'Stars/Turn or NP Damage', reason: 'Feeds forced 5-card crit turns cleanly.' },
      ],
      gearRecommendation: {
        name: 'Card-Lock Crit & Arts Hybrid Setup',
        pieces: '2030 / Star-Gen CE or Black Grail',
        priorityStats: 'Skill Cooldown & Crit Buffs > Append 2',
        note: 'Also rated A on the Reroll tier list for early Knight-class clearing.',
      },
      skillPriority: [
        { name: 'Command Card Lock & Redraw Skills', priority: 'Max First', note: 'Core mechanic distinguishing Himiko & Iyo.' },
      ],
      dupePriority: [
        { level: 'NP1 Functional Utility', impact: 'Medium', summary: 'Deck manipulation works completely at NP1.' },
      ],
    },
    {
      slug: 'mash',
      name: 'Mash Kyrielight',
      rarity: '★4 (Free Story Starter)',
      tier: 'S',
      element: 'Shielder',
      role: 'Arts Defensive Support · 0 Cost',
      shortRole: 'Zero-Cost Party Shield',
      weaponOrClass: 'Story · Cost 0 Staple',
      portraitUrl: '/banners/portraits/fate-grand-order/mash.webp',
      summary:
        'Zero-Cost Story Shielder prioritized in S-tier because Party Cost 0 lets Masters slot full 5★ 6-CE farming setups while bringing Target Focus, Invincibility, and party DEF protection.',
      strengths: [
        'Costs 0 Party Cost — indispensable for fitting multiple ★5 Servants and ★5 Event CEs inside cost caps.',
        'Targeted Invincibility + 20% NP Charge saves squishies in story bosses and Challenge Quests.',
        'Unlocks automatically for every Master without spending a single Saint Quartz.',
      ],
      bestEquipment: [
        { name: '5★ Event Bonus / Bond CE', rank: 'BiS', stats: '0 Cost Slot Holder', reason: 'Keeps total party cost low on 6-CE farming fleets.' },
        { name: 'Battle of Camlann / A Fragment of 2030', rank: 'Story', stats: 'Target Focus Exit NP / Stars', reason: 'Cleanly boosts boss survival.' },
      ],
      gearRecommendation: {
        name: 'Cost-Free Utility Slot / Tank Setup',
        pieces: 'Event Bonus CE or 2030',
        priorityStats: 'Obscurant Wall of Chalk (Invuln+Charge) > Wall of Snowflake',
        note: 'Max Skill 3 / Obscurant Wall of Chalk first for flexible 20% targeted NP boosts.',
      },
      skillPriority: [
        { name: 'Targeted Invuln + 20% NP Charge', priority: 'Max First', note: 'Fits both farming swaps and boss survival.' },
        { name: 'Party DEF Up / Damage Cut', priority: 'High', note: 'Stacks sharply with her Arts NP.' },
      ],
      dupePriority: [
        { level: 'Story-Unlocked NP Upgrades', impact: 'Automatic', summary: 'Upgrades automatically via Main Story progression.' },
      ],
    },
    {
      slug: 'paul-bunyan',
      name: 'Paul Bunyan',
      rarity: '★1 (Free Evocation Welfare)',
      tier: 'S',
      element: 'Berserker',
      role: 'Buster AoE',
      shortRole: 'Fastest Animation Low-Cost Farmer',
      weaponOrClass: 'Welfare · Evocation Leaves',
      portraitUrl: '/banners/portraits/fate-grand-order/paul-bunyan.webp',
      summary:
        'Owns the fastest AoE Noble Phantasm animation in Fate/Grand Order alongside ★1 Party Cost and partywide Buster + Crit buffs — making her a permanent staple for daily embers, QP vaults, and Wave 1 speed runs.',
      strengths: [
        '~2-second NP animation is unbeatable for daily QP/ember speed farming.',
        '★1 Party Cost + partywide 20% Buster Up and DEF Down saves massive cost for ★5 wave-3 finishers.',
        'Immediately obtain & NP5 free via the Evocation Leaves shop.',
      ],
      bestEquipment: [
        { name: 'Kaleidoscope / Traces of Christmases Past', rank: 'BiS', stats: '50–80% Starting NP', reason: 'Pairs cleanly with Append 2 Mana Loading (20% NP) for Turn-1 100%.' },
      ],
      gearRecommendation: {
        name: 'Instant Turn-1 Speed Wave Clear',
        pieces: 'Kaleidoscope + Append 2',
        priorityStats: 'Buster Up > Party Defense Down',
        note: 'Unlock her via Evocation Leaves immediately after starting.',
      },
      skillPriority: [
        { name: 'Delightful Comrades (Party Buster+Crit)', priority: 'Max First', note: 'Waitless AoE party buff for multi-core teams.' },
      ],
      dupePriority: [
        { level: 'Free NP5 via Evocation Shop', impact: 'Free Complete', summary: 'Claim NP5 + Coins directly using Evocation Leaves.' },
      ],
    },
    {
      slug: 'castoria',
      name: 'Altria Caster (Castoria)',
      rarity: '★5 (Limited)',
      tier: 'A',
      rerollTier: 'A',
      element: 'Caster',
      role: 'Arts Support / Anti-Purge Anchor',
      shortRole: 'Best Hard-Content Support',
      weaponOrClass: 'Limited · Core Anchor',
      portraitUrl: '/banners/portraits/fate-grand-order/castoria.webp',
      summary:
        'Premier Arts looping engine (30% party battery + 20% targeted battery = 50% targeted charge) and the backbone of hard content via Anti-Purge Defense. Ranked A+ on the 90++ farming-weighted tier list while standing at the top of Challenge Quest value.',
      strengths: [
        '50% combined NP charge + 50% Arts Up + 30% NP Gain makes Arts looping possible across the entire game.',
        'Anti-Purge Defense NP ignores Invuln Pierce on the nastiest story & Challenge bosses.',
        '100% functional straight at NP1.',
      ],
      bestEquipment: [
        { name: 'Prisma Cosmos / Chaldea Tea Time', rank: 'BiS', stats: 'NP/Turn (Hard Content) or Bond CE', reason: 'Guarantees nonstop Anti-Purge NP cycling in Immortal stall teams.' },
      ],
      gearRecommendation: {
        name: 'Arts Loop / Anti-Purge Support Setup',
        pieces: 'Bond/Drop CE (Farm) or Prisma Cosmos (Boss)',
        priorityStats: 'All 3 Skills Lv.10 equally (30% Battery, 20% Battery+NP Gain, Arts+Threat)',
        note: 'One of FGO’s Big Three mandatory NP1 supports alongside Koyanskaya of Light and Oberon.',
      },
      skillPriority: [
        { name: 'Charisma of Hope (30% Party NP + ATK)', priority: 'Max First', note: 'Core team battery.' },
        { name: 'Blessing of the Lake (20% Battery + NP Gain)', priority: 'Max First', note: 'Mandatory for 3-turn Arts looping.' },
      ],
      dupePriority: [
        { level: 'NP1 Essential (NP2 Nice)', impact: 'Medium', summary: 'NP1 unlocks full looping + Anti-Purge protection; extra NP adds extra Invuln stacks.' },
      ],
    },
    {
      slug: 'morgan',
      name: 'Morgan',
      rarity: '★5 (Limited)',
      tier: 'A',
      rerollTier: 'A',
      element: 'Berserker',
      role: 'Buster AoE · Immortal Team Core',
      shortRole: 'Buster Immortal Core',
      weaponOrClass: 'Limited · Berserker',
      portraitUrl: '/banners/portraits/fate-grand-order/morgan.webp',
      summary:
        'Anchor DPS of FGO’s famous Morgan + Castoria + Merlin Immortal comp (+1 Overcharge on NP grants extra Anti-Purge shields) while serving cleanly as an NP1 Buster wave-clearer.',
      strengths: [
        '30% self + 20% targeted NP battery gives supreme multi-core team flexibility.',
        'Overcharge boost + Guts + Castoria + Merlin creates nearly unkillable stall teams for story quests.',
        'Wide Man-attribute & Round Table / Fairy Knight Special Attack coverage.',
      ],
      bestEquipment: [
        { name: 'The Black Grail / Prisma Cosmos', rank: 'BiS', stats: 'NP Damage Up or Boss NP/Turn', reason: 'Use Black Grail for farming and Prisma/2030 in Immortal stall.' },
      ],
      gearRecommendation: {
        name: 'Buster Multi-Core & Overcharge Kit',
        pieces: 'Black Grail or 50% Gauge Event CE',
        priorityStats: 'Batteries (S1 & S2 Lv.10) > Crit Stars / Defense',
        note: 'Great early Reroll A target due to flexible 20% targeted charge.',
      },
      skillPriority: [
        { name: '30% Self Battery + Charisma', priority: 'Max First', note: 'Anchors multi-core clears.' },
        { name: '20% Targeted Charge', priority: 'Max First', note: 'Feeds co-DPS on Wave 1/2.' },
      ],
      dupePriority: [
        { level: 'NP1 Immortal Core / NP2+ Farmer', impact: 'Medium-High', summary: 'NP1 excels in hard content; NP2+ boosts daily 90+ AoE wave clear.' },
      ],
    },
    {
      slug: 'arjuna-alter',
      name: 'Arjuna Alter',
      rarity: '★5 (Limited)',
      tier: 'A',
      element: 'Berserker',
      role: 'Buster AoE',
      shortRole: 'Beginner-Friendly Omni Buster Carry',
      weaponOrClass: 'Limited · Berserker',
      portraitUrl: '/banners/portraits/fate-grand-order/arjuna-alter.webp',
      summary:
        'Top universal Buster AoE Berserker and go-to Friend Support carry for beginners clearing early singularities with simple debuff-triggered Special Attack damage.',
      strengths: [
        'NP applies Buster Resist Down before damage, automatically unlocking his own 50% Powermod vs Debuffed.',
        'Crushes multi-class farming waves alongside Koyanskaya of Light + Oberon.',
      ],
      bestEquipment: [
        { name: 'Kaleidoscope / Traces of Christmases Past', rank: 'BiS', stats: '50–80% Starting NP', reason: '30% self battery pairs cleanly with 50%+20% starting gauge.' },
      ],
      gearRecommendation: {
        name: 'Buster Debuff-Amplified Setup',
        pieces: 'Kaleidoscope or 50% Charge + Append 2',
        priorityStats: 'Powermod Buff (S1) > 30% Battery (S2)',
        note: 'Recommended Friend Support pick in Beginner 3-Turn Clear setups.',
      },
      skillPriority: [
        { name: 'Anti-Evil Powermod & Buster Up', priority: 'Max First', note: 'Triggers massive Buster NP multiplier.' },
        { name: '30% NP Battery + Star Gather', priority: 'Max First', note: 'Enables 3-turn Buster loops.' },
      ],
      dupePriority: [
        { level: 'NP1 Carry / NP2 Loop Comfort', impact: 'Medium-High', summary: 'Heavy hitter right from NP1.' },
      ],
    },
    {
      slug: 'ciel',
      name: 'Ciel',
      rarity: '★5 (Limited)',
      tier: 'A',
      rerollTier: 'A',
      element: 'Moon Cancer',
      role: 'Buster ST · Self-Card Lock',
      shortRole: 'NP1 Crit-Brawl Carry',
      weaponOrClass: 'Limited · Moon Cancer',
      portraitUrl: '/banners/portraits/fate-grand-order/ciel.webp',
      summary:
        'Universal crit-brawling Moon Cancer who locks her own Command Cards cleanly onto the hand, clearing notoriously tough free quests like Moonlit Quarry efficiently even at NP1.',
      strengths: [
        'Self card-locking forces Brave Chain Buster crits reliably without RNG.',
        'High durability and sustained damage even at NP1 in difficult farming nodes.',
      ],
      bestEquipment: [
        { name: 'Holy Night Supper / Victor of the Moon / Black Grail', rank: 'BiS', stats: 'Crit Up + Buster/NP', reason: 'Scales both forced Buster face-cards and ST NP burst.' },
      ],
      gearRecommendation: {
        name: 'Self-Card Lock Buster Crit Setup',
        pieces: 'Victor of the Moon / Event Bonus CE',
        priorityStats: 'Card Selection Skill > Crit & Buster Buffs',
        note: 'Ranked A on the Reroll tier list specifically for strong NP1 story & node performance.',
      },
      skillPriority: [
        { name: 'Card Lock & Star Generation Skill', priority: 'Max First', note: 'Core reason Ciel excels at NP1.' },
      ],
      dupePriority: [
        { level: 'NP1 Performs Cleanly', impact: 'Medium', summary: 'Face-card crit engine stays lethal even at NP1.' },
      ],
    },
  ],
  teams: [
    {
      id: 'fgo-immortal-stall',
      name: 'Anti-Purge Immortal Stall Comp (Hard Content Clear)',
      metaLabel: 'Hard Content · Morgan + Castoria + Support',
      summary:
        'Castoria’s Anti-Purge Defense + Morgan’s Overcharge (+1 stage) + constant Arts NP chains make bosses unable to pierce your party shields. Activate Overcharge in sequence (Morgan -> Heal/Battery Support -> Castoria) so Castoria receives maximum Anti-Purge hit stacks every 3 turns.',
      memberSlugs: ['morgan', 'castoria', 'mash'],
      substituteSlug: 'lord-logres',
      substituteNote:
        'The classic 3-slot core pairs Morgan + Altria Caster (Castoria) + Merlin for nonstop HP/NP regeneration and Crit bursts (or swap Mash / Lord Logres for defensive cooldown support).',
    },
    {
      id: 'fgo-castoria-arts-loop',
      name: 'Castoria Arts Loop System (6-CE Event Farming)',
      metaLabel: 'Arts System · Double Castoria Loop',
      summary:
        'Feed Summer Ibuki-Douji (or Nemo / Noah) with dual Altria Caster Arts/NP Gain buffs so her AoE Arts NP refunds cleanly across 3 waves, freeing all Craft Essence slots for full 6-CE event bonus drops.',
      memberSlugs: ['summer-ibuki', 'castoria', 'oberon'],
      substituteSlug: 'nemo-noah',
      substituteNote:
        'Bring a Friend Altria Caster + Order Change Oberon on irregular 1-enemy Wave 2/3 stages to clear strict 90++ HP bars.',
    },
    {
      id: 'fgo-koyanskaya-buster-loop',
      name: 'Koyanskaya Buster Loop System (Irregular 90++ Standard)',
      metaLabel: 'Buster System · Double Koyanskaya + Oberon',
      summary:
        'Uses fixed 50% NP batteries plus 2-turn Skill Cooldown Reduction rather than enemy-count NP refund, guaranteeing consistent 3-turn clears on 1-1-1 and 2-1-3 irregular 90++ quests.',
      memberSlugs: ['arjuna-alter', 'koyanskaya-light', 'oberon'],
      substituteSlug: 'u-olga-marie',
      substituteNote:
        'Swap Arjuna Alter for U-Olga Marie, Morgan, or Sakata Kintoki + co-DPS on multi-core Buster 90++ stages.',
    },
    {
      id: 'fgo-beginner-speed-clear',
      name: 'Low-Cost Speed Farming & Beginner Story Clear',
      metaLabel: 'Speed / Beginner · Paul Bunyan + Finishers',
      summary:
        'Combine zero-cost Mash and ultra-fast ★1 Paul Bunyan to wipe early waves without wasting Party Cost or animation seconds, letting Sakata Kintoki or a Friend Arjuna Alter (Kaleidoscope) finish Wave 3 cleanly with Zhuge Liang.',
      memberSlugs: ['paul-bunyan', 'sakata-kintoki', 'mash'],
      substituteSlug: 'u-olga-marie',
      substituteNote:
        'For pure Day-1 accounts: pair Welfare Chacha (Append 2 + Winter Crystal) + Free ★5 Selector Zhuge Liang + Friend Arjuna Alter (Kaleidoscope).',
    },
  ],
  codes: [],
  codesIntroNote:
    'Fate/Grand Order does not issue public serial promo codes. Instead, new and returning Masters permanently receive a Free ★5 Servant Selector after clearing Singularity F (Fuyuki), Evocation Leaves for free NP5 Welfare Servants, Pure Prisms for materials, and Special Ascension.',
  redeemSteps: [
    'Complete the prologue and clear Singularity F (Fuyuki) to unlock Da Vinci’s Workshop Special Summon.',
    'Claim your Free Permanent ★5 Servant Ticket in Da Vinci’s Shop (Zhuge Liang / Waver is recommended for universal 50% NP charging).',
    'Open Enhance -> Special Ascension on any priority Servant (eligible 1 time) to raise them straight to max ascension.',
    'Spend Evocation Leaves in Da Vinci’s Workshop to recruit free NP5 Welfare Servants like Paul Bunyan.',
  ],
  faqs: [
    {
      q: 'Should I reroll in Fate/Grand Order?',
      a: 'Because each full reroll takes ~30 minutes (uninstall/reinstall) with a 0.8% single pickup rate, we advise against heavy ★5 rerolling unless a top Limited unit (U-Olga Marie, Lord Logres, Koyanskaya of Light) is actively on pickup. Roll the Tutorial 10x for The Imaginary Element CE, then grab Zhuge Liang from the free Fuyuki ★5 selector.',
    },
    {
      q: 'Does Fate/Grand Order’s 330-pull pity carry over?',
      a: 'No. Guaranteed Summon triggers on pull #330 (= 300 actual paid/free pulls = 900 Saint Quartz thanks to every 10-roll granting +1 bonus roll) per banner. It is repeatable post-9th Anniversary, resets if the featured ★5 drops early, and does NOT carry over across banners or daily PU shifts.',
    },
    {
      q: 'How does the New Year 2027 56-Pool GSSR & Unsummoned ★5 GSSR work?',
      a: 'From Jan 1 – Jan 15, 2027 (12:59 JST), FGO runs two separate Paid SQ banners (15 Paid SQ each, awarding +1 Holy Grail per roll). The main 2027 GSSR splits limited ★5 Servants into 56 pools (3–4 Servants each) by Gender × NP Type and allows up to 2 pulls across different pools. The separate "First Time" Unsummoned ★5 GSSR (1 pull only) guarantees an unowned ★5 released through 2026 (Permanent/Story/Limited), excluding Space Ereshkigal, Sodom’s Beast/Draco, U-Olga Marie, and Aozaki Touko.',
    },
    {
      q: 'Who should I pick with the Free Fuyuki ★5 Servant Selector?',
      a: 'Zhuge Liang (El-Melloi II / Waver) is the #1 beginner recommendation because his skills grant any team 50% targeted + 20% AoE NP charge immediately, accelerating farming and story progression alongside a strong Friend DPS.',
    },
  ],
};
