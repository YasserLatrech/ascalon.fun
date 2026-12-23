import type {
  EndfieldContentGuide,
  EndfieldGearSetEntry,
  EndfieldOperator,
  EndfieldOperatorBuild,
  EndfieldWeaponEntry,
} from '@/domain/endfield';
import { ENDFIELD_OPERATORS } from './endfield-data';

export const ENDFIELD_WEAPONS: ReadonlyArray<EndfieldWeaponEntry> = [
  {
    slug: 'jade-inside',
    name: 'Jade Inside',
    tier: 'SS',
    weaponType: 'Greatsword',
    signatureFor: 'Su (Cryo/Heat Support & Immobilize)',
    imageUrl: '/banners/equipment/endfield/jade-inside.webp',
    summary:
      'Su signature 6-star Greatsword (ATK 500, Intellect +20, Cryo DMG +5.6%, ATK +25.6%). Inflicting Immobilize increases target damage taken by +12.0% for 30s, and Immobilize or Ultimate boosts next Link Skill DMG by +45.0%.',
  },
  {
    slug: 'type-42-strict-formation',
    name: 'Type 42: Strict Formation',
    tier: 'SS',
    weaponType: 'Arts Unit',
    signatureFor: 'Okugi (Universal Arts Carry/Buffer)',
    imageUrl: '/banners/equipment/endfield/type-42-strict-formation.webp',
    summary:
      'Okugi signature 6-star Arts Unit (ATK 505, Intellect +20, Ultimate Gain Efficiency +6%). Flexes with Intellect vs Will to amplify personal Arts DMG and ATK on Infliction or increase enemy Arts DMG taken on Burst and Vulnerability.',
  },
  {
    slug: 'tougetsu',
    name: 'Questioning Moon',
    tier: 'SS',
    weaponType: 'Sword',
    signatureFor: 'Minho (Electric Shock Carry & Team Buff)',
    imageUrl: '/banners/equipment/endfield/tougetsu.webp',
    summary:
      'SS-rated 6-star Electric Sword (ATK 505) granting Will +20, ATK +5%, squad-wide ATK buffs whenever Skills apply Shock, and bonus Electric DMG upon consuming Arts Infliction.',
  },
  {
    slug: 'prism-night-debut',
    name: 'Prism Knight Debut',
    tier: 'SS',
    weaponType: 'Polearm',
    signatureFor: 'Lino (Team Sustain & Support Buff)',
    imageUrl: '/banners/equipment/endfield/prism-night-debut.webp',
    summary:
      'Lino signature 6-star Support Polearm (ATK 500) combining Will +20 and Healing Efficiency UP with team-wide sustain and offensive utility.',
  },
  {
    slug: 'poem-of-mourning',
    name: 'Poem of Mourning',
    tier: 'SS',
    weaponType: 'Arts Unit',
    signatureFor: 'All Arts Casters & Supporters (Universal 5★)',
    imageUrl: '/banners/equipment/endfield/poem-of-mourning.webp',
    summary:
      'Universal SS-rated 5-star Arts Unit (ATK 411, Intellect +16, ATK +4%, Max HP +10.0%). Casting Ultimate grants +8.0% ATK for 20s to squadmates of different elements.',
  },
  {
    slug: 'thermite-cutter',
    name: 'Thermite Cutter',
    tier: 'SS',
    weaponType: 'Sword',
    signatureFor: 'Vanguards & Sword Carriers (Universal)',
    imageUrl: '/banners/equipment/endfield/thermite-cutter.webp',
    summary:
      'Top universal SS Sword: grants party-wide ATK buffs whenever the wielder triggers SP recovery or Link skills.',
  },
  {
    slug: 'clavenger',
    name: 'Clavenger',
    tier: 'SS',
    weaponType: 'Greatsword',
    signatureFor: 'Last Rite / Cryo Greatsword',
    imageUrl: '/banners/equipment/endfield/clavenger.webp',
    summary:
      'Signature Greatsword stacking massive Cryo & burst damage bonuses upon applying Cryo Infliction with tactical skills.',
  },
  {
    slug: 'akae',
    name: 'Crimson Plume',
    tier: 'SS',
    weaponType: 'Greatsword',
    signatureFor: 'Mi Fu / Physical Break & Crash Greatsword',
    imageUrl: '/banners/equipment/endfield/akae.webp',
    summary:
      'SS-rated 6-star Physical Greatsword (ATK 510) granting Strength +20, ATK +5%, Arts Intensity on Physical Fragility, and massive Physical DMG stacking when consuming Crash.',
  },
  {
    slug: 'fushuu',
    name: 'Solitary Boat',
    tier: 'SS',
    weaponType: 'Arts Unit',
    signatureFor: 'Perlica / Zhuang Fangyi / Electric Arts Casters',
    imageUrl: '/banners/equipment/endfield/fushuu.webp',
    summary:
      'SS-rated 6-star Electric Arts Unit (ATK 510) granting Will +20, ATK +5%, and stacking Battle Skill Electric DMG multipliers upon consuming Arts Abnormalities or activating Ultimates.',
  },
  {
    slug: 'ochikusa',
    name: 'Fallen Weeds',
    tier: 'SS',
    weaponType: 'Handcannon',
    signatureFor: 'Tangtang (Cryo Infliction & Arts Fragility)',
    imageUrl: '/banners/equipment/endfield/ochikusa.webp',
    summary:
      'Tangtang signature 6-star Cryo Handcannon (ATK 505) pairing Agility +20 and Cryo DMG +16% with +20% bonus Cryo DMG and enemy Arts Vulnerability on Skill or Ultimate Infliction.',
  },
  {
    slug: 'wolfscar',
    name: 'Wolfscar',
    tier: 'S',
    weaponType: 'Sword',
    signatureFor: 'Rossi (Physical/Heat Crit Guard)',
    imageUrl: '/banners/equipment/endfield/wolfscar.webp',
    summary:
      'Rossi signature 6-star Sword (ATK 505, Agility +20, Crit Rate +2.5%, ATK +16.0%). Critical hits stack Wolf Blood up to 16 times (+1.0% Physical & Heat DMG per stack), unlocking +24.9% bonus Physical & Heat DMG for 20s at max stacks.',
  },
  {
    slug: 'sweet-deal',
    name: 'Sweet Deal',
    tier: 'S',
    weaponType: 'Polearm',
    signatureFor: 'Kay-chan (Nature SP & Arts Support)',
    imageUrl: '/banners/equipment/endfield/sweet-deal.webp',
    summary:
      'Kay-chan signature 6-star Polearm (ATK 500, Strength +20, Nature DMG +5.6%, Ultimate Gain Efficiency +28.8%). SP-restoring skills stack +3.2% team ATK up to 3 times (30s) and Arts Burst grants +10.8% team Arts DMG (15s).',
  },
  {
    slug: 'flameforge',
    name: 'Flameforge',
    tier: 'S',
    weaponType: 'Sword',
    signatureFor: 'Laevatain (Heat Carry)',
    imageUrl: '/banners/equipment/endfield/flameforge.webp',
    summary:
      'Laevatain signature Sword amplifying Normal Attack & Burning Heart cleave damage dramatically during Ultimate uptime.',
  },
  {
    slug: 'art-dictator',
    name: 'Art Dictator',
    tier: 'S',
    weaponType: 'Handcannon',
    signatureFor: 'Yvonne (Crit Handcannon Carry)',
    imageUrl: '/banners/equipment/endfield/art-dictator.webp',
    summary:
      'Yvonne signature Handcannon pairing sky-high Crit Rate inside Ultimates with sustained basic-shot pressure.',
  },
  {
    slug: 'cannibalism',
    name: 'Cannibalism',
    tier: 'S',
    weaponType: 'Handcannon',
    signatureFor: 'All Handcannon Attackers',
    imageUrl: '/banners/equipment/endfield/cannibalism.webp',
    summary:
      'Universal top Handcannon amplifying Arts damage cleanly across Hypercarry and boss-kill rotations.',
  },
  {
    slug: 'wedge',
    name: 'Wedge',
    tier: 'S',
    weaponType: 'Handcannon',
    signatureFor: 'All Handcannon Sub-DPS',
    imageUrl: '/banners/equipment/endfield/wedge.webp',
    summary:
      'Hybrid Handcannon enhancing both Normal Attack and Arts output for Sub-DPS rotators.',
  },
  {
    slug: 'mission-accomplished',
    name: 'Mission Accomplished',
    tier: 'S',
    weaponType: 'Arts Unit',
    signatureFor: 'Gilberta (Nature Support / Pull)',
    imageUrl: '/banners/equipment/endfield/mission-accomplished.webp',
    summary:
      'Gilberta signature Arts Unit speeding up Ultimate cycle rates and strengthening AoE Levitate debuffs.',
  },
  {
    slug: 'whisper-of-azure-star',
    name: 'Whisper of Azure Star',
    tier: 'S',
    weaponType: 'Arts Unit',
    signatureFor: 'Ardelia / Lino (Universal Support)',
    imageUrl: '/banners/equipment/endfield/whisper-of-azure-star.webp',
    summary:
      'Ardelia signature Arts Unit extending debuff windows while multiplying team heals and offensive buffs simultaneously.',
  },
  {
    slug: 'fuyao',
    name: 'Fuyao',
    tier: 'S',
    weaponType: 'Sword',
    signatureFor: 'Physical Sword Attackers (Endministrator / Chen Qianyu)',
    imageUrl: '/banners/equipment/endfield/fuyao.webp',
    summary:
      'Condition-free Physical Sword delivering reliable flat & skill damage for multi-core melee squads.',
  },
  {
    slug: 'shiranui',
    name: 'Shiranui',
    tier: 'S',
    weaponType: 'Sword',
    signatureFor: 'Pogranichnik (Physical Breach)',
    imageUrl: '/banners/equipment/endfield/shiranui.webp',
    summary:
      'Pogranichnik signature Sword boosting party Physical DMG and basic attack velocity.',
  },
  {
    slug: 'jet-polearm',
    name: 'J.E.T.',
    tier: 'S',
    weaponType: 'Polearm',
    signatureFor: 'Lifeng / Kay-chan / Avywenna / Polearm Units',
    imageUrl: '/banners/equipment/endfield/jet-polearm.webp',
    summary:
      'Top universal Polearm specializing in continuous Tactical & Link skill spam.',
  },
  {
    slug: 'great-thunderpatch',
    name: 'Great Thunderpatch',
    tier: 'A',
    weaponType: 'Greatsword',
    signatureFor: 'Ember / Heavy Defenders',
    imageUrl: '/banners/equipment/endfield/great-thunderpatch.webp',
    summary:
      'Ember signature Greatsword strengthening squad shields and defensive counter scaling.',
  },
  {
    slug: 'rising-star',
    name: 'Rising Star',
    tier: 'A',
    weaponType: 'Handcannon',
    signatureFor: 'Mimino (Physical / Arts Support)',
    imageUrl: '/banners/equipment/endfield/rising-star.webp',
    summary:
      '5★ Support Handcannon (Base ATK 411, Strength +20, Ultimate Gain Efficiency +6%). Triggers +14% sub-stat scaling and grants +18.2% team Physical/Arts DMG for 20s on Crush or Arts Infliction.',
  },
];

