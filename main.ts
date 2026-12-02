// One-Pound Banana Cake — make.fun entry generator.
//
// Assembles the competition recipe from a config object, checks it
// against the 1-1000 character gate, then writes it to /output/entry.txt.

import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

interface CakeConfig {
  outDir: string;
  fileName: string;
  maxChars: number;
  paragraphs: string[];
}

// Every paragraph of the recipe, in serving order. Keeping the text
// as data (not a giant literal) makes the length check easy to audit.
const cakeConfig: CakeConfig = {
  outDir: "/output",
  fileName: "entry.txt",
  maxChars: 1000,
  paragraphs: [
    "One-Pound Banana Cake",
    "Heat oven to 350F (175C). Grease a 9x5-in (23x13-cm) loaf pan.",
    "1 lb (454 g) each: self-raising flour, soft butter, caster sugar, eggs, very ripe bananas.",
    "Mash the bananas. Beat butter and sugar 3 minutes until pale and fluffy. Add eggs one at a time, beating after each. Fold in the banana, then the flour in two batches, until no dry streaks remain.",
    "Scrape into the pan; bake 55-65 minutes, until a skewer comes out clean and the top springs back.",
    "Cool 10 minutes, then turn out. Slice warm: golden crust, tender moist crumb, deep banana aroma.",
    "Variations: (1) Chocolate swirl: fold 2 tbsp cocoa into half the batter and marble it. (2) Spiced walnut: add 1 tsp cinnamon and 75 g chopped walnuts.",
    "Tips: (1) Moist crumb: stop once the flour vanishes; over-mixing toughens the crumb. (2) Even rise: room-temperature eggs and butter trap air evenly; cold batter bakes lopsided. (3) Banana flavour: use bananas that smell sweet at arm's length; pale firm bananas taste flat.",
  ],
};

function assembleRecipe(cfg: CakeConfig): string {
  return cfg.paragraphs.join("\n");
}

function validateRecipe(text: string, cfg: CakeConfig): void {
  const charCount = [...text].length;
  if (charCount < 1 || charCount > cfg.maxChars) {
    throw new Error(
      `Recipe is ${charCount} chars; the gate needs 1-${cfg.maxChars}.`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("Recipe must not be only whitespace.");
  }
}

async function main(): Promise<void> {
  const recipeText = assembleRecipe(cakeConfig);
  // Gate first: never write a file the scorer would reject.
  validateRecipe(recipeText, cakeConfig);
  // Create the output folder if needed; never remove it.
  await mkdir(cakeConfig.outDir, { recursive: true });
  const targetPath = join(cakeConfig.outDir, cakeConfig.fileName);
  await writeFile(targetPath, recipeText, "utf8");
  console.log(`Wrote ${targetPath} (${[...recipeText].length} chars).`);
}

await main();
