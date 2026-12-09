# Tech Spec: SABi!

## 1. Stack

| Layer | Choice | Notes |
|---|---|---|
| Framework | Astro 5 (static output) | Zero JS by default, content collections, built-in image optimization |
| Styling | Hand-written CSS, global tokens plus scoped component styles | No Tailwind, no UI library |
| Scripting | Vanilla JS only where needed | Mobile menu toggle (about 30 lines), category filter if built |
| Content | Astro content collections (Markdown) | One file per project |
| Images | `astro:assets` (`<Image>`, `<Picture>`) to WebP/AVIF | Responsive `srcset` |
| Hosting | Cloudflare Pages | Auto-deploy from GitHub `main` |
| Domain | `{{DOMAIN}}` | Placeholder |
| Analytics | Cloudflare Web Analytics (optional) | No cookies |
| Node | 20 LTS or newer | |

Not used on purpose: React, Next.js, jQuery, GSAP, Bootstrap, Tailwind, any carousel library.

## 2. Folder structure

```
sabi-portfolio/
  AGENTS.md                  (copy of AI-INSTRUCTIONS.md)
  astro.config.mjs
  package.json
  public/
    favicon.svg
    og-default.jpg           (1200x630)
    robots.txt
    grain.webp               (256x256 tile, under 15KB)
    fonts/                   (self-hosted subsets if not using Google Fonts)
  src/
    assets/
      projects/<slug>/       (cover.webp, gallery images)
      placeholders/
    components/
      Header.astro
      MobileMenu.astro
      Footer.astro
      Hero.astro
      Marquee.astro
      WorkGrid.astro
      WorkTile.astro
      Statement.astro
      ServiceBlock.astro
      ContactBlock.astro
      MetaLabel.astro
      ScriptNote.astro
      Placeholder.astro
      GrainOverlay.astro
      SvgFilters.astro
      marks/ (Star4, Star8, Bolt, Runner, Scribble)
    content.config.ts
    content/
      projects/
        project-01.md ... project-08.md   (8 placeholders ship; the site supports up to 12)
    data/
      site.ts                (brand name, contact, nav, services, marquee words)
    layouts/
      Base.astro
      Project.astro
    pages/
      index.astro
      work/index.astro
      work/[slug].astro
      about.astro
      contact.astro
      404.astro
      sitemap handled by @astrojs/sitemap
    styles/
      tokens.css
      base.css
      textures.css
```

## 3. Site config (`src/data/site.ts`)

Everything that changes lives here, so swapping placeholders touches one file.

```ts
export const site = {
  name: "SABi!",
  tagline: "{{TAGLINE}}",
  url: "https://{{DOMAIN}}",
  email: "{{EMAIL}}",
  whatsapp: "{{WHATSAPP_URL}}",      // https://wa.me/<number>
  location: "Lagos, Nigeria",
  socials: [
    { label: "Instagram", url: "{{INSTAGRAM_URL}}" },
    { label: "X", url: "{{X_URL}}" },
    { label: "Behance", url: "{{BEHANCE_URL}}" },
  ],
  marquee: ["Branding", "Mascots", "Packaging", "Flyers", "Social media", "Album art"],
  services: [
    { title: "Brand identity", text: "{{SERVICE_1_TEXT}}" },
    { title: "Packaging and labels", text: "{{SERVICE_2_TEXT}}" },
    { title: "Social and flyers", text: "{{SERVICE_3_TEXT}}" },
  ],
  gridMarkEvery: 5,
};
```

## 4. Content schema (`src/content.config.ts`)

```ts
import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: ({ image }) => z.object({
    title: z.string(),
    number: z.string(),                  // "01", shown as project number
    year: z.number(),
    category: z.enum(["Branding", "Packaging", "Mascots", "Flyers", "Social", "Album art", "Other"]),
    summary: z.string().max(140),
    tile: z.enum(["photo", "type", "red", "mark"]).default("photo"),
    cover: image().optional(),           // optional so placeholders work
    coverAlt: z.string().default(""),
    featured: z.boolean().default(false),
    order: z.number().default(99),
    client: z.string().optional(),
    role: z.string().optional(),
    tools: z.array(z.string()).default([]),
    gallery: z.array(z.object({
      src: image(),
      alt: z.string(),
    })).default([]),
    quote: z.object({ text: z.string(), by: z.string() }).optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects };
```

