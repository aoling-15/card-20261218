// The enemy turn: burn ticks first, then each living foe performs
// its forecast intent exactly as advertised. Chill softens attacks,
// thorns answer them, court riders ride along. Then the wheel turns.
'use strict';
U.endPlayerTurn = function endPlayerTurn(battle) {
  if (battle.over) return;
  U.fireRelics(battle, 'endTurn');
  // discard the unplayed hand — the eclipse does not wait
  battle.discard.push(...battle.hand);
  battle.hand = [];
  for (const foe of battle.foes) {
    if (foe.hp <= 0 || battle.over) continue;
    if (foe.burn > 0) {
      battle.game.log(`♨ ${foe.name} burns for ${foe.burn}.`);
      foe.hp -= foe.burn;
      foe.burn = Math.max(0, foe.burn - 1);
      if (foe.hp <= 0) { battle.game.onKill(foe); continue; }
    }
    foe.block = 0;
    U.resolveIntent(battle, foe);
    if (foe.vulnerable > 0) foe.vulnerable -= 1;
    if (foe.chill > 0) foe.chill -= 1;
    foe.patternIdx = (foe.patternIdx + 1) % foe.pattern.length;
  }
  if (!battle.over) U.beginPlayerTurn(battle);
};
U.resolveIntent = function resolveIntent(battle, foe) {
  const intent = U.intentOf(foe, 0);
  const game = battle.game;
  const hitPlayer = (raw) => {
    let amt = raw + foe.strength - foe.chill;
    if (foe.charged) { amt = Math.round(amt * 1.8); foe.charged = false; }
    amt = Math.max(0, amt);
    const dealt = game.hurtPlayer(amt, foe.name);
    if (dealt > 0 || amt > 0) {
      if (foe.rider === 'burn') { battle.player.burn += 1; game.log('Ember rider: you gain 1 burn.'); }
      if (foe.rider === 'chill') { battle.energyPenalty += 0; game.log('Tidal rider: chill creeps into your hands.'); }
      if (foe.rider === 'vulnerable') { battle.player.vulnerable += 1; game.log('Starlit rider: you are vulnerable.'); }
    }
    if (battle.player.thorns > 0 && foe.hp > 0) {
      game.log(`Thorns bite ${foe.name} for ${battle.player.thorns}.`);
      foe.hp -= battle.player.thorns;
      if (foe.hp <= 0) game.onKill(foe);
    }
  };
  switch (intent.id) {
    case 'attack': game.log(`${foe.name} attacks.`); hitPlayer(foe.dmg); break;
    case 'heavy': game.log(`${foe.name} winds up a heavy blow!`); hitPlayer(Math.round(foe.dmg * 1.7)); break;
    case 'charge': foe.charged = true; game.log(`${foe.name} charges eclipse energy — next hit is huge.`); break;
    case 'block': foe.block += 8 + foe.dmg; game.log(`${foe.name} guards (+${8 + foe.dmg} block).`); break;
    case 'buff': foe.strength += 2; game.log(`${foe.name} empowers itself (+2 strength → ${foe.strength}).`); break;
    case 'debuff': battle.player.vulnerable += 2; game.log(`${foe.name} hexes you: +2 vulnerable.`); break;
    case 'burn': battle.player.burn += 3; game.log(`${foe.name} sets you alight: +3 burn.`); break;
    case 'steal': battle.energyPenalty += 1; game.log(`${foe.name} steals your starlight: -1 energy next turn.`); break;
    case 'heal': {
      const healed = Math.min(foe.maxHp - foe.hp, 10 + foe.dmg);
      foe.hp += healed; game.log(`${foe.name} mends ${healed} HP → ${foe.hp}/${foe.maxHp}.`);
      break;
    }
    case 'summon': {
      if (battle.foes.filter((f) => f.hp > 0).length < 3) {
        const region = battle.region;
        const speciesId = battle.run.rng.pick(region.speciesPool);
        const def = U.byId('foes', `${region.courtId}-${speciesId}`);
        const ally = { ...def, uid: 100000 + battle.run.rng.int(899999),
          maxHp: def.hp, hp: def.hp, block: 0, strength: 0, burn: 0, chill: 0,
          vulnerable: 0, thorns: def.rider === 'thorns' ? 3 : 0,
          patternIdx: 0, charged: false, enraged: false };
        battle.foes.push(ally);
        game.log(`${foe.name} summons ${ally.name}!`);
      } else {
        game.log(`${foe.name} calls out, but the court is already full.`);
      }
      break;
    }
    default: break;
  }
  U.checkBattleEnd(battle);
};
