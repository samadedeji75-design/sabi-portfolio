# Build Plan: SABi!

This plan turns the specs into an exact build sequence. It is written so a human developer or an AI coding tool can follow it without guessing. If this file and another doc disagree, stop and ask the owner (see Appendix C).

Read first, in order: `README.md`, `AI-INSTRUCTIONS.md`, `PRD.md`, `UI-SPEC.md`, `TECH-SPEC.md`, `CONTENT-GUIDE.md`.

## 0. How to execute this plan

1. Do phases in order. Do not start a phase until the previous phase's **Gate** passes.
2. One phase per working session or pull request. Each phase must leave the site buildable and deployable.
3. Inside a phase, do the steps in order. Each step names the exact files it creates or changes.
4. After the last step, run every check in the phase's **Gate**. A gate item that cannot be run must be reported as "not verified", never as passed.
5. Do not add features, files or dependencies that the phase does not list. If something seems missing, ask.
6. Placeholders stay placeholders until Phase 8. Never invent client names, quotes, statistics or copy. Use `{{TOKENS}}`.
7. Finish each phase with a report in this format:
   - Changed: files created or edited
   - Gate results: each check, pass or fail or not verified
   - Open questions: anything the owner must decide

### 0.1 Global rules (apply to every phase)

These come from `AI-INSTRUCTIONS.md` and are repeated because they are the most common sources of mistakes.

- Brand name is exactly `SABi!`. Never `Sabi`, `SABI`, `sabi!`. (URLs, slugs and package names may be lowercase `sabi`.)
- No em dashes or en dashes anywhere (copy, code comments, docs, commit messages). Use commas, periods, or a plain hyphen.
- One red only: `--red: #FF2A00`. The only other red is `--red-deep: #B30000`, used for the Statement background.
- Mobile first. Base CSS targets 320px. Add `min-width` queries only.
- Tokens only. No hardcoded colors, spacing or font names in components. Use the variables from `src/styles/tokens.css`.
- Square corners. No gradients, no soft shadows, no glass. Hard offset shadows only.
- Animate only `transform` and `opacity`. Wrap motion in `@media (prefers-reduced-motion: no-preference)`.
- Every interactive element: 48px minimum tap target and a visible `:focus-visible` style.
- Every `<img>`: `width`, `height`, `alt` (empty string if decorative), `loading="lazy"` except the hero image.
- Decorative SVGs and script notes: `aria-hidden="true"`.
- No new dependencies unless a phase lists them. Banned: React, jQuery, GSAP, Tailwind, Bootstrap, carousel and animation libraries, icon packs.
- JavaScript only for the mobile menu (Phase 2) and the optional category filter (Phase 6).
- Components stay under 120 lines. Split if longer.
- Class names are plain kebab-case.

### 0.2 Reference constants

Use these exact values everywhere.

| Constant | Value |
|---|---|
| Routes | `/`, `/work`, `/work/[slug]`, `/about`, `/contact`, `/404` |
| Breakpoints (min-width) | `480px`, `640px`, `1024px` |
| Grid columns | under 640px: 2, 640 to 1023px: 3, 1024px and up: 4 |
| Header height | 56px |
| Tap target | 48px |
| Test widths | 320, 390, 768, 1280 |
| Mark tile interval | `site.gridMarkEvery` = 5 (tile positions 5, 10, 15 and so on, counting from 1) |
| Node | 20 LTS or newer |
| Astro | 5.x |

### 0.3 Component contracts

Build components with exactly these props. Optional props end with `?`.

| Component | Props | Notes |
|---|---|---|
| `Base` (layout) | `title`, `description`, `image?` (absolute or root-relative path), `path` (for canonical), `type?` ("website" or "article") | Wraps head, `SvgFilters`, `GrainOverlay`, skip link, `Header`, `<main id="main">`, `Footer` |
| `Header` | none | Reads `site` and nav from `src/data/site.ts` |
| `MobileMenu` | `links`, `whatsapp`, `email`, `socials` | Hidden at 1024px and up |
| `Button` | `href`, `variant?` ("red" default, "paper", "black"), `external?` | Slot is the label |
| `Hero` | `words` (string[]), `image?` (ImageMetadata), `note`, `label` | If no `image`, render `Placeholder` |
| `Marquee` | `words` (string[]) | Duplicates the list once for a seamless loop |
| `WorkGrid` | `tiles` (Tile[]) | Renders the grid and the filler tiles |
| `WorkTile` | `tile` (Tile) | See Tile type below |
| `Statement` | none | Text comes through the slot |
| `ServiceBlock` | `title`, `text` | |
| `ContactBlock` | `heading?` (default "Let's talk.") | Reads contact data from `site` |
| `MetaLabel` | `text`, `rule?` (boolean) | |
| `ScriptNote` | `text`, `rotate?` (number, degrees from -6 to 6), `decorative?` (default true) | |
| `Placeholder` | `ratio` ("1:1", "4:5", "16:9"), `tone?` ("gray" default, "red", "black"), `label?` | Always `aria-hidden="true"` |
| `GrainOverlay` | none | |
| `SvgFilters` | none | Defines `#distress` |
| `Star4`, `Star8`, `Bolt`, `Runner`, `Scribble` | `size?`, `color?` ("red", "paper", "black") | Inline SVG, `aria-hidden="true"` |

