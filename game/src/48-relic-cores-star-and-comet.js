// Relic cores 17-20 of 24: star-chart luck and comet violence,
// plus the strength engine every long run wants.
'use strict';
U.reg('relicCores', { id: 'lucky-comet', name: 'Lucky Comet', trigger: 'battleStart', kind: 'strength', amt: 1,
  text: 'Battle start: gain 1 strength.' });
U.reg('relicCores', { id: 'starfall-shard', name: 'Starfall Shard', trigger: 'turnStart', kind: 'dmg', amt: 3,
  text: 'Turn start: deal 3 damage to a random foe.' });
U.reg('relicCores', { id: 'frost-lantern', name: 'Frost Lantern', trigger: 'battleStart', kind: 'chill', amt: 2,
  text: 'Battle start: apply 2 chill to ALL foes.' });
U.reg('relicCores', { id: 'hex-nail', name: 'Hex Nail', trigger: 'battleStart', kind: 'vulnerable', amt: 1,
  text: 'Battle start: apply 1 vulnerable to ALL foes.' });
