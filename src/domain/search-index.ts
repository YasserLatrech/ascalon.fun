import type {
  GameWikiDataset,
  GlobalSearchItem,
  HomePortalData,
  StarSaviorGuideArticle,
} from './schemas';
import type { SilverPalaceSearchDataset } from './silver-palace';
import type { AnantaSearchDataset } from './ananta';
import type { AzurPromiliaSearchDataset } from './azur-promilia';
import type { EndfieldSearchDataset } from './endfield';
import type { NteSearchDataset } from './nte';
import type { StellaSoraSearchDataset } from './stella-sora';
import type { GachaWikiDataset } from './gacha-wiki';

export function buildGlobalSearchIndex(
  dataset: GameWikiDataset,
  guides: ReadonlyArray<StarSaviorGuideArticle>,
  portalData: HomePortalData,
  silverPalace?: SilverPalaceSearchDataset,
  ananta?: AnantaSearchDataset,
  azurPromilia?: AzurPromiliaSearchDataset,
  endfield?: EndfieldSearchDataset,
  nte?: NteSearchDataset,
  stellaSora?: StellaSoraSearchDataset,
  extraWikis?: ReadonlyArray<GachaWikiDataset>
): GlobalSearchItem[] {
  const spIconUrl = silverPalace?.iconUrl ?? '/banners/home/icons/portal_icon_087.webp';
  const anantaIconUrl = ananta?.iconUrl ?? '/banners/home/icons/portal_icon_116.webp';
  const azurIconUrl = azurPromilia?.iconUrl ?? '/banners/home/icons/portal_icon_080.webp';
  const endfieldIconUrl = endfield?.iconUrl ?? '/banners/home/icons/portal_icon_012.jpeg';
  const nteIconUrl = nte?.iconUrl ?? '/banners/home/icons/portal_icon_037.webp';
  const stellaIconUrl = stellaSora?.iconUrl ?? '/banners/home/icons/portal_icon_041.webp';
  const items: GlobalSearchItem[] = [
    {
      id: 'hub:home',
      category: 'Hub',
      title: 'Ascalon.fun Home & Upcoming Gacha Release Calendar',
      subtitle: 'Release Countdown Chronos, Reader Polls & App Store Charts',
      badge: 'PORTAL',
      href: '/',
      iconUrl: '/brand/ascalon-logo.png',
      keywords: 'home portal upcoming gacha release calendar schedule votes rankings',
    },
    {
      id: 'hub:starsavior',
      category: 'Hub',
      title: 'Star Savior Strategy Wiki Top',
      subtitle: `${dataset.game.patchVersion} · Active Gachas, Events & Beginner Roadmap`,
      badge: 'WIKI',
      href: '/starsavior',
      iconUrl: dataset.game.iconUrl,
      keywords: 'star savior wiki top overview active gacha events beginner faq',
    },
    {
      id: 'hub:tier-list',
      category: 'Hub',
      title: 'Strongest Character Tier List (All 61 Saviors)',
      subtitle: 'PvE, Boss & Gauntlet Meta Rankings (SSS – B Tier)',
      badge: 'TIER LIST',
      href: '/starsavior/tier-list',
      iconUrl: dataset.game.iconUrl,
      keywords: 'tier list strongest character ranking meta best units sss ss',
    },
    {
      id: 'hub:reroll',
      category: 'Hub',
      title: 'Reroll Tier List & 10-Minute Fast Reroll Guide',
      subtitle: 'Best Starting SSR Saviors & Power/Endurance Arcana Stopping Line',
      badge: 'REROLL',
      href: '/starsavior/reroll',
      iconUrl: dataset.game.iconUrl,
      keywords: 'reroll tier list guide starting pull tutorial target',
    },
    {
      id: 'hub:characters',
      category: 'Hub',
      title: `All ${dataset.characters.length} Characters Database`,
      subtitle: 'Filterable Lv.200 ATK / HP / DEF / SPD Stats, Attributes & Classes',
      badge: `${dataset.characters.length} UNITS`,
      href: '/starsavior/characters',
      iconUrl: dataset.game.iconUrl,
      keywords: 'characters saviors list database stats attributes classes cv voice actors',
    },
    {
      id: 'hub:arcana',
      category: 'Hub',
      title: `Strongest Arcana Tier List & All ${dataset.arcana.length} Cards`,
      subtitle: 'SSR, SR & R Rescue Journey Training Deck Encyclopedia',
      badge: `${dataset.arcana.length} CARDS`,
      href: '/starsavior/arcana',
      iconUrl: dataset.game.iconUrl,
      keywords: 'arcana cards tier list deck training power health focus endurance protect',
    },
    {
      id: 'hub:starsavior-guides',
      category: 'Hub',
      title: 'Star Savior All Strategy Guides Directory',
      subtitle: 'Browse all coupon codes, boss strategies, Rescue Journey & mechanics guides',
      badge: 'GUIDES',
      href: '/starsavior/guides',
      iconUrl: dataset.game.iconUrl,
      keywords: 'star savior guides directory walkthrough codes bosses mechanics',
    },
    {
      id: 'hub:silver-palace',
      category: 'Hub',
      title: 'Silver Palace Strategy Wiki & Launch Hub (Dec 14)',
      subtitle: 'Launch Tier List, 20 Characters, Revelations Pity & Combat Guide',
      badge: 'WIKI',
      href: '/silver-palace',
      iconUrl: spIconUrl,
      keywords: 'silver palace wiki dec 14 release hub silvernia silverium elementa',
    },
    {
      id: 'hub:silver-palace-tier',
      category: 'Guide',
      title: 'Silver Palace Tier List (Launch Meta)',
      subtitle: 'SS Cinderella, Gratia & Tinsley · S Detective, Cynthia II, Rex, Morgane, Cordelia',
      badge: 'SILVER PALACE',
      href: '/silver-palace/tier-list',
      iconUrl: spIconUrl,
      keywords: 'silver palace tier list best characters cinderella gratia tinsley morgane detective rex',
    },
    {
      id: 'hub:silver-palace-chars',
      category: 'Guide',
      title: 'Silver Palace All 20 Characters & Factions',
      subtitle: 'Filter by Reactor Attribute, Combat Style & Silvernia Faction',
      badge: 'SILVER PALACE',
      href: '/silver-palace/characters',
      iconUrl: spIconUrl,
      keywords: 'silver palace characters factions reactor attribute miss fableborne',
    },
    {
      id: 'hub:silver-palace-gear',
      category: 'Guide',
      title: 'Silver Palace Best Motives (54), Implements (16 Sets) & Epiphanies',
      subtitle: 'The Burning Stone Mystery, Embers and Flame, 29 Epiphanies & 17 Catalysts',
      badge: 'SILVER PALACE',
      href: '/silver-palace/weapons-gear',
      iconUrl: spIconUrl,
      keywords: 'silver palace motives implements epiphanies catalysts the burning stone mystery embers and flame',
    },
    {
      id: 'hub:silver-palace-gacha',
      category: 'Guide',
      title: 'Silver Palace Gacha System (Revelations) & 100-Pull Pity',
      subtitle: 'Repertoires, Monologues Motives, No-50/50 rules & Pre-Reg rewards',
      badge: 'SILVER PALACE',
      href: '/silver-palace/gacha-reroll',
      iconUrl: spIconUrl,
      keywords: 'silver palace gacha pity revelations repertoires monologues reroll ounce',
    },
    {
      id: 'hub:silver-palace-combat',
      category: 'Guide',
      title: 'Silver Palace Combat Loop & Curious Deductions Guide',
      subtitle: 'Builder/Spender gauges, Parry, Executions & Tactical Assault swaps',
      badge: 'SILVER PALACE',
      href: '/silver-palace/combat-guide',
      iconUrl: spIconUrl,
      keywords: 'silver palace combat parry dodge execution tactical assault deductions',
    },
    {
      id: 'hub:silver-palace-codes',
      category: 'Guide',
      title: 'Silver Palace Redeem Codes (6 Active Launch Gifts)',
      subtitle: 'JPOOH, SP777, SP888, SP1214, SILVERGIFT & SILVERPALACESPB (SILVERPALACE1214 expired Dec 21 JST)',
      badge: 'SILVER PALACE',
      href: '/silver-palace/codes',
      iconUrl: spIconUrl,
      keywords: 'silver palace codes jpooh sp777 sp888 sp1214 silvergift silverpalacespb silverpalace1214 redeem',
    },
    {
      id: 'hub:silver-palace-teams',
      category: 'Guide',
      title: 'Silver Palace Best Party Formations (4 Meta Squads)',
      subtitle: 'Ignis Quenched Hypercarry, F2P Balance Core, Fulmen & Glacies Teams',
      badge: 'SILVER PALACE',
      href: '/silver-palace/teams',
      iconUrl: spIconUrl,
      keywords: 'silver palace best teams party cinderella gratia cynthia ii rex bentham',
    },
    {
      id: 'hub:silver-palace-guides',
      category: 'Guide',
      title: 'Silver Palace Day-1 Progression, Reroll & Motives Guides',
      subtitle: 'Reputation Rank, Act 1 Scene 2 reroll timing & Reactor Resonance',
      badge: 'SILVER PALACE',
      href: '/silver-palace/guides',
      iconUrl: spIconUrl,
      keywords: 'silver palace guides reputation rank phase plan reroll motives resonance',
    }
  ];

  for (const sp of silverPalace?.characters ?? []) {
    items.push({
      id: `sp-char:${sp.slug}`,
      category: 'Guide',
      title: `${sp.name} — Silver Palace (${sp.betaTier})`,
      subtitle: `${sp.faction} · ${sp.attribute} ${sp.role}`,
      badge: 'SILVER PALACE',
      href: `/silver-palace/characters/${sp.slug}`,
      iconUrl: sp.portraitUrl || spIconUrl,
      keywords: `silver palace ${sp.name} ${sp.faction} ${sp.attribute} ${sp.role} ${sp.betaTier}`.toLowerCase(),
    });
  }

  items.push(
    {
      id: 'hub:ananta',
      category: 'Hub',
      title: 'ANANTA Strategy Wiki & Jan 15 Launch Hub (Project Mugen)',
      subtitle: 'Story-Unlocked No-Gacha Roster, Traversal, Combat & PC Specs',
      badge: 'WIKI',
      href: '/ananta',
      iconUrl: anantaIconUrl,
      keywords: 'ananta project mugen wiki jan 15 release hub nova city chongxiao netease',
    },
    {
      id: 'hub:ananta-chars',
      category: 'Guide',
      title: 'ANANTA Playable Characters & Factions (11 Units)',
      subtitle: 'The Captain, Taffy, Richie, Seymour, Shi Ye, Wei Yinglong & Nova City factions',
      badge: 'ANANTA',
      href: '/ananta/characters',
      iconUrl: anantaIconUrl,
      keywords: 'ananta characters factions taffy richie seymour shi ye wei yinglong acd ncca',
    },
    {
      id: 'hub:ananta-gear',
      category: 'Guide',
      title: 'ANANTA Signature Kits & District Loadout Sets',
      subtitle: 'Morphing Mallet, Grapple Hook Rig, Lingyun Gauntlets & ACD Tuning',
      badge: 'ANANTA',
      href: '/ananta/weapons-gear',
      iconUrl: anantaIconUrl,
      keywords: 'ananta weapons gear kits mallet grapple rig lingyun gauntlets loadout',
    },
    {
      id: 'hub:ananta-gameplay',
      category: 'Guide',
      title: 'ANANTA No-Gacha Progression, Traversal & Combat Guide',
      subtitle: 'Story-unlocked roster, stamina-free swinging & 4-unit combat swaps',
      badge: 'ANANTA',
      href: '/ananta/gameplay',
      iconUrl: anantaIconUrl,
      keywords: 'ananta no gacha monetization traversal combat swap nova city chongxiao',
    },
    {
      id: 'hub:ananta-specs',
      category: 'Guide',
      title: 'ANANTA PC System Requirements & Launch Platforms',
      subtitle: 'GTX 1060 6GB baseline, 16 GB RAM, 40 GB SSD, Steam, PS5, iOS & Android',
      badge: 'ANANTA',
      href: '/ananta/pc-specs',
      iconUrl: anantaIconUrl,
      keywords: 'ananta system requirements pc specs gtx 1060 ram storage steam ps5 mobile',
    },
    {
      id: 'hub:ananta-teams',
      category: 'Guide',
      title: 'ANANTA Best 4-Character Swap Squads',
      subtitle: 'ACD Nova City Launch Core, Chongxiao & Strategy, Urban Traversal & District Ops',
      badge: 'ANANTA',
      href: '/ananta/teams',
      iconUrl: anantaIconUrl,
      keywords: 'ananta best teams squads taffy captain richie seymour wei yinglong',
    },
    {
      id: 'hub:ananta-guides',
      category: 'Guide',
      title: 'ANANTA Jan 15 Launch Prep, Dual Cities & No-Gacha Guides',
      subtitle: 'Nova City & Chongxiao districts, story unlock roadmap & SSD optimization',
      badge: 'ANANTA',
      href: '/ananta/guides',
      iconUrl: anantaIconUrl,
      keywords: 'ananta guides jan 15 launch nova city chongxiao no gacha roadmap',
    },
    {
      id: 'hub:ananta-codes',
      category: 'Guide',
      title: 'ANANTA Pre-Reg Milestone Rewards & Launch Codes',
      subtitle: 'Jan 15 cosmetic/vehicle perks & no-gacha launch mail checklist',
      badge: 'ANANTA',
      href: '/ananta/codes',
      iconUrl: anantaIconUrl,
      keywords: 'ananta codes pre registration rewards launch gifts',
    }
  );

  for (const ch of ananta?.characters ?? []) {
    items.push({
      id: `ananta-char:${ch.slug}`,
      category: 'Guide',
      title: `${ch.name} — ANANTA (${ch.status})`,
      subtitle: `${ch.faction} · ${ch.city} · ${ch.role}`,
      badge: 'ANANTA',
      href: `/ananta/characters/${ch.slug}`,
      iconUrl: ch.portraitUrl || anantaIconUrl,
      keywords: `ananta ${ch.name} ${ch.faction} ${ch.city} ${ch.role} ${ch.status}`.toLowerCase(),
    });
  }

  items.push(
    {
      id: 'hub:azur-promilia',
      category: 'Hub',
      title: 'Azur Promilia Wiki (V1.0 Live) — Minamoto Chiyo, Tier List & Kibo',
      subtitle: 'SS Minamoto Chiyo & Tushan Xiaoyu, 90/80 Observations Pity (No 50/50) & Kibo Guide',
      badge: 'WIKI',
      href: '/azur-promilia',
      iconUrl: azurIconUrl,
      keywords: 'azur promilia wiki tier list minamoto chiyo tushan xiaoyu kibo manjuu observations pity',
    },
    {
      id: 'hub:azur-promilia-tier',
      category: 'Guide',
      title: 'Azur Promilia Version 1.0 Character Tier List',
      subtitle: 'Minamoto Chiyo (SS), Tushan Xiaoyu (SS), Rubina (SS), Shalle, Metsa, Morwyn & Luruka',
      badge: 'AZUR PROMILIA',
      href: '/azur-promilia/tier-list',
      iconUrl: azurIconUrl,
      keywords: 'azur promilia tier list reroll minamoto chiyo tushan xiaoyu rubina shalle metsa morwyn luruka anais',
    },
    {
      id: 'hub:azur-promilia-gacha',
      category: 'Guide',
      title: 'Azur Promilia Observations Gacha (No 50/50) & Kibo Guide',
      subtitle: '90-pull Destiny & 80-pull Bond pity, Starlink Kibo capture & Homestead',
      badge: 'AZUR PROMILIA',
      href: '/azur-promilia/gacha-kibo',
      iconUrl: azurIconUrl,
      keywords: 'azur promilia gacha pity no 50/50 kibo homestead sigils overlimit',
    },
    {
      id: 'hub:azur-promilia-reroll',
      category: 'Guide',
      title: 'Azur Promilia Reroll Tier List & Standard Priority',
      subtitle: 'SS Minamoto Chiyo & Tushan Xiaoyu, S Rubina / Shalle / Luruka / Morwyn / Metsa',
      badge: 'AZUR PROMILIA',
      href: '/azur-promilia/reroll',
      iconUrl: azurIconUrl,
      keywords: 'azur promilia reroll tier list minamoto chiyo tushan xiaoyu rubina shalle luruka morwyn metsa',
    },
    {
      id: 'hub:azur-promilia-teams',
      category: 'Guide',
      title: 'Azur Promilia Best Party Formations & Elemental Squads',
      subtitle: 'Fire/Ice/Grass/Rock/Lightning 3-unit + Kibo team synergies',
      badge: 'AZUR PROMILIA',
      href: '/azur-promilia/teams',
      iconUrl: azurIconUrl,
      keywords: 'azur promilia party formations best teams kibo synergy elemental squads',
    },
    {
      id: 'hub:azur-promilia-selectors',
      category: 'Guide',
      title: 'Azur Promilia 5-Star Character & Anima Selector Guide',
      subtitle: 'Standard Banner & Anima exchange ticket priorities (Rubina, Luruka, Morwyn)',
      badge: 'AZUR PROMILIA',
      href: '/azur-promilia/selectors',
      iconUrl: azurIconUrl,
      keywords: 'azur promilia 5 star selector exchange ticket anima rubina luruka morwyn metsa',
    },
    {
      id: 'hub:azur-promilia-anima',
      category: 'Guide',
      title: 'Azur Promilia Anima Database & Kibo Mount Guide',
      subtitle: 'SS Secret Ritual, Kitchen Secret, Newborn & Starter/Mount Kibo picks',
      badge: 'AZUR PROMILIA',
      href: '/azur-promilia/anima-kibo',
      iconUrl: azurIconUrl,
      keywords: 'azur promilia anima database kibo mount starter secret ritual newborn',
    },
    {
      id: 'hub:azur-promilia-guides',
      category: 'Guide',
      title: 'Azur Promilia Progression, Homestead & Daily Guides',
      subtitle: 'Starlight leveling, Homestead farming, Kibo breeding & reroll guide',
      badge: 'AZUR PROMILIA',
      href: '/azur-promilia/guides',
      iconUrl: azurIconUrl,
      keywords: 'azur promilia progression homestead farming starlight satiety reroll kibo breeding',
    },
    {
      id: 'hub:azur-promilia-codes',
      category: 'Guide',
      title: 'Azur Promilia Redeem Codes (AZPR1126)',
      subtitle: 'Secret Rainbow Crystals x300, Astral Vein Crystals x30 & Pre-Reg Mail',
      badge: 'AZUR PROMILIA',
      href: '/azur-promilia/codes',
      iconUrl: azurIconUrl,
      keywords: 'azur promilia codes azpr1126 redeem rainbow crystals',
    }
  );

  for (const ch of azurPromilia?.characters ?? []) {
    items.push({
      id: `azur-char:${ch.slug}`,
      category: 'Guide',
      title: `${ch.name} — Azur Promilia (${ch.tier} Tier)`,
      subtitle: `${ch.secondaryElement ? `${ch.element}/${ch.secondaryElement}` : ch.element} · ${ch.role}`,
      badge: 'AZUR PROMILIA',
      href: `/azur-promilia/characters/${ch.slug}`,
      iconUrl: ch.portraitUrl || azurIconUrl,
      keywords: `azur promilia ${ch.name} ${ch.jpName} ${ch.element} ${ch.secondaryElement ?? ''} ${ch.role} ${ch.tier}`.toLowerCase(),
    });
  }

  items.push(
    {
      id: 'hub:arknights-endfield',
      category: 'Hub',
      title: 'Arknights: Endfield Wiki (Live) — Tier List & AIC Factory',
      subtitle: '36 Ranked Operators (SSS Su, Lino, Okugi) & Talos-II Guide',
      badge: 'WIKI',
      href: '/arknights-endfield',
      iconUrl: endfieldIconUrl,
      keywords: 'arknights endfield wiki tier list su lino okugi laevatain ardelia aic factory talos-ii steam',
    },
    {
      id: 'hub:arknights-endfield-tier',
      category: 'Guide',
      title: 'Arknights: Endfield Live Operator Tier List (36 Units)',
      subtitle: 'SSS Su, Lino, Okugi · SS+ Minho, Tiphros, Zhuang Fangyi, Tangtang',
      badge: 'ENDFIELD',
      href: '/arknights-endfield/tier-list',
      iconUrl: endfieldIconUrl,
      keywords: 'arknights endfield tier list su lino okugi minho tiphros zhuang fangyi tangtang laevatain',
    },
    {
      id: 'hub:arknights-endfield-reroll',
      category: 'Guide',
      title: 'Arknights: Endfield Reroll Tier List & Ver1.7 Scouts',
      subtitle: 'SS Minho & Su, S Kay-chan, A Ember / Pogranichnik & Banner Schedule',
      badge: 'ENDFIELD',
      href: '/arknights-endfield/reroll',
      iconUrl: endfieldIconUrl,
      keywords: 'arknights endfield reroll tier list minho su kay-chan ember pogranichnik banner ver1.7',
    },
    {
      id: 'hub:arknights-endfield-teams',
      category: 'Guide',
      title: 'Arknights: Endfield Best Teams & Party Formations',
      subtitle: '9 Meta 4-Operator Squads (Cryo/Physical/Heat/Electric/Nature)',
      badge: 'ENDFIELD',
      href: '/arknights-endfield/teams',
      iconUrl: endfieldIconUrl,
      keywords: 'arknights endfield best teams party formations meta squad cryo physical heat electric',
    },
    {
      id: 'hub:arknights-endfield-codes',
      category: 'Guide',
      title: 'Arknights: Endfield Redeem Codes & Serial Rewards',
      subtitle: 'ENDFIELDGIFT, ENDFIELD4PC & step-by-step Oroberyl redemption guide',
      badge: 'ENDFIELD',
      href: '/arknights-endfield/codes',
      iconUrl: endfieldIconUrl,
      keywords: 'arknights endfield redeem codes serial endfieldgift endfield4pc oroberyl rewards',
    },
    {
      id: 'hub:arknights-endfield-aic',
      category: 'Guide',
      title: 'Arknights: Endfield AIC Factory & 4-Operator Combat Guide',
      subtitle: 'Talos-II power grids, assembly lines & elemental reaction combat',
      badge: 'ENDFIELD',
      href: '/arknights-endfield/aic-factory',
      iconUrl: endfieldIconUrl,
      keywords: 'arknights endfield aic factory automation power grid combat echoes of war',
    },
    {
      id: 'hub:arknights-endfield-weapons',
      category: 'Guide',
      title: 'Arknights: Endfield Weapons Tier List & Gear Sets',
      subtitle: 'Thermite Cutter, Clavenger, Flameforge, Volcanic & Flow-Turn sets',
      badge: 'ENDFIELD',
      href: '/arknights-endfield/weapons-gear',
      iconUrl: endfieldIconUrl,
      keywords: 'arknights endfield weapons tier list gear sets thermite cutter clavenger flameforge',
    },
    {
      id: 'hub:arknights-endfield-guides',
      category: 'Guide',
      title: 'Arknights: Endfield Content Guides, Blueprints & Ver 1.7 Gacha',
      subtitle: 'Camp Construction, AIC blueprints, Essence farming & pity planner',
      badge: 'ENDFIELD',
      href: '/arknights-endfield/guides',
      iconUrl: endfieldIconUrl,
      keywords: 'arknights endfield guides camp construction blueprints essence farming gacha schedule',
    }
  );

  for (const op of endfield?.operators ?? []) {
    items.push({
      id: `endfield-op:${op.slug}`,
      category: 'Guide',
      title: `${op.name} — Arknights: Endfield (${op.tier})`,
      subtitle: `${op.rarity} ${op.element} · ${op.className} · ${op.weapon}`,
      badge: 'ENDFIELD',
      href: `/arknights-endfield/operators/${op.slug}`,
      iconUrl: op.portraitUrl || endfieldIconUrl,
      keywords: `arknights endfield ${op.name} ${op.jpName} ${op.element} ${op.className} ${op.weapon} ${op.role} ${op.tier}`.toLowerCase(),
    });
  }

  items.push(
    {
      id: 'hub:nte',
      category: 'Hub',
      title: 'NTE (Neverness to Everness) Wiki — Ver 1.4 Tier List & Codes',
      subtitle: '24 Espers (SS Akane Rin, Iroi, Lacrimosa), Reroll, Teams & Redeem Codes',
      badge: 'WIKI',
      href: '/nte',
      iconUrl: nteIconUrl,
      keywords: 'nte neverness to everness wiki tier list akane rin iroi lacrimosa reroll codes teams',
    },
    {
      id: 'hub:nte-tier-list',
      category: 'Guide',
      title: 'NTE Live Esper Tier List (24 Characters)',
      subtitle: 'SS Akane Rin, Blackbird, Linko, Zankou, Iroi, Shinku, Lacrimosa, Esper Zero',
      badge: 'NTE',
      href: '/nte/tier-list',
      iconUrl: nteIconUrl,
      keywords: 'nte tier list akane rin blackbird zankou iroi shinku lacrimosa zero',
    },
    {
      id: 'hub:nte-reroll',
      category: 'Guide',
      title: 'NTE Reroll Tier List & Ver 1.4 Stopping Guide',
      subtitle: 'SS Akane Rin · S Daffodil, Hathor, Jiuyuan, Sakiri',
      badge: 'NTE',
      href: '/nte/reroll',
      iconUrl: nteIconUrl,
      keywords: 'nte reroll tier list akane rin daffodil hathor jiuyuan sakiri',
    },
    {
      id: 'hub:nte-teams',
      category: 'Guide',
      title: 'NTE Best Party Formations & Esper Link Squads',
      subtitle: '5 Meta Squads (Mudburn, Sigil Overlay, Surge Charge & Phase Hypercarry)',
      badge: 'NTE',
      href: '/nte/teams',
      iconUrl: nteIconUrl,
      keywords: 'nte teams party formations mudburn sigil overlay surge charge esper link',
    },
    {
      id: 'hub:nte-codes',
      category: 'Guide',
      title: 'NTE Redeem Codes & Square Stone Rewards',
      subtitle: 'NTEGIFT, COMEBACK, DRAGONGIRL & active gift codes',
      badge: 'NTE',
      href: '/nte/codes',
      iconUrl: nteIconUrl,
      keywords: 'nte redeem codes ntegift comeback dragongirl square stone',
    },
    {
      id: 'hub:nte-weapons',
      category: 'Guide',
      title: 'NTE Arc Discs (Weapons) & Gear Sets Guide',
      subtitle: 'B-Side of the Moon, Eclipse Nocturne, Propagation & Mudburn sets',
      badge: 'NTE',
      href: '/nte/weapons-gear',
      iconUrl: nteIconUrl,
      keywords: 'nte weapons arc discs gear sets b-side of the moon propagation mudburn',
    },
    {
      id: 'hub:nte-guides',
      category: 'Guide',
      title: 'NTE Ver 1.4 Content Guides & Gacha Schedule',
      subtitle: 'Off-Orbit Dusk Ring Line Lv.65, Pixel Overflow, Stamina & Ver 1.4 Scouts',
      badge: 'NTE',
      href: '/nte/guides',
      iconUrl: nteIconUrl,
      keywords: 'nte guides off-orbit dusk ring line pixel overflow gacha schedule stamina boost',
    },
    {
      id: 'hub:stella-sora',
      category: 'Hub',
      title: 'Stella Sora Wiki — 20 Trekkers Tier List & Elemental Squads',
      subtitle: 'SS Firstlight Noya & Fuyuka, Start Dash Reroll, Teams & Serial Codes',
      badge: 'WIKI',
      href: '/stella-sora',
      iconUrl: stellaIconUrl,
      keywords: 'stella sora yostar wiki tier list fuyuka chitose firstlight noya shia nazuna',
    },
    {
      id: 'hub:stella-sora-tier-list',
      category: 'Guide',
      title: 'Stella Sora Live Trekker Tier List (20 Units)',
      subtitle: 'SS Firstlight Noya & Fuyuka · S Chitose, Shia, Nazuna, Nazuka',
      badge: 'STELLA SORA',
      href: '/stella-sora/tier-list',
      iconUrl: stellaIconUrl,
      keywords: 'stella sora tier list firstlight noya fuyuka chitose shia nazuna nazuka',
    },
    {
      id: 'hub:stella-sora-reroll',
      category: 'Guide',
      title: 'Stella Sora Start Dash Redraw & Reroll Tier List',
      subtitle: 'SS Chixia, Gerie, Nazuna · S Freesia, Nanoha, Minova',
      badge: 'STELLA SORA',
      href: '/stella-sora/reroll',
      iconUrl: stellaIconUrl,
      keywords: 'stella sora reroll start dash chixia gerie nazuna freesia nanoha minova',
    },
    {
      id: 'hub:stella-sora-teams',
      category: 'Guide',
      title: 'Stella Sora Best 3-Trekker Elemental Teams',
      subtitle: '6 Aqua, Ignis, Lux, Ventus, Terra & Umbra Main+Support Squads',
      badge: 'STELLA SORA',
      href: '/stella-sora/teams',
      iconUrl: stellaIconUrl,
      keywords: 'stella sora teams party formations aqua ignis lux ventus terra umbra',
    },
    {
      id: 'hub:stella-sora-codes',
      category: 'Guide',
      title: 'Stella Sora Serial Codes & Official UID Redemption Guide',
      subtitle: 'UID exchange steps & Star Shard campaign code archive',
      badge: 'STELLA SORA',
      href: '/stella-sora/codes',
      iconUrl: stellaIconUrl,
      keywords: 'stella sora serial codes uid redemption mao2025xmas star shards',
    },
    {
      id: 'hub:stella-sora-discs',
      category: 'Guide',
      title: 'Stella Sora Strongest Loss Records (Discs) Tier List',
      subtitle: 'Fireworks, Blank Sea Chart, What Lies Ahead & Chivalry Medal shop',
      badge: 'STELLA SORA',
      href: '/stella-sora/discs',
      iconUrl: stellaIconUrl,
      keywords: 'stella sora loss records discs tier list fireworks blank sea chart what lies ahead',
    },
    {
      id: 'hub:stella-sora-guides',
      category: 'Guide',
      title: 'Stella Sora Star Tower Quiz Answers & Content Guides',
      subtitle: 'Quiz choice answer key, Tower Research upgrades & Emblem farming',
      badge: 'STELLA SORA',
      href: '/stella-sora/guides',
      iconUrl: stellaIconUrl,
      keywords: 'stella sora star tower quiz answers research upgrade emblem daily guide',
    }
  );

  for (const ch of nte?.characters ?? []) {
    items.push({
      id: `nte-char:${ch.slug}`,
      category: 'Guide',
      title: `${ch.name} — NTE (${ch.tier} Tier)`,
      subtitle: `${ch.element} · ${ch.arcDisc} · ${ch.role}`,
      badge: 'NTE',
      href: `/nte/characters/${ch.slug}`,
      iconUrl: ch.portraitUrl || nteIconUrl,
      keywords: `nte ${ch.name} ${ch.jpName} ${ch.element} ${ch.arcDisc} ${ch.role} ${ch.tier}`.toLowerCase(),
    });
  }

  for (const ch of stellaSora?.characters ?? []) {
    items.push({
      id: `stella-char:${ch.slug}`,
      category: 'Guide',
      title: `${ch.name} — Stella Sora (${ch.tier} Tier)`,
      subtitle: `${ch.element} · ${ch.attackType} ${ch.role}`,
      badge: 'STELLA SORA',
      href: `/stella-sora/characters/${ch.slug}`,
      iconUrl: ch.portraitUrl || stellaIconUrl,
      keywords: `stella sora ${ch.name} ${ch.jpName} ${ch.element} ${ch.attackType} ${ch.role} ${ch.tier}`.toLowerCase(),
    });
  }

  const CHAR_ALIAS_KEYWORDS: Record<string, string> = {
    guile: 'gille',
    'bunny-charles': 'bunny charles',
    'bride-carmen': 'bride carmen',
    'dress-asherah': 'dress asherah',
    'swimsuit-smile': 'swimsuit smile',
    'bunny-frey': 'bunny frey',
    'bunny-scarlet': 'bunny scarlet',
  };

  for (const c of dataset.characters) {
    const tier = c.staticData?.appMediaTier || c.overallTier;
    const cv = c.staticData?.profile?.cv || '';
    const extraAlias = CHAR_ALIAS_KEYWORDS[c.slug] || '';
    items.push({
      id: `char:${c.slug}`,
      category: 'Savior',
      title: extraAlias && c.slug === 'guile' ? `${c.name} (Gille)` : c.name,
      subtitle: `${c.rarity} ${c.element} ${c.role}${cv ? ` · CV: ${cv}` : ''}`,
      badge: `${tier} Tier`,
      href: `/starsavior/characters/${c.slug}`,
      iconUrl: c.imageUrl,
      keywords: `${c.name} ${extraAlias} ${c.slug} ${c.rarity} ${c.element} ${c.role} ${tier} ${cv} build gear skills`.toLowerCase(),
    });
  }

  for (const a of dataset.arcana) {
    const statTag = a.staticData?.statTag || a.subType;
    const charName = a.staticData?.characterName || '';
    items.push({
      id: `arcana:${a.slug}`,
      category: 'Arcana',
      title: a.name,
      subtitle: `${a.rarity} ${statTag} Arcana${charName ? ` · ${charName}` : ''}`,
      badge: `${a.tier} Tier`,
      href: `/starsavior/arcana#${a.slug}`,
      iconUrl: a.imageUrl,
      keywords: `${a.name} ${a.rarity} ${statTag} ${charName} ${a.tier} arcana card`.toLowerCase(),
    });
  }

  for (const g of guides) {
    items.push({
      id: `guide:${g.slug}`,
      category: 'Guide',
      title: g.title,
      subtitle: `${g.category} · ${g.lead.slice(0, 72)}`,
      badge: g.category.toUpperCase(),
      href: `/starsavior/guides/${g.slug}`,
      keywords: `${g.title} ${g.slug} ${g.category} ${g.lead}`.toLowerCase(),
    });
  }

  for (const w of portalData.strategyWikis) {
    if (w.isInternal || w.wikiStatus === 'live') continue;
    const statusLabel = w.wikiStatus === 'next' ? 'NEXT WIKI (#2)' : 'PLANNED WIKI';
    items.push({
      id: `roadmap:${w.id ?? w.title}`,
      category: 'Upcoming',
      title: `${w.title}${w.wikiStatus === 'next' ? ' Strategy Wiki (Up Next)' : ''}`,
      subtitle: `${statusLabel} · ${w.launchWindow || 'Planned'} · ${w.platform}`,
      badge: w.wikiStatus === 'next' ? 'NEXT WIKI' : 'ROADMAP',
      href: '/#strategy-wikis',
      iconUrl: w.iconUrl,
      keywords: `${w.title} ${w.titleJa} ${w.publisher || ''} ${statusLabel} next wiki roadmap upcoming`.toLowerCase(),
    });
  }

  for (const u of portalData.upcomingGames) {
    items.push({
      id: `upcoming:${u.id}`,
      category: 'Upcoming',
      title: u.title,
      subtitle: `${u.releaseDate} (${u.status}) · ${u.publisher || 'TBA'}`,
      badge: u.status.toUpperCase(),
      href: `/#upcoming-calendar`,
      iconUrl: u.iconUrl,
      keywords: `${u.title} ${u.publisher} ${u.releaseDate} ${u.description} upcoming release`.toLowerCase(),
    });
  }

  for (const wiki of extraWikis ?? []) {
    const g = wiki.game;
    const base = `/${g.slug}`;
    items.push(
      {
        id: `hub:${g.slug}`,
        category: 'Hub',
        title: `${g.name} Strategy Wiki`,
        subtitle: `${g.patchLabel} · ${wiki.units.length} Ranked ${g.unitPluralLabel}, Reroll & Teams`,
        badge: 'WIKI',
        href: base,
        iconUrl: g.iconUrl,
        keywords: `${g.name} ${g.shortName} ${(g.alternateNames ?? []).join(' ')} wiki tier list reroll codes teams`.toLowerCase(),
      },
      {
        id: `hub:${g.slug}-tier`,
        category: 'Guide',
        title: `${g.name} Tier List (${wiki.units.length} ${g.unitPluralLabel})`,
        subtitle: `Top SSS & SS ${g.unitPluralLabel} Meta Rankings (${g.updatedAt})`,
        badge: g.shortName.toUpperCase(),
        href: `${base}/tier-list`,
        iconUrl: g.iconUrl,
        keywords: `${g.name} ${g.shortName} tier list best meta ranking sss ss`.toLowerCase(),
      },
      {
        id: `hub:${g.slug}-reroll`,
        category: 'Guide',
        title: `${g.name} Reroll Tier List & Gacha Guide`,
        subtitle: `Best starter targets, pity ceiling & pull priority`,
        badge: g.shortName.toUpperCase(),
        href: `${base}/reroll`,
        iconUrl: g.iconUrl,
        keywords: `${g.name} ${g.shortName} reroll gacha pity starter banner`.toLowerCase(),
      },
      {
        id: `hub:${g.slug}-teams`,
        category: 'Guide',
        title: `${g.name} Best Meta Teams`,
        subtitle: `${wiki.teams.length} Top Squad Formations & Synergies`,
        badge: g.shortName.toUpperCase(),
        href: `${base}/teams`,
        iconUrl: g.iconUrl,
        keywords: `${g.name} ${g.shortName} best teams party squads formation`.toLowerCase(),
      },
      {
        id: `hub:${g.slug}-codes`,
        category: 'Guide',
        title: `${g.name} Redeem & Invite Codes`,
        subtitle: `Active codes, rewards & step-by-step redemption`,
        badge: g.shortName.toUpperCase(),
        href: `${base}/codes`,
        iconUrl: g.iconUrl,
        keywords: `${g.name} ${g.shortName} codes redeem invite coupon promo`.toLowerCase(),
      }
    );

    for (const u of wiki.units) {
      items.push({
        id: `${g.slug}:unit:${u.slug}`,
        category: 'Savior',
        title: `${u.name} (${g.shortName})`,
        subtitle: `${u.tier} Tier · ${u.element} · ${u.role} — ${u.shortRole}`,
        badge: `${u.tier} TIER`,
        href: `${base}/characters/${u.slug}`,
        iconUrl: u.portraitUrl,
        keywords: `${u.name} ${g.name} ${g.shortName} ${u.element} ${u.role} ${u.shortRole} ${u.tier} build`.toLowerCase(),
      });
    }
  }

  return items;
}

