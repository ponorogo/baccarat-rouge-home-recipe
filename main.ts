// Baccarat Rouge 540: Write the Home Recipe — make.fun entry program.
// Node 22, standard library only. Writes one recipe text (1-1000 chars)
// to $MAKEFUN_OUTPUT_DIR/entry.txt, or /output/entry.txt when unset.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revision pass: Norlimbanol 0.10g makes the amberwood spine explicit,
// funded by ambroxan 1.45g -> 1.35g so the scent total stays 3.60g in
// a 20g, 18% extrait. Each material also shows its % of batch, day
// 7/14/21 checkpoints say how to judge settling, and +4.00g ethanol
// gives an exact lighter 15% EDP (3.60g scent / 24g total). Buying
// sources, a specific coffee-filter step, and a too-sweet tweak
// (-0.05g maltol / +0.05g ambroxan next batch, net zero so the 3.60g
// scent total is preserved) were added, funded by dropping the
// jasmine/Hedione lift note, "original", pulse points, and the "(24g)"
// restatement, and by tightening list spacing, to stay inside the
// 1000-character gate without touching any material % or safety line.
const entry: string = `Baccarat Rouge 540-inspired, airy cotton-candy mineral. 20g 18% extrait, 0.01g scale, no drops. Buy: Pell Wall/Perfumer's Apprentice.
Scent 3.60g (g/%): ambroxan 1.35/6.75,Hedione 0.85/4.25,Iso E Super 0.35/1.75,ethyl maltol 0.32/1.6,Virginia cedarwood 0.28/1.4,fir balsam abs 0.12/0.6,jasmine abs 0.12/0.6,Norlimbanol 0.10/0.5,safraleine 0.06/0.3,low-atranol oakmoss 0.05/0.25; perfumer's ethanol 96% 16.40g.
Safraleine=saffron, ambroxan+Norlimbanol=amberwood, maltol=burnt sugar, fir=balsam.
Mix: 8g ethanol 40C, dissolve ambroxan+ethyl maltol; add rest, safraleine last; top up/shake.
Macerate dark 21d, shake daily wk1. d7 sharp saffron; d14 sugar-amber melds; d21 no bite, mineral-sweet=settled. Chill 24h, coffee-filter, rest 2d.
1-2 sprays, don't rub; store dark/cool. 15% EDP: +4.00g ethanol. Too sweet? Next: -0.05g maltol/+0.05g ambroxan.
Safety: patch-test 24h, stop if irritated; don't exceed safraleine/Norlimbanol/oakmoss (low-atranol only); flammable, ventilate, avoid eyes/children.`;

// Deterministic validation before writing: gate length, buying
// sources, every weighed material with its % of batch, the
// saffron-amberwood-balsam spine, process order, settling
// checkpoints, the coffee-filter step, the 15% dilution, the
// too-sweet tweak, and safety.
const required: string[] = [
  "ambroxan 1.35/6.75",
  "hedione 0.85/4.25",
  "iso e super 0.35/1.75",
  "ethyl maltol 0.32/1.6",
  "virginia cedarwood 0.28/1.4",
  "fir balsam abs 0.12/0.6",
  "jasmine abs 0.12/0.6",
  "norlimbanol 0.10/0.5",
  "safraleine 0.06/0.3",
  "low-atranol oakmoss 0.05/0.25",
  "perfumer's ethanol 96% 16.40g",
  "scent 3.60g",
  "20g",
  "18% extrait",
  "airy cotton-candy mineral",
  "buy: pell wall/perfumer's apprentice",
  "safraleine=saffron",
  "ambroxan+norlimbanol=amberwood",
  "maltol=burnt sugar",
  "fir=balsam",
  "safraleine last",
  "macerate dark 21d",
  "d7 sharp saffron",
  "d14 sugar-amber melds",
  "d21 no bite, mineral-sweet=settled",
  "coffee-filter",
  "rest 2d",
  "15% edp: +4.00g ethanol",
  "too sweet? next: -0.05g maltol/+0.05g ambroxan",
  "patch-test 24h",
  "don't exceed safraleine/norlimbanol/oakmoss",
  "(low-atranol only)",
  "flammable",
  "store dark/cool",
];

// Arithmetic: ten scent materials sum to 3.60 g; scent + ethanol is
// the 20.00 g batch; 3.60 / 20.00 is the stated 18% extrait strength,
// and each material's % of batch is grams / 20 * 100. Adding 4.00 g
// ethanol gives 3.60 / 24.00 = 15% for the lighter EDP option.
// Per-material caps (share of finished batch) guard against a
// decimal-point slip in a potent material such as safraleine,
// Norlimbanol, or oakmoss when the recipe is edited; they are design
// guardrails, not regulatory limits.
interface Material {
  name: string;
  grams: number;
  maxFinalPct: number;
}
const materials: Material[] = [
  { name: "ambroxan", grams: 1.35, maxFinalPct: 8 },
  { name: "Hedione", grams: 0.85, maxFinalPct: 5 },
  { name: "Iso E Super", grams: 0.35, maxFinalPct: 3 },
  { name: "ethyl maltol", grams: 0.32, maxFinalPct: 3 },
  { name: "Virginia cedarwood", grams: 0.28, maxFinalPct: 3 },
  { name: "fir balsam abs", grams: 0.12, maxFinalPct: 2 },
  { name: "jasmine abs", grams: 0.12, maxFinalPct: 2 },
  { name: "Norlimbanol", grams: 0.1, maxFinalPct: 0.5 },
  { name: "safraleine", grams: 0.06, maxFinalPct: 0.3 },
  { name: "low-atranol oakmoss", grams: 0.05, maxFinalPct: 0.5 },
];
const scentTotalG: number = materials.reduce((sum, m) => sum + m.grams, 0);
const ethanolG: number = 16.4;
const batchTotalG: number = scentTotalG + ethanolG;
const edpExtraEthanolG: number = 4.0;
if (Math.abs(scentTotalG - 3.6) > 1e-9) {
  throw new Error(`scent materials sum to ${scentTotalG} g, expected 3.60 g`);
}
if (Math.abs(batchTotalG - 20) > 1e-9) {
  throw new Error(`batch totals ${batchTotalG} g, expected 20.00 g`);
}
if (Math.abs((scentTotalG / batchTotalG) * 100 - 18) > 1e-9) {
  throw new Error("scent concentration is not 18% (3.6/20)");
}
if (Math.abs((scentTotalG / (batchTotalG + edpExtraEthanolG)) * 100 - 15) > 1e-9) {
  throw new Error("diluted concentration is not 15% (3.6/24)");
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
