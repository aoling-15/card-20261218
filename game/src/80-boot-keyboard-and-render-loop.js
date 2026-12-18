// Boot: forge the registry, measure the counts, paint the sky,
// wire the keyboard (1-9 play, F flip, E end turn, M mute, C atlas),
// and render whichever screen the app is on.
'use strict';
U.render = function render() {
  const root = document.getElementById('app');
  const sky = document.getElementById('sky');
  const region = U.app.run ? U.currentRegion(U.app.run) : null;
  const phase = U.app.battle && U.app.screen === 'battle' ? U.battlePhase(U.app.battle) : null;
  if (sky) U.paintSky(sky, region, phase);
  const strip = document.getElementById('countsStrip');
  if (strip && U.counts) strip.innerHTML = U.countsStripHTML();
  switch (U.app.screen) {
    case 'cover': U.renderCover(root); break;
    case 'map': U.renderMap(root); break;
    case 'battle': U.renderBattle(root); break;
    case 'reward': U.renderReward(root); break;
    case 'rest': U.renderRest(root); break;
    case 'shop': U.renderShop(root); break;
    case 'atlas': U.renderAtlas(root); break;
    case 'win': U.renderWin(root); break;
    case 'lose': U.renderLose(root); break;
    default: U.renderCover(root);
  }
};
U.boot = function boot() {
  U.measureCounts();
  const params = new URLSearchParams(location.search);
  const shot = params.get('shot');
  if (shot) U.stageShot(shot);
  U.render();
  window.addEventListener('resize', () => {
    const sky = document.getElementById('sky');
    if (sky) { sky.width = innerWidth; sky.height = innerHeight; U.render(); }
  });
  document.addEventListener('keydown', (e) => {
    const key = e.key.toLowerCase();
    if (key === 'm') {
      U.audio.muted = !U.audio.muted;
      const note = document.getElementById('muteNote');
      if (note) note.textContent = U.audio.muted ? '🔇 muted (M)' : '🔊 sound on (M)';
      return;
    }
    if (key === 'c' && U.app.screen !== 'atlas') {
      U.app.returnTo = U.app.screen; U.app.screen = 'atlas'; U.render(); return;
    }
    if (U.app.screen !== 'battle' || !U.app.battle || U.app.battle.over) return;
    const battle = U.app.battle;
    if (key === 'e') { U.endPlayerTurn(battle); U.afterBattleAction(); return; }
    if (key === 'f') { if (U.spendFlipToken(battle)) { U.render(); U.scrollToNext('.hand-row'); } return; }
    const n = Number(key);
    if (n >= 1 && n <= 9) {
      const entry = battle.hand[n - 1];
      if (!entry) return;
      const woken = U.wokenFace(battle);
      // on eclipse turns the number keys play the sun face; buttons choose
      const face = woken === 'both' ? 'sun' : woken;
      if (U.playCard(battle, entry.uid, face)) U.afterBattleAction();
    }
  });
};
document.addEventListener('DOMContentLoaded', U.boot);
