// Card archetypes 16-18 of 24: the vows — strength that compounds,
// a pact that trades safety for tempo, a rite that feeds on burn.
'use strict';
U.reg('archetypes', { id: 'keepers-oath', name: "Keeper's Oath", cost: 1, rarity: 'uncommon',
  sun: [['strength', 2]], moon: [['strength', 1], ['block', 6]],
  flavor: 'Sworn at dawn, kept at midnight, invoiced never.' });
U.reg('archetypes', { id: 'penumbra-pact', name: 'Penumbra Pact', cost: 0, rarity: 'uncommon',
  sun: [['energy', 2], ['burn', 1]], moon: [['draw', 2], ['energy', 1]],
  flavor: 'The fine print is written in shadow. It still counts.' });
U.reg('archetypes', { id: 'ashen-rite', name: 'Ashen Rite', cost: 2, rarity: 'uncommon',
  sun: [['burn', 6], ['dmg', 6]], moon: [['drain', 9]],
  flavor: 'First the fire. Then the feast.' });