Tile type (in `src/lib/tiles.ts`):

```ts
export type Tile =
  | { kind: "project"; slug: string; title: string; number: string; tile: "photo" | "type" | "red" | "mark"; cover?: ImageMetadata; coverAlt: string; category: string; index: number }
  | { kind: "mark"; mark: "Star4" | "Star8" | "Bolt" | "Runner" | "Scribble" }
  | { kind: "filler"; tone: "red" | "black"; showAt: Array<2 | 3 | 4> };
```

---

## Phase 0: Repository and tooling

**Goal:** An empty Astro site builds and deploys.

**Steps**
1. Create the GitHub repo `sabi-portfolio`. Clone it.
2. Scaffold: `npm create astro@latest . -- --template minimal --typescript strict --no-install --no-git`. Then `npm install`.
3. Install the one allowed integration: `npx astro add sitemap`. Accept the prompts.
4. Create `docs/` and copy the six spec files in (`README.md` as `docs/README.md`, plus the other five).
5. Copy `AI-INSTRUCTIONS.md` to the repo root as `AGENTS.md`. Also copy it as `CLAUDE.md`.
6. Create the folder structure from `TECH-SPEC.md` section 2 with empty files or `.gitkeep`. Do not create files for later phases yet except empty folders.
7. In `astro.config.mjs` set `site: "https://{{DOMAIN}}"` temporarily as `https://example.pages.dev`, `output: "static"`, and the sitemap integration. Add a TODO comment to replace it in Phase 9.
8. Add `public/robots.txt`:
   ```
   User-agent: *
   Allow: /
   Sitemap: https://example.pages.dev/sitemap-index.xml
   ```
9. Add `.gitignore` (node_modules, dist, .astro, .env, .DS_Store).
10. Add a minimal `src/pages/index.astro` that renders `<h1>SABi!</h1>`.
11. Connect the repo to Cloudflare Pages: framework preset Astro, build command `npm run build`, output `dist`, env var `NODE_VERSION=20`.

**Gate**
- [ ] `npm run build` exits 0
- [ ] `dist/index.html` exists
- [ ] A `*.pages.dev` URL shows the page
- [ ] `AGENTS.md` exists at the repo root
- [ ] `package.json` dependencies are only `astro` and `@astrojs/sitemap`

**Commit:** `Phase 0: scaffold Astro, sitemap, docs, deploy`

---

## Phase 1: Foundations (tokens, fonts, base styles, layout shell)

**Goal:** A black page with correct fonts, grain, filters, skip link and the site config, ready for components.

**Steps**
1. **Site config.** Create `src/data/site.ts` exactly as in `TECH-SPEC.md` section 3. Add a `nav` array: `[{ label: "Work", href: "/work" }, { label: "About", href: "/about" }, { label: "Contact", href: "/contact" }]`. Add `heroWords: ["Design", "that", "hits"]` as placeholder hero words (the owner may change them in Phase 8).
2. **Tokens.** Create `src/styles/tokens.css` with the `:root` block from `UI-SPEC.md` section 1, unchanged.
3. **Fonts (self-hosted).**
   - Dev-install: `npm i -D @fontsource/anton @fontsource/reenie-beanie @fontsource-variable/bricolage-grotesque`. Reason: to obtain Latin-subset woff2 files. They are copied out and the packages are then removed, so they are not runtime dependencies.
   - List the files with `ls node_modules/@fontsource/anton/files | grep latin`. Copy these three into `public/fonts/`:
     - `anton-latin-400-normal.woff2`
     - `reenie-beanie-latin-400-normal.woff2`
     - the Bricolage Grotesque Latin variable weight file (the name contains `latin-wght-normal`; if several variants exist, take the `wght` one without extra axes)
   - Run `npm rm @fontsource/anton @fontsource/reenie-beanie @fontsource-variable/bricolage-grotesque`.
   - In `src/styles/base.css` add three `@font-face` rules pointing at `/fonts/...woff2`, each with `font-display: swap`. Bricolage uses `font-weight: 200 800`.
   - Add `size-adjust`, `ascent-override` and `descent-override` fallback faces only if the font swap causes layout shift above CLS 0.05 in Phase 7. Do not add them now.
   - Total of the three files must be under 120KB. Check with `ls -l public/fonts`.
