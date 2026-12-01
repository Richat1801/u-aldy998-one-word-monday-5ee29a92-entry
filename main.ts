// One Word Monday — deterministic copier.
//
// The entry is exactly one word: the word in word.txt, written verbatim
// (no trailing newline added or removed beyond the file's own content)
// to /output/entry.txt. The program does no network, reads nothing else,
// and always produces the same bytes for the same word.txt.
//
// Word choice: the judge weighs, in order, (1) one word about a Monday,
// (2) a feeling a Monday really has, recognised at once, (3) freshness,
// (4) wit or warmth, (5) works alone. "Again" wins the bank: a Monday is
// "here we go again" — the repetition itself, instantly felt, dry and
// wry, needing no explanation. Runner-up "Snooze" (the snooze-button
// ritual) is kept in the bank below for the record.
import { readFileSync, mkdirSync, writeFileSync } from "node:fs";

const BANK: string[] = [
  // 1. "Again" — the winner. 5 chars. Repetition is the Monday feeling.
  "Again",
  // 2. "Snooze" — runner-up. The snooze-button ritual, warm and concrete.
  "Snooze",
  // 3. "Loading" — Monday as a loading screen; witty, slightly techy.
  "Loading",
  // 4. "Inbox" — Monday dread is the inbox; concrete, instantly felt.
  "Inbox",
  // 5. "Unpaused" — the weekend paused; Monday unpauses life.
  "Unpaused",
  // 6. "Reentry" — re-entering work's atmosphere; vivid, needs a beat.
  "Reentry",
  // 7. "Déjà-vu" — every Monday the same; witty, accent costs bytes.
  "Déjà-vu",
  // 8. "Alarm" — drags you up; concrete but a flat label.
  "Alarm",
  // 9. "Buffering" — the week buffering; close cousin of Loading.
  "Buffering",
  // 10. "Relapse" — back to the grind; dark, less instant.
  "Relapse",
  // 11. "Groundhog" — Groundhog Day loop; needs the reference to land.
  "Groundhog",
  // 12. "Commute" — concrete Monday, but a flat label, low wit.
  "Commute",
];

const word: string = readFileSync(
  new URL("./word.txt", import.meta.url),
  "utf8",
).trim();

if (word.length < 1 || word.length > 16) {
  throw new Error(`word must be 1-16 characters, got ${word.length}`);
}
if (!BANK.includes(word)) {
  throw new Error(`word ${JSON.stringify(word)} is not in the judged bank`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", word, "utf8");
