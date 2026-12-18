// The cover is the manual: title, the hook in one line, four
// keepers with passives and starter decks, four modes, how the
// eclipse works, and the counts strip. One screen, everything sold.
'use strict';
U.app = {
  screen: 'cover', run: null, battle: null, reward: null, shop: null,
  selectedKeeper: 'dawn-warden', selectedMode: 'campaign',
  message: '', atlasTab: 'cards', shot: null,
};
U.renderCover = function renderCover(root) {
  const c = U.counts;
  root.innerHTML = `
  <section class="cover">
    <div class="cover-hero">
      <div class="cover-kicker">A DUAL-FACED CARD GAME OF THE ECLIPSE</div>
      <h1 class="game-title">UMBRA</h1>
      <p class="hook-line">${U.hook}</p>
      <p class="hook-sub">The strike in your hand becomes a shield at nightfall.
      The shield becomes a strike at dawn. On <strong>eclipse turns</strong> both faces wake
      and you choose. Spend a <strong>flip token</strong> to argue with the sky.
      Plan two turns ahead — or die in the dark holding the wrong half of your deck.</p>
      <div class="cover-numbers">
        <span><strong>${c.cards}</strong> cards</span><span><strong>${c.faces}</strong> faces</span>
        <span><strong>${c.keepers}</strong> keepers</span><span><strong>${c.foes}</strong> foes</span>
        <span><strong>${c.bosses}</strong> apex bosses</span><span><strong>${c.relics}</strong> relics</span>
        <span><strong>${c.tonics}</strong> tonics</span><span><strong>${c.encounters}</strong> encounters</span>
        <span><strong>${c.phases}</strong> eclipse phases</span><span><strong>${c.intents}</strong> forecast intents</span>
      </div>
    </div>
    <h2 class="section-title">Choose your keeper</h2>
    <div class="keeper-row" id="keeperRow"></div>
    <h2 class="section-title">Choose the sky</h2>
    <div class="mode-row" id="modeRow"></div>
    <div class="cover-actions">
      <button id="startBtn" class="primary-btn">◐ Begin the eclipse</button>
      <button id="atlasBtn" class="ghost-btn">✦ Eclipse Atlas (codex)</button>
    </div>
    <div class="howto">
      <h3>How the eclipse works</h3>
      <ol>
        <li><strong>Every card is two cards.</strong> Gold half = sun face, indigo half = moon face.</li>
        <li><strong>The wheel turns each turn</strong> through 8 phases: Dawn ☀ → First Dark ☾ → High Noon ☀ → <strong>ECLIPSE ◐ (both faces)</strong> → Dusk ☾ → Solar Flare ☀ → Midnight ☾ → <strong>UMBRA ◑ (both faces)</strong>.</li>
        <li><strong>Enemies forecast two deep</strong> (NEXT / THEN). Read them, then decide what to hold for the next sky.</li>
        <li><strong>Flip tokens</strong> turn your whole hand over mid-turn. <strong>Suits</strong> ☀☾✦☄ add a rider to every play.</li>
        <li>Climb <strong>3 regions × 8 floors</strong>, draft from ${c.cards} cards, collect ${c.relics} relics, break the final herald.</li>
      </ol>
      <p class="keys-line">Keys: <kbd>1</kbd>–<kbd>9</kbd> play card · <kbd>F</kbd> flip token · <kbd>E</kbd> end turn · <kbd>M</kbd> mute · <kbd>C</kbd> atlas</p>
    </div>
  </section>`;
  const keeperRow = root.querySelector('#keeperRow');
  for (const keeper of U.keepers) {
    const card = U.el('button', `keeper-card ${U.app.selectedKeeper === keeper.id ? 'selected' : ''}`);
    card.dataset.keeper = keeper.id;
    card.innerHTML = `<canvas width="180" height="200" aria-label="${keeper.name} portrait"></canvas>
      <div class="keeper-name" style="color:${keeper.color}">${keeper.glyph} ${keeper.name}</div>
      <div class="keeper-title">${keeper.title}</div>
      <div class="keeper-stats">${keeper.hp} HP · ${keeper.energy} energy · ${keeper.flipTokens} flip tokens</div>
      <div class="keeper-passive">${keeper.passive}</div>
      <div class="keeper-blurb">${keeper.blurb}</div>`;
    keeperRow.appendChild(card);
    U.paintKeeper(card.querySelector('canvas'), keeper);
    card.addEventListener('click', () => {
      U.app.selectedKeeper = keeper.id;
      U.audio.ensure(); U.audio.play('sun');
      U.render();
      U.scrollToNext('#startBtn');
    });
  }
  const modeRow = root.querySelector('#modeRow');
  for (const mode of U.modes) {
    const btn = U.el('button', `mode-card ${U.app.selectedMode === mode.id ? 'selected' : ''}`,
      `<div class="mode-glyph">${mode.glyph}</div><div class="mode-name">${mode.name}</div><div class="mode-text">${mode.text}</div>`);
    btn.addEventListener('click', () => {
      if (mode.id === 'atlas') { U.app.screen = 'atlas'; U.render(); return; }
      U.app.selectedMode = mode.id;
      U.render();
      U.scrollToNext('#startBtn');
    });
    modeRow.appendChild(btn);
  }
  root.querySelector('#startBtn').addEventListener('click', () => U.beginRun());
  root.querySelector('#atlasBtn').addEventListener('click', () => { U.app.screen = 'atlas'; U.render(); });
};
U.beginRun = function beginRun(seedOverride) {
  U.audio.ensure();
  const mode = U.app.selectedMode;
  const seed = seedOverride != null ? seedOverride
    : mode === 'daily' ? U.hashSeed('umbra-daily-' + new Date().toISOString().slice(0, 10))
    : (Math.random() * 0xffffffff) >>> 0;
  U.app.run = U.newRun(U.app.selectedKeeper, mode, seed);
  U.app.battle = null;
  U.app.screen = 'map';
  U.audio.eclipse();
  U.render();
  U.scrollToNext('.node-choice');
};
