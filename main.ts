// SPDX-License-Identifier: MIT
// Your Dog's One-Line Yelp Review of Living With You.
//
// This program writes one line — a Yelp-style review of living with its
// owner, told by the dog itself — to /output/entry.txt. The line has to
// stay a single line of at most 199 characters, so the program checks
// that limit itself before it writes anything.
import { mkdirSync, writeFileSync } from "node:fs";

// The review, in the dog's own words: three stars, because the human
// took over the dog's bed under the desk as a footrest — and then had
// the nerve to look shocked when the dog answered by napping on the
// keyboard in the middle of a call. The crumbs under the desk, though,
// are five stars, and the lease gets renewed.
const review =
  "★★★☆☆ — My human turned my bed under his desk into a footrest, " +
  "then acts shocked when I nap on his keyboard mid-call. The crumbs " +
  "are five stars, though. Renewing.";

// A review that is empty, spills onto a second line, or runs past the
// 199-character cap would fail the gate, so refuse to write it instead.
if (review.length === 0 || review.length > 199 || review.includes("\n")) {
  throw new Error(`review is ${review.length} characters, must be 1-199 on one line`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review, "utf8");
