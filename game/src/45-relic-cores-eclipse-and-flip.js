// Relic cores 5-8 of 24: relics that love the flip itself —
// eclipse turns and manual flip tokens feed them.
'use strict';
U.reg('relicCores', { id: 'corona-ring', name: 'Corona Ring', trigger: 'eclipse', kind: 'energy', amt: 1,
  text: 'Eclipse turn: gain 1 energy.' });
U.reg('relicCores', { id: 'umbra-coin', name: 'Umbra Coin', trigger: 'flip', kind: 'draw', amt: 1,
  text: 'When you spend a flip token: draw 1.' });
U.reg('relicCores', { id: 'twin-mirror', name: 'Twin Mirror', trigger: 'flip', kind: 'block', amt: 5,
  text: 'When you spend a flip token: gain 5 block.' });
U.reg('relicCores', { id: 'totality-lens', name: 'Totality Lens', trigger: 'eclipse', kind: 'rally', amt: 4,
  text: 'Eclipse turn: deal 4 damage to ALL foes.' });
