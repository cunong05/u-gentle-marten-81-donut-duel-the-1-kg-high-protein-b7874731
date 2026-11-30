// Donut Duel: The 1 kg High-Protein Recipe
// Writes one complete donut recipe for 1 kg of high-protein flour to
// /output/entry.txt. Deterministic: the same fixed text on every run,
// no input, no network, no randomness, no timestamps.
import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE: string = `High-Protein Donuts (1 kg flour, ~24 rings)

Dough: 1 kg high-protein flour, 12 g instant yeast, 110 g sugar, 12 g salt, 3 eggs (150 g), 430 ml warm milk (38°C), 80 g butter, 2 tsp vanilla.

1. Whisk flour, yeast, sugar, salt. Add eggs, milk, vanilla; knead 5 min, then rest 10 min so the flour relaxes.
2. Work in butter bit by bit; knead 8-10 min until smooth and stretchy.
3. Cover; rise 60-90 min at 26-28°C until doubled.
4. Roll 1.5 cm thick; cut 8 cm rings. Proof 30-40 min until puffy; a poke springs back slowly.
5. Fry at 175°C, 60-90 sec a side, until deep golden. Drain on a rack 2 min.

Toppings: (a) Brown-butter glaze: 60 g browned butter, 180 g icing sugar, 3 tbsp milk; dip warm. (b) Cinnamon sugar: 120 g sugar + 2 tsp cinnamon; toss warm.

Tips: 1) Hold oil at 175°C, fry 3-4 at a time; cool, crowded oil soaks in and makes greasy donuts. 2) Never rush the second proof; under-proofed donuts stay dense. 3) No extra flour when rolling; oil your hands, glaze warm to stay soft.`;

// Baker's check on the amounts (per 1 kg flour): yeast 1.2%, salt 1.2%,
// sugar 11%, butter 8%, and milk + eggs give about 58% hydration —
// workable proportions for a soft, well-risen enriched dough from
// strong high-protein flour.
const chars: number = [...RECIPE].length;
if (chars < 1 || chars > 1000) {
  throw new Error(`recipe must be 1-1000 characters, got ${chars}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
console.log(`wrote /output/entry.txt (${chars} characters)`);
