'use strict';
/* GOKS Quest 2027 — inti bersama: layar, util, suara, aset, desa pixel November (untuk opening),
   dan Oyen 2027 cadangan (vektor) selama art asli belum ada di assets/art. */

const W = 960, H = 540;
const $ = (id) => document.getElementById(id);
const stage = $('stage'), cv = $('game'), ctx = cv.getContext('2d');
const PX = '"Pixelify Sans", ui-monospace, monospace';
const HD = '"Chakra Petch", "Nunito", system-ui, sans-serif';
const HAND = '"Caveat", "Comic Sans MS", cursive';

/* ---------- layar ---------- */
let K = 1;
function fit() {
  const s = Math.min(innerWidth / W, innerHeight / H);
  stage.style.left = (innerWidth - W * s) / 2 + 'px';
  stage.style.top = (innerHeight - H * s) / 2 + 'px';
  stage.style.transform = `scale(${s})`;
  const dpr = window.devicePixelRatio || 1;
  cv.width = Math.round(W * s * dpr); cv.height = Math.round(H * s * dpr);
  K = cv.width / W;
}
addEventListener('resize', fit); fit();

/* ---------- util ---------- */
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, k) => a + (b - a) * k;
const seg = (t, a, b) => clamp((t - a) / (b - a), 0, 1);
const ease = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const easeOut = (x) => 1 - Math.pow(1 - x, 3);
const outBack = (x) => { const c = 1.9; return x <= 0 ? 0 : 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const hsh = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const pop = (t, t0, dur = 0.45) => outBack(seg(t, t0, t0 + dur));
function scaled(k, x, y, fn) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); fn(); ctx.restore(); }
function rng(seed) { return () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function rrect(g, x, y, w, h, r) { g.beginPath(); g.roundRect ? g.roundRect(x, y, w, h, r) : g.rect(x, y, w, h); }

// teks berkontur (font: PX untuk dunia pixel, HD untuk dunia 2027)
function txt(s, x, y, size, color = '#fff', align = 'center', alpha = 1, font = PX, weight = 700) {
  if (alpha <= 0) return;
  ctx.save(); ctx.globalAlpha = alpha;
  ctx.font = `${weight} ${size}px ${font}`; ctx.textAlign = align; ctx.textBaseline = 'middle';
  ctx.lineJoin = 'round'; ctx.lineWidth = Math.max(3, size / 7); ctx.strokeStyle = '#1a1020';
  ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.fillText(s, x + size / 18 + 1, y + size / 12 + 2);
  ctx.strokeText(s, x, y); ctx.fillStyle = color; ctx.fillText(s, x, y);
  ctx.restore();
}
function glowTxt(s, x, y, size, color, glow, alpha = 1) {   // judul gaya 2027
  if (alpha <= 0) return;
  ctx.save(); ctx.globalAlpha = alpha; ctx.font = `700 ${size}px ${HD}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.shadowColor = glow; ctx.shadowBlur = size * 0.5; ctx.lineJoin = 'round'; ctx.lineWidth = size / 8; ctx.strokeStyle = '#1a1020';
  ctx.strokeText(s, x, y); ctx.fillStyle = color; ctx.fillText(s, x, y); ctx.shadowBlur = 0;
  const g = ctx.createLinearGradient(0, y - size / 2, 0, y + size / 2); g.addColorStop(0, '#fffbe6'); g.addColorStop(0.55, color); g.addColorStop(1, '#ff7a1a');
  ctx.fillStyle = g; ctx.fillText(s, x, y); ctx.restore();
}
function dim(a, col = '20,10,30') { if (a <= 0) return; ctx.fillStyle = `rgba(${col},${a})`; ctx.fillRect(0, 0, W, H); }
function sparkle(x, y, s, a, col = '#fff6c0') {
  if (a <= 0 || s <= 0) return;
  ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = col; ctx.translate(x, y);
  ctx.beginPath(); ctx.moveTo(0, -s * 2); ctx.lineTo(s * 0.35, -s * 0.35); ctx.lineTo(s * 2, 0); ctx.lineTo(s * 0.35, s * 0.35);
  ctx.lineTo(0, s * 2); ctx.lineTo(-s * 0.35, s * 0.35); ctx.lineTo(-s * 2, 0); ctx.lineTo(-s * 0.35, -s * 0.35); ctx.fill(); ctx.restore();
}

/* ---------- suara (Web Audio, tanpa file) ---------- */
let AC = null, muted = false;
const ac = () => { try { return (AC = AC || new (window.AudioContext || window.webkitAudioContext)()); } catch { return null; } };
function tone(seq, type = 'square', vol = 0.06) {
  if (muted || !ac()) return;
  let t = AC.currentTime;
  for (const [f, d, slide = 0] of seq) {
    const o = AC.createOscillator(), g = AC.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t);
    if (slide) o.frequency.linearRampToValueAtTime(Math.max(20, f + slide), t + d);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + d);
    o.connect(g).connect(AC.destination); o.start(t); o.stop(t + d + 0.02); t += d * 0.9;
  }
}
function noise(d = 0.12, vol = 0.08, freq = 1800, type = 'bandpass') {
  if (muted || !ac()) return;
  const b = AC.createBuffer(1, AC.sampleRate * d, AC.sampleRate), ch = b.getChannelData(0);
  for (let i = 0; i < ch.length; i++) ch[i] = (Math.random() * 2 - 1) * (1 - i / ch.length);
  const s = AC.createBufferSource(), f = AC.createBiquadFilter(), g = AC.createGain();
  f.type = type; f.frequency.value = freq; g.gain.value = vol;
  s.buffer = b; s.connect(f).connect(g).connect(AC.destination); s.start();
}
const SFX = {
  blip: () => tone([[660, 0.05]]),
  soft: () => tone([[880, 0.05], [1175, 0.08]], 'sine', 0.07),
  paper: () => noise(0.09, 0.07, 3200, 'highpass'),
  pin: () => tone([[1400, 0.03], [700, 0.05]], 'triangle', 0.07),
  stamp: () => { noise(0.18, 0.22, 300, 'lowpass'); tone([[90, 0.18, -40]], 'sine', 0.25); },
  whoosh: () => noise(0.45, 0.09, 900),
  crystal: () => tone([[1568, 0.08], [2093, 0.08], [2637, 0.3]], 'sine', 0.06),
  rumble: () => { noise(0.9, 0.18, 120, 'lowpass'); tone([[55, 0.9, 10]], 'sawtooth', 0.04); },
  portal: () => tone([[110, 1.6, 330]], 'sawtooth', 0.035),
  boom: () => { noise(0.8, 0.3, 200, 'lowpass'); tone([[65, 0.8, -30]], 'sine', 0.3); },
  shing: () => { noise(0.25, 0.06, 6000, 'highpass'); tone([[2637, 0.25]], 'sine', 0.05); },
  chord: () => { tone([[523, 0.9]], 'triangle', 0.05); tone([[659, 0.9]], 'triangle', 0.04); tone([[784, 0.9]], 'triangle', 0.04); tone([[1047, 1.2]], 'sine', 0.04); },
  level: () => tone([[523, 0.07], [784, 0.07], [1047, 0.07], [1568, 0.3]], 'triangle', 0.09),
  open: () => tone([[523, 0.06], [784, 0.12]], 'sine', 0.08),
  close: () => tone([[784, 0.05], [523, 0.08]], 'sine', 0.06),
  step: () => noise(0.04, 0.03, 700),
  deny: () => tone([[180, 0.12], [140, 0.15]], 'sawtooth', 0.04),
};

/* ---------- aset ---------- */
const IMG = {};
function loadImg(key, src) {
  return new Promise((res) => {
    const i = new Image();
    i.onload = () => { IMG[key] = i; res(i); };
    i.onerror = () => res(null);   // aset opsional: kalau belum ada, pakai cadangan
    i.src = src;
  });
}
const SPR_NAMES = ['cat', 'cat_portrait', 'house_orange', 'house_teal', 'house_red', 'tree', 'pine', 'bush', 'flowers',
  'boulder', 'rocks', 'grass', 'lamppost', 'mushroom', 'log', 'fountain', 'board'];
const ART_NAMES = ['oyen27_idle', 'oyen27_walk_a', 'oyen27_walk_b', 'oyen27_hero', 'oyen27_portrait', 'oyen27_walk_strip', 'keyart', 'fg_siluet',
  'bg0_gerbang', 'bg1_desain', 'bg2_konten', 'bg3_pasar', 'bg4_menara', 'bg5_waktu', 'bg6_gerbang_keputusan'];
async function loadAll() {
  const jobs = SPR_NAMES.map((n) => loadImg('spr_' + n, 'assets/sprites/' + n + '.png'));
  const ART = window.ART || {};   // assets/art/art.js: { nama: 'file.ext' } — hanya art yang sudah ada
  for (const n of ART_NAMES) if (ART[n]) jobs.push(loadImg(n, 'assets/art/' + ART[n]));
  for (const [k, p] of Object.entries(PLAN.people)) jobs.push(loadImg('p_' + k, p.img));
  jobs.push(loadImg('allteam', PLAN.allTeam));
  await Promise.all(jobs);
}
const spr = (n) => IMG['spr_' + n];

/* ---------- desa pixel November (porting dari game.js November, tanpa tabrakan & pintu) ---------- */
const VW = { w: 1900, h: 1650 };
const HOUSE_X = [170, 500, 830, 1160, 1490], ROW_Y = [160, 760, 1210], STREET_H = 44;
const hub = { things: [], low: [], pond: { cx: 420, cy: 1520, rx: 170, ry: 72 } };
let villageGround = null;
const hit = (a, b) => a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;

function buildVillage() {
  const roads = [];
  ROW_Y.forEach((y) => roads.push({ x: 60, y: y + 130, w: 1780, h: STREET_H }));
  roads.push({ x: 60, y: ROW_Y[0] + 130, w: 48, h: ROW_Y[2] - ROW_Y[0] + STREET_H });
  roads.push({ x: 1792, y: ROW_Y[0] + 130, w: 48, h: ROW_Y[2] - ROW_Y[0] + STREET_H });
  roads.push({ x: 900, y: 330, w: 100, h: 60 }, { x: 1046, y: 690, w: 48, h: 210 }, { x: 1046, y: 930, w: 48, h: 420 });
  const plaza = { x: 560, y: 380, w: 780, h: 320 };
  hub.roads = roads; hub.plaza = plaza;
  const kinds = ['house_orange', 'house_teal', 'house_red'];
  ROW_Y.forEach((y, r) => HOUSE_X.forEach((x, c) => {
    const img = spr(kinds[(r + c) % 3]); if (!img) return;
    hub.things.push({ img, x, y: y + 124 - img.height, sortY: y + 124 });
  }));
  const f = spr('fountain'), b = spr('board');
  if (f) hub.things.push({ img: f, x: 890, y: 420, sortY: 420 + f.height - 6 });
  if (b) hub.things.push({ img: b, x: 620, y: 420, sortY: 420 + b.height });
  const lamp = spr('lamppost');
  if (lamp) {
    ROW_Y.forEach((y) => [140, 470, 800, 1130, 1460, 1760].forEach((x) => { const ly = y + 130 + STREET_H + 4; hub.things.push({ img: lamp, x: x - 10, y: ly - 64, sortY: ly }); }));
    [[600, 380], [1300, 380], [600, 700], [1300, 700]].forEach(([x, y]) => hub.things.push({ img: lamp, x: x - 10, y: y - 64, sortY: y }));
  }
  const R = rng(1111);
  const blocked = [...roads.map((r) => ({ x: r.x - 14, y: r.y - 14, w: r.w + 28, h: r.h + 28 })),
    { x: plaza.x - 20, y: plaza.y - 20, w: plaza.w + 40, h: plaza.h + 40 },
    ...ROW_Y.flatMap((y) => HOUSE_X.map((x) => ({ x: x - 24, y: y - 30, w: 198, h: 200 }))),
    { x: hub.pond.cx - hub.pond.rx - 20, y: hub.pond.cy - hub.pond.ry - 20, w: hub.pond.rx * 2 + 40, h: hub.pond.ry * 2 + 40 }];
  const placed = [];
  const add = (name, x, y, solid) => {
    const img = spr(name); if (!img) return;
    const foot = { x: x + 4, y: y - 14, w: img.width - 8, h: 14 };
    if (blocked.some((q) => hit(foot, q)) || placed.some((q) => hit(foot, q))) return;
    placed.push(foot);
    if (solid) hub.things.push({ img, x, y: y - img.height, sortY: y }); else hub.low.push({ img, x, y: y - img.height });
  };
  for (let x = -20; x < VW.w; x += 52) { add('pine', x, 96, 1); add('pine', x + 20, VW.h + 30, 1); }
  for (let y = 150; y < VW.h; y += 64) { add('pine', -30, y, 1); add('pine', VW.w - 42, y, 1); }
  const table = [['tree', 1, 22], ['pine', 1, 12], ['bush', 1, 18], ['flowers', 0, 16], ['grass', 0, 14], ['rocks', 0, 5], ['mushroom', 0, 6], ['boulder', 1, 4], ['log', 1, 3]];
  const tot = table.reduce((s, t) => s + t[2], 0);
  for (let gy = 120; gy < VW.h - 20; gy += 46) for (let gx = 30; gx < VW.w - 40; gx += 54) {
    if (R() < 0.42) continue;
    let p = R() * tot, pick = table[0];
    for (const t of table) { if ((p -= t[2]) < 0) { pick = t; break; } }
    add(pick[0], gx + (R() * 30 - 15) | 0, gy + (R() * 24 - 12) | 0, pick[1]);
  }
  const fl = spr('flowers');
  if (fl) ROW_Y.forEach((y) => HOUSE_X.forEach((x) => { hub.low.push({ img: fl, x: x - 2, y: y + 92 }); hub.low.push({ img: fl, x: x + 110, y: y + 92 }); }));
  hub.things.sort((a, b2) => a.sortY - b2.sortY);
  villageGround = renderVillageGround();
}
function renderVillageGround() {
  const c = document.createElement('canvas'); c.width = VW.w; c.height = VW.h;
  const g = c.getContext('2d'), R = rng(77);
  g.fillStyle = '#5ea84f'; g.fillRect(0, 0, VW.w, VW.h);
  for (let i = 0; i < (VW.w * VW.h) / 26; i++) {
    const x = R() * VW.w | 0, y = R() * VW.h | 0, k = R();
    g.fillStyle = k < 0.55 ? '#529646' : k < 0.85 ? '#6cb85a' : '#7fc766'; g.fillRect(x, y, 1, k < 0.3 ? 2 : 1);
  }
  const pl = hub.plaza;
  g.fillStyle = '#8f7f66'; g.fillRect(pl.x - 3, pl.y - 3, pl.w + 6, pl.h + 6);
  g.fillStyle = '#c8b898'; g.fillRect(pl.x, pl.y, pl.w, pl.h);
  for (let y = pl.y; y < pl.y + pl.h; y += 12) {
    g.fillStyle = '#ad9d7f'; g.fillRect(pl.x, y, pl.w, 1);
    for (let x = pl.x + ((y / 12) % 2 ? 0 : 10); x < pl.x + pl.w; x += 20) g.fillRect(x, y, 1, 12);
  }
  for (const r of hub.roads) { g.fillStyle = '#a67c48'; g.fillRect(r.x - 2, r.y - 2, r.w + 4, r.h + 4); }
  for (const r of hub.roads) {
    g.fillStyle = '#d4ac70'; g.fillRect(r.x, r.y, r.w, r.h);
    for (let i = 0; i < (r.w * r.h) / 30; i++) { g.fillStyle = R() < 0.5 ? '#c39a5f' : '#e4c38c'; g.fillRect(r.x + R() * r.w, r.y + R() * r.h, 2, 1); }
  }
  const p = hub.pond;
  const ell = (rx, ry, col) => { g.fillStyle = col; g.beginPath(); g.ellipse(p.cx, p.cy, rx, ry, 0, 0, Math.PI * 2); g.fill(); };
  ell(p.rx + 8, p.ry + 6, '#d9c08a'); ell(p.rx + 2, p.ry + 1, '#2a5d86'); ell(p.rx - 2, p.ry - 3, '#3f93d2'); ell(p.rx - 30, p.ry - 22, '#56a9e3');
  for (const l of hub.low) g.drawImage(l.img, l.x, l.y);
  return c;
}
// desa dilihat dari kamera (cx, cy) — di atas peta = langit
function village(cx, cy, cloudT = 0) {
  ctx.imageSmoothingEnabled = false;
  const sky = ctx.createLinearGradient(0, 0, 0, H); sky.addColorStop(0, '#5fb8f5'); sky.addColorStop(1, '#bfe8ff');
  ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 7; i++) {
    const x = ((i * 237 + cloudT * 14) % 1200) - 120, y = -cy - 520 + hsh(i) * 380;
    if (y < -60 || y > H) continue;
    ctx.fillStyle = 'rgba(255,255,255,.92)';
    [[0, 0, 34], [30, -12, 28], [62, 0, 30], [30, 8, 30]].forEach(([dx, dy, r]) => { ctx.beginPath(); ctx.arc(x + dx, y + dy, r, 0, Math.PI * 2); ctx.fill(); });
  }
  const sy = Math.max(0, cy), dy = sy - cy;
  if (villageGround && H - dy > 0) ctx.drawImage(villageGround, cx, sy, W, H - dy, 0, dy, W, H - dy);
  ctx.save(); ctx.translate(-cx, -cy);
  for (const t of hub.things) if (t.x < cx + W && t.x + t.img.width > cx && t.y < cy + H && t.y + t.img.height > cy) ctx.drawImage(t.img, t.x, t.y);
  ctx.restore();
}
const CELL = 59;
function oyenPx(x, y, dir = 0, k = 1, walkT = 0) {   // dir: 0 bawah, 1 kiri, 2 kanan, 3 atas
  const img = spr('cat'); if (!img) return;
  const col = walkT ? [0, 1, 2, 1][Math.floor(walkT * 8) % 4] : 1;
  ctx.save(); ctx.imageSmoothingEnabled = false; ctx.translate(Math.round(x), Math.round(y)); ctx.scale(k, k);
  ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.beginPath(); ctx.ellipse(0, -1, 13, 4, 0, 0, Math.PI * 2); ctx.fill();
  ctx.drawImage(img, col * CELL, dir * CELL, CELL, CELL, -CELL / 2, -CELL + 2, CELL, CELL);
  ctx.restore();
}

/* ---------- Oyen 2027 ---------- */
// Cadangan vektor (dipakai kalau assets/art/oyen27_*.png belum ada). Kanvas 320x520, kaki di bawah, menghadap kanan.
function makeOyen27(phase = 0, pose = 'idle') {
  const c = document.createElement('canvas'); c.width = 320; c.height = 520;
  const g = c.getContext('2d'); g.lineJoin = 'round'; g.lineCap = 'round';
  const OL = '#1a1020', FUR = '#f39a3c', FUR2 = '#d9741f', WHITE = '#fff4e6', JK = '#2f6b45', JK2 = '#24513a', TR = '#ff8a1f', CAPE = '#c8323a', PANT = '#24212e';
  const shape = (fn, fill, lw = 5) => { g.beginPath(); fn(); g.fillStyle = fill; g.fill(); g.lineWidth = lw; g.strokeStyle = OL; g.stroke(); };
  const sw = Math.sin(phase) * 0.45;
  // jubah
  shape(() => { g.moveTo(120, 205); g.bezierCurveTo(70, 280, 60 + sw * 30, 380, 55 + sw * 40, 430); g.lineTo(120, 410); g.lineTo(150, 300); g.closePath(); }, CAPE);
  // pedang di punggung (menyala)
  g.save(); g.translate(150, 250); g.rotate(pose === 'hero' ? -2.4 : -0.55);
  g.shadowColor = '#ffb347'; g.shadowBlur = 22; g.fillStyle = '#ffd27a'; rrect(g, -7, -170, 14, 150, 7); g.fill(); g.shadowBlur = 0;
  g.lineWidth = 4; g.strokeStyle = OL; g.stroke(); g.fillStyle = '#fff6d0'; rrect(g, -2, -160, 4, 130, 2); g.fill();
  g.fillStyle = '#3a2a2a'; rrect(g, -18, -22, 36, 10, 4); g.fill(); g.stroke(); g.fillStyle = '#4a3a3a'; rrect(g, -6, -12, 12, 36, 4); g.fill(); g.stroke();
  g.restore();
  // kaki
  const leg = (hx, ang, front) => {
    g.save(); g.translate(hx, 318); g.rotate(ang);
    shape(() => rrect(g, -17, 0, 34, 120, 14), front ? PANT : '#1a1822');
    shape(() => rrect(g, -20, 112, 50, 28, 12), '#f4f4f4', 4);
    g.fillStyle = TR; rrect(g, -18, 128, 46, 8, 4); g.fill();
    g.restore();
  };
  leg(150, -sw * 0.8, false); leg(185, sw * 0.8, true);
  // badan jaket
  shape(() => rrect(g, 118, 190, 100, 135, 26), JK);
  g.fillStyle = JK2; rrect(g, 120, 290, 96, 32, 14); g.fill();
  g.fillStyle = TR; g.fillRect(166, 196, 6, 120); g.fillRect(122, 296, 92, 6);
  g.beginPath(); g.arc(196, 232, 13, 0, Math.PI * 2); g.fillStyle = TR; g.fill(); g.lineWidth = 3; g.strokeStyle = OL; g.stroke();
  g.fillStyle = '#fff'; g.font = '800 16px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('G', 196, 233);
  // sabuk + kamera
  shape(() => rrect(g, 116, 312, 104, 16, 6), '#2a2630', 4);
  shape(() => rrect(g, 190, 318, 40, 28, 6), '#4a4a55', 4);
  g.beginPath(); g.arc(210, 332, 9, 0, Math.PI * 2); g.fillStyle = '#9fd8ff'; g.fill(); g.stroke();
  // lengan (belakang & depan) + gauntlet cyan
  const arm = (sx, ang, front) => {
    g.save(); g.translate(sx, 205); g.rotate(ang);
    shape(() => rrect(g, -15, 0, 30, 105, 14), front ? JK : JK2);
    g.shadowColor = '#7fe3ff'; g.shadowBlur = front ? 16 : 0;
    shape(() => rrect(g, -17, 70, 34, 26, 8), '#7fe3ff', 4); g.shadowBlur = 0;
    shape(() => { g.arc(0, 110, 14, 0, Math.PI * 2); }, FUR, 4);
    g.restore();
  };
  arm(126, 0.25 + sw * 0.5, false);
  if (pose === 'hero') arm(208, -2.3, true); else arm(208, -0.18 - sw * 0.5, true);
  // syal
  shape(() => { g.moveTo(125, 192); g.quadraticCurveTo(168, 214, 214, 192); g.lineTo(208, 176); g.quadraticCurveTo(168, 196, 130, 176); g.closePath(); }, CAPE, 4);
  // tudung
  shape(() => { g.arc(168, 118, 78, Math.PI * 0.85, Math.PI * 2.15); g.closePath(); }, JK2);
  // telinga
  const ear = (x1, x2, x3) => { shape(() => { g.moveTo(x1, 80); g.lineTo(x2, 22); g.lineTo(x3, 74); g.closePath(); }, FUR); g.beginPath(); g.moveTo(x1 + 9, 76); g.lineTo(x2, 40); g.lineTo(x3 - 9, 72); g.closePath(); g.fillStyle = '#ffb3a7'; g.fill(); };
  ear(118, 128, 160); ear(184, 222, 230);
  // kepala
  shape(() => g.ellipse(176, 118, 64, 58, 0, 0, Math.PI * 2), FUR);
  g.strokeStyle = FUR2; g.lineWidth = 6; [[160, 66, 162, 84], [178, 62, 178, 82], [196, 66, 192, 84]].forEach(([a, b, c2, d]) => { g.beginPath(); g.moveTo(a, b); g.lineTo(c2, d); g.stroke(); });
  shape(() => g.ellipse(196, 146, 38, 26, 0, 0, Math.PI * 2), WHITE, 0);
  // mata anime
  const eye = (x, w2) => {
    g.beginPath(); g.ellipse(x, 116, w2, 17, 0, 0, Math.PI * 2); g.fillStyle = '#fff'; g.fill(); g.lineWidth = 4; g.strokeStyle = OL; g.stroke();
    g.beginPath(); g.ellipse(x + 2, 118, w2 * 0.7, 14, 0, 0, Math.PI * 2); g.fillStyle = '#2fae5f'; g.fill();
    g.beginPath(); g.ellipse(x + 3, 120, w2 * 0.32, 9, 0, 0, Math.PI * 2); g.fillStyle = '#0f2a1a'; g.fill();
    g.fillStyle = '#fff'; g.beginPath(); g.arc(x - 2, 111, 4, 0, Math.PI * 2); g.fill();
  };
  eye(166, 12); eye(210, 10);
  g.fillStyle = '#ff7f8a'; g.beginPath(); g.moveTo(198, 136); g.lineTo(208, 136); g.lineTo(203, 142); g.closePath(); g.fill();
  g.strokeStyle = OL; g.lineWidth = 3; g.beginPath(); g.moveTo(203, 142); g.quadraticCurveTo(198, 152, 190, 150); g.moveTo(203, 142); g.quadraticCurveTo(210, 152, 218, 149); g.stroke();
  g.lineWidth = 2; [[226, 140, 254, 134], [226, 148, 254, 150]].forEach(([a, b, c2, d]) => { g.beginPath(); g.moveTo(a, b); g.lineTo(c2, d); g.stroke(); });
  return c;
}
const OY = {};   // gambar Oyen 2027 yang dipakai: art asli kalau ada, kalau tidak vektor
function prepOyen27() {
  OY.idle = IMG.oyen27_idle || makeOyen27(0, 'idle');
  OY.walk = [IMG.oyen27_walk_a || IMG.oyen27_idle || makeOyen27(-1.2, 'idle'), IMG.oyen27_walk_b || IMG.oyen27_walk_a || IMG.oyen27_idle || makeOyen27(1.2, 'idle')];
  OY.hero = IMG.oyen27_hero || IMG.oyen27_idle || makeOyen27(0.6, 'hero');
  OY.portrait = IMG.oyen27_portrait || OY.idle;
  OY.isArt = !!IMG.oyen27_idle;
  const wm = (window.ART_META || {}).walk;
  if (IMG.oyen27_walk_strip && wm) OY.strip = { img: IMG.oyen27_walk_strip, n: wm.frames, fps: wm.fps, ax: wm.anchorX, cw: IMG.oyen27_walk_strip.width / wm.frames };
}
// satu frame animasi jalan (dari video Veo): kepala di x, kaki di y, tinggi h
function drawWalkFrame(i, x, y, h, flip) {
  const s = OY.strip, sw = s.cw, sh = s.img.height, w = sw * h / sh;
  ctx.save(); ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high'; ctx.translate(x, y); if (flip) ctx.scale(-1, 1);
  ctx.drawImage(s.img, (i % s.n) * sw, 0, sw, sh, -w * s.ax, -h, w, h); ctx.restore();
}
// gambar Oyen 2027 dengan tinggi h, kaki di (x, y)
function drawOyen27(img, x, y, h, flip = false, alpha = 1) {
  if (!img || alpha <= 0) return;
  const w = img.width * h / img.height;
  ctx.save(); ctx.globalAlpha = alpha; ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
  ctx.translate(x, y); if (flip) ctx.scale(-1, 1);
  ctx.drawImage(img, -w / 2, -h, w, h); ctx.restore();
}

/* ---------- foto orang: outline stiker putih (dibuat sekali) ---------- */
const STICKER = {};
function sticker(key, pad = 7) {
  if (STICKER[key]) return STICKER[key];
  const img = IMG['p_' + key]; if (!img) return null;
  const c = document.createElement('canvas'); c.width = img.width + pad * 2; c.height = img.height + pad * 2;
  const g = c.getContext('2d');
  for (let a = 0; a < Math.PI * 2; a += Math.PI / 8) g.drawImage(img, pad + Math.cos(a) * pad, pad + Math.sin(a) * pad);
  g.globalCompositeOperation = 'source-in'; g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height);
  g.globalCompositeOperation = 'source-over'; g.drawImage(img, pad, pad);
  return (STICKER[key] = c);
}
