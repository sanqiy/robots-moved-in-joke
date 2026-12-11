// robots-moved-in-joke — one original one-line joke about robots
// taking over everyday life. Writes the joke to /output/entry.txt
// (the gate requires UTF-8 text, 1-240 characters, not only
// whitespace) and prints it to stdout.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const JOKE =
  "My robot vacuum stopped cleaning and started herding all the dirt into one neat pile by the door — it's not tidying, it's building a case against the dog.";

const outPath = "/output/entry.txt";

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, JOKE, "utf8");
console.log(JOKE);