4. **Base CSS.** Create `src/styles/base.css` containing, in this order:
   - fonts (step 3)
   - a small reset: `box-sizing: border-box`, margin 0, `img, svg { display: block; max-width: 100%; height: auto }`, `button { font: inherit }`
   - `html { background: var(--black); color: var(--paper); -webkit-text-size-adjust: 100% }`
   - `body { font: 400 var(--fs-body)/1.5 var(--font-body); min-height: 100vh; overflow-x: hidden }`
   - heading styles: `h1, h2` use `--font-condensed`, uppercase, `line-height: .86`, `letter-spacing: -0.01em`
   - `.container { max-width: var(--max); margin-inline: auto; padding-inline: var(--gutter) }` with safe-area padding using `max(var(--gutter), env(safe-area-inset-left))`
   - `:focus-visible { outline: 3px solid var(--paper); outline-offset: 3px }`
   - `.skip-link`: visually hidden until focused, then fixed top-left, red background, black text
   - `.visually-hidden` utility
   - `p { max-width: 60ch }`
5. **Textures.** Create `src/styles/textures.css`:
   - `.halftone` class: `background-image: radial-gradient(circle, rgba(0,0,0,.35) 1px, transparent 1.5px); background-size: 6px 6px`
   - `.distress { filter: url(#distress) }` wrapped in `@media (min-width: 480px)` (see `UI-SPEC.md` section 5)
   - `.grain` fixed overlay styles (used by `GrainOverlay`)
6. **Grain image.** Create `public/grain.webp`, a 256x256 tileable noise tile under 15KB. Generate it with a short Python script using Pillow (random gray noise, low contrast, saved as WebP at quality 30 to 40). If it exceeds 15KB, lower quality or use 192x192. Keep the script in `scripts/make-grain.py`.
7. **Components.** Create:
   - `GrainOverlay.astro`: a `div.grain` with `position: fixed; inset: 0; background: url(/grain.webp); opacity: .15; pointer-events: none; z-index: 50`, `aria-hidden="true"`.
   - `SvgFilters.astro`: the hidden `<svg width="0" height="0" aria-hidden="true">` with the `#distress` filter from `UI-SPEC.md` section 5.
8. **Base layout.** Create `src/layouts/Base.astro` with props from section 0.3. It must output:
   - `<html lang="en">`
   - `<meta charset>`, `<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">`
   - `<title>` as `${title} | ${site.name}` (on the home page the title is `SABi! | {tagline}` via the page passing it)
   - meta description, canonical (`new URL(path, site.url)`), favicon link
   - `<link rel="preload" href="/fonts/anton-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>`
   - imports of the three CSS files in the order tokens, base, textures
   - body: skip link (`<a class="skip-link" href="#main">Skip to content</a>`), `SvgFilters`, `GrainOverlay`, a header slot placeholder, `<main id="main"><slot /></main>`, footer slot placeholder
   - Open Graph and Twitter tags are added in Phase 7, leave a comment marker `<!-- seo: phase 7 -->`
9. **Favicon.** Create `public/favicon.svg`: a red square with a black `S!` or a simple star. Original artwork only.
10. Update `src/pages/index.astro` to use `Base` and show an `<h1>` in Anton to prove the fonts load.

**Gate**
- [ ] `npm run build` exits 0
- [ ] Page is black with visible grain, Anton heading, Bricolage body text at 320px and 1280px
- [ ] `public/fonts` total under 120KB, `grain.webp` under 15KB
- [ ] Tab key shows the skip link, Enter jumps to `#main`
- [ ] No horizontal scroll at 320px
- [ ] No hardcoded colors in `.astro` files (`grep -rnE "#[0-9a-fA-F]{3,6}" src --include=*.astro` returns nothing)

**Commit:** `Phase 1: tokens, fonts, base styles, layout shell, site config`

---

## Phase 2: Header, mobile menu, hero, marquee

**Goal:** The top of the home page is complete and responsive.

