// Playing a card: pay energy, resolve the woken face (phase bonus,
// strength and keeper passives folded in), fire the suit rider, then
// face-loyal relics. Flip tokens argue with the sky once per spend.
'use strict';
U.playCard = function playCard(battle, handUid, face) {
  const idx = battle.hand.findIndex((h) => h.uid === handUid);
  if (idx < 0 || battle.over) return false;
  const card = U.byId('cards', battle.hand[idx].cardId);
  const woken = U.wokenFace(battle);
  if (woken !== 'both' && face !== woken) return false;
  if (battle.energy < card.cost) { battle.game.log('Not enough energy.'); return false; }
  if (battle.playsThisTurn >= 40) { battle.game.log('The eclipse itself is dizzy — 40 cards in one turn is enough.'); return false; }
  battle.playsThisTurn += 1;
  battle.energy -= card.cost;
  battle.hand.splice(idx, 1);
  battle.discard.push({ uid: handUid, cardId: card.id });
  battle.run.cardsPlayed += 1;
  U.audio.play(face);
  const phase = U.battlePhase(battle);
  const keeper = U.byId('keepers', battle.run.keeperId);
  let target = battle.foes.find((f) => f.uid === battle.targetUid && f.hp > 0)
    || battle.game.livingFoes()[0];
  battle.game.log(`▶ ${card.name} (${face} face): ${U.faceText(card[face])}`);
  let dealt = 0;
  for (const [kind, baseAmt] of card[face]) {
    let amt = baseAmt;
    if (phase.bonus && phase.bonus.face === face && phase.bonus.kind === kind) amt += phase.bonus.amt;
    if (kind === 'dmg' || kind === 'rally' || kind === 'drain') {
      amt += battle.player.strength;
      if (face === 'sun' && keeper.passiveId === 'first-sun' && !battle.firstSunUsed) amt += 3;
    }
    const effect = U.byId('effectKinds', kind);
    dealt += effect.apply(battle.game, amt, target) || 0;
    if (target && target.hp <= 0) target = battle.game.livingFoes()[0];
  }
  const suit = U.byId('suits', card.suitId);
  suit.rider(battle.game, card, target, dealt);
  if (face === 'sun') {
    if (keeper.passiveId === 'first-sun') battle.firstSunUsed = true;
    U.fireRelics(battle, 'sunCard');
  } else {
    if (keeper.passiveId === 'moon-draw' && !battle.firstMoonUsed) {
      battle.firstMoonUsed = true;
      battle.game.drawCards(1, 'Tide Oracle passive');
    }
    U.fireRelics(battle, 'moonCard');
  }
  U.checkBattleEnd(battle);
  return true;
};
U.spendFlipToken = function spendFlipToken(battle) {
  if (battle.over || battle.flipTokens <= 0) return false;
  const woken = U.wokenFace(battle);
  if (woken === 'both') { battle.game.log('Both faces already wake — no flip needed.'); return false; }
  battle.flipTokens -= 1;
  battle.run.flipsUsed += 1;
  battle.faceOverride = woken === 'sun' ? 'moon' : 'sun';
  U.audio.flip();
  battle.game.log(`◐ Flip token spent: the hand turns to its ${battle.faceOverride} faces.`);
  U.fireRelics(battle, 'flip');
  return true;
};
U.fireRelics = function fireRelics(battle, trigger) {
  for (const relicId of battle.run.relics) {
    const relic = U.byId('relics', relicId);
    if (!relic || relic.trigger !== trigger || battle.over) continue;
    const effect = U.byId('effectKinds', relic.kind);
    battle.game.log(`✦ ${relic.name}: ${relic.text}`);
    if (relic.kind === 'chill' || relic.kind === 'vulnerable') {
      for (const foe of battle.game.livingFoes()) effect.apply(battle.game, relic.amt, foe);
    } else if (effect.targeted) {
      const foes = battle.game.livingFoes();
      if (foes.length) effect.apply(battle.game, relic.amt, battle.run.rng.pick(foes));
    } else {
      effect.apply(battle.game, relic.amt, null);
    }
  }
};
U.useTonic = function useTonic(battle, tonicIdx) {
  const tonicId = battle.run.tonics[tonicIdx];
  if (!tonicId || battle.over) return false;
  const tonic = U.byId('tonics', tonicId);
  battle.run.tonics.splice(tonicIdx, 1);
  const effect = U.byId('effectKinds', tonic.kind);
  battle.game.log(`⚗ ${tonic.name}: ${tonic.text} (${tonic.amt})`);
  if (tonic.kind === 'chill' || tonic.kind === 'vulnerable') {
    for (const foe of battle.game.livingFoes()) effect.apply(battle.game, tonic.amt, foe);
  } else if (effect.targeted) {
    const foes = battle.game.livingFoes();
    if (foes.length) effect.apply(battle.game, tonic.amt, battle.run.rng.pick(foes));
  } else {
    effect.apply(battle.game, tonic.amt, null);
  }
  U.audio.coin();
  U.checkBattleEnd(battle);
  return true;
};
