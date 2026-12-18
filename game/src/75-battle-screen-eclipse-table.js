// The battle table: eclipse wheel dial, plan preview, foes with
// NEXT/THEN intent forecasts, the keeper panel, the dual-faced
// hand, tonics, flip tokens, and the battle log. Dense on purpose —
// every panel is a decision the player is about to make.
'use strict';
U.phaseDialHTML = function phaseDialHTML(battle) {
  const phase = U.battlePhase(battle);
  const dots = U.phases.map((p, i) => {
    const cls = i === battle.phaseIdx % 8 ? 'now' : i === (battle.phaseIdx + 1) % 8 ? 'next' : '';
    return `<span class="phase-dot ${cls} face-${p.face}" title="${p.name}: ${p.text}">${p.icon}</span>`;
  }).join('<span class="phase-arrow">→</span>');
  return `<div class="phase-dial" aria-label="Eclipse wheel">
    <div class="phase-now">${phase.icon} <strong>${phase.name}</strong> — ${phase.text}
    ${battle.faceOverride ? `<span class="override-note">◐ hand flipped to ${battle.faceOverride} faces by token</span>` : ''}</div>
    <div class="phase-dots">${dots}</div>
  </div>`;
};
U.foeHTML = function foeHTML(battle, foe) {
  const next = U.intentOf(foe, 0);
  const then = U.intentOf(foe, 1);
  const court = U.byId('courts', foe.courtId);
  const targeted = battle.targetUid === foe.uid && foe.hp > 0;
  return `<div class="foe ${foe.hp <= 0 ? 'dead' : ''} ${targeted ? 'targeted' : ''} ${foe.boss ? 'boss' : ''}"
      data-foe="${foe.uid}" role="button" tabindex="0" aria-label="Target ${U.esc(foe.name)}">
    <div class="foe-court" style="color:${court.color}">${court.name}</div>
    <canvas width="220" height="220" class="foe-canvas"></canvas>
    <div class="foe-name">${U.esc(foe.name)}${targeted ? ' ◎' : ''}</div>
    ${U.hpBar(foe.hp, foe.maxHp)}
    ${U.statusChips(foe)}
    <div class="intent-row">
      <span class="intent next-intent" title="Next move">NEXT ${next.icon} ${next.label}: ${next.describe(foe)}</span>
      <span class="intent then-intent" title="Move after that">THEN ${then.icon} ${then.label}: ${then.describe(foe)}</span>
    </div>
    <div class="foe-trait">${U.esc(foe.trait)}</div>
  </div>`;
};
U.renderBattle = function renderBattle(root) {
  const battle = U.app.battle;
  const run = battle.run;
  const keeper = U.byId('keepers', run.keeperId);
  const woken = U.wokenFace(battle);
  root.innerHTML = `
  <section class="battle-screen">
    ${U.runHudHTML(run)}
    ${U.phaseDialHTML(battle)}
    <div class="plan-bar" role="status">${U.esc(U.planPreview(battle))}</div>
    <div class="foe-row" id="foeRow"></div>
    <div class="battle-middle">
      <div class="keeper-panel">
        <canvas width="150" height="170" id="keeperCanvas"></canvas>
        <div class="keeper-panel-name" style="color:${keeper.color}">${keeper.glyph} ${keeper.name}</div>
        ${U.hpBar(run.hp, run.maxHp)}
        ${U.statusChips(battle.player)}
        <div class="energy-row" title="Energy">
          ${Array.from({ length: Math.max(keeper.energy, battle.energy) }, (_, i) =>
            `<span class="energy-orb ${i < battle.energy ? 'full' : 'spent'}">⚡</span>`).join('')}
          <span class="energy-num">${battle.energy} energy</span>
        </div>
        <div class="piles">🂠 Draw ${battle.drawPile.length} · Discard ${battle.discard.length} · Turn ${battle.turn + 1}</div>
        <div class="tonic-row" id="tonicRow"></div>
      </div>
      <div class="battle-log" id="battleLog" aria-live="polite">
        ${battle.log.slice(-9).map((line) => `<div class="log-line">${U.esc(line)}</div>`).join('')}
      </div>
    </div>
    <div class="hand-label">${woken === 'both'
      ? '◐ ECLIPSE — both faces wake. Choose per card.'
      : `${woken === 'sun' ? '☀' : '☾'} ${woken.toUpperCase()} faces wake — the other half sleeps until the wheel turns.`}
      <span class="target-note">◎ target: ${U.esc((battle.foes.find((f) => f.uid === battle.targetUid) || {}).name || '—')} (click a foe to retarget)</span>
    </div>
    <div class="hand-row" id="handRow"></div>
    <div class="battle-controls">
      <button id="flipBtn" class="flip-btn" ${battle.flipTokens > 0 && woken !== 'both' ? '' : 'disabled'}>
        ◐ Flip the hand (${battle.flipTokens} tokens) [F]</button>
      <button id="endTurnBtn" class="primary-btn end-turn">End turn — let the wheel turn [E]</button>
    </div>
  </section>`;
  U.paintKeeper(root.querySelector('#keeperCanvas'), keeper);
  const foeRow = root.querySelector('#foeRow');
  for (const foe of battle.foes) {
    const holder = U.el('div', 'foe-holder');
    holder.innerHTML = U.foeHTML(battle, foe);
    foeRow.appendChild(holder);
    U.paintFoe(holder.querySelector('.foe-canvas'), foe);
    const node = holder.querySelector('.foe');
    const retarget = () => {
      if (foe.hp > 0) { battle.targetUid = foe.uid; U.render(); U.scrollToNext('.hand-row'); }
    };
    node.addEventListener('click', retarget);
    node.addEventListener('keydown', (e) => { if (e.key === 'Enter') retarget(); });
  }
  const tonicRow = root.querySelector('#tonicRow');
  if (run.tonics.length === 0) tonicRow.innerHTML = '<span class="no-tonics">No tonics</span>';
  run.tonics.forEach((tonicId, i) => {
    const tonic = U.byId('tonics', tonicId);
    const btn = U.el('button', 'tonic-btn', `⚗ ${U.esc(tonic.name)} (${tonic.amt})`);
    btn.title = tonic.text;
    btn.addEventListener('click', () => {
      if (U.useTonic(battle, i)) { U.afterBattleAction(); }
    });
    tonicRow.appendChild(btn);
  });
  const handRow = root.querySelector('#handRow');
  if (battle.hand.length === 0) {
    handRow.innerHTML = '<div class="empty-hand">Hand empty — end the turn and draw under a new sky.</div>';
  }
  battle.hand.forEach((entry, i) => {
    const card = U.byId('cards', entry.cardId);
    const holder = U.el('div', 'hand-card');
    holder.innerHTML = `<div class="hand-key">${i + 1}</div>` +
      U.cardHTML(card, { woken, playable: battle.energy >= card.cost, buttons: U.cardButtons(battle, entry) });
    handRow.appendChild(holder);
  });
  handRow.querySelectorAll('[data-play]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const uid = Number(btn.dataset.play);
      if (U.playCard(battle, uid, btn.dataset.face)) U.afterBattleAction();
    });
  });
  root.querySelector('#flipBtn').addEventListener('click', () => {
    if (U.spendFlipToken(battle)) { U.render(); U.scrollToNext('.hand-row'); }
  });
  root.querySelector('#endTurnBtn').addEventListener('click', () => {
    U.endPlayerTurn(battle);
    U.afterBattleAction();
  });
  const log = root.querySelector('#battleLog');
  if (log) log.scrollTop = log.scrollHeight;
};
U.afterBattleAction = function afterBattleAction() {
  const battle = U.app.battle;
  if (battle.over) {
    if (battle.won) {
      U.app.reward = U.battleRewards(battle.run, battle.nodeKind);
      U.app.screen = 'reward';
    } else {
      U.app.screen = 'lose';
    }
    U.render();
    U.scrollToNext('.primary-btn');
    return;
  }
  U.render();
  U.scrollToNext('.hand-row');
};
