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
    name: 'Thermite Cutter',
    tier: 'SS',
    weaponType: 'Sword',
    signatureFor: 'Vanguards & Sword Carriers (Universal)',
    summary:
      'AppMedia #1 universal SS Sword: grants party-wide ATK buffs whenever the wielder triggers SP recovery or Link skills.',
  },
  {
    name: 'Clavenger',
    tier: 'SS',
    weaponType: 'Greatsword',
    signatureFor: 'Last Rite / Cryo Greatsword',
    summary:
      'Signature Greatsword stacking massive Cryo & burst damage bonuses upon applying Cryo Infliction with tactical skills.',
  },
  {
    name: 'Flameforge',
    tier: 'S',
    weaponType: 'Sword',
    signatureFor: 'Laevatain (Heat Carry)',
    summary:
      'Laevatain signature Sword amplifying Normal Attack & Burning Heart cleave damage dramatically during Ultimate uptime.',
  },
  {
    name: 'Art Dictator',
    tier: 'S',
    weaponType: 'Handcannon',
    signatureFor: 'Yvonne (Crit Handcannon Carry)',
    summary:
      'Yvonne signature Handcannon pairing sky-high Crit Rate inside Ultimates with sustained basic-shot pressure.',
  },
  {
    name: 'Cannibalism',
    tier: 'S',
    weaponType: 'Handcannon',
    signatureFor: 'All Handcannon Attackers',
    summary:
      'Universal top Handcannon amplifying Arts damage cleanly across Hypercarry and boss-kill rotations.',
  },
  {
    name: 'Wedge',
    tier: 'S',
    weaponType: 'Handcannon',
    signatureFor: 'All Handcannon Sub-DPS',
    summary:
      'Hybrid Handcannon enhancing both Normal Attack and Arts output for Sub-DPS rotators.',
  },
  {
    name: 'Mission Accomplished',
    tier: 'S',
    weaponType: 'Arts Unit',
    signatureFor: 'Gilberta (Nature Support / Pull)',
    summary:
      'Gilberta signature Arts Unit speeding up Ultimate cycle rates and strengthening AoE Levitate debuffs.',
  },
  {
    name: 'Whisper of Azure Star',
    tier: 'S',
    weaponType: 'Arts Unit',
    signatureFor: 'Ardelia (Universal Support / Healer)',
    summary:
      'Ardelia signature Arts Unit extending debuff windows while multiplying team heals and offensive buffs simultaneously.',
  },
  {
    name: 'Fuyao',
    tier: 'A',
    weaponType: 'Sword',
    signatureFor: 'Physical Sword Attackers (Endministrator / Chen Qianyu)',
    summary:
      'Condition-free Physical Sword delivering reliable flat & skill damage for multi-core melee squads.',
  },
  {
    name: 'Shiranui',
    tier: 'A',
    weaponType: 'Sword',
    signatureFor: 'Pogranichnik (Physical Breach)',
    summary:
      'Pogranichnik signature Sword boosting party Physical DMG and basic attack velocity.',
  },
  {
    name: 'Great Thunderpatch',
    tier: 'A',
    weaponType: 'Greatsword',
    signatureFor: 'Ember / Heavy Defenders',
    summary:
      'Ember signature Greatsword strengthening squad shields and defensive counter scaling.',
  },
  {
    name: 'J.E.T.',
    tier: 'A',
    weaponType: 'Polearm',
    signatureFor: 'Lifeng / Tangtang / Combo Polearm Units',
    summary:
      'Top universal Polearm specializing in continuous Tactical & Link skill spam.',
  },
];

