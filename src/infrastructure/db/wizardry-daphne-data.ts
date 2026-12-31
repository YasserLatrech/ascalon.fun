import type { GachaWikiDataset } from '@/domain/gacha-wiki';

export const WIZARDRY_DAPHNE_DATASET: GachaWikiDataset = {
  game: {
    slug: 'wizardry-daphne',
    name: 'Wizardry Variants Daphne',
    shortName: 'Wizardry Daphne',
    alternateNames: ['WizDaphne', 'Wizardry Daphne'],
    publisher: 'Drecom',
    genre: ['3D Dungeon Crawler RPG', 'Turn-Based RPG', 'Gacha RPG'],
    platforms: ['iOS', 'Android', 'Steam (PC)'],
    patchLabel: 'Dec 24, 2026 · Monk Class (Shamati) & Anemone Pickup',
    updatedAt: 'Dec 24, 2026',
    iconUrl: '/banners/games/wizardry-daphne-icon.webp',
    bannerUrl: '/banners/games/wizardry-daphne-hero.webp',
    cardBannerUrl: '/banners/games/wizardry-daphne-hero.webp',
    accentHex: '#f59e0b',
    activePillClass: 'border-amber-300/80 bg-[#f59e0b]',
    unitPluralLabel: 'Adventurers',
    unitSingularLabel: 'Adventurer',
    elementLabel: 'Alignment / Attr',
    roleLabel: 'Class',
    weaponLabel: 'Style',
    hubIntro:
      'Complete English strategy wiki for Wizardry Variants Daphne (updated Dec 31, 2026). Covers the top 20 SSS, SS, and S Legendary Adventurers led by New Year Shrine Maiden Alice (SSS — top pull priority!), Alice, Lanavaille, Yuzunamiki, and Protagonist, active Monk class debut featuring Shamati alongside the Anemone pickup, optimal 6-member Front/Back parties, and Tavern invite codes.',
    footerNote: 'Wizardry Variants Daphne Strategy Wiki, Adventurer Tier List & Party Builds.',
  },
  menuBanners: [
    {
      key: 'tier-list',
      label: 'Character Tier List',
      href: '/wizardry-daphne/tier-list',
      imageUrl: '/banners/menu/wizardry-daphne/tier-list.webp',
    },
    {
      key: 'reroll',
      label: 'Reroll & Gacha',
      href: '/wizardry-daphne/reroll',
      imageUrl: '/banners/menu/wizardry-daphne/reroll.webp',
    },
    {
      key: 'characters',
      label: 'All Adventurers',
      href: '/wizardry-daphne/characters',
      imageUrl: '/banners/menu/wizardry-daphne/characters.webp',
    },
    {
      key: 'teams',
      label: 'Best Party Comps',
      href: '/wizardry-daphne/teams',
      imageUrl: '/banners/menu/wizardry-daphne/teams.webp',
    },
    {
      key: 'codes',
      label: 'Invite & Codes',
      href: '/wizardry-daphne/codes',
      imageUrl: '/banners/menu/wizardry-daphne/codes.webp',
    },
  ],
  gachaBanners: [
    {
      id: 'wd-new-year-alice',
      title: 'New Year Shrine Maiden Alice (Snow-Sleeved Shrine Maiden) Pickup',
      period: 'Active New Year 2027 Rotation',
      priority: 'SS',
      bannerUrl: '/banners/gacha/wizardry-daphne/which-banner.webp',
      summary:
        'Top-priority New Year banner featuring SSS Priest/Mage New Year Alice: her inheritable passive refunds MP/SP on cast and merges with base Alice via Assimilation while adding damage-reduction utility for high-difficulty dungeons.',
      featuredNames: ['New Year Alice', 'Alice'],
    },
    {
      id: 'wd-unfading-flower-anemone',
      title: 'Unfading Flower: Anemone Pickup',
      period: 'Until Jan 20, 2027',
      priority: 'S',
      bannerUrl: '/banners/gacha/wizardry-daphne/anemone-banner.webp',
      summary:
        'High-value active banner featuring SS-tier support Anemone, prized for status-ailment boss resistance and reliable endgame utility.',
      featuredNames: ['Anemone'],
    },
    {
      id: 'wd-closed-eyed-shamati',
      title: 'Closed-Eyed Sacred Fist: Shamati (Monk Class) Pickup',
      period: 'Until Jan 13, 2027',
      priority: 'A',
      bannerUrl: '/banners/gacha/wizardry-daphne/shamati-banner.webp',
      summary:
        'Monk class debut banner featuring S-tier frontline striker Shamati alongside the Treasure of the Have-Nots event.',
      featuredNames: ['Shamati'],
    },
    {
      id: 'wd-rare-heroes-2',
      title: 'Rare Heroes II (Yursa / Linaria / Swimsuit Livana / Eternal Darkness Rinne)',
      period: 'Until Jan 20, 2027',
      priority: 'A',
      bannerUrl: '/banners/gacha/wizardry-daphne/rare-heroes-2.webp',
      summary:
        'Multi-pickup rerun banner highlighting SS-tier Eternal Darkness Rinne and S-tier cross-aura supporter Linaria.',
      featuredNames: ['Eternal Darkness Rinne', 'Linaria'],
    },
    {
      id: 'wd-heroic-domain-2',
      title: 'Chronicle of Domain Heroes Part 2 (Rinne / Sheririnya / Rafael / Elvin)',
      period: 'Until Jan 13, 2027',
      priority: 'A',
      bannerUrl: '/banners/gacha/wizardry-daphne/domain-heroes-2.webp',
      summary:
        'Features SS-tier sustain mage Sheririnya and fast-farming Ninja Rinne alongside Heroic Domain Season 2 rewards.',
      featuredNames: ['Sheririnya', 'Eternal Darkness Rinne'],
    },
  ],
  rerollSummary:
    'Rerolling in Wizardry Variants Daphne centers on securing irreplaceable dungeon infrastructure: Alice (turn-extending Evil Priest) and Lanavaille (post-battle HP recovery frontline). Combine the guaranteed Legendary Bone Picker + login rewards with ~40 starter pulls to launch with at least 4 Legendary Adventurers.',
  rerollPoints: [
    {
      highlight: '#1 Irreplaceable Target (Alice)',
      text: 'Alice extends buff/debuff durations by +1 turn, boosts MP, and amps back-row Evil/Neutral ally damage — zero substitutes exist.',
    },
    {
      highlight: 'Top Frontline Partner (Lanavaille / Wandering Lanavaille)',
      text: 'Automatically restores party HP after every single battle while buffing Good/Neutral front-row damage — cuts Abyss camp attrition drastically.',
    },
    {
      highlight: 'Stopping Line',
      text: 'Aim for 4+ total Legendary Adventurers (2 guaranteed via Bone Picker & starter rewards + 2 from ~40 pulls including at least Alice or Lanavaille).',
    },
  ],
  pityHeaders: ['Reversal / Banner System', 'Legendary Rate', 'Featured Rate', 'Exchange Pity'],
  pityRows: [
    ['Featured Adventurer Remains', '5.0% Legendary', '2.0% Featured Style', '100 Banner Points (Exchange Shop)'],
    ['Standard Adventurer Remains', '5.0% Legendary', 'Standard Pool', 'Guaranteed Bone Picker at Launch'],
    ['Heroic Domain Special Remains', '5.0% Legendary', 'Multi-Pickup Pool', '100 Banner Points'],
  ],
  units: [
    {
      slug: 'new-year-alice',
      name: 'New Year Shrine Maiden Alice',
      rarity: 'Legendary (Style)',
      tier: 'SSS',
      element: 'Evil · Priest',
      role: 'Support / Healer',
      shortRole: 'Meta Buff-Extender',
      weaponOrClass: 'Priest · Alternate Style',
      portraitUrl: '/banners/portraits/wizardry-daphne/new-year-alice.webp',
      summary:
        'Alternate seasonal style of the game’s #1 indispensable Priest, Alice. Shares and elevates Alice’s irreplaceable buff/debuff duration extension, massive MP pool, and row damage aura.',
      strengths: [
        'Inherits and merges directly with base Alice to amplify stats and passive levels.',
        'Extends party buffs and boss debuffs by extra turns — doubling spell efficiency.',
        'Back-row Evil/Neutral damage boost supercharges Yuzunamiki and Sheririnya.',
      ],
      bestEquipment: [
        { name: 'Two-Handed Sacred Staff (+20)', rank: 'BiS', stats: 'Divine Power + Action Speed', reason: 'Maximizes full-party Dios/Madios healing and turn order.' },
        { name: 'Steel/Ebonsteel Robe & Hood', rank: 'Core', stats: 'MP · RES · Action Speed', reason: 'Lets Alice buff before enemy boss actions.' },
      ],
      gearRecommendation: {
        name: 'Divine Power + Action Speed Set',
        pieces: 'Weapon + 4 Armor',
        priorityStats: 'Action Speed > Divine Power > MP > RES',
        note: 'Tune Action Speed so Alice acts right before your main DPS or immediately after boss debuffs.',
      },
      skillPriority: [
        { name: 'Blessing of Agora (Passive)', priority: 'Max First', note: 'Extends buff/debuff duration — core of all boss fights.' },
        { name: 'Madios / Party Heals', priority: 'High', note: 'Primary group recovery.' },
        { name: 'Labadios / Support Spells', priority: 'Medium', note: 'Utility AoE and cleansing.' },
      ],
      dupePriority: [
        { level: 'Discipline Lv.1 + Style Merge', impact: 'Huge', summary: 'Merging styles unlocks universal stat gains and extra skill inheritance.' },
      ],
    },
    {
      slug: 'alice',
      name: 'Alice',
      rarity: 'Legendary',
      tier: 'SSS',
      rerollTier: 'SS',
      element: 'Evil · Priest',
      role: 'Support / Healer',
      shortRole: 'Mandatory Priest Core',
      weaponOrClass: 'Priest / Mage Class Change',
      portraitUrl: '/banners/portraits/wizardry-daphne/alice.webp',
      summary:
        'The single highest-priority Adventurer in Wizardry Variants Daphne. Extends all applied buffs and debuffs, boasts huge MP reserves, and buffs same-row Evil/Neutral allies’ damage permanently.',
      strengths: [
        'Unique passive extends buff/debuff turn timers — unmatched across every Abyss floor.',
        'Class-change access to Mage lets her learn offensive AoE & debuffs while keeping Priest heals.',
        'Zero-cost row damage aura buffs Evil/Neutral backline partners passively.',
      ],
      bestEquipment: [
        { name: 'High-Tier Divine Staff', rank: 'BiS', stats: 'Divine Power + Magic Power', reason: 'Scales both Priest heals and inherited Mage spells.' },
      ],
      gearRecommendation: {
        name: 'Speed & Divine Power Caster Kit',
        pieces: 'Full Caster Set',
        priorityStats: 'Action Speed > Divine Power > Magic Power > MP',
        note: 'Do not start an account without Alice if rerolling — she fits 100% of endgame parties.',
      },
      skillPriority: [
        { name: 'Unique Turn-Extension Passive', priority: 'Max First', note: 'Core reason Alice is SSS.' },
        { name: 'Madios / Latumofis', priority: 'High', note: 'HP recovery and poison/status cures.' },
      ],
      dupePriority: [
        { level: 'Inherit + Discipline', impact: 'Huge', summary: 'Extra copies can even inherit her turn-extension skill onto other casters or boost Discipline.' },
      ],
    },
    {
      slug: 'wandering-lanavaille',
      name: 'Wandering Lanavaille',
      rarity: 'Legendary (Style)',
      tier: 'SSS',
      rerollTier: 'SS',
      element: 'Good · Knight',
      role: 'Frontline Tank / DPS',
      shortRole: 'Post-Battle Sustain Front',
      weaponOrClass: 'Knight / Fighter',
      portraitUrl: '/banners/portraits/wizardry-daphne/wandering-lanavaille.webp',
      summary:
        'Premier alternate style of Lanavaille combining automatic post-battle party HP recovery with a front-row Good/Neutral damage aura — essential for auto-farming and deep dungeon endurance.',
      strengths: [
        'Heals the entire party automatically after every victory for zero MP.',
        'Buffs front-row Good/Neutral allies (like Protagonist and Abenius) passively.',
        'Class change to Fighter unlocks top-tier melee DPS while keeping full sustain utility.',
      ],
      bestEquipment: [
        { name: 'Ebonsteel Two-Handed Axe / Sword', rank: 'BiS', stats: 'ATK + Surety (Crit)', reason: 'Maximizes Fighter-class frontline cleave and Heavy Attack output.' },
      ],
      gearRecommendation: {
        name: 'Evasion + ATK Frontline Set',
        pieces: '5-Piece Light/Heavy Mix',
        priorityStats: 'Evasion > ATK > Surety > Action Speed',
        note: 'Stacking Evasion on frontline Fighters outperforms raw DEF in Abyss endgame.',
      },
      skillPriority: [
        { name: 'Queen of War & Love (Post-Battle Heal)', priority: 'Max First', note: 'Scales free HP recovery every fight.' },
        { name: 'Heavy Attack / Full Power Strike', priority: 'High', note: 'Core boss nuke after Fighter class change.' },
      ],
      dupePriority: [
        { level: 'Skill Lv.3+ & Style Merge', impact: 'High', summary: 'Pushes post-battle HP healing high enough to auto-farm indefinitely without camps.' },
      ],
    },
    {
      slug: 'lanavaille',
      name: 'Lanavaille',
      rarity: 'Legendary',
      tier: 'SSS',
      rerollTier: 'SS',
      element: 'Good · Knight',
      role: 'Frontline Tank / DPS',
      shortRole: 'Evergreen Frontline Core',
      weaponOrClass: 'Knight / Fighter',
      portraitUrl: '/banners/portraits/wizardry-daphne/lanavaille.webp',
      summary:
        'Permanent Legendary frontline anchor who heals the entire party after every combat encounter and boosts Good/Neutral frontline ally damage — never leaves your exploring party.',
      strengths: [
        'Zero-MP party heal after every battle eliminates dungeon attrition.',
        'Front-row damage aura stacks naturally with Protagonist and Abenius.',
        'Smoothly reclasses into Fighter for huge melee DPS.',
      ],
      bestEquipment: [
        { name: 'High-Refinement Sword + Shield / 2H Axe', rank: 'BiS', stats: 'ATK · Evasion · Surety', reason: 'Flexible between Knight tanking and Fighter DPS.' },
      ],
      gearRecommendation: {
        name: 'Frontline Evasion / ATK Kit',
        pieces: 'Full Frontline',
        priorityStats: 'Evasion > ATK > Surety > HP',
        note: 'Pair with Alice in the back row for the strongest Good-front / Evil-back 6-person formation.',
      },
      skillPriority: [
        { name: 'Post-Battle Heal Passive', priority: 'Max First', note: 'Core exploration infrastructure.' },
        { name: 'Knight’s Defense / Heavy Attack', priority: 'High', note: 'Boss mitigation or Fighter burst.' },
      ],
      dupePriority: [
        { level: 'Skill Lv.3+', impact: 'High', summary: 'Significant boost to automatic post-combat party recovery.' },
      ],
    },
    {
      slug: 'princess-lanavaille',
      name: 'Princess Lanavaille',
      rarity: 'Legendary (Style)',
      tier: 'SSS',
      element: 'Good · Knight',
      role: 'Frontline Tank / DPS',
      shortRole: 'Royal Frontline Anchor',
      weaponOrClass: 'Knight / Fighter Style',
      portraitUrl: '/banners/portraits/wizardry-daphne/princess-lanavaille.webp',
      summary:
        'Newest royal alternate style of Lanavaille, earning immediate SSS ranking across both exploration and high-difficulty bosses through style-merged stat ceilings and frontline utility.',
      strengths: [
        'Shares full Lanavaille passive sustain and Good/Neutral front-row damage aura.',
        'Style merging grants permanent bonus stats across all Lanavaille forms.',
        'Excels in both daily farming and multi-phase endgame boss encounters.',
      ],
      bestEquipment: [
        { name: 'Ebonsteel Sword / Axe (+20)', rank: 'BiS', stats: 'ATK + Surety', reason: 'Maximizes frontline output.' },
      ],
      gearRecommendation: {
        name: 'Evasion + Surety Frontline',
        pieces: '5-Piece',
        priorityStats: 'Evasion > ATK > Surety',
        note: 'Merge with standard/Wandering Lanavaille for peak stats.',
      },
      skillPriority: [
        { name: 'Unique Royal Style Passive', priority: 'Max First', note: 'Elevates team sustain and frontline impact.' },
      ],
      dupePriority: [
        { level: 'Style Merge + Discipline', impact: 'High', summary: 'Unlocks top stat cap across all Lanavaille styles.' },
      ],
    },
    {
      slug: 'yuzunamiki',
      name: 'Yuzunamiki',
      rarity: 'Legendary',
      tier: 'SSS',
      element: 'Evil · Ninja',
      role: 'Main DPS',
      shortRole: '6-Hit Debuff Assassin',
      weaponOrClass: 'Ninja · Kunai / Dagger',
      portraitUrl: '/banners/portraits/wizardry-daphne/yuzunamiki.webp',
      summary:
        'Peak physical DPS in Wizardry Variants Daphne. Combines a Damage-Taken-Up debuff with a devastating up-to-6-hit signature skill that dominates both AoE wave sweeps and single-target bosses.',
      strengths: [
        'Up to 6 consecutive strikes deliver unrivaled burst and critical procs.',
        'Inflicts Damage-Taken-Up debuff that amps the entire party’s output.',
        'Backline-safe ranged/kunai reach benefits directly from Alice’s Evil row aura.',
      ],
      bestEquipment: [
        { name: 'Dual Kunai / High-Surety Daggers (+20)', rank: 'BiS', stats: 'ATK · Surety · Action Speed', reason: 'Multiplies 6-hit critical bursts from the back row.' },
      ],
      gearRecommendation: {
        name: 'High Surety + ATK Ninja Kit',
        pieces: 'Dual Wield + Light Armor',
        priorityStats: 'ATK > Surety > Action Speed > Evasion',
        note: 'Position in the back row beside Alice to stack Evil row damage aura effortlessly.',
      },
      skillPriority: [
        { name: '6-Hit Signature Skill', priority: 'Max First', note: 'Primary boss-deleting burst.' },
        { name: 'Ninja Crit & Evasion Passives', priority: 'High', note: 'Maximizes crit consistency.' },
      ],
      dupePriority: [
        { level: 'Discipline Lv.2+', impact: 'Huge', summary: 'Directly raises ATK and Surety on every hit.' },
      ],
    },
    {
      slug: 'protagonist',
      name: 'Protagonist',
      rarity: 'Main Hero',
      tier: 'SSS',
      element: 'Neutral · Flex',
      role: 'Omni-Class Carry',
      shortRole: 'All-Class Main Hero',
      weaponOrClass: 'Fighter / Knight / Thief / Mage / Priest / Samurai',
      portraitUrl: '/banners/portraits/wizardry-daphne/protagonist.webp',
      summary:
        'Mandatory party leader who scales into one of the strongest characters in the entire game via the Well of the Mind stat tree, unrestricted cross-class passives, and Chronostasis Lv.2 turn control.',
      strengths: [
        'Can master and carry passives across Fighter, Knight, Thief, Mage, Priest, and Samurai.',
        'Well of the Mind lets you customize element, resistances, and stat peaks for any boss.',
        'Chronostasis Lv.2 delays deadly boss turns on command.',
      ],
      bestEquipment: [
        { name: 'Class-Matched +20 Ebonsteel Weapon', rank: 'BiS', stats: 'ATK · Surety · Evasion', reason: 'Fighter/Samurai weapons maximize frontline carry burst.' },
      ],
      gearRecommendation: {
        name: 'Frontline Evasion + ATK Fighter/Samurai',
        pieces: '5-Piece',
        priorityStats: 'ATK > Evasion > Surety > Action Speed',
        note: 'Level Fighter, Thief (Evasion), and Knight passives to stack massive free stats.',
      },
      skillPriority: [
        { name: 'Chronostasis (Lv.2)', priority: 'Max First', note: 'Game-changing turn delay on endgame bosses.' },
        { name: 'Full Power Strike / Heavy Attack', priority: 'High', note: 'Top single-target melee finisher.' },
      ],
      dupePriority: [
        { level: 'Well of the Mind Unlocks', impact: 'Huge', summary: 'Free progression unlocks massive base stats and Lantern nodes.' },
      ],
    },
    {
      slug: 'anniv-abenius',
      name: '1.5th Anniv Abenius',
      rarity: 'Legendary (Style)',
      tier: 'SS',
      element: 'Light · Good',
      role: 'Speed DPS',
      shortRole: 'Preemptive Farming Ace',
      weaponOrClass: 'Fighter · Alternate Style',
      portraitUrl: '/banners/portraits/wizardry-daphne/anniv-abenius.webp',
      summary:
        'Limited 1.5th Anniversary style of Abenius packing ferocious opening-turn preemptive strikes and follow-up hits — making her the undisputed queen of high-speed auto-farming.',
      strengths: [
        'Preemptive battle-start strike eliminates mobs before enemies even act.',
        'Follow-up attack passive triggers extra free damage during every turn.',
        'Good alignment slots straight into Lanavaille’s front-row buff aura.',
      ],
      bestEquipment: [
        { name: 'High-ATK One/Two-Handed Sword (+20)', rank: 'BiS', stats: 'ATK + Surety + Speed', reason: 'Turns opening preemptive strikes into instant one-shots.' },
      ],
      gearRecommendation: {
        name: 'ATK + Surety Speed-Farm Set',
        pieces: '5-Piece',
        priorityStats: 'ATK > Surety > Evasion > Action Speed',
        note: 'Stack ATK high enough to one-shot regular dungeon foes on Turn 0.',
      },
      skillPriority: [
        { name: 'Preemptive & Follow-Up Passives', priority: 'Max First', note: 'Core farming engine.' },
      ],
      dupePriority: [
        { level: 'Style Merge + Discipline', impact: 'High', summary: 'Raises Turn-0 one-shot thresholds.' },
      ],
    },
    {
      slug: 'abenius',
      name: 'Abenius',
      rarity: 'Legendary',
      tier: 'SS',
      rerollTier: 'S',
      element: 'Light · Good',
      role: 'Frontline DPS',
      shortRole: 'Beast-Slayer Fighter',
      weaponOrClass: 'Human Fighter',
      portraitUrl: '/banners/portraits/wizardry-daphne/abenius.webp',
      summary:
        'High-tempo Good-aligned Fighter specializing in Magical Beast slaying and Turn-0 opening attacks that speed up every dungeon run and pair cleanly with Lanavaille.',
      strengths: [
        'Free battle-start attack cuts encounter duration dramatically.',
        'Strong bonus damage against Magical Beast enemies and bosses.',
        'Good alignment activates Lanavaille’s frontline row aura.',
      ],
      bestEquipment: [
        { name: 'Ebonsteel Sword / Axe (+20)', rank: 'BiS', stats: 'ATK · Surety · Evasion', reason: 'Balances high burst and frontline dodging.' },
      ],
      gearRecommendation: {
        name: 'Frontline Fighter Evasion + ATK',
        pieces: '5-Piece',
        priorityStats: 'ATK > Evasion > Surety',
        note: 'Strong S-rank reroll bonus alongside Alice and Lanavaille.',
      },
      skillPriority: [
        { name: 'Opening Strike Passive', priority: 'Max First', note: 'Boosts Turn-0 damage.' },
      ],
      dupePriority: [
        { level: 'Discipline Lv.1+', impact: 'Medium', summary: 'Clean ATK boost for farming speed.' },
      ],
    },
    {
      slug: 'fallen-star-alboris',
      name: 'Fallen Star Alboris',
      rarity: 'Legendary (Style)',
      tier: 'SS',
      element: 'Earth · Neutral',
      role: 'Buffer / Sub-DPS',
      shortRole: 'Column Buff & Extra-Turn',
      weaponOrClass: 'Thief · Alternate Style',
      portraitUrl: '/banners/portraits/wizardry-daphne/fallen-star-alboris.webp',
      summary:
        'Alternate style of Alboris providing strong vertical-column attack buffs (covering both himself and his paired front/back partner) plus conditional extra-action procs.',
      strengths: [
        'Vertical column ATK buff empowers both front and back carries simultaneously.',
        'Conditional extra-action passive grants bonus utility and burst turns.',
        'Neutral alignment fits seamlessly into both Good and Evil row buffs.',
      ],
      bestEquipment: [
        { name: 'High-Surety Bow / Dagger (+20)', rank: 'BiS', stats: 'Surety · ATK · Action Speed', reason: 'Maximizes Thief precision and turn priority.' },
      ],
      gearRecommendation: {
        name: 'Speed + Surety Thief Set',
        pieces: '5-Piece',
        priorityStats: 'Action Speed > Surety > Evasion > ATK',
        note: 'Place in the same column as your main boss killer to maximize column buff uptime.',
      },
      skillPriority: [
        { name: 'Column ATK Buff Skill', priority: 'Max First', note: 'Core team damage amplifier.' },
      ],
      dupePriority: [
        { level: 'Style Merge', impact: 'Medium', summary: 'Combines base Alboris trap utility with column buffs.' },
      ],
    },
    {
      slug: 'alboris',
      name: 'Alboris',
      rarity: 'Legendary',
      tier: 'SS',
      element: 'Earth · Neutral',
      role: 'Utility / Sub-DPS',
      shortRole: 'Speed & DEF-Pen Thief',
      weaponOrClass: 'Elf Thief',
      portraitUrl: '/banners/portraits/wizardry-daphne/alboris.webp',
      summary:
        'Top-tier Neutral Elf Thief who boosts adjacent Neutral/Evil allies’ Evasion and Action Speed while packing a DEF-penetrating signature strike with self-haste.',
      strengths: [
        'Adjacent Neutral/Evil Evasion & Action Speed aura elevates party survivability.',
        'DEF-penetrating unique attack punches through armored Abyss bosses.',
        'Top chest trap detection and disarm reliability.',
      ],
      bestEquipment: [
        { name: 'High-Tier Bow (+20)', rank: 'BiS', stats: 'ATK · Surety · Detect', reason: 'Full damage from back row with zero reach penalty.' },
      ],
      gearRecommendation: {
        name: 'Action Speed + Evasion Thief Kit',
        pieces: '5-Piece',
        priorityStats: 'Action Speed > Evasion > Surety > ATK',
        note: 'Flexible Neutral alignment works beside Alice or Lanavaille.',
      },
      skillPriority: [
        { name: 'Signature DEF-Pen Strike', priority: 'Max First', note: 'Reliable armor-piercing damage.' },
      ],
      dupePriority: [
        { level: 'Discipline Lv.1', impact: 'Medium', summary: 'Boosts speed and trap stats.' },
      ],
    },
    {
      slug: 'dreaming-sheririnya',
      name: 'Dreaming Sheririnya',
      rarity: 'Legendary (Style)',
      tier: 'SS',
      element: 'Dark · Evil',
      role: 'AoE Mage',
      shortRole: 'Infinite-MP AoE Sweeper',
      weaponOrClass: 'Mage / Priest Style',
      portraitUrl: '/banners/portraits/wizardry-daphne/dreaming-sheririnya.webp',
      summary:
        'Alternate style of Sheririnya combining massive Dark AoE magic with automatic MP regeneration — letting her spam screen-clearing spells across prolonged dungeon farms effortlessly.',
      strengths: [
        'Automatic MP recovery sustains nonstop AoE spellcasting without inn trips.',
        'Evil alignment slots straight into Alice’s back-row damage buff.',
        'High-multiplier AoE sweeps multi-enemy Abyss waves in one cast.',
      ],
      bestEquipment: [
        { name: 'Two-Handed Arcane Staff (+20)', rank: 'BiS', stats: 'Magic Power + Action Speed', reason: 'Maximizes AoE wipe thresholds.' },
      ],
      gearRecommendation: {
        name: 'Magic Power + Speed Mage Set',
        pieces: '5-Piece Caster',
        priorityStats: 'Magic Power > Action Speed > MP',
        note: 'Outspeed enemy mages so Dreaming Sheririnya wipes waves on Turn 1.',
      },
      skillPriority: [
        { name: 'Signature AoE Dark Spell', priority: 'Max First', note: 'Core wave-clearing nuke.' },
      ],
      dupePriority: [
        { level: 'Style Merge', impact: 'High', summary: 'Unlocks maximum Magic Power and MP sustain.' },
      ],
    },
    {
      slug: 'sheririnya',
      name: 'Sheririnya',
      rarity: 'Legendary',
      tier: 'SS',
      element: 'Dark · Evil',
      role: 'AoE Mage',
      shortRole: 'MP-Sustain Elf Mage',
      weaponOrClass: 'Elf Mage',
      portraitUrl: '/banners/portraits/wizardry-daphne/sheririnya.webp',
      summary:
        'The strongest endurance Mage in Wizardry Variants Daphne. Features instant MP regeneration for endless dungeon stamina plus an automatic counterattack trigger even while asleep.',
      strengths: [
        'Instant MP recovery gives her the highest dungeon sustain of any Mage.',
        'Auto-attack while asleep turns crowd control into free damage.',
        'Evil alignment pairs naturally with Alice in the back row.',
      ],
      bestEquipment: [
        { name: 'Arcane Staff (+20)', rank: 'BiS', stats: 'Magic Power + Action Speed', reason: 'Maximizes AoE and single-target spell output.' },
      ],
      gearRecommendation: {
        name: 'Magic Power Caster Kit',
        pieces: '5-Piece Caster',
        priorityStats: 'Magic Power > Action Speed > MP',
        note: 'Top core Mage for both general clearing and auto-farming squads.',
      },
      skillPriority: [
        { name: 'MP Sustain Passive', priority: 'Max First', note: 'Eliminates caster MP bottlenecks.' },
      ],
      dupePriority: [
        { level: 'Discipline Lv.1+', impact: 'Medium', summary: 'Raises Magic Power and max MP.' },
      ],
    },
    {
      slug: 'arianote',
      name: 'Arianote',
      rarity: 'Legendary',
      tier: 'SS',
      element: 'Light · Good',
      role: 'Boss Tank',
      shortRole: 'Auto-Guard Cover Knight',
      weaponOrClass: 'Knight · Tank',
      portraitUrl: '/banners/portraits/wizardry-daphne/arianote.webp',
      summary:
        'Premier endgame boss Knight boasting automatic Defend triggers and Cover (intercepting deadly boss attacks aimed at allies) — the gold standard tank for high-difficulty Abyss bosses.',
      strengths: [
        'Automatic Defend triggers dramatically cut incoming boss burst damage.',
        'Cover skill shields fragile teammates from lethal single-target nukes.',
        'Good alignment pairs directly with Lanavaille in the frontline.',
      ],
      bestEquipment: [
        { name: 'Heavy Shield + One-Handed Sword (+20)', rank: 'BiS', stats: 'DEF · RES · HP · Evasion', reason: 'Maximizes damage soak during Cover turns.' },
      ],
      gearRecommendation: {
        name: 'Pure Boss Tank Set',
        pieces: 'Shield + Heavy Armor',
        priorityStats: 'HP > DEF > RES > Evasion',
        note: 'Core frontline anchor for High-Difficulty boss parties.',
      },
      skillPriority: [
        { name: 'Cover / Auto-Guard Passives', priority: 'Max First', note: 'Core team survival tools.' },
      ],
      dupePriority: [
        { level: 'Discipline Lv.1+', impact: 'Medium', summary: 'Boosts HP and defensive ceilings.' },
      ],
    },
    {
      slug: 'eternal-rinne',
      name: 'Eternal Darkness Rinne',
      rarity: 'Legendary (Style)',
      tier: 'SS',
      element: 'Dark · Evil',
      role: 'Speed DPS',
      shortRole: '3-Target Crit Ninja',
      weaponOrClass: 'Ninja · Dagger',
      portraitUrl: '/banners/portraits/wizardry-daphne/eternal-rinne.webp',
      summary:
        'Specialized auto-farming Ninja style combining lethal Dagger critical scaling with a guaranteed 3-distinct-enemy multi-strike that shreds mob formations in a single turn.',
      strengths: [
        'Guaranteed 3-distinct-target strike clears backline mobs reliably on Auto.',
        'High Dagger critical chance triggers instant kills on fragile enemies.',
        'Evil alignment receives Alice’s back-row damage boost.',
      ],
      bestEquipment: [
        { name: 'Dual High-Surety Daggers (+20)', rank: 'BiS', stats: 'ATK · Surety · Speed', reason: 'Maximizes 3-target crit sweeps.' },
      ],
      gearRecommendation: {
        name: 'Auto-Farm Surety + Speed Kit',
        pieces: 'Dual Daggers + Light',
        priorityStats: 'Surety > ATK > Action Speed',
        note: 'Core slot in Auto-Farm speed parties alongside Yuzunamiki and Abenius.',
      },
      skillPriority: [
        { name: '3-Target Signature Strike', priority: 'Max First', note: 'Fastest wave-clearing physical skill.' },
      ],
      dupePriority: [
        { level: 'Style Merge', impact: 'High', summary: 'Raises crit and ATK consistency.' },
      ],
    },
    {
      slug: 'anemone',
      name: 'Anemone',
      rarity: 'Legendary',
      tier: 'SS',
      element: 'Light · Good',
      role: 'Healer / Buffer',
      shortRole: 'Front-ATK & Cleanse Healer',
      weaponOrClass: 'Healer · Support',
      portraitUrl: '/banners/portraits/wizardry-daphne/anemone.webp',
      summary:
        'Top status-ailment specialist and offensive Healer whose unique skill dramatically boosts frontline physical ATK while cleansing crippling boss debuffs.',
      strengths: [
        'Massive frontline ATK buff turns physical boss rushes into quick kills.',
        'Reliable status-ailment mitigation prevents team wipes.',
        'Good alignment synergizes cleanly with Good frontline units.',
      ],
      bestEquipment: [
        { name: 'Healing Staff (+20)', rank: 'BiS', stats: 'Divine Power · Speed · RES', reason: 'Ensures fast cleansing before allies lose turns.' },
      ],
      gearRecommendation: {
        name: 'RES + Speed Healer Kit',
        pieces: '5-Piece Caster',
        priorityStats: 'RES > Action Speed > Divine Power',
        note: 'Stack Status Resistance so Anemone stays free to cleanse the rest of the team.',
      },
      skillPriority: [
        { name: 'Frontline ATK Buff + Cleanse', priority: 'Max First', note: 'Core utility package.' },
      ],
      dupePriority: [
        { level: 'Discipline Lv.1', impact: 'Medium', summary: 'Improves RES and MP reserves.' },
      ],
    },
    {
      slug: 'felicia',
      name: 'Felicia',
      rarity: 'Legendary',
      tier: 'SS',
      element: 'Dark · Evil',
      role: 'Healer',
      shortRole: 'Evil-Row Low-Cost Healer',
      weaponOrClass: 'Healer · Support',
      portraitUrl: '/banners/portraits/wizardry-daphne/felicia.webp',
      summary:
        'Premier Evil-aligned Healer who coexists seamlessly with Alice’s back-row aura while providing ultra-efficient low-MP full-party healing for marathon boss battles.',
      strengths: [
        'Evil alignment preserves Alice’s back-row Evil/Neutral damage aura.',
        'Low-cost party heal stretches MP pools across grueling multi-phase bosses.',
        'Core partner in high-difficulty boss parties alongside Alice and Arianote.',
      ],
      bestEquipment: [
        { name: 'Divine Staff (+20)', rank: 'BiS', stats: 'Divine Power · MP · Speed', reason: 'Maximizes low-cost heal efficiency.' },
      ],
      gearRecommendation: {
        name: 'MP Efficiency + Speed Kit',
        pieces: '5-Piece Caster',
        priorityStats: 'Divine Power > Action Speed > MP',
        note: 'Slot into back row beside Alice and Yuzunamiki for maximum endgame stability.',
      },
      skillPriority: [
        { name: 'Low-Cost Party Heal', priority: 'Max First', note: 'Top MP-to-HP healing efficiency.' },
      ],
      dupePriority: [
        { level: 'Discipline Lv.1', impact: 'Medium', summary: 'Extra MP and Divine Power.' },
      ],
    },
    {
      slug: 'trained-berkanan',
      name: 'Trained Berkanan',
      rarity: 'Legendary (Style)',
      tier: 'S',
      element: 'Fire · Good',
      role: 'Hybrid DPS',
      shortRole: 'Physical / Magic Hybrid',
      weaponOrClass: 'Mage · Hybrid Style',
      portraitUrl: '/banners/portraits/wizardry-daphne/trained-berkanan.webp',
      summary:
        'Versatile hybrid attacker who wields Mage spellcasting alongside pseudo-Fighter Full Power Strike and Earth-Cleaving blows — bypassing both physical-immune and magic-resistant bosses.',
      strengths: [
        'Dual physical + magical damage options counter every boss resistance gimmick.',
        'Strong single-target burst without switching party slots.',
      ],
      bestEquipment: [
        { name: 'Hybrid Staff / Sword (+20)', rank: 'BiS', stats: 'ATK + Magic Power', reason: 'Scales both damage profiles cleanly.' },
      ],
      gearRecommendation: {
        name: 'Hybrid ATK / Magic Power Set',
        pieces: '5-Piece',
        priorityStats: 'ATK > Magic Power > Surety',
        note: 'Great flexible flex slot for multi-gimmick dungeons.',
      },
      skillPriority: [
        { name: 'Hybrid Signature Finisher', priority: 'Max First', note: 'Core dual-scaling burst.' },
      ],
      dupePriority: [
        { level: 'Style Merge', impact: 'Medium', summary: 'Solid hybrid stat ceiling.' },
      ],
    },
    {
      slug: 'iarumas',
      name: 'Iarumas',
      rarity: 'Legendary',
      tier: 'S',
      element: 'Neutral · Flex',
      role: 'Hybrid DPS',
      shortRole: 'All-Range Hybrid Carry',
      weaponOrClass: 'Samurai / Hybrid',
      portraitUrl: '/banners/portraits/wizardry-daphne/iarumas.webp',
      summary:
        'All-purpose Neutral-aligned hybrid carry able to output high physical and magical damage backed by a devastating signature skill.',
      strengths: [
        'Deals competitive physical and magical burst in one slot.',
        'Neutral alignment works cleanly in both Good and Evil row formations.',
      ],
      bestEquipment: [
        { name: 'Katana / Hybrid Blade (+20)', rank: 'BiS', stats: 'ATK · Magic Power · Surety', reason: 'Maximizes signature hybrid strike.' },
      ],
      gearRecommendation: {
        name: 'Balanced ATK + Magic Set',
        pieces: '5-Piece',
        priorityStats: 'ATK > Magic Power > Evasion',
        note: 'Plug-and-play carry for players missing specialized elemental units.',
      },
      skillPriority: [
        { name: 'Signature Hybrid Burst', priority: 'Max First', note: 'Primary boss damage nuke.' },
      ],
      dupePriority: [
        { level: 'Discipline Lv.1', impact: 'Medium', summary: 'Raises hybrid stat scaling.' },
      ],
    },
    {
      slug: 'linaria',
      name: 'Linaria',
      rarity: 'Legendary',
      tier: 'S',
      element: 'Dark · Evil',
      role: 'Buffer',
      shortRole: 'Cross-Aura & Extra-Turn',
      weaponOrClass: 'Support · Evil',
      portraitUrl: '/banners/portraits/wizardry-daphne/linaria.webp',
      summary:
        'Tactical positional supporter granting damage buffs to all orthogonally adjacent allies (front, back, left, right) while triggering extra actions after using non-attack buffs or debuffs.',
      strengths: [
        'Cross-shaped adjacent damage aura buffs up to 3–4 teammates simultaneously.',
        'Non-attack buff/debuff skills trigger extra actions for high tempo.',
      ],
      bestEquipment: [
        { name: 'Caster Staff (+20)', rank: 'BiS', stats: 'Action Speed · MP · RES', reason: 'Acts first to set up cross-buffs.' },
      ],
      gearRecommendation: {
        name: 'Speed Support Kit',
        pieces: '5-Piece',
        priorityStats: 'Action Speed > MP > HP',
        note: 'Place in the center slot of the back row to touch both left/right backliners and the center frontliner.',
      },
      skillPriority: [
        { name: 'Cross-Aura Buff & Extra-Action Passive', priority: 'Max First', note: 'Core tempo engine.' },
      ],
      dupePriority: [
        { level: 'Discipline Lv.1', impact: 'Low', summary: 'Functional right out of the box.' },
      ],
    },
  ],
  teams: [
    {
      id: 'wd-general-party',
      name: 'All-Purpose Abyss Exploration Party (6-Member)',
      metaLabel: 'General Clearing · Good Front / Evil Back',
      summary:
        'Front Row: Lanavaille (Fighter) + Protagonist (Fighter) + Abenius maximize Good/Neutral frontline aura and post-battle healing. Back Row: Alice + Sheririnya + Yuzunamiki trigger Alice’s Evil row damage boost for nonstop exploration.',
      memberSlugs: ['lanavaille', 'protagonist', 'abenius', 'alice', 'sheririnya', 'yuzunamiki'],
      substituteSlug: 'alboris',
      substituteNote: 'Swap Alboris into the back row whenever you need dedicated high-level chest trap disarming.',
    },
    {
      id: 'wd-endgame-boss',
      name: 'High-Difficulty Endgame Boss Party',
      metaLabel: 'Endgame Bosses · Dual Sustain + Cover',
      summary:
        'Front Row: Arianote intercepts lethal single-target boss nukes while Protagonist (Samurai/Fighter) and Lanavaille anchor DPS. Back Row: Felicia and Alice provide unbreakable dual-sustain and buff extension while Yuzunamiki melts the boss.',
      memberSlugs: ['arianote', 'protagonist', 'lanavaille', 'felicia', 'alice', 'yuzunamiki'],
      substituteSlug: 'anemone',
      substituteNote: 'Bring Anemone against heavy status-ailment bosses.',
    },
    {
      id: 'wd-auto-farm',
      name: 'High-Speed Auto-Farming Party',
      metaLabel: 'Auto-Farm · Turn-0/1 Clear',
      summary:
        'Front Row: Wandering Lanavaille heals automatically after every clear while 1.5th Anniv Abenius fires Turn-0 preemptive strikes. Back Row: Yuzunamiki, Eternal Darkness Rinne (3-target crit), and Dreaming Sheririnya (infinite MP AoE) wipe waves effortlessly.',
      memberSlugs: ['wandering-lanavaille', 'protagonist', 'anniv-abenius', 'yuzunamiki', 'eternal-rinne', 'dreaming-sheririnya'],
    },
  ],
  codes: [
    {
      code: 'QUu9BhhuY7koDnSS',
      status: 'Active',
      rewards: 'Adventurer Tavern Invite Bonus Rewards',
      deadline: 'Active · New Player Invite',
      platformNote: 'Redeem at Adventurer Guild -> Tavern -> Frail Old Man (far left)',
    },
    {
      code: 'bzDry6QgcJafY6Ms',
      status: 'Active',
      rewards: 'Adventurer Tavern Invite Bonus Rewards',
      deadline: 'Active · New Player Invite',
      platformNote: 'Redeem at Adventurer Guild -> Tavern -> Frail Old Man (far left)',
    },
    {
      code: 's9LEv6v2yNE6Fz1Z',
      status: 'Active',
      rewards: 'Adventurer Tavern Invite Bonus Rewards',
      deadline: 'Active · New Player Invite',
      platformNote: 'Redeem at Adventurer Guild -> Tavern -> Frail Old Man (far left)',
    },
    {
      code: 'VMoz4CjRYw1TChjV',
      status: 'Active',
      rewards: 'Adventurer Tavern Invite Bonus Rewards',
      deadline: 'Active · New Player Invite',
      platformNote: 'Redeem at Adventurer Guild -> Tavern -> Frail Old Man (far left)',
    },
  ],
  codesIntroNote:
    'Enter one active Tavern Invite Passcode after clearing the opening tutorial to claim starter Gems of Org and adventurer support bonuses.',
  redeemSteps: [
    'Finish the opening tutorial until the Royal Capital Luknalia Adventurer’s Guild unlocks.',
    'Enter the Tavern inside the Adventurer’s Guild.',
    'Tap the Frail Old Man seated on the far left and select Enter Invite Code (Passcode).',
    'Paste an active invite code above and confirm to claim your starter rewards.',
  ],
  faqs: [
    {
      q: 'Who are the strongest SSS characters in Wizardry Variants Daphne?',
      a: 'The top SSS Adventurers are Alice (and New Year Shrine Maiden Alice), Lanavaille (base, Wandering, and Princess styles), Yuzunamiki, and the Protagonist.',
    },
    {
      q: 'Who is the #1 must-have reroll character in Wizardry Variants Daphne?',
      a: 'Alice is the #1 irreplaceable reroll target because her passive extends buff and debuff turn durations across every boss fight. Aim to pair her with Lanavaille and at least 4 total Legendary Adventurers.',
    },
    {
      q: 'Where do I enter invite codes in Wizardry Variants Daphne?',
      a: 'After completing the tutorial, open the Adventurer’s Guild -> Tavern, talk to the Frail Old Man on the far left, and enter an active invite code.',
    },
  ],
};
