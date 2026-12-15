# Ascalon.fun Project Rules (`AGENTS.md`)

Permanent engineering, content, asset, layout, responsiveness, and SEO rules for this workspace:

1. **Exact AppMedia Image & Asset Policy (Zero AI Slop)**:
   - Every banner, character icon, standing illustration, weapon/motive/disc/kibo icon, attribute/class/identity icon, and boss image MUST come directly from `appmedia.jp` (or verified official game artwork when a dedicated AppMedia wiki does not yet exist).
   - Never generate synthetic images, placeholder SVGs, or invented graphics. Only translate or remove embedded Japanese text inside official AppMedia banners/artwork when localization is required.
   - Delete unused orphan images and replace washed-out, blurry, watermarked, or mismatched cutouts with crisp official AppMedia assets.

2. **Strict Visual Parity in Small & Big Display Sizes**:
   - **Small grids & tier boards**: Use crisp `60×60px` / `55×55px` official square face icons (matching AppMedia tier & character tables), `50×50px` equipment/database icons, `40×40px` sidebar & gacha pickup icons, `1.9:1` graphic quick-menu cards, and `112×60px` sidebar thumbnails.
   - **Big character pages & banners**: Render hero banners (`block w-full h-auto`) and large standing illustrations (`object-contain`, never `object-cover` sliced) completely uncropped and sharp on both mobile and desktop.

3. **Canonical AppMedia Data, Names & English Translation**:
   - Mirror AppMedia's live character rosters, tiers (`SS`, `S`, `A`, `B`, `C`), weapons/motives, meta teams, gacha pity/rates, and redeem codes in natural, error-free English.
   - Double-check all localized character, weapon, item, skill, faction, and boss names against official English releases (e.g., Silver Palace: Cinderella, Gratia, Tinsley, Morgane, Cordelia, Susan, Feys, Skink; never leave stale beta aliases or wrong JP-to-EN pairings).
   - Never mention AppMedia or source attribution labels in public UI copy, and never ship Japanese/CJK characters in public-facing text.

4. **One Component Per Element — Zero Duplication**:
   - Use reusable micro-components (`src/components/micro/`) and shared macro views (`src/components/macro/`). Never duplicate UI cards, sections, links, or buttons on the same page.

5. **AppMedia Layout in Ascalon Dark Theme (Mobile-First, Then PC)**:
   - Design and verify **mobile (`390×844`) first** (`0px` horizontal overflow, readable `13.5–14px` body copy, swipeable/clean tab strips, full-width responsive tables/cards), scaling cleanly into AppMedia's **`1150px` 3-column desktop frame** (`245px` left menu + `565px` center column + `300px` right sidebar) with reserved zero-CLS ad spaces.
   - Use Ascalon.fun's modern dark obsidian/slate + sky-blue palette (`#080b12` canvas, `#06090f` chrome, `#101624` / `#111726` surfaces, `#232e47` hairlines, `#38bdf8` / `#60a5fa` links, `#fbbf24` accents). Never copy AppMedia's light-mode white/red styling.

6. **SEO & Verification**:
   - Keep `buildPageMetadata`, canonical URLs, JSON-LD graphs, `sitemap.xml`, `robots.ts`, `llms.txt`, and `feed.xml` accurate and synced with live character/guide counts.
   - Always pass `tsc --noEmit`, `vitest run`, clean `next build`, and desktop (`1280×800`) + mobile (`390×844`) browser QA before reporting completion. Never push or deploy without explicit user approval.
