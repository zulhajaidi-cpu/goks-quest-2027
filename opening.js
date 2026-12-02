'use strict';
/* Opening GOKS Quest 2027 — 6 adegan, digambar sebagai fungsi murni dari waktu t (detik).
   OPS = awal tiap adegan. Kalau VO asli masuk, cukup ubah OPS: waktu di dalam adegan ikut menyesuaikan (NOM = durasi rancangan). */

const NOM = [8, 16, 10, 12, 12, 8];                // durasi rancangan tiap adegan
// VO 56,2 dtk: rekap 0 · malam 2 Des 12,1 · tiga arah 26,7 · Q1–Q4 37,2 · naik level 45,8 · selamat datang 50,2 · "rapi dulu" 53,0
// Adegan 5 sengaja diperpanjang sampai 52,6 karena klip transformasi butuh ±3 dtk sebelum Oyen muncul.
let OPS = [0, 11.9, 26.5, 37.0, 45.6, 52.6, 58];   // awal adegan 1..6 + akhir
const opEnd = () => OPS[6];
const opAudio = new Audio('assets/audio/opening-vo.mp3');
opAudio.preload = 'auto';
opAudio.addEventListener('error', () => { opAudio.dataset.failed = '1'; });
let opStart = 0, opDone = false, opLastT = -1, opEndWall = 0;

/* ---------- klip video Veo (gagal dimuat → animasi kode) ---------- */
function mkVid(src, loop = false) {
  const v = document.createElement('video');
  Object.assign(v, { src, muted: true, playsInline: true, preload: 'auto', loop });
  v.addEventListener('error', () => { v.dataset.failed = '1'; });
  return v;
}
const vOk = (v) => !v.dataset.failed && v.readyState >= 2;
// ikuti jam opening (VO); want = null untuk klip yang berputar bebas. Saat uji frame-per-frame tidak diputar.
function syncVid(v, want) {
  if (S.scene !== 'opening') return;
  if (v.paused && (want == null || want < v.duration - 0.1)) { if (want != null) v.currentTime = want; v.play().catch(() => {}); }
  else if (want != null && !v.seeking && Math.abs(v.currentTime - want) > 0.8) v.currentTime = want;   // koreksi hanya kalau melenceng jauh
}
function drawCover(v, zoom = 1) {
  const s = Math.max(W / v.videoWidth, H / v.videoHeight) * zoom, vw = v.videoWidth * s, vh = v.videoHeight * s;
  ctx.imageSmoothingEnabled = true; ctx.drawImage(v, (W - vw) / 2, (H - vh) / 2, vw, vh);
}
const ptVid = mkVid('assets/video/portal.mp4'), trVid = mkVid('assets/video/transformasi.mp4'), ttVid = mkVid('assets/video/judul.mp4', true);
const VIDS = [null, null, null, ptVid, trVid, ttVid];   // klip per adegan

function startOpening() {
  S.scene = 'opening'; opDone = false; opStart = performance.now(); opLastT = -1; opEndWall = 0;
  stage.classList.remove('hd');
  hideHud();
  if (!opAudio.dataset.failed) { opAudio.currentTime = 0; opAudio.play().catch(() => { opAudio.dataset.failed = '1'; }); }
}
function openingTime() {
  let t;
  if (opAudio.dataset.failed || opAudio.paused && !opAudio.ended) t = (performance.now() - opStart) / 1000;
  else if (opAudio.ended) { if (!opEndWall) opEndWall = performance.now(); t = opAudio.duration + (performance.now() - opEndWall) / 1000; }
  else t = opAudio.currentTime;
  return Math.min(t, opEnd());
}
function finishOpening() {
  if (opDone) return; opDone = true;
  opAudio.pause(); VIDS.forEach((v) => v && v.pause());
  enterWorld();
}
// waktu lokal adegan i (dalam skala rancangan)
const LT = (i, t) => (t - OPS[i]) * NOM[i] / (OPS[i + 1] - OPS[i]);

/* ---------- cue suara (dipicu saat t melewati titik) ---------- */
const CUES = [[0, 2.2, 'blip'], [0, 5.2, 'stamp'], [1, 2.4, 'paper'], [1, 7, 'stamp'], [2, 0.2, 'whoosh'], [2, 2.4, 'crystal'],
  [3, 0.2, 'rumble'], [3, 1.2, 'portal'], [3, 4, 'blip'], [3, 7.2, 'blip'], [3, 9.4, 'blip'], [3, 10.4, 'whoosh'],
  [4, 0.7, 'whoosh'], [4, 4.5, 'boom'], [4, 6.2, 'shing'], [4, 5.4, 'level'], [5, 0.4, 'chord']];   // adegan 5 mengikuti video Veo
