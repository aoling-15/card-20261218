// Card archetypes 19-21 of 24: the rare sky — zenith strikes,
// abyssal answers, and an aurora that does a little of everything.
'use strict';
U.reg('archetypes', { id: 'zenith-strike', name: 'Zenith Strike', cost: 3, rarity: 'rare',
  sun: [['dmg', 24]], moon: [['block', 16], ['draw', 2]],
  flavor: 'At noon there are no shadows to hide in. That is the point.' });
U.reg('archetypes', { id: 'abyssal-answer', name: 'Abyssal Answer', cost: 3, rarity: 'rare',
  sun: [['rally', 12], ['burn', 3]], moon: [['drain', 14], ['heal', 4]],
  flavor: 'You asked the deep a question. It replied at length.' });
U.reg('archetypes', { id: 'aurora-weave', name: 'Aurora Weave', cost: 2, rarity: 'rare',
  sun: [['dmg', 8], ['draw', 2], ['energy', 1]], moon: [['block', 9], ['heal', 5], ['draw', 1]],
  flavor: 'Ribbons of light, knotted into a plan.' });
