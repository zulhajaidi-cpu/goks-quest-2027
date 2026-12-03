'use strict';
/* GOKS Quest 2027 — dunia 2D side-scroll (satu jalan, 7 zona, 23 stasiun), NPC foto asli, panel, peta & tas gear, finale. */

const P = window.PLAN;
const GY = 466;                                   // garis tanah (layar)
const S = { scene: 'title', t: 0, x: 140, face: 1, walkT: 0, moving: false, keys: {}, auto: null, ui: null, cur: 0,
  visited: new Set(), zone: -1, banner: null, talk: null, dlg: null, finaleT: 0 };

/* ---------- tata letak dunia ---------- */
const ZONES = P.zones.map((z) => ({ ...z, stations: P.stations.filter((s) => s.zone === z.id) }));
const BEATS = [];                                  // { kind: 'st'|'npc', x, ref }
const STX = {};                                    // no stasiun → x
let WORLD_W = 0;
(function layout() {
  let x = 320;
  for (const z of ZONES) {
    z.x0 = x - 300;
    const st = z.stations, np = z.npcs || [];
    st.forEach((s, j) => {
      np.forEach((n, i) => { if (Math.floor(i * st.length / np.length) === j) { BEATS.push({ kind: 'npc', x, ref: n, zone: z.id }); x += 230; } });
      BEATS.push({ kind: 'st', x, ref: s, zone: z.id }); STX[s.no] = x; x += 300;
    });
    x += 260; z.x1 = x - 300;
  }
  WORLD_W = x + 200;
  ZONES[ZONES.length - 1].x1 = WORLD_W;
})();
const zoneAt = (x) => { for (let i = ZONES.length - 1; i >= 0; i--) if (x >= ZONES[i].x0) return i; return 0; };
const camX = () => clamp(S.x - 330, 0, WORLD_W - W);

