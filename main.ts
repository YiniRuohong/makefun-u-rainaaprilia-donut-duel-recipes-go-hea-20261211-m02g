// Donut Duel entry artifact writer. Node 22, plain TypeScript, no build step.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

const ENTRY =
  "250g flour, 40g sugar, 8g salt, 8g baking powder, 1 egg, 30g butter, 175C oil, 2min/side. A: 220ml buttermilk, sugar glaze. B: 200ml milk +40g brown butter, maple glaze. Judge: A. B is a smoke alarm.";

const MIN = 1;
const MAX = 199;

if (ENTRY.length < MIN || ENTRY.length > MAX) {
  throw new Error(`entry must be ${MIN}-${MAX} characters, got ${ENTRY.length}`);
}

const output: string = resolve(process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt");

mkdirSync(dirname(output), { recursive: true });
writeFileSync(output, ENTRY, "utf8");

console.log(`wrote ${output} (${ENTRY.length} chars)`);