// Effect kinds: block (this turn's shield) and thorns (a standing
// hedge that bites attackers back for the whole battle).
'use strict';
U.reg('effectKinds', {
  id: 'block', verb: 'Gain', noun: 'block', targeted: false,
  apply(game, amt) { game.gainBlock(amt, 'card'); return 0; },
});
U.reg('effectKinds', {
  id: 'thorns', verb: 'Grow', noun: 'thorns', targeted: false,
  apply(game, amt) { game.player.thorns += amt; game.log(`Thorns grow to ${game.player.thorns}.`); return 0; },
});