**Steps**
1. **Placeholder component first** (it is used everywhere). Create `Placeholder.astro` per `CONTENT-GUIDE.md` section 1: gray `#8A8A8A` via `--gray` (or red or black by `tone`), grain visible through the overlay, a large faint crossed-box X drawn with CSS borders or inline SVG, and a small meta label like `IMG 4:5`. Use `aspect-ratio` from the `ratio` prop (convert "4:5" to `4 / 5`). `aria-hidden="true"`.
2. **Button.** Create `Button.astro` using the exact `.btn` CSS from `UI-SPEC.md` section 8. Variants only change background, text color and shadow color using tokens: red (red bg, black text, paper shadow), paper (paper bg, black text, red shadow), black (black bg, paper text, red shadow). Render `<a>`. If `external`, add `rel="noopener"` and `target="_blank"`.
3. **MetaLabel and ScriptNote.** Create both. `MetaLabel`: 13px, uppercase, letter-spacing .06em, gray or paper, optional thin rule line after the text. `ScriptNote`: Reenie Beanie, `--fs-script`, rotated by `rotate` degrees, `aria-hidden="true"` when `decorative`.
4. **Header.** Create `Header.astro`: sticky top, black, 56px tall, `z-index: 40`. Left: wordmark `SABi!` in Anton linking to `/`. Right: nav links (visible at 1024px and up only), then a `Button` "Hire me" linking to `site.whatsapp`, then the hamburger button (visible below 1024px only).
5. **Mobile menu.** Create `MobileMenu.astro` per `UI-SPEC.md` section 10.1:
   - Markup: `<button id="menu-toggle" aria-label="Menu" aria-expanded="false" aria-controls="mobile-menu">` containing an inline SVG with three bars and a hidden X state. Then `<div id="mobile-menu" hidden>` with the nav links as large Anton links, a `Button` "WhatsApp me", a `Button` "Email me" (paper variant, `mailto:`), and the socials as `MetaLabel`-styled links.
   - Script (inline `<script>`, plain TypeScript, about 30 lines): on toggle click, flip `aria-expanded` and the `hidden` attribute; on open, set `document.body.style.overflow = "hidden"` and focus the first link; on close, restore overflow and return focus to the toggle; close on `Escape`; close when any link inside is clicked; close when `window.matchMedia("(min-width: 1024px)")` matches; trap focus by looping Tab and Shift+Tab inside the panel.
   - No-JS fallback: wrap the script behavior so that without JS the toggle is hidden and the panel is shown as a normal wrapped row of links under the header. Do this with a `no-js` class on `<html>` that the script removes on load.
   - Panel fade uses `opacity` only, inside `prefers-reduced-motion: no-preference`.
6. **Hero.** Create `Hero.astro`:
   - Full-bleed section. Stack each word of `words` as a block in `--font-condensed`, `--fs-hero`, `line-height: .86`, red or paper (alternate), `class="distress"`.
   - Behind the words: the image (or `Placeholder` ratio "4:5" on mobile, "16:9" on desktop via two sources or CSS) with `filter: grayscale(1) contrast(1.15)`. Hero type overlaps the image using `z-index` and `mix-blend-mode`.
   - Top right: `MetaLabel` with `label`, red. Beside it: `ScriptNote` with `note`.
   - A thin semi-transparent CSS crease line across the hero (paper crease from `UI-SPEC.md` section 5).
   - Bottom: a small scroll cue ("Scroll") with a CSS arrow, decorative.
   - Slam-in animation: each word starts at `transform: translateY(40px); opacity: 0`, animates to rest over 400ms with `--ease-slam`, stagger 60ms by `animation-delay`. Only inside `prefers-reduced-motion: no-preference`. Without it, words are visible immediately.
   - If an image is used it gets `loading="eager"` and `fetchpriority="high"`. A `Placeholder` needs neither.
   - Exactly one `<h1>` on the page. The words together form the h1 text (each word in a `<span>` inside one `<h1>`).
7. **Marquee.** Create `Marquee.astro`: black band, red Anton text at roughly `--fs-h3` to `--fs-h2`, words separated by a star glyph or ` / `. Render the word list twice inside one track and animate `transform: translateX(0)` to `translateX(-50%)` linearly, infinite, about 25s. Under reduced motion the animation is off and the band wraps or scrolls natively. The duplicate list is `aria-hidden="true"`.
8. **Wire up.** Update `Base.astro` to include `Header`. Update `index.astro` to render `Hero` (words from `site.heroWords`, label `SABi! DESIGN STUDIO`, note text `{{HERO_NOTE}}`) then `Marquee` (words from `site.marquee`).

**Gate**
- [ ] Hero fills the width at 320px and 1280px, words do not overflow or cause horizontal scroll
- [ ] Hamburger opens and closes by tap, Escape and link press; focus moves in and returns; Tab stays inside the open panel
- [ ] With JS disabled, nav links still show as a row and nothing is broken
- [ ] Hamburger hidden and inline nav shown at 1024px and up
- [ ] "Hire me" opens `site.whatsapp` (placeholder URL is fine, the href must be wired)
- [ ] Under `prefers-reduced-motion: reduce` (emulate in DevTools): no slam, no marquee motion, no menu fade
- [ ] Exactly one `h1`
- [ ] JS on the page under 20KB gzipped (it will be about 1KB)
- [ ] LCP under 2.5s with Lighthouse mobile throttling (record the number)

**Commit:** `Phase 2: header, mobile menu, hero, marquee`

---

## Phase 3: Content schema, marks and work grid

**Goal:** The collage grid renders from content files and looks finished with placeholders.

