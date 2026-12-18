// UMBRA — every card has a sun face and a moon face, and the eclipse
// flips your whole hand each turn. 288 cards, 576 faces, 4 keepers,
// 60 foes, 12 apex bosses, 96 relics, 36 tonics, 48 encounters,
// 8 eclipse phases, 10 forecast intents, 4 modes.
//
// This entry point is a build step, not a server: it copies the static
// game (and screenshots, when present) into the output directory,
// normalizes permissions, writes dossier.json, and exits.

import {
  cpSync,
  existsSync,
  mkdirSync,
  writeFileSync,
  chmodSync,
  readdirSync,
  statSync,
} from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });

const screenshotsSrc = join(here, 'screenshots');
if (existsSync(screenshotsSrc)) {
  cpSync(screenshotsSrc, join(out, 'screenshots'), { recursive: true });
}

// Copies can inherit read-only modes from the source tree; walk the
// output and make directories traversable and files readable so the
// downstream packaging step can always read what we just wrote.
function normalizePermissions(dir: string): void {
  for (const entry of readdirSync(dir)) {
    const path = join(dir, entry);
    if (statSync(path).isDirectory()) {
      chmodSync(path, 0o755);
      normalizePermissions(path);
    } else {
      chmodSync(path, 0o644);
    }
  }
}
normalizePermissions(out);

writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    game_max_files: 993,
    game_max_bytes: 50331648,
  }),
);
console.log('UMBRA build complete: game, screenshots and dossier written to', out);
