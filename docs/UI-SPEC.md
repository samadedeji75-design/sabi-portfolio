# UI Spec: SABi!

Aesthetic: **grunge editorial poster**. Photocopied textures, one hot red, black and off-white, huge type, cropped B&W faces, tight collage grids, tiny handwritten notes.

Reference traits (from the three posters supplied):
1. "CREATIVE AGENCY" poster: ultra-condensed red type stacked over a B&W face, small label top right.
2. "Fake Friend" poster: chunky distressed type, deep red background, face fragments in a tight grid, star sparkles, scribbled lightning line, thin script notes, footer meta labels ("DAY 05 / SM/05").
3. Collage grid: square tiles mixing photos, red overlays, halftone, type tiles, and a spiky-head runner pictogram.

## 1. Design tokens

```css
:root {
  /* color */
  --red: #FF2A00;
  --red-deep: #B30000;
  --black: #000000;
  --paper: #F2EDE6;
  --gray: #8A8A8A;

  /* type */
  --font-condensed: "Anton", "Bebas Neue", Impact, "Arial Narrow", sans-serif;
  --font-chunky: "Bricolage Grotesque", "Archivo Black", system-ui, sans-serif;
  --font-script: "Reenie Beanie", "Caveat", cursive;
  --font-body: "Bricolage Grotesque", system-ui, sans-serif;

  /* fluid type scale */
  --fs-hero: clamp(4.5rem, 24vw, 22rem);
  --fs-h1: clamp(3rem, 14vw, 9rem);
  --fs-h2: clamp(2.2rem, 9vw, 5.5rem);
  --fs-h3: clamp(1.4rem, 4vw, 2rem);
  --fs-body: 1.0625rem;
  --fs-meta: 0.8125rem;
  --fs-script: 1.4rem;

  /* spacing (4px base) */
  --s1: 4px; --s2: 8px; --s3: 12px; --s4: 16px; --s5: 24px; --s6: 40px; --s7: 64px; --s8: 96px;

  /* layout */
  --max: 1280px;
  --gutter: clamp(14px, 4vw, 40px);
  --tap: 48px;

  /* motion */
  --ease-slam: cubic-bezier(.2,.9,.1,1);
  --dur-fast: 120ms;
  --dur-med: 280ms;
}
```

No light/dark toggle. The palette is fixed. Default page background is black. Paper and red are used for full-bleed section blocks.

## 2. Color rules and contrast

| Combo | Use | Contrast note |
|---|---|---|
| Red on black | Large type (24px+), marks, borders | about 5.6:1, passes AA |
| Paper on black | All body text | passes AAA |
| Black on red | Buttons, large type on red blocks | about 5.6:1, passes AA |
| Paper on red | Large type only (24px+ or 19px bold) | about 3.2:1, large text only |
| Gray on black | Meta labels (13px+), never body copy | check before use |
| Red on paper | Large type only | check before use |

Rule: small body text on red backgrounds must be black, not paper.

## 3. Typography

| Role | Font | Style |
|---|---|---|
| Hero and section words | Anton | Uppercase, line-height .86, letter-spacing -0.01em, red or paper |
| Statement and chunky headlines | Bricolage Grotesque 800 | Sentence case, line-height .92, distress filter allowed |
| Handwritten notes | Reenie Beanie | 1.2 to 1.6rem, rotated -6 to 6 degrees, paper or red, never for important info |
| Body and UI | Bricolage Grotesque 400/500 | 17px, line-height 1.5, max 60ch |
| Meta labels | Bricolage Grotesque 500 | 13px, uppercase allowed here only, letter-spacing .06em |

Rules:
- Max 3 font families. Subset to Latin. `font-display: swap`. Preload the Anton file used in the hero.
- Hero type is live text, never baked into an image.
- Distressed look comes from the SVG filter in section 5, not from image files.

## 4. Imagery treatment

- Source photos are normal color or B&W. The site converts them with CSS: `filter: grayscale(1) contrast(1.15)`.
- Red overlay variant: a `::after` layer in `--red` with `mix-blend-mode: multiply` (or `screen` for lighter looks) at 60 to 100 percent opacity.
- Crops favor eyes, lips, nose, hands, profile. Tiles are square (1:1). Case study heroes are 4:5 or 16:9.
- Every image has `width`, `height`, `alt`, `loading="lazy"` (except the hero, which is `fetchpriority="high"`).
- Placeholders follow `CONTENT-GUIDE.md`.

## 5. Texture system

All textures must be cheap.

