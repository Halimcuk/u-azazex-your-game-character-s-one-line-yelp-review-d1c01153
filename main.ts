// Your Game Character's One-Line Yelp Review of How You Play
// A proud barbarian reviews the player who dressed him for the stats.
import { existsSync, mkdirSync, writeFileSync, accessSync, constants } from "node:fs";
import { join } from "node:path";

const line =
  "Two stars, both for the soup pot. I, Gronk the Unbroken, killed the Ash Dragon in a wedding dress for +4 armor, and now bards sing of Lady Ladle at every feast.";

function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv) return fromEnv;
  if (existsSync("/output")) {
    try {
      accessSync("/output", constants.W_OK);
      return "/output";
    } catch {
      // fall through to local output
    }
  }
  return join(process.cwd(), "output");
}

// Gate: one line, 1-199 characters. Fail loudly rather than write a bad entry.
if (line.length < 1 || line.length > 199 || line.includes("\n")) {
  throw new Error(`entry line out of gate: ${line.length} chars`);
}

const outDir = resolveOutputDir();
// Create the directory if missing; never remove the output dir itself
// (the grader mounts /output as a volume).
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
