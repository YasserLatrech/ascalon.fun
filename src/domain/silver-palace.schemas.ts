import { z } from 'zod';

/* ============================================================================
 * Silver Palace Domain Schemas & Entities (Pure Domain — Zero Framework Imports)
 * ============================================================================ */

export const SilverPalaceElementSchema = z.enum([
  'Gravitas',
  'Fulmen',
  'Ignis',
  'Glacies',
  'Radiatio',
  'Alba',
  'Ferrugo',
]);
export type SilverPalaceElement = z.infer<typeof SilverPalaceElementSchema>;

export const SilverPalaceRoleSchema = z.enum([
  'Striker DPS',
  'Resonance DPS',
  'Break Suppressor',
  'Combat Support',
  'Survival & Healing',
]);
export type SilverPalaceRole = z.infer<typeof SilverPalaceRoleSchema>;

export const SilverPalaceArchetypeSchema = z.enum([
  'Hero',
  'Outlaw',
  'Guardian',
  'Saviour',
  'Witness',
]);
export type SilverPalaceArchetype = z.infer<typeof SilverPalaceArchetypeSchema>;

export const SilverPalaceRaritySchema = z.enum(['5-Star', '4-Star']);
export type SilverPalaceRarity = z.infer<typeof SilverPalaceRaritySchema>;

export const SilverPalaceCbtTierSchema = z.enum([
  'Priority Target',
  'High Value',
  'Tactical Specialist',
]);
export type SilverPalaceCbtTier = z.infer<typeof SilverPalaceCbtTierSchema>;

export const SilverPalaceCharacterEntitySchema = z.object({
  slug: z
    .string()
    .trim()
    .min(2)
    .max(64)
    .regex(/^[a-z0-9-]+$/),
  name: z.string().trim().min(1).max(80),
  codenameOrTitle: z.string().trim().min(1).max(120),
  rarity: SilverPalaceRaritySchema,
  element: SilverPalaceElementSchema,
  role: SilverPalaceRoleSchema,
  archetype: SilverPalaceArchetypeSchema,
  faction: z.string().trim().min(2).max(100),
  cbtTier: SilverPalaceCbtTierSchema,
  summary: z.string().trim().min(20).max(500),
  combatLoop: z.string().trim().min(20).max(500),
  synergyPartners: z.array(z.string().trim().min(2).max(64)).min(1).max(6),
  acquisitionNote: z.string().trim().min(5).max(160),
  verifiedPhase: z.literal('CBT-Verified (Dichotomy & Retrace)'),
});
export type SilverPalaceCharacterEntity = z.infer<typeof SilverPalaceCharacterEntitySchema>;

export const SilverPalaceElementInfoSchema = z.object({
  key: SilverPalaceElementSchema,
  resonanceReaction: z.string().trim().min(2).max(120),
  effectSummary: z.string().trim().min(10).max(260),
  accentHex: z.string().regex(/^#[0-9a-fA-F]{6}$/),
});
export type SilverPalaceElementInfo = z.infer<typeof SilverPalaceElementInfoSchema>;

export const SilverPalaceRoleInfoSchema = z.object({
  key: SilverPalaceRoleSchema,
  combatFocus: z.string().trim().min(5).max(160),
  partyPriority: z.string().trim().min(10).max(260),
});
export type SilverPalaceRoleInfo = z.infer<typeof SilverPalaceRoleInfoSchema>;

export const SilverPalacePreRegTierSchema = z.object({
  id: z.string().trim().min(2).max(40),
  milestoneLabel: z.string().trim().min(2).max(80),
  rewardName: z.string().trim().min(2).max(120),
  rewardUsage: z.string().trim().min(5).max(200),
  achieved: z.boolean(),
  verifiedDate: z.string().trim().min(4).max(40),
});
export type SilverPalacePreRegTier = z.infer<typeof SilverPalacePreRegTierSchema>;

export const SilverPalaceMechanicSchema = z.object({
  slug: z.string().trim().min(2).max(64),
  category: z.enum(['Combat', 'Investigation', 'Traversal', 'Gacha & Economy']),
  title: z.string().trim().min(4).max(120),
  promptSignal: z.string().trim().min(2).max(80),
  summary: z.string().trim().min(20).max(420),
  tacticalNotes: z.array(z.string().trim().min(10).max(240)).min(2).max(6),
});
export type SilverPalaceMechanic = z.infer<typeof SilverPalaceMechanicSchema>;

export const SilverPalaceFactionSchema = z.object({
  id: z.string().trim().min(2).max(40),
  name: z.string().trim().min(2).max(100),
  stance: z.string().trim().min(4).max(80),
  summary: z.string().trim().min(20).max(360),
  notableCharacters: z.array(z.string().trim().min(2).max(80)).min(1).max(6),
});
export type SilverPalaceFaction = z.infer<typeof SilverPalaceFactionSchema>;

export const SilverPalaceSpecRequirementSchema = z.object({
  platform: z.enum(['PC Minimum', 'PC Recommended', 'iOS', 'Android', 'PlayStation 5']),
  os: z.string().trim().min(2).max(80),
  processor: z.string().trim().min(2).max(100),
  graphics: z.string().trim().min(2).max(100),
  memory: z.string().trim().min(2).max(60),
  storage: z.string().trim().min(2).max(80),
});
export type SilverPalaceSpecRequirement = z.infer<typeof SilverPalaceSpecRequirementSchema>;

export const SilverPalaceGameMetaSchema = z.object({
  slug: z.literal('silver-palace'),
  title: z.literal('Silver Palace'),
  subtitle: z.string().trim().min(10).max(160),
  developer: z.string().trim().min(2).max(80),
  publisher: z.string().trim().min(2).max(80),
  engine: z.string().trim().min(2).max(60),
  setting: z.string().trim().min(2).max(80),
  launchDateLabel: z.literal('December 14, 2026'),
  launchIso: z.literal('2026-12-14T00:00:00+09:00'),
  platforms: z.array(z.string().trim().min(2)).min(4),
  iconUrl: z.string().trim().min(5),
  heroBannerUrl: z.string().trim().min(5),
  combatBannerUrl: z.string().trim().min(5),
  investigationBannerUrl: z.string().trim().min(5),
  gachaSummary: z.object({
    bannerName: z.string().trim().min(3),
    pullCurrency: z.string().trim().min(3),
    baseFiveStarRate: z.string().trim().min(3),
    consolidatedFiveStarRate: z.string().trim().min(3),
    characterHardPity: z.string().trim().min(3),
    fourStarGuarantee: z.string().trim().min(3),
    motiveBannerPity: z.string().trim().min(3),
    disclaimer: z.string().trim().min(15),
  }),
});
export type SilverPalaceGameMeta = z.infer<typeof SilverPalaceGameMetaSchema>;

export const SilverPalaceWikiDatasetSchema = z.object({
  meta: SilverPalaceGameMetaSchema,
  elements: z.array(SilverPalaceElementInfoSchema).length(7),
  roles: z.array(SilverPalaceRoleInfoSchema).length(5),
  characters: z.array(SilverPalaceCharacterEntitySchema).min(14),
  preRegTiers: z.array(SilverPalacePreRegTierSchema).min(5),
  mechanics: z.array(SilverPalaceMechanicSchema).min(6),
  factions: z.array(SilverPalaceFactionSchema).min(4),
  systemSpecs: z.array(SilverPalaceSpecRequirementSchema).length(5),
});
export type SilverPalaceWikiDataset = z.infer<typeof SilverPalaceWikiDatasetSchema>;

export type SilverPalaceNavKey =
  | 'overview'
  | 'characters'
  | 'combat'
  | 'reroll';
