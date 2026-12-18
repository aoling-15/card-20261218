// The 4 modes. Campaign climbs 3 regions (24 floors) to the
// Umbral Deep's herald; Daily is seeded by the date; Endless keeps
// the wheel turning after victory; Atlas is the codex of everything.
'use strict';
U.reg('modes', { id: 'campaign', name: 'Campaign', glyph: '☀',
  text: 'Climb 3 regions, 24 floors, and break the eclipse.' });
U.reg('modes', { id: 'daily', name: 'Daily Eclipse', glyph: '◐',
  text: 'One seeded sky per day. Same hand for everyone.' });
U.reg('modes', { id: 'endless', name: 'Endless Umbra', glyph: '◑',
  text: 'The wheel never stops. How many regions deep?' });
U.reg('modes', { id: 'atlas', name: 'Eclipse Atlas', glyph: '✦',
  text: 'Every card, foe, relic and region, laid out to study.' });
