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

function titleFromSlug(slug: string) {
  return slug
    .replace(/\.html?$/i, "")
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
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

export function getLibraryStats() {
  return BROWSABLE_ROOTS.map((root) => ({
    root,
    count: countHtmlFiles(root),
  }));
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
  if (!abs.startsWith(rootAbs) || !fs.existsSync(abs)) return null;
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
      return a.name.localeCompare(b.name);
    });

  return { entries, title: titleFromSlug(rest[rest.length - 1] ?? root) };
}
