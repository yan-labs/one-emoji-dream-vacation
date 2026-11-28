// One Emoji, One Dream Vacation — a single emoji for my dream vacation.
// Choice: U+1F3DD DESERT ISLAND. One glance and the postcard is there:
// a speck of sand in a blue sea, no inbox, no meetings, no schedule.
// It is specific rather than generic — not just any holiday, but the
// escape itself — and it reads instantly at any size, in any culture.
// Written as the single code point U+1F3DD with no variation selector,
// so the file holds exactly one emoji.
// Node 22, standard library only. Writes the emoji to
// /output/entry.txt (MAKEFUN_OUTPUT_DIR stands in for /output outside the
// grader). Deterministic: the same emoji, the same bytes, every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EMOJI = "\u{1F3DD}\n";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), EMOJI, "utf8");
console.log("entry.txt:", [...EMOJI.trimEnd()].length, "characters");
