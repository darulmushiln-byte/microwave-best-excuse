// The Microwave's Best Excuse — program/v1 entry.
// Writes one line, in the microwave's own voice, to /output/entry.txt.
// Deterministic: the same bytes on every run. No network, no input.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "My magnetron called in sick, so I covered its shift by spinning the plate and beeping like everything was fine. The food bought it. You didn't.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
