// Couples Therapy
// One single-sentence late excuse for the make.fun bounty
// "The Funniest One-Line Late Excuse".
//
// Every late excuse blames traffic, weather, or a dead phone. This one
// blames a relationship: years of snoozing, swearing, and throwing
// things have consequences, and this morning the alarm finally set a
// boundary. Silence was not a malfunction. It was growth.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse: string =
  "Sorry I'm late — my alarm and I are in couples therapy, and this " +
  "morning it chose silence as a boundary.";

// Gate guardrails, checked before anything is written: exactly one
// line, one sentence, non-blank, inside the 160-character cap.
function assertGateReady(text: string): void {
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be blank");
  }
  if ([...text].length > 160) {
    throw new Error(`entry is ${[...text].length} characters; cap is 160`);
  }
  const sentenceEnds = text.match(/[.!?](?=\s|$)/g) ?? [];
  if (sentenceEnds.length !== 1) {
    throw new Error("entry must be a single sentence");
  }
}

function main(): void {
  assertGateReady(excuse);
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  const entryPath = join(outputDir, "entry.txt");
  writeFileSync(entryPath, excuse, "utf8");
  chmodSync(entryPath, 0o644);
  console.log(excuse);
}

main();
