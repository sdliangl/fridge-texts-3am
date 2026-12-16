// The Fridge Texts at 3AM
// Dry, needy and observant: the fridge reports on the cheese, the milk and its own interrupted light.
// The whole entry is the text below: the program writes it, unchanged and
// deterministic, to entry.txt in the output directory the grader provides
// (MAKEFUN_OUTPUT_DIR locally, /output in the sandbox).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "3 a.m. Fourth visit. The cheese feels chosen, the milk feels judged, the leftovers have given up — and I'm just the light you keep waking.";

const cap = 160;
if (entry.length === 0 || entry.length > cap) {
  throw new Error(`entry must be 1..${cap} characters, got ${entry.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
