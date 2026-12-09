# Content Guide: SABi!

The site is built with placeholders first. Real content gets swapped in later without touching code layout.

## 1. Placeholder conventions

### Text tokens
Any text not yet written uses a double-brace token. Search the repo for `{{` to find everything left to fill.

| Token | Meaning | Where it lives |
|---|---|---|
| `{{TAGLINE}}` | One-line brand tagline | `src/data/site.ts` |
| `{{DOMAIN}}` | Final domain | `src/data/site.ts` |
| `{{EMAIL}}` | Contact email | `src/data/site.ts` |
| `{{WHATSAPP_URL}}` | `https://wa.me/<number>` | `src/data/site.ts` |
| `{{INSTAGRAM_URL}}`, `{{X_URL}}`, `{{BEHANCE_URL}}` | Social links | `src/data/site.ts` |
| `{{SERVICE_n_TEXT}}` | Service descriptions | `src/data/site.ts` |
| `{{YEAR}}` | Footer year | auto-filled at build |
| `{{BIO}}` | About page bio | `src/pages/about.astro` |

Build rule: if any `{{` remains in `dist/` during a production build, print a warning. Do not fail the build in the placeholder phase.

### Image placeholders
The `Placeholder` component renders when a project has no `cover` or an empty gallery.

- Look: gray (#8A8A8A) block with grain overlay, a large faint `X` crossed box, and a small meta label like `IMG 4:5` or `IMG 1:1`.
- It carries the correct aspect ratio so layout never shifts when the real image arrives.
- It is `aria-hidden="true"` and has no alt text.
- Tile placeholders alternate with red and black blocks so the grid already looks like the final collage.

### Project placeholders
Ship with 8 draft projects named `Project 01` to `Project 08`, spread across categories, with `tile` types mixed (photo, type, red, mark). Replace them one at a time.

## 2. Project file template

File path: `src/content/projects/<slug>.md`

```md
---
title: "{{PROJECT_TITLE}}"
number: "01"
year: 2026
category: "Branding"
summary: "{{ONE_LINE_SUMMARY}}"
tile: "photo"
cover: "../../assets/projects/<slug>/cover.webp"
coverAlt: "{{DESCRIBE_THE_COVER_IMAGE}}"
featured: true
order: 1
client: "{{CLIENT_NAME}}"
role: "{{WHAT_YOU_DID}}"
tools: ["Photoshop", "Illustrator"]
gallery:
  - src: "../../assets/projects/<slug>/final-1.webp"
    alt: "{{ALT_TEXT}}"
quote:
  text: "{{CLIENT_QUOTE}}"
  by: "{{CLIENT_NAME}}"
draft: false
---

## The brief
{{What the client needed, in 2 to 3 sentences.}}

## The process
{{Sketches, iterations, decisions. Add process images in the gallery.}}

## The final
{{What was delivered. Mockups go here.}}

## The result
{{Outcome. Add numbers if you have them.}}
```

## 3. How to add a real project

1. Export images as WebP (or JPG and let Astro convert), cover at 1600px wide, others at 1600px.
2. Create `src/assets/projects/<slug>/` and drop the images in.
3. Copy the template into `src/content/projects/<slug>.md` and fill it in.
4. Set `draft: false`.
5. Run `npm run dev` and check the tile and the case study page on a phone-width window.
6. Commit and push. Cloudflare Pages deploys.

## 4. Copy rules

- Write as SABi!, first person, short sentences.
- Sentence case. No em dashes.
- State the problem, what you did, the result. Numbers when real.
- Case study length: 120 to 250 words total, plus images.
- Alt text describes what is in the image in one sentence, not "image of".

## 5. Image rules

- Use only images you own, have a license for, or have written client permission to show.
- Do not use the three reference posters on the site. They are style references only.
- Style target for photos: high-contrast B&W portrait, cropped tight, grain visible, subject often partly covered by type.
- Mockups should be real-world (labels on bottles, flyers on walls, logos on shirts), not flat files on white.
- Self-initiated concept projects are allowed and must be labeled `Concept` in the summary.

## 6. Prompt guide for generating placeholder or concept imagery (AI image tools)

Only for placeholders and clearly labeled concept work. Do not generate likenesses of real people.

Base prompt:
> Tight crop on a face, black and white, high contrast, heavy film grain, photocopied paper texture, slight crease across the image, flash photography, editorial portrait, neutral gray background

Variants:
- Red overlay: add "with a flat vermilion red overlay on half the frame"
- Fragment crop: "extreme close-up of an eye" or "of lips" or "of a nose, macro, halftone"
- Pictogram: "black spiky-headed running figure pictogram on white, flat vector, bold silhouette"
- Format: ask for square (1:1) for tiles and 4:5 for covers

Post-process: convert to WebP, strip metadata, check under 200KB.

## 7. Asset checklist (fill before launch)

- [ ] Domain name
- [ ] Tagline
- [ ] 8 to 12 projects with cover and final images
- [ ] Process images for at least 3 projects
- [ ] About portrait (or decision to skip)
- [ ] Short bio
- [ ] WhatsApp number, email, social links
- [ ] Client permissions for each project
- [ ] OG image for the home page
- [ ] Favicon (SVG)
