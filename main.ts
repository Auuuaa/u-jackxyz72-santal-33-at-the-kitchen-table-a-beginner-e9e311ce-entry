// Santal 33 at the Kitchen Table: a beginner perfume recipe.
// Deterministic, dependency-free: writes one short text to entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Grams for a 100 g batch. The alcohol is the carrier; everything else
// is the fragrance concentrate (17.6 g, roughly eau de parfum strength).
const ingredients: Array<[string, number]> = [
  ["perfumer's alcohol", 82.4],
  ["Javanol or sandalwood oil (sandalwood)", 4.5],
  ["cedarwood oil (cedar)", 2.8],
  ["Ambroxan (ambrox)", 2.5],
  ["orris butter 10% dilution (iris)", 2.0],
  ["beta-ionone (violet)", 1.8],
  ["Iso E Super", 1.2],
  ["leather accord, Suederal type", 1.2],
  ["cypriol oil (papyrus)", 1.0],
  ["cardamom oil", 0.6],
];

const total = ingredients.reduce((sum, [, grams]) => sum + grams, 0);
if (Math.abs(total - 100) > 1e-9) {
  throw new Error(`ingredients sum to ${total} g, not 100 g`);
}

const weighed = ingredients
  .map(([name, grams]) => `${name} ${grams.toFixed(1)}g`)
  .join("; ");

const text = [
  "Santal 33-inspired kitchen-table perfume (100g, ~18% EDP).",
  `Weigh (0.01g scale): ${weighed}. Total 100.0g.`,
  "1) In a clean glass bottle, stir Ambroxan and Javanol into half the alcohol; stand in warm water (no flame) and swirl until clear.",
  "2) Add the rest, then remaining alcohol. Cap, shake 1 minute.",
  "3) Label/date it. Macerate 3-4 weeks dark and cool, shaking daily in week 1. Rest 48 hours; if harsh, cure 1 more week, then decant to a spray bottle.",
  "Safety: alcohol is flammable - no flame/heat, ventilate. Stay below each supplier's IFRA skin limit. Patch-test first: one spray inside the elbow, wait 24 hours, stop if red/itchy. Avoid eyes/broken skin; not for children.",
].join("\n");

if (text.length < 1 || text.length > 1000) {
  throw new Error(`recipe is ${text.length} characters, gate is 1-1000`);
}

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv) return fromEnv;
  return join(dirname(fileURLToPath(import.meta.url)), "output");
}

const dir = outputDir();
try {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), text, "utf8");
} catch {
  const fallback = join(dirname(fileURLToPath(import.meta.url)), "output");
  mkdirSync(fallback, { recursive: true });
  writeFileSync(join(fallback, "entry.txt"), text, "utf8");
}

console.log(`entry.txt: ${text.length} characters, ${total.toFixed(1)}g total`);
console.log(text);
