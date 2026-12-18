// DOM helpers and the auto-scroll rule: after every action the
// view glides to the next control the player needs — the hand after
// a play, the primary button on a new screen — never back to the top.
'use strict';
U.el = function el(tag, cls, html) {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (html != null) node.innerHTML = html;
  return node;
};
U.esc = (s) => String(s).replace(/[&<>"']/g, (c) =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
U.scrollToNext = function scrollToNext(selector) {
  requestAnimationFrame(() => {
    const node = document.querySelector(selector);
    if (node) node.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
};
U.hpBar = function hpBar(hp, maxHp, cls = '') {
  const pct = Math.max(0, Math.min(100, (hp / maxHp) * 100));
  const tone = pct > 50 ? 'good' : pct > 25 ? 'warn' : 'bad';
  return `<div class="hpbar ${cls}"><div class="hpfill ${tone}" style="width:${pct}%"></div>` +
    `<span class="hptext">${Math.max(0, hp)} / ${maxHp} HP</span></div>`;
};
U.statusChips = function statusChips(unit) {
  const chips = [];
  if (unit.block > 0) chips.push(`<span class="chip block">🛡 ${unit.block}</span>`);
  if (unit.strength > 0) chips.push(`<span class="chip str">▲ ${unit.strength} STR</span>`);
  if (unit.burn > 0) chips.push(`<span class="chip burn">♨ ${unit.burn} burn</span>`);
  if (unit.chill > 0) chips.push(`<span class="chip chill">❄ ${unit.chill} chill</span>`);
  if (unit.vulnerable > 0) chips.push(`<span class="chip vuln">▼ ${unit.vulnerable} vuln</span>`);
  if (unit.thorns > 0) chips.push(`<span class="chip thorn">🌿 ${unit.thorns} thorns</span>`);
  if (unit.charged) chips.push('<span class="chip charged">◐ CHARGED</span>');
  if (unit.enraged) chips.push('<span class="chip enraged">♛ ENRAGED</span>');
  return chips.length ? `<div class="chips">${chips.join('')}</div>` : '';
};
