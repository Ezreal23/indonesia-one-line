// Indonesia in One Line — one line, 280 chars at most.
// Promotes Indonesia to the world through its beaches, mountains, food,
// culture and people, so a reader who has never been there wants to book
// a flight.
//
// The line: a day in Indonesia in one breath — gamelan over Ubud's rice
// fields at waking, satay for a dollar, waves in Lombok at sleep — then
// the turn: "the cheapest way to feel rich." Concrete senses, not
// adjectives; the price makes the trip feel close and possible; the closer
// sounds like someone who has been there, not a travel advert.
const line =
  "Wake up to gamelan drifting over Ubud's rice fields, eat satay for a dollar, and fall asleep to waves in Lombok — Indonesia is the cheapest way to feel rich.";

import { writeFileSync, mkdirSync } from "node:fs";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, line + "\n", "utf8");

// Self-checks against the gate and the judge brief.
const ok = (c, m) => {
  if (!c) {
    console.error("FAIL:", m);
    process.exit(1);
  }
};
const trimmed = line.trim();
ok(trimmed.length >= 1, "entry must be non-empty");
ok(trimmed.length <= 280, `entry must be 280 chars or fewer, got ${trimmed.length}`);
ok(trimmed === line, "entry must not have surrounding whitespace");
ok(!/\n/.test(trimmed), "entry must be a single line");
ok(/Indonesia/i.test(trimmed), "entry must name Indonesia");
ok(/gamelan|satay|Ubud|Lombok/i.test(trimmed), "entry must show one concrete thing to see, taste or hear");
ok(
  ["gamelan", "satay", "Lombok"].filter((w) => trimmed.includes(w)).length >= 2,
  "entry must stack at least two concrete senses, not one"
);
ok(/cheapest way to feel rich/i.test(trimmed), "entry must end on the closer that makes the trip feel possible");
ok(!/\b(paradise|hidden gem|breathtaking|tropical paradise)\b/i.test(trimmed), "entry must avoid travel-advert cliches");
ok(
  /feel rich\.$/.test(trimmed),
  "entry must end on the punch (the last two words are the payoff)"
);
console.log(`OK: ${trimmed.length} chars — ${trimmed}`);
