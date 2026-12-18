// Enemy intents 9-10 of 10: healing and calling for help — the
// two intents that punish slow, careful eclipse planning.
'use strict';
U.reg('intentKinds', { id: 'heal', icon: '✚', label: 'Mend',
  describe: (foe) => `Heal ${10 + foe.dmg} HP` });
U.reg('intentKinds', { id: 'summon', icon: '☾', label: 'Summon',
  describe: () => 'Call a court ally into the fight' });
