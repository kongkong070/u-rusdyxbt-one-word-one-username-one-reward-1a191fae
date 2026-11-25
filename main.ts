// One Word, One Username, One Reward
// Entry: the entrant's own make.fun username, one word, nothing else.
// No spaces, no padding, no explanation — exactly the handle, 10 chars,
// inside the gate of 1-30 characters.
import { mkdirSync, writeFileSync } from "node:fs";

const username = "kongkong070";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", username, "utf8");
