// Card archetypes 1-3 of 24: the honest basics every keeper learns
// first — a strike that is a shield at night, a blade that is a
// glimpse, and a wall that punches back at dawn.
'use strict';
U.reg('archetypes', { id: 'solar-lunge', name: 'Solar Lunge', cost: 1, rarity: 'common',
  sun: [['dmg', 8]], moon: [['block', 7]],
  flavor: 'By day a spear. By night, a door.' });
U.reg('archetypes', { id: 'eclipse-edge', name: 'Eclipse Edge', cost: 1, rarity: 'common',
  sun: [['dmg', 7]], moon: [['draw', 2]],
  flavor: 'The cut you cannot see coming teaches you something.' });
U.reg('archetypes', { id: 'dawn-bulwark', name: 'Dawn Bulwark', cost: 1, rarity: 'common',
  sun: [['dmg', 5], ['block', 4]], moon: [['block', 10]],
  flavor: 'It holds the gate either way. It prefers holding it loudly.' });
