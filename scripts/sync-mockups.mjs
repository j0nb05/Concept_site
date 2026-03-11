/**
 * Copies mockup HTML files from sibling project folders into public/mockups/
 * Run: pnpm sync-mockups
 */
import { cpSync, mkdirSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const projectRoot = join(__dirname, "..");
const publicMockups = join(projectRoot, "public", "mockups");
const projectsDir = join(projectRoot, "..");

const SOURCES = [
  {
    slug: "streak-tracker",
    from: join(projectsDir, "Streak_Tracker", "mockups"),
  },
  {
    slug: "supplescan",
    from: join(projectsDir, "claude_cowork", "exploration renderings", "site", "concepts"),
  },
];

for (const { slug, from } of SOURCES) {
  const dest = join(publicMockups, slug);
  mkdirSync(dest, { recursive: true });
  try {
    cpSync(from, dest, { recursive: true });
    console.log(`Synced: ${slug} <- ${from}`);
  } catch (err) {
    console.warn(`Skipped ${slug}: ${err.message}`);
  }
}

console.log("Done!");
