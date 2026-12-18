// Card archetypes 22-24 of 24: the eclipse court itself — corona,
// totality, and first light. Rare, expensive, battle-ending.
'use strict';
U.reg('archetypes', { id: 'corona-crown', name: 'Corona Crown', cost: 2, rarity: 'rare',
  sun: [['strength', 3], ['dmg', 6]], moon: [['strength', 2], ['thorns', 4]],
  flavor: 'Wear the ring of fire. Mind the hair.' });
U.reg('archetypes', { id: 'totality', name: 'TOTALITY', cost: 3, rarity: 'rare',
  sun: [['rally', 16]], moon: [['block', 20], ['heal', 6]],
  flavor: 'For one held breath, the whole sky agrees with you.' });
U.reg('archetypes', { id: 'first-light', name: 'First Light', cost: 1, rarity: 'rare',
  sun: [['dmg', 10], ['energy', 1]], moon: [['draw', 2], ['energy', 1], ['block', 4]],
  flavor: 'The first card of the morning is always the bravest.' });
