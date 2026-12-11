import type { CollectionEntry } from "astro:content";

export type ProjectEntry = CollectionEntry<"projects">;
export type MarkName = "Star4" | "Runner" | "Star8" | "Bolt" | "Scribble";

export type Tile =
  | { kind: "project"; project: ProjectEntry }
  | { kind: "mark"; mark: MarkName }
  | { kind: "filler"; tone: "red" | "black"; showAt: number[] };

const markNames: MarkName[] = ["Star4", "Runner", "Star8", "Bolt", "Scribble"];

export function sortProjects(entries: ProjectEntry[]): ProjectEntry[] {
  return [...entries]
    .filter((entry) => !(import.meta.env.PROD && entry.data.draft))
    .sort((a, b) => a.data.order - b.data.order || b.data.year - a.data.year);
}

export function buildTiles(entries: ProjectEntry[], markEvery: number): Tile[] {
  const tiles: Tile[] = [];
  let markIndex = 0;
  const interval = Math.max(1, Math.floor(markEvery));

  let projectIndex = 0;
  while (projectIndex < entries.length) {
    const nextPosition = tiles.length + 1;
    if (nextPosition % interval === 0) {
      tiles.push({ kind: "mark", mark: markNames[markIndex % markNames.length] });
      markIndex += 1;
    } else {
      tiles.push({ kind: "project", project: entries[projectIndex] });
      projectIndex += 1;
    }
  }
  if ((tiles.length + 1) % interval === 0) {
    tiles.push({ kind: "mark", mark: markNames[markIndex % markNames.length] });
  }

  const total = tiles.length;
  const needed = [2, 3, 4].map((columns) => (columns - (total % columns)) % columns);
  const fillerCount = Math.max(...needed);
  for (let i = 1; i <= fillerCount; i += 1) {
    const showAt = [2, 3, 4].filter((columns, index) => i <= needed[index]);
    tiles.push({
      kind: "filler",
      tone: i % 2 === 1 ? "red" : "black",
      showAt,
    });
  }

  return tiles;
}
