// The game API that effect kinds, suit riders, relics and tonics
// all speak. One place owns damage maths: vulnerable multiplies,
// block absorbs, thorns answer, kills pay out to relics and passives.
'use strict';
U.makeGame = function makeGame(battle) {
  const run = battle.run;
  const game = {
    battle,
    get player() { return battle.player; },
    log(msg) {
      battle.log.push(msg);
      if (battle.log.length > 60) battle.log.shift();
    },
    livingFoes() { return battle.foes.filter((f) => f.hp > 0); },
    dealDamage(target, amt, source) {
      if (!target || target.hp <= 0 || amt <= 0) return 0;
      let dmg = amt;
      if (target.vulnerable > 0) dmg = Math.round(dmg * 1.5);
      const absorbed = Math.min(target.block, dmg);
      target.block -= absorbed;
      const dealt = dmg - absorbed;
      target.hp -= dealt;
      if (dealt > 0) U.audio.hit();
      this.log(`${target.name} takes ${dealt}${absorbed ? ` (${absorbed} blocked)` : ''} [${source}].`);
      if (target.boss && !target.enraged && target.hp > 0 && target.hp <= target.maxHp / 2) {
        target.enraged = true; target.strength += 3;
        this.log(`${target.name} ENRAGES at half health (+3 strength)!`);
      }
      if (target.hp <= 0) this.onKill(target);
      return dealt;
    },
    onKill(target) {
      run.kills += 1;
      this.log(`${target.name} falls to the eclipse.`);
      const keeper = U.byId('keepers', run.keeperId);
      if (keeper.passiveId === 'deep-burn') this.healPlayer(2, 'passive');
      U.fireRelics(battle, 'kill');
      if (battle.targetUid === target.uid) {
        const next = this.livingFoes()[0];
        if (next) battle.targetUid = next.uid;
      }
      U.checkBattleEnd(battle);
    },
    hurtPlayer(amt, source) {
      let dmg = amt;
      if (battle.player.vulnerable > 0) dmg = Math.round(dmg * 1.5);
      const absorbed = Math.min(battle.player.block, dmg);
      battle.player.block -= absorbed;
      const dealt = dmg - absorbed;
      run.hp -= dealt;
      if (dealt > 0) U.audio.hurt();
      this.log(`You take ${dealt}${absorbed ? ` (${absorbed} blocked)` : ''} [${source}].`);
      U.checkBattleEnd(battle);
      return dealt;
    },
    gainBlock(amt, source) {
      battle.player.block += amt;
      if (amt > 0) U.audio.block();
      this.log(`+${amt} block [${source}] → ${battle.player.block}.`);
    },
    healPlayer(amt, source) {
      const before = run.hp;
      run.hp = Math.min(run.maxHp, run.hp + amt);
      if (run.hp > before) this.log(`Heal ${run.hp - before} [${source}] → ${run.hp}/${run.maxHp}.`);
    },
    gainEnergy(amt) { battle.energy += amt; this.log(`+${amt} energy → ${battle.energy}.`); },
    applyStatus(target, status, amt, source) {
      if (!target || target.hp <= 0) return;
      const keeper = U.byId('keepers', run.keeperId);
      let n = amt;
      if (status === 'burn' && keeper.passiveId === 'deep-burn' && source === 'card') n += 1;
      target[status] = (target[status] || 0) + n;
      this.log(`${target.name}: +${n} ${status} [${source}] → ${target[status]}.`);
    },
    drawCards(n, source) {
      for (let i = 0; i < n; i++) {
        if (battle.drawPile.length === 0) {
          if (battle.discard.length === 0) break;
          battle.drawPile = run.rng.shuffle(battle.discard);
          battle.discard = [];
          this.log('Discard reshuffled into the deck.');
        }
        if (battle.hand.length >= 10) { this.log('Hand is full (10).'); break; }
        battle.hand.push(battle.drawPile.pop());
      }
      if (n > 0 && source !== 'turn') this.log(`Draw ${n} [${source}].`);
    },
  };
  return game;
};
U.checkBattleEnd = function checkBattleEnd(battle) {
  if (battle.over) return;
  if (battle.run.hp <= 0) {
    battle.over = true; battle.won = false;
    battle.run.hp = 0; battle.run.over = true; battle.run.won = false;
    U.audio.lose();
  } else if (battle.foes.every((f) => f.hp <= 0)) {
    battle.over = true; battle.won = true;
    battle.run.battlesWon += 1;
    U.audio.win();
  }
};
