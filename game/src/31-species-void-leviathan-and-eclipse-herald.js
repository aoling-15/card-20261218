// Foe species 11-12 of 12: the deep things — a leviathan that
// summons its court and the herald who announces the umbra.
'use strict';
U.reg('species', { id: 'void-leviathan', name: 'Void Leviathan', hp: 84, dmg: 12,
  pattern: ['summon', 'attack', 'heavy', 'block'],
  art: { shape: 'serpent', hue: 300, horns: 4, eyes: 4, wings: true },
  trait: 'The dark between stars, with opinions.' });
U.reg('species', { id: 'eclipse-herald', name: 'Eclipse Herald', hp: 72, dmg: 12,
  pattern: ['charge', 'heavy', 'debuff', 'attack'],
  art: { shape: 'imp', hue: 260, horns: 4, eyes: 2, wings: true },
  trait: 'It does not bring the eclipse. It is the RSVP.' });
