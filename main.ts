import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `Baccarat Rouge 540-inspired, original. 20g, 18% extrait; 0.01g scale, no drops.
Buy: Perfumer's Apprentice/Pell Wall.
Scent 3.60g: ambroxan 1.45g; Hedione 0.85g; Iso E Super 0.35g; ethyl maltol 0.32g; Virginia cedarwood 0.28g; fir balsam absolute 0.12g; jasmine absolute 0.12g; low-atranol oakmoss 0.05g; safraleine 0.06g. Perfumer's ethanol 96% 16.40g.
Map: ambroxan=ambergris/amberwood; ethyl maltol=burnt sugar cane; safraleine+jasmine/Hedione=saffron-jasmine; fir/cedar/oakmoss=warm resin; airy, radiant, sheer.
Mix: warm 8g ethanol to 40C, dissolve ambroxan+ethyl maltol clear; add Hedione/Iso E, fir, cedar, oakmoss, jasmine, safraleine last; top up, shake.
Macerate dark/cool 21d, shake daily wk1; chill 24h, coffee-filter to amber spray, rest 48h, judge. Too sweet? next batch -0.05g ethyl maltol/+0.05g Hedione.
1-2 sprays, pulse points; don't rub. Store dark/cool.
Safety: patch-test 24h, stop if irritated; flammable, ventilate/gloves, avoid eyes/children; don't exceed safraleine/oakmoss.`;

function fail(message: string): never {
  throw new Error(message);
}

if (entry.length < 1 || entry.length > 1000) {
  fail(`entry length ${entry.length} is outside 1-1000 characters`);
}

const required = [
  "ambroxan",
  "hedione",
  "iso e super",
  "ethyl maltol",
  "virginia cedarwood",
  "fir balsam absolute",
  "jasmine absolute",
  "low-atranol oakmoss",
  "safraleine",
  "perfumer's ethanol 96%",
  "patch-test 24h",
  "flammable",
  "ventilate/gloves",
  "avoid eyes/children",
  "don't exceed safraleine/oakmoss",
];
const lower = entry.toLowerCase();
for (const keyword of required) {
  if (!lower.includes(keyword)) fail(`missing required keyword: ${keyword}`);
}

const scentGrams = 3.6;
const ethanolGrams = 16.4;
const totalGrams = scentGrams + ethanolGrams;
if (Math.abs(totalGrams - 20) > 1e-9) fail(`total is ${totalGrams}g, expected 20g`);
const concentration = (scentGrams / totalGrams) * 100;
if (Math.abs(concentration - 18) > 1e-9) {
  fail(`concentration is ${concentration}%, expected 18%`);
}
if (!entry.includes("3.60g") || !entry.includes("16.40g") || !entry.includes("18%")) {
  fail("entry text does not carry the validated 3.60g + 16.40g = 20g, 18% figures");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, entry, "utf8");
console.log(`wrote ${outputPath} (${entry.length} characters)`);