/* ---------- backdrop: art asli kalau ada, kalau tidak dilukis kode ---------- */
const BGC = {};
function mix(a, b, k) {
  const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), A = p(a), B = p(b);
  return '#' + A.map((v, i) => Math.round(lerp(v, B[i], k)).toString(16).padStart(2, '0')).join('');
}
function makeBackdrop(z) {
  const zn = ZONES[z], c = document.createElement('canvas'); c.width = 1700; c.height = H;
  const g = c.getContext('2d'), R = rng(100 + z), [s0, s1] = zn.sky, night = z === 4 || z === 6;
  const sky = g.createLinearGradient(0, 0, 0, H); sky.addColorStop(0, s0); sky.addColorStop(0.75, s1); sky.addColorStop(1, s1);
  g.fillStyle = sky; g.fillRect(0, 0, c.width, H);
  if (night) for (let i = 0; i < 160; i++) { g.fillStyle = `rgba(255,255,255,${0.3 + R() * 0.7})`; g.fillRect(R() * c.width, R() * 260, 1.5, 1.5); }
  const sun = g.createRadialGradient(1150, 150, 10, 1150, 150, 260);
  sun.addColorStop(0, night ? 'rgba(240,240,255,.9)' : 'rgba(255,250,220,.95)'); sun.addColorStop(0.12, night ? 'rgba(200,210,255,.35)' : 'rgba(255,230,170,.55)'); sun.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = sun; g.fillRect(0, 0, c.width, H);
  if (!night) for (let i = 0; i < 6; i++) {   // awan lembut
    const cx = R() * c.width, cy = 60 + R() * 140; g.fillStyle = 'rgba(255,255,255,.55)';
    for (let j = 0; j < 5; j++) { g.beginPath(); g.ellipse(cx + j * 34 - 70, cy + Math.sin(j) * 8, 46, 22, 0, 0, Math.PI * 2); g.fill(); }
  }
  const hills = (base, amp, col, seed, freq = 0.004) => {
    g.fillStyle = col; g.beginPath(); g.moveTo(0, H);
    for (let x = 0; x <= c.width; x += 10) g.lineTo(x, base - Math.sin(x * freq + seed) * amp - Math.sin(x * freq * 2.7 + seed * 2) * amp * 0.4);
    g.lineTo(c.width, H); g.fill();
  };
  const far = mix(s1, '#4a5a7a', 0.45), mid = mix(s1, zn.ground, 0.55), near = mix(zn.ground, '#1a1020', 0.25);
  hills(300, 40, far, z * 1.7, 0.003); hills(350, 30, mid, z * 2.3 + 1);
  const win = night ? '#ffd27a' : '#fff1c4';
  const house = (x, w, h, roof, wall) => {
    const y = 400 - h; g.fillStyle = wall; g.fillRect(x, y, w, h);
    g.fillStyle = roof; g.beginPath(); g.moveTo(x - 10, y); g.lineTo(x + w / 2, y - h * 0.55); g.lineTo(x + w + 10, y); g.fill();
    g.fillStyle = win; for (let wx = x + 12; wx < x + w - 18; wx += 26) g.fillRect(wx, y + h * 0.3, 12, 14);
    g.fillStyle = 'rgba(60,30,20,.6)'; g.fillRect(x, y, w, 4); g.fillRect(x + w / 2 - 1, y, 2, h);
  };
  const tree = (x, s, col) => { g.fillStyle = '#5a3a24'; g.fillRect(x - 4 * s, 400 - 40 * s, 8 * s, 40 * s); g.fillStyle = col; g.beginPath(); g.arc(x, 400 - 55 * s, 30 * s, 0, Math.PI * 2); g.arc(x - 18 * s, 400 - 40 * s, 22 * s, 0, Math.PI * 2); g.arc(x + 18 * s, 400 - 40 * s, 22 * s, 0, Math.PI * 2); g.fill(); };
  if (z === 0) {   // gerbang batu bercahaya + tenda
    const gl = g.createRadialGradient(900, 290, 10, 900, 290, 170); gl.addColorStop(0, 'rgba(255,190,110,.9)'); gl.addColorStop(0.5, 'rgba(127,227,255,.35)'); gl.addColorStop(1, 'rgba(127,227,255,0)');
    g.fillStyle = gl; g.fillRect(700, 100, 400, 320);
    g.fillStyle = '#7d7468'; g.fillRect(820, 200, 40, 200); g.fillRect(940, 200, 40, 200); g.fillRect(800, 175, 200, 36);
    g.fillStyle = '#a39888'; g.fillRect(800, 175, 200, 8);
    [[300, '#e07a3a'], [430, '#f0a92b'], [1350, '#e07a3a'], [1480, '#2f6b45']].forEach(([x, col]) => { g.fillStyle = col; g.beginPath(); g.moveTo(x, 400); g.lineTo(x + 50, 330); g.lineTo(x + 100, 400); g.fill(); g.fillStyle = 'rgba(0,0,0,.3)'; g.beginPath(); g.moveTo(x + 40, 400); g.lineTo(x + 50, 360); g.lineTo(x + 60, 400); g.fill(); });
  } else if (z === 1) {   // jalan atelier
    [[60, 150, 150], [260, 130, 190], [470, 170, 140], [1000, 150, 170], [1220, 160, 150], [1440, 140, 180]].forEach(([x, w, h], i) => house(x, w, h, ['#c4553a', '#3d6f9e', '#8a5c34'][i % 3], ['#f0dfc0', '#e8d2a8', '#f4e6cc'][i % 3]));
    [[720, '#ff8a1f'], [820, '#3d8fd6'], [900, '#e0457b']].forEach(([x, col]) => { g.strokeStyle = '#6b4226'; g.lineWidth = 5; g.beginPath(); g.moveTo(x, 400); g.lineTo(x + 25, 320); g.lineTo(x + 50, 400); g.stroke(); g.fillStyle = col; g.fillRect(x + 4, 320, 42, 34); g.fillStyle = '#fff'; g.fillRect(x + 8, 324, 34, 26); g.fillStyle = col; g.fillRect(x + 12, 330, 20, 12); });
    for (let x = 40; x < c.width; x += 26) { g.fillStyle = ['#ff8a1f', '#3d8fd6', '#e0457b', '#2fa56b', '#ffcf4a'][(x / 26) % 5 | 0]; g.beginPath(); g.moveTo(x, 180 + Math.sin(x * 0.01) * 14); g.lineTo(x + 18, 180 + Math.sin(x * 0.01) * 14); g.lineTo(x + 9, 200 + Math.sin(x * 0.01) * 14); g.fill(); }
  } else if (z === 2) {   // studio film
    for (const x of [300, 1200]) { g.fillStyle = 'rgba(255,240,190,.18)'; g.beginPath(); g.moveTo(x, 150); g.lineTo(x + 260, 400); g.lineTo(x - 200, 400); g.fill(); }
    [[120, 260, 200, '#8a3a2a'], [520, 300, 230, '#6b4226'], [1080, 280, 210, '#8a3a2a']].forEach(([x, w, h, col]) => {
      g.fillStyle = col; g.fillRect(x, 400 - h, w, h); g.fillStyle = mix(col, '#000000', 0.3); g.beginPath(); g.moveTo(x - 14, 400 - h); g.lineTo(x + w / 2, 400 - h - 70); g.lineTo(x + w + 14, 400 - h); g.fill();
      g.fillStyle = '#2a1a10'; g.fillRect(x + w / 2 - 40, 400 - 110, 80, 110); g.fillStyle = win; g.fillRect(x + 20, 400 - h + 30, 30, 20); g.fillRect(x + w - 50, 400 - h + 30, 30, 20);
    });
    [[900, 230], [1500, 250]].forEach(([x, y]) => { g.fillStyle = '#2a2630'; g.fillRect(x - 3, y, 6, 400 - y); g.beginPath(); g.arc(x, y, 32, 0, Math.PI * 2); g.fill(); g.fillStyle = '#6a6a7a'; for (let a = 0; a < 6; a++) { g.beginPath(); g.arc(x + Math.cos(a) * 18, y + Math.sin(a) * 18, 7, 0, Math.PI * 2); g.fill(); } });
  } else if (z === 3) {   // pasar berlentera
    [[80, 140], [280, 160], [500, 140], [1000, 150], [1210, 170], [1440, 150]].forEach(([x, w], i) => {
      g.fillStyle = '#6b4226'; g.fillRect(x, 300, 6, 100); g.fillRect(x + w - 6, 300, 6, 100); g.fillStyle = '#8a5c34'; g.fillRect(x, 360, w, 40);
      for (let k = 0; k < w; k += 20) { g.fillStyle = (k / 20) % 2 ? '#fff4e6' : ['#e2364a', '#2fa56b', '#ff8a1f'][i % 3]; g.fillRect(x + k, 290, 20, 26); }
      g.fillStyle = '#d4a05a'; for (let k = 8; k < w - 20; k += 24) g.fillRect(x + k, 344, 18, 16);
    });
    for (let s = 0; s < 3; s++) { const x0 = s * 560 + 40; for (let k = 0; k <= 12; k++) { const x = x0 + k * 44, y = 200 + Math.sin(k / 12 * Math.PI) * 40; const gl2 = g.createRadialGradient(x, y, 2, x, y, 26); gl2.addColorStop(0, 'rgba(255,180,90,.9)'); gl2.addColorStop(1, 'rgba(255,180,90,0)'); g.fillStyle = gl2; g.fillRect(x - 26, y - 26, 52, 52); g.fillStyle = '#ff8a3a'; g.beginPath(); g.ellipse(x, y, 7, 9, 0, 0, Math.PI * 2); g.fill(); } }
  } else if (z === 4) {   // menara kristal
    g.fillStyle = '#2a2e4a'; g.beginPath(); g.moveTo(830, 400); g.lineTo(860, 120); g.lineTo(880, 60); g.lineTo(900, 120); g.lineTo(930, 400); g.fill();
    const cg = g.createLinearGradient(860, 60, 900, 200); cg.addColorStop(0, '#bff4ff'); cg.addColorStop(1, '#4fa8d8'); g.fillStyle = cg; g.beginPath(); g.moveTo(880, 20); g.lineTo(905, 70); g.lineTo(880, 120); g.lineTo(855, 70); g.fill();
    [[760, 170, '#3d8fd6'], [940, 150, '#e0457b'], [800, 260, '#2fa56b']].forEach(([x, y, col]) => { g.shadowColor = col; g.shadowBlur = 20; g.fillStyle = col; g.fillRect(x, y, 70, 44); g.shadowBlur = 0; g.fillStyle = 'rgba(255,255,255,.6)'; g.fillRect(x + 8, y + 8, 40, 4); g.fillRect(x + 8, y + 18, 28, 4); });
    g.strokeStyle = '#6a6a7a'; g.lineWidth = 14; g.beginPath(); g.arc(300, 470, 180, Math.PI * 1.15, Math.PI * 1.85); g.stroke(); g.beginPath(); g.arc(1400, 470, 180, Math.PI * 1.15, Math.PI * 1.85); g.stroke();
  } else if (z === 5) {   // empat musim
    for (let x = 30; x < c.width; x += 70) { const f = x / c.width; tree(x, 0.9 + R() * 0.5, f < 0.25 ? '#f6a6c8' : f < 0.5 ? '#4caf50' : f < 0.75 ? '#e8762a' : '#e8f2f8'); }
    for (let x = 1300; x < c.width; x += 30) { g.fillStyle = ['#ffcf4a', '#e2364a', '#7fe3ff'][(x / 30) % 3 | 0]; g.beginPath(); g.arc(x, 240 + Math.sin(x * 0.05) * 10, 4, 0, Math.PI * 2); g.fill(); }
  } else if (z === 6) {   // gerbang keputusan dengan 6 segel
    g.fillStyle = '#3a3048'; g.fillRect(0, 200, c.width, 200); for (let x = 0; x < c.width; x += 60) g.fillRect(x, 180, 34, 24);
    g.fillStyle = '#2a2236'; g.fillRect(650, 90, 400, 310); g.fillStyle = '#4a2c18'; rrect(g, 700, 150, 300, 250, 120); g.fill();
    for (let i = 0; i < 6; i++) { const x = 760 + (i % 3) * 90, y = 230 + Math.floor(i / 3) * 90; g.shadowColor = '#ffcf4a'; g.shadowBlur = 18; g.fillStyle = '#ffcf4a'; g.beginPath(); g.arc(x, y, 24, 0, Math.PI * 2); g.fill(); g.shadowBlur = 0; g.fillStyle = '#4a2c18'; g.font = '800 22px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(i + 1), x, y + 1); }
    for (let f = 0; f < 4; f++) { const fx = 200 + f * 400, fy = 90 + (f % 2) * 50; for (let i = 0; i < 18; i++) { const a = i / 18 * Math.PI * 2; g.fillStyle = ['#ffcf4a', '#ff7a1a', '#7fe3ff', '#ff6fa8'][f]; g.fillRect(fx + Math.cos(a) * 46, fy + Math.sin(a) * 46, 3, 3); } }
  }
  hills(420, 14, near, z * 3.1 + 2, 0.01);
  return c;
}
function backdrop(z) { return IMG[ZONES[z].bg] || BGC[z] || (BGC[z] = makeBackdrop(z)); }
// gambar backdrop zona z; frac 0..1 = posisi geser dari ujung kiri ke ujung kanan gambar.
// Art Gemini: garis atas pita tanah gelapnya dipaskan ke GY, sisa bawah diisi tarikan baris terbawah gambar.
function drawBackdrop(z, frac, alpha = 1) {
  const img = backdrop(z), g = IMG[ZONES[z].bg] && ((window.ART_META || {}).ground || {})[ZONES[z].bg];
  const hs = g ? GY / g : H, bw = img.width * hs / img.height, sx = clamp(frac, 0, 1) * Math.max(0, bw - W);
  ctx.save(); ctx.globalAlpha = alpha; ctx.imageSmoothingEnabled = true;
  ctx.drawImage(img, -sx, 0, bw, hs);
  if (hs < H) ctx.drawImage(img, 0, img.height - 2, img.width, 2, -sx, hs - 1, bw, H - hs + 1);
  ctx.restore();
}
// pita siluet latar depan (bagian bawah fg_siluet), parallax 1.35
let fgStrip = null;
function drawFgStrip(cam) {
  const img = IMG.fg_siluet; if (!img) return false;
  if (!fgStrip) { const sy = Math.round(img.height * 0.72), sh = img.height - sy, h = 78; fgStrip = { sy, sh, h, w: img.width * h / sh }; }
  const f = fgStrip, off = ((cam * 1.35) % f.w + f.w) % f.w;
  for (let x = -off; x < W; x += f.w) ctx.drawImage(img, 0, f.sy, img.width, f.sh, x, H - f.h + 10, f.w, f.h);
  return true;
}

/* ---------- tanah depan ---------- */
let groundTile = null;
function makeGroundTile() {
  const c = document.createElement('canvas'); c.width = 512; c.height = H - GY + 14; const g = c.getContext('2d'), R = rng(5);
  const gr = g.createLinearGradient(0, 0, 0, c.height); gr.addColorStop(0, '#d9b47a'); gr.addColorStop(1, '#a9824e');
  g.fillStyle = gr; g.fillRect(0, 12, 512, c.height);
  for (let i = 0; i < 900; i++) { g.fillStyle = R() < 0.5 ? 'rgba(120,80,40,.25)' : 'rgba(255,240,200,.25)'; g.fillRect(R() * 512, 14 + R() * c.height, 2 + R() * 3, 1.5); }
  g.fillStyle = '#5e9a45'; g.fillRect(0, 0, 512, 14);
  for (let x = 0; x < 512; x += 6) { g.fillStyle = R() < 0.5 ? '#4f8a3a' : '#79b85a'; g.beginPath(); g.moveTo(x, 14); g.lineTo(x + 3, 2 + R() * 8); g.lineTo(x + 6, 14); g.fill(); }
  return c;
}

/* ---------- partikel ambient ---------- */
function ambient(z, cam, frac) {
  const mode = z === 5 ? (frac < 0.22 ? 'rain' : frac < 0.72 ? 'motes' : 'leaves') : ZONES[z].particles, t = S.t;
  for (let i = 0; i < 46; i++) {
    const a = hsh(i), b = hsh(i + 50), par = 0.4 + hsh(i + 9) * 0.6;
    let x = ((a * (W + 200) - cam * par * 0.3) % (W + 200) + W + 200) % (W + 200) - 100, y;
    if (mode === 'rain') { y = ((b * H + t * 520) % H); x = (x + t * 60) % W; ctx.strokeStyle = 'rgba(190,220,255,.5)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 5, y + 14); ctx.stroke(); continue; }
    if (mode === 'leaves') { y = ((b * H + t * (30 + a * 40)) % H); x += Math.sin(t + i) * 30; ctx.save(); ctx.translate(x, y); ctx.rotate(t * 2 + i); ctx.fillStyle = i % 2 ? '#e8762a' : '#f0a92b'; ctx.beginPath(); ctx.ellipse(0, 0, 6, 3, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore(); continue; }
    if (mode === 'sparks') { y = H - ((b * H + t * (20 + a * 30)) % H); sparkle(x, y, 1.5 + a * 2, 0.4 + 0.5 * Math.sin(t * 4 + i), '#ffd27a'); continue; }
    if (mode === 'lanterns') { if (i > 18) continue; y = 70 + b * 170 + Math.sin(t + i) * 6; const gl = ctx.createRadialGradient(x, y, 1, x, y, 16); gl.addColorStop(0, 'rgba(255,190,110,.7)'); gl.addColorStop(1, 'rgba(255,190,110,0)'); ctx.fillStyle = gl; ctx.fillRect(x - 16, y - 16, 32, 32); continue; }
    if (mode === 'fireflies') { y = 140 + b * 300 + Math.sin(t * 0.8 + i) * 20; const k = 0.5 + 0.5 * Math.sin(t * 3 + i * 2); ctx.fillStyle = `rgba(200,255,150,${0.8 * k})`; ctx.beginPath(); ctx.arc(x + Math.cos(t * 0.6 + i) * 20, y, 2.2, 0, Math.PI * 2); ctx.fill(); continue; }
    y = H - ((b * H + t * (8 + a * 14)) % H); ctx.fillStyle = `rgba(255,250,220,${0.25 + 0.25 * Math.sin(t * 2 + i)})`; ctx.beginPath(); ctx.arc(x, y, 1.5 + a * 2, 0, Math.PI * 2); ctx.fill();
  }
}

/* ---------- objek dunia ---------- */
function drawStation(b, sx) {
  const s = b.ref, tint = ZONES[b.zone].tint, near = Math.abs(S.x - b.x) < 260, done = S.visited.has(s.no);
  const bob = Math.sin(S.t * 2 + s.no) * 6, cy = GY - 104 + bob;
  ctx.fillStyle = 'rgba(0,0,0,.28)'; ctx.beginPath(); ctx.ellipse(sx, GY + 4, 40, 8, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#6a6070'; rrect(ctx, sx - 32, GY - 34, 64, 36, 8); ctx.fill(); ctx.fillStyle = '#8a8090'; rrect(ctx, sx - 32, GY - 34, 64, 8, 4); ctx.fill();
  ctx.fillStyle = '#1a1020'; rrect(ctx, sx - 18, GY - 26, 36, 20, 5); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.font = `800 14px ${HD}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(String(s.no).padStart(2, '0'), sx, GY - 15);
  const gl = ctx.createRadialGradient(sx, cy, 4, sx, cy, 60); gl.addColorStop(0, done ? 'rgba(255,214,90,.7)' : tint + 'aa'); gl.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = gl; ctx.fillRect(sx - 60, cy - 60, 120, 120);
  ctx.save(); ctx.translate(sx, cy); ctx.rotate(Math.sin(S.t + s.no) * 0.08);
  const cg = ctx.createLinearGradient(0, -34, 0, 34); cg.addColorStop(0, '#ffffff'); cg.addColorStop(0.4, done ? '#ffd45a' : tint); cg.addColorStop(1, done ? '#c4800a' : mix(tint.length === 7 ? tint : '#ff8a1f', '#1a1020', 0.4));
  ctx.fillStyle = cg; ctx.beginPath(); ctx.moveTo(0, -34); ctx.lineTo(20, 0); ctx.lineTo(0, 34); ctx.lineTo(-20, 0); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#1a1020'; ctx.lineWidth = 3; ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.beginPath(); ctx.moveTo(0, -28); ctx.lineTo(8, -4); ctx.lineTo(0, -10); ctx.closePath(); ctx.fill();
  ctx.restore();
  if (done) { ctx.fillStyle = '#2fa56b'; ctx.beginPath(); ctx.arc(sx + 24, GY - 34, 10, 0, Math.PI * 2); ctx.fill(); txt('✓', sx + 24, GY - 34, 13, '#fff', 'center', 1, HD); }
  if (near) {   // plakat judul
    const a = 1 - seg(Math.abs(S.x - b.x), 160, 260);
    ctx.save(); ctx.globalAlpha = a; ctx.font = `700 15px ${HD}`;
    const tw = Math.min(330, ctx.measureText(s.title).width + 28);
    ctx.fillStyle = 'rgba(9,12,15,.9)'; rrect(ctx, sx - tw / 2, cy - 84, tw, 30, 2); ctx.fill(); ctx.strokeStyle = 'rgba(214,180,110,.7)'; ctx.lineWidth = 1; ctx.stroke(); ctx.fillStyle = tint; ctx.fillRect(sx - tw / 2, cy - 84, 3, 30);
    ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    let t2 = s.title; while (ctx.measureText(t2).width > tw - 24 && t2.length > 4) t2 = t2.slice(0, -2);
    ctx.fillText(t2 === s.title ? t2 : t2 + '…', sx, cy - 68); ctx.restore();
  }
}
function drawNpc(b, sx) {
  const n = b.ref, p = P.people[n.who], st = sticker(n.who), d = Math.abs(S.x - b.x), near = d < 130;
  const hop = near ? Math.abs(Math.sin(S.t * 5)) * 5 : 0, br = 1 + Math.sin(S.t * 2.2 + b.x) * 0.012;
  const cw = 108, ch = 120, top = GY - 26 - ch - hop;
  ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(sx, GY + 2, 50, 8, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#4a2c18'; ctx.fillRect(sx - 34, GY - 28, 6, 28); ctx.fillRect(sx + 28, GY - 28, 6, 28);
  // kartu: bingkai warna tim, foto "keluar" dari atas bingkai
  ctx.save(); ctx.translate(sx, top + ch); ctx.scale(1, br);
  const cg = ctx.createLinearGradient(0, -ch, 0, 0); cg.addColorStop(0, mix(p.color, '#1a1020', 0.55)); cg.addColorStop(1, '#1a1020');
  ctx.fillStyle = cg; rrect(ctx, -cw / 2, -ch, cw, ch, 3); ctx.fill(); ctx.strokeStyle = '#07060c'; ctx.lineWidth = 5; ctx.stroke(); ctx.strokeStyle = p.color; ctx.lineWidth = 2; ctx.stroke();
  if (st) {
    const ph = 168, pw = st.width * ph / st.height;
    ctx.save(); ctx.beginPath(); ctx.rect(-cw, -ch - 80, cw * 2, ch + 74); ctx.clip();
    ctx.imageSmoothingEnabled = true; ctx.drawImage(st, -pw / 2, -ph - 6, pw, ph); ctx.restore();
  }
  ctx.restore();
  ctx.fillStyle = '#0b0f12'; rrect(ctx, sx - 56, GY - 30 - hop, 112, 22, 2); ctx.fill(); ctx.strokeStyle = 'rgba(214,180,110,.7)'; ctx.lineWidth = 1; ctx.stroke(); ctx.fillStyle = p.color; ctx.fillRect(sx - 56, GY - 30 - hop, 4, 22);
  ctx.fillStyle = '#fff'; ctx.font = `700 12px ${HD}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(`${p.name} · ${p.tim === 'Content Creation' ? 'Konten' : p.tim}`, sx, GY - 19 - hop);
  if (near) {   // emote
    const k = pop((S.t * 1.5) % 3, 0, 0.4), ex = sx + 46, ey = top - 64;
    scaled(Math.min(1, k + 0.6), ex, ey, () => { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(0, 0, 16, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = '#1a1020'; ctx.lineWidth = 2; ctx.stroke(); ctx.font = '18px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(Math.floor(S.t / 3) % 2 ? '💡' : '❗', 0, 1); });
  }
}
function drawOyen(sx) {
  const moving = S.moving, run = S.auto && S.auto.fast;
  if (moving && OY.strip) {   // animasi jalan asli dari video Veo
    ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(sx, GY + 3, 34, 6, 0, 0, Math.PI * 2); ctx.fill();
    ctx.save(); ctx.translate(sx, GY + 2); if (run) ctx.rotate(S.face * 0.05);
    drawWalkFrame(Math.floor(S.walkT * OY.strip.fps * (run ? 1.8 : 1)), 0, 0, 176, S.face < 0); ctx.restore();
    return;
  }
  const img = moving ? OY.walk[Math.floor(S.walkT * (run ? 9 : 6)) % 2] : OY.idle;
  const bob = moving ? Math.abs(Math.sin(S.walkT * (run ? 18 : 12))) * 5 : Math.sin(S.t * 2) * 1.5;
  ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(sx, GY + 3, 36, 7, 0, 0, Math.PI * 2); ctx.fill();
  ctx.save(); ctx.translate(sx, GY + 2 - bob); if (moving) ctx.rotate(S.face * (run ? 0.07 : 0.03)); drawOyen27(img, 0, 0, 176, S.face < 0); ctx.restore();
  if (moving && Math.floor(S.walkT * 8) % 2 === 0) { ctx.fillStyle = 'rgba(230,210,170,.5)'; ctx.beginPath(); ctx.arc(sx - S.face * 30, GY - 2, 6 + (S.walkT * 40) % 6, 0, Math.PI * 2); ctx.fill(); }
}
function promptBubble(sx, label) {
  ctx.save(); ctx.font = `800 13px ${HD}`; const w = ctx.measureText(label).width + 40;
  ctx.fillStyle = 'rgba(9,12,15,.92)'; rrect(ctx, sx - w / 2, GY - 236, w, 28, 2); ctx.fill(); ctx.strokeStyle = 'rgba(214,180,110,.8)'; ctx.lineWidth = 1; ctx.stroke();
  ctx.fillStyle = '#ffcf4a'; ctx.fillRect(sx - w / 2 + 7, GY - 231, 18, 18);
  ctx.fillStyle = '#1a1020'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('E', sx - w / 2 + 16, GY - 221);
  ctx.fillStyle = '#fff'; ctx.fillText(label.toUpperCase(), sx + 10, GY - 221); ctx.restore();
}

/* ---------- gambar dunia ---------- */
function drawWorld() {
  ctx.imageSmoothingEnabled = true;
  const cam = camX(), center = cam + W / 2, zi = zoneAt(center), z = ZONES[zi];
  drawBackdrop(zi, (center - z.x0) / (z.x1 - z.x0));
  const nz = ZONES[zi + 1];
  if (nz) { const a = seg(center, nz.x0 - 200, nz.x0 + 160); if (a > 0) drawBackdrop(zi + 1, (center - nz.x0) / (nz.x1 - nz.x0), a); }
  if (!IMG[z.bg]) {   // cadangan tanpa art: jalan tanah dari kode
    const tint = nz ? seg(center, nz.x0 - 200, nz.x0 + 160) : 0;
    groundTile = groundTile || makeGroundTile();
    for (let x = -((cam) % 512); x < W; x += 512) ctx.drawImage(groundTile, x, GY - 14);
    ctx.fillStyle = mix(z.ground, nz ? nz.ground : z.ground, tint) + '55'; ctx.fillRect(0, GY, W, H - GY);
  }
  ambient(zi, cam, (center - z.x0) / Math.max(1, z.x1 - z.x0));
  for (const b of BEATS) { const sx = b.x - cam; if (sx < -200 || sx > W + 200) continue; (b.kind === 'st' ? drawStation : drawNpc)(b, sx); }
  // ujung dunia: portal finale
  const fx = WORLD_W - 120 - cam; if (fx < W + 200) portal(fx, GY - 120, 0.9, S.t);
  drawOyen(S.x - cam);
  if (!drawFgStrip(cam)) for (let i = 0; i < 14; i++) {   // rumput depan (parallax 1.25)
    const x = ((i * 173 - cam * 1.25) % (W + 160) + W + 160) % (W + 160) - 80;
    ctx.fillStyle = 'rgba(40,60,30,.75)'; for (let k = 0; k < 6; k++) { ctx.beginPath(); ctx.moveTo(x + k * 6, H); ctx.lineTo(x + k * 6 + 3, H - 24 - hsh(i * 7 + k) * 20); ctx.lineTo(x + k * 6 + 7, H); ctx.fill(); }
  }
  const nb = !S.ui && !S.auto && nearest();
  if (nb) promptBubble(nb.x - cam, nb.kind === 'st' ? 'buka' : 'ngobrol');
  if (S.banner) {
    const u = S.t - S.banner.t0, a = seg(u, 0, 0.3) * (1 - seg(u, 2.4, 3)), zz = ZONES[S.banner.z];
    if (a > 0) {
      ctx.fillStyle = `rgba(20,12,24,${0.6 * a})`; ctx.fillRect(0, 150, W, 96);
      txt(`ZONA ${zz.id + 1} · ${zz.name.toUpperCase()}`, W / 2, 184, 34, '#ffcf4a', 'center', a, HD, 800);
      txt(zz.sub, W / 2, 222, 17, '#fff', 'center', a, HD, 600);
    } else if (u > 3) S.banner = null;
  }
}

/* ---------- interaksi ---------- */
function nearest() {
  let best = null, bd = 95;
  for (const b of BEATS) { const d = Math.abs(S.x - b.x); if (d < bd) { bd = d; best = b; } }
  return best;
}
function interact() {
  const b = nearest(); if (!b) return;
  if (b.kind === 'st') openStation(b.ref.no); else talk(b.ref);
}
function goStation(no) {
  if (no > P.stations.length) return startFinale();
  if (no < 1) return;
  closeUi(true);
  const tx = STX[no] - 56;
  if (Math.abs(tx - S.x) > 1500) {   // terlalu jauh: kedip pindah
    S.x = tx; S.face = 1; flash(); openStation(no); return;
  }
  S.auto = { x: tx, open: no, fast: true };
}
let flashT = -9;
function flash() { flashT = S.t; }

/* ---------- UI: panel stasiun ---------- */
const LABEL = { isi: 'Perlu diisi', cek: 'Perlu dicek', bahas: 'Perlu dibahas', konfirmasi: 'Perlu dikonfirmasi' };
const fmt = (s) => String(s).replace(/\{\{(isi|cek|bahas|konfirmasi)\}\}/g, (_, k) => `<span class="blank b-${k}">${LABEL[k]}</span>`);
function collectBlanks() {
  const out = [];
  const walk = (v, st) => {
    if (typeof v === 'string') { const m = v.match(/\{\{(isi|cek|bahas|konfirmasi)\}\}/); if (m) out.push({ no: st.no, title: st.title, kind: m[1], text: v.replace(/<[^>]+>/g, '').replace(/\{\{\w+\}\}/g, '').replace(/\s+/g, ' ').trim() }); }
    else if (Array.isArray(v)) v.forEach((x) => walk(x, st)); else if (v && typeof v === 'object') Object.values(v).forEach((x) => walk(x, st));
  };
  P.stations.forEach((st) => { if (st.special !== 'blanks') walk(st.blocks, st); });
  return out;
}
function block(b) {
  const li = (items, cls = '') => `<ul class="${cls}">${items.map((i) => `<li>${fmt(i)}</li>`).join('')}</ul>`;
  switch (b.t) {
    case 'p': return `<p>${fmt(b.html)}</p>`;
    case 'h': return `<h3>${fmt(b.text)}</h3>`;
    case 'list': return li(b.items);
    case 'check': return li(b.items, 'check');
    case 'quote': return `<blockquote>“${fmt(b.text)}”<cite>${esc(b.by)}</cite></blockquote>`;
    case 'callout': return `<div class="callout ${b.tone || ''}">${fmt(b.html)}</div>`;
    case 'table': return `<table><thead><tr>${b.head.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${b.rows.map((r) => `<tr>${r.map((c) => `<td>${fmt(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
    case 'cols': case 'cols3': return `<div class="cols n${b.cols.length}">${b.cols.map((c) => `<div class="col ${c.tone || ''}"><h4>${esc(c.h)}</h4>${li(c.items)}</div>`).join('')}</div>`;
    case 'season': return `<div class="season">${b.items.map((s) => `<div style="--c:${s.c}"><b>${s.q}</b><i>${s.n}</i><small>${s.m}</small><span>${s.d}</span></div>`).join('<em>➜</em>')}</div>`;
    case 'pillars': return `<div class="pillars">${b.items.map((s) => `<div style="--c:${s.c}"><b>${s.n}</b><span>${s.d}</span><small>${s.f}</small></div>`).join('')}</div>`;
    case 'kpi': return `<div class="kpis">${b.items.map(([k, v]) => `<div><small>${k}</small><b>${v}</b></div>`).join('')}</div>`;
    case 'tabs3': return `<div class="tabs3">${b.items.map((s) => `<div style="--c:${s.c}"><b>Tab ${s.n}</b><span>${s.d}</span></div>`).join('')}</div>`;
    case 'flow': return `<div class="flow">${b.steps.map((s) => `<div><b>${s.n}</b><small>${s.s}</small></div>`).join('<em>➜</em>')}</div>`;
    case 'decisions': return `<div class="decisions">${b.items.map((d, i) => `<div class="seal"><span>${i + 1}</span><div><b>${d.n}</b><p>${fmt(d.q)}</p><small>${fmt(d.why)}</small></div><button data-go="${d.go}">Lihat stasiun ${String(d.go).padStart(2, '0')} ➜</button></div>`).join('')}</div>`;
    case 'blanks': {
      const bl = collectBlanks();
      return `<p>Ada <b>${bl.length} hal</b> yang datanya belum ada. Sengaja tidak dikarang. Klik untuk lompat ke stasiunnya.</p><div class="blanklist">${bl.map((x) => `<button data-go="${x.no}"><span class="blank b-${x.kind}">${LABEL[x.kind]}</span><b>${String(x.no).padStart(2, '0')}</b> ${esc(x.text.length > 120 ? x.text.slice(0, 118) + '…' : x.text)}</button>`).join('')}</div>`;
    }
    case 'shots': return `<figure class="il shots wide">${b.items.map((src, i) => `<img src="${src}" alt="" class="${i ? '' : 'on'}">`).join('')}<figcaption>klik untuk ganti tampilan · ${b.items.length} layar</figcaption></figure>`;
    case 'src': return `<p class="src">Sumber: ${esc(b.text)}</p>`;
    case 'imgside': return `<div class="imgside"><img src="${b.src}" alt=""><p>${fmt(b.html)}</p></div>`;
    case 'img': return `<figure class="il wide img1"><img src="${b.src}" alt=""></figure>`;
    case 'buttons': return `<p class="btns">${b.items.map((x) => x.video || x.embed
      ? `<button class="btn-link" data-media="${esc(x.video || x.embed)}" data-kind="${x.video ? 'video' : 'embed'}" data-url="${esc(x.url || '')}">${esc(x.text)}</button>`
      : `<a class="btn-link ghost" href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.text)} ↗</a>`).join('')}</p>`;
    case 'link': return `<p><a class="btn-link" href="${esc(b.url)}" target="_blank" rel="noopener">${esc(b.text)} ↗</a></p>`;
    case 'scrolls': return `<div class="scrolls">${b.items.map((s) => `<div class="scroll"><h4>${s.n}</h4>${s.pre ? `<pre>${esc(s.pre)}</pre>` : ''}${s.rows ? `<table class="mini">${s.rows.map(([k, v]) => `<tr><td>${k}</td><td>${v}</td></tr>`).join('')}</table>` : ''}<p class="note">${fmt(s.note)}</p></div>`).join('')}</div>`;
  }
  return '';
}
function openStation(no) {
  const s = P.stations.find((x) => x.no === no); if (!s) return;
  S.ui = 'panel'; S.cur = no; S.visited.add(no); S.auto = null; S.keys = {};
  const z = ZONES[s.zone], nn = String(no).padStart(2, '0');
  // ilustrasi kiri: assets/ilustrasi/sNN.webp; kalau belum ada, pakai potongan backdrop zona (fb = fallback)
  const fbSrc = (window.ART || {})[z.bg] ? 'assets/art/' + window.ART[z.bg] : '';
  const il = s.il === false ? '' : s.shots
    ? `<figure class="il shots">${s.shots.map((src, i) => `<img src="${src}" alt="" class="${i ? '' : 'on'}" data-shot>`).join('')}<figcaption>klik untuk ganti tampilan</figcaption></figure>`
    : `<figure class="il"><img src="${s.il || `assets/ilustrasi/s${nn}.webp`}" alt="" onerror="this.onerror=null;this.parentNode.classList.add('fb');this.src='${fbSrc}'"><figcaption>ilustrasi menyusul</figcaption></figure>`;
  $('panel').innerHTML = `
    <div class="ph" style="--z:${z.tint}"><span class="no">${nn}</span>
      <div class="tt"><small>${esc(z.name)} · ${fmt(s.kicker)}</small><h2>${fmt(s.title)}</h2></div><button class="x" data-close>Esc ✕</button></div>
    <div class="pb ${il ? 'has-il' : ''}">${il}<div class="pc">${s.blocks.map(block).join('')}</div></div>
    <div class="pf"><button data-go="${no - 1}" ${no === 1 ? 'disabled' : ''}>◀ B · sebelumnya</button><span>${S.visited.size} / ${P.stations.length} stasiun</span>
      <button data-go="${no + 1}" class="pri">${no === P.stations.length ? 'Finale' : 'N · berikutnya'} ▶</button></div>`;
  $('panel').classList.remove('hidden'); $('panel').querySelectorAll('.pb, .pc').forEach((e) => { e.scrollTop = 0; });
  SFX.open(); updateHud();
}
// video / embed (TikTok) di atas panel; Esc atau klik luar untuk menutup
function openMedia(kind, src, url) {
  const inner = kind === 'video' ? `<video src="${src}" controls autoplay playsinline></video>`
    : `<iframe src="${src}" allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe>`;
  $('modal').innerHTML = `<div class="mbox">${inner}<div class="mbar">${url ? `<a href="${url}" target="_blank" rel="noopener">buka di tab baru ↗</a>` : ''}<button data-mclose>Esc ✕</button></div></div>`;
  $('modal').classList.remove('hidden'); opAudio.pause();
}
function closeMedia() { if ($('modal').classList.contains('hidden')) return false; $('modal').innerHTML = ''; $('modal').classList.add('hidden'); return true; }
function closeUi(silent) {
  if (closeMedia()) return;
  if (!S.ui) return;
  ['panel', 'map', 'vn'].forEach((id) => $(id).classList.add('hidden'));
  S.ui = null; S.dlg = null; if (!silent) SFX.close();
}
document.addEventListener('click', (e) => {
  const md = e.target.closest('[data-media]'); if (md) { openMedia(md.dataset.kind, md.dataset.media, md.dataset.url); return; }
  if (e.target.id === 'modal' || e.target.closest('[data-mclose]')) { closeMedia(); return; }
  const go = e.target.closest('[data-go]'); if (go) { goStation(+go.dataset.go); return; }
  if (e.target.closest('[data-close]')) closeUi();
  const zt = e.target.closest('[data-zone]'); if (zt) { closeUi(true); S.x = ZONES[+zt.dataset.zone].x0 + 140; S.face = 1; flash(); }
  if (e.target.closest('#vn')) nextLine();
  const sh = e.target.closest('.shots');   // galeri screenshot: klik = gambar berikutnya
  if (sh) { const im = [...sh.querySelectorAll('img')], i = im.findIndex((x) => x.classList.contains('on')); im[i].classList.remove('on'); im[(i + 1) % im.length].classList.add('on'); }
});

/* ---------- UI: dialog visual novel ---------- */
const OYEN_WHO = { name: 'Kapten Oyen', tim: 'Penjaga Desa GODA', color: '#ff8a1f' };
function talk(npc) {
  S.ui = 'dialog'; S.dlg = { who: npc.who, lines: npc.lines, i: 0 }; S.keys = {};
  showLine(); SFX.soft();
}
function sayOyen(lines) { S.ui = 'dialog'; S.dlg = { who: 'oyen', lines, i: 0 }; showLine(); }
function showLine() {
  const d = S.dlg, p = d.who === 'oyen' ? OYEN_WHO : P.people[d.who];
  const src = d.who === 'oyen' ? (OY.portrait.src || OY.portrait.toDataURL()) : p.img;
  $('vn').innerHTML = `<img class="por" src="${src}" alt=""><div class="box" style="--c:${p.color}"><div class="nm">${esc(p.name)} <small>${esc(p.tim)}</small></div><div class="tx">${fmt(d.lines[d.i])}</div><div class="nx">${d.i < d.lines.length - 1 ? 'Enter ▶' : 'Enter ✕'}</div></div>`;
  $('vn').classList.remove('hidden');
}
function nextLine() {
  if (!S.dlg) return;
  if (++S.dlg.i >= S.dlg.lines.length) { closeUi(); return; }
  showLine(); SFX.blip();
}

/* ---------- UI: peta & tas gear ---------- */
function showMap() {
  S.ui = 'map'; S.keys = {};
  const zl = ZONES.map((z) => `<div class="mz"><button class="zt" data-zone="${z.id}" style="--z:${z.tint}">${z.id + 1}. ${esc(z.name)}</button>${z.stations.map((s) => `<button class="ms ${S.visited.has(s.no) ? 'ok' : ''}" data-go="${s.no}"><b>${String(s.no).padStart(2, '0')}</b> ${esc(s.title)}</button>`).join('')}</div>`).join('');
  const gear = P.gear.map((g) => `<div class="gi"><span class="ic">${g.icon}</span><div><b>${esc(g.n)}</b><small>${g.tim} · <i class="pr ${g.pr === 'Mendesak' ? 'ur' : g.pr === 'Tinggi' ? 'hi' : 'md'}">${g.pr}</i></small><small>Estimasi: <b>${esc(g.cost || '-')}</b></small></div><span class="lock">🔒 Menunggu ACC</span></div>`).join('');
  $('map').innerHTML = `<div class="ph" style="--z:#ff8a1f"><span class="no">☰</span><div class="tt"><small>Progres ${S.visited.size} / ${P.stations.length} stasiun</small><h2>Peta Jalan 2027 & Tas Gear</h2></div><button class="x" data-close>Esc ✕</button></div>
    <div class="pb mapb"><div class="mapl">${zl}</div><div class="gear"><h3>🎒 Tas Gear 2027</h3><p class="note">Alat & langganan yang diusulkan tim, dengan harga pasar Desember 2026. Terkunci sampai budget disetujui (keputusan #2).</p>${gear}</div></div>`;
  $('map').classList.remove('hidden'); SFX.open();
}

/* ---------- HUD ---------- */
function hideHud() { ['hud', 'keys'].forEach((id) => $(id).classList.add('hidden')); }
function updateHud() {
  const z = ZONES[Math.max(0, S.zone)];
  $('hudZone').innerHTML = `<b>${z.id + 1}</b> ${esc(z.name)} <small>${esc(z.sub)}</small>`;
  $('hudProg').innerHTML = `${S.visited.size}/${P.stations.length} <i style="--p:${S.visited.size / P.stations.length * 100}%"></i>`;
}

/* ---------- finale ---------- */
function startFinale() { closeUi(true); S.scene = 'finale'; S.finaleT = S.t; hideHud(); SFX.chord(); }
function drawFinale() {
  const u = S.t - S.finaleT;
  drawBackdrop(6, 0.5); dim(0.45, '10,6,20');
  for (let f = 0; f < 5; f++) {   // kembang api
    const t0 = (u * 0.7 + f * 0.37) % 2.2, fx = 120 + f * 180, fy = 90 + (f % 2) * 60;
    for (let i = 0; i < 18; i++) { const a = i / 18 * Math.PI * 2, r = easeOut(seg(t0, 0, 1.2)) * 70; ctx.globalAlpha = 1 - seg(t0, 0.6, 1.6); ctx.fillStyle = ['#ffcf4a', '#ff7a1a', '#7fe3ff', '#ff6fa8', '#7dff8a'][f]; ctx.fillRect(fx + Math.cos(a) * r, fy + Math.sin(a) * r + t0 * t0 * 12, 3, 3); }
  }
  ctx.globalAlpha = 1;
  const img = IMG.allteam;
  if (img) {
    const k = pop(u, 0.3, 0.6), pw = 150, ph = pw * img.height / img.width;
    ctx.save(); ctx.translate(W / 2, 150); ctx.rotate(-0.04); ctx.scale(k, k);
    ctx.fillStyle = '#fbf8f1'; ctx.fillRect(-pw / 2 - 8, -ph / 2 - 8, pw + 16, ph + 36); ctx.drawImage(img, -pw / 2, -ph / 2, pw, ph);
    ctx.fillStyle = '#2a1a10'; ctx.font = `700 15px ${HAND}`; ctx.textAlign = 'center'; ctx.fillText('2 Des 2026', 0, ph / 2 + 18); ctx.restore();
  }
  ORDER.forEach((key, i) => {   // 9 orang asli berjajar
    const st = sticker(key); if (!st) return;
    const k = easeOut(seg(u, 0.8 + i * 0.15, 1.3 + i * 0.15)), h = 150, w = st.width * h / st.height;
    const x = 60 + i * 84 + (i > 4 ? 0 : 0), y = H + 10 - k * 0 - (1 - k) * -200 - (i % 2) * 18;
    ctx.save(); ctx.globalAlpha = k; ctx.drawImage(st, x - w / 2 + 30, y - h, w, h); ctx.restore();
  });
  drawOyen27(OY.hero, 860, H - 10, 300, false, seg(u, 2, 2.6));
  scaled(pop(u, 2.2, 0.6), W / 2, 300, () => glowTxt('RAPI DULU, BARU NGEBUT', 0, 0, 46, '#ffcf4a', '#ff8a1f'));
  txt('Disusun dari brainstorming tim Creative Marketing · 2 Desember 2026', W / 2, 348, 17, '#fff', 'center', seg(u, 2.8, 3.2), HD, 600);
  txt('Desain · Content Creation · E-commerce', W / 2, 374, 15, '#ffe9c8', 'center', seg(u, 3.1, 3.5), HD, 600);
  if (u > 4) {   // ajakan quiz live
    scaled(1 + Math.sin(S.t * 4) * 0.04, W / 2, 66, () => glowTxt('Q · QUIZ LIVE: SCAN & MAIN!', 0, 0, 24, '#7fe3ff', '#2f7be5'));
    if (Math.floor(S.t * 2) % 2 === 0) txt('Enter = kembali ke peta jalan', W / 2, 30, 14, '#fff', 'center', 0.85, HD);
  }
}

/* ---------- alur ---------- */
function enterWorld() {
  S.scene = 'world'; stage.classList.add('hd'); $('title').classList.add('hidden');
  ['hud', 'keys'].forEach((id) => $(id).classList.remove('hidden'));
  S.x = 140; S.face = 1; S.zone = -1; updateHud();
  sayOyen(['Fiuh, sampai juga di 2027! Badanku jadi lebih tinggi, peralatanku juga lebih lengkap.',
    `Jalan ini isinya rencana tim tahun depan: ${P.stations.length} stasiun kristal, dan teman-teman tim yang bisa diajak ngobrol.`,
    'Tekan N buat lari ke stasiun berikutnya. Tab buat buka peta & tas gear. Yuk!']);
}
function update(dt) {
  S.t += dt;
  if (S.scene !== 'world') return;
  let vx = 0;
  if (!S.ui) {
    if (S.auto) {
      const dx = S.auto.x - S.x, sp = S.auto.fast ? 760 : 260;
      if (Math.abs(dx) < sp * dt + 1) { S.x = S.auto.x; S.face = 1; const o = S.auto.open; S.auto = null; if (o) openStation(o); }
      else vx = Math.sign(dx) * sp;
    } else if (S.keys.right || S.keys.left) vx = (S.keys.right ? 1 : 0) - (S.keys.left ? 1 : 0), vx *= 280;
  }
  S.moving = vx !== 0;
  if (S.moving) { S.x = clamp(S.x + vx * dt, 60, WORLD_W - 60); S.face = Math.sign(vx); S.walkT += dt; } else S.walkT = 0;
  if (S.x > WORLD_W - 150 && !S.auto) startFinale();
  const zi = zoneAt(S.x);
  if (zi !== S.zone) { S.zone = zi; S.banner = { z: zi, t0: S.t }; updateHud(); if (zi > 0) SFX.crystal(); }
}
function draw() {
  ctx.setTransform(K, 0, 0, K, 0, 0);
  if (S.scene === 'opening') drawOpening(openingTime());
  else if (S.scene === 'world') drawWorld();
  else if (S.scene === 'finale') drawFinale();
  else { village(470 + Math.sin(S.t * 0.15) * 120, 330, S.t); dim(0.55, '10,6,20'); }   // layar judul: masih desa pixel November
  const fa = 1 - seg(S.t - flashT, 0, 0.35); if (fa > 0) dim(fa, '255,255,255');
}

/* ---------- input ---------- */
const KEYMAP = { ArrowRight: 'right', d: 'right', D: 'right', ArrowLeft: 'left', a: 'left', A: 'left' };
addEventListener('keydown', (e) => {
  const k = e.key;
  if (k === 'Tab') e.preventDefault();
  if (k === 'f' || k === 'F') { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen?.(); return; }
  if (k === 'm' || k === 'M') { muted = !muted; opAudio.muted = muted; return; }
  if (S.scene === 'title') { if (k === 'Enter' || k === ' ') { $('title').classList.add('hidden'); startOpening(); } return; }
  if (S.scene === 'opening') { if (k === 'Enter' || k === 'Escape') finishOpening(); return; }
  if (S.scene === 'finale' && (k === 'q' || k === 'Q')) { openQuiz(); return; }
  if (S.scene === 'finale') { if (k === 'Enter' || k === 'Escape' || k === 'b' || k === 'B' || k === 'PageUp') { S.scene = 'world'; S.x = STX[P.stations.length] - 56; ['hud', 'keys'].forEach((id) => $(id).classList.remove('hidden')); } return; }
  if (!$('modal').classList.contains('hidden')) { if (k === 'Escape') closeMedia(); return; }   // video/TikTok terbuka
  if (S.ui === 'dialog') { if (k === 'Enter' || k === ' ' || k === 'e' || k === 'E') nextLine(); else if (k === 'Escape') closeUi(); return; }
  if (k === 'Escape') { closeUi(); return; }
  const next = k === 'n' || k === 'N' || k === 'PageDown' || (S.ui === 'panel' && k === 'ArrowRight');
  const prev = k === 'b' || k === 'B' || k === 'PageUp' || (S.ui === 'panel' && k === 'ArrowLeft');
  if (next) { goStation(S.ui === 'panel' ? S.cur + 1 : nextStationNo()); return; }
  if (prev) { goStation(S.ui === 'panel' ? S.cur - 1 : prevStationNo()); return; }
  if (k === 'Tab' || k === 't' || k === 'T') { if (S.ui === 'map') closeUi(); else { closeUi(true); showMap(); } return; }
  if (S.ui) return;
  if (KEYMAP[k]) { S.keys[KEYMAP[k]] = true; S.auto = null; }
  if (k === 'e' || k === 'E' || k === 'Enter' || k === ' ') interact();
});
addEventListener('keyup', (e) => { if (KEYMAP[e.key]) S.keys[KEYMAP[e.key]] = false; });
const nextStationNo = () => { const s = P.stations.find((x) => STX[x.no] - 56 > S.x + 5); return s ? s.no : P.stations.length + 1; };
const prevStationNo = () => { const l = P.stations.filter((x) => STX[x.no] - 56 < S.x - 5); return l.length ? l[l.length - 1].no : 1; };
// quiz live ala Kahoot (quiz/host.html dalam iframe; pemain ikut dari HP lewat QR)
function openQuiz() { const f = $('quiz'); if (!f.src) f.src = 'quiz/host.html'; f.classList.remove('hidden'); f.focus(); }
addEventListener('message', (e) => { if (e.data === 'quiz-close') { $('quiz').classList.add('hidden'); window.focus(); } });
cv.addEventListener('click', () => { if (S.scene === 'finale' && S.t - S.finaleT > 4) return openQuiz(); if (S.scene === 'title') { $('title').classList.add('hidden'); startOpening(); } else if (S.scene === 'world' && !S.ui) interact(); });

/* ---------- loop ---------- */
let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  update(dt); draw();
  requestAnimationFrame(frame);
}
(async function init() {
  try { await Promise.all([`16px ${PX}`, `800 16px ${HD}`, `700 16px ${HAND}`].map((f) => document.fonts.load(f))); } catch { /* offline: font cadangan */ }
  await loadAll();
  prepOyen27(); buildVillage();
  $('loading').classList.add('hidden'); $('title').classList.remove('hidden');
  requestAnimationFrame(frame);
  window.GQ27 = { S, P, ZONES, BEATS, STX, openStation, goStation, closeUi, showMap, startFinale, enterWorld, collectBlanks,   // untuk uji
    drawOpeningAt: (t) => { ctx.setTransform(K, 0, 0, K, 0, 0); drawOpening(t); }, tick: (n = 1) => { for (let i = 0; i < n; i++) update(1 / 60); draw(); } };
})();
