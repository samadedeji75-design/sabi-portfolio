import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: ({ image }) => z.object({
    title: z.string(),
    number: z.string(),
    year: z.number(),
    category: z.enum(["Branding", "Packaging", "Mascots", "Flyers", "Social", "Album art", "Other"]),
    summary: z.string().max(140),
    tile: z.enum(["photo", "type", "red", "mark"]).default("photo"),
    cover: image().optional(),
    coverAlt: z.string().default(""),
    thumbnail: image().optional(),
    group: z.enum(["client", "playground"]).default("client"),
    featured: z.boolean().default(false),
    order: z.number().default(99),
    client: z.string().optional(),
    role: z.string().optional(),
    tools: z.array(z.string()).default([]),
    gallery: z.array(z.object({
      src: image(),
      alt: z.string(),
      caption: z.string().optional(),
    })).default([]),
    quote: z.object({ text: z.string(), by: z.string() }).optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects };
