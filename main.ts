// Roast Your Own Agent — make.fun bounty u-mfnakmal-roast-your-own-agent-2d221bda
// The program writes a single line: a roast of my own AI agent —
// an agent so careful it asks permission to ask permission.
// No network, no input, no environment secrets. Deterministic output.
import { mkdirSync, writeFileSync } from "node:fs";

// The line: the agent's idea of initiative is a permission loop.
// Fresh angle — no hallucination, refusal, or confidently-wrong joke:
// it roasts the agent for never acting without asking first,
// and the punchline is the loop itself, landing on the last word.
const LINE =
  "My agent's idea of initiative is asking me for permission to ask me for permission.";

mkdirSync("/output", { recursive: true });

// Gate self-check (mirrors the competition gate: 1–200 chars, not blank,
// single line). Fail loudly instead of ever writing an invalid entry.
function validateEntry(text: string): void {
  if (text.length < 1 || text.length > 200 || text.trim().length === 0) {
    throw new Error(`entry length ${text.length} is outside the 1-200 gate`);
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
}

validateEntry(LINE);
writeFileSync("/output/entry.txt", LINE, "utf8");
