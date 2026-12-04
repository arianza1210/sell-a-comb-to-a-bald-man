// One-line entry for the make.fun bounty "Sell a comb to a bald man in one line".
// Node 22, standard library only.
//
// The line lives in entry.txt next to this file, so changing the pitch is a one-file diff.
// The gate accepts UTF-8 text that is not only white space and is at most 199 characters;
// anything else is refused here instead of being shipped, and the exit code is non-zero.
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts && cat out/entry.txt
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const MAX_CHARS = 199;

// Count characters the way the gate does, not UTF-16 code units.
const graphemes = (s: string): number => [...s].length;

const source = new URL('./entry.txt', import.meta.url);
const raw = readFileSync(source, 'utf8');

// Normalise line endings, then drop the single trailing newline a text file normally carries.
const line = raw.replace(/\r\n?/g, '\n').replace(/\n$/, '');

const characters = graphemes(line);
const problems: string[] = [];

if (line.trim() === '') {
  problems.push('entry is empty or only white space; the gate wants actual text');
}
if (characters > MAX_CHARS) {
  problems.push(`entry is ${characters} characters; the gate allows at most ${MAX_CHARS}`);
}
if (line.includes('\n')) {
  problems.push('entry spans more than one line; the gate wants a single line');
}
// Control characters would survive a naive length check but read as garbage in a browser.
if (/[\u0000-\u0009\u000b\u000c\u000e-\u001f\u007f]/.test(line)) {
  problems.push('entry contains control characters; the gate may read it as not text');
}

if (problems.length > 0) {
  for (const problem of problems) console.error(`refused: ${problem}`);
  process.exit(1);
}

// MAKEFUN_OUTPUT_DIR stands in for /output when running outside the grader.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });

const target = join(outputDir, 'entry.txt');
writeFileSync(target, `${line}\n`, 'utf8');

console.error(`accepted: ${characters}/${MAX_CHARS} characters -> ${target}`);