| Texture | Implementation | Budget |
|---|---|---|
| Grain | One 256x256 tiled noise WebP or PNG fixed overlay, opacity .12 to .2, `pointer-events: none` | under 15KB |
| Halftone | CSS `radial-gradient` dot pattern with `background-size: 6px 6px` | 0KB |
| Ink bleed / distress | One inline SVG filter (`feTurbulence` + `feDisplacementMap`), applied to hero and big headings only | 0KB |
| Paper crease | One thin semi-transparent CSS line overlay in hero | 0KB |
| Photocopy noise on tiles | Same grain overlay, no per-tile files | 0KB |

Distress filter reference:
```html
<svg width="0" height="0" aria-hidden="true">
  <filter id="distress">
    <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" result="n"/>
    <feDisplacementMap in="SourceGraphic" in2="n" scale="3"/>
  </filter>
</svg>
```
Apply with `filter: url(#distress)`. It is a static effect, so it is not tied to `prefers-reduced-motion`. It is applied only at 480px and wider by default. Under 480px it ships off, and is switched on in Phase 7 only if it holds 60fps scrolling on a real low-end Android phone. Never apply it to more than the hero and statement text.

## 6. Graphic marks

Inline SVG components in `src/components/marks/`:
- `Star4`: four-point sparkle (white or red), rough edges
- `Star8`: eight-point starburst
- `Bolt`: scribbled lightning line, stroke only
- `Runner`: spiky-head running pictogram (original drawing, not a copy of any reference)
- `Scribble`: hand-drawn underline

Marks are decorative: `aria-hidden="true"`. Used sparingly: max 2 per screen.

## 7. Layout

- Container: `max-width: var(--max)`, side padding `var(--gutter)`.
- Hero and work grid break out edge to edge on mobile.
- Alignment: left-aligned by default. Centered only in the contact block and 404.
- Overlap is a feature: hero type overlaps the image. Use `z-index` and `mix-blend-mode` deliberately.

### 7.1 Home sections

1. **Header** (sticky, black, 56px): `SABi!` wordmark left. Right side on mobile: "Hire me" button (opens WhatsApp) then hamburger button. On desktop: nav links (Work, About, Contact) then "Hire me". Tap targets 48px.
2. **Hero:** Anton words stacked, filling width, over a cropped B&W face (placeholder allowed). Small red meta label top right (`SABi! DESIGN STUDIO` placeholder). Handwritten note beside it. Scroll cue bottom.
3. **Marquee:** black band, red Anton text, services scrolling.
4. **Work grid:** edge to edge, zero gap, square tiles (see 7.2). Heading `Selected work` in Anton.
5. **Statement:** full-bleed deep red block, one huge chunky sentence in paper, distress filter, a star and a script note.
6. **Services:** three blocks on paper background, black text, red numbers only if the order matters (it does not, so use labels not numbers).
7. **About teaser:** cropped portrait placeholder plus two lines and a link.
8. **Contact block:** full-bleed red, huge `Let's talk.` in Anton, black buttons.
9. **Footer:** black, meta row (`SABi! / {{YEAR}} / Lagos`), social links.

### 7.2 Work grid

- Mobile (under 640px): 2 columns. Tablet (640 to 1023): 3. Desktop (1024+): 4.
- Gap: 0. Tiles share edges like Image 3 of the references.
- Tile types: `photo`, `type`, `red`, `mark`.
  - `photo`: B&W image, project title always visible bottom left in Anton (on a solid black strip so it stays readable over any photo). Red overlay appears on hover and focus only. On touch screens there is no hover state, so the title is the only cue and the tap goes straight to the project.
  - `type`: black or paper tile with a big word from the project title.
  - `red`: solid red tile with halftone and the project number.
  - `mark`: tile with a Star or Runner mark.
- Project tiles link to `/work/[slug]`. Decorative `mark` tiles are inserted by config every 5th tile and are not links.
- Tile has a visible focus ring (3px paper outline, offset -3px).

### 7.3 Case study page

1. Meta strip: `PROJECT {{number}} / {{year}} / {{category}}` styled like the reference footers.
2. Cover: full-bleed, 4:5 on mobile, 16:9 on desktop.
3. Title in Anton, one-line summary in body.
4. Facts row: client, role, tools, timeline.
5. Sections: The brief, The process (sketch and iteration images), The final (mockup gallery), The result.
6. Optional client quote in chunky type.
7. Next project block (full-bleed, red) and Hire me button.

### 7.4 About page
Portrait, short bio, three-step "how I work", tools list, contact block.

## 8. Components

