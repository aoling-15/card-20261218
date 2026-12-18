// Suit of the Moon: every moon-suited card wraps the keeper in a
// little extra night, whatever face the eclipse woke.
'use strict';
U.reg('suits', {
  id: 'moon', name: 'Moon', suffix: 'of the Moon', glyph: '☾', color: '#8fb7ff',
  riderText: 'Moon rider: gain 3 block.',
  rider(game) { game.gainBlock(3, 'moon rider'); },
});
