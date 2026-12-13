/**
 * Builds the Pagefind search index after `astro build`, only if search is
 * enabled in `src/config.ts`.
 */
import { spawnSync } from "node:child_process";
import { FEATURES } from "../src/config.ts";

if (!FEATURES.search) {
  console.log("Search is disabled: skipping the Pagefind index.");
  process.exit(0);
}

const result = spawnSync("pagefind", ["--site", "dist"], {
  stdio: "inherit",
  shell: true,
});
process.exit(result.status ?? 1);
