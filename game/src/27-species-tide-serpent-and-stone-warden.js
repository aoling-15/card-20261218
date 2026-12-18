// Foe species 3-4 of 12: a serpent that heals in the tide and a
// stone warden that would rather block than bleed.
'use strict';
U.reg('species', { id: 'tide-serpent', name: 'Tide Serpent', hp: 44, dmg: 8,
  pattern: ['attack', 'heal', 'heavy', 'attack'],
  art: { shape: 'serpent', hue: 190, horns: 0, eyes: 2, wings: false },
  trait: 'Mends itself whenever the tide turns.' });
U.reg('species', { id: 'stone-warden', name: 'Stone Warden', hp: 58, dmg: 7,
  pattern: ['block', 'attack', 'block', 'heavy'],
  art: { shape: 'golem', hue: 40, horns: 0, eyes: 1, wings: false },
  trait: 'A door that learned to hit back.' });
