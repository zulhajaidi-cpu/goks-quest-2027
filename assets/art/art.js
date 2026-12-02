// Daftar art yang sudah ada di folder ini (hasil Gemini, diolah: hijau dihapus, dipotong, dikompres).
window.ART = {
  oyen27_idle: 'oyen27_idle.webp', oyen27_walk_a: 'oyen27_walk_a.webp', oyen27_hero: 'oyen27_hero.webp',
  oyen27_portrait: 'oyen27_portrait.webp', oyen27_walk_strip: 'oyen27_walk_strip.webp',
  keyart: 'keyart.webp', fg_siluet: 'fg_siluet.webp',
  bg0_gerbang: 'bg0_gerbang.webp', bg1_desain: 'bg1_desain.webp', bg2_konten: 'bg2_konten.webp', bg3_pasar: 'bg3_pasar.webp',
  bg4_menara: 'bg4_menara.webp', bg5_waktu: 'bg5_waktu.webp', bg6_gerbang_keputusan: 'bg6_gerbang_keputusan.webp',
};
// garis atas pita tanah gelap tiap backdrop (fraksi tinggi gambar) + data strip animasi jalan (dari video Veo)
window.ART_META = {
  ground: { bg0_gerbang: 0.9159, bg1_desain: 0.9159, bg2_konten: 0.8906, bg3_pasar: 0.8795, bg4_menara: 0.8601, bg5_waktu: 0.8876, bg6_gerbang_keputusan: 0.878 },
  walk: { frames: 21, fps: 15, anchorX: 0.621 },
};
