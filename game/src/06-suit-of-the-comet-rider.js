// Suit of the Comet: comet cards drag a burning tail across the
// target, even when the woken face was purely defensive.
'use strict';
U.reg('suits', {
  id: 'comet', name: 'Comet', suffix: 'of the Comet', glyph: '☄', color: '#ff9d7a',
  riderText: 'Comet rider: apply 2 burn to the target.',
  rider(game, card, target) {
    if (target && target.hp > 0) game.applyStatus(target, 'burn', 2, 'comet rider');
  },
});
