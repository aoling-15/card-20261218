// Suit of the Star: expensive star cards glimpse the next card.
// Cheap ones just sparkle — the rider only fires at cost 2+.
'use strict';
U.reg('suits', {
  id: 'star', name: 'Star', suffix: 'of the Star', glyph: '✦', color: '#e6d7ff',
  riderText: 'Star rider: if this cost 2+, draw 1.',
  rider(game, card) { if (card.cost >= 2) game.drawCards(1, 'star rider'); },
});
