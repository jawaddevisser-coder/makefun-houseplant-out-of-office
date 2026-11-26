import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Out of office: the fern has stopped watering itself out of protest and will reply once someone remembers it exists.";

// Self-check: the sealed gate needs 1-120 characters, a single line, and no
// surrounding whitespace. Fail loudly instead of shipping an invalid entry.
if (
  LINE.length === 0 ||
  LINE.length > 120 ||
  LINE.trim() !== LINE ||
  LINE.includes("\n")
) {
  throw new Error(
    `line must be 1-120 chars, single line (got ${LINE.length})`,
  );
}

// Theme guard: the reply is written by the fern itself, so it must say so.
if (!LINE.includes("fern")) {
  throw new Error("line must be from the fern");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
