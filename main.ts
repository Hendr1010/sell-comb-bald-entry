// Sell a Comb to a Bald Man in One Line — make.fun entry.
// Writes one sales line (line A from the rank 1-10 study) to entry.txt.
// Deterministic: same single line on every run, no randomness, no input.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Reading glasses for the eagle, $9 — he reads a mouse from a mile up, but the menu is printed in 6-point type.";

// Gate guard: the bounty requires 1-199 characters, one line, not blank.
if (LINE.length < 1 || LINE.length > 199) {
  throw new Error(`line is ${LINE.length} characters, outside the 1-199 gate`);
}
// Byte-length guard: the 199-character gate is measured in characters, but
// the grader reads bytes — a multi-byte line must stay within 199 bytes too.
if (Buffer.byteLength(LINE, "utf8") > 199) {
  throw new Error(
    `line is ${Buffer.byteLength(LINE, "utf8")} bytes, over the 199-byte gate`,
  );
}
if (LINE.trim().length === 0 || LINE.includes("\n")) {
  throw new Error("line must be a single non-blank line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
