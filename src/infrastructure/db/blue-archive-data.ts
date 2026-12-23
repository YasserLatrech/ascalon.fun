import type { GachaWikiDataset } from '@/domain/gacha-wiki';

export const BLUE_ARCHIVE_DATASET: GachaWikiDataset = {
  game: {
    slug: 'blue-archive',
    name: 'Blue Archive',
    shortName: 'Blue Archive',
    alternateNames: ['BA'],
    publisher: 'Nexon Games / Yostar',
    genre: ['Tactical RPG', 'Character Collector', 'Gacha RPG'],
    platforms: ['iOS', 'Android', 'PC'],
    patchLabel: 'Dec 22, 2026 · Magical Finale & Trinity Forest Preview',
    updatedAt: 'Dec 22, 2026',
    iconUrl: '/banners/games/blue-archive-icon.webp',
    bannerUrl: '/banners/games/blue-archive-hero.webp',
    cardBannerUrl: '/banners/games/blue-archive-card.webp',
    accentHex: '#38bdf8',
    activePillClass: 'border-sky-300/80 bg-[#38bdf8]',
    unitPluralLabel: 'Students',
    unitSingularLabel: 'Student',
    elementLabel: 'Attack Type',
    roleLabel: 'Class',
    weaponLabel: 'Position',
    hubIntro:
      'Complete English strategy wiki for Blue Archive (updated Dec 22, 2026). Covers the top 20 SSS and SS ★3 Students across Explosive, Piercing, Mystic, and Sonic raids, Magical Heavy Caliber finale (ending Dec 23 10:59 JST) ahead of ENGAGE! Mystery Lurking in Trinity Forest (Mami & Ikumi, Dec 23 – Jan 6), 200-pull Recruitment spark rules, and raid squads.',
    footerNote: 'Blue Archive Strategy Wiki, Student Tier List, Reroll & Raid Teams.',
  },
  menuBanners: [
    {
      key: 'tier-list',
      label: 'Student Tier List',
      href: '/blue-archive/tier-list',
      imageUrl: '/banners/menu/blue-archive/tier-list.webp',
    },
    {
      key: 'reroll',
      label: 'Reroll & Gacha',
      href: '/blue-archive/reroll',
      imageUrl: '/banners/menu/blue-archive/reroll.webp',
    },
    {
      key: 'characters',
      label: 'All Students',
      href: '/blue-archive/characters',
      imageUrl: '/banners/menu/blue-archive/characters.webp',
    },
    {
      key: 'teams',
      label: 'Best Raid Teams',
      href: '/blue-archive/teams',
      imageUrl: '/banners/menu/blue-archive/teams.webp',
    },
    {
      key: 'codes',
      label: 'Coupons & Events',
      href: '/blue-archive/codes',
      imageUrl: '/banners/menu/blue-archive/codes.webp',
    },
  ],
  gachaBanners: [
    {
      id: 'ba-magical-reisa-suzumi',
      title: 'Limited Reruns: Magical Reisa & Magical Suzumi + New Magical Shimiko',
      period: 'Dec 9 – Dec 23, 2026 (10:59 JST)',
      priority: 'S',
      bannerUrl: '/banners/gacha/blue-archive/magical-pickup.webp',
      summary:
        'Final day before Dec 23 (10:59 JST) close: Magical Reisa is the standout Limited rerun priority alongside Magical Shimiko and Magical Suzumi. Next up: Permanent Trinity students Mami (Special Sonic MG Attacker, C-rank) and Ikumi (Striker Sonic SMG Tank, Focus Fire / DEF shred, C-rank).',
      featuredNames: ['Magical Reisa', 'Magical Suzumi', 'Magical Shimiko'],
    },
    {
      id: 'ba-limited-dash',
      title: 'New Sensei Limited Dash Recruitment (28-Day Starter Banner)',
      period: '28 Days From Account Creation',
      priority: 'S',
      bannerUrl: '/banners/gacha/blue-archive/limited-dash.webp',
      summary:
        'Essential starter banner granting access to powerhouse Festival icons Swimsuit Hoshino and Mika. Prioritize securing Swimsuit Hoshino first to anchor every Explosive and Total Assault team.',
      featuredNames: ['Swimsuit Hoshino', 'Mika'],
    },
    {
      id: 'ba-kurokage-kaiten',
      title: 'Grand Assault: KAITEN FX Mk.0 & Final Restriction Release: Chokmah',
      period: 'Dec 16, 2026 Active Rotation',
      priority: 'A',
      bannerUrl: '/banners/gacha/blue-archive/raid-schedule.webp',
      summary:
        'Current endgame raids reward Dress Hina, Swimsuit Hoshino, Kisaki, Rio, and Armed Aris cores. Save 24,000 Pyroxenes (200 pulls) before pulling on any Limited banner to guarantee spark exchange.',
      featuredNames: ['Dress Hina', 'Kisaki', 'Rio'],
    },
  ],
  rerollSummary:
    'Rerolling in Blue Archive targets universal raid enablers and Festival powerhouses. Aim for your tutorial ★3 pull plus 2–3 additional ★3 students (or 4–6 ★3 during doubled 6% Anniversary Fest rate-ups), prioritizing Swimsuit Hoshino, Urara, Kisaki, Dress Michiru, or Mika.',
  rerollPoints: [
    {
      highlight: 'Top Reroll Priority (SSS)',
      text: 'Swimsuit Hoshino (Limited Dash / Recollect) and Urara (Permanent) redefine Cost recovery and offensive buffing across virtually every Total Assault and Grand Assault raid.',
    },
    {
      highlight: 'Core SS Reroll Anchors',
      text: 'Kisaki (1.8x EX damage multiplier), Dress Michiru (opening Cost reduction + cheap heal), Mika (guaranteed crit Piercing boss melter), and Swimsuit Shiroko.',
    },
    {
      highlight: 'Stopping Line',
      text: 'Stop once you hit Tutorial ★3 + 2–3 strong ★3 students including at least one SSS/SS core support (Swimsuit Hoshino, Urara, Kisaki, or Dress Michiru).',
    },
  ],
  pityHeaders: ['Banner Type', 'Base ★3 Rate', 'Featured Rate', 'Recruitment Spark (Pity)'],
  pityRows: [
    ['Standard / Pickup Recruitment', '3.0%', '0.7% Featured ★3', '200 Recruitment Points (24,000 Pyroxenes)'],
    ['Anniversary Festival Banner', '6.0% (Doubled)', '0.7% Featured Fest ★3', '200 Recruitment Points (does not carry over)'],
    ['Limited Dash (Starter 28d)', '3.0%', 'Fest Pool Eligible', '200 Recruitment Points'],
  ],
  units: [
    {
      slug: 'dress-hina',
      name: 'Dress Hina',
      rarity: '★3 (Fest)',
      tier: 'SSS',
      element: 'Explosive',
      role: 'Attacker',
      shortRole: 'Line Boss Nuker',
      weaponOrClass: 'Striker · MG',
      portraitUrl: '/banners/portraits/blue-archive/dress-hina.webp',
      summary:
        'Pinnacle Explosive hypercarry for Light Armor bosses. Enters a focused stance firing three devastating linear piercing shots with built-in Defense Penetration that obliterate raid HP bars.',
      strengths: [
        'Three-shot linear EX delivers the highest Explosive single-target and line burst in the game.',
        'Innate Defense Penetration bypasses high-DEF Total Assault bosses like Hieronymus and Kaiten.',
        'Scales explosively with Kisaki EX damage buff and Rio EX duplication.',
      ],
      bestEquipment: [
        { name: 'Destroyer (Unique Weapon UE40+)', rank: 'BiS', stats: 'ATK + Explosive Effectiveness', reason: 'Unlocks indoor/field mood scaling and huge base ATK needed for Torment clears.' },
        { name: 'Hat / Hairpin / Watch (T9)', rank: 'Core', stats: 'ATK% · HP · Crit Rate/DMG', reason: 'Maximizes raw ATK and critical consistency across all three stance shots.' },
      ],
      gearRecommendation: {
        name: 'T9 Hat + Hairpin + Watch',
        pieces: '3 Slots Maxed',
        priorityStats: 'ATK > Crit DMG > Crit Rate',
        note: 'Prioritize Hat and Watch to Tier 9 immediately so every EX burst crits cleanly during Kisaki windows.',
      },
      skillPriority: [
        { name: 'EX Skill', priority: 'Max (Lv.5)', note: 'Primary 3-shot burst source; mandatory Lv.5.' },
        { name: 'Passive Skill', priority: 'Max (Lv.10)', note: 'Boosts ATK and Explosive Effectiveness.' },
        { name: 'Sub Skill', priority: 'High (Lv.10)', note: 'Adds Defense Penetration and self-buffs during stance.' },
      ],
      dupePriority: [
        { level: 'UE40 (★5 + 2★ Weapon)', impact: 'Huge', summary: 'Core raid benchmark unlocking Enhanced Passive ATK scaling.' },
        { level: 'UE50 (Max Weapon)', impact: 'High', summary: 'Maximizes indoor terrain mood for Insane/Torment speedruns.' },
      ],
    },
    {
      slug: 'swimsuit-iroha',
      name: 'Swimsuit Iroha',
      rarity: '★3',
      tier: 'SSS',
      element: 'Explosive',
      role: 'Attacker',
      shortRole: 'Damage Accumulator DPS',
      weaponOrClass: 'Striker · Tactical',
      portraitUrl: '/banners/portraits/blue-archive/swimsuit-iroha.webp',
      summary:
        'Premier Explosive Striker tailored for double-attacker raid teams. Accumulates total ally damage dealt and detonates massive fixed bonus damage that ignores boss defenses.',
      strengths: [
        'Converts allied team damage into huge fixed additional damage procs.',
        'Excels alongside Dress Hina and Swimsuit Ibuki in dual-carry Explosive comps.',
        'Consistent high output even against high-DEF / damage-reduction gimmicks.',
      ],
      bestEquipment: [
        { name: 'Unique Weapon (UE40)', rank: 'BiS', stats: 'ATK + Bonus Damage Cap', reason: 'Raises damage accumulation cap and base ATK.' },
        { name: 'Gloves / Hairpin / Watch (T9)', rank: 'Core', stats: 'ATK · Accuracy · Crit', reason: 'Balances hit consistency and attack power.' },
      ],
      gearRecommendation: {
        name: 'T9 Gloves + Hairpin + Watch',
        pieces: '3 Slots Maxed',
        priorityStats: 'ATK > Crit Rate > HP',
        note: 'Upgrade Slot 1 offensive gear first to increase accumulated fixed-damage caps.',
      },
      skillPriority: [
        { name: 'EX Skill', priority: 'Max (Lv.5)', note: 'Core accumulation and detonation loop.' },
        { name: 'Sub Skill', priority: 'Max (Lv.10)', note: 'Amplifies bonus damage ratio.' },
        { name: 'Normal Skill', priority: 'High (Lv.7+)', note: 'Steady passive damage between rotations.' },
      ],
      dupePriority: [
        { level: 'UE40', impact: 'High', summary: 'Recommended breakpoint for Torment double-DPS setups.' },
      ],
    },
    {
      slug: 'swimsuit-hoshino',
      name: 'Swimsuit Hoshino',
      rarity: '★3 (Fest)',
      tier: 'SSS',
      rerollTier: 'SS',
      element: 'Explosive',
      role: 'Supporter',
      shortRole: 'Aura Buffer & Off-Tank',
      weaponOrClass: 'Striker · SG',
      portraitUrl: '/banners/portraits/blue-archive/swimsuit-hoshino.webp',
      summary:
        'The single most universal Striker support in Blue Archive. Deploys a wide stackable ATK + Explosive Effectiveness aura while passively accelerating EX Cost recovery and tanking frontline hits.',
      strengths: [
        'Stackable AoE ATK + massive Explosive Effectiveness buff lasts 50 seconds.',
        'Boosts team Cost Recovery speed while aura is active — useful even in off-color raids.',
        'Frontline Bag slot grants tank-tier durability without sacrificing a DPS slot.',
      ],
      bestEquipment: [
        { name: 'Eye of Horus (UE30–40)', rank: 'BiS', stats: 'HP + DEF', reason: 'Ensures effortless survival in Insane/Torment frontlines.' },
        { name: 'Shoes / Bag / Charm (T9)', rank: 'Core', stats: 'DEF · HP · Crit RES', reason: 'Max T9 Bag immediately for huge DEF jump.' },
      ],
      gearRecommendation: {
        name: 'T9 Bag + Shoes + Charm',
        pieces: 'Bag Priority #1',
        priorityStats: 'DEF > HP > Crit RES',
        note: 'T4+ Bag gives massive flat DEF; push Bag to T9 before anything else.',
      },
      skillPriority: [
        { name: 'EX Skill', priority: 'Max (Lv.5)', note: 'Scales Explosive Effectiveness and ATK aura.' },
        { name: 'Sub Skill', priority: 'Max (Lv.10)', note: 'Unlocks maximum Cost Recovery speed during EX.' },
        { name: 'Passive Skill', priority: 'High (Lv.7+)', note: 'Boosts HP/ATK for frontline tanking.' },
      ],
      dupePriority: [
        { level: 'UE30 (★5)', impact: 'High', summary: 'Plentiful bulk for nearly all Insane raids.' },
        { level: 'UE40', impact: 'Medium', summary: 'Extra DEF/HP buffer for extreme Torment tanking.' },
      ],
    },
    {
      slug: 'uniform-neru',
      name: 'Uniform Neru',
      rarity: '★3 (Fest)',
      tier: 'SSS',
      element: 'Piercing',
      role: 'Attacker',
      shortRole: '47-Hit Single Boss DPS',
      weaponOrClass: 'Striker · SMG',
      portraitUrl: '/banners/portraits/blue-archive/uniform-neru.webp',
      summary:
        'Top-tier single-target Piercing hypercarry whose evolving EX skill ramps stronger with every cast and unleashes a 47-hit barrage that shreds Heavy Armor bosses and hit-count shields.',
      strengths: [
        'Evolving EX skill scales higher with repeat casts over prolonged boss fights.',
        '47-hit multi-strike destroys hit-count mechanics instantly.',
        'Pair with Seia or Kisaki to cycle rapid high-multiplier EX windows.',
      ],
      bestEquipment: [
        { name: 'Unique Weapon (UE40+)', rank: 'BiS', stats: 'ATK + Crit DMG', reason: 'Major spike to multi-hit crit ceilings.' },
        { name: 'Gloves / Badge / Watch (T9)', rank: 'Core', stats: 'ATK · Crit Rate · HP', reason: 'Balances frontline survivability and crit rate.' },
      ],
      gearRecommendation: {
        name: 'T9 Gloves + Badge + Watch',
        pieces: '3 Slots Maxed',
        priorityStats: 'ATK > Crit DMG > Crit Rate',
        note: 'Max Gloves and Watch first to push every hit of the 47-hit EX into critical territory.',
      },
      skillPriority: [
        { name: 'EX Skill', priority: 'Max (Lv.5)', note: 'Primary evolving burst damage engine.' },
        { name: 'Passive Skill', priority: 'Max (Lv.10)', note: 'Core ATK/Crit scaling.' },
        { name: 'Sub Skill', priority: 'Max (Lv.10)', note: 'Bonus damage amplification per cast.' },
      ],
      dupePriority: [
        { level: 'UE40', impact: 'Huge', summary: 'Essential breakpoint for top Piercing Total Assault scores.' },
      ],
    },
    {
      slug: 'armed-hoshino',
      name: 'Armed Hoshino',
      rarity: '★3 (Fest)',
      tier: 'SSS',
      element: 'Mystic',
      role: 'Attacker / Tank',
      shortRole: 'Dual-Form Flex Carry',
      weaponOrClass: 'Striker · SG',
      portraitUrl: '/banners/portraits/blue-archive/armed-hoshino.webp',
      summary:
        'Unique dual-stance Mystic Festival powerhouse. Toggle freely on the formation screen between Defensive Tank (portable cover + DEF shred) and Offensive Attacker (85% DEF-ignoring AoE sweep).',
      strengths: [
        'Two meta units in one: switch between top Mystic Tank and top Mystic AoE Nuker pre-battle.',
        'Attacker form ignores 85% enemy DEF — shreds Perorozilla and high-armor Mystic waves.',
        'Tank form deploys cover and shreds boss DEF simultaneously.',
      ],
      bestEquipment: [
        { name: 'Tactical Shield & SG (UE40+)', rank: 'BiS', stats: 'ATK + HP', reason: 'Empowers both Defensive and Offensive stances.' },
        { name: 'Hat / Bag / Watch (T9)', rank: 'Core', stats: 'ATK · DEF · Crit', reason: 'Max all three slots so both stances hit peak benchmarks.' },
      ],
      gearRecommendation: {
        name: 'T9 Hat + Bag + Watch',
        pieces: '3 Slots Maxed',
        priorityStats: 'ATK > DEF > Crit DMG',
        note: 'Because Armed Hoshino flexes into both tanking and hypercarry roles, maxing all 3 slots pays double dividends.',
      },
      skillPriority: [
        { name: 'EX Skill', priority: 'Max (Lv.5)', note: 'Upgrades both Tank cover/shred and Attacker 85% DEF-ignore nuke.' },
        { name: 'Passive Skill', priority: 'Max (Lv.10)', note: 'Core ATK/HP boost across forms.' },
        { name: 'Sub Skill', priority: 'High (Lv.10)', note: 'Crucial damage/utility passive.' },
      ],
      dupePriority: [
        { level: 'UE40', impact: 'Huge', summary: 'Mandatory for Attacker-form Torment Mystic clears.' },
      ],
    },
    {
      slug: 'armed-aris',
      name: 'Armed Aris',
      rarity: '★3',
      tier: 'SSS',
      element: 'Mystic',
      role: 'Attacker',
      shortRole: '2x Charge Railgun DPS',
      weaponOrClass: 'Striker · RG',
      portraitUrl: '/banners/portraits/blue-archive/armed-aris.webp',
      summary:
        'Top Mystic burst cannon capable of charging up to two stages to multiply firepower dramatically. Because her entire damage profile counts as EX damage, she synergizes absurdly with Kisaki.',
      strengths: [
        '2-stage charge mechanic multiplies burst damage to raid-breaking peaks.',
        'All damage counts as EX-type, receiving full 1.8x amplification from Kisaki.',
        'Dominates single-target and linear Mystic Total Assault bosses.',
      ],
      bestEquipment: [
        { name: 'Railgun UE40+', rank: 'BiS', stats: 'ATK + Crit DMG', reason: 'Massive damage multiplier scaling on 2-charge EX.' },
        { name: 'Hat / Hairpin / Watch (T9)', rank: 'Core', stats: 'ATK · Crit Rate · Crit DMG', reason: 'Maximizes one-shot railgun burst consistency.' },
      ],
      gearRecommendation: {
        name: 'T9 Hat + Hairpin + Watch',
        pieces: '3 Slots Maxed',
        priorityStats: 'ATK > Crit DMG > Crit Rate',
        note: 'Pair with Kisaki and Swimsuit Nagisa for astronomical single-shot Mystic bursts.',
      },
      skillPriority: [
        { name: 'EX Skill', priority: 'Max (Lv.5)', note: 'Core charged burst damage.' },
        { name: 'Passive Skill', priority: 'Max (Lv.10)', note: 'ATK and Crit DMG scaling.' },
        { name: 'Sub Skill', priority: 'Max (Lv.10)', note: 'Enhances charged output.' },
      ],
      dupePriority: [
        { level: 'UE40–50', impact: 'Huge', summary: 'Primary hypercarry scaling investment for Mystic raids.' },
      ],
    },
    {
      slug: 'kei',
      name: 'Kei',
      rarity: '★3',
      tier: 'SSS',
      element: 'Mystic',
      role: 'Supporter',
      shortRole: '2-Cost Zone Buffer',
      weaponOrClass: 'Striker · AR',
      portraitUrl: '/banners/portraits/blue-archive/kei.webp',
      summary:
        'Ultra-efficient 2-Cost Mystic Striker buffer who deploys a wide field boosting ATK, Crit, and Mystic Effectiveness while triggering bonus linked hits whenever allies deal damage.',
      strengths: [
        'Ultra-cheap 2-Cost EX keeps raid skill cycling lightning-fast.',
        'Buffs ATK, Crit, and Mystic Effectiveness simultaneously in an area.',
        'Linked follow-up damage scales directly with top Mystic carries like Armed Aris.',
      ],
      bestEquipment: [
        { name: 'Unique Weapon (UE30+)', rank: 'BiS', stats: 'ATK + Buff Uptime', reason: 'Increases durability and sub-damage output.' },
        { name: 'Hat / Hairpin / Watch (T9)', rank: 'Core', stats: 'ATK · HP · Crit', reason: 'Boosts linked damage procs.' },
      ],
      gearRecommendation: {
        name: 'T9 Hat + Hairpin + Watch',
        pieces: '3 Slots',
        priorityStats: 'HP > ATK > Crit Rate',
        note: 'Safe investment even at ★3 for buff uptime; ★5+ improves Torment survival and sub-DPS.',
      },
      skillPriority: [
        { name: 'EX Skill', priority: 'Max (Lv.5)', note: 'Maxes ATK, Crit, and Mystic Effectiveness zone values.' },
        { name: 'Sub Skill', priority: 'Max (Lv.10)', note: 'Boosts linked additional damage.' },
        { name: 'Normal Skill', priority: 'High (Lv.7+)', note: 'Extra support utility.' },
      ],
      dupePriority: [
        { level: '★3 Baseline / UE30', impact: 'Medium', summary: 'Fully functional at ★3; UE30+ helps in Torment AoE fights.' },
      ],
    },
    {
      slug: 'swimsuit-hanako',
      name: 'Swimsuit Hanako',
      rarity: '★3 (Fest)',
      tier: 'SSS',
      element: 'Sonic',
      role: 'Attacker',
      shortRole: '2-Cost AoE Wave Sweeper',
      weaponOrClass: 'Striker · AR',
      portraitUrl: '/banners/portraits/blue-archive/swimsuit-hanako.webp',
      summary:
        'The undisputed queen of Sonic AoE clearing and rapid wave farming. Fires a massive fan-shaped 2-Cost EX repeatedly via her Water Gauge while placing a Defense-Down zone via Normal Skill.',
      strengths: [
        '2-Cost wide AoE EX can be fired back-to-back up to three times with Water Gauge stacks.',
        'Normal Skill applies AoE Defense Reduction with zero Cost spent.',
        'Dominates Kurokage, Joint Firing Drills, Missions, and PvP Tactical Challenge.',
      ],
      bestEquipment: [
        { name: 'Honest Wish (UE40+)', rank: 'BiS', stats: 'ATK + Sonic Mood', reason: 'Pushes multi-wave clearing into one-shot breakpoints.' },
        { name: 'Hat / Hairpin / Watch (T9)', rank: 'Core', stats: 'ATK · Crit Rate · Crit DMG', reason: 'Standard hypercarry offensive trio.' },
      ],
      gearRecommendation: {
        name: 'T9 Hat + Hairpin + Watch',
        pieces: '3 Slots Maxed',
        priorityStats: 'ATK > Crit DMG > Crit Rate',
        note: 'One of the highest-ROI investments in the entire game across PvE, raids, and PvP.',
      },
      skillPriority: [
        { name: 'EX Skill', priority: 'Max (Lv.5)', note: 'Spammable 2-Cost AoE burst.' },
        { name: 'Sub Skill', priority: 'Max (Lv.10)', note: 'Refills Water Gauge and boosts ATK.' },
        { name: 'Normal Skill', priority: 'Max (Lv.10)', note: 'Strong free AoE DEF shred.' },
      ],
      dupePriority: [
        { level: 'UE40–50', impact: 'Huge', summary: 'Core Festival carry worth taking all the way to UE50.' },
      ],
    },
    {
      slug: 'swimsuit-mika',
      name: 'Swimsuit Mika',
      rarity: '★3 (Fest)',
      tier: 'SSS',
      element: 'Sonic',
      role: 'Attacker',
      shortRole: 'Auto-Crit Sonic Boss DPS',
      weaponOrClass: 'Striker · SMG',
      portraitUrl: '/banners/portraits/blue-archive/swimsuit-mika.webp',
      summary:
        'Supreme single-target Sonic boss destroyer featuring permanent guaranteed critical hits, massive self-granted Sonic Effectiveness, and a rapid-fire stance that melts Elastic Armor bosses.',
      strengths: [
        'Permanent 100% guaranteed Crit removes RNG resets completely.',
        'Huge self Sonic Effectiveness bonus pairs cleanly with Swimsuit Nagisa Crit DMG buffs.',
        'Rapid-fire stance delivers unmatched single-target Sonic DPS.',
      ],
      bestEquipment: [
        { name: 'Unique Weapon (UE40–50)', rank: 'BiS', stats: 'ATK + Sonic Effectiveness', reason: 'Maximizes guaranteed-crit scaling.' },
        { name: 'Gloves / Badge / Watch (T9)', rank: 'Core', stats: 'ATK · HP · Crit DMG', reason: 'Watch boosts Crit DMG directly on every guaranteed crit.' },
      ],
      gearRecommendation: {
        name: 'T9 Gloves + Badge + Watch',
        pieces: '3 Slots Maxed',
        priorityStats: 'ATK > Crit DMG > HP',
        note: 'Because every hit crits automatically, Crit DMG buffs from Swimsuit Nagisa or Ako skyrocket her output.',
      },
      skillPriority: [
        { name: 'EX Skill', priority: 'Max (Lv.5)', note: 'Rapid-fire single-target Sonic nuke.' },
        { name: 'Sub Skill', priority: 'Max (Lv.10)', note: 'Guaranteed critical hit and damage scaling.' },
        { name: 'Passive Skill', priority: 'Max (Lv.10)', note: 'Pure ATK scaling.' },
      ],
      dupePriority: [
        { level: 'UE40–50', impact: 'Huge', summary: 'Top Sonic boss carry worth maximum investment.' },
      ],
    },
    {
      slug: 'swimsuit-ibuki',
      name: 'Swimsuit Ibuki',
      rarity: '★3',
      tier: 'SSS',
      element: 'Explosive',
      role: 'Supporter',
      shortRole: 'Dual-Carry Crit Buffer',
      weaponOrClass: 'Special · Support',
      portraitUrl: '/banners/portraits/blue-archive/swimsuit-ibuki.webp',
      summary:
        'Meta-defining Special supporter who designates two allied Strikers as Friends, granting both high-multiplier Crit DMG buffs simultaneously to supercharge double-attacker raid teams.',
      strengths: [
        'Buffs TWO allied carries simultaneously with massive Crit DMG multipliers.',
        'Core partner for Swimsuit Iroha + Dress Hina double-carry Explosive teams.',
        'Operates safely from the Special slot without taking frontline damage.',
      ],
      bestEquipment: [
        { name: 'Unique Weapon (UE30)', rank: 'Strong', stats: 'Stat Transfer ATK/HP', reason: 'Higher Special stats transfer 10% directly to all Strikers.' },
        { name: 'Watch / Necklace (T9)', rank: 'Core', stats: 'Crit · Healing · ATK', reason: 'Boosts shared Special stat transfer.' },
      ],
      gearRecommendation: {
        name: 'T9 Special Stat Transfer Gear',
        pieces: '3 Slots',
        priorityStats: 'ATK > HP > Healing',
        note: 'Usable right at ★3 for full EX buff ratios.',
      },
      skillPriority: [
        { name: 'EX Skill', priority: 'Max (Lv.5)', note: 'Dual-target Crit DMG buff scaling.' },
        { name: 'Sub Skill', priority: 'Max (Lv.10)', note: 'Team-wide passive offensive boost.' },
      ],
      dupePriority: [
        { level: '★3 Baseline', impact: 'Medium', summary: 'Full buff power at ★3; dupes only add Special stat transfer.' },
      ],
    },
    {
      slug: 'dress-michiru',
      name: 'Dress Michiru',
      rarity: '★3',
      tier: 'SSS',
      rerollTier: 'SS',
      element: 'Explosive',
      role: 'Healer',
      shortRole: 'Cost-Down 2-Cost Healer',
      weaponOrClass: 'Special · Healer',
      portraitUrl: '/banners/portraits/blue-archive/dress-michiru.webp',
      summary:
        'Top-tier Special Healer combining an opening EX Cost reduction Normal Skill with a lightning-fast 2-Cost single-target heal that accelerates skill rotation while keeping tanks topped off.',
      strengths: [
        'Opening Normal Skill cuts EX Cost by 1 right at battle start.',
        '2-Cost heal cycles your skill hand faster than any traditional healer.',
        'Top SS reroll anchor usable across all raid colors and story missions.',
      ],
      bestEquipment: [
        { name: 'Necklace (T9)', rank: 'BiS', stats: 'Healing% + CC Power', reason: 'Slot 3 Necklace directly multiplies single-target heal strength.' },
        { name: 'Hairpin (T9)', rank: 'Core', stats: 'HP Stat Transfer', reason: 'Adds team HP transfer.' },
      ],
      gearRecommendation: {
        name: 'T9 Necklace Priority',
        pieces: 'Slot 3 First',
        priorityStats: 'Healing > HP > ATK',
        note: 'Max Necklace to T9 immediately so 2-Cost heals top off frontline tanks effortlessly.',
      },
      skillPriority: [
        { name: 'EX Skill', priority: 'Max (Lv.5)', note: '2-Cost heal multiplier.' },
        { name: 'Normal Skill', priority: 'Max (Lv.10)', note: 'Opening Cost reduction utility.' },
        { name: 'Sub Skill', priority: 'High (Lv.7+)', note: 'Team support scaling.' },
      ],
      dupePriority: [
        { level: '★3–★4', impact: 'Medium', summary: 'Works smoothly at ★3; ★5/UE30 helps on Torment heal checks.' },
      ],
    },
    {
      slug: 'urara',
      name: 'Urara',
      rarity: '★3',
      tier: 'SSS',
      rerollTier: 'SS',
      element: 'Piercing',
      role: 'Supporter',
      shortRole: 'Cost-Over & ATK Buffer',
      weaponOrClass: 'Special · Support',
      portraitUrl: '/banners/portraits/blue-archive/urara.webp',
      summary:
        'Permanent-pool SSS Special powerhouse granting allies Cost Over (borrowing EX cost ahead of time), strong ATK buffs, and protective shielding — dominating modern Total Assault speedruns.',
      strengths: [
        'Grants Cost Over to unleash back-to-back EX burst combos without waiting.',
        'Combines ATK boost and emergency Shield in one Special slot.',
        'Permanent pool availability makes her the #1 non-limited reroll target.',
      ],
      bestEquipment: [
        { name: 'Necklace / Hat (T9)', rank: 'BiS', stats: 'Healing (Shield) + ATK Transfer', reason: 'Boosts Shield thickness and Striker ATK transfer.' },
      ],
      gearRecommendation: {
        name: 'T9 Necklace + ATK Slot',
        pieces: '3 Slots',
        priorityStats: 'Healing (Shield) > ATK > HP',
        note: 'Usable right out of the box at ★3 for maximum Cost Over & ATK buff efficiency.',
      },
      skillPriority: [
        { name: 'EX Skill', priority: 'Max (Lv.5)', note: 'Maximizes ATK buff and Shield scaling.' },
        { name: 'Sub Skill', priority: 'Max (Lv.10)', note: 'Passive team stat amplification.' },
      ],
      dupePriority: [
        { level: '★3 Baseline / UE30', impact: 'Medium', summary: 'Full utility unlocked at ★3.' },
      ],
    },
    {
      slug: 'rio',
      name: 'Rio',
      rarity: '★3 (Fest)',
      tier: 'SSS',
      element: 'Mystic',
      role: 'Supporter',
      shortRole: 'EX Skill Duplicator',
      weaponOrClass: 'Special · Support',
      portraitUrl: '/banners/portraits/blue-archive/rio.webp',
      summary:
        'Game-breaking Special strategist who spends only 2 Cost to clone an allied Striker’s EX Skill at -1 Cost while stacking a hefty ATK buff — letting your hypercarry fire twice inside one buff window.',
      strengths: [
        '2-Cost EX duplicates your main carry’s EX Skill with -1 Cost discount.',
        'Stacks a strong ATK buff simultaneously on the chosen carry.',
        'Mandatory core across Explosive, Piercing, Mystic, and Sonic speedruns.',
      ],
      bestEquipment: [
        { name: 'Unique Weapon (UE30+)', rank: 'BiS', stats: 'ATK Transfer + Buff Duration', reason: 'Extends buff duration and boosts team ATK transfer.' },
        { name: 'Hat / Watch (T9)', rank: 'Core', stats: 'ATK Transfer', reason: 'Higher Special ATK directly raises Striker ATK.' },
      ],
      gearRecommendation: {
        name: 'T9 ATK Transfer Slots',
        pieces: 'Hat Priority',
        priorityStats: 'ATK > HP',
        note: 'Pair Rio with Kisaki to let Dress Hina, Armed Aris, or Mika fire double EX nukes under 1.8x EX boost.',
      },
      skillPriority: [
        { name: 'EX Skill', priority: 'Max (Lv.5)', note: 'Maxes ATK buff alongside EX duplication.' },
        { name: 'Sub Skill', priority: 'Max (Lv.10)', note: 'Passive team attack scaling.' },
      ],
      dupePriority: [
        { level: 'UE40', impact: 'Medium', summary: 'Extends buff uptime cleanly for tight Torment timings.' },
      ],
    },
    {
      slug: 'kisaki',
      name: 'Kisaki',
      rarity: '★3',
      tier: 'SSS',
      rerollTier: 'SS',
      element: 'Sonic',
      role: 'Supporter',
      shortRole: '1.8x EX Damage Buffer',
      weaponOrClass: 'Special · Support',
      portraitUrl: '/banners/portraits/blue-archive/kisaki.webp',
      summary:
        'Universal Total Assault staple in the Special slot. Multiplies a single ally’s EX Skill damage by roughly 1.8x while adding a Shield and Cost Recovery passive — stacking multiplicatively with ATK and Crit buffers.',
      strengths: [
        'Dedicated EX Skill Damage multiplier (~1.8x) stacks cleanly with Swimsuit Hoshino, Rio, and Ako.',
        'Sub Skill accelerates team Cost Recovery passively across all 4 attack types.',
        'Permanent ★3 student and an immediate SS reroll jackpot.',
      ],
      bestEquipment: [
        { name: 'Necklace (T9)', rank: 'BiS', stats: 'Healing (Shield scaling)', reason: 'Strengthens Kisaki’s protective EX shield.' },
        { name: 'Unique Weapon (UE40)', rank: 'Endgame', stats: 'Buff Duration+', reason: 'UE40 extends the EX damage buff duration for multi-shot carries.' },
      ],
      gearRecommendation: {
        name: 'T9 Necklace + Hairpin',
        pieces: 'Necklace First',
        priorityStats: 'Healing > HP > ATK',
        note: 'Works brilliantly at ★3; UE40 Buff Duration is a luxury endgame upgrade for Dress Hina/Armed Aris.',
      },
      skillPriority: [
        { name: 'EX Skill', priority: 'Max (Lv.5)', note: 'Reaches full ~1.8x EX Damage multiplier.' },
        { name: 'Sub Skill', priority: 'Max (Lv.10)', note: 'Team-wide Cost Recovery boost.' },
      ],
      dupePriority: [
        { level: 'UE40', impact: 'High', summary: 'Extends EX damage buff window so slow-firing carries never drop buff.' },
      ],
    },
    {
      slug: 'swimsuit-nagisa',
      name: 'Swimsuit Nagisa',
      rarity: '★3',
      tier: 'SSS',
      element: 'Sonic',
      role: 'Supporter',
      shortRole: 'Cost-Over & Crit DMG+',
      weaponOrClass: 'Special · Support',
      portraitUrl: '/banners/portraits/blue-archive/swimsuit-nagisa.webp',
      summary:
        'Top-end Special Crit DMG buffer who surpasses classic Ako’s Crit DMG ceiling while supplying Cost Over — making her the undisputed partner for guaranteed-crit hypercarries like Mika and Swimsuit Mika.',
      strengths: [
        'Highest single-target Crit DMG multiplier in the game.',
        'Cost Over enables immediate burst execution without waiting for full bar.',
        'Synergizes effortlessly with Mika, Swimsuit Mika, and Armed Aris.',
      ],
      bestEquipment: [
        { name: 'Hat / Watch (T9)', rank: 'BiS', stats: 'ATK Stat Transfer', reason: 'Maximizes passive Striker ATK transfer.' },
      ],
      gearRecommendation: {
        name: 'T9 ATK Stat Transfer',
        pieces: '3 Slots',
        priorityStats: 'ATK > HP',
        note: 'Full Crit DMG buff unlocked right at ★3.',
      },
      skillPriority: [
        { name: 'EX Skill', priority: 'Max (Lv.5)', note: 'Maximizes Crit DMG buff and Cost Over efficiency.' },
        { name: 'Sub Skill', priority: 'Max (Lv.10)', note: 'Team Crit DMG aura.' },
      ],
      dupePriority: [
        { level: '★3 Baseline', impact: 'Medium', summary: 'Complete kit available at ★3.' },
      ],
    },
    {
      slug: 'camp-hare',
      name: 'Camp Hare',
      rarity: '★3',
      tier: 'SS',
      element: 'Explosive',
      role: 'Supporter',
      shortRole: '2-Cost Striker ATK Buffer',
      weaponOrClass: 'Striker · HG',
      portraitUrl: '/banners/portraits/blue-archive/camp-hare.webp',
      summary:
        'Premier 2-Cost Striker ATK buffer offering Himari-caliber single-target ATK amplification with long uptime, freeing up your Special slots for Kisaki and Swimsuit Nagisa.',
      strengths: [
        'Low 2-Cost EX grants huge single-target ATK buff directly from the Striker slot.',
        'Frees both Special slots for Kisaki + Rio/Swimsuit Nagisa.',
        'Long buff duration easily covers two back-to-back carry EX rotations.',
      ],
      bestEquipment: [
        { name: 'Hairpin / Charm (T9)', rank: 'BiS', stats: 'HP + Survival', reason: 'Keeps fragile backline support alive in Torment AoE.' },
      ],
      gearRecommendation: {
        name: 'T9 Hairpin + Charm',
        pieces: 'Survivability Focus',
        priorityStats: 'HP > DEF > ATK',
        note: 'Focus on survivability gear; her buff values scale solely off EX skill level.',
      },
      skillPriority: [
        { name: 'EX Skill', priority: 'Max (Lv.5)', note: 'Massive single-target ATK buff.' },
        { name: 'Normal Skill', priority: 'High (Lv.7+)', note: 'Bonus team utility.' },
      ],
      dupePriority: [
        { level: '★3–★5', impact: 'Medium', summary: '★3 handles Insane cleanly; ★5 helps survive Torment AoE.' },
      ],
    },
    {
      slug: 'idol-mari',
      name: 'Idol Mari',
      rarity: '★3 (Limited)',
      tier: 'SS',
      element: 'Explosive',
      role: 'Healer',
      shortRole: 'Overheal & Cost-Down',
      weaponOrClass: 'Striker · HG',
      portraitUrl: '/banners/portraits/blue-archive/idol-mari.webp',
      summary:
        'Top Striker Healer who grants overheal Max-HP buffers and discounts an ally’s EX Cost every three casts — dominating Hieronymus lantern healing and high-damage survival raids.',
      strengths: [
        'Overheal mechanic prevents one-shots on fragile carries.',
        'Every 3rd cast reduces allied EX Cost to speed up burst cycles.',
        'Striker slot healer frees Special slots for double buffers.',
      ],
      bestEquipment: [
        { name: 'Necklace (T9)', rank: 'BiS', stats: 'Healing% Maxed', reason: 'Pushes lantern and tank healing over one-cast thresholds.' },
      ],
      gearRecommendation: {
        name: 'T9 Necklace + Hairpin',
        pieces: 'Necklace #1',
        priorityStats: 'Healing > HP',
        note: 'Essential for Hieronymus and Geburah/Chokmah sustain phases.',
      },
      skillPriority: [
        { name: 'EX Skill', priority: 'Max (Lv.5)', note: 'Scales heal and overheal ceiling.' },
        { name: 'Sub Skill', priority: 'Max (Lv.10)', note: 'Powers Cost reduction and healing passive.' },
      ],
      dupePriority: [
        { level: 'UE30–40', impact: 'High', summary: 'Boosts Healing stat substantially for Torment heal checks.' },
      ],
    },
    {
      slug: 'mika',
      name: 'Mika',
      rarity: '★3 (Fest)',
      tier: 'SS',
      rerollTier: 'SS',
      element: 'Piercing',
      role: 'Attacker',
      shortRole: 'Auto-Crit Boss Destroyer',
      weaponOrClass: 'Striker · SMG',
      portraitUrl: '/banners/portraits/blue-archive/mika.webp',
      summary:
        'Iconic Heavy Armor boss slayer with 100% guaranteed critical hits, built-in damage reduction, and huge HP-scaling EX burst. Still an evergreen reroll and Total Assault cornerstone.',
      strengths: [
        'Every single attack is a guaranteed critical hit.',
        'High natural durability lets her survive frontline raid cleaves as an off-tank.',
        'Available from the Starter Limited Dash banner for new accounts.',
      ],
      bestEquipment: [
        { name: 'Quis ut Deus (UE40–50)', rank: 'BiS', stats: 'ATK + Piercing Mood', reason: 'Huge ATK and indoor mood multiplier.' },
        { name: 'Gloves / Badge / Watch (T9)', rank: 'Core', stats: 'ATK · HP · Crit DMG', reason: 'Max Gloves & Watch first for Crit DMG scaling.' },
      ],
      gearRecommendation: {
        name: 'T9 Gloves + Badge + Watch',
        pieces: '3 Slots Maxed',
        priorityStats: 'ATK > Crit DMG > HP',
        note: 'Pair with Kisaki and Swimsuit Nagisa to delete Heavy Armor bosses in seconds.',
      },
      skillPriority: [
        { name: 'EX Skill', priority: 'Max (Lv.5)', note: 'Massive single-target Piercing burst.' },
        { name: 'Sub Skill', priority: 'Max (Lv.10)', note: 'Guarantees 100% Crit and damage amp.' },
        { name: 'Passive Skill', priority: 'Max (Lv.10)', note: 'Pure ATK scaling.' },
      ],
      dupePriority: [
        { level: 'UE40–50', impact: 'Huge', summary: 'Core Piercing carry worth taking straight to UE50.' },
      ],
    },
    {
      slug: 'dress-aru',
      name: 'Dress Aru',
      rarity: '★3',
      tier: 'SS',
      element: 'Piercing',
      role: 'Supporter',
      shortRole: 'Striker Crit DMG Buffer',
      weaponOrClass: 'Striker · SR',
      portraitUrl: '/banners/portraits/blue-archive/dress-aru.webp',
      summary:
        'Top Striker-slot Crit DMG buffer who massively amplifies a single carry’s critical hits while lowering enemy Crit Resistance — unlocking double-buffer Special combos.',
      strengths: [
        'Delivers huge single-target Crit DMG buff directly from the Striker lineup.',
        'Lowers enemy Crit Resistance for non-guaranteed crit carries.',
        'Enables Camp Hare + Dress Aru + Kisaki + Rio hyper-buff stacks.',
      ],
      bestEquipment: [
        { name: 'Hairpin / Charm (T9)', rank: 'BiS', stats: 'HP + Survival', reason: 'Keeps her alive through raid AoE.' },
      ],
      gearRecommendation: {
        name: 'T9 Hairpin + Charm',
        pieces: 'Survival Slots',
        priorityStats: 'HP > DEF',
        note: 'Fully functional at ★3; invest in EX skill level first.',
      },
      skillPriority: [
        { name: 'EX Skill', priority: 'Max (Lv.5)', note: 'Maximizes Crit DMG buff ratio.' },
        { name: 'Normal Skill', priority: 'High (Lv.7+)', note: 'Crit Resistance debuff.' },
      ],
      dupePriority: [
        { level: '★3 Baseline', impact: 'Low', summary: 'Works cleanly at ★3.' },
      ],
    },
    {
      slug: 'seia',
      name: 'Seia',
      rarity: '★3',
      tier: 'SS',
      element: 'Piercing',
      role: 'Supporter',
      shortRole: 'Cost-Halving Buffer',
      weaponOrClass: 'Striker · Support',
      portraitUrl: '/banners/portraits/blue-archive/seia.webp',
      summary:
        'Premier Piercing Striker enabler who halves an allied Striker’s EX Cost for two full casts while granting Piercing Effectiveness and a protective Shield — supercharging 6-Cost carries like Mika.',
      strengths: [
        'Halves EX Cost for 2 casts — turns 6-Cost Mika EX into rapid 3-Cost nukes.',
        'Adds Piercing Effectiveness and Shield utility in one Striker slot.',
        'Upgrades classic Ui setups with stronger Piercing synergy and safety.',
      ],
      bestEquipment: [
        { name: 'Necklace / Hairpin (T9)', rank: 'BiS', stats: 'Healing (Shield) + HP', reason: 'Strengthens Shield and frontline durability.' },
      ],
      gearRecommendation: {
        name: 'T9 Necklace + Hairpin',
        pieces: 'Shield + HP',
        priorityStats: 'Healing > HP',
        note: 'Core partner for Mika, Uniform Neru, and high-Cost Piercing carries.',
      },
      skillPriority: [
        { name: 'EX Skill', priority: 'Max (Lv.5)', note: 'Cost-halving + Piercing Effectiveness + Shield.' },
        { name: 'Sub Skill', priority: 'High (Lv.10)', note: 'Passive team utility.' },
      ],
      dupePriority: [
        { level: '★3–UE30', impact: 'Medium', summary: 'Immediate meta impact at ★3.' },
      ],
    },
  ],
  teams: [
    {
      id: 'ba-explosive-raid',
      name: 'Explosive Light-Armor Hypercarry Squad',
      metaLabel: 'Explosive · Total Assault / Kaiten',
      summary:
        'Anchor with Swimsuit Hoshino’s 50s Explosive aura and Camp Hare’s 2-Cost ATK buff, then stack Kisaki (1.8x EX) and Rio (EX Clone) onto Dress Hina to fire six back-to-back linear nukes inside one buff window.',
      memberSlugs: ['dress-hina', 'swimsuit-hoshino', 'camp-hare', 'idol-mari', 'kisaki', 'rio'],
      substituteSlug: 'swimsuit-iroha',
      substituteNote: 'Swap in Swimsuit Iroha + Swimsuit Ibuki for double-attacker Light Armor raid bosses.',
    },
    {
      id: 'ba-piercing-raid',
      name: 'Piercing Heavy-Armor Boss Melter Squad',
      metaLabel: 'Piercing · Single-Target Bosses',
      summary:
        'Seia halves Mika’s and Uniform Neru’s EX Costs while Dress Aru and Swimsuit Nagisa stack massive Crit DMG onto guaranteed crits. Urara’s Cost Over enables instant double-EX kill combos.',
      memberSlugs: ['uniform-neru', 'mika', 'seia', 'dress-aru', 'urara', 'swimsuit-nagisa'],
      substituteSlug: 'kisaki',
      substituteNote: 'Replace Urara with Kisaki when you need raw 1.8x EX multiplier over burst timing.',
    },
    {
      id: 'ba-mystic-raid',
      name: 'Mystic Special-Armor Railgun Squad',
      metaLabel: 'Mystic · High-DEF Bosses',
      summary:
        'Armed Hoshino provides frontline tanking/DEF shred (or 85% DEF-ignore AoE) while Kei’s 2-Cost Mystic zone, Kisaki’s EX multiplier, and Rio’s EX duplication feed Armed Aris’s 2-charge railgun.',
      memberSlugs: ['armed-aris', 'armed-hoshino', 'kei', 'dress-michiru', 'kisaki', 'rio'],
      substituteSlug: 'swimsuit-hanako',
      substituteNote: 'Bring Swimsuit Hanako + Swimsuit Mika whenever switching to Sonic / Elastic Armor stages.',
    },
  ],
  codes: [],
  codesIntroNote:
    'No permanent global serial coupon code is currently active as of Dec 16, 2026. Claim free Pyroxenes directly from your in-game Mailbox during maintenance updates, Total Assault / Grand Assault rewards, and official livestream gift campaigns.',
  redeemSteps: [
    'On Android/PC, open Menu (top-right gear icon) -> Account -> Coupon and enter your uppercase event code.',
    'On iOS, copy your Member Code from Menu -> Account -> Customer Center and redeem it on the official Nexon Blue Archive Coupon Web Page.',
    'Collect delivered Pyroxenes and recruitment tickets directly from your in-game Mailbox within 7 days.',
  ],
  faqs: [
    {
      q: 'Who are the strongest SSS Students in Blue Archive right now?',
      a: 'Top SSS Students as of Dec 16, 2026 include Dress Hina, Swimsuit Hoshino, Swimsuit Iroha, Uniform Neru, Armed Hoshino, Armed Aris, Kei, Swimsuit Hanako, Swimsuit Mika, Kisaki, Rio, Urara, Dress Michiru, Swimsuit Nagisa, and Swimsuit Ibuki.',
    },
    {
      q: 'Who should beginners reroll for in Blue Archive?',
      a: 'Prioritize Swimsuit Hoshino (from Limited Dash Recruitment) and top permanent supports Urara, Kisaki, or Dress Michiru, plus Mika for Piercing bosses. Stop once you secure Tutorial ★3 plus 2–3 additional ★3 students.',
    },
    {
      q: 'How many Pyroxenes are needed for pity (spark) in Blue Archive?',
      a: '200 Recruitment Points guarantee the featured banner ★3 student, costing 24,000 Pyroxenes (200 pulls). Recruitment Points reset to Keystone Pieces when a banner ends, so only pull when you can spark.',
    },
  ],
};