**Steps**
1. **Collection config.** Create `src/content.config.ts` (Astro 5 location) with the schema from `TECH-SPEC.md` section 4, using the `glob` loader:
   ```ts
   import { defineCollection, z } from "astro:content";
   import { glob } from "astro/loaders";

   const projects = defineCollection({
     loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
     schema: ({ image }) => z.object({ /* fields exactly as in TECH-SPEC.md section 4 */ }),
   });
   export const collections = { projects };
   ```
   Entries are identified by `entry.id` (the file name without `.md`), which is the slug. Render bodies with `import { render } from "astro:content"` and `const { Content } = await render(entry)`.
2. **Eight placeholder projects.** Create `src/content/projects/project-01.md` to `project-08.md` from the template in `CONTENT-GUIDE.md` section 2. Rules:
   - `title: "Project 01"` and so on, `number: "01"` and so on, `year: 2026`
   - Spread categories across Branding, Packaging, Mascots, Flyers, Social, Album art
   - `tile`: cycle `photo`, `type`, `red`, `photo`, `mark`, `photo`, `type`, `red`
   - `summary: "{{ONE_LINE_SUMMARY}}"`
   - `featured: true` for all 8, `order` 1 to 8, `draft: true` is NOT set (they must render)
   - Leave `cover` and `gallery` out entirely so `Placeholder` renders
   - Body: the four headings from the template with `{{...}}` tokens as text
3. **Marks.** Create `src/components/marks/Star4.astro`, `Star8.astro`, `Bolt.astro`, `Runner.astro`, `Scribble.astro`. All original inline SVG, props `size?` and `color?`, `aria-hidden="true"`, `fill="currentColor"` or stroke only for `Bolt` and `Scribble`. Rough edges are drawn into the path, not done with filters. `Runner` is an original spiky-head running figure, not a copy of any reference.
4. **Tile builder.** Create `src/lib/tiles.ts` with:
   - `sortProjects(entries)`: filter out `draft` when `import.meta.env.PROD`, sort by `order` ascending then `year` descending
   - `buildTiles(entries, markEvery)`: returns `Tile[]`
     1. Convert each project to a `kind: "project"` tile.
     2. Walk the list and insert a `kind: "mark"` tile so that every position that is a multiple of `markEvery` (1-indexed, counting marks) is a mark. Cycle the mark names `Star4, Runner, Star8, Bolt, Scribble`.
     3. Compute filler tiles so the last row is complete at every column count. For each `c` in 2, 3, 4: `n = (c - total % c) % c`. Create up to 3 filler tiles; filler `i` (starting at 1) has `showAt` containing every `c` where `i <= n_c`. Alternate filler tone red and black. Fillers have no link and `aria-hidden="true"`.
5. **WorkTile.** Create `WorkTile.astro`, square (`aspect-ratio: 1`), no gap, no border radius:
   - `photo`: image (or `Placeholder` ratio "1:1") with grayscale filter, a solid black strip at the bottom left with the project title in Anton (always visible), and a red overlay `::after` that fades in on `:hover` and `:focus-visible` (opacity, `mix-blend-mode: multiply`).
   - `type`: black or paper tile, giant first word of the title in Anton.
   - `red`: solid red with `.halftone` and the project number in Anton, black text.
   - `mark`: tile with a mark graphic plus the project title as a small `MetaLabel`.
   - Project tiles are `<a href="/work/{slug}">` with a visible focus ring (3px paper outline, offset -3px). Accessible name is the project title.
   - `kind: "mark"` and `kind: "filler"` tiles render a non-link `div`, `aria-hidden="true"`.
6. **WorkGrid.** Create `WorkGrid.astro`: CSS grid, `gap: 0`, 2 columns by default, 3 at `min-width: 640px`, 4 at `min-width: 1024px`. Filler tiles are `display: none` by default. Show `showAt` includes 2 below 640px, 3 from 640px, 4 from 1024px (use classes `f-c2`, `f-c3`, `f-c4` and media queries). The grid breaks out edge to edge (no container padding).
7. **Home integration.** In `index.astro`, after `Marquee`, add a section with the heading `Selected work` (Anton, `h2`) and `WorkGrid` using featured, non-draft projects. Add a `Button` "See the work" linking to `/work` under the grid.

**Gate**
- [ ] `npm run build` exits 0 with 8 projects and no schema errors
- [ ] 2, 3 and 4 columns at the right breakpoints, zero gap, tiles square
- [ ] Last row is full at 2, 3 and 4 columns (no empty cells)
- [ ] Mark tiles sit at positions 5 and 10 and are not links
- [ ] Tile titles visible without hover on a 390px viewport
- [ ] Tiles are keyboard focusable with a visible ring, red overlay appears on focus
- [ ] Grid looks like a finished collage with placeholders only
- [ ] No more than 2 decorative marks visible per screen (check at 390px and 1280px; reduce `markEvery` effect or tile mark size if violated, and ask the owner before changing the interval)

**Commit:** `Phase 3: content schema, placeholder projects, marks, work grid`

