import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Fixed a bug where Mondays arrived before the weekend had finished loading.\n";

// Gate self-check (RULES.txt): 1–180 characters, not only whitespace.
const line = entry.trimEnd();
if (line.length < 1 || line.length > 180 || line.trim().length === 0) {
  throw new Error(`entry is ${line.length} chars; gate needs 1–180 non-blank chars`);
}

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), entry);
