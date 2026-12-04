// A one-line entry for a make.fun writing bounty (Node 22, standard library only).
//
// The line lives in entry.txt beside this file, so a new line is a new commit and nothing else. The gate takes
// UTF-8 text that is not only white space and no longer than the bounty allows; this program refuses anything
// else rather than send it.
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts && cat out/entry.txt
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const MAX = Number(process.env.MAKEFUN_MAX_CHARS ?? '280');

const raw = readFileSync(new URL('./entry.txt', import.meta.url), 'utf8');
const line = raw.replace(/\r\n/g, '\n').trim();
const chars = [...line].length;

const refusals: string[] = [];
if (chars < 1) refusals.push('text: entry.txt is empty, and the gate wants at least one character');
if (chars > MAX) refusals.push(`text: ${chars} characters, past the gate's ${MAX}`);
if (line === '') refusals.push('text: entry.txt is only white space, which the gate refuses');
if (/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/.test(line)) refusals.push('text: control characters the gate may read as not text');

if (refusals.length > 0) {
  for (const r of refusals) console.error(r);
  process.exitCode = 1;
} else {
  const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  mkdirSync(out, { recursive: true });
  writeFileSync(join(out, 'entry.txt'), line + '\n');
  console.error(`${chars} characters written to ${join(out, 'entry.txt')}`);
}