---

## Phase 4: Remaining home sections and footer

**Goal:** The full home page matches `UI-SPEC.md` section 7.1.

**Steps**
1. **Statement.** `Statement.astro`: full-bleed `--red-deep` block, one huge sentence in paper, Bricolage 800, `--fs-h2`, line-height .92, `class="distress"`. Slot content on the home page: `{{STATEMENT}}`. Add one `Star4` and one `ScriptNote` (so the screen has 2 decorative items). Text is paper on deep red at large size only.
2. **ServiceBlock.** `ServiceBlock.astro`: title (Bricolage 800, `--fs-h3`), one-line text, `Scribble` underline. Black text. No numbers.
3. **Services section.** Paper background, three `ServiceBlock`s from `site.services`. One column on mobile, three columns from 640px.
4. **About teaser.** Paper or black section: cropped portrait `Placeholder` (ratio "4:5"), two lines of copy `{{ABOUT_TEASER}}`, link "More about me" to `/about`. Stacked on mobile, two columns from 640px.
5. **ContactBlock.** `ContactBlock.astro`: full-bleed red, centered, huge `Let's talk.` in Anton (black), `Button` black "WhatsApp me" and paper "Email me". Centered alignment is allowed here.
6. **Footer.** `Footer.astro`: black, meta row `SABi! / {year} / Lagos` (year from `new Date().getFullYear()` at build), links to Work, About, Contact, and social links from `site.socials`. Include the WhatsApp and email buttons or links. Add `Footer` to `Base.astro`. Add `ContactBlock` above the footer on every page via `Base.astro`, except `/contact` and `/404` which place it themselves.
7. Assemble `index.astro` in this order: Hero, Marquee, Work grid, Statement, Services, About teaser, ContactBlock, Footer.

**Gate**
- [ ] Section order matches `UI-SPEC.md` section 7.1
- [ ] Contrast per `UI-SPEC.md` section 2: body text on red is black, paper text on red only at 24px or larger
- [ ] At 320px, 390px, 768px, 1280px: no horizontal scroll, no overlapping text
- [ ] Home total weight (Network tab, after scrolling) under 1.5MB; JS under 20KB gzipped; CSS under 30KB gzipped
- [ ] Every link and button has a visible focus style and a 48px target

**Commit:** `Phase 4: statement, services, about teaser, contact, footer`

---

## Phase 5: Case study template

**Goal:** Every project has a working page.

**Steps**
1. Create `src/layouts/Project.astro` and `src/pages/work/[slug].astro`.
2. `[slug].astro`: `getStaticPaths` returns one path per non-draft entry (in production) with `params: { slug: entry.id }` and `props: { entry, next }`. `next` is the following entry in `sortProjects` order, wrapping to the first.
3. `Project.astro` renders, in order:
   1. `MetaLabel` strip: `PROJECT {number} / {year} / {category}`
   2. Cover, full-bleed: image if `cover` exists (`loading="eager"`, `fetchpriority="high"`, `alt` from `coverAlt`), otherwise `Placeholder` (ratio "4:5" on mobile, "16:9" from 1024px)
   3. `h1` title in Anton and the `summary` in body text
   4. Facts row: Client, Role, Tools, Year. Skip any fact that is absent. Never print a `{{...}}` token as a label.
   5. Body from `<Content />`, with the markdown headings styled (the sections are The brief, The process, The final, The result)
   6. Gallery: each image with `alt`, `loading="lazy"`; if the gallery is empty, show two `Placeholder`s
   7. Quote block (only if `quote` exists): chunky Bricolage 800, large, `by` in `MetaLabel`
   8. Next project block: full-bleed red, "Next project" label, next title in Anton as a link, and a `Button` "Hire me"
4. Images use `astro:assets` `<Image>` with `sizes` per `TECH-SPEC.md` section 6 or a full-width `sizes="100vw"` for case study images.
5. Case study text blocks stay within `max-width: 60ch`; images may be wider.

**Gate**
- [ ] 8 pages built at `/work/project-01` to `/work/project-08`
- [ ] Next link wraps from project 08 back to project 01
- [ ] Page works with a very long title and a very short one (test by editing a file, then revert)
- [ ] Page works with no cover, no gallery, no quote, no client
- [ ] One `h1`, logical heading order
- [ ] No layout shift when the image placeholder is replaced by a real image of a different size (test with one real image, then remove it)

**Commit:** `Phase 5: case study layout and pages`

---

## Phase 6: Work, About, Contact, 404

**Goal:** All routes exist and are linked.

