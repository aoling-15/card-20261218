// Foe portraits painted from species art genes: body shape, hue,
// horns, eyes, wings. Court colour rims the portrait, so an Ember
// Gloom Moth and an Umbral Gloom Moth read differently at a glance.
'use strict';
U.paintFoe = function paintFoe(canvas, foe) {
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  const { shape, hue, horns, eyes, wings } = foe.art;
  const court = U.byId('courts', foe.courtId);
  ctx.clearRect(0, 0, W, H);
  const cx = W / 2, cy = H * 0.56, r = Math.min(W, H) * 0.30;
  // aura
  const aura = ctx.createRadialGradient(cx, cy, r * 0.4, cx, cy, r * 2.1);
  aura.addColorStop(0, `hsla(${hue},80%,60%,0.55)`);
  aura.addColorStop(1, `hsla(${hue},80%,60%,0)`);
  ctx.fillStyle = aura; ctx.beginPath(); ctx.arc(cx, cy, r * 2.1, 0, 7); ctx.fill();
  // wings
  if (wings) {
    ctx.fillStyle = `hsla(${hue},70%,72%,0.75)`;
    for (const s of [-1, 1]) {
      ctx.beginPath();
      ctx.ellipse(cx + s * r * 1.25, cy - r * 0.35, r * 1.05, r * 0.42, s * -0.55, 0, 7);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(cx + s * r * 1.1, cy + r * 0.25, r * 0.8, r * 0.3, s * 0.4, 0, 7);
      ctx.fill();
    }
  }
  // body by shape
  const body = ctx.createLinearGradient(0, cy - r, 0, cy + r * 1.3);
  body.addColorStop(0, `hsl(${hue},62%,58%)`);
  body.addColorStop(1, `hsl(${hue},68%,30%)`);
  ctx.fillStyle = body; ctx.strokeStyle = court ? court.color : '#fff'; ctx.lineWidth = 3;
  ctx.beginPath();
  if (shape === 'serpent') {
    ctx.moveTo(cx - r * 1.1, cy + r * 1.05);
    ctx.bezierCurveTo(cx - r * 1.2, cy - r * 0.4, cx + r * 0.9, cy - r * 0.2, cx + r * 0.55, cy - r * 1.05);
    ctx.bezierCurveTo(cx + r * 1.25, cy - r * 0.5, cx + r * 1.15, cy + r * 0.7, cx + r * 0.8, cy + r * 1.05);
    ctx.closePath();
  } else if (shape === 'golem') {
    ctx.moveTo(cx - r * 0.95, cy + r * 1.1); ctx.lineTo(cx - r * 0.8, cy - r * 0.75);
    ctx.lineTo(cx - r * 0.3, cy - r * 1.1); ctx.lineTo(cx + r * 0.45, cy - r * 0.95);
    ctx.lineTo(cx + r * 0.9, cy - r * 0.4); ctx.lineTo(cx + r * 0.95, cy + r * 1.1);
    ctx.closePath();
  } else if (shape === 'hound') {
    ctx.ellipse(cx, cy + r * 0.25, r * 1.05, r * 0.72, 0, 0, 7);
  } else if (shape === 'wraith') {
    ctx.moveTo(cx - r * 0.8, cy + r * 1.15);
    ctx.bezierCurveTo(cx - r * 0.95, cy - r * 0.6, cx - r * 0.4, cy - r * 1.2, cx, cy - r * 1.2);
    ctx.bezierCurveTo(cx + r * 0.55, cy - r * 1.2, cx + r * 0.9, cy - r * 0.5, cx + r * 0.75, cy + r * 1.15);
    for (let i = 0; i < 4; i++) ctx.lineTo(cx + r * (0.45 - i * 0.3), cy + r * (0.82 + (i % 2) * 0.33));
    ctx.closePath();
  } else { // moth, imp, dryad: robed oval
    ctx.ellipse(cx, cy, r * 0.82, r * 1.08, 0, 0, 7);
  }
  ctx.fill(); ctx.stroke();
  // horns
  ctx.fillStyle = `hsl(${hue},45%,82%)`;
  for (let i = 0; i < horns; i++) {
    const s = horns === 1 ? 0 : (i % 2 === 0 ? -1 : 1);
    const lift = Math.floor(i / 2) * 0.28;
    ctx.beginPath();
    ctx.moveTo(cx + s * r * (0.42 + lift * 0.4), cy - r * (0.82 - lift));
    ctx.lineTo(cx + s * r * (0.72 + lift * 0.4), cy - r * (1.42 - lift));
    ctx.lineTo(cx + s * r * (0.18 + lift * 0.4), cy - r * (0.95 - lift));
    ctx.closePath(); ctx.fill();
  }
  // eyes
  const eyeY = cy - r * 0.28;
  const spread = eyes === 1 ? [0] : eyes === 2 ? [-0.34, 0.34] : eyes === 3 ? [-0.42, 0, 0.42] : [-0.5, -0.18, 0.18, 0.5];
  for (const dx of spread) {
    ctx.fillStyle = '#fff6d8';
    ctx.beginPath(); ctx.arc(cx + dx * r, eyeY, r * 0.13, 0, 7); ctx.fill();
    ctx.fillStyle = '#160f26';
    ctx.beginPath(); ctx.arc(cx + dx * r, eyeY, r * 0.065, 0, 7); ctx.fill();
  }
  // mouth: a grin of eclipse teeth
  ctx.strokeStyle = 'rgba(10,6,24,0.85)'; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.arc(cx, cy + r * 0.18, r * 0.36, 0.25, Math.PI - 0.25); ctx.stroke();
  ctx.fillStyle = '#fff6d8';
  for (let i = -2; i <= 2; i++) {
    const x = cx + i * r * 0.15;
    ctx.beginPath(); ctx.moveTo(x - 3, cy + r * 0.42); ctx.lineTo(x + 3, cy + r * 0.42);
    ctx.lineTo(x, cy + r * 0.58); ctx.closePath(); ctx.fill();
  }
  if (foe.boss) {
    ctx.fillStyle = '#ffe3a3'; ctx.font = `bold ${Math.round(r * 0.42)}px Georgia, serif`;
    ctx.textAlign = 'center'; ctx.fillText('♛', cx, cy - r * 1.28);
  }
};
