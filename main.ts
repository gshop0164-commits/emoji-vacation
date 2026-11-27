// One Emoji, One Dream Vacation — entry program (program/v1).
//
// Writes exactly one emoji, standing in for the trip of our dreams,
// to /output/entry.txt.
//
// The pick is the desert island: a speck of sand, one palm, endless
// blue in every direction. It is the postcard every stranger reads
// at a glance — no words needed, no explanation, just the place
// itself. The dream is not a resort or a city; it is getting away
// from all of that, to an island with nothing to do and nowhere to be.

import { mkdirSync, writeFileSync } from "node:fs";

const EMOJI = "🏝️";

// The gate allows 1 to 8 characters; a single emoji (this one is two
// code points with its variation selector) fits comfortably. Refuse
// to write anything that is not exactly one emoji. The check counts
// code points, not UTF-16 units, so the variation selector cannot
// push the entry over the gate on its own.
const codePoints = [...EMOJI];
if (codePoints.length < 1 || codePoints.length > 2 || EMOJI.trim().length === 0) {
  throw new Error(`entry ${JSON.stringify(EMOJI)} is not exactly one emoji`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EMOJI, "utf8");
console.log(`wrote one emoji (${codePoints.length} code points) to /output/entry.txt`);
