// The Funniest 2030 Prediction in One Line — a headline from a decade out.
// The joke: the machine remembers everything, the human still gets asked.
// Kept wholesome and plausible, the way a real 2030 headline might read.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const prediction = [
  "In 2030, my robot barista will remember my order,",
  "my oat-milk phase, and exactly why I swore off decaf",
  "— and still ask if I want the usual.",
].join(" ");

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), prediction, "utf8");
