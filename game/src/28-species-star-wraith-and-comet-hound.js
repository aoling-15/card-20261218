// Foe species 5-6 of 12: a wraith that steals your tempo and a
// hound that arrives already burning.
'use strict';
U.reg('species', { id: 'star-wraith', name: 'Star Wraith', hp: 40, dmg: 9,
  pattern: ['steal', 'attack', 'debuff', 'heavy'],
  art: { shape: 'wraith', hue: 280, horns: 0, eyes: 3, wings: true },
  trait: 'Drinks starlight and your next turn with it.' });
U.reg('species', { id: 'comet-hound', name: 'Comet Hound', hp: 38, dmg: 10,
  pattern: ['heavy', 'attack', 'burn', 'attack'],
  art: { shape: 'hound', hue: 28, horns: 0, eyes: 2, wings: false },
  trait: 'It does not chase you. It intercepts where you will be.' });