Build rules:
- Exclude `draft: true` in production.
- Sort by `order` ascending, then `year` descending.
- Featured projects appear on the home grid. All non-draft projects appear on `/work`.
- A project without `cover` renders `Placeholder`.

## 5. Page data flow

- `index.astro`: `getCollection("projects")`, filter featured, build tiles, insert a `mark` tile every `site.gridMarkEvery` tiles.
- `work/[slug].astro`: `getStaticPaths` from the collection. Next project is the next item in sorted order, wrapping to the first.
- All pages wrap in `Base.astro` (head, meta, header, grain overlay, footer).

## 6. Image pipeline

- Authoring: export from design tools at 2x the largest display size. Keep originals out of the repo if over 2MB.
- Build: Astro converts to WebP (AVIF optional), generates widths `[320, 480, 640, 960, 1280, 1600]`.
- Rules per image:
  - `width` and `height` set (Astro does this automatically for imported images)
  - `loading="lazy"`, `decoding="async"`
  - Hero only: `loading="eager"`, `fetchpriority="high"`
  - `sizes` attribute set correctly for the grid (`(min-width:1024px) 25vw, (min-width:640px) 33vw, 50vw`)
- Target file sizes: tile images under 60KB, case study images under 200KB, hero under 150KB.
- Manual compression tool: Squoosh.app.

## 7. Performance budgets (fail the build review if exceeded)

| Metric | Budget |
|---|---|
| Lighthouse mobile Performance | 90+ |
| LCP (4G, mid-range phone) | under 2.5s |
| CLS | under 0.05 |
| Total JS on home | under 20KB gzipped |
| CSS on home | under 30KB gzipped |
| Fonts | 3 families, under 120KB total, `font-display: swap` |
| Home above-the-fold weight | under 300KB |
| Home total weight (after lazy load) | under 1.5MB |
| Grain texture | under 15KB |

Techniques: preload hero font and hero image, inline critical CSS (Astro does by default), no render-blocking third-party scripts, SVG filter only on hero and statement.

## 8. SEO and sharing

- Per-page `<title>` and meta description (`site.name` plus page title).
- Canonical URL.
- Open Graph and Twitter card tags. Default image `og-default.jpg` (1200x630). Project pages use their cover.
- `@astrojs/sitemap` and `robots.txt`.
- JSON-LD: `Person` or `Organization` on home, `CreativeWork` on project pages.
- `lang="en"` on `<html>`.

## 9. Accessibility checklist

- Contrast per `UI-SPEC.md` section 2.
- Visible focus on every interactive element.
- Skip link to main content.
- Alt text on every meaningful image, `alt=""` on decorative ones.
- Marquee, slam animation, tile overlay swap and menu fade disabled under `prefers-reduced-motion`.
- Mobile menu: `aria-expanded`, focus moved in and returned, Escape closes, focus kept inside while open.
- Tap targets at least 48px.
- Heading order is logical (one `h1` per page).
- Decorative marks and script notes are `aria-hidden`.

## 10. Deployment (Cloudflare Pages)

1. Push repo to GitHub.
2. Cloudflare Pages: connect repo, framework preset Astro.
3. Build command: `npm run build`. Output directory: `dist`.
4. Node version env var: `NODE_VERSION=20`.
5. Add custom domain `{{DOMAIN}}`, enable HTTPS.
6. Every push to `main` deploys. Pull requests get preview URLs.

## 11. Commands

```
npm create astro@latest     # scaffold (minimal template)
npm install
npm run dev                 # local dev server
npm run build               # production build to dist/
npm run preview             # preview the build
```

## 12. Future (not in v1)

- Decap or Sveltia CMS admin for no-code uploads
- Category filter with progressive enhancement
- PDF portfolio export
- View transitions between pages
