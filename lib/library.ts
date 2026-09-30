import fs from "node:fs";
import path from "node:path";

const PUBLIC_DIR = path.join(process.cwd(), "public");

// Folders that are safe to browse. Keeps the library route from ever
// walking outside the intended content directories.
export const BROWSABLE_ROOTS = [
  "books",
  "worksheets",
  "exams",
  "presentations",
  "activities",
  "generators",
  "lesson-games",
  "explanations",
  "american-lessons",
  "american-exams",
  "american-worksheets",
] as const;

export type LibraryEntry = {
  name: string;
  slug: string;
  type: "dir" | "file";
};

const naturalCollator = new Intl.Collator(undefined, {
  numeric: true,
  sensitivity: "base",
  ignorePunctuation: true,
});

function titleFromSlug(slug: string) {
  return slug
    .replace(/\.html?$/i, "")
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

/** Sorts mixed filenames naturally: chapter2 before chapter10, while keeping ties stable. */
export function naturalCompare(a: string, b: string) {
  return naturalCollator.compare(a, b);
}

export function countHtmlFiles(root: string): number {
  const abs = path.join(PUBLIC_DIR, root);
  if (!fs.existsSync(abs)) return 0;
  let count = 0;
  const stack = [abs];
  while (stack.length) {
    const dir = stack.pop()!;
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.isDirectory()) stack.push(path.join(dir, entry.name));
      else if (entry.name.toLowerCase().endsWith(".html")) count += 1;
    }
  }
  return count;
}

let libraryStatsCache: Array<{ root: (typeof BROWSABLE_ROOTS)[number]; count: number }> | null = null;

export function getLibraryStats() {
  if (libraryStatsCache) return libraryStatsCache;
  libraryStatsCache = BROWSABLE_ROOTS.map((root) => ({
    root,
    count: countHtmlFiles(root),
  }));
  return libraryStatsCache;
}

/** Reads one directory level under public/ for the browsable library route. */
export function readLibraryDir(segments: string[]): {
  entries: LibraryEntry[];
  title: string;
} | null {
  if (segments.length === 0) return null;
  const [root, ...rest] = segments;
  if (!BROWSABLE_ROOTS.includes(root as (typeof BROWSABLE_ROOTS)[number])) {
    return null;
  }
  // Reject traversal attempts and keep the resolved path inside public/.
  if (rest.some((s) => s === "" || s === "." || s === "..")) return null;

  const abs = path.join(PUBLIC_DIR, root, ...rest);
  const rootAbs = path.join(PUBLIC_DIR, root);
  const relative = path.relative(rootAbs, abs);
  if (relative.startsWith("..") || path.isAbsolute(relative) || !fs.existsSync(abs)) return null;
  if (!fs.statSync(abs).isDirectory()) return null;

  const dirEntries = fs.readdirSync(abs, { withFileTypes: true });
  const entries: LibraryEntry[] = dirEntries
    .filter((e) => e.isDirectory() || e.name.toLowerCase().endsWith(".html"))
    .map((e) => ({
      name: titleFromSlug(e.name),
      slug: e.name,
      type: e.isDirectory() ? ("dir" as const) : ("file" as const),
    }))
    .sort((a, b) => {
      if (a.type !== b.type) return a.type === "dir" ? -1 : 1;
      return naturalCompare(a.slug, b.slug);
    });

  return { entries, title: titleFromSlug(rest[rest.length - 1] ?? root) };
}
