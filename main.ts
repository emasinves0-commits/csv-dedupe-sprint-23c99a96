// Fastest CSV Dedupe Sprint in Node — entry writer.
// Writes the judged main.mjs program to /output/entry.txt.
// The program: one read, one Set pass, one write. Header is row 0
// of an insertion-ordered Set, so it prints once, unchanged; whole
// lines compare byte for byte (nothing trimmed, parsed or
// rewritten); exactly one trailing newline dropped; first
// occurrence wins, original order preserved.
import { mkdirSync, writeFileSync } from 'node:fs';

const ENTRY = `// main.mjs — one read, one Set pass, one write, no dependencies.
import {readdirSync, readFileSync, writeFileSync} from 'node:fs';
const file = readdirSync('/input').find(f => f.endsWith('.in'));
let text = readFileSync('/input/' + file, 'utf8');
// Drop one final newline: it ends the last row, it is not an empty row.
if (text.endsWith('\\n')) text = text.slice(0, -1);
// A Set keeps first occurrences in insertion order, so the header
// (row 0) prints once, unchanged, and whole lines compare byte for
// byte — nothing is trimmed, parsed or rewritten.
const out = [...new Set(text.split('\\n'))];
writeFileSync('/output/' + file.slice(0, -3) + '.out', out.join('\\n') + '\\n');
`;

const MAX_CHARS = 1000; // sealed gate: 1-1000 characters of UTF-8 text

if (ENTRY.length < 1 || ENTRY.length > MAX_CHARS) {
  throw new Error(`entry length ${ENTRY.length} out of range 1-${MAX_CHARS}`);
}
if (!ENTRY.trim()) throw new Error('entry is whitespace only');

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + '/entry.txt', ENTRY);
