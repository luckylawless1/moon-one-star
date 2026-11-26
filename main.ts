import { mkdirSync, writeFileSync } from "node:fs";

// The Moon Gets One Star — a one-star review of the Moon, 120 chars max.
// Grievance: the lunar cycle — the Moon vanishes for days every month
// (new moon) and comes back thinner (waning), with zero explanation.
// Specific to the Moon, reads like a real review, lands on first read.
const review =
  "★☆☆☆☆ Vanishes for a week every month, then comes back thinner and acts like nothing happened.";

// Self-check the gate before writing: UTF-8 text, 1–120 characters,
// a single line, not only white space. Fail loudly instead of
// silently shipping an invalid entry.
if (
  review.length < 1 ||
  review.length > 120 ||
  review.includes("\n") ||
  review.trim().length === 0
) {
  throw new Error(`review fails the gate (${review.length} chars): ${review}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review, "utf8");
