// The region map: 8 floors, two choices a floor, the apex boss
// enthroned at the top. The run HUD rides along — HP, gold, deck,
// relics, tonics — so the next decision is always informed.
'use strict';
U.runHudHTML = function runHudHTML(run) {
  const keeper = U.byId('keepers', run.keeperId);
  const region = U.currentRegion(run);
  return `<div class="run-hud">
    <span class="hud-keeper" style="color:${keeper.color}">${keeper.glyph} ${keeper.name}</span>
    <span>❤ ${run.hp}/${run.maxHp}</span>
    <span>🪙 ${run.gold} gold</span>
    <span>🂠 ${run.deck.length} cards</span>
    <span>✦ ${run.relics.length} relics</span>
    <span>⚗ ${run.tonics.length} tonics</span>
    <span class="hud-region">${region.name} · floor ${run.floor + 1}/${region.floors} · region ${run.regionIdx + 1}${run.mode === 'endless' ? ' (endless)' : '/3'}</span>
    <span>Score ${U.runScore(run)}</span>
  </div>
  ${run.relics.length ? `<div class="relic-row">${run.relics.map((id) => {
    const r = U.byId('relics', id);
    return `<span class="relic-chip" title="${U.esc(r.text)}">${r.glyph} ${U.esc(r.name)}</span>`;
  }).join('')}</div>` : ''}`;
};
U.renderMap = function renderMap(root) {
  const run = U.app.run;
  const region = U.currentRegion(run);
  const court = U.byId('courts', region.courtId);
  root.innerHTML = `
  <section class="map-screen">
    ${U.runHudHTML(run)}
    <h2 class="region-title">${region.name}</h2>
    <p class="region-blurb">${region.blurb} Ruled by the <strong style="color:${court.color}">${court.name}</strong> — ${court.text}</p>
    ${U.app.message ? `<p class="app-message">${U.esc(U.app.message)}</p>` : ''}
    <div class="map-columns" id="mapColumns"></div>
    <div class="map-actions">
      <button id="deckBtn" class="ghost-btn">🂠 View deck (${run.deck.length})</button>
      <button id="atlasBtn2" class="ghost-btn">✦ Atlas</button>
      <button id="abandonBtn" class="ghost-btn danger">Abandon run</button>
    </div>
    <div id="deckView"></div>
  </section>`;
  U.app.message = '';
  const cols = root.querySelector('#mapColumns');
  run.map.forEach((choices, floorIdx) => {
    const col = U.el('div', `map-floor ${floorIdx === run.floor ? 'current' : floorIdx < run.floor ? 'done' : 'future'}`);
    col.innerHTML = `<div class="floor-label">${floorIdx === region.floors - 1 ? '♛' : 'Floor ' + (floorIdx + 1)}</div>`;
    for (const node of choices) {
      const info = U.NODE_INFO[node.kind];
      const btn = U.el('button', `node-choice kind-${node.kind}`,
        `<div class="node-icon">${info.icon}</div><div class="node-label">${node.label || info.label}</div><div class="node-text">${info.text}</div>`);
      btn.disabled = floorIdx !== run.floor;
      if (floorIdx === run.floor) {
        btn.addEventListener('click', () => U.enterNode(node.kind));
      }
      col.appendChild(btn);
    }
    cols.appendChild(col);
  });
  root.querySelector('#deckBtn').addEventListener('click', () => {
    const view = root.querySelector('#deckView');
    view.innerHTML = `<h3 class="section-title">Your deck — every card, both faces</h3>
      <div class="card-grid">${run.deck.map((id) => U.cardHTML(U.byId('cards', id), { woken: 'both' })).join('')}</div>`;
    U.scrollToNext('#deckView');
  });
  root.querySelector('#atlasBtn2').addEventListener('click', () => { U.app.screen = 'atlas'; U.app.returnTo = 'map'; U.render(); });
  root.querySelector('#abandonBtn').addEventListener('click', () => {
    U.app.run = null; U.app.screen = 'cover'; U.render();
  });
};
U.enterNode = function enterNode(kind) {
  const run = U.app.run;
  U.audio.ensure();
  if (kind === 'battle' || kind === 'elite' || kind === 'boss') {
    U.app.battle = U.startBattle(run, kind);
    U.app.screen = 'battle';
  } else if (kind === 'rest') {
    U.app.screen = 'rest';
  } else if (kind === 'shop') {
    U.app.shop = U.shopStock(run);
    U.app.screen = 'shop';
  } else if (kind === 'treasure') {
    const gold = run.rng.range(35, 65);
    run.gold += gold;
    let tonicNote = '';
    if (run.tonics.length < 3) {
      const tonic = run.rng.pick(U.tonics);
      run.tonics.push(tonic.id);
      tonicNote = ` and a ${tonic.name}`;
    }
    U.app.message = `◐ Eclipse cache: +${gold} gold${tonicNote}.`;
    U.audio.coin();
    U.afterNode();
    return;
  }
  U.render();
  U.scrollToNext('.primary-btn, .node-choice, .hand-row');
};
U.afterNode = function afterNode() {
  const run = U.app.run;
  const result = U.advanceRun(run);
  if (result === 'won') {
    U.app.screen = 'win';
    U.audio.win();
  } else {
    if (result === 'next-region') {
      const region = U.currentRegion(run);
      U.app.message = `The eclipse breaks over ${region.name}. Region ${run.regionIdx + 1} begins — heal 25% on the road.`;
      run.hp = Math.min(run.maxHp, run.hp + Math.round(run.maxHp * 0.25));
    }
    U.app.screen = 'map';
  }
  U.render();
  U.scrollToNext('.node-choice:not([disabled]), .primary-btn');
};