export function queryGlobalSearchIndex(
  items: ReadonlyArray<GlobalSearchItem>,
  rawQuery: string,
  limit = 14
): GlobalSearchItem[] {
  const cleaned = rawQuery.trim().toLowerCase();
  if (!cleaned) {
    return items.slice(0, limit);
  }

  const tokens = cleaned.split(/\s+/).filter(Boolean);
  const scored: Array<{ item: GlobalSearchItem; score: number }> = [];

  for (const item of items) {
    const titleLower = item.title.toLowerCase();
    const subLower = item.subtitle.toLowerCase();
    const haystack = `${titleLower} ${subLower} ${item.keywords}`;

    let matchedAll = true;
    for (const token of tokens) {
      if (!haystack.includes(token)) {
        matchedAll = false;
        break;
      }
    }
    if (!matchedAll) continue;

    let score = 10;
    if (titleLower === cleaned) score += 120;
    else if (titleLower.startsWith(cleaned)) score += 80;
    else if (titleLower.includes(cleaned)) score += 45;

    if (item.category === 'Hub') score += 12;
    else if (item.category === 'Savior') score += 8;
    else if (item.category === 'Guide') score += 6;

    scored.push({ item, score });
  }

  scored.sort((a, b) => b.score - a.score || a.item.title.localeCompare(b.item.title));
  return scored.slice(0, limit).map((s) => s.item);
}
