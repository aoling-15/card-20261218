// Relic cores 21-24 of 24: the ledger-keeper's tools — draw,
// drain, and a crown that pays out every single turn.
'use strict';
U.reg('relicCores', { id: 'eclipse-ledger', name: 'Eclipse Ledger', trigger: 'endTurn', kind: 'draw', amt: 1,
  text: 'End of turn: draw 1 card for next turn.' });
U.reg('relicCores', { id: 'siphon-stone', name: 'Siphon Stone', trigger: 'kill', kind: 'draw', amt: 1,
  text: 'On kill: draw 1.' });
U.reg('relicCores', { id: 'dawn-crown', name: 'Dawn Crown', trigger: 'turnStart', kind: 'heal', amt: 1,
  text: 'Turn start: heal 1.' });
U.reg('relicCores', { id: 'midnight-key', name: 'Midnight Key', trigger: 'eclipse', kind: 'draw', amt: 2,
  text: 'Eclipse turn: draw 2.' });
