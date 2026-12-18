// Card archetypes 13-15 of 24: the sky weapons — a comet that
// burns twice, a star chart that fights, and gravity itself.
'use strict';
U.reg('archetypes', { id: 'comet-spear', name: 'Comet Spear', cost: 2, rarity: 'uncommon',
  sun: [['dmg', 13], ['burn', 2]], moon: [['dmg', 6], ['block', 6]],
  flavor: 'It arrives from very far away, very personally.' });
U.reg('archetypes', { id: 'star-chart', name: 'Star Chart', cost: 1, rarity: 'uncommon',
  sun: [['draw', 2], ['dmg', 4]], moon: [['draw', 3]],
  flavor: 'Every constellation is a route. Some routes bite.' });
U.reg('archetypes', { id: 'gravity-well', name: 'Gravity Well', cost: 2, rarity: 'uncommon',
  sun: [['rally', 6], ['chill', 2]], moon: [['block', 12], ['chill', 1]],
  flavor: 'Stand here. No — here. Forever, ideally.' });
