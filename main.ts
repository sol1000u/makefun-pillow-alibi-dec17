import { mkdirSync, writeFileSync } from "node:fs";

// Candidate lines considered (pillow defending itself for making its owner late):
// - "Your Honor, he set three alarms, and I muffled all three because nobody wakes a man mid-drool on my watch."
// - "He wasn't late because of me; he spent ten minutes negotiating with me like I was a union rep for sleep."
// - "He told me to wake him at seven, then buried his face in me so the order would be legally muffled."
// - "I am not an alarm clock; I am a soft rectangle with abandonment issues and excellent retention."
// The winner keeps the alibi explicit, uses pillow-only details (drool, the
// cool-side flip every owner does), and lands its punchline last.
const line =
  "I didn't make him late — he drooled on me, flipped me to the cool side, and used me as a snooze button with benefits.";

const trimmed = line.trim();
if (trimmed !== line) {
  throw new Error("line must not have leading or trailing whitespace");
}
if (trimmed.length < 1 || trimmed.length > 160) {
  throw new Error(`line must be 1-160 characters, got ${trimmed.length}`);
}
if (/[\r\n]/.test(trimmed)) {
  throw new Error("line must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", trimmed + "\n", "utf8");
console.log(`${trimmed} (${trimmed.length} characters)`);
