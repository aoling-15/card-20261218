// Win and loss screens: the full run ledger either way — regions
// climbed, battles won, kills, cards played, flips spent, eclipses
// seen, final deck and relics — because a run should end with proof.
'use strict';
U.runLedgerHTML = function runLedgerHTML(run) {
  const keeper = U.byId('keepers', run.keeperId);
  return `
  <div class="ledger">
    <div><strong>${keeper.glyph} ${keeper.name}</strong> · ${U.byId('modes', run.mode).name}</div>
    <div>Regions climbed: <strong>${run.regionIdx + (run.won ? 0 : 1)}</strong> · Battles won: <strong>${run.battlesWon}</strong> · Kills: <strong>${run.kills}</strong></div>
    <div>Cards played: <strong>${run.cardsPlayed}</strong> · Flip tokens spent: <strong>${run.flipsUsed}</strong> · Eclipse turns seen: <strong>${run.eclipsesSeen}</strong></div>
    <div>Deck: <strong>${run.deck.length} cards</strong> · Relics: <strong>${run.relics.length}</strong> · Gold: <strong>${run.gold}</strong></div>
    <div class="ledger-score">Final score: <strong>${U.runScore(run)}</strong></div>
  </div>
  ${run.relics.length ? `<div class="relic-row">${run.relics.map((id) => {
    const r = U.byId('relics', id);
    return `<span class="relic-chip" title="${U.esc(r.text)}">${r.glyph} ${U.esc(r.name)}</span>`;
  }).join('')}</div>` : ''}
  <h3 class="section-title">Final deck — both faces of every card</h3>
  <div class="card-grid">${run.deck.map((id) => U.cardHTML(U.byId('cards', id), { woken: 'both' })).join('')}</div>`;
};
U.renderWin = function renderWin(root) {
  const run = U.app.run;
  root.innerHTML = `
  <section class="end-screen win-screen">
    <div class="end-glyph">☀</div>
    <h2 class="end-title">THE ECLIPSE BREAKS</h2>
    <p class="hook-line">You held both halves of every card and played the right one in the dark.</p>
    ${U.runLedgerHTML(run)}
    <div class="cover-actions">
      <button id="againBtn" class="primary-btn">◐ New eclipse</button>
      <button id="endlessBtn" class="ghost-btn">◑ Continue into Endless Umbra</button>
    </div>
  </section>`;
  root.querySelector('#againBtn').addEventListener('click', () => {
    U.app.run = null; U.app.screen = 'cover'; U.render();
  });
  root.querySelector('#endlessBtn').addEventListener('click', () => {
    run.mode = 'endless'; run.over = false; run.won = false;
    run.map = U.makeRegionMap(run);
    run.hp = Math.min(run.maxHp, run.hp + Math.round(run.maxHp * 0.5));
    U.app.message = 'Endless Umbra: the wheel keeps turning.';
    U.app.screen = 'map'; U.render();
    U.scrollToNext('.node-choice:not([disabled])');
  });
};
U.renderLose = function renderLose(root) {
  const run = U.app.run;
  const region = U.currentRegion(run);
  root.innerHTML = `
  <section class="end-screen lose-screen">
    <div class="end-glyph">◑</div>
    <h2 class="end-title">TOTALITY</h2>
    <p class="hook-line">The dark kept the last card. ${region.name}, floor ${run.floor + 1} — the wheel turns without you.</p>
    ${U.runLedgerHTML(run)}
    <div class="cover-actions">
      <button id="retryBtn" class="primary-btn">☀ Try the eclipse again</button>
      <button id="loseAtlasBtn" class="ghost-btn">✦ Study the Atlas</button>
    </div>
  </section>`;
  root.querySelector('#retryBtn').addEventListener('click', () => {
    U.app.run = null; U.app.battle = null; U.app.screen = 'cover'; U.render();
  });
  root.querySelector('#loseAtlasBtn').addEventListener('click', () => {
    U.app.screen = 'atlas'; U.app.returnTo = 'lose'; U.render();
  });
};
