import type { CollectionEntry } from "astro:content";

export type ProjectEntry = CollectionEntry<"projects">;
export function sortProjects(entries: ProjectEntry[]): ProjectEntry[] {
  return [...entries]
    .filter((entry) => !(import.meta.env.PROD && entry.data.draft))
    .sort((a, b) => a.data.order - b.data.order || b.data.year - a.data.year);
}
