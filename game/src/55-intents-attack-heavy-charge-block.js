// Enemy intents 1-4 of 10: the honest violence. Every intent is
// forecast two deep (NEXT / THEN) so the player can plan the flip.
'use strict';
U.reg('intentKinds', { id: 'attack', icon: '⚔', label: 'Attack',
  describe: (foe) => `Hit for ${foe.dmg}` });
U.reg('intentKinds', { id: 'heavy', icon: '💥', label: 'Heavy blow',
  describe: (foe) => `Hit for ${Math.round(foe.dmg * 1.7)}` });
U.reg('intentKinds', { id: 'charge', icon: '◐', label: 'Charging',
  describe: () => 'Gathering eclipse — next hit is huge' });
U.reg('intentKinds', { id: 'block', icon: '🛡', label: 'Guard',
  describe: (foe) => `Gain ${8 + foe.dmg} block` });
