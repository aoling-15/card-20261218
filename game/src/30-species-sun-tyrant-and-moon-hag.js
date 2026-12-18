// Foe species 9-10 of 12: the two old monarchs of the wheel —
// a tyrant of noon and a hag of midnight.
'use strict';
U.reg('species', { id: 'sun-tyrant', name: 'Sun Tyrant', hp: 64, dmg: 11,
  pattern: ['attack', 'buff', 'heavy', 'burn'],
  art: { shape: 'golem', hue: 45, horns: 4, eyes: 2, wings: false },
  trait: 'Decrees summer. Enforces it personally.' });
U.reg('species', { id: 'moon-hag', name: 'Moon Hag', hp: 56, dmg: 10,
  pattern: ['debuff', 'steal', 'attack', 'heal'],
  art: { shape: 'dryad', hue: 240, horns: 2, eyes: 3, wings: false },
  trait: 'She trades in futures. Yours is on sale.' });
