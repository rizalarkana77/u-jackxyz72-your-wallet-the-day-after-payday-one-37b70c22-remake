import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Remake angle: the original entry was a sultan yesterday, left with
// Rp7.300, a fridge installment receipt, and a broken saving promise.
// This one drops the sultan and the fridge. The wallet measures payday
// in hours survived: rent took the big bills first, then the cousin's
// wedding envelope — the obligation you cannot skip without family
// group-chat consequences — took the rest. What is left rattles:
// Rp2,700 in coins and a free parking stub, proof it once went places.
const line =
  "I survived payday for six hours: rent took the big bills, my cousin's wedding envelope took the rest, and now I rattle with Rp2,700 and a free parking stub.";

const length = [...line].length;
if (length < 1 || length > 200) {
  throw new Error(`gate: entry.txt must be 1-200 characters, got ${length}`);
}
if (line.includes("\n") || line.includes("\r") || line.trim() !== line) {
  throw new Error("line must be one trimmed line");
}
for (const detail of ["six hours", "wedding envelope", "Rp2,700"]) {
  if (!line.includes(detail)) {
    throw new Error(`line must keep its exact wallet detail: ${detail}`);
  }
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(`entry.txt written: ${length} characters, one line`);
