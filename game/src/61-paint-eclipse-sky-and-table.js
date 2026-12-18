// Procedural backdrop: a layered eclipse sky painted on canvas —
// gradient heaven, the ringed sun/moon disc at the phase's position,
// star field, far spires, and the duelling table's horizon. No image
// assets anywhere in the game; everything is drawn in code.
'use strict';
U.paintSky = function paintSky(canvas, region, phase) {
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  const sky = region ? region.sky : ['#0a0618', '#241243', '#b18cff'];
  const grad = ctx.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, sky[0]); grad.addColorStop(0.62, sky[1]); grad.addColorStop(1, sky[2]);
  ctx.globalAlpha = 0.55; ctx.fillStyle = grad; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1;
  // stars (seeded so the sky does not shimmer between renders)
  const rng = U.makeRng(U.hashSeed(region ? region.id : 'umbra'));
  ctx.fillStyle = '#ffffff';
  for (let i = 0; i < 160; i++) {
    ctx.globalAlpha = 0.25 + rng.next() * 0.75;
    ctx.fillRect(rng.next() * W, rng.next() * H * 0.7, rng.next() < 0.12 ? 2.4 : 1.3, 1.3);
  }
  ctx.globalAlpha = 1;
  // the eclipse disc: sun gold bleeding around a moon-dark core
  const cx = W * 0.5, cy = H * 0.26, r = Math.min(W, H) * 0.125;
  const corona = ctx.createRadialGradient(cx, cy, r * 0.6, cx, cy, r * 2.6);
  const both = phase && phase.face === 'both';
  corona.addColorStop(0, both ? 'rgba(255,214,120,0.95)' : 'rgba(255,190,90,0.75)');
  corona.addColorStop(0.45, 'rgba(245,185,66,0.28)');
  corona.addColorStop(1, 'rgba(245,185,66,0)');
  ctx.fillStyle = corona; ctx.beginPath(); ctx.arc(cx, cy, r * 2.6, 0, 7); ctx.fill();
  ctx.fillStyle = '#f7c65c'; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.fill();
  const shadow = phase && phase.face === 'sun' ? 0.35 : 0.92;
  ctx.fillStyle = '#0d0a1e';
  ctx.beginPath(); ctx.arc(cx + r * (1 - shadow) * 0.9, cy - r * 0.08, r * 0.96, 0, 7); ctx.fill();
  ctx.strokeStyle = 'rgba(255,227,163,0.9)'; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.stroke();
  // far spires and the table horizon
  ctx.fillStyle = 'rgba(8,5,20,0.85)';
  ctx.beginPath(); ctx.moveTo(0, H);
  const srng = U.makeRng(99);
  for (let x = 0; x <= W; x += W / 14) {
    const peak = H * (0.66 + srng.next() * 0.16);
    ctx.lineTo(x + W / 28, peak); ctx.lineTo(x + W / 14, H * 0.86);
  }
  ctx.lineTo(W, H); ctx.closePath(); ctx.fill();
  ctx.fillStyle = region ? region.ground : '#17102c';
  ctx.globalAlpha = 0.92; ctx.fillRect(0, H * 0.86, W, H * 0.14); ctx.globalAlpha = 1;
  ctx.strokeStyle = 'rgba(255,227,163,0.35)'; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(0, H * 0.86); ctx.lineTo(W, H * 0.86); ctx.stroke();
};