for (let i = 0; i < 9; i++) CUES.push([1, 2.6 + i * 0.45, 'pin']);
// detik nyata sejak awal adegan i (untuk sinkron klip video, yang berjalan di waktu nyata)
const RT = (i, t) => t - OPS[i];
const KS = (i) => (OPS[i + 1] - OPS[i]) / NOM[i];   // skala: detik nyata per detik rancangan
function fireCues(t) {
  if (t < opLastT) opLastT = -1;
  for (const [sc, lt, n] of CUES) {
    const at = OPS[sc] + lt * (OPS[sc + 1] - OPS[sc]) / NOM[sc];
    if (at > opLastT && at <= t) SFX[n]();
  }
  opLastT = t;
}

/* ---------- papan gabus ---------- */
let cork = null;
function corkBoard() {
  if (cork) return cork;
  cork = document.createElement('canvas'); cork.width = W; cork.height = H;
  const g = cork.getContext('2d'), R = rng(9);
  const gr = g.createRadialGradient(W / 2, H / 2, 100, W / 2, H / 2, 620); gr.addColorStop(0, '#c48a52'); gr.addColorStop(1, '#7a4e2a');
  g.fillStyle = gr; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 9000; i++) { g.fillStyle = R() < 0.5 ? 'rgba(90,50,20,.25)' : 'rgba(240,200,150,.18)'; g.fillRect(R() * W, R() * H, 1 + R() * 2, 1 + R() * 2); }
  g.strokeStyle = '#4a2c18'; g.lineWidth = 14; g.strokeRect(7, 7, W - 14, H - 14);
  return cork;
}
const ORDER = ['zulhaj', 'raihan', 'awan', 'felin', 'rizky', 'chandra', 'shafa', 'nanduy', 'siswanto'];
const NOTE_COL = { 'SPV Creative': '#ffe27a', Desain: '#bfe3ff', 'Content Creation': '#ffc6dc', 'E-commerce': '#c8f2c4' };
const slot = (i) => ({ x: 452 + (i % 3) * 172 + (hsh(i) - 0.5) * 18, y: 150 + Math.floor(i / 3) * 158 + (hsh(i + 3) - 0.5) * 12, r: (hsh(i + 7) - 0.5) * 0.12 });
function wrapLines(s, max) {
  const out = []; let line = '';
  for (const w of s.split(' ')) { if ((line + ' ' + w).trim().length > max) { out.push(line); line = w; } else line = (line + ' ' + w).trim(); }
  if (line) out.push(line); return out;
}
function stickyNote(x, y, rot, text, col, k = 1) {
  if (k <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k);
  ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(-58, -26, 120, 60);
  ctx.fillStyle = col; ctx.fillRect(-62, -30, 120, 60);
  ctx.fillStyle = 'rgba(0,0,0,.06)'; ctx.fillRect(-62, -30, 120, 10);
  ctx.fillStyle = '#2a1a10'; ctx.font = `700 17px ${HAND}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  const ls = wrapLines(text, 18); ls.forEach((l, i) => ctx.fillText(l, -2, 3 + (i - (ls.length - 1) / 2) * 17));
  ctx.restore();
}
function pinAt(x, y) { ctx.fillStyle = '#d63a3a'; ctx.beginPath(); ctx.arc(x, y, 6, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#ffb0b0'; ctx.beginPath(); ctx.arc(x - 2, y - 2, 2, 0, Math.PI * 2); ctx.fill(); }
function polaroid(x, y, rot, k = 1) {
  const img = IMG.allteam; if (!img || k <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k);
  const pw = 250, ph = pw * img.height / img.width;
  ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.fillRect(-pw / 2 - 8, -ph / 2 - 6, pw + 24, ph + 64);
  ctx.fillStyle = '#fbf8f1'; ctx.fillRect(-pw / 2 - 12, -ph / 2 - 12, pw + 24, ph + 66);
  ctx.imageSmoothingEnabled = true; ctx.drawImage(img, -pw / 2, -ph / 2, pw, ph);
  ctx.fillStyle = '#2a1a10'; ctx.font = `700 22px ${HAND}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('Rapat Plan 2027 · 2 Des 2026', 0, ph / 2 + 26);
  ctx.restore(); pinAt(x, y - ph / 2 * k - 2);
}
function personCard(key, x, y, rot, k = 1) {
  const st = sticker(key), p = PLAN.people[key]; if (!st || k <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k);
  const h = 118, w = st.width * h / st.height;
  ctx.shadowColor = 'rgba(0,0,0,.45)'; ctx.shadowBlur = 10; ctx.shadowOffsetY = 4;
  ctx.imageSmoothingEnabled = true; ctx.drawImage(st, -w / 2, -h + 30, w, h); ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
  ctx.fillStyle = '#1a1020'; rrect(ctx, -52, 34, 104, 22, 6); ctx.fill();
  ctx.fillStyle = p.color; rrect(ctx, -52, 34, 6, 22, 3); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.font = `700 12px ${HD}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(`${p.name} · ${p.tim === 'Content Creation' ? 'Konten' : p.tim}`, 3, 46);
  ctx.restore();
}

/* ---------- adegan ---------- */
function drawOpening(t) {
  fireCues(t);
  ctx.imageSmoothingEnabled = false;
  const i = t < OPS[1] ? 0 : t < OPS[2] ? 1 : t < OPS[3] ? 2 : t < OPS[4] ? 3 : t < OPS[5] ? 4 : 5;
  VIDS.forEach((v, j) => { if (v && j !== i && !v.paused) v.pause(); });
  [sc1, sc2, sc3, sc4, sc5, sc6][i](LT(i, t), t);
  if (i < 5) txt('Enter = lewati', W - 70, H - 14, 11, 'rgba(255,255,255,.7)', 'center', 0.8);
}

// 1 · Desa pixel November, rekap, cap SELESAI
function sc1(u, t) {
  const cy = lerp(-640, 330, ease(seg(u, 0, 2.6))), cx = 470;
  village(cx, cy, t);
  const ox = 950 - cx, floor = 640 - cy;
  if (u > 2) {
    const k = seg(u, 2, 2.6), y = u < 2.6 ? lerp(-60, floor, k * k) : floor;
    const sq = u > 2.6 && u < 2.85 ? 1 - Math.sin(seg(u, 2.6, 2.85) * Math.PI) * 0.25 : 1;
    ctx.save(); ctx.translate(ox, y); ctx.scale(2 - sq, sq); ctx.translate(-ox, -y); oyenPx(ox, y, 0, 1.6); ctx.restore();
  }
  if (u > 3) {
    const k = easeOut(seg(u, 3, 3.6)), x = lerp(-300, 40, k);
    ctx.fillStyle = 'rgba(20,12,24,.85)'; ctx.fillRect(x, 110, 290, 170); ctx.strokeStyle = '#ffcf4a'; ctx.lineWidth = 3; ctx.strokeRect(x, 110, 290, 170);
    txt('NOVEMBER 2026', x + 145, 140, 24, '#ffcf4a');
    txt('14 project', x + 145, 186, 22, '#fff', 'center', seg(u, 3.6, 3.9));
    txt('Omzet 166% dari target', x + 145, 226, 19, '#7dff8a', 'center', seg(u, 4.2, 4.5));
    if (u > 5.2) {
      const s = lerp(2.4, 1, ease(seg(u, 5.2, 5.45)));
      ctx.save(); ctx.translate(x + 200, 262); ctx.rotate(-0.18); ctx.scale(s, s); ctx.globalAlpha = seg(u, 5.2, 5.3);
      ctx.strokeStyle = '#e2364a'; ctx.lineWidth = 4; ctx.strokeRect(-70, -18, 140, 36); ctx.restore();
      ctx.save(); ctx.translate(x + 200, 262); ctx.rotate(-0.18); ctx.scale(s, s); txt('SELESAI ✓', 0, 0, 22, '#e2364a', 'center', seg(u, 5.2, 5.3)); ctx.restore();
    }
  }
  txt('Tapi itu kemarin...', W / 2, 470, 22, '#fff', 'center', seg(u, 6.2, 6.6));
  dim(seg(u, 7, 8), '0,0,0');
}

// 2 · Bukti nyata: papan gabus, polaroid, 9 orang asli + sticky note, stempel
function sc2(u) {
  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
  const title = 'Malam, 2 Desember 2026', n = Math.floor(seg(u, 0.2, 1.6) * title.length);
  ctx.globalAlpha = seg(u, 1.8, 2.6); ctx.drawImage(corkBoard(), 0, 0); ctx.globalAlpha = 1;
  if (u < 2.6) txt(title.slice(0, n), W / 2, H / 2, 30, '#fff', 'center', 1 - seg(u, 2.2, 2.6), HD);
  else txt(title, 160, 44, 22, '#fff6e4', 'left', 1, HD);
  if (u > 2.4) polaroid(205, 290, -0.07, outBack(seg(u, 2.4, 3.0)));
  ORDER.forEach((key, i) => {
    const a = 2.6 + i * 0.45; if (u < a) return;
    const s = slot(i), k = pop(u, a, 0.4);
    personCard(key, s.x, s.y, s.r, k);
    const p = PLAN.people[key];
    stickyNote(s.x + 50, s.y - 62, s.r + (hsh(i + 11) - 0.5) * 0.25, p.note, NOTE_COL[p.tim], pop(u, a + 0.25, 0.35));
  });
  // sorot sticky note yang disebut VO: "brief satu halaman" · "series sendiri" · "affiliate yang beneran jualan"
  [['raihan', 9.4], ['shafa', 11.6], ['siswanto', 13.6]].forEach(([key, at]) => {
    const b = Math.sin(seg(u, at, at + 1.8) * Math.PI); if (b <= 0) return;
    const i = ORDER.indexOf(key), sl = slot(i), p = PLAN.people[key];
    stickyNote(sl.x + 50, sl.y - 62, 0, p.note, NOTE_COL[p.tim], 1 + 0.45 * b);
  });
  if (u > 7 && u < 9.4) {   // stempel merah pas "ini kepala-kepala asli"
    const k = seg(u, 7, 7.3), s = lerp(2.6, 1, ease(k));
    ctx.save(); ctx.translate(560, 300); ctx.rotate(-0.12); ctx.scale(s, s); ctx.globalAlpha = Math.min(1, k * 1.5) * (1 - seg(u, 8.9, 9.4));
    ctx.strokeStyle = '#d42a3a'; ctx.lineWidth = 7; rrect(ctx, -220, -44, 440, 88, 10); ctx.stroke();
    ctx.lineWidth = 2; rrect(ctx, -210, -34, 420, 68, 8); ctx.stroke();
    ctx.fillStyle = '#d42a3a'; ctx.font = `800 40px ${HD}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('HASIL RAPAT BENERAN', 0, 2);
    ctx.restore();
  }
  if (u > 7.6) {
    const k = easeOut(seg(u, 7.6, 8.1));
    ctx.fillStyle = `rgba(20,12,24,${0.85 * k})`; rrect(ctx, W / 2 - 210, 470, 420, 46, 12); ctx.fill();
    txt('9 orang · 3 tim · 1 malam', W / 2, 493, 24, '#ffcf4a', 'center', k, HD);
  }
}

