// Relic cores 9-12 of 24: face-loyal relics that reward playing
// sun cards in daylight and moon cards in the dark.
'use strict';
U.reg('relicCores', { id: 'sunspike-charm', name: 'Sunspike Charm', trigger: 'sunCard', kind: 'dmg', amt: 2,
  text: 'Playing a sun face: deal 2 damage to a random foe.' });
U.reg('relicCores', { id: 'nightbloom-pin', name: 'Nightbloom Pin', trigger: 'moonCard', kind: 'block', amt: 2,
  text: 'Playing a moon face: gain 2 block.' });
U.reg('relicCores', { id: 'flare-bead', name: 'Flare Bead', trigger: 'sunCard', kind: 'burn', amt: 1,
  text: 'Playing a sun face: apply 1 burn to a random foe.' });
U.reg('relicCores', { id: 'tide-pearl', name: 'Tide Pearl', trigger: 'moonCard', kind: 'heal', amt: 1,
  text: 'Playing a moon face: heal 1.' });
