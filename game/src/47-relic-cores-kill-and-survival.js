// Relic cores 13-16 of 24: kill rewards and the stubborn
// machinery that keeps a keeper standing at low health.
'use strict';
U.reg('relicCores', { id: 'grave-bell', name: 'Grave Bell', trigger: 'kill', kind: 'energy', amt: 1,
  text: 'On kill: gain 1 energy.' });
U.reg('relicCores', { id: 'vulture-feather', name: 'Vulture Feather', trigger: 'kill', kind: 'heal', amt: 3,
  text: 'On kill: heal 3.' });
U.reg('relicCores', { id: 'thorn-circlet', name: 'Thorn Circlet', trigger: 'battleStart', kind: 'thorns', amt: 2,
  text: 'Battle start: grow 2 thorns.' });
U.reg('relicCores', { id: 'iron-eclipse', name: 'Iron Eclipse', trigger: 'turnStart', kind: 'block', amt: 3,
  text: 'Turn start: gain 3 block.' });
