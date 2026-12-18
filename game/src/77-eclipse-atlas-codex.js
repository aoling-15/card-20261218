// The Eclipse Atlas: the whole registry laid out to study —
// 288 dual-faced cards, 60 foes, 12 bosses, 96 relics, 36 tonics,
// 6 regions, 8 phases. The numbers page champions always build.
'use strict';
U.renderAtlas = function renderAtlas(root) {
  const c = U.counts;
  const tabs = [
    ['cards', `🂠 ${c.cards} cards / ${c.faces} faces`],
    ['foes', `⚔ ${c.foes} foes + ${c.bosses} bosses`],
    ['relics', `✦ ${c.relics} relics`],
    ['tonics', `⚗ ${c.tonics} tonics`],
    ['world', `◐ ${c.regions} regions / ${c.phases} phases`],
  ];
  root.innerHTML = `
  <section class="atlas-screen">
    <h2 class="section-title">✦ Eclipse Atlas</h2>
    <p class="hook-line">${U.hook}</p>
    <div class="atlas-tabs">${tabs.map(([id, label]) =>
      `<button class="atlas-tab ${U.app.atlasTab === id ? 'selected' : ''}" data-tab="${id}">${label}</button>`).join('')}
      <button class="atlas-tab" id="atlasBack">← Back</button>
    </div>
    <div id="atlasBody"></div>
  </section>`;
  root.querySelectorAll('[data-tab]').forEach((btn) =>
    btn.addEventListener('click', () => { U.app.atlasTab = btn.dataset.tab; U.render(); }));
  root.querySelector('#atlasBack').addEventListener('click', () => {
    U.app.screen = U.app.returnTo || 'cover';
    U.app.returnTo = null;
    U.render();
  });
  const body = root.querySelector('#atlasBody');
  if (U.app.atlasTab === 'cards') {
    body.innerHTML = `<p>${c.archetypes} archetypes × ${c.suits} suits × 3 tiers = <strong>${c.cards} cards</strong>,
      each with a sun face and a moon face = <strong>${c.faces} faces</strong>. Showing tier I of every archetype and suit;
      Greater and Sovereign tiers scale the same faces up.</p>
      <div class="card-grid">${U.cards.filter((card) => card.tier === 1)
        .map((card) => U.cardHTML(card, { woken: 'both' })).join('')}</div>`;
  } else if (U.app.atlasTab === 'foes') {
    body.innerHTML = `<p>12 species × 5 courts = <strong>${c.foes} foes</strong>, plus <strong>${c.bosses} apex bosses</strong>
      who enrage at half health. Every intent is forecast NEXT / THEN.</p>
      <div class="foe-grid" id="foeGrid"></div>`;
    const grid = body.querySelector('#foeGrid');
    for (const foe of [...U.bosses, ...U.foes]) {
      const holder = U.el('div', 'atlas-foe');
      holder.innerHTML = `<canvas width="150" height="150"></canvas>
        <div class="foe-name">${U.esc(foe.name)}</div>
        <div class="atlas-foe-stats">${foe.hp} HP · ${foe.dmg} dmg · pattern ${foe.pattern.join(' → ')}</div>
        <div class="foe-trait">${U.esc(foe.trait)}</div>`;
      grid.appendChild(holder);
      U.paintFoe(holder.querySelector('canvas'), foe);
    }
  } else if (U.app.atlasTab === 'relics') {
    body.innerHTML = `<p>24 cores × 4 suit attunements = <strong>${c.relics} relics</strong>.</p>
      <div class="relic-grid">${U.relics.map((r) =>
        `<div class="atlas-relic"><strong>${r.glyph} ${U.esc(r.name)}</strong><span>${U.esc(r.text)}</span></div>`).join('')}</div>`;
  } else if (U.app.atlasTab === 'tonics') {
    body.innerHTML = `<p>12 kinds × 3 strengths = <strong>${c.tonics} tonics</strong>. Free actions, three slots.</p>
      <div class="relic-grid">${U.tonics.map((t) =>
        `<div class="atlas-relic"><strong>⚗ ${U.esc(t.name)}</strong><span>${U.esc(t.text)} (${t.amt}) · 🪙 ${t.price}</span></div>`).join('')}</div>`;
  } else {
    body.innerHTML = `
      <h3 class="section-title">The 8 phases of the eclipse wheel</h3>
      <div class="relic-grid">${U.phases.map((p) =>
        `<div class="atlas-relic"><strong>${p.icon} ${p.name}</strong><span>${p.text}</span></div>`).join('')}</div>
      <h3 class="section-title">6 regions × 8 floors = ${c.encounters} encounters</h3>
      <div class="relic-grid">${U.regions.map((r) => {
        const court = U.byId('courts', r.courtId);
        return `<div class="atlas-relic"><strong>${r.name}</strong>
          <span>${court.name} · ${r.blurb} Boss: APEX ${U.byId('species', r.bossSpecies).name.toUpperCase()}.</span></div>`;
      }).join('')}</div>
      <h3 class="section-title">4 keepers · 4 suits · ${c.intents} intents · ${c.modes} modes</h3>
      <div class="relic-grid">
        ${U.keepers.map((k) => `<div class="atlas-relic"><strong>${k.glyph} ${k.name}</strong><span>${k.passive}</span></div>`).join('')}
        ${U.suits.map((s) => `<div class="atlas-relic"><strong>${s.glyph} ${s.name} suit</strong><span>${s.riderText}</span></div>`).join('')}
      </div>`;
  }
};
