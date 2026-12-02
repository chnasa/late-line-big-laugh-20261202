// Late Line, Big Laugh — one-line excuse for being late to the office.
// Writes the entry text to /output/entry.txt (or MAKEFUN_OUTPUT_DIR).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "My smartwatch counted my walk to the bus as a workout and congratulated me for so long I missed the bus it was tracking.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
