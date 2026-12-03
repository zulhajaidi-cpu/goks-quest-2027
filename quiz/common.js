// Quiz live GOKS: konfigurasi Supabase (kunci publishable: memang untuk browser, semua tulis lewat fungsi server) + avatar kucing.
const SB_URL = 'https://zccruvpaghvelfconvqa.supabase.co';
const SB_KEY = 'sb_publishable_2c5A-9012e9jcsYz_67ZFA_hdZrgzdG';
const JOIN_URL = 'https://zulhajaidi-cpu.github.io/goks-quest-2027/quiz/';
const sb = window.supabase.createClient(SB_URL, SB_KEY);
const $ = (s) => document.querySelector(s);
const esc = (t) => String(t ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const rpc = async (fn, args) => { const { data, error } = await sb.rpc(fn, args); if (error) throw new Error(error.message); return data; };

// 4 pilihan ala Kahoot: warna + bentuk
const OPT = [
  { c: '#e8414e', s: '<polygon points="12,2 22,20 2,20"/>' },
  { c: '#2f7be5', s: '<polygon points="12,1 23,12 12,23 1,12"/>' },
  { c: '#e9a813', s: '<circle cx="12" cy="12" r="10"/>' },
  { c: '#2fa56b', s: '<rect x="3" y="3" width="18" height="18" rx="2"/>' },
];
const shape = (i, size = 24) => `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="#fff">${OPT[i].s}</svg>`;

// 12 kucing: b = bulu, s = corak, pat = pola, eye = mata
const CATS = [
  { n: 'Oyen', b: '#f39a3a', s: '#c4621a', pat: 'stripe' }, { n: 'Abu', b: '#a3abb5', s: '#6b737c', pat: 'stripe' },
  { n: 'Item', b: '#2c2b33', s: '#2c2b33', eye: '#f4d03f' }, { n: 'Mochi', b: '#f7f3ea', s: '#e5dece' },
  { n: 'Calico', b: '#f7f3ea', s: '#f39a3a', s2: '#2c2b33', pat: 'calico' }, { n: 'Siam', b: '#efe3cc', s: '#5a4031', pat: 'mask', eye: '#4aa3df' },
  { n: 'Krem', b: '#f2d5a8', s: '#d6a868', pat: 'stripe' }, { n: 'Coklat', b: '#8a5a3b', s: '#5b3722', pat: 'stripe' },
  { n: 'Kelabu', b: '#7f90a5', s: '#7f90a5', eye: '#86d36b' }, { n: 'Jeruk', b: '#f39a3a', s: '#fffaf0', pat: 'bib' },
  { n: 'Tuxedo', b: '#2c2b33', s: '#fffaf0', pat: 'bib', eye: '#9be15d' }, { n: 'Loreng', b: '#cbc3b3', s: '#4a4a52', pat: 'stripe' },
];
function catSVG(i, size = 64) {
  const c = CATS[i % CATS.length], eye = c.eye || '#3a2a1a', dark = c.b === '#2c2b33';
  const pat = {
    stripe: `<path d="M50 24v12M40 26l3 10M60 26l-3 10" stroke="${c.s}" stroke-width="4" stroke-linecap="round"/><path d="M14 58h10M14 66h9M86 58H76M86 66h-9" stroke="${c.s}" stroke-width="3.5" stroke-linecap="round"/>`,
    calico: `<g clip-path="url(#ch)"><circle cx="30" cy="34" r="16" fill="${c.s}"/><circle cx="74" cy="44" r="13" fill="${c.s2}"/><circle cx="76" cy="80" r="9" fill="${c.s}"/></g>`,
    mask: `<ellipse cx="50" cy="66" rx="20" ry="16" fill="${c.s}" opacity=".85"/>`,
    bib: `<ellipse cx="50" cy="74" rx="22" ry="17" fill="${c.s}"/><path d="M50 30l-7 22h14z" fill="${c.s}"/>`,
  }[c.pat] || '';
  return `<svg viewBox="0 0 100 100" width="${size}" height="${size}" class="cat" aria-label="kucing ${c.n}">
    <defs><clipPath id="ch"><ellipse cx="50" cy="58" rx="38" ry="33"/></clipPath></defs>
    <polygon points="16,46 22,8 46,28" fill="${c.b}"/><polygon points="84,46 78,8 54,28" fill="${c.pat === 'calico' ? c.s2 : c.b}"/>
    <polygon points="22,38 25,17 39,29" fill="#f7a7b8"/><polygon points="78,38 75,17 61,29" fill="#f7a7b8"/>
    <ellipse cx="50" cy="58" rx="38" ry="33" fill="${c.b}"/>${pat}
    <ellipse cx="36" cy="56" rx="6" ry="7.5" fill="${eye}"/><ellipse cx="64" cy="56" rx="6" ry="7.5" fill="${eye}"/>
    <ellipse cx="36" cy="57" rx="2.6" ry="5.5" fill="#111"/><ellipse cx="64" cy="57" rx="2.6" ry="5.5" fill="#111"/>
    <circle cx="38" cy="53" r="1.8" fill="#fff"/><circle cx="66" cy="53" r="1.8" fill="#fff"/>
    <path d="M46 68h8l-4 4z" fill="#f08aa0"/><path d="M50 72q-4 6-9 3M50 72q4 6 9 3" stroke="${dark ? '#bbb' : '#3a2a1a'}" stroke-width="2" fill="none" stroke-linecap="round"/>
    <path d="M30 70l-18-3M30 74l-17 3M70 70l18-3M70 74l17 3" stroke="${dark ? '#ccc' : '#5a4a3a'}" stroke-width="1.4" stroke-linecap="round"/>
    <ellipse cx="27" cy="68" rx="5" ry="3" fill="#ff8fa3" opacity=".35"/><ellipse cx="73" cy="68" rx="5" ry="3" fill="#ff8fa3" opacity=".35"/></svg>`;
}
