// Writes the visit text to <output dir>/entry.txt.
// Usage: MAKEFUN_OUTPUT_DIR=out node main.ts   (the output dir defaults to /output)
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { visit } from './visit.ts';

// make.fun gate: 1 to 1000 characters, not only white space.
const MAX_CHARS = 1000;

if (visit.trim().length === 0) {
  throw new Error('Visit text in visit.ts is empty or only white space; the gate needs 1 to 1000 characters.');
}
if (visit.length > MAX_CHARS) {
  throw new Error(
    `Visit text in visit.ts is ${visit.length} characters, ${visit.length - MAX_CHARS} over the ${MAX_CHARS}-character limit.`,
  );
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });

const outputFile = join(outputDir, 'entry.txt');
writeFileSync(outputFile, visit, 'utf8');
console.log(`Wrote ${outputFile} (${visit.length} characters)`);
