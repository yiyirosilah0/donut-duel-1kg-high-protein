import * as fs from "node:fs";
import * as path from "node:path";

const entry = `Donut Duel: 1 kg High-Protein Donuts (28 donuts, ~65 g each)

Dough: 1000 g high-protein flour, 12 g instant yeast, 120 g sugar, 15 g salt, 4 large eggs (~200 g), 400 ml whole milk, 100 g softened butter. Total ~1.8 kg.

Mix all, knead 10-12 min until smooth and windowpane. Bulk proof 60-90 min until doubled. Roll 1.5 cm thick, cut 8 cm rings. Shaped proof 30-45 min until puffy; poke test: springs back slowly.

Fry at 170-175°C, 60-90 s per side until deep golden. Drain on a wire rack.

Topping 1 - vanilla sugar glaze: 200 g powdered sugar + 3 tbsp milk + 1 tsp vanilla; dip while warm.
Topping 2 - chocolate ganache glaze: 150 g dark chocolate + 100 ml warm cream; dip, add sprinkles.

Tips: 1) Keep oil at 170-175°C with a thermometer; cooler oil makes greasy donuts, hotter oil burns the outside, raw inside. 2) Don't over-proof shaped rings or they collapse in oil - trust the poke test. 3) Drain on a rack, never paper towels, and glaze while warm for a thin, even coat.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), entry, "utf8");
console.log(`Wrote entry.txt (${entry.length} chars) to ${outDir}`);
