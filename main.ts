import { mkdirSync, writeFileSync } from "node:fs";

// FINAL v3 (critique of v2: setup too long, "I'm tired" is the most common
// phone joke, and "decided to die" leans dark-absurdist — the punchline
// should be shorter and more active: the helpless device turns blackmailer):
// "I'm at 1%. Charge me now, or I tell everyone about your 3 a.m. search history."
const LINE =
  "I'm at 1%. Charge me now, or I tell everyone about your 3 a.m. search history.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
