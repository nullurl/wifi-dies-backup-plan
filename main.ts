// Wi-Fi Dies, One Sentence: The Funny Backup Plan
// Writes exactly one funny sentence to /output/entry.txt.
// Gate: UTF-8 text, 1-240 characters, not only whitespace, one line,
// no links, no account names, no personal details, no file references.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LIMIT = 240;
const OUT = "/output/entry.txt";

// The backup plan, staged like an emergency drill nobody asked for:
// first the router gets its ritual reboot, then the household gets
// rebranded as a rugged off-grid expedition, candlelight and all.
const plan = [
  "When the Wi-Fi dies completely, I reboot the router, then myself:",
  "candlelight, a paper book, and dramatically announcing \"we live",
  "off-grid now\" to people sitting three feet away in the same house.",
].join(" ");

function checkGate(text: string): void {
  if (text.length < 1 || text.length > LIMIT) {
    throw new Error(`sentence is ${text.length} chars, gate allows 1-${LIMIT}`);
  }
  if (text.trim().length === 0) throw new Error("sentence is only whitespace");
  if (text.includes("\n")) throw new Error("sentence must stay on one line");
  if (/https?:|www\.|@/.test(text)) {
    throw new Error("sentence must carry no links or account names");
  }
  if (Buffer.from(text, "utf8").toString("utf8") !== text) {
    throw new Error("sentence is not clean UTF-8");
  }
}

checkGate(plan);
mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, plan + "\n", "utf8");

// Read back what the grader will read and refuse to leave a bad file.
const written = readFileSync(OUT, "utf8").replace(/\n$/, "");
if (written !== plan) throw new Error("read-back does not match the sentence");
checkGate(written);
console.log(`wrote ${written.length} chars to ${OUT}`);
