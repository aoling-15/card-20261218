// Effect kinds: burn (damage over time, ticks at foe turn start)
// and chill (the foe's next attacks land softer, stack for stack).
'use strict';
U.reg('effectKinds', {
  id: 'burn', verb: 'Apply', noun: 'burn', targeted: true,
  apply(game, amt, target) { game.applyStatus(target, 'burn', amt, 'card'); return 0; },
});
U.reg('effectKinds', {
  id: 'chill', verb: 'Apply', noun: 'chill', targeted: true,
  apply(game, amt, target) { game.applyStatus(target, 'chill', amt, 'card'); return 0; },
});
