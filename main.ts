// Empty Mug, 3 PM: one text from a desk mug begging for an afternoon refill.
import { mkdirSync, writeFileSync } from "node:fs";

const text =
  "hey, 3pm check-in: you've refilled your water bottle twice, I've had nothing since 9. refill me before your 3:30 call meets uncaffeinated you.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
