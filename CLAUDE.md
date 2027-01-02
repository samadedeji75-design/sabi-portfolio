# AI Instructions: SABi! Portfolio

Copy this file to the repo root as `AGENTS.md` (Codex, Cursor, others) or `CLAUDE.md` (Claude Code). Read the other docs in `/docs` before making changes: `PRD.md`, `UI-SPEC.md`, `TECH-SPEC.md`, `CONTENT-GUIDE.md`, `BUILD-PLAN.md`.

## 1. Project in one paragraph

SABi! is a graphic design portfolio. Static Astro site, hand-written CSS, near-zero JS, hosted on Cloudflare Pages. Look: grunge editorial poster in red (#FF2A00), black, off-white (#F2EDE6). Mobile first. Fast above everything else. Content is placeholder until the owner fills it in.

## 2. Non-negotiables

1. **Speed.** Respect every budget in `TECH-SPEC.md` section 7. If a change breaks a budget, do not ship it. Propose an alternative.
2. **Mobile first.** Write base CSS for 320px, then add `min-width` media queries.
3. **Brand name** is written exactly `SABi!`. Never `Sabi`, `SABI`, `sabi!` or `Sabi!`.
4. **No em dashes** in any copy, comments, docs or commit messages. Use commas, periods or plain hyphens.
5. **One red.** `--red: #FF2A00`. No other reds except `--red-deep` for backgrounds.
6. **No new dependencies** without a stated reason. Banned by default: React, jQuery, GSAP, Tailwind, Bootstrap, carousel or animation libraries, icon packs (use inline SVG).
7. **No JavaScript** unless a feature cannot work without it. Prefer CSS. Known exception: the mobile menu toggle (`UI-SPEC.md` section 10.1).
8. **Placeholders must never break layout.** Use the `Placeholder` component with correct aspect ratio.
9. **Do not copy the reference posters.** Original artwork only.

## 3. Stack and commands

- Astro 5, static output, Node 20+
- `npm install`, `npm run dev`, `npm run build`, `npm run preview`
- Content in `src/content/projects/*.md`, config in `src/data/site.ts`, schema in `src/content.config.ts`

## 4. Folder rules

- Components in `src/components/`, one component per file, PascalCase.
- Marks (SVG) in `src/components/marks/`.
- Global tokens in `src/styles/tokens.css`. Never hardcode colors, spacing or fonts in components. Use tokens.
- Page-specific CSS goes in the page or component `<style>` block (scoped).
- Images in `src/assets/` and imported through `astro:assets`. Do not put project images in `public/`.

## 5. Coding conventions

- Semantic HTML first: `header`, `nav`, `main`, `section`, `article`, `footer`, `button`, `a`.
- One `h1` per page. Logical heading order.
- CSS: custom properties, logical layout with grid and flex, `clamp()` for fluid type. No `!important`.
- Class names: simple kebab-case (`work-tile`, `hero-word`). No BEM gymnastics needed.
- Animate only `transform` and `opacity`. Wrap motion in `@media (prefers-reduced-motion: no-preference)`.
- Every interactive element: minimum 48px tap target and visible `:focus-visible` style.
- Every image: `width`, `height`, `alt` (empty for decorative), `loading="lazy"` except the hero.
- Decorative SVG and handwritten notes: `aria-hidden="true"`.
- TypeScript in `.ts` and Astro frontmatter. No `any`.
- Keep components small. If a component passes 120 lines, split it.

## 6. Design rules (short form, details in `UI-SPEC.md`)

- Fonts: Anton (condensed display), Bricolage Grotesque (chunky and body), Reenie Beanie (handwritten notes). Max 3 families.
- Hero type is live text. Distress comes from the SVG filter, not images.
- Grain is one tiled image under 15KB. Halftone is CSS gradient.
- Square corners. Hard offset shadows only. No gradients, no soft shadows, no rounded cards, no glass effects.
- Body text on red backgrounds is black. Paper text on red only at large sizes.
- Work grid: zero gap, square tiles, 2 columns on mobile, 3 tablet, 4 desktop.
- Max 2 decorative marks visible per screen.

## 7. Content rules

- Anything not yet written uses a `{{TOKEN}}` (see `CONTENT-GUIDE.md`). Do not invent client names, testimonials, statistics or results. Use tokens.
- Do not fabricate work samples. Use `Placeholder`.
- Copy style: sentence case, short sentences, active voice, buttons say what happens.

## 8. Definition of done (every task)

- [ ] Works at 320px, 390px, 768px, 1280px, no horizontal scroll
- [ ] `npm run build` passes with no errors
- [ ] No new console errors
- [ ] Keyboard navigable, focus visible
- [ ] Contrast per `UI-SPEC.md` section 2
- [ ] Reduced motion respected
- [ ] Lighthouse mobile checked on the changed page: 90+ in all four categories
- [ ] No em dashes, brand name spelled `SABi!`
- [ ] No budget from `TECH-SPEC.md` exceeded

## 9. How to work

1. Read the relevant spec section first.
2. Make the smallest change that satisfies the task.
3. If the spec is silent or contradicts itself, ask the owner. Do not guess on brand, copy or layout.
4. If a request conflicts with a non-negotiable above, say so and propose a compliant alternative.
5. Summarize what changed and what was not verified.

## 10. Prompt templates for common tasks

**Add a component**
> Build `<ComponentName>` per `UI-SPEC.md` section 8. Mobile first, tokens only, no new dependencies, zero JS unless unavoidable. Show it with placeholder content at 320px and 1280px.

**Add a project**
> Create `src/content/projects/<slug>.md` from the template in `CONTENT-GUIDE.md` section 2 using these details: `<details>`. Leave unknown fields as `{{TOKENS}}`.

**Performance pass**
> Audit the home page against `TECH-SPEC.md` section 7. Report each metric, list the top 3 offenders, and fix them without changing the visual design.

**Accessibility pass**
> Check the page against `TECH-SPEC.md` section 9 and `UI-SPEC.md` section 2. List failures and fix them.

## Owner override (Jan 2027)

Work grid: client projects show 1 column on phones and 2 from 640px, with 4:5 tiles. Playground shows 2 columns on phones and 4 on desktop. This replaces any older grid rule.
