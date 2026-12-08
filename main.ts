import { mkdirSync, writeFileSync } from 'node:fs';

const PITCH =
  '$POTHOS — the first memecoin that thrives on neglect: water it once, forget it for a year, and it takes over the house.';

if (PITCH.length < 1 || PITCH.length > 160) {
  throw new Error(`pitch must be 1-160 characters, got ${PITCH.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, PITCH, 'utf8');
