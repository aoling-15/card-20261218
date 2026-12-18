// Effect kinds: heal (mend the keeper) and drain (damage that
// returns as health — the moon face's favourite argument).
'use strict';
U.reg('effectKinds', {
  id: 'heal', verb: 'Heal', noun: 'HP', targeted: false,
  apply(game, amt) { game.healPlayer(amt, 'card'); return 0; },
});
U.reg('effectKinds', {
  id: 'drain', verb: 'Drain', noun: 'HP from the target', targeted: true,
  apply(game, amt, target) {
    const dealt = game.dealDamage(target, amt, 'drain');
    if (dealt > 0) game.healPlayer(Math.ceil(dealt / 2), 'drain');
    return dealt;
  },
});
