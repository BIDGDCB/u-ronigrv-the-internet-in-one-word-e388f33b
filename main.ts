// The Internet in One Word.
// One word for the whole internet: "doomscroll" — the activity the
// internet was, in the end, built to enable. It is funny because it is
// true, fitting because it names what everyone actually does online,
// and surprising because it is a verb pretending to be a diagnosis.
//
// Run: node main.ts  (writes /output/entry.txt; override with
// MAKEFUN_OUTPUT_DIR for a local run)
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUT = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const ENTRY = 'doomscroll';

if ([...ENTRY].length > 30) throw new Error('entry over 30 characters');
if (!ENTRY.trim()) throw new Error('entry is empty');
if (ENTRY.trim().split(/\s+/).length !== 1) throw new Error('entry must be a single word');
if (ENTRY.includes('\n')) throw new Error('entry must be a single line');

mkdirSync(OUT, { recursive: true });
writeFileSync(join(OUT, 'entry.txt'), ENTRY, 'utf8');
console.log(ENTRY);
