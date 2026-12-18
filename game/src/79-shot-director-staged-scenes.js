// Shot director: ?shot=cover|battle|boss|map|reward|atlas|win|lose
// stages deterministic, busiest-possible scenes for screenshots —
// full hand mid-eclipse, three foes with forecasts, relics row,
// counts strip — the same scene every time, by seed.
'use strict';
U.stageShot = function stageShot(shot) {
  U.app.shot = shot;
  const seed = U.hashSeed('umbra-shot-' + shot);
  if (shot === 'cover') { U.app.screen = 'cover'; return; }
  if (shot === 'atlas') { U.app.screen = 'atlas'; U.app.atlasTab = 'cards'; return; }
  U.app.selectedKeeper = 'dawn-warden';
  U.app.selectedMode = 'campaign';
  U.beginRun(seed);
  const run = U.app.run;
  // a mid-run keeper: drafted cards, relics, tonics, gold
  run.deck.push('totality-sun-2', 'aurora-weave-star-2', 'mirror-tide-moon-1', 'comet-spear-comet-2');
  run.relics.push('corona-ring-sun', 'umbra-coin-moon', 'grave-bell-star', 'iron-eclipse-comet');
  run.tonics = ['firebomb-2', 'sunwater-2', 'oracle-tea-1'];
  run.gold = 214; run.hp = 63; run.battlesWon = 9; run.kills = 14;
  if (shot === 'map') {
    run.regionIdx = 1; run.floor = 3; run.map = U.makeRegionMap(run);
    U.app.screen = 'map';
    return;
  }
  if (shot === 'reward') {
    U.app.reward = U.battleRewards(run, 'elite');
    U.app.screen = 'reward';
    return;
  }
  if (shot === 'win' || shot === 'lose') {
    run.regionIdx = shot === 'win' ? 3 : 2; run.floor = 7; run.won = shot === 'win';
    run.cardsPlayed = 87; run.flipsUsed = 6; run.eclipsesSeen = 11; run.battlesWon = 21; run.kills = 34;
    if (shot === 'lose') run.hp = 0;
    U.app.screen = shot;
    return;
  }
  // battle / boss: stage the busiest table — eclipse turn, full hand
  run.regionIdx = shot === 'boss' ? 2 : 1;
  run.floor = shot === 'boss' ? 7 : 4;
  run.map = U.makeRegionMap(run);
  const battle = U.startBattle(run, shot === 'boss' ? 'boss' : 'elite');
  if (shot === 'battle' && battle.foes.length < 3) {
    const extra = U.byId('foes', 'umbra-star-wraith');
    battle.foes.push({ ...extra, uid: 424242, maxHp: extra.hp, hp: extra.hp - 9,
      block: 6, strength: 2, burn: 3, chill: 0, vulnerable: 1, thorns: 0,
      patternIdx: 1, charged: true, enraged: false });
  }
  battle.phaseIdx = 3; // ECLIPSE — both faces wake
  battle.faceOverride = null;
  battle.turn = 3;
  battle.energy = 4;
  battle.player.block = 11;
  battle.player.thorns = 3;
  battle.player.strength = 2;
  battle.foes.forEach((foe, i) => { foe.hp = Math.max(6, foe.hp - i * 11); foe.burn = i * 2; });
  battle.game.drawCards(2, 'shot');
  battle.game.log('◐ ECLIPSE: both faces of every card wake at once.');
  U.app.battle = battle;
  U.app.screen = 'battle';
};