export const ENDFIELD_GEAR_SETS: ReadonlyArray<EndfieldGearSetEntry> = [
  {
    id: 'volcanic-set',
    name: 'Volcanic Gear Set',
    pieces: 'Salvation Armor + Volcanic Gauntlets + Dual Thermometers',
    focus: 'Heat Cleave & Ultimate Carry',
    imageUrl: '/banners/equipment/endfield/volcanic-set.webp',
    bestUsers: 'Laevatain, Camille, Antal',
    priorityStats: 'Heat DMG% > ATK% > Crit Rate > SP Recovery',
  },
  {
    id: 'flow-turn-set',
    name: 'Flow-Turn Gear Set',
    pieces: 'Flow-Turn Armor + Gauntlets I + Dual Accumulators / Arms',
    focus: '15s Team-Wide DMG Buff on Amplify, Vulnerability & Weaken',
    imageUrl: '/banners/equipment/endfield/flow-turn-set.webp',
    bestUsers: 'Ardelia, Gilberta, Lino, Okugi, Xaihi, Mimino, Antal',
    priorityStats: 'Energy Efficiency > Healing/ATK% > Status Boost',
  },
  {
    id: 'bio-assist-set',
    name: 'Bio-Assist Gear Set',
    pieces: 'Bio-Assist Heavy Armor + Gloves + Dual Contactors II',
    focus: 'Shielding, Counter-Heal & Survivability',
    imageUrl: '/banners/equipment/endfield/bio-assist-set.webp',
    bestUsers: 'Ember, Snowshine, Catcher',
    priorityStats: 'HP% > DEF% > Shield Strength > SP Regen',
  },
  {
    id: 'high-tide-set',
    name: 'High-Tide / Surge Arts Set',
    pieces: 'High-Tide Heavy Armor + Gauntlets + Gas Supply + Bio Plate',
    focus: 'All Skill DMG + Scaled Arts Amp per Elemental Infliction',
    imageUrl: '/banners/equipment/endfield/high-tide-set.webp',
    bestUsers: 'Su, Last Rite, Alesh, Yvonne',
    priorityStats: 'Elemental Arts DMG% > Crit DMG > Crit Rate > ATK%',
  },
  {
    id: 'type-50-yinglong-set',
    name: 'Type-50 Yinglong Gear Set',
    pieces: 'Yinglong Plate + Tactical Bracers + Twin Link Cores',
    focus: 'Stacks ATK on Tactical Skill to unleash massive Link Skill Finisher DMG',
    imageUrl: '/banners/equipment/endfield/type-50-yinglong-set.webp',
    bestUsers: 'Pogranichnik, Da Pan, Endministrator',
    priorityStats: 'Link Skill DMG% > ATK% > Physical Breach',
  },
  {
    id: 'mi-security-set',
    name: 'M.I. Security Crit Set',
    pieces: 'M.I. Combat Vest + Crit Visor + Dual Stabilizers',
    focus: 'Stacks Crit Rate & stacking ATK% bonuses on critical strikes',
    imageUrl: '/banners/equipment/endfield/mi-security-set.webp',
    bestUsers: 'Yvonne, Zhuang Fangyi, Minho',
    priorityStats: 'Crit Rate > Crit DMG > ATK%',
  },
  {
    id: 'pioneer-heavy-set',
    name: 'Pioneer Heavy Steel Set',
    pieces: 'Pioneer Heavy Armor + Gauntlets + Multi-Layer Steel Plates',
    focus: 'Physical Crash, Breach & Stagger',
    imageUrl: '/banners/equipment/endfield/pioneer-heavy-set.webp',
    bestUsers: 'Mi Fu, Lifeng, Endministrator',
    priorityStats: 'Physical DMG% > ATK% > Break Efficiency',
  },
  {
    id: 'pioneer-light-set',
    name: 'Pioneer Light Vanguard Set',
    pieces: 'Pioneer Light Armor + Protector + Stacked Plates',
    focus: 'Fast SP Battery, Ultimate Charge & Link Triggering',
    imageUrl: '/banners/equipment/endfield/pioneer-light-set.webp',
    bestUsers: 'Kay-chan, Akekuri, Arclight, Chen Qianyu',
    priorityStats: 'SP Recovery > ATK% > Crit Rate',
  },
];

