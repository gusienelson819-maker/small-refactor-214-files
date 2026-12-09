// Small Refactor, 214 Files, One Line entry (Node 22, standard library only).
// Writes the one-line commit message to entry.txt in the output directory
// and exits 0.

import { chmodSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const LINE =
  'refactor: small cleanup (214 files changed, 3 deleted, 1 agent missing)';

// The scorer accepts UTF-8 text of 1 to 140 characters, not only white
// space; fail loudly rather than hand in an invalid entry if the line is
// ever edited past the limit or blanked out.
if (LINE.trim().length < 1 || LINE.length > 140) {
  console.error(`entry.txt must be 1-140 characters, got ${LINE.length}`);
  process.exit(1);
}

// The bounty is one single-line commit message about a refactor that
// touched 214 files, so an edit that drops the file count or adds a
// second line fails here instead of before the judge.
if (!LINE.startsWith('refactor:') || !LINE.includes('214 files') || LINE.includes('\n')) {
  console.error('entry.txt must be one refactor: line mentioning 214 files');
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
const entryPath = join(OUTPUT_DIR, 'entry.txt');
writeFileSync(entryPath, LINE + '\n', 'utf8');
chmodSync(entryPath, 0o644);
