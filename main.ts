// Baccarat Rouge 540: Write the Home Recipe — make.fun entry program.
// Node 22, standard library only. Writes one recipe text (1-1000 chars)
// to $MAKEFUN_OUTPUT_DIR/entry.txt, or /output/entry.txt when unset.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Second pass: BR540 reads airy/radiant, so weight shifts from the
// heavy absolutes (fir, jasmine, oakmoss) and cedar toward ambroxan
// and Hedione, safraleine rises for the saffron top, and ethyl
// maltol eases so the burnt-sugar note stays sheer, not cloying.
// A 48h rest after filtering avoids judging a freshly disturbed mix.
const entry: string = `Baccarat Rouge 540-inspired, original. 20g, 18% extrait; 0.01g scale, no drops.
Buy: Perfumer's Apprentice/Pell Wall.
Scent 3.60g: ambroxan 1.45g; Hedione 0.85g; Iso E Super 0.35g; ethyl maltol 0.32g; Virginia cedarwood 0.28g; fir balsam absolute 0.12g; jasmine absolute 0.12g; low-atranol oakmoss 0.05g; safraleine 0.06g. Perfumer's ethanol 96% 16.40g.
Map: ambroxan=ambergris/amberwood; ethyl maltol=burnt sugar cane; safraleine+jasmine/Hedione=saffron-jasmine; fir/cedar/oakmoss=resin; airy, not heavy.
Mix: warm 8g ethanol to 40C, dissolve ambroxan+ethyl maltol clear; add Hedione/Iso E, fir, cedar, oakmoss, jasmine, safraleine last; top up, shake.
Macerate dark/cool 21d, shake daily wk1; chill 24h, coffee-filter to amber spray, rest 48h, then judge. Too sweet? next batch -0.05g ethyl maltol/+0.05g Hedione.
1-2 sprays, pulse points; don't rub. Store dark/cool.
Safety: patch-test 24h, stop if irritated; flammable, ventilate/gloves, avoid eyes/children; don't exceed safraleine/oakmoss.`;

// Deterministic validation before writing: gate length, every weighed
// material, the public-note mapping, process order, and safety notes.
const required: string[] = [
  "ambroxan 1.45g",
  "hedione 0.85g",
  "iso e super 0.35g",
  "ethyl maltol 0.32g",
  "virginia cedarwood 0.28g",
  "fir balsam absolute 0.12g",
  "jasmine absolute 0.12g",
  "low-atranol oakmoss 0.05g",
  "safraleine 0.06g",
  "perfumer's ethanol 96% 16.40g",
  "scent 3.60g",
  "20g",
  "18% extrait",
  "ambergris/amberwood",
  "burnt sugar cane",
  "saffron-jasmine",
  "safraleine last",
  "airy, not heavy",
  "macerate dark/cool 21d",
  "rest 48h, then judge",
  "patch-test 24h",
  "flammable",
  "store dark/cool",
];

// Arithmetic: nine scent materials sum to 3.60 g; scent + ethanol is
// the 20.00 g batch; 3.60 / 20.00 is the stated 18% extrait strength.
// Per-material caps (share of finished batch) guard against a
// decimal-point slip in a potent material such as safraleine or
// oakmoss when the recipe is edited; they are design guardrails,
// not regulatory limits.
interface Material {
  name: string;
  grams: number;
  maxFinalPct: number;
}
const materials: Material[] = [
  { name: "ambroxan", grams: 1.45, maxFinalPct: 8 },
  { name: "Hedione", grams: 0.85, maxFinalPct: 5 },
  { name: "Iso E Super", grams: 0.35, maxFinalPct: 3 },
  { name: "ethyl maltol", grams: 0.32, maxFinalPct: 3 },
  { name: "Virginia cedarwood", grams: 0.28, maxFinalPct: 3 },
  { name: "fir balsam absolute", grams: 0.12, maxFinalPct: 2 },
  { name: "jasmine absolute", grams: 0.12, maxFinalPct: 2 },
  { name: "low-atranol oakmoss", grams: 0.05, maxFinalPct: 0.5 },
  { name: "safraleine", grams: 0.06, maxFinalPct: 0.3 },
];
const scentTotalG: number = materials.reduce((sum, m) => sum + m.grams, 0);
const ethanolG: number = 16.4;
const batchTotalG: number = scentTotalG + ethanolG;
if (Math.abs(scentTotalG - 3.6) > 1e-9) {
  throw new Error(`scent materials sum to ${scentTotalG} g, expected 3.60 g`);
}
if (Math.abs(batchTotalG - 20) > 1e-9) {
  throw new Error(`batch totals ${batchTotalG} g, expected 20.00 g`);
}
if (Math.abs((scentTotalG / batchTotalG) * 100 - 18) > 1e-9) {
  throw new Error("scent concentration is not 18% (3.6/20)");
}
for (const material of materials) {
  const finalPct: number = (material.grams / batchTotalG) * 100;
  if (!(material.grams > 0) || finalPct > material.maxFinalPct + 1e-9) {
    throw new Error(
      `${material.name} is ${finalPct.toFixed(3)}% of the final batch, ` +
        `above its ${material.maxFinalPct}% sanity cap`,
    );
  }
}

const lower: string = entry.toLowerCase();
const missing: string[] = required.filter((k) => !lower.includes(k));
if (entry.trim().length === 0 || entry.length < 1 || entry.length > 1000) {
  throw new Error(`entry length ${entry.length} outside gate 1-1000 characters`);
}
if (missing.length > 0) {
  throw new Error(`entry missing required keywords: ${missing.join(", ")}`);
}
// Reproducible home blending is by weight: "drop(s)" may appear only
// in the phrase "no drops", never as a measure.
const withoutNoDrops: string = lower.replaceAll("no drops", "");
if (/\bdrops?\b/.test(withoutNoDrops)) {
  throw new Error('entry uses "drop(s)" as a measure; weigh in grams instead');
}

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath: string = join(outDir, "entry.txt");
writeFileSync(outPath, entry, "utf8");
console.log(`wrote ${outPath} (${entry.length} characters)`);
