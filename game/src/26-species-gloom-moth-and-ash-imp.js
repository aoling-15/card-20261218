// Foe species 1-2 of 12: the small horrors of the first floors.
// Each species carries an intent pattern the forecast reads two deep,
// plus art genes (shape, hue, horns, eyes) for the painter.
'use strict';
U.reg('species', { id: 'gloom-moth', name: 'Gloom Moth', hp: 34, dmg: 6,
  pattern: ['attack', 'debuff', 'attack', 'block'],
  art: { shape: 'moth', hue: 265, horns: 2, eyes: 2, wings: true },
  trait: 'Dusts your eyes: its debuff applies vulnerable.' });
U.reg('species', { id: 'ash-imp', name: 'Ash Imp', hp: 30, dmg: 7,
  pattern: ['attack', 'burn', 'attack', 'buff'],
  art: { shape: 'imp', hue: 18, horns: 2, eyes: 2, wings: false },
  trait: 'Sets the floor, then you, alight.' });