export const ENDFIELD_CONTENT_GUIDES: ReadonlyArray<EndfieldContentGuide> = [
  {
    id: 'camp-construction-guide',
    title: 'Camp Construction & Base Defense Guide',
    category: 'Ver 1.7 Content',
    summary:
      'Step-by-step Ver 1.7 Outpost & Camp Construction event walkthrough optimizing AIC turret placement and power routing.',
    bullets: [
      'Upgrade Core Relay Towers first so frontline automated turrets never brown out during elite waves.',
      'Pair AoE crowd-control Operators like Gilberta and Su near choke gates while turret batteries clean up stragglers.',
    ],
  },
  {
    id: 'recommended-blueprints',
    title: 'Recommended AIC Factory Blueprints',
    category: 'Automation',
    summary:
      'Copy-ready assembly line ratios for Originium Batteries, Industrial Components, and Tactical Potion generation.',
    bullets: [
      'Keep Raw Ore Smelters fed at a strict 1:2 splitter ratio before feeding Component Assemblers to prevent belt jams.',
      'Dedicate one Valley Power Loop exclusively to Battery generation before scaling endgame weapon essence crafting.',
    ],
  },
  {
    id: 'essence-substat-farming',
    title: 'Weapon Essence Filtering & Substat Priority',
    category: 'Gear Optimization',
    summary:
      'How to target matching Weapon Essence pools to unlock double ATK% + Elemental DMG% passive thresholds.',
    bullets: [
      'Farm Essence nodes matching your Main DPS weapon type first (Sword/Polearm/Arts Unit) before locking secondary rolls.',
      'Prioritize SP Efficiency Essence on Vanguards (Kay-chan, Pogranichnik, Akekuri) over raw flat ATK.',
    ],
  },
  {
    id: 'ver17-gacha-planning',
    title: 'Ver 1.7 Finale & Ver 2.0 Preview (Jan 6, 2027)',
    category: 'Scout Planning',
    summary:
      'Complete breakdown of Ver 1.7 finale timing (Kay-chan ending Dec 23, 2026 12:59 JST), Red Originium 80/120 pity carryover, and the Version 2.0 expansion preview.',
    bullets: [
      'Kay-chan Ver 1.7 pickup wraps Dec 23, 2026 (12:59 JST), followed by Version 2.0 (Gypsosia / Cretaceous Frontiers & Rhodes Island expansion) launching January 6, 2027.',
      'Prioritize Su and Lino banners above weapon scouts until your core 4-Operator team is assembled.',
      'Always redeem active promotional codes ENDFIELDGIFT & ENDFIELD4PC before converting Red Originium.',
    ],
  },
  {
    id: 'reroll-40pull-verdict',
    title: 'Beginner Reroll Verdict & 40-Pull Guarantee',
    category: 'Reroll Guide',
    summary:
      'Why Arknights: Endfield players should secure one 6-Star Operator via the Novice 40-pull guarantee instead of heavy account resets.',
    bullets: [
      'Because account bindings carry heavy tutorial overhead, rerolling is optional—claim Valley IV Mail rewards and push toward your 40-pull Novice guarantee.',
      'Top opening 6-Star targets: Su (SSS Cryo/Heat Amp), Minho, or Laevatain paired with free login reward Ardelia.',
      'Hold Limited Chartered Tickets exclusively for Ver 1.7 pickup banners rather than Standard Scouts.',
    ],
  },
  {
    id: 'arts-infliction-combo-chart',
    title: 'Arts Infliction & Elemental Combo Chain Mastery',
    category: 'Combat Guide',
    summary:
      'How stacking Cryo, Heat, Electric, and Nature Arts Inflictions triggers Shatter, Combustion, Electrification, and Corrosion.',
    bullets: [
      'Match your Supporter or Vanguard Infliction element to your Main DPS (e.g., Su adapting to Cryo/Heat lead slots) to trigger double-layered Arts Reactions.',
      'Avoid overwriting active Physical Crush setups with mismatched Arts elements before Break finishes.',
      'Cycle Combo Skills immediately on cooldown to feed SP back into high-cost 6-Star Ultimates.',
    ],
  },
];

