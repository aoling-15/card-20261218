// Victory rewards (draft 1 of 3, gold, elite relic), the rest
// shrine (heal or upgrade a card a tier), and the starfall shop.
// Every choice shows both faces — you are drafting two cards at once.
'use strict';
U.renderReward = function renderReward(root) {
  const run = U.app.run;
  const reward = U.app.reward;
  root.innerHTML = `
  <section class="reward-screen">
    ${U.runHudHTML(run)}
    <h2 class="section-title">☀ Victory — the eclipse owes you</h2>
    <p class="reward-gold">🪙 +${reward.gold} gold${reward.relic ? ` · ✦ relic: <strong>${U.esc(U.byId('relics', reward.relic).name)}</strong> — ${U.esc(U.byId('relics', reward.relic).text)}` : ''}</p>
    <p>Draft one card into your deck (both faces come with it), or skip for +15 gold:</p>
    <div class="card-grid draft-grid" id="draftGrid"></div>
    <div class="cover-actions">
      <button id="skipBtn" class="ghost-btn">Skip draft (+15 gold)</button>
    </div>
  </section>`;
  const grid = root.querySelector('#draftGrid');
  for (const cardId of reward.cards) {
    const holder = U.el('div', 'draft-card');
    holder.innerHTML = U.cardHTML(U.byId('cards', cardId), {
      woken: 'both',
      buttons: `<div class="card-actions"><button class="play-btn sun-btn" data-draft="${cardId}">Draft this card</button></div>`,
    });
    grid.appendChild(holder);
  }
  const claim = (cardId) => {
    run.gold += reward.gold;
    if (reward.relic) run.relics.push(reward.relic);
    if (cardId) {
      run.deck.push(cardId);
      U.app.message = `Drafted ${U.byId('cards', cardId).name}. +${reward.gold} gold.`;
    } else {
      run.gold += 15;
      U.app.message = `Skipped the draft. +${reward.gold + 15} gold.`;
    }
    U.audio.coin();
    U.app.reward = null;
    U.afterNode();
  };
  grid.querySelectorAll('[data-draft]').forEach((btn) =>
    btn.addEventListener('click', () => claim(btn.dataset.draft)));
  root.querySelector('#skipBtn').addEventListener('click', () => claim(null));
};
U.renderRest = function renderRest(root) {
  const run = U.app.run;
  const healAmt = Math.round(run.maxHp * 0.3);
  root.innerHTML = `
  <section class="rest-screen">
    ${U.runHudHTML(run)}
    <h2 class="section-title">☾ Rest shrine</h2>
    <p>The wheel pauses. Choose one:</p>
    <div class="cover-actions">
      <button id="healBtn" class="primary-btn">Heal ${healAmt} HP (${run.hp}/${run.maxHp})</button>
      <button id="leaveRestBtn" class="ghost-btn">Leave without resting</button>
    </div>
    <h3 class="section-title">…or upgrade a card a tier (both faces grow)</h3>
    <div class="card-grid" id="upgradeGrid"></div>
  </section>`;
  root.querySelector('#healBtn').addEventListener('click', () => {
    run.hp = Math.min(run.maxHp, run.hp + healAmt);
    U.app.message = `Rested under a quiet sky. Healed to ${run.hp}/${run.maxHp}.`;
    U.afterNode();
  });
  root.querySelector('#leaveRestBtn').addEventListener('click', () => U.afterNode());
  const grid = root.querySelector('#upgradeGrid');
  for (const { cardId, idx, card } of U.upgradeableCards(run)) {
    const upgraded = U.byId('cards', `${card.archId}-${card.suitId}-${card.tier + 1}`);
    const holder = U.el('div', 'draft-card');
    holder.innerHTML = U.cardHTML(card, {
      woken: 'both',
      buttons: `<div class="card-actions"><button class="play-btn moon-btn" data-upgrade="${idx}">
        Upgrade → ${U.esc(upgraded.name)}</button></div>`,
    });
    grid.appendChild(holder);
  }
  grid.querySelectorAll('[data-upgrade]').forEach((btn) =>
    btn.addEventListener('click', () => {
      const upgradedId = U.upgradeCardAt(run, Number(btn.dataset.upgrade));
      U.app.message = `Upgraded to ${U.byId('cards', upgradedId).name}.`;
      U.audio.eclipse();
      U.afterNode();
    }));
};
U.renderShop = function renderShop(root) {
  const run = U.app.run;
  const shop = U.app.shop;
  root.innerHTML = `
  <section class="shop-screen">
    ${U.runHudHTML(run)}
    <h2 class="section-title">✦ Starfall shop</h2>
    <p>Everything fell out of the sky. Everything is for sale. You hold <strong>🪙 ${run.gold}</strong>.</p>
    <h3 class="section-title">Cards</h3>
    <div class="card-grid" id="shopCards"></div>
    <h3 class="section-title">Relic, tonics, and mercy</h3>
    <div class="shop-shelf" id="shopShelf"></div>
    <div class="cover-actions">
      <button id="leaveShopBtn" class="primary-btn">Leave the bazaar</button>
    </div>
  </section>`;
  const grid = root.querySelector('#shopCards');
  shop.cards.forEach((item, i) => {
    const holder = U.el('div', 'draft-card');
    holder.innerHTML = U.cardHTML(U.byId('cards', item.cardId), {
      woken: 'both',
      buttons: `<div class="card-actions"><button class="play-btn sun-btn" data-buy-card="${i}"
        ${run.gold >= item.price ? '' : 'disabled'}>Buy for 🪙 ${item.price}</button></div>`,
    });
    grid.appendChild(holder);
  });
  grid.querySelectorAll('[data-buy-card]').forEach((btn) =>
    btn.addEventListener('click', () => {
      const item = shop.cards[Number(btn.dataset.buyCard)];
      if (run.gold < item.price) return;
      run.gold -= item.price;
      run.deck.push(item.cardId);
      shop.cards.splice(Number(btn.dataset.buyCard), 1);
      U.audio.coin(); U.render(); U.scrollToNext('#shopShelf');
    }));
  const shelf = root.querySelector('#shopShelf');
  if (shop.relic) {
    const relic = U.byId('relics', shop.relic.relicId);
    const btn = U.el('button', 'shelf-btn',
      `${relic.glyph} <strong>${U.esc(relic.name)}</strong> — ${U.esc(relic.text)} · 🪙 ${shop.relic.price}`);
    btn.disabled = run.gold < shop.relic.price;
    btn.addEventListener('click', () => {
      run.gold -= shop.relic.price;
      run.relics.push(shop.relic.relicId);
      shop.relic = null;
      U.audio.coin(); U.render(); U.scrollToNext('#leaveShopBtn');
    });
    shelf.appendChild(btn);
  }
  shop.tonics.forEach((item, i) => {
    const tonic = U.byId('tonics', item.tonicId);
    const btn = U.el('button', 'shelf-btn',
      `⚗ <strong>${U.esc(tonic.name)}</strong> — ${U.esc(tonic.text)} (${tonic.amt}) · 🪙 ${item.price}${run.tonics.length >= 3 ? ' · slots full' : ''}`);
    btn.disabled = run.gold < item.price || run.tonics.length >= 3;
    btn.addEventListener('click', () => {
      run.gold -= item.price;
      run.tonics.push(item.tonicId);
      shop.tonics.splice(i, 1);
      U.audio.coin(); U.render(); U.scrollToNext('#leaveShopBtn');
    });
    shelf.appendChild(btn);
  });
  const healBtn = U.el('button', 'shelf-btn', `❤ <strong>Starlight bath</strong> — heal 20 HP · 🪙 ${shop.healPrice}`);
  healBtn.disabled = run.gold < shop.healPrice || run.hp >= run.maxHp;
  healBtn.addEventListener('click', () => {
    run.gold -= shop.healPrice;
    run.hp = Math.min(run.maxHp, run.hp + 20);
    U.audio.coin(); U.render(); U.scrollToNext('#leaveShopBtn');
  });
  shelf.appendChild(healBtn);
  root.querySelector('#leaveShopBtn').addEventListener('click', () => U.afterNode());
};
