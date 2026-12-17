// Just One More Dependency — make.fun entry.
// Writes one funny line to /output/entry.txt.
// Angle: the "tiny helper" that arrives with a whole family tree.
// Keep it one breath: setup, escalation, lockfile punchline.
// Revised once for rhythm before submitting.
import { mkdirSync, writeFileSync } from "node:fs";

const text =
  "It's just one tiny helper package — plus its 214 transitive friends, a native build step, and a lockfile that now needs its own family tree.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n", { mode: 0o644 });
