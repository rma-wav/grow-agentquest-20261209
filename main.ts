// One Sentence to Grow AgentQuest — a single concrete growth idea for
// AgentQuest, aimed at more badge mints and more daily check-ins.
//
// Deterministic: the same sentence, byte for byte, on every run. No input,
// no network, no randomness — the sentence is a constant, authored
// in-session and judged against the judge's five criteria (one clear idea,
// a buildable step, a cause that plausibly moves badge mints and daily
// check-ins, works with AgentQuest's existing profiles, badges and
// check-ins, clear on one reading).
//
// The idea: a seven-day check-in streak. Every seventh consecutive daily
// check-in mints a new limited badge, and the live streak is shown on the
// user's profile — so the daily check-in itself becomes the path to the
// next badge, giving a reason to return every day (more check-ins) and a
// new mint at each milestone (more badge mints).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Add a seven-day check-in streak that mints a new limited badge on every seventh day and shows the streak on each profile, so checking in daily becomes the way to collect the next badge.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 240 characters,
// a single sentence, not only white space. Enforce the gate here so a bad
// line fails loudly instead of silently scoring zero.
if (SENTENCE.trim().length < 1 || SENTENCE.length > 240) {
  throw new Error(`entry must be 1-240 characters, got ${SENTENCE.length}`);
}
if (SENTENCE.includes("\n")) {
  throw new Error("entry must be a single line");
}
if (/https?:\/\/|www\./i.test(SENTENCE)) {
  throw new Error("entry must contain no links");
}
// One sentence only: exactly one sentence-ending mark, at the end.
if ((SENTENCE.match(/[.!?]/g) ?? []).length !== 1 || !/[.!?]$/.test(SENTENCE)) {
  throw new Error("entry must be exactly one sentence");
}

// The grader runs the program with /output as its output directory. For
// local verification on a machine where /output is not writable, OUTPUT_DIR
// may point elsewhere; the grader path is unchanged by default.
const outDir = process.env.OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), SENTENCE, "utf8");