export function getEndfieldOperatorBuild(slug: string): EndfieldOperatorBuild | null {
  const op: EndfieldOperator | undefined = ENDFIELD_OPERATORS.find((item) => item.slug === slug);
  if (!op) return null;

  const opNameLower = op.name.toLowerCase();
  const tierWeight = (t: EndfieldWeaponEntry['tier']) => (t === 'SS' ? 30 : t === 'S' ? 20 : 10);
  const sameTypeOrSig = ENDFIELD_WEAPONS.filter(
    (w) => w.weaponType === op.weapon || w.signatureFor.toLowerCase().includes(opNameLower),
  );
  const scoreWeapon = (w: EndfieldWeaponEntry) => {
    const isSig = w.signatureFor.toLowerCase().includes(opNameLower);
    const sameType = w.weaponType === op.weapon;
    const base = isSig && sameType ? 100 : sameType ? 50 : 0;
    return base + tierWeight(w.tier);
  };
  const sortedPool = [...sameTypeOrSig].sort((a, b) => scoreWeapon(b) - scoreWeapon(a));
  const weaponPool =
    sortedPool.length >= 2
      ? sortedPool
      : [
          ...sortedPool,
          ...ENDFIELD_WEAPONS.filter((w) => !sortedPool.includes(w)).sort(
            (a, b) => tierWeight(b.tier) - tierWeight(a.tier),
          ),
        ];
  const bestWeapons = weaponPool.slice(0, 3).map((w, idx) => ({
    name: w.name,
    rank: idx === 0 ? 'BiS Pick' : `${w.tier} Alt`,
    stats: `${w.weaponType} · ${w.signatureFor}`,
    imageUrl: w.imageUrl,
    rarity: w.tier,
    href: `/arknights-endfield/weapons-gear#${w.slug}`,
    reason: w.summary,
  }));

  const gearMatch =
    op.slug === 'yvonne'
      ? ENDFIELD_GEAR_SETS[5]
      : op.slug === 'pogranichnik' || op.slug === 'da-pan'
      ? ENDFIELD_GEAR_SETS[4]
      : op.element === 'Heat' && op.className !== 'Supporter'
      ? ENDFIELD_GEAR_SETS[0]
      : op.className === 'Defender' || op.slug === 'ember'
      ? ENDFIELD_GEAR_SETS[2]
      : op.className === 'Supporter' || op.slug === 'ardelia' || op.slug === 'gilberta' || op.slug === 'lino' || op.slug === 'okugi'
      ? ENDFIELD_GEAR_SETS[1]
      : op.element === 'Cryo' || op.slug === 'su'
      ? ENDFIELD_GEAR_SETS[3]
      : op.className === 'Vanguard' || op.element === 'Electric'
      ? ENDFIELD_GEAR_SETS[7]
      : ENDFIELD_GEAR_SETS[6];

  const isSupport = op.className === 'Supporter' || op.className === 'Defender' || op.className === 'Vanguard';

  return {
    overview: `${op.summary} Deploys as a ${op.rarity} ${op.element} ${op.className} wielding ${op.weapon} in ${op.tier}-tier Ver 1.7 Talos-II squads.`,
    ratings: [
      { label: 'Overall Tier', value: op.tier, isTier: true },
      { label: 'Rarity', value: op.rarity, isTier: false },
      { label: 'Combat Role', value: op.role, isTier: false },
    ],
    strengths: [
      `Excels inside ${op.element} Arts Infliction chains—coordinate ${op.weapon} Essence stats around ${gearMatch.priorityStats}.`,
      `Recommended Factory Set (${gearMatch.name}) focuses on: ${gearMatch.focus}.`,
      'Even well-refined 5-star weapons perform strongly alongside forged Gold AIC armor sets.',
    ],
    bestWeapons,
    gearSets: [
      {
        name: gearMatch.name,
        pieces: gearMatch.pieces,
        priorityStats: gearMatch.priorityStats,
        imageUrl: gearMatch.imageUrl,
        rarity: 'SS',
        href: `/arknights-endfield/weapons-gear#${gearMatch.id}`,
        note: `Recommended setup (${gearMatch.focus}) for ${op.name}.`,
      },
      {
        name: ENDFIELD_GEAR_SETS[7].name,
        pieces: ENDFIELD_GEAR_SETS[7].pieces,
        priorityStats: 'SP Recovery > ATK% > Main Element%',
        imageUrl: ENDFIELD_GEAR_SETS[7].imageUrl,
        rarity: 'S',
        href: `/arknights-endfield/weapons-gear#${ENDFIELD_GEAR_SETS[7].id}`,
        note: 'Bridge configuration while crafting full high-rarity factory armor pieces.',
      },
    ],
    mainStatsBySlot: [
      { slot: 'Body / Armor Piece', stat: op.className === 'Defender' ? 'HP% / DEF%' : `${op.element} DMG% / ATK%`, iconUrl: gearMatch.imageUrl },
      { slot: 'Gauntlets / Hands', stat: isSupport ? 'SP Recovery & Status Boost' : 'Crit Rate / Crit DMG' },
      { slot: 'Accessory Kit 1 & 2', stat: `${gearMatch.focus.split('&')[0]?.trim() || 'Core Set Bonus'}` },
      { slot: 'Weapon Essence', stat: `Matching ${op.weapon} (${op.element} / SP Essence)`, iconUrl: bestWeapons[0]?.imageUrl },
    ],
    substatPriority: gearMatch.priorityStats,
    skillPriority: [
      {
        name: op.className === 'Vanguard' || op.className === 'Supporter' ? 'Tactical & Link Skill' : 'Ultimate & Main Burst Skill',
        priority: '1st (Max)',
        note: `Core ${op.element} Infliction / SP generation driver for ${op.name}.`,
      },
      {
        name: 'Link Combo Activation',
        priority: '2nd',
        note: 'Reduces rotation downtime inside 4-Operator team chains.',
      },
      {
        name: 'Basic Attack & Talent',
        priority: '3rd',
        note: 'Prioritize early on Basic-carry Strikers such as Laevatain and Zhuang Fangyi.',
      },
    ],
    dupePriority: [
      { level: 'Potential 1 (P1)', impact: 'Good', summary: `Smoothens ${op.name} SP loop and opening Link timing.` },
      { level: 'Potential 3 / 5', impact: 'Endgame', summary: `Raises ${op.element} multiplier ceiling; P0 remains completely viable for F2P.` },
    ],
    rotationSteps: [
      `Open with Vanguard / Supporter Tactical Skills to generate SP and prime ${op.element} Infliction.`,
      `Trigger ${op.name} Link Skill immediately when team Link cooldown clears.`,
      `Cast Ultimate during boss Stagger or multi-stack Elemental Reaction windows for maximum damage.`,
    ],
  };
}
