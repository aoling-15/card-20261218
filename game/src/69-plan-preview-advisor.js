// The plan preview: the game does the maths out loud. It reads the
// woken faces, the energy, and the NEXT intents, then states the
// best line it can see — lethal first, survival second, value third.
// Champions show their working; so does the eclipse.
'use strict';
U.faceValue = function faceValue(battle, card, face) {
  let dmg = 0, block = 0, utility = 0;
  for (const [kind, amt] of card[face]) {
    if (kind === 'dmg' || kind === 'drain') dmg += amt + battle.player.strength;
    else if (kind === 'rally') dmg += (amt + battle.player.strength) * battle.game.livingFoes().length;
    else if (kind === 'block') block += amt;
    else if (kind === 'draw' || kind === 'energy') utility += amt * 4;
    else if (kind === 'heal') utility += amt;
    else utility += amt * 1.5;
  }
  return { dmg, block, utility, total: dmg + block + utility };
};
U.incomingDamage = function incomingDamage(battle) {
  let total = 0;
  for (const foe of battle.game.livingFoes()) {
    const intent = U.intentOf(foe, 0);
    if (intent.id === 'attack') total += Math.max(0, foe.dmg + foe.strength - foe.chill);
    if (intent.id === 'heavy') total += Math.max(0, Math.round(foe.dmg * 1.7) + foe.strength - foe.chill);
    if (foe.charged && (intent.id === 'attack' || intent.id === 'heavy')) total = Math.round(total * 1.4);
  }
  return total;
};
U.planPreview = function planPreview(battle) {
  const woken = U.wokenFace(battle);
  const faces = woken === 'both' ? ['sun', 'moon'] : [woken];
  const playable = [];
  for (const h of battle.hand) {
    const card = U.byId('cards', h.cardId);
    if (card.cost > battle.energy) continue;
    for (const face of faces) playable.push({ card, face, v: U.faceValue(battle, card, face) });
  }
  const incoming = U.incomingDamage(battle);
  const target = battle.foes.find((f) => f.uid === battle.targetUid && f.hp > 0);
  if (playable.length === 0) {
    return incoming > battle.player.block
      ? `PLAN: nothing playable — brace for ${incoming - battle.player.block} through your block, or spend a flip token (${battle.flipTokens} left).`
      : `PLAN: nothing playable, but your ${battle.player.block} block covers the ${incoming} incoming. End the turn and let the wheel turn.`;
  }
  const lethal = target && playable.find((p) => p.v.dmg >= target.hp + target.block);
  if (lethal) return `PLAN: ${lethal.card.name} (${lethal.face}) is LETHAL on ${target.name} — ${lethal.v.dmg} into ${target.hp + target.block}. Take the kill.`;
  const best = playable.slice().sort((a, b) => b.v.total - a.v.total)[0];
  const danger = incoming - battle.player.block;
  if (danger > 0) {
    const guard = playable.slice().sort((a, b) => b.v.block - a.v.block)[0];
    if (guard.v.block > 0) {
      return `PLAN: ${incoming} incoming vs ${battle.player.block} block — ${guard.card.name} (${guard.face}) adds ${guard.v.block} block. Then ${best.card.name} for value.`;
    }
    return `PLAN: ${incoming} incoming and no block in the woken faces — race them: ${best.card.name} (${best.face}) for ${best.v.dmg} damage, or flip the hand.`;
  }
  const nextPhase = U.phases[(battle.phaseIdx + 1) % 8];
  return `PLAN: play ${best.card.name} (${best.face}) — ${best.v.dmg} dmg / ${best.v.block} block / ${Math.round(best.v.utility)} utility. Next sky: ${nextPhase.name} (${nextPhase.face} faces).`;
};
