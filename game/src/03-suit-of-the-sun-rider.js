// Suit of the Sun: the rider fires after the card's face resolves.
// Sun-suited cards always leave a mark — extra damage if the face
// dealt any, otherwise a small guard of light.
'use strict';
U.reg('suits', {
  id: 'sun', name: 'Sun', suffix: 'of the Sun', glyph: '☀', color: '#f5b942',
  riderText: 'Sun rider: +2 damage (or +2 block if the face dealt none).',
  rider(game, card, target, dealtDamage) {
    if (dealtDamage > 0 && target && target.hp > 0) game.dealDamage(target, 2, 'sun rider');
    else game.gainBlock(2, 'sun rider');
  },
});
