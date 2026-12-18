// Foe species 7-8 of 12: a dryad with a hedge of her own and a
// revenant that chills the hand that holds the cards.
'use strict';
U.reg('species', { id: 'thorn-dryad', name: 'Thorn Dryad', hp: 46, dmg: 8,
  pattern: ['buff', 'attack', 'heal', 'attack'],
  art: { shape: 'dryad', hue: 130, horns: 2, eyes: 2, wings: false },
  trait: 'Grows stronger every time you let her garden.' });
U.reg('species', { id: 'frost-revenant', name: 'Frost Revenant', hp: 48, dmg: 9,
  pattern: ['debuff', 'attack', 'charge', 'heavy'],
  art: { shape: 'wraith', hue: 205, horns: 2, eyes: 2, wings: false },
  trait: 'It died in winter and took the season with it.' });
