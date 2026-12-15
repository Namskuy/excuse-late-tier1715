// The Funniest One-Line Excuse for Being Late (u-silverqueen, 140-char cap).
// Writes the single entry line to entry.txt in the output directory.
// The excuse escalates in three beats: a plausible traffic mistake (the
// wrong funeral procession), a named stranger (Walter), and an ongoing
// consequence the boss cannot see — his widow now expects the narrator,
// mistaken for Walter's bowling partner, back on Sunday. The secret is
// the false identity; the final clause is the twist that keeps costing.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Sorry I'm late — I followed the wrong funeral procession, paid respects to Walter, and his widow expects his bowling partner on Sunday.";

// Gate guard: the sealed scorer accepts only 1–140 characters on one line.
// Fail loudly here rather than write an entry the gate would refuse. The
// line is 135 characters (137 UTF-8 bytes with the em dash), safely inside
// the cap whether the gate counts characters or bytes.
if (line.length < 1 || line.length > 140 || line.includes("\n")) {
  throw new Error(`entry line breaks the gate: ${line.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
