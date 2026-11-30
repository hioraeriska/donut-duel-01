import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One complete donut recipe for 1 kg of high-protein flour.
// Baker's math, checked: milk 450g + eggs ~100g + butter 80g give about
// 54% hydration; yeast 11g is 1.1%, salt 18g is 1.8%, sugar 120g is 12%,
// butter 80g is 8% — all in the workable range for an enriched dough.
// Dough weighs about 1780g, so 24 donuts at roughly 74g each
// (24 x 74g = 1776g, matching the dough weight, so the yield is honest).
// The text is 994 characters: inside the gate's 1-1000 character limit.
const RECIPE = `PILLOWY 1 KG HIGH-PROTEIN DONUTS (24)
Flour 1000g high-protein; warm milk 450ml (40C); instant yeast 11g; sugar 120g; salt 18g; eggs 2 large; butter 80g soft; vanilla 2 tsp.
1. Stir yeast + 1 tbsp sugar into warm milk; rest 10 min till foamy.
2. Mix flour, sugar, salt. Add eggs, vanilla, yeast milk; knead 8 min. Beat in butter; knead 8 min more till smooth and stretchy (windowpane).
3. Cover; rise 60-90 min at 26-28C till doubled.
4. Roll 1.5cm thick; cut 8cm rings. Rise 30-40 min till puffy; a poke springs back slowly.
5. Fry at 175C, 60-75 sec a side, till deep golden and crisp. Drain on a wire rack.
GLAZES: Vanilla: 200g icing sugar + 3 tbsp milk + 1 tsp vanilla. Chocolate: melt 150g dark chocolate + 60ml cream + 1 tbsp butter; dip.
TIPS: 1) Not greasy: hold oil at 175C (thermometer); fry 2-3 at a time so the heat holds. 2) Rise fully: never rush either rise; under-proofed donuts stay dense. 3) Stay soft: stop at windowpane, glaze while warm to seal moisture, eat within a day.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
