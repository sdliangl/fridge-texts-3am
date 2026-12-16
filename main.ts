// The Fridge Texts at 3AM
// One text from the coldest friend you have.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text =
  "u up? i'm humming again. the cheesecake is awake too and it brought forks.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text + "\n", "utf8");
console.log(text);
