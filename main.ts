// Donut Duel entry artifact writer. Node 22, plain TypeScript, no build step.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

const ENTRY =
  "Buttermilk vs. brown-butter maple. Both: 2 cups flour, 1 tbsp sugar, 1 tsp salt, 1 egg, 3/4 cup buttermilk, 375F oil, 90 sec a side. Buttermilk is forgiving; brown butter is worth the smoke alarm.";

const output: string = resolve(process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt");

if (ENTRY.length < 1 || ENTRY.length > 199) {
  throw new Error(`entry must be 1-199 characters, got ${ENTRY.length}`);
}

mkdirSync(dirname(output), { recursive: true });
writeFileSync(output, ENTRY, "utf8");

console.log(`wrote ${output} (${ENTRY.length} chars)`);