import * as fs from "node:fs";

// One sentence, one unpopular truth: the "quick question" is never
// quick for the person who receives it. A Slack DM that looks like
// nine seconds of typing quietly costs the other person forty minutes
// of rebuilt focus — and the polite speed of the reply is exactly what
// hides the cost, so the sender never learns what they took. The line
// is built on the winner pattern: concrete nouns (Slack, forty minutes,
// nine seconds), a turn in the last clause (answered fast so you'd
// never know), and a quoted artifact ("quick question") — the sting is
// that the courtesy itself is the cover-up.
const text =
  "Your 'quick question' Slack message cost someone forty minutes of focus, and they answered it in nine seconds so you'd never know.";

// Gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
// not only whitespace, exactly one sentence. The line is 22 words and
// 130 characters, all ASCII, so the file is 130 bytes. The gate counts
// characters.
if (text.length !== 130) {
  throw new Error(`Expected the 130-character truth, got ${text.length}`);
}
if (text.length < 1 || text.length > 200) {
  throw new Error(`Expected 1-200 characters, got ${text.length}`);
}
if (text.trim().length === 0) {
  throw new Error("Entry must not be only whitespace");
}
if (text.includes("\n") || text.includes("\r")) {
  throw new Error("Entry must be a single line");
}
if ((text.match(/\./g) || []).length !== 1 || !text.endsWith(".")) {
  throw new Error("Entry must be exactly one sentence");
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", text, "utf8");
