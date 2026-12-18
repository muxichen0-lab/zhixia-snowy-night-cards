// Zhixia's Snowy-Night Cards — entry point (Node 22+, standard library only).
//
// The playable game is game/index.html: one static page a desktop browser
// opens offline. This program stages game/ and screenshots/ into the output
// directory (/output in the grader, MAKEFUN_OUTPUT_DIR locally) and writes
// dossier.json with the vendored make.fun library, so the dossier matches
// exactly what the scorer recomputes from the same files.
//
// Local check:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError } from './vendor/makefun-game.ts';

const root = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(root, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(root, 'screenshots'))) {
  cpSync(join(root, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

try {
  const dossier = buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    game_max_files: 993,
    game_max_bytes: 50331648,
    game_path_max_bytes: 1000,
  });
  writeFileSync(join(out, 'dossier.json'), dossier);
  console.log('dossier.json written to ' + out);
} catch (err) {
  if (err instanceof DossierError) {
    console.error('buildDossier refused this entry: ' + err.message);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
