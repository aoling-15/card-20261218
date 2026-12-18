// Card archetypes 10-12 of 24: crowd answers and cruel setups —
// rally hits everyone, hex opens a foe up, mirror is the trick card
// whose faces are deliberately backwards.
'use strict';
U.reg('archetypes', { id: 'sunfall-rally', name: 'Sunfall Rally', cost: 2, rarity: 'uncommon',
  sun: [['rally', 8]], moon: [['block', 8], ['draw', 1]],
  flavor: 'When the sun falls, everyone looks up. That is the moment.' });
U.reg('archetypes', { id: 'umbral-hex', name: 'Umbral Hex', cost: 1, rarity: 'uncommon',
  sun: [['dmg', 5], ['vulnerable', 2]], moon: [['vulnerable', 3], ['draw', 1]],
  flavor: 'A shadow pinned to the chest, exactly where the heart is.' });
U.reg('archetypes', { id: 'mirror-tide', name: 'Mirror Tide', cost: 1, rarity: 'uncommon',
  sun: [['block', 9], ['draw', 1]], moon: [['dmg', 11]],
  flavor: 'Backwards on purpose. The tide does not apologise.' });