**Steps**
1. **`/work`** (`src/pages/work/index.astro`): `h1` "Work", `WorkGrid` with all non-draft projects. Category filter is optional (F8, Should): if built, render real links first (`/work?category=` is not static, so instead render filter buttons with `data-category` attributes), then add a small inline script that hides tiles by category. Without JS all tiles show. Keep it under 1KB gzipped. Skip the filter if it adds complexity, and say so in the report.
2. **`/about`**: portrait `Placeholder` (4:5), `{{BIO}}`, a three-step "How I work" list (`{{STEP_1}}`, `{{STEP_2}}`, `{{STEP_3}}`), a tools list (Photoshop, Illustrator, Figma as placeholder chips marked `{{TOOLS}}` for the owner to confirm), then `ContactBlock`.
3. **`/contact`**: `h1` "Contact", short line `{{CONTACT_INTRO}}`, large WhatsApp and email buttons, social links, location. `ContactBlock` is not repeated here.
4. **`/404`** (`src/pages/404.astro`): centered, huge Anton "Lost." or `{{404_HEADING}}`, a line of copy, a `Button` "Go home". Cloudflare Pages serves `404.html` automatically.
5. Confirm every route is linked from the header, mobile menu, footer or in-page links.

**Gate**
- [ ] All six routes return 200 in `npm run preview` (404 returns the custom page for an unknown URL)
- [ ] Every route reachable from header or menu or footer
- [ ] `/work` shows all 8 projects with a complete last row
- [ ] If the filter exists: works with JS on, shows all tiles with JS off
- [ ] 404 is on brand and links home

**Commit:** `Phase 6: work, about, contact, 404`

---

## Phase 7: SEO, sharing, accessibility, performance

**Goal:** Pass every quality budget on the real build.

**Steps**
1. **Meta.** In `Base.astro` (replacing the phase 7 marker): Open Graph (`og:title`, `og:description`, `og:type`, `og:url`, `og:image`, `og:site_name`) and Twitter card (`summary_large_image`). Image URLs must be absolute (`new URL(image, site.url)`). Default image `/og-default.jpg`.
2. **OG default image.** Create `public/og-default.jpg` at exactly 1200x630, under 200KB, original artwork (red, black, paper, `SABi!` in Anton). Project pages pass their cover through `image` when one exists, otherwise the default.
3. **JSON-LD.** Home: `Organization` (name, url, sameAs from socials, address locality Lagos). Project pages: `CreativeWork` (name, description, dateCreated, creator). Emit through `<script type="application/ld+json">` only on those pages. Skip any property whose value is still a `{{` token.
4. **Sitemap and robots.** Confirm `dist/sitemap-index.xml` exists, the `robots.txt` sitemap URL matches `site.url`, and the 404 page is not in the sitemap.
5. **Accessibility pass** against `TECH-SPEC.md` section 9 and `UI-SPEC.md` section 2. Fix each failure. Minimum: skip link works, focus visible everywhere, alt text meaningful or empty, heading order, tap targets 48px, reduced motion respected, menu focus management.
6. **Performance pass** against `TECH-SPEC.md` section 7. Run Lighthouse (Appendix A) on home, `/work` and one case study. For each failing budget list the top 3 offenders and fix them without changing the visual design.
7. **Distress filter decision.** Test the hero and Statement on a real low-end Android phone. If scrolling stays smooth under 480px, remove the `min-width: 480px` guard from `.distress`. If not, leave it as is.
8. **Preview check.** Paste the deployed preview URL into WhatsApp and X (or use a card validator) and confirm title, description and image show.

**Gate**
- [ ] Lighthouse mobile 90+ in all four categories on home, `/work` and one case study
- [ ] LCP under 2.5s, CLS under 0.05
- [ ] JS home under 20KB gzipped, CSS home under 30KB gzipped, fonts under 120KB, above-the-fold weight under 300KB
- [ ] Every page has a unique title and description and a canonical URL
- [ ] Link preview works in WhatsApp and X
- [ ] Keyboard-only walkthrough of home, one case study and the mobile menu works

**Commit:** `Phase 7: SEO, sharing, accessibility, performance`

---

## Phase 8: Real content

**Goal:** No tokens left in the built site. Content swaps do not change code.

**Steps**
1. Fill `src/data/site.ts`: tagline, domain, email, WhatsApp URL (`https://wa.me/<number>` with digits only and country code, for Nigeria starts `234`), socials, service texts, hero words.
2. Replace remaining tokens listed in `CONTENT-GUIDE.md` section 1 and the tokens added in this plan (`{{HERO_NOTE}}`, `{{STATEMENT}}`, `{{ABOUT_TEASER}}`, `{{BIO}}`, `{{STEP_n}}`, `{{CONTACT_INTRO}}`, `{{404_HEADING}}`, `{{TOOLS}}`).
3. Add real projects one at a time using `CONTENT-GUIDE.md` section 3. Confirm client permission first. Label self-initiated work `Concept` in the summary. Case study copy is 120 to 250 words. Images: tile images under 60KB, case study images under 200KB, hero under 150KB.
4. Add the real hero image, about portrait and bio. Delete placeholder projects as real ones replace them (keep at least 8 live tiles).
5. Add a build-time check: a script or integration that scans `dist/` for `{{` and prints a warning (in the placeholder phase) or fails the build (set a flag `FAIL_ON_TOKENS=true` for production).
6. Re-run Lighthouse after the swap.

