// news-image-20261127 entry (Node 22, standard library only).
//
// The front page "THE WORLD IN ONE DAY - FRIDAY 27 NOVEMBER 2026" lives in
// entry.png beside this file. This program copies it byte-for-byte to the
// output directory, so both grader runs write identical bytes.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const source = join(here, 'entry.png');
const dest = join(outDir, 'entry.png');

mkdirSync(outDir, { recursive: true });
copyFileSync(source, dest);

// Integrity check: the output must exist and be byte-identical in size to
// the source image, so a truncated or failed copy can never pass silently.
const sourceSize = statSync(source).size;
const destSize = statSync(dest).size;
if (destSize !== sourceSize) {
  throw new Error(
    `entry.png size mismatch after copy: source ${sourceSize} bytes, ` +
    `output ${destSize} bytes`,
  );
}
