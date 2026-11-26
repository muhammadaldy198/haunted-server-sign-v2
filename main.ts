// haunted-server-sign-v2 — Funniest Sign on a Haunted Server Room Door
// Writes the one-line sign pick to entry.txt (MAKEFUN_OUTPUT_DIR if set).
import { writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const pick =
  "DO NOT UNPLUG RACK 6. The last intern, Riko, did. He is the blinking light now.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || ".";
const target = join(outDir, "entry.txt");
writeFileSync(target, pick + "\n", "utf8");
chmodSync(target, 0o644);
console.log(`wrote ${target} (${pick.length} chars)`);
