import { spawnSync } from "node:child_process";
import { basename, dirname } from "node:path";

/** @param {string} filePath */
function firstCommitTime(filePath) {
  const result = spawnSync("git", [
    "--literal-pathspecs", "log", "--follow", "--diff-filter=A", "--format=%ct", "--", basename(filePath),
  ], { cwd: dirname(filePath), encoding: "utf8", env: { ...process.env, LC_ALL: "C" } });
  // Source archives have no Git history. Their previews use the same ID tie-breaker.
  if (result.error?.code === "ENOENT" || result.stderr?.includes("not a git repository")) return Infinity;
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(`Cannot read Git history for ${filePath}: ${result.stderr}`);
  // The same file can be added again after a revert. Keep its original registration.
  const first = result.stdout.trim().split("\n").at(-1);
  return first ? Number(first) : Infinity;
}

/**
 * @template {{ id: string, filePath?: string }} T
 * @param {T[]} entries
 * @param {Map<string, number>} [dates]
 * @returns {T[]}
 */
export function sortResearchByCommit(entries, dates = new Map()) {
  const dated = entries.map((entry) => {
    const file = entry.filePath ?? `src/content/research/${entry.id}.md`;
    const date = dates.get(file) ?? firstCommitTime(file);
    dates.set(file, date);
    return { entry, date };
  });
  dated.sort((a, b) => b.date - a.date || a.entry.id.localeCompare(b.entry.id, "en"));
  return dated.map(({ entry }) => entry);
}
