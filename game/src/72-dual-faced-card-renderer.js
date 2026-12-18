// The dual-faced card: sun half on top in gold, moon half below in
// indigo. The woken face glows and grows; the sleeping face dims but
// stays readable, because planning the next sky is the whole game.
// On eclipse turns both halves light up with their own play buttons.
'use strict';
U.cardHTML = function cardHTML(card, opts = {}) {
  const suit = U.byId('suits', card.suitId);
  const woken = opts.woken || 'both';
  const faceBlock = (face) => {
    const active = woken === 'both' || woken === face;
    const icon = face === 'sun' ? '☀' : '☾';
    return `<div class="card-face ${face} ${active ? 'woken' : 'sleeping'}">
      <div class="face-head">${icon} ${face.toUpperCase()}${active ? '' : ' · asleep'}</div>
      <div class="face-text">${U.esc(U.faceText(card[face]))}</div>
    </div>`;
  };
  const tierStars = '★'.repeat(card.tier);
  return `<div class="card rarity-${card.rarity} ${opts.playable === false ? 'unplayable' : ''}"
      style="--suit:${suit.color}" data-card="${card.id}">
    <div class="card-top">
      <span class="cost-orb" title="Energy cost">${card.cost}</span>
      <span class="card-name">${U.esc(card.name)}</span>
      <span class="suit-glyph" title="${suit.name} suit">${suit.glyph}</span>
    </div>
    <div class="card-meta">${card.rarity} · tier ${card.tier} ${tierStars} · ${suit.name} suit</div>
    ${faceBlock('sun')}
    <div class="card-eclipse-line">◐</div>
    ${faceBlock('moon')}
    <div class="card-rider">${U.esc(suit.riderText)}</div>
    <div class="card-flavor">${U.esc(card.flavor)}</div>
    ${opts.buttons || ''}
  </div>`;
};
U.cardButtons = function cardButtons(battle, handEntry) {
  const card = U.byId('cards', handEntry.cardId);
  const woken = U.wokenFace(battle);
  const afford = battle.energy >= card.cost;
  if (woken === 'both') {
    return `<div class="card-actions">
      <button class="play-btn sun-btn" data-play="${handEntry.uid}" data-face="sun" ${afford ? '' : 'disabled'}>☀ Play sun</button>
      <button class="play-btn moon-btn" data-play="${handEntry.uid}" data-face="moon" ${afford ? '' : 'disabled'}>☾ Play moon</button>
    </div>`;
  }
  const icon = woken === 'sun' ? '☀' : '☾';
  return `<div class="card-actions">
    <button class="play-btn ${woken}-btn" data-play="${handEntry.uid}" data-face="${woken}" ${afford ? '' : 'disabled'}>
      ${icon} Play ${woken} (${card.cost}⚡)</button>
  </div>`;
};
