# PRD: SABi! Graphic Design Portfolio

Status: Draft v2 (supersedes the earlier "Leo portfolio" PRD)
Brand: SABi!
Owner: SABi! (solo designer, Lagos, Nigeria)

## 1. Overview

A fresh, single-purpose portfolio site that shows SABi!'s graphic design work and turns visitors into paying clients. It is separate from any existing site. It must look loud and unmistakable, load fast on mobile data in Nigeria, and let new projects be added by adding one file.

## 2. Goals

1. A visitor understands in 5 seconds what SABi! designs and how to hire.
2. 8 placeholder projects at build, growing to 8 to 12 real case studies.
3. Mobile Lighthouse score of 90+ in all four categories.
4. New project goes live by adding one Markdown file and pushing to GitHub.
5. The look is memorable and not mistaken for a template.

## 3. Non-goals (v1)

- No store or payments
- No blog
- No accounts or login
- No backend or database
- No CMS admin page (possible later)

## 4. Audience

- Small business owners needing branding, packaging, labels, flyers, social media design
- Startups and app founders needing mascots and identity
- Agencies and creatives needing a freelance designer

Primary device: phone. Primary entry: WhatsApp, Instagram, X links.

## 5. Brand

- Name: **SABi!** (capital S, A, B, lowercase i, exclamation mark). Never "Sabi", "SABI" or "sabi!".
- Tagline: `{{TAGLINE}}` (placeholder)
- Voice: confident, blunt, a little playful. Short sentences. Sentence case.

## 6. Pages and sections

| Route | Purpose |
|---|---|
| `/` | Home: hero, marquee, work grid, statement, services, about teaser, contact |
| `/work` | Full grid of all projects, optional category filter |
| `/work/[slug]` | Case study page, one per project |
| `/about` | Bio, services, process, tools |
| `/contact` | Contact options (also a block at the bottom of every page) |
| `/404` | On-brand not found page |

## 7. Functional requirements

| ID | Requirement | Priority |
|---|---|---|
| F1 | Home page with all sections listed above | Must |
| F2 | Case study template driven by project files | Must |
| F3 | Project = one Markdown file with frontmatter (see `TECH-SPEC.md`) | Must |
| F4 | Work grid auto-built from project files, mixed tile types (photo, type, red, mark) | Must |
| F5 | "Hire me" button in the header opens WhatsApp. WhatsApp and email buttons in the footer and contact block on every page | Must |
| F5b | Hamburger menu on mobile (Work, About, Contact, WhatsApp, email), inline nav links on desktop | Must |
| F6 | Responsive 320px to 1920px | Must |
| F7 | Share previews (Open Graph, Twitter card) per page | Must |
| F8 | Category filter on `/work` | Should |
| F9 | Downloadable PDF portfolio link | Could |
| F10 | Admin page for uploads (Decap or Sveltia CMS) | Could, later |
| F11 | Fixed art-directed palette, no light/dark toggle | Decision |

## 8. Non-functional requirements

- **Performance:** Lighthouse mobile 90+ (Performance, Accessibility, Best Practices, SEO). LCP under 2.5s on 4G. CLS under 0.05. Budgets in `TECH-SPEC.md`.
- **Accessibility:** WCAG AA contrast, visible focus, alt text, reduced motion respected, keyboard usable.
- **SEO:** real HTML on first load, unique titles and descriptions, sitemap, canonical URLs.
- **Privacy:** no cookies, no tracking scripts, no click-event tracking. Optional Cloudflare Web Analytics only (page views). Contact button performance is judged by inquiries received, not clicks.
- **Browser support:** last 2 versions of Chrome, Safari, Firefox, Edge, plus Android Chrome on mid-range devices.

## 9. Content strategy

All content starts as placeholders (see `CONTENT-GUIDE.md`). Real content is inserted after the build. The site must look finished with placeholders and must never break when real images have different sizes.

## 10. Success metrics

- Lighthouse mobile 90+ at launch and after every content update
- 8+ projects live in the first month
- Page views and top pages from Cloudflare Web Analytics (no click tracking, see section 8)
- At least one client inquiry from the site, with "how did you find me" asked on each inquiry

## 11. Risks

| Risk | Mitigation |
|---|---|
| Texture and effects slow the site | CSS and SVG filters, one tiny grain tile, hard budgets |
| Photo-heavy style needs good photography | Define image rules; use own, licensed or generated images only |
| Not enough case-study material | Self-initiated concept projects, clearly labeled |
| Client permission for showing work | Confirm before publishing each project |
| Brand styling inconsistency | Brand rules above, enforced in `AI-INSTRUCTIONS.md` |

## 12. Open questions

- Domain name and extension
- Tagline
- Final list of featured projects
- Source of photography (own shoots, licensed stock, client photos, generated)
- Whether a CMS admin is needed at launch