export const ENDFIELD_GEAR_SETS: ReadonlyArray<EndfieldGearSetEntry> = [
  {
    id: 'volcanic-set',
    name: 'Volcanic Gear Set',
    pieces: 'Salvation Armor + Volcanic Gauntlets + Dual Thermometers',
    focus: 'Heat Cleave & Ultimate Carry',
    bestUsers: 'Laevatain, Camille, Antal',
    priorityStats: 'Heat DMG% > ATK% > Crit Rate > SP Recovery',
  },
  {
    id: 'flow-turn-set',
    name: 'Flow-Turn Gear Set',
    pieces: 'Flow-Turn Cloak/Armor + Gauntlets I + Dual Accumulators / Arms',
    focus: 'Ultimate Haste, Arts Debuffs & Sustain',
    bestUsers: 'Ardelia, Lifeng, Lino, Okugi, Xaihi',
    priorityStats: 'Energy Efficiency > Healing/ATK% > Status Boost',
  },
  {
    id: 'bio-assist-set',
    name: 'Bio-Assist Gear Set',
    pieces: 'Bio-Assist Heavy Armor + Gloves + Dual Contactors II',
    focus: 'Shielding, Counter-Heal & Survivability',
    bestUsers: 'Ember, Snowshine, Catcher',
    priorityStats: 'HP% > DEF% > Shield Strength > SP Regen',
  },
  {
    id: 'high-tide-set',
    name: 'High-Tide / Surge Cryo Set',
    pieces: 'High-Tide Heavy Armor + Gauntlets + Gas Supply + Bio Plate',
    focus: 'Cryo Burst & Finisher Consumption',
    bestUsers: 'Last Rite, Yvonne, Su, Alesch',
    priorityStats: 'Cryo DMG% > Crit DMG > Crit Rate > ATK%',
  },
  {
    id: 'pioneer-heavy-set',
    name: 'Pioneer Heavy Steel Set',
    pieces: 'Pioneer Heavy Armor + Gauntlets + Multi-Layer Steel Plates',
    focus: 'Physical Crash, Breach & Stagger',
    bestUsers: 'Kay-chan, Mi Fu, Endministrator, Pogranichnik',
    priorityStats: 'Physical DMG% > ATK% > Break Efficiency',
  },
  {
    id: 'pioneer-light-set',
    name: 'Pioneer Light Combat Set',
    pieces: 'Pioneer Light Armor + Protector + Stacked Plates',
    focus: 'Fast SP Battery & Link Triggering',
    bestUsers: 'Akekuri, Arclight, Chen Qianyu, Zhuang Fangyi',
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
    title: 'Ver 1.7 Gacha Pity & Resource Schedule',
    category: 'Scout Planning',
    summary:
      'Complete breakdown of Red Originium income, 80/120 pity carryover thresholds, and Ardelia free login claim.',
    bullets: [
      'Prioritize Su and Lino banners above weapon scouts until your core 4-Operator team is assembled.',
      'Always redeem active promotional codes ENDFIELDGIFT & ENDFIELD4PC before converting Red Originium.',
    ],
  },
];

export function getEndfieldOperatorBuild(slug: string): EndfieldOperatorBuild | null {
  const op: EndfieldOperator | undefined = ENDFIELD_OPERATORS.find((item) => item.slug === slug);
  if (!op) return null;

  const matchingWeapons = ENDFIELD_WEAPONS.filter(
    (w) => w.weaponType === op.weapon || w.signatureFor.toLowerCase().includes(op.name.toLowerCase())
  );
  const weaponPool = matchingWeapons.length >= 2 ? matchingWeapons : ENDFIELD_WEAPONS.slice(0, 3);
  const bestWeapons = weaponPool.slice(0, 3).map((w, idx) => ({
    name: w.name,
    rank: idx === 0 ? 'BiS Pick' : `${w.tier} Alt`,
    stats: `${w.weaponType} · ${w.signatureFor}`,
    reason: w.summary,
  }));

  const gearMatch =
    op.element === 'Heat'
      ? ENDFIELD_GEAR_SETS[0]
      : op.className === 'Defender' || op.slug === 'ember'
      ? ENDFIELD_GEAR_SETS[2]
      : op.className === 'Supporter' || op.slug === 'ardelia' || op.slug === 'lino' || op.slug === 'okugi'
      ? ENDFIELD_GEAR_SETS[1]
      : op.element === 'Cryo'
      ? ENDFIELD_GEAR_SETS[3]
      : op.className === 'Vanguard' || op.element === 'Electric'
      ? ENDFIELD_GEAR_SETS[5]
      : ENDFIELD_GEAR_SETS[4];

  return {
    overview: `${op.summary} Deploys as a ${op.rarity} ${op.element} ${op.className} wielding ${op.weapon} in ${op.tier}-tier Talos-II squads.`,
    bestWeapons,
    gearSets: [
      {
        name: gearMatch.name,
        pieces: gearMatch.pieces,
        priorityStats: gearMatch.priorityStats,
        note: `AppMedia recommended setup (${gearMatch.focus}) for ${op.name}.`,
      },
      {
        name: 'Secondary Flex / Pioneer Mix',
        pieces: '2-Piece Stat + 2-Piece SP/Essence',
        priorityStats: 'SP Recovery > ATK% > Main Element%',
        note: 'Bridge configuration while crafting full high-rarity factory armor pieces.',
      },
    ],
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