// 3 · Sticky note terbang jadi gulungan "Peta 2027" + 3 arah besar
const PROBLEMS = ['Creative OS', 'Trend Pioneer', 'Commerce Engine'];
function scroll27(x, y, k, glow) {
  if (k <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  ctx.shadowColor = '#ffd27a'; ctx.shadowBlur = 40 * glow;
  ctx.fillStyle = '#f3e2c2'; rrect(ctx, -110, -62, 220, 124, 10); ctx.fill(); ctx.shadowBlur = 0;
  ctx.fillStyle = '#c9a66b'; rrect(ctx, -124, -70, 22, 140, 10); ctx.fill(); rrect(ctx, 102, -70, 22, 140, 10); ctx.fill();
  ctx.strokeStyle = '#8a6a3a'; ctx.lineWidth = 3; rrect(ctx, -110, -62, 220, 124, 10); ctx.stroke();
  ctx.fillStyle = '#4a2c18'; ctx.font = `800 34px ${HD}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('PETA 2027', 0, -12);
  ctx.font = `700 18px ${HAND}`; ctx.fillText('rapi dulu, baru ngebut', 0, 26);
  ctx.restore();
}
function sc3(u) {
  ctx.drawImage(corkBoard(), 0, 0); dim(0.35 + 0.35 * seg(u, 0, 2.5), '10,6,16');
  polaroid(205, 290, -0.07, 1 - ease(seg(u, 0.3, 2)));
  ORDER.forEach((key, i) => {
    const s = slot(i), k = ease(seg(u, 0.2 + i * 0.12, 2.6 + i * 0.05));
    if (k < 1) personCard(key, s.x, s.y + k * 40, s.r, 1 - k);
    const sx = s.x + 50, sy = s.y - 62, x = lerp(sx, W / 2, k), y = lerp(sy, 240, k) - Math.sin(k * Math.PI) * 80;
    if (k < 1) stickyNote(x, y, s.r + k * 6, PLAN.people[key].note, NOTE_COL[PLAN.people[key].tim], 1 - k * 0.8);
  });
  if (u > 2.2) {
    const k = pop(u, 2.3, 0.5); scroll27(W / 2, 240, k, 0.6 + 0.4 * Math.sin(u * 5));
    if (u < 2.7) dim(1 - seg(u, 2.2, 2.7), '255,240,200');
  }
  PROBLEMS.forEach((p, i) => {
    const a = [2.6, 4.25, 5.6][i]; if (u < a) return;   // pas VO menyebut tiap arah
    const ang = -Math.PI / 2 + (i / PROBLEMS.length) * Math.PI * 2, x = W / 2 + Math.cos(ang) * 300, y = 240 + Math.sin(ang) * 150;
    scaled(pop(u, a, 0.35), x, y, () => {
      ctx.fillStyle = '#1a1020'; rrect(ctx, -96, -18, 192, 36, 18); ctx.fill(); ctx.strokeStyle = '#ff8a1f'; ctx.lineWidth = 2; ctx.stroke();
      txt(`${i + 1}. ${p}`, 0, 1, 15, '#fff', 'center', 1, HD);
    });
  });
  txt('AI jadi asisten.', W / 2, 440, 28, '#fff', 'center', seg(u, 6.4, 6.8), HD);
  txt('Tim jadi pionir.', W / 2, 482, 30, '#ffcf4a', 'center', seg(u, 8.7, 9.1), HD);
  dim(seg(u, 9.3, 10), '255,255,255');
}

// 4 · Portal terbuka di ujung desa, Q1–Q4, Oyen melompat masuk
function portal(x, y, k, t) {
  if (k <= 0) return;
  const rx = 74 * k, ry = 118 * k;
  ctx.save(); ctx.imageSmoothingEnabled = true;
  const gl = ctx.createRadialGradient(x, y, 10, x, y, ry * 1.6); gl.addColorStop(0, 'rgba(255,200,120,.55)'); gl.addColorStop(1, 'rgba(80,220,255,0)');
  ctx.fillStyle = gl; ctx.fillRect(x - ry * 2, y - ry * 2, ry * 4, ry * 4);
  ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  const inner = ctx.createRadialGradient(x, y, 4, x, y, ry); inner.addColorStop(0, '#fff8e0'); inner.addColorStop(0.35, '#ffb347'); inner.addColorStop(0.75, '#2fb6e8'); inner.addColorStop(1, '#1a1a4a');
  ctx.fillStyle = inner; ctx.fill();
  for (let i = 0; i < 7; i++) {   // lengan pusaran
    ctx.strokeStyle = i % 2 ? 'rgba(127,227,255,.8)' : 'rgba(255,210,122,.85)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.ellipse(x, y, rx * (0.35 + i * 0.09), ry * (0.35 + i * 0.09), 0, t * (2 + i * 0.4) + i, t * (2 + i * 0.4) + i + 2.2); ctx.stroke();
  }
  for (let i = 0; i < 40; i++) {   // partikel tersedot
    const p = (t * 0.6 + hsh(i)) % 1, a = hsh(i + 20) * Math.PI * 2, d = (1 - p) * 260 * k;
    sparkle(x + Math.cos(a + p * 3) * d, y + Math.sin(a + p * 3) * d * 0.7, 2.5 * (1 - p) + 0.5, p, i % 2 ? '#7fe3ff' : '#ffd27a');
  }
  ctx.restore();
}
function sc4(u, t) {
  if (!vOk(ptVid)) return sc4code(u, t);
  if (u < 1.2) {   // desa pixel bergetar, lalu kilat masuk ke klip portal
    const sh = 6 * (1 - u / 1.2);
    village(lerp(470, 700, ease(u / 1.2)) + Math.sin(t * 60) * sh, 330 + Math.cos(t * 50) * sh, t);
    dim(seg(u, 0.85, 1.2), '255,255,255'); return;
  }
  syncVid(ptVid, clamp(RT(3, t) - 1.2 * KS(3), 0, ptVid.duration - 0.05));
  drawCover(ptVid);
  dim(1 - seg(u, 1.2, 1.7), '255,255,255');
  // Oyen pixel (siluet ber-rim cahaya) berjalan lalu melompat ke portal
  const walk = seg(u, 8.2, 10.4), jump = seg(u, 10.4, 11.1);
  if (jump < 1) {
    const x = lerp(110, 420, walk) + jump * 70, y = 446 - Math.sin(jump * Math.PI) * 90 - jump * 150, k = 2.4 * (1 - jump * 0.8);
    ctx.save(); ctx.filter = 'brightness(0) drop-shadow(0 0 5px #ffd27a)';
    oyenPx(x, y, walk > 0 && walk < 1 ? 2 : 0, k, walk > 0 && walk < 1 ? t : 0); ctx.restore();
  }
  [['Q1 · RAPI', '#3d8fd6', 4], ['Q2–Q3 · NGEBUT', '#ff8a1f', 7.2], ['Q4 · PANEN', '#2fa56b', 9.4]].forEach(([s, c, a], i) => {
    scaled(pop(u, a, 0.4) * (1 - seg(u, 10.6, 11.2)), 200 + i * 280, 64, () => {
      ctx.fillStyle = '#0b0f12'; ctx.fillRect(-118, -24, 236, 48); ctx.fillStyle = c; ctx.fillRect(-118, -24, 6, 48);
      ctx.strokeStyle = 'rgba(214,180,110,.7)'; ctx.lineWidth = 1; ctx.strokeRect(-118, -24, 236, 48);
      txt(s, 4, 0, 21, '#fff', 'center', 1, HD);
    });
  });
  dim(seg(u, 11.2, 12), '255,255,255');
}
function sc4code(u, t) {
  const shake = u < 1.2 ? (1 - u / 1.2) * 6 : 0;
  const cx = lerp(470, 900, ease(seg(u, 0, 2))) + Math.sin(t * 60) * shake, cy = 330 + Math.cos(t * 50) * shake;
  village(cx, cy, t);
  const px = 1640 - cx, py = 560 - cy;
  portal(px, py, ease(seg(u, 1, 3.5)), t);
  dim(0.25 * seg(u, 1, 3), '20,10,40');
  // Oyen pegang gulungan, lalu jalan ke portal & melompat
  const walk = seg(u, 8.6, 10.6), jump = seg(u, 10.6, 11.2);
  const wx = lerp(1250, 1600, walk) - cx + jump * 40, wy = 650 - cy - Math.sin(jump * Math.PI) * 80 - jump * 30;
  const k = 1.8 * (1 - jump * 0.85);
  if (jump < 1) {
    oyenPx(wx, wy, walk > 0 && walk < 1 ? 2 : 0, k, walk > 0 && walk < 1 ? t : 0);
    const sk = 0.18 * k / 1.8; scroll27(wx + 2, wy - 120 * k / 1.8 - Math.sin(t * 3) * 4, sk, 0.6);
  }
  [['Q1 · RAPI', '#3d8fd6', 4], ['Q2–Q3 · NGEBUT', '#ff8a1f', 5.6], ['Q4 · PANEN', '#2fa56b', 7.2]].forEach(([s, c, a], i) => {
    scaled(pop(u, a, 0.4) * (1 - seg(u, 10, 10.6)), 200 + i * 280, 78, () => {
      ctx.fillStyle = '#1a1020'; ctx.fillRect(-118, -26, 236, 52); ctx.fillStyle = c; ctx.fillRect(-114, -22, 228, 44);
      txt(s, 0, 0, 22, '#fff');
    });
  });
  dim(seg(u, 11.2, 12), '255,255,255');
}

// 5 · Transformasi: Oyen pixel pecah → pilar cahaya → de-pixelate jadi Oyen 2027
let depx = null;
// video transformasi (Veo, 10 dtk). Kalau gagal dimuat, pakai animasi kode sc5code.
function sc5(u, t) {
  if (!vOk(trVid)) return sc5code(u, t);
  syncVid(trVid, clamp(RT(4, t) - 0.2, 0, trVid.duration - 0.05));
  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
  drawCover(trVid);
  dim(1 - seg(u, 0, 0.6), '255,255,255');
  if (u > 3) stage.classList.add('hd');
  if (u > 5.4) {
    const k = seg(u, 5.4, 6);
    const gr = ctx.createLinearGradient(0, H - 150, 0, H); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, `rgba(0,0,0,${0.75 * k})`);
    ctx.fillStyle = gr; ctx.fillRect(0, H - 150, W, 150);
    scaled(pop(u, 5.4, 0.5), W / 2, 462, () => glowTxt('NAIK LEVEL!', 0, 0, 58, '#ffcf4a', '#ff8a1f'));
    txt('Kapten Oyen · Lv 2027', W / 2, 512, 18, '#fff', 'center', seg(u, 6, 6.4), HD);
  }
  dim(seg(u, 11.2, 12), '255,255,255');
}
function sc5code(u, t) {
  ctx.imageSmoothingEnabled = true;
  const bg = ctx.createRadialGradient(W / 2, 300, 20, W / 2, 300, 620); bg.addColorStop(0, '#3a2a6a'); bg.addColorStop(1, '#0a0614');
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
  // sinar berputar
  const rays = seg(u, 0.5, 2) * (1 - seg(u, 10.5, 12) * 0.5);
  ctx.save(); ctx.translate(W / 2, 290); ctx.rotate(t * 0.25);
  for (let i = 0; i < 16; i++) { ctx.rotate(Math.PI / 8); ctx.fillStyle = `rgba(255,214,140,${0.09 * rays})`; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(700, -50); ctx.lineTo(700, 50); ctx.fill(); }
  ctx.restore();
  // pilar cahaya
  const pil = seg(u, 0.8, 2.4) * (1 - 0.6 * seg(u, 8, 10));
  const pg = ctx.createLinearGradient(W / 2 - 90, 0, W / 2 + 90, 0);
  pg.addColorStop(0, 'rgba(255,220,150,0)'); pg.addColorStop(0.5, `rgba(255,245,215,${0.85 * pil})`); pg.addColorStop(1, 'rgba(255,220,150,0)');
  ctx.fillStyle = pg; ctx.fillRect(W / 2 - 90, 0, 180, H);
  const cx = W / 2, fy = 470;
  // Oyen pixel pecah jadi blok
  const img = spr('cat');
  if (img && u < 4.6) {
    const B = 4, sc = 4, dis = seg(u, 1, 2.6), up = seg(u, 2.6, 4.4);
    ctx.imageSmoothingEnabled = false;
    for (let by = 0; by < CELL; by += B) for (let bx = 0; bx < CELL; bx += B) {
      const id = by * 31 + bx, d0 = hsh(id) * 0.6, k = clamp((dis - d0) / 0.4, 0, 1);
      const ang = hsh(id + 3) * Math.PI * 2, r = k * (40 + hsh(id + 5) * 80);
      let x = cx - CELL * sc / 2 + bx * sc + Math.cos(ang) * r, y = fy - CELL * sc + by * sc + Math.sin(ang) * r * 0.6;
      if (up > 0) { const a2 = t * 4 + id; x = lerp(x, cx + Math.cos(a2) * 40 * (1 - up), up); y = lerp(y, 260 - up * 40 + Math.sin(a2) * 20, ease(up)); }
      ctx.globalAlpha = 1 - up * 0.7;
      if (k < 0.05 && up === 0) ctx.drawImage(img, CELL + bx, by, B, B, x, y, B * sc, B * sc);
      else { ctx.fillStyle = hsh(id + 1) < 0.5 ? '#ffd27a' : '#fff6d0'; ctx.fillRect(x, y, B * sc * (1 - up * 0.6), B * sc * (1 - up * 0.6)); }
    }
    ctx.globalAlpha = 1;
  }
  // de-pixelate Oyen 2027
  if (u > 4.4) {
    const hero = OY.hero, h = 400, w = hero.width * h / hero.height;
    const steps = [40, 28, 20, 14, 10, 7, 5, 3, 2, 1], p = steps[Math.min(steps.length - 1, Math.floor(seg(u, 4.4, 7.6) * steps.length))];
    const a = seg(u, 4.4, 5);
    if (p > 1) {
      depx = depx || document.createElement('canvas');
      depx.width = Math.max(1, Math.round(w / p)); depx.height = Math.max(1, Math.round(h / p));
      const g = depx.getContext('2d'); g.imageSmoothingEnabled = true; g.clearRect(0, 0, depx.width, depx.height); g.drawImage(hero, 0, 0, depx.width, depx.height);
      ctx.save(); ctx.globalAlpha = a; ctx.imageSmoothingEnabled = false; ctx.shadowColor = '#ffd27a'; ctx.shadowBlur = 30;
      ctx.drawImage(depx, cx - w / 2, fy - h, w, h); ctx.restore();
    } else {
      ctx.save(); ctx.shadowColor = '#ffd27a'; ctx.shadowBlur = 30 * (1 - seg(u, 7.6, 9)) + 8; drawOyen27(hero, cx, fy, h); ctx.restore();
    }
    if (u > 7.6 && u < 8.1) dim(1 - seg(u, 7.6, 8.1), '255,255,255');
  }
  if (u > 8) {
    stage.classList.add('hd');
    [[0.12, -0.55], [-0.08, -0.25], [0.18, -0.33], [-0.16, -0.72]].forEach(([dx, dy], i) => {
      const a = seg(u, 8.2 + i * 0.35, 8.5 + i * 0.35) * (1 - seg(u, 8.9 + i * 0.35, 9.4 + i * 0.35));
      sparkle(cx + dx * 400, fy + dy * 400, 10, a);
    });
    scaled(pop(u, 8.6, 0.5), cx, 70, () => glowTxt('NAIK LEVEL!', 0, 0, 64, '#ffcf4a', '#ff8a1f'));
    txt('Kapten Oyen · Lv 2027', cx, 128, 20, '#fff', 'center', seg(u, 9, 9.4), HD);
  }
  dim(seg(u, 11.2, 12), '255,255,255');
}

// 6 · Kartu judul di dunia baru
function sc6(u) {
  const t = S.t;   // jam dinding: kartu judul tetap hidup walau waktu opening sudah mentok
  ctx.imageSmoothingEnabled = true;
  const ka = IMG.keyart;
  if (vOk(ttVid)) {   // klip Veo: Oyen di tebing, kelopak beterbangan (loop)
    syncVid(ttVid, null); drawCover(ttVid, 1.02);
    const gr = ctx.createLinearGradient(W * 0.35, 0, W, 0); gr.addColorStop(0, 'rgba(8,6,14,0)'); gr.addColorStop(1, 'rgba(8,6,14,.72)');
    ctx.fillStyle = gr; ctx.fillRect(0, 0, W, H);
  } else if (ka) {   // key art Gemini, dorong pelan ke dalam
    const z = 1.04 + Math.min(u, 30) * 0.004, s = Math.max(W / ka.width, H / ka.height) * z, w = ka.width * s, h = ka.height * s;
    ctx.drawImage(ka, (W - w) / 2 - 10, (H - h) / 2, w, h);
    const gr = ctx.createLinearGradient(W * 0.35, 0, W, 0); gr.addColorStop(0, 'rgba(8,6,14,0)'); gr.addColorStop(1, 'rgba(8,6,14,.7)');
    ctx.fillStyle = gr; ctx.fillRect(0, 0, W, H);
  } else { drawBackdrop(0, 0.2); dim(0.25, '10,6,20'); drawOyen27(OY.idle, 230, 500, 300); }
  dim(1 - seg(u, 0, 0.8), '255,255,255');
  scaled(pop(u, 0.4, 0.6), 650, 150, () => glowTxt('GOKS QUEST 2027', 0, 0, 58, '#ffcf4a', '#ff8a1f'));
  txt('RAPI DULU, BARU NGEBUT', 650, 214, 26, '#fff', 'center', seg(u, 1.2, 1.7), HD);
  txt('Plan Creative Marketing GODA · disusun dari brainstorming tim', 650, 252, 15, '#ffe9c8', 'center', seg(u, 1.8, 2.3), HD, 600);
  for (let i = 0; i < 10; i++) sparkle(470 + hsh(i) * 360, 100 + hsh(i + 5) * 180, 3 + 2 * Math.sin(t * 6 + i), seg(u, 0.6, 1.2) * 0.8);
  if (u > 3 && Math.floor(t * 2) % 2 === 0) txt('Tekan Enter untuk mulai', 650, 470, 20, '#fff', 'center', 1, HD);
}

window.GQ_OPENING = { drawOpening, opAudio, setOPS: (a) => { OPS = a; } };
