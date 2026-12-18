// Run generation: pick a keeper and mode, build the starter deck
// from favoured suits, and lay out the region's 8 floors as two
// choices per floor (battle / elite / rest / shop / treasure),
// with the apex boss waiting on floor 8.
'use strict';
U.newRun = function newRun(keeperId, modeId, seed) {
  const keeper = U.byId('keepers', keeperId);
  const rng = U.makeRng(seed);
  const deck = keeper.starter.map((archId, i) => {
    const suitId = keeper.favoredSuits[i % keeper.favoredSuits.length];
    return `${archId}-${suitId}-1`;
  });
  // campaign/daily climb regions in atlas order; endless shuffles onward
  const regionOrder = U.regions.map((r) => r.id);
  const run = {
    mode: modeId, seed, rng, keeperId,
    hp: keeper.hp, maxHp: keeper.hp, gold: 99,
    deck, relics: [], tonics: ['sunwater-1'],
    regionIdx: 0, floor: 0, regionOrder,
    kills: 0, cardsPlayed: 0, flipsUsed: 0, eclipsesSeen: 0,
    battlesWon: 0, score: 0, over: false, won: false,
  };
  run.map = U.makeRegionMap(run);
  return run;
};
U.currentRegion = (run) => U.byId('regions', run.regionOrder[run.regionIdx % run.regionOrder.length]);
U.makeRegionMap = function makeRegionMap(run) {
  const region = U.currentRegion(run);
  const rng = run.rng;
  const floors = [];
  const kinds = ['battle', 'battle', 'elite', 'battle', 'rest', 'shop', 'treasure', 'battle'];
  for (let f = 0; f < region.floors; f++) {
    if (f === region.floors - 1) {
      floors.push([{ kind: 'boss', label: 'APEX BOSS' }]);
    } else if (f === 0) {
      floors.push([{ kind: 'battle', label: 'First duel' }, { kind: 'treasure', label: 'Old cache' }]);
    } else {
      const a = kinds[rng.int(kinds.length)];
      let b = kinds[rng.int(kinds.length)];
      if (b === a) b = 'battle';
      floors.push([{ kind: a }, { kind: b }]);
    }
  }
  return floors;
};
U.NODE_INFO = {
  battle: { icon: '⚔', label: 'Duel', text: 'A court foe. Win a card.' },
  elite: { icon: '♛', label: 'Elite duel', text: 'Harder foe. Win a relic.' },
  rest: { icon: '☾', label: 'Rest shrine', text: 'Heal, or upgrade a card.' },
  shop: { icon: '✦', label: 'Starfall shop', text: 'Cards, relics, tonics for gold.' },
  treasure: { icon: '◐', label: 'Eclipse cache', text: 'Free gold and a tonic.' },
  boss: { icon: '◑', label: 'APEX BOSS', text: 'Break the region. Or be broken.' },
};
