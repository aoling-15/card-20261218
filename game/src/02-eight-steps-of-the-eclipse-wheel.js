// The eclipse wheel: 8 phases, one step per turn. The face of every
// card in hand follows the wheel — sun, moon, sun, then an eclipse
// turn where both faces wake and the player chooses per card. Phase
// bonuses reward holding the right half of your deck for the right sky.
'use strict';
[
  { id: 'dawn',    name: 'Dawn',        face: 'sun',     icon: '☀', bonus: null,
    text: 'Sun faces wake. Moon faces sleep.' },
  { id: 'firstdark', name: 'First Dark', face: 'moon',   icon: '☾', bonus: null,
    text: 'Moon faces wake. Sun faces sleep.' },
  { id: 'noon',    name: 'High Noon',   face: 'sun',     icon: '☀', bonus: { face: 'sun', kind: 'dmg', amt: 2 },
    text: 'Sun faces wake, and sun damage is +2.' },
  { id: 'eclipse', name: 'ECLIPSE',     face: 'both',    icon: '◐', bonus: null,
    text: 'Both faces wake. Choose sun or moon on every card.' },
  { id: 'dusk',    name: 'Dusk',        face: 'moon',    icon: '☾', bonus: { face: 'moon', kind: 'block', amt: 2 },
    text: 'Moon faces wake, and moon block is +2.' },
  { id: 'flare',   name: 'Solar Flare', face: 'sun',     icon: '☀', bonus: { face: 'sun', kind: 'burn', amt: 1 },
    text: 'Sun faces wake, and sun burn is +1.' },
  { id: 'midnight', name: 'Midnight',   face: 'moon',    icon: '☾', bonus: { face: 'moon', kind: 'drain', amt: 2 },
    text: 'Moon faces wake, and moon drain is +2.' },
  { id: 'umbra',   name: 'UMBRA',       face: 'both',    icon: '◑', bonus: { face: 'moon', kind: 'draw', amt: 1 },
    text: 'Both faces wake. Moon draw effects draw +1.' },
].forEach((p) => U.reg('phases', p));
U.phaseAt = (turn) => U.phases[((turn % 8) + 8) % 8];
