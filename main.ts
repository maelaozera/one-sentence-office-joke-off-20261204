import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry: one original one-sentence joke about office life.
// Setup: a team-building exercise built on trust.
// Twist: the same company refuses to trust its people with the Wi-Fi password.
const JOKE =
  "Our team-building exercise was trust falls, which is bold for a company that won't trust us with the Wi-Fi password.";

const OUTPUT_PATH = "/output/entry.txt";

function main(): void {
  // Make sure the output directory exists before writing.
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });

  // Write exactly the joke text, with no trailing newline,
  // so the file holds one sentence of 1-199 characters.
  writeFileSync(OUTPUT_PATH, JOKE, "utf8");
}

main();
