// Enemy intents 5-8 of 10: the dishonest violence — buffs,
// debuffs, arson, and stealing tomorrow's energy.
'use strict';
U.reg('intentKinds', { id: 'buff', icon: '▲', label: 'Empower',
  describe: () => 'Gain +2 strength' });
U.reg('intentKinds', { id: 'debuff', icon: '▼', label: 'Hex you',
  describe: () => 'Apply vulnerable to you' });
U.reg('intentKinds', { id: 'burn', icon: '♨', label: 'Set alight',
  describe: () => 'Apply 3 burn to you' });
U.reg('intentKinds', { id: 'steal', icon: '✦', label: 'Steal starlight',
  describe: () => 'You lose 1 energy next turn' });
