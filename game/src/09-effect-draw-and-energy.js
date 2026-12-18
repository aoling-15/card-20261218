// Effect kinds: draw (see more of the deck now) and energy (play
// more of the hand this turn). The two great enablers of eclipse play:
// drawing on a moon turn to set up the sun turn after it.
'use strict';
U.reg('effectKinds', {
  id: 'draw', verb: 'Draw', noun: 'cards', targeted: false,
  apply(game, amt) { game.drawCards(amt, 'card'); return 0; },
});
U.reg('effectKinds', {
  id: 'energy', verb: 'Gain', noun: 'energy', targeted: false,
  apply(game, amt) { game.gainEnergy(amt, 'card'); return 0; },
});
