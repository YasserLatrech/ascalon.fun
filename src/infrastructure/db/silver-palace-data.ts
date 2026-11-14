import type { SilverPalaceWikiDataset } from '../../domain/silver-palace.schemas';

/**
 * Verified Pre-Launch Strategy Wiki dataset for Silver Palace (Elementa / Silver Studio).
 * Grounded in AppMedia Release Tracker (article #78876785), official Elementa specifications,
 * and Dichotomy / Dichotomy: Retrace Closed Beta Test rosters.
 * Unannounced Day-1 retail scaling numbers are intentionally omitted to avoid fabrication.
 */
export const SILVER_PALACE_SEED: SilverPalaceWikiDataset = {
  meta: {
    slug: 'silver-palace',
    title: 'Silver Palace',
    subtitle:
      'UE5 Victorian Detective Open-World Action RPG · Pre-Launch Wiki (Global Release: Dec 14, 2026)',
    developer: 'Silver Studio (Happy Elements)',
    publisher: 'Elementa',
    engine: 'Unreal Engine 5',
    setting: 'Silvernia (3rd Year of Queen Feliana)',
    launchDateLabel: 'December 14, 2026',
    launchIso: '2026-12-14T00:00:00+09:00',
    platforms: ['PC (Official Launcher & Epic Games Store)', 'PlayStation 5', 'iOS', 'Android'],
    iconUrl: '/banners/home/icons/portal_icon_087.webp',
    heroBannerUrl: '/banners/silver-palace/hero_silvernia.webp',
    combatBannerUrl: '/banners/silver-palace/combat_parry.webp',
    investigationBannerUrl: '/banners/silver-palace/detective_investigation.webp',
    gachaSummary: {
      bannerName: 'Revelations (Character & Motive Summoning)',
      pullCurrency: 'Simulation Shots (also referred to as Reasoning Bullets in JP materials)',
      baseFiveStarRate: '0.8% base 5-Star character probability per Revelation',
      consolidatedFiveStarRate: 'Approx. 1.8% consolidated 5-Star rate including pity',
      characterHardPity: '100 Revelations hard ceiling on featured Character Banners',
      fourStarGuarantee: '1 guaranteed 4-Star or higher drop every 10 Revelations',
      motiveBannerPity: '80 Revelations hard ceiling on Motive (Weapon) Banners (50/50 rule)',
      disclaimer:
        'Summon rates, pity ceilings, and Resonance tuning reflect Dichotomy Closed Beta tests ahead of December 14, 2026 launch and remain subject to official Day-1 patch notes.',
    },
  },
  elements: [
    {
      key: 'Gravitas',
      resonanceReaction: 'Gravitational Crush & Spatial Pull',
      effectSummary:
        'Manipulates spatial weight and localized gravity fields to group foes and amplify Detective burst windows.',
      accentHex: '#a78bfa',
    },
    {
      key: 'Fulmen',
      resonanceReaction: 'Conductive Overload & Shock Chain',
      effectSummary:
        'Delivers high-voltage strikes through truncheons and thunder arms, excelling at fast Stun buildup and multi-target arcs.',
      accentHex: '#38bdf8',
    },
    {
      key: 'Ignis',
      resonanceReaction: 'Extreme Heat & Thermal Ignition',
      effectSummary:
        'Superheats targets with Silverium-fueled combustion for heavy Striker DPS sustained pressure and Poise wear.',
      accentHex: '#fb7185',
    },
    {
      key: 'Glacies',
      resonanceReaction: 'Zero Degrees & Cryo Freeze',
      effectSummary:
        'Halts volatile Silverium beasts with deep frost slowdowns, protective cryo fields, and clean defensive windows.',
      accentHex: '#67e8f9',
    },
    {
      key: 'Radiatio',
      resonanceReaction: 'Reactive Decay & Bio-Corrosion',
      effectSummary:
        'Applies medical alchemy toxins and volatile decay stacks that pair clinical sustain with Break suppression.',
      accentHex: '#a3e635',
    },
    {
      key: 'Alba',
      resonanceReaction: 'Luminescent Detonation & Burst Mark',
      effectSummary:
        'Primes marked enemies with crystalline Alba charges before detonating stacked damage alongside co-DPS swaps.',
      accentHex: '#fbbf24',
    },
    {
      key: 'Ferrugo',
      resonanceReaction: 'Disintegration (Activated Silverium Conversion)',
      effectSummary:
        'Refines unstable contaminated Silverium into high-reactivity Disintegration ticks that erode resilient armor.',
      accentHex: '#f97316',
    },
  ],
  roles: [
    {
      key: 'Striker DPS',
      combatFocus: 'On-field Direct Crit & Skill Carry',
      partyPriority:
        'Primary active field damage dealer during Stun Executions and post-Parry offensive openings.',
    },
    {
      key: 'Resonance DPS',
      combatFocus: 'Amplitude Scaling & Element Reaction Triggers',
      partyPriority:
        'Capitalizes on filled Reactor Attribute gauges to detonate Extreme Heat, Zero Degrees, and Conductive chains.',
    },
    {
      key: 'Break Suppressor',
      combatFocus: 'Stun & Poise Gauge Shredder',
      partyPriority:
        'Stacks heavy Break Exploit hits and Parry counters to unlock high-damage QTE Execution finishers quickly.',
    },
    {
      key: 'Combat Support',
      combatFocus: 'Damage Amplification, Marks & Off-Field Debuffs',
      partyPriority:
        'Rotates in via Tactical Assault to lay marks, buffs, or attribute priming before swapping back to a Striker.',
    },
    {
      key: 'Survival & Healing',
      combatFocus: 'Squad Mitigation & Field Recovery',
      partyPriority:
        'Absorbs punishing boss strikes and restores HP across extended Silvernia district encounters.',
    },
  ],
  characters: [
    {
      slug: 'detective',
      name: 'The Detective (Hugin / Munin)',
      codenameOrTitle: 'Protagonist · S.T.A.T.S. Agency',
      rarity: '5-Star',
      element: 'Gravitas',
      role: 'Striker DPS',
      archetype: 'Hero',
      faction: 'S.T.A.T.S. (Surveillance, Tracking, And Troubleshooting Services)',
      cbtTier: 'Priority Target',
      summary:
        'Default playable protagonist with twin selectable identities—male (Hugin, "The Raven\'s Beak") and female (Munin, "The Raven\'s Claws"). Anchors both Mind Lens crime-scene deductions and frontline Gravitas strikes.',
      combatLoop:
        'Open with Mind Lens weak-point reads or Tactical Assault swap-ins, control space with Gravitas skills, and stay on-field to cash in QTE Execution crits once bosses enter Stun.',
      synergyPartners: ['lorin', 'red-rose', 'gratia'],
      acquisitionNote: 'Guaranteed Starter Protagonist',
      verifiedPhase: 'CBT-Verified (Dichotomy & Retrace)',
    },
    {
      slug: 'cinderella',
      name: 'Cinderella',
      codenameOrTitle: 'The Vengeful Ant · Ignite Carry',
      rarity: '5-Star',
      element: 'Ignis',
      role: 'Striker DPS',
      archetype: 'Outlaw',
      faction: 'Fableborne',
      cbtTier: 'Priority Target',
      summary:
        'Premier Ignis Striker DPS in Closed Beta testing and a fan-favorite limited showcase unit, pairing relentless aggression with Extreme Heat resonance scaling.',
      combatLoop:
        'Cycle in immediately after a Break Suppressor shatters boss poise, ignite Extreme Heat stacks alongside Ignis supports, and chain high-tempo skill combos.',
      synergyPartners: ['red-rose', 'alf', 'gratia'],
      acquisitionNote: 'Limited Event Revelation Banner (CBT Showcase)',
      verifiedPhase: 'CBT-Verified (Dichotomy & Retrace)',
    },
    {
      slug: 'gratia',
      name: 'Gratia',
      codenameOrTitle: 'Church Knight · Cryo Sustainer',
      rarity: '5-Star',
      element: 'Glacies',
      role: 'Survival & Healing',
      archetype: 'Guardian',
      faction: 'Church / Knight',
      cbtTier: 'Priority Target',
      summary:
        'Five-star Glacies protector combining durable knightly mitigation with reliable squad healing, dramatically stabilizing boss encounters that punish mistimed dodges.',
      combatLoop:
        'Rotate onto the field before heavy Red-Circle attacks, cast Cryo defensive healing arts, and feed Zero Degrees freeze setup for Glacies teammates.',
      synergyPartners: ['cinderella', 'bentham', 'detective'],
      acquisitionNote: '5-Star Limited / Standard CBT Revelation Pool',
      verifiedPhase: 'CBT-Verified (Dichotomy & Retrace)',
    },
    {
      slug: 'rex',
      name: 'Rex',
      codenameOrTitle: 'Superintendent · Fulmen Enforcer',
      rarity: '5-Star',
      element: 'Fulmen',
      role: 'Resonance DPS',
      archetype: 'Hero',
      faction: 'Royalty & Aristocracy (Superintendent)',
      cbtTier: 'High Value',
      summary:
        'Senior Fulmen Resonance carry wielding an energized truncheon, tuned around Amplitude scaling and rapid electro-resonance bursts against high-poise elites.',
      combatLoop:
        'Tag in after Fulmen Break pressure builds conductive gauge, trigger high-Amplitude Fulmen skills, and chain QTE shock follow-ups.',
      synergyPartners: ['lorin', 'grimm', 'firtho'],
      acquisitionNote: '5-Star Standard CBT Revelation Pool',
      verifiedPhase: 'CBT-Verified (Dichotomy & Retrace)',
    },
    {
      slug: 'cynthia-ii',
      name: 'Cynthia II',
      codenameOrTitle: "Luna's Scion · Detonation Tactician",
      rarity: '5-Star',
      element: 'Alba',
      role: 'Combat Support',
      archetype: 'Witness',
      faction: 'Royalty & Aristocracy (Luna’s Scion)',
      cbtTier: 'High Value',
      summary:
        'Aristocratic Alba specialist who plants volatile luminescent charges onto enemies, rewarding sharp party-switching cadences with explosive follow-up damage.',
      combatLoop:
        'Trigger swap-in Tactical Assault to apply Alba marks on priority targets, then swap directly into a Striker DPS to detonate stacked burst.',
      synergyPartners: ['gucia', 'detective', 'rex'],
      acquisitionNote: '5-Star Standard CBT Revelation Pool',
      verifiedPhase: 'CBT-Verified (Dichotomy & Retrace)',
    },
    {
      slug: 'red-rose',
      name: 'Red Rose',
      codenameOrTitle: 'House Flora · Crimson Support',
      rarity: '5-Star',
      element: 'Ignis',
      role: 'Combat Support',
      archetype: 'Saviour',
      faction: 'Royalty & Aristocracy (House Flora)',
      cbtTier: 'Priority Target',
      summary:
        'Versatile Ignis buffer and debuffer tied to Silvernia’s gilded nobility, anchoring fast Ignis rotations and amplifying on-field carries cleanly.',
      combatLoop:
        'Enter combat early in rotation to layer Ignis vulnerability debuffs and offensive team buffs before tagging Cinderella or Detective back in.',
      synergyPartners: ['cinderella', 'alf', 'detective'],
      acquisitionNote: '5-Star Revelation / Launch Milestone Candidate',
      verifiedPhase: 'CBT-Verified (Dichotomy & Retrace)',
    },
    {
      slug: 'lorin',
      name: 'Lorin',
      codenameOrTitle: 'Chief Inspector · River Constabulary',
      rarity: '4-Star',
      element: 'Fulmen',
      role: 'Break Suppressor',
      archetype: 'Guardian',
      faction: 'River Constabulary',
      cbtTier: 'Priority Target',
      summary:
        'Accessible 4-Star Fulmen Break Suppressor whose fast electrical strikes and disciplined Yellow-Circle parry counters carve through boss Stun meters.',
      combatLoop:
        'Stay poised for Yellow-Circle parry prompts, chain Break-heavy attacks until Execution triggers, then tag Rex or Detective for finish.',
      synergyPartners: ['rex', 'detective', 'grimm'],
      acquisitionNote: '4-Star Core Roster / Standard Pool',
      verifiedPhase: 'CBT-Verified (Dichotomy & Retrace)',
    },
    {
      slug: 'firtho',
      name: 'Firtho',
      codenameOrTitle: 'Doctor · The Corner Clinic',
      rarity: '4-Star',
      element: 'Radiatio',
      role: 'Survival & Healing',
      archetype: 'Guardian',
      faction: 'The Corner Clinic',
      cbtTier: 'High Value',
      summary:
        'Underground clinic physician providing crucial early-account F2P healing alongside Radiatio corrosion utility when 5-Star sustain isn’t pulled.',
      combatLoop:
        'Swap in during prolonged exploration or mutated Silverium beast hunts to patch HP and coat targets in Radiatio decay.',
      synergyPartners: ['captain-kaboom', 'rex', 'lorin'],
      acquisitionNote: '4-Star Standard Revelation Pool',
      verifiedPhase: 'CBT-Verified (Dichotomy & Retrace)',
    },
    {
      slug: 'alf',
      name: 'Alf',
      codenameOrTitle: 'MISS Combat Unit · Ignis Breaker',
      rarity: '4-Star',
      element: 'Ignis',
      role: 'Break Suppressor',
      archetype: 'Hero',
      faction: 'MISS',
      cbtTier: 'High Value',
      summary:
        'Aggressive melee-flame breaker ideal for mono-Ignis squads, pairing poise suppression with Extreme Heat priming for Cinderella and Red Rose.',
      combatLoop:
        'Drive Ignis stagger meter during shielded phases, parry telegraphed swings, and swap out on Execution QTE availability.',
      synergyPartners: ['cinderella', 'red-rose', 'firtho'],
      acquisitionNote: '4-Star Standard Revelation Pool',
      verifiedPhase: 'CBT-Verified (Dichotomy & Retrace)',
    },
    {
      slug: 'grimm',
      name: 'Grimm',
      codenameOrTitle: 'Investigative Journalist · Spark Buffer',
      rarity: '4-Star',
      element: 'Fulmen',
      role: 'Combat Support',
      archetype: 'Witness',
      faction: 'Silvernia Press / Independent Journalist',
      cbtTier: 'Tactical Specialist',
      summary:
        'Sharp-tongued reporter supplying off-field Fulmen support utilities, offensive buffs, and smooth tag-in synergies for electro-heavy compositions.',
      combatLoop:
        'Weave Grimm into the opening 3-second Tactical Assault cycle to grant Fulmen pressure before letting Rex or Detective unload skills.',
      synergyPartners: ['rex', 'lorin', 'cynthia-ii'],
      acquisitionNote: '4-Star Standard Revelation Pool',
      verifiedPhase: 'CBT-Verified (Dichotomy & Retrace)',
    },
    {
      slug: 'bentham',
      name: 'Bentham',
      codenameOrTitle: 'United Mining Technician · Cryo Resonance',
      rarity: '4-Star',
      element: 'Glacies',
      role: 'Resonance DPS',
      archetype: 'Outlaw',
      faction: 'United Mining Industry',
      cbtTier: 'Tactical Specialist',
      summary:
        'Industrial Cryo technician converting Glacies gauge saturation into sharp Resonance burst windows—especially potent in Gratia-anchored freeze squads.',
      combatLoop:
        'Follow up after Gratia or Argos applies chill stacks, trigger Zero Degrees Resonance bursts, and rotate out once cooldowns refresh.',
      synergyPartners: ['gratia', 'argos', 'detective'],
      acquisitionNote: '4-Star Standard Revelation Pool',
      verifiedPhase: 'CBT-Verified (Dichotomy & Retrace)',
    },
    {
      slug: 'argos',
      name: 'Argos',
      codenameOrTitle: 'S.T.A.T.S. Bartender · Cryo Mixer',
      rarity: '4-Star',
      element: 'Glacies',
      role: 'Combat Support',
      archetype: 'Witness',
      faction: 'S.T.A.T.S.',
      cbtTier: 'Tactical Specialist',
      summary:
        'Cool-headed S.T.A.T.S. mixologist whose Glacies support concoctions chill pursuers and feed dependable Resonance setup to squadmates.',
      combatLoop:
        'Use Tactical Assault tag-ins to refresh chill zones and supportive team buff durations between main carry combos.',
      synergyPartners: ['gratia', 'bentham', 'detective'],
      acquisitionNote: '4-Star Standard Revelation Pool',
      verifiedPhase: 'CBT-Verified (Dichotomy & Retrace)',
    },
    {
      slug: 'gucia',
      name: 'Gucia',
      codenameOrTitle: 'Fableborne Tactician · Alba Enabler',
      rarity: '4-Star',
      element: 'Alba',
      role: 'Combat Support',
      archetype: 'Saviour',
      faction: 'Fableborne',
      cbtTier: 'Tactical Specialist',
      summary:
        'Lightweight Fableborne support enabling Alba detonation setups alongside Cynthia II for zero-downtime cooldown rotation teams.',
      combatLoop:
        'Drop quick Alba support skills on cooldown, feed detonation triggers for Cynthia II or Striker leads, and maintain high swap cadence.',
      synergyPartners: ['cynthia-ii', 'cinderella', 'detective'],
      acquisitionNote: '4-Star Standard Revelation Pool',
      verifiedPhase: 'CBT-Verified (Dichotomy & Retrace)',
    },
    {
      slug: 'captain-kaboom',
      name: 'Captain Kaboom',
      codenameOrTitle: "Hunter's Guild Apprentice · Decay Breaker",
      rarity: '4-Star',
      element: 'Radiatio',
      role: 'Break Suppressor',
      archetype: 'Saviour',
      faction: "Hunter's Guild",
      cbtTier: 'High Value',
      summary:
        'Pyrotechnic Radiatio Break Suppressor built to chew through armored targets using toxic blast stagger and heavy Execution prep.',
      combatLoop:
        'Open fights with Captain Kaboom to strip boss Poise rapidly, layer Radiatio decay, and hand off to your primary Striker DPS.',
      synergyPartners: ['firtho', 'detective', 'cinderella'],
      acquisitionNote: '4-Star Standard Revelation Pool',
      verifiedPhase: 'CBT-Verified (Dichotomy & Retrace)',
    },
  ],
  preRegTiers: [
    {
      id: 'prereg-15m',
      milestoneLabel: '15,000,000 Pre-Registrations',
      rewardName: 'Ounce ×80,000',
      rewardUsage: 'Core Silvernia gold currency used across character, weapon, and enhancement upgrades.',
      achieved: true,
      verifiedDate: 'Achieved Prior to Nov 2026',
    },
    {
      id: 'prereg-20m',
      milestoneLabel: '20,000,000 Pre-Registrations',
      rewardName: 'The Science of All Things: Volume III ×10',
      rewardUsage: 'High-value character EXP anthology items for Day-1 Insight Enhancement leveling.',
      achieved: true,
      verifiedDate: 'Achieved Nov 5, 2026 (AppMedia)',
    },
    {
      id: 'prereg-25m',
      milestoneLabel: '25,000,000 Pre-Registrations',
      rewardName: 'Simulation Shot ×5',
      rewardUsage: 'Standard Revelation gacha pull currency toward early 4-Star & 5-Star pity.',
      achieved: false,
      verifiedDate: 'Pending Target',
    },
    {
      id: 'prereg-30m',
      milestoneLabel: '30,000,000 Pre-Registrations',
      rewardName: 'Free 4-Star Playable Character',
      rewardUsage: 'Guaranteed bonus playable unit delivered via launch mail upon clearing milestone.',
      achieved: false,
      verifiedDate: 'Pending Target',
    },
    {
      id: 'prereg-35m',
      milestoneLabel: '35,000,000 Pre-Registrations',
      rewardName: 'Simulation Shot ×10',
      rewardUsage: 'Full 10-pull Revelation summon batch for Day-1 rerolling or saving.',
      achieved: false,
      verifiedDate: 'Pending Target',
    },
    {
      id: 'prereg-sns-5m',
      milestoneLabel: '5,000,000 Official SNS Followers',
      rewardName: 'Simulation Shot ×5',
      rewardUsage: 'Additional 5 Revelation pulls bringing total milestone summon stockpile up to 20.',
      achieved: false,
      verifiedDate: 'Pending Target',
    },
  ],
  mechanics: [
    {
      slug: 'zero-cooldown-squad-swapping',
      category: 'Combat',
      title: '4-Character Free Switching & Tactical Assault',
      promptSignal: 'Zero-CD Tag Swap · Gauge Trigger',
      summary:
        'Combat runs on a real-time 4-unit squad where swapping active operators has no artificial cooldown. Filling specialized Tactical Assault gauges lets teammates enter directly with surprise counter-strikes and squad-wide buffs.',
      tacticalNotes: [
        'Keep one dedicated Break Suppressor (such as Lorin or Captain Kaboom) paired with a Striker DPS (Detective or Cinderella) to exploit every Stun window.',
        'Watch Tactical Assault readiness indicators so off-field Combat Supports enter with damage boosts rather than idle walking animations.',
      ],
    },
    {
      slug: 'yellow-red-circle-parry-dodge',
      category: 'Combat',
      title: 'Yellow-Circle Parry vs Red-Circle Perfect Dodge',
      promptSignal: 'Yellow = Parry Counter · Red = Dodge',
      summary:
        'Boss telegraphs follow strict color-coded cues revamped during "The Science of All Things: Combat Edition". Matching the exact defensive response fuels Stun buildup while keeping low-HP Strikers untouched.',
      tacticalNotes: [
        'Yellow Circle Prompts are parriable: time the block/deflect input cleanly to negate incoming damage, trigger an instant counter, and spike enemy Stun.',
        'Red Circle Prompts signify unblockable strikes: dash away right before contact to trigger a Perfect Dodge pursuit window instead of eating stagger damage.',
      ],
    },
    {
      slug: 'stun-break-executions-qte',
      category: 'Combat',
      title: 'Break Gauge Shatter, Executions & QTE Chains',
      promptSignal: 'Full Stun Bar = Cinematic Finisher',
      summary:
        'Landing Break Suppressor arts and clean parries drains enemy Poise. Once the Stun gauge fills completely, the target opens up to massive-multiplier Execution QTEs.',
      tacticalNotes: [
        'Swap to your highest Crit Striker DPS before pressing the Execution prompt so the cinematic multiplier scales off your strongest offensive stats.',
        'Apply Combat Support marks (Cynthia II / Red Rose) immediately prior to Poise break for peak burst overlap.',
      ],
    },
    {
      slug: 'mind-lens-case-reconstruction',
      category: 'Investigation',
      title: 'Mind Lens & Mind Palace Case Reconstruction',
      promptSignal: 'Cognito Pins · Contradiction Deduction',
      summary:
        'Beyond combat, Silver Palace plays like a classic mystery thriller: inspect forensic scenes across Silvernia using Mind Lens, expose alibi contradictions, and pin clues onto your Mind Palace board.',
      tacticalNotes: [
        'Scan alleys, clinic ledgers, and Silverium residue with Mind Lens before accusing suspects in dialogue interrogations.',
        'Notice side leisure vignettes (including tabletop chess/card encounters during informant interviews) that surface hidden leads.',
      ],
    },
    {
      slug: 'silverium-pegasus-city-traversal',
      category: 'Traversal',
      title: 'Silverium Pegasus Mount & Rooftop Ziplines',
      promptSignal: 'Mounted Gallop · Aerial Glide · Zipline',
      summary:
        'Traverse Silvernia’s sprawling Victorian avenues, Gothic clocktower rooftops, and canal bridges via high-speed horse mounts, glide mechanics, the summonable mechanical Silverium Pegasus, and rapid ziplines.',
      tacticalNotes: [
        'Use rooftop ziplines to bypass street syndicate ambushes quickly when routing between S.T.A.T.S. investigation districts.',
        'Unlock high-elevation viewpoints early to map Silverium veins and district fast-travel anchors across the metropolis.',
      ],
    },
    {
      slug: 'revelations-gacha-and-motives',
      category: 'Gacha & Economy',
      title: 'Revelations Gacha Pity & Motive Weapon Pools',
      promptSignal: '100-Pull Character · 80-Pull Motive',
      summary:
        'Character acquisition uses the Revelations gacha fueled by Simulation Shots (JP: Reasoning Bullets) and Ounce progression economy, split between featured Limited Character banners and 80-pity Motive gear banners.',
      tacticalNotes: [
        'Wait until hitting at least 20 pre-registration Simulation Shots (assuming full 35M + SNS milestone unlocks) before committing currency to Motive weapon banners.',
        'Always verify Day-1 Global launch patch notes on Dec 14, 2026 in case final soft-pity ramp rates adjust from CBT Dichotomy tuning.',
      ],
    },
  ],
  factions: [
    {
      id: 'stats',
      name: 'S.T.A.T.S. Agency & River Constabulary',
      stance: 'Investigative Order & Civic Law',
      summary:
        'Independent surveillance and troubleshooting detectives led by Hugin/Munin (plus assistant Ashley in story dispatches), cooperating uneasily with River Constabulary Chief Inspector Lorin.',
      notableCharacters: ['The Detective (Hugin / Munin)', 'Ashley (Story Assistant)', 'Argos', 'Lorin'],
    },
    {
      id: 'aristocracy',
      name: 'Royalty, House Flora & Aristocratic Houses',
      stance: 'Crown Hegemony (Reign of Queen Feliana)',
      summary:
        'Old-world bloodlines and royal appointees governing Silvernia’s gleaming upper wards while silently rationing Silverium refinery permits.',
      notableCharacters: ['Rex (Superintendent)', 'Cynthia II', 'Red Rose (House Flora)'],
    },
    {
      id: 'monopolies-industry',
      name: 'Corporate Monopolies, MISS & United Mining',
      stance: 'Industrial Silverium Extraction',
      summary:
        'Powerful industrial trusts operating deep-core Silverium refineries, armored transport rails, and combat maid / technical detachments.',
      notableCharacters: ['Alf (MISS)', 'Bentham (United Mining Industry)'],
    },
    {
      id: 'syndicates-fableborne',
      name: 'Underground Syndicates, Fableborne & Cults',
      stance: 'Shadow Resistance & Forbidden Mutation',
      summary:
        'Outlaw collectives, mutated beast hunters, independent Corner Clinic doctors, and cultists fighting in Silvernia’s toxic lower canals.',
      notableCharacters: ['Cinderella', 'Firtho', 'Gucia', 'Captain Kaboom'],
    },
  ],
  systemSpecs: [
    {
      platform: 'PC Minimum',
      os: 'Windows 10 / 11 (64-bit)',
      processor: 'Intel Core i7-8700 / AMD Ryzen 5 3600',
      graphics: 'NVIDIA GTX 1060 (6 GB) / AMD RX 580 (8 GB)',
      memory: '12 GB RAM (6 GB VRAM)',
      storage: '65 GB available SSD space (+ extraction headroom)',
    },
    {
      platform: 'PC Recommended',
      os: 'Windows 10 / 11 (64-bit)',
      processor: 'Intel Core i7-12700 / AMD Ryzen 7 5800X',
      graphics: 'NVIDIA RTX 3060 / AMD RX 6600 XT',
      memory: '16 GB RAM (8 GB VRAM)',
      storage: '65 GB available NVMe SSD space',
    },
    {
      platform: 'iOS',
      os: 'iOS 15.0 or later',
      processor: 'Apple A14 Bionic / iPhone 12 Pro tier or newer',
      graphics: 'Apple GPU (UE5 Mobile Renderer)',
      memory: '6 GB RAM recommended',
      storage: 'High-speed flash storage (check Day-1 preload package)',
    },
    {
      platform: 'Android',
      os: 'Android 11+ (64-bit)',
      processor: 'Snapdragon 855 equivalent or newer',
      graphics: 'Adreno 640 / Mali-G76 equivalent or higher',
      memory: '6 GB – 8 GB RAM',
      storage: 'Substantial UE5 open-world footprint recommended',
    },
    {
      platform: 'PlayStation 5',
      os: 'PS5 System Software (Launch Target)',
      processor: 'Custom AMD Zen 2 (PS5 Console)',
      graphics: 'Custom RDNA 2 GPU',
      memory: '16 GB Unified GDDR6',
      storage: 'Ultra-high-speed PS5 SSD (Pre-download TBA)',
    },
  ],
};
