// Battle setup and turn flow. The eclipse wheel advances one step
// per turn; the woken face follows it unless the player spends a
// flip token to argue with the sky. Block expires at turn start,
// burn ticks, and the forecast always shows NEXT and THEN.
'use strict';
let UID = 1;
U.startBattle = function startBattle(run, nodeKind) {
  const region = U.currentRegion(run);
  const rng = run.rng;
  const depth = run.regionIdx * 8 + run.floor; // 0..23+ across a run
  const foes = [];
  const makeFoe = (def, hpMul) => ({
    ...def, uid: UID++, maxHp: Math.round(def.hp * hpMul), hp: Math.round(def.hp * hpMul),
    block: 0, strength: def.rider === 'strength' ? 2 : 0,
    burn: 0, chill: 0, vulnerable: 0, thorns: def.rider === 'thorns' ? 3 : 0,
    patternIdx: rng.int(def.pattern.length), charged: false, enraged: false,
  });
  if (nodeKind === 'boss') {
    const boss = U.byId('bosses', `apex-${region.bossSpecies}`);
    foes.push(makeFoe(boss, 1 + run.regionIdx * 0.18));
  } else {
    const count = nodeKind === 'elite' ? 2 : (depth >= 5 && rng.next() < 0.45 ? 2 : 1);
    for (let i = 0; i < count; i++) {
      const speciesId = rng.pick(region.speciesPool);
      const courtId = nodeKind === 'elite' && rng.next() < 0.5 ? 'umbra' : region.courtId;
      const def = U.byId('foes', `${courtId}-${speciesId}`);
      foes.push(makeFoe(def, (nodeKind === 'elite' ? 1.25 : 1) * (1 + depth * 0.045)));
    }
  }
  const keeper = U.byId('keepers', run.keeperId);
  const battle = {
    run, nodeKind, region, foes, turn: 0, phaseIdx: rng.int(2), // start on dawn or first dark
    faceOverride: null, energy: keeper.energy, energyPenalty: 0,
    hand: [], drawPile: rng.shuffle(run.deck.map((cardId) => ({ uid: UID++, cardId }))),
    discard: [], flipTokens: keeper.flipTokens,
    player: { block: 0, thorns: keeper.passiveId === 'hedged' ? 3 : 0, strength: 0, burn: 0, vulnerable: 0 },
    log: [], over: false, won: false, firstSunUsed: false, firstMoonUsed: false,
    targetUid: foes[0].uid,
  };
  battle.game = U.makeGame(battle);
  battle.game.log(`${foes.map((f) => f.name).join(' and ')} ${foes.length > 1 ? 'bar' : 'bars'} the way. The eclipse turns…`);
  U.fireRelics(battle, 'battleStart');
  U.beginPlayerTurn(battle, true);
  return battle;
};
U.battlePhase = (battle) => U.phases[battle.phaseIdx % 8];
U.wokenFace = function wokenFace(battle) {
  if (battle.faceOverride) return battle.faceOverride;
  return U.battlePhase(battle).face; // 'sun' | 'moon' | 'both'
};
U.beginPlayerTurn = function beginPlayerTurn(battle, first = false) {
  const keeper = U.byId('keepers', battle.run.keeperId);
  if (!first) {
    battle.phaseIdx += 1;
    battle.faceOverride = null;
    battle.turn += 1;
  }
  const phase = U.battlePhase(battle);
  if (phase.face === 'both') {
    battle.run.eclipsesSeen += 1;
    U.audio.eclipse();
  }
  battle.player.block = 0;
  if (battle.player.burn > 0) {
    battle.run.hp -= battle.player.burn;
    battle.game.log(`Burn bites you for ${battle.player.burn}.`);
    battle.player.burn = Math.max(0, battle.player.burn - 1);
  }
  if (battle.player.vulnerable > 0) battle.player.vulnerable -= 1;
  battle.energy = Math.max(0, keeper.energy - battle.energyPenalty);
  battle.energyPenalty = 0;
  battle.firstSunUsed = false;
  battle.firstMoonUsed = false;
  battle.playsThisTurn = 0;
  battle.game.drawCards(5, 'turn');
  U.fireRelics(battle, 'turnStart');
  if (phase.face === 'both') U.fireRelics(battle, 'eclipse');
  battle.game.log(`— ${phase.name}: ${phase.text}`);
  U.checkBattleEnd(battle);
};
U.intentOf = function intentOf(foe, ahead = 0) {
  const id = foe.pattern[(foe.patternIdx + ahead) % foe.pattern.length];
  return U.byId('intentKinds', id);
};
