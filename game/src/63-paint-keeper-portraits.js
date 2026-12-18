// Keeper portraits: robed figure, eclipse crown per keeper
// (sun disc, moon crescent, comet, star), painted from art genes.
'use strict';
U.paintKeeper = function paintKeeper(canvas, keeper) {
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  const { robe, trim, skin, hair, crown } = keeper.art;
  ctx.clearRect(0, 0, W, H);
  const cx = W / 2, headY = H * 0.34, hr = Math.min(W, H) * 0.17;
  // aura ring: half gold, half indigo — the whole game in one circle
  ctx.lineWidth = 5;
  ctx.strokeStyle = '#f5b942';
  ctx.beginPath(); ctx.arc(cx, H * 0.52, Math.min(W, H) * 0.44, Math.PI * 0.5, Math.PI * 1.5); ctx.stroke();
  ctx.strokeStyle = '#8fb7ff';
  ctx.beginPath(); ctx.arc(cx, H * 0.52, Math.min(W, H) * 0.44, -Math.PI * 0.5, Math.PI * 0.5); ctx.stroke();
  // robe
  const robeGrad = ctx.createLinearGradient(0, headY, 0, H);
  robeGrad.addColorStop(0, robe); robeGrad.addColorStop(1, '#120b24');
  ctx.fillStyle = robeGrad; ctx.strokeStyle = trim; ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(cx - hr * 1.7, H * 0.97);
  ctx.bezierCurveTo(cx - hr * 1.5, H * 0.55, cx - hr * 0.8, headY + hr * 0.7, cx, headY + hr * 0.75);
  ctx.bezierCurveTo(cx + hr * 0.8, headY + hr * 0.7, cx + hr * 1.5, H * 0.55, cx + hr * 1.7, H * 0.97);
  ctx.closePath(); ctx.fill(); ctx.stroke();
  // sash with the keeper glyph
  ctx.strokeStyle = trim; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(cx - hr * 0.9, H * 0.62); ctx.lineTo(cx + hr * 0.9, H * 0.78); ctx.stroke();
  ctx.fillStyle = trim; ctx.font = `${Math.round(hr * 0.95)}px Georgia, serif`;
  ctx.textAlign = 'center'; ctx.fillText(keeper.glyph, cx, H * 0.74);
  // head and hair
  ctx.fillStyle = skin;
  ctx.beginPath(); ctx.arc(cx, headY, hr, 0, 7); ctx.fill();
  ctx.fillStyle = hair;
  ctx.beginPath(); ctx.arc(cx, headY - hr * 0.18, hr * 1.02, Math.PI * 0.95, Math.PI * 2.05); ctx.fill();
  ctx.fillRect(cx - hr * 1.02, headY - hr * 0.2, hr * 0.34, hr * 1.5);
  ctx.fillRect(cx + hr * 0.68, headY - hr * 0.2, hr * 0.34, hr * 1.5);
  // eyes, calm and unimpressed
  ctx.fillStyle = '#1c1230';
  for (const s of [-1, 1]) { ctx.beginPath(); ctx.arc(cx + s * hr * 0.36, headY + hr * 0.08, hr * 0.09, 0, 7); ctx.fill(); }
  ctx.strokeStyle = '#7c4a3a'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(cx, headY + hr * 0.42, hr * 0.3, 0.3, Math.PI - 0.3); ctx.stroke();
  // crown by kind
  ctx.fillStyle = trim; ctx.strokeStyle = trim;
  const cy = headY - hr * 1.45;
  if (crown === 'sun') {
    ctx.beginPath(); ctx.arc(cx, cy, hr * 0.34, 0, 7); ctx.fill();
    ctx.lineWidth = 3;
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * hr * 0.44, cy + Math.sin(a) * hr * 0.44);
      ctx.lineTo(cx + Math.cos(a) * hr * 0.68, cy + Math.sin(a) * hr * 0.68);
      ctx.stroke();
    }
  } else if (crown === 'moon') {
    ctx.beginPath(); ctx.arc(cx, cy, hr * 0.42, 0, 7); ctx.fill();
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath(); ctx.arc(cx + hr * 0.3, cy - hr * 0.12, hr * 0.36, 0, 7); ctx.fill();
    ctx.globalCompositeOperation = 'source-over';
  } else if (crown === 'comet') {
    ctx.beginPath(); ctx.arc(cx + hr * 0.3, cy, hr * 0.3, 0, 7); ctx.fill();
    ctx.lineWidth = 3.5;
    for (let i = -1; i <= 1; i++) {
      ctx.beginPath(); ctx.moveTo(cx + hr * 0.1, cy + i * hr * 0.18);
      ctx.lineTo(cx - hr * 0.85, cy + i * hr * 0.34); ctx.stroke();
    }
  } else {
    ctx.font = `${Math.round(hr * 1.1)}px Georgia, serif`;
    ctx.fillText('✦', cx, cy + hr * 0.38);
  }
};
