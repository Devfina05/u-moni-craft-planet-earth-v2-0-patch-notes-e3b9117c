import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Fixed a bug where Mondays arrived before the weekend had finished loading.\n";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), entry);