**Gate**
- [ ] `grep -r "{{" dist` returns nothing
- [ ] Every image is under its size budget
- [ ] Lighthouse mobile still 90+ on home, `/work`, one case study
- [ ] Every project has written client permission on file (owner confirms)
- [ ] Asset checklist in `CONTENT-GUIDE.md` section 7 is fully ticked

**Commit:** `Phase 8: real content`

---

## Phase 9: Launch

**Goal:** Live on the real domain and tested on real phones.

**Steps**
1. Set `site` in `astro.config.mjs` and `robots.txt` to the real domain. Rebuild.
2. In Cloudflare Pages add the custom domain, enable HTTPS and "Always use HTTPS".
3. Optional: enable Cloudflare Web Analytics (no cookies, page views only).
4. Test on at least 3 real phones, including one low-end Android, on mobile data: load time, menu, WhatsApp and email buttons, link preview.
5. Share the link in WhatsApp status and the Instagram and X bios.

**Gate**
- [ ] Site live on the custom domain over HTTPS
- [ ] "Hire me" opens WhatsApp to the right number; email button opens a draft to the right address
- [ ] Sitemap URL in `robots.txt` resolves
- [ ] The three-phone test passes with no layout breaks

---

## After launch

- Add one project per month and rerun Lighthouse each time.
- Backlog: Decap or Sveltia CMS, PDF portfolio, view transitions, category filter if skipped.

---

## Appendix A: Verification commands

```
npm run build && npm run preview          # preview at http://localhost:4321

# Lighthouse mobile (needs Chrome installed; run against the preview server)
npx lighthouse http://localhost:4321/ --form-factor=mobile --only-categories=performance,accessibility,best-practices,seo --output=json --output-path=./lh-home.json --chrome-flags="--headless"

# Size checks
ls -l public/fonts public/grain.webp public/og-default.jpg
gzip -c dist/_astro/*.js | wc -c          # JS gzipped total (run per file if several)
gzip -c dist/_astro/*.css | wc -c         # CSS gzipped total

# Rule checks (each should print nothing)
grep -rnP "\x{2014}|\x{2013}" src docs AGENTS.md
grep -rnE "\b(Sabi|SABI|sabi)!" src
grep -rnE "#[0-9a-fA-F]{3,8}\b" src --include=*.astro
grep -rn "!important" src
grep -rn "{{" dist                         # only for Phase 8 and later
```

If Lighthouse cannot run in your environment, report it as "not verified". Do not estimate scores.

## Appendix B: Folder structure at the end of Phase 6

```
sabi-portfolio/
  AGENTS.md
  CLAUDE.md
  astro.config.mjs
  package.json
  docs/ (six spec files)
  scripts/make-grain.py
  public/ favicon.svg, og-default.jpg, robots.txt, grain.webp, fonts/
  src/
    assets/ projects/, placeholders/
    components/ Header, MobileMenu, Button, Hero, Marquee, WorkGrid, WorkTile,
                Statement, ServiceBlock, ContactBlock, MetaLabel, ScriptNote,
                Placeholder, GrainOverlay, SvgFilters, Footer, marks/
    content/projects/ project-01.md to project-08.md
    content.config.ts
    data/site.ts
    layouts/ Base.astro, Project.astro
    lib/tiles.ts
    pages/ index, work/index, work/[slug], about, contact, 404
    styles/ tokens.css, base.css, textures.css
```

## Appendix C: Stop and ask the owner when

- Two docs disagree, or a doc is silent on a brand, copy or layout decision
- A request conflicts with a rule in section 0.1
- A budget cannot be met without changing the visual design
- A new dependency seems necessary
- A change to the mark interval, palette, fonts or section order is needed
- You cannot verify a gate item (report "not verified" and continue only if the item is non-blocking)

## Appendix D: Common mistakes to avoid

- Writing `Sabi`, `SABI` or `sabi!` for the brand
- Using an em dash in any text
- Adding a second red, a gradient or a rounded card
- Putting project images in `public/` instead of `src/assets/`
- Using `src/content/config.ts` (old location). This project uses `src/content.config.ts` with the `glob` loader
- Using `entry.slug` or `entry.render()` (old API). Use `entry.id` and `render(entry)`
- Showing a project title only on hover (touch users never see it)
- Leaving a `{{TOKEN}}` visible as a label in a layout instead of hiding the empty field
- Applying the distress filter to more than the hero and Statement text
- Animating `width`, `height`, `top` or `left`
- Forgetting `viewport-fit=cover` or safe-area padding
