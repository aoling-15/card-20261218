// Effect kinds: strength (every future hit lands harder) and
// vulnerable (the target takes +50% damage while it lasts).
'use strict';
U.reg('effectKinds', {
  id: 'strength', verb: 'Gain', noun: 'strength', targeted: false,
  apply(game, amt) { game.player.strength += amt; game.log(`Strength rises to ${game.player.strength}.`); return 0; },
});
U.reg('effectKinds', {
  id: 'vulnerable', verb: 'Apply', noun: 'vulnerable', targeted: true,
  apply(game, amt, target) { game.applyStatus(target, 'vulnerable', amt, 'card'); return 0; },
});
