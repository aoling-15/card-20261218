// Headless engine test: load every module in index order with DOM
// stubs, forge the registry, then auto-play full runs with a greedy
// bot. Asserts counts, no crashes, battles resolve, runs terminate.
import { readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const here = dirname(fileURLToPath(import.meta.url));
const srcDir = join(here, '..', 'game', 'src');
const files = readdirSync(srcDir).filter((f) => f.endsWith('.js')).sort();
const sandbox = {
  console, setTimeout, URLSearchParams,
  location: { search: '' },
  document: { addEventListener() {}, getElementById: () => null, querySelector: () => null },
  requestAnimationFrame: (fn) => fn(),
};
sandbox.window = sandbox;
sandbox.globalThis = sandbox;
vm.createContext(sandbox);
for (const f of files) {
  vm.runInContext(readFileSync(join(srcDir, f), 'utf8'), sandbox, { filename: f });
}
const U = sandbox.UMBRA;
U.audio.muted = true;
const counts = U.measureCounts();
console.log('counts', JSON.stringify(counts));
const expect = { cards: 288, faces: 576, keepers: 4, foes: 60, bosses: 12, relics: 96, tonics: 36, encounters: 48, phases: 8, intents: 10, modes: 4 };
for (const [k, v] of Object.entries(expect)) {
  if (counts[k] !== v) throw new Error(`count ${k}: got ${counts[k]}, want ${v}`);
}

// Greedy bot: play every affordable card (best face), flip if stuck
// with unplayable damage, end turn. Draft first card, heal at rest.
function autoBattle(run, kind) {
  const battle = U.startBattle(run, kind);
  let guard = 0;
  while (!battle.over && guard++ < 300) {
    let acted = true;
    let plays = 0;
    while (acted && !battle.over && plays++ < 45) {
      acted = false;
      const woken = U.wokenFace(battle);
      const faces = woken === 'both' ? ['sun', 'moon'] : [woken];
      let best = null;
      for (const entry of battle.hand) {
        const card = U.byId('cards', entry.cardId);
        if (card.cost > battle.energy) continue;
        for (const face of faces) {
          const v = U.faceValue(battle, card, face).total;
          if (!best || v > best.v) best = { entry, face, v };
        }
      }
      if (best && U.playCard(battle, best.entry.uid, best.face)) acted = true;
    }
    if (!battle.over) U.endPlayerTurn(battle);
  }
  if (!battle.over) throw new Error('battle did not resolve in 300 turns');
  return battle;
}

let wins = 0, losses = 0, battles = 0;
for (const keeper of U.keepers) {
  for (let trial = 0; trial < 6; trial++) {
    const run = U.newRun(keeper.id, 'campaign', 1000 + trial * 77 + keeper.id.length);
    let guard = 0;
    while (!run.over && guard++ < 60) {
      const node = run.map[run.floor][0];
      if (node.kind === 'battle' || node.kind === 'elite' || node.kind === 'boss') {
        battles++;
        const battle = autoBattle(run, node.kind);
        if (!battle.won) break;
        const reward = U.battleRewards(run, node.kind);
        run.gold += reward.gold;
        if (reward.relic) run.relics.push(reward.relic);
        if (reward.cards[0]) run.deck.push(reward.cards[0]);
      } else if (node.kind === 'rest') {
        run.hp = Math.min(run.maxHp, run.hp + Math.round(run.maxHp * 0.3));
      } else if (node.kind === 'treasure') {
        run.gold += 50;
      } else if (node.kind === 'shop') {
        const shop = U.shopStock(run);
        if (shop.cards[0] && run.gold >= shop.cards[0].price) {
          run.gold -= shop.cards[0].price;
          run.deck.push(shop.cards[0].cardId);
        }
      }
      if (U.advanceRun(run) === 'won') break;
    }
    if (run.won) wins++; else losses++;
    console.log(`${keeper.id} trial ${trial}: ${run.won ? 'WIN' : 'loss'} region ${run.regionIdx + 1} floor ${run.floor + 1} hp ${run.hp} deck ${run.deck.length} relics ${run.relics.length} score ${U.runScore(run)}`);
  }
}
console.log(`runs: ${wins} wins / ${losses} losses across ${battles} battles, ${files.length} modules`);
if (battles === 0) throw new Error('no battles fought');
console.log('ENGINE TEST OK');
