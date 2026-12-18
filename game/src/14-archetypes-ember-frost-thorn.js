// Card archetypes 4-6 of 24: the three slow arguments — burn,
// chill, and thorns — each paired with the face that survives them.
'use strict';
U.reg('archetypes', { id: 'ember-brand', name: 'Ember Brand', cost: 1, rarity: 'common',
  sun: [['burn', 4]], moon: [['block', 5], ['burn', 2]],
  flavor: 'A signature written in cinders.' });
U.reg('archetypes', { id: 'frost-veil', name: 'Frost Veil', cost: 1, rarity: 'common',
  sun: [['dmg', 6], ['chill', 1]], moon: [['chill', 3], ['block', 4]],
  flavor: 'Cold is just darkness that learned patience.' });
U.reg('archetypes', { id: 'thorn-hedge', name: 'Thorn Hedge', cost: 1, rarity: 'common',
  sun: [['dmg', 4], ['thorns', 2]], moon: [['thorns', 4]],
  flavor: 'Plant it at dusk. Harvest apologies at dawn.' });
