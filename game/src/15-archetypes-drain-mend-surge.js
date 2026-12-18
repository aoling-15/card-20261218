// Card archetypes 7-9 of 24: recovery with teeth — drain, mend,
// and the surge that turns a quiet turn into a loud one.
'use strict';
U.reg('archetypes', { id: 'moon-siphon', name: 'Moon Siphon', cost: 1, rarity: 'common',
  sun: [['dmg', 9]], moon: [['drain', 7]],
  flavor: 'The moon takes its tax in warmth.' });
U.reg('archetypes', { id: 'quiet-mending', name: 'Quiet Mending', cost: 1, rarity: 'common',
  sun: [['block', 6], ['heal', 3]], moon: [['heal', 7]],
  flavor: 'Stitches sewn by starlight hold better. Nobody knows why.' });
U.reg('archetypes', { id: 'second-wind', name: 'Second Wind', cost: 0, rarity: 'common',
  sun: [['energy', 1], ['dmg', 3]], moon: [['energy', 1], ['draw', 1]],
  flavor: 'Breath is a currency. Spend it twice.' });
