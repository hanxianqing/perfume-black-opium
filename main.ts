// A beginner DIY perfume recipe inspired by the publicly known notes of
// Black Opium: coffee, vanilla, jasmine, orange blossom, pear, pink pepper,
// patchouli, cedar. Exact grams for a 30 ml batch, plain vodka as the
// kitchen-friendly alcohol, 4 weeks maceration, and a patch test. The gate
// allows 1 to 1000 characters; this recipe is checked at run time.
// The file is written with no trailing newline.
import * as fs from "node:fs";
import * as path from "node:path";

const recipe =
  "Black Opium-inspired kitchen blend, 30 ml. Weigh into a clean glass bottle: perfumer\u2019s alcohol 24.0 g (plain vodka works); coffee absolute 0.6 g; vanilla absolute 1.2 g; jasmine absolute 0.5 g; orange blossom absolute 0.4 g; pear essence 0.3 g; pink pepper oil 0.3 g; patchouli 0.4 g; cedarwood 0.5 g. That is 4.2 g of oils in 24.0 g of alcohol, about 15% strength. Cap, shake 30 seconds, then rest 4 weeks in a cool dark cupboard, shaking once a week; chill overnight and strain through a coffee filter. Patch test: one drop on your inner arm, wait 24 hours; if it reddens or itches, dilute half-and-half with alcohol and retest. Keep off broken skin and out of sunlight.";

const ceiling = 1000;
const n = [...recipe].length;
if (n < 1 || n > ceiling) {
  throw new Error(`recipe is ${n} characters; the gate allows 1 to ${ceiling}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), recipe, "utf8");
console.log(recipe);
console.error(`entry.txt: ${n} characters`);
