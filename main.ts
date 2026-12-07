// Deterministic one-line excuse for 47 tabs over one typo.
// No network, randomness, clock, or input is used; the line never changes.
// The program only creates /output and writes entry.txt as UTF-8.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
    "The typo was 'teh', so I opened 47 tabs to check whether English had been wrong all along and I was the correction.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
