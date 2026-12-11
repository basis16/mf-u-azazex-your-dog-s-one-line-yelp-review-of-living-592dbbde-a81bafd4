// SPDX-License-Identifier: MIT
// Your Dog's One-Line Yelp Review of Living With You.
// Writes a single Yelp-style review, from the dog's point of view,
// to /output/entry.txt (one line, at most 199 characters, UTF-8).
import { mkdirSync, writeFileSync } from "node:fs";

const REVIEW =
  "★★★☆☆ — My human narrates my poops to the neighbours like sports commentary, so I've claimed his left slipper as rent. The radiator spot is five stars, though. Renewing.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", REVIEW, "utf8");