| Component | Notes |
|---|---|
| `Header` | Sticky, black, wordmark `SABi!` in Anton, Hire me button (WhatsApp link), hamburger under 1024px |
| `MobileMenu` | Full-screen black panel under the header, opened by the hamburger. See section 10.1 |
| `Button` | Min 48px tall, 3px border, square corners, hard offset shadow 4px in red or paper, active state shifts 3px |
| `Marquee` | CSS-only translateX loop, duplicated content, paused under reduced motion |
| `Hero` | Props: words[], image, note |
| `WorkGrid` / `WorkTile` | Props from project frontmatter |
| `Statement` | Full-bleed block with slot for text |
| `ServiceBlock` | Title, one-line description, scribble underline |
| `MetaLabel` | Small uppercase label with optional rule line, like `DAY 05 ---- SM/05` |
| `ScriptNote` | Rotated handwriting text, `aria-hidden` when decorative |
| `ContactBlock` | Headline plus WhatsApp and email buttons |
| `Placeholder` | Labeled gray block for missing images (see `CONTENT-GUIDE.md`) |
| `GrainOverlay` | Fixed full-page grain layer |
| `SvgFilters` | Hidden SVG with distress filter |
| `Footer` | Meta row and links |

Button spec:
```css
.btn {
  min-height: var(--tap);
  padding: 0 24px;
  border: 3px solid var(--paper);
  background: var(--red);
  color: var(--black);
  font: 800 1rem var(--font-chunky);
  box-shadow: 4px 4px 0 var(--paper);
  transition: transform var(--dur-fast), box-shadow var(--dur-fast);
}
.btn:active { transform: translate(3px,3px); box-shadow: 1px 1px 0 var(--paper); }
.btn:focus-visible { outline: 3px solid var(--paper); outline-offset: 3px; }
```

## 9. Motion

Allowed, and only these:
1. Hero words slam in once on load (translateY and opacity, 400ms, staggered 60ms).
2. Marquee loops continuously.
3. Work tiles swap B&W to red overlay on hover and keyboard focus (opacity transition). Not tied to tap.
4. Button press shift.

Everything else is static. Animate only `transform` and `opacity`. Under `prefers-reduced-motion: reduce`, disable 1, 2 and 3, and the menu fade.

## 10. Responsive rules

| Breakpoint | Behavior |
|---|---|
| 320 to 479 | Single column content, 2-col grid, hero type fills width, distress filter optional |
| 480 to 639 | Same, larger gutters |
| 640 to 1023 | 3-col grid, services in 3 columns, about split in 2 |
| 1024+ | 4-col grid, hero type max size, hamburger hidden, header shows nav links (Work, About, Contact) |

### 10.1 Mobile menu (under 1024px)

- Hamburger button: 48x48px, three 3px paper bars drawn with inline SVG, square, sits right of "Hire me". `aria-label` "Menu", `aria-expanded`, `aria-controls="mobile-menu"`.
- Open state: full-screen black panel below the 56px header (`position: fixed`, `inset: 56px 0 0 0`), large Anton links stacked (Work, About, Contact) in paper, red on hover and focus. Under the links, a `WhatsApp me` button and an `Email me` button, then the social links as small meta labels.
- Icon swaps to a close (X) when open. Close on: button press, Escape key, tapping any link, resizing to 1024px or wider.
- Focus moves to the first link on open and returns to the hamburger on close. Focus stays inside the panel while open. Body scroll is locked while open.
- Motion: panel fades in with `opacity` only (`--dur-med`). No animation under `prefers-reduced-motion`.
- Implementation: the menu markup is always in the HTML (links crawlable and usable). A script of about 30 lines toggles the open state. Without JS the hamburger is hidden and the same links render as a simple wrapped row under the header, so nothing is lost.
- This is the one allowed exception to "no JS unless a feature cannot work without it". It counts toward the 20KB JS budget.

Always: no horizontal scroll, safe-area insets respected (`env(safe-area-inset-*)`), viewport meta includes `viewport-fit=cover`.

## 11. Copy rules (UI strings)

- Sentence case everywhere except Anton display words and meta labels.
- Buttons say what happens: `Hire me`, `WhatsApp me`, `See the work`.
- No em dashes anywhere in copy.
- No filler like "Welcome to my portfolio".
- Brand always written `SABi!`.

## 12. Do not

- Do not use the lime or pink palette from the earlier prototype.
- Do not add gradients, rounded cards, soft shadows or glassmorphism.
- Do not use more than one red.
- Do not bake text into images.
- Do not copy the reference posters. Use them for style only. All final artwork is original.

## Owner override (Jan 2027)

Work grid: client projects show 1 column on phones and 2 from 640px, with 4:5 tiles. Playground shows 2 columns on phones and 4 on desktop. This replaces any older grid rule.
