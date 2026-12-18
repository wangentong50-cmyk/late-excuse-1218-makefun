import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "Sorry I'm late: my alarm and I had a fight — it screamed, I hit snooze three times, and this morning it finally left me for the neighbor.";
const MAX_CHARS = 140;

function validate(text: string): void {
  if (!text.trim()) throw new Error("entry is empty");
  if (text.includes("\n")) throw new Error("entry must be a single line");
  if (text.length > MAX_CHARS)
    throw new Error(`entry is ${text.length} chars, limit is ${MAX_CHARS}`);
  if (!/late/i.test(text)) throw new Error("entry must mention being late");
  if (!/alarm/i.test(text)) throw new Error("entry must keep the alarm-clock gag");
}

function checkMargin(text: string, limit: number): void {
  const margin = limit - text.length;
  if (margin < 0) throw new Error(`over limit by ${-margin} chars`);
  console.log(`margin: ${margin} chars under the ${limit} limit`);
}

validate(ENTRY);
checkMargin(ENTRY, MAX_CHARS);
const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, ENTRY, { encoding: "utf8", mode: 0o644 });
console.log(`wrote ${ENTRY.length} chars to ${out}`);
