// Between battles: card rewards weighted by rarity and keeper
// affinity, elite relics, shop stock, rest shrines (heal or upgrade
// a card a tier), and eclipse caches. All rolls use the run RNG so
// daily runs offer every player the same sky.
'use strict';
U.rollCardReward = function rollCardReward(run, n = 3, tierBias = 0) {
  const keeper = U.byId('keepers', run.keeperId);
  const out = [];
  let guard = 0;
  while (out.length < n && guard++ < 200) {
    const roll = run.rng.next();
    const rarity = roll < 0.08 + tierBias ? 'rare' : roll < 0.38 + tierBias ? 'uncommon' : 'common';
    const pool = U.cards.filter((c) =>
      c.rarity === rarity &&
      (run.rng.next() < 0.65 ? keeper.favoredSuits.includes(c.suitId) : true) &&
      (tierBias > 0 ? c.tier >= 2 : c.tier <= 2));
    const card = run.rng.pick(pool.length ? pool : U.cards);
    if (!out.includes(card.id)) out.push(card.id);
  }
  return out;
};
U.rollRelic = function rollRelic(run) {
  const owned = new Set(run.relics);
  const pool = U.relics.filter((r) => !owned.has(r.id));
  return pool.length ? run.rng.pick(pool).id : null;
};
U.battleRewards = function battleRewards(run, nodeKind) {
  const gold = nodeKind === 'boss' ? run.rng.range(90, 130)
    : nodeKind === 'elite' ? run.rng.range(45, 70)
    : run.rng.range(18, 34);
  return {
    gold,
    cards: U.rollCardReward(run, 3, nodeKind === 'boss' ? 0.25 : nodeKind === 'elite' ? 0.12 : 0),
    relic: nodeKind === 'elite' || nodeKind === 'boss' ? U.rollRelic(run) : null,
  };
};
U.shopStock = function shopStock(run) {
  const keeper = U.byId('keepers', run.keeperId);
  const discount = keeper.passiveId === 'hedged' ? 0.7 : 1;
  return {
    cards: U.rollCardReward(run, 4, 0.1).map((cardId) => {
      const card = U.byId('cards', cardId);
      const base = card.rarity === 'rare' ? 150 : card.rarity === 'uncommon' ? 95 : 55;
      return { cardId, price: Math.round(base * (1 + (card.tier - 1) * 0.7)) };
    }),
    relic: (() => { const id = U.rollRelic(run); return id ? { relicId: id, price: 160 } : null; })(),
    tonics: run.rng.sample(U.tonics, 3).map((t) => ({
      tonicId: t.id, price: Math.round(t.price * discount),
    })),
    healPrice: 40,
  };
};
U.upgradeableCards = function upgradeableCards(run) {
  return run.deck
    .map((cardId, idx) => ({ cardId, idx, card: U.byId('cards', cardId) }))
    .filter((x) => x.card.tier < 3);
};
U.upgradeCardAt = function upgradeCardAt(run, deckIdx) {
  const card = U.byId('cards', run.deck[deckIdx]);
  if (!card || card.tier >= 3) return null;
  const upgraded = `${card.archId}-${card.suitId}-${card.tier + 1}`;
  run.deck[deckIdx] = upgraded;
  return upgraded;
};
U.advanceRun = function advanceRun(run) {
  run.floor += 1;
  const region = U.currentRegion(run);
  if (run.floor >= region.floors) {
    run.floor = 0;
    run.regionIdx += 1;
    const regionsToWin = run.mode === 'endless' ? Infinity : 3;
    if (run.regionIdx >= regionsToWin) {
      run.over = true; run.won = true;
      return 'won';
    }
    run.map = U.makeRegionMap(run);
    return 'next-region';
  }
  return 'next-floor';
};
U.runScore = function runScore(run) {
  return run.battlesWon * 100 + run.kills * 25 + run.regionIdx * 500 +
    run.floor * 40 + run.gold + Math.max(0, run.hp) * 2 +
    (run.won ? 1500 : 0);
};
