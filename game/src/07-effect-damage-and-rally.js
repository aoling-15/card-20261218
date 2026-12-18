// Effect kinds: damage (single target) and rally (every foe).
// Both return damage dealt so suit riders and lifesteal can react.
'use strict';
U.reg('effectKinds', {
  id: 'dmg', verb: 'Deal', noun: 'damage', targeted: true,
  apply(game, amt, target) { return game.dealDamage(target, amt, 'card'); },
});
U.reg('effectKinds', {
  id: 'rally', verb: 'Deal', noun: 'damage to ALL foes', targeted: false,
  apply(game, amt) {
    let total = 0;
    for (const foe of game.livingFoes()) total += game.dealDamage(foe, amt, 'card');
    return total;
  },
});
