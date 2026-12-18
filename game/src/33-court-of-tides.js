// Court 2 of 5: Tides. Tidal foes are hardier and chill the
// keeper, softening the next sun turn.
'use strict';
U.reg('courts', { id: 'tides', name: 'Court of Tides', adj: 'Tidal',
  hpMul: 1.15, dmgAdd: 0, rider: 'chill', color: '#7ad0ff',
  text: 'Attacks apply 1 chill to you.' });
