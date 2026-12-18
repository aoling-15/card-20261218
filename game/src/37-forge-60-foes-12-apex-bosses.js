// The foe forge: 12 species x 5 courts = 60 foes, plus 12 apex
// bosses (one per species, umbra-court, enraging at half health).
// Boss patterns are the species pattern with a charge woven in.
'use strict';
U.forgeFoes = function forgeFoes() {
  U.foes.length = 0; U.bosses.length = 0;
  for (const sp of U.species) {
    for (const court of U.courts) {
      U.foes.push({
        id: `${court.id}-${sp.id}`, speciesId: sp.id, courtId: court.id,
        name: `${court.adj} ${sp.name}`,
        hp: Math.round(sp.hp * court.hpMul), dmg: sp.dmg + court.dmgAdd,
        pattern: sp.pattern.slice(), art: sp.art, trait: sp.trait,
        rider: court.rider, boss: false,
      });
    }
    U.bosses.push({
      id: `apex-${sp.id}`, speciesId: sp.id, courtId: 'umbra',
      name: `APEX ${sp.name.toUpperCase()}`,
      hp: Math.round(sp.hp * 2.7), dmg: sp.dmg + 4,
      pattern: [sp.pattern[0], 'charge', sp.pattern[1], 'heavy', sp.pattern[2], sp.pattern[3]],
      art: sp.art, trait: sp.trait, rider: 'strength', boss: true,
    });
  }
  return U.foes;
};
