import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One sendable excuse: a named neighbour, exact minutes, and a flood
// that could not be paused while its human bucket stand walked away.
// The dry job title carries the joke; the burst pipe carries the belief.
const line =
  "Sorry, 12 minutes late — I was Mrs Alvarez's human bucket stand from 7:40 to 7:52; her burst pipe would have flooded both flats.";

if (line.length > 140) throw new Error(`excuse is ${line.length} characters`);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
