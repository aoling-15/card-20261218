// Relic cores 1-4 of 24: dawn and dusk triggers. A core plus a
// suit attunement makes one of the 96 relics in the forge.
'use strict';
U.reg('relicCores', { id: 'brass-sundial', name: 'Brass Sundial', trigger: 'battleStart', kind: 'block', amt: 6,
  text: 'Battle start: gain 6 block.' });
U.reg('relicCores', { id: 'silver-astrolabe', name: 'Silver Astrolabe', trigger: 'battleStart', kind: 'draw', amt: 1,
  text: 'Battle start: draw 1 extra card.' });
U.reg('relicCores', { id: 'ember-locket', name: 'Ember Locket', trigger: 'turnStart', kind: 'burn', amt: 1,
  text: 'Turn start: apply 1 burn to a random foe.' });
U.reg('relicCores', { id: 'moonwater-flask', name: 'Moonwater Flask', trigger: 'endTurn', kind: 'heal', amt: 2,
  text: 'End of turn: heal 2.' });
