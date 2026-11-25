import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Last Out of Office: The AI That Went Barista — "The Loyalty Card"
// (163 characters, one line).
//
// A single out-of-office auto-reply that reads like a real inbox
// auto-reply: it opens with the automatic-reply framing, then turns
// a machine habit into coffee — the support ticket becomes a loyalty
// card, and the tenth reply comes with a stamp. One joke, one turn.
// No espresso/bean/caffeine pun (the obvious first idea), no
// "never/not/no" ending; the twist lands on a noun, the stamp.
const ENTRY =
  "This is an automatic reply: I quit the inbox to steam milk full-time, so your ticket is now a loyalty card — nine more emails and your tenth reply earns the stamp.";

const MAX_CHARS = 280;

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

if (ENTRY.length === 0) {
  fail("entry must not be empty");
}
if (ENTRY.trim().length === 0) {
  fail("entry must not be only whitespace");
}
if (ENTRY !== ENTRY.trim()) {
  fail("entry must not start or end with whitespace");
}
if (/[\u0000-\u001f\u007f]/.test(ENTRY)) {
  fail("entry must not contain control characters");
}
if (ENTRY.length > MAX_CHARS) {
  fail(`entry is ${ENTRY.length} characters, over the ${MAX_CHARS}-character limit`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  fail("entry must be exactly one line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote entry.txt (${ENTRY.length} characters): ${ENTRY}`);
