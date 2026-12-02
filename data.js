'use strict';
/* GOKS Quest 2027 — isi deck Plan 2027.
   Sumber: hasil brainstorming tim Creative Marketing, 2 Desember 2026.
   Tanda di teks: {{isi}} = Perlu diisi · {{cek}} = Perlu dicek · {{bahas}} = Perlu dibahas · {{konfirmasi}} = Perlu dikonfirmasi
   // cek = kalimat per orang dibagi dari catatan tim, tolong koreksi kalau kurang pas. */

window.PLAN = {
  judul: 'GOKS Quest 2027',
  tema: 'Rapi Dulu, Baru Ngebut',
  rapat: 'Rapat brainstorming Plan 2027 · 2 Desember 2026',

  /* ---------- orang asli ---------- */
  people: {
    zulhaj:   { name: 'Zulhaj',   tim: 'SPV Creative',     color: '#ff8a1f', img: 'assets/people/zulhaj.webp',   note: 'Q1 rapikan dulu!' },
    raihan:   { name: 'Raihan',   tim: 'Desain',           color: '#3d8fd6', img: 'assets/people/raihan.webp',   note: 'Brief kepanjangan, kayak ditulis AI' },
    awan:     { name: 'Awan',     tim: 'Desain',           color: '#3d8fd6', img: 'assets/people/awan.webp',     note: 'Request numpuk di satu orang' },
    felin:    { name: 'Felin',    tim: 'Content Creation', color: '#e0457b', img: 'assets/people/felin.webp',    note: 'Request mendadak terus' },
    rizky:    { name: 'Rizky',    tim: 'Content Creation', color: '#e0457b', img: 'assets/people/rizky.webp',    note: 'Kamera jamuran!' },
    chandra:  { name: 'Chandra',  tim: 'Content Creation', color: '#e0457b', img: 'assets/people/chandra.webp',  note: 'Reels penuh collab KOL' },
    shafa:    { name: 'Shafa',    tim: 'Content Creation', color: '#e0457b', img: 'assets/people/shafa.webp',    note: 'TVC + daily, mepet' },
    nanduy:   { name: 'Nanduy',   tim: 'E-commerce',       color: '#2fa56b', img: 'assets/people/nanduy.webp',   note: 'Rp3 M dari mana aja?' },
    siswanto: { name: 'Siswanto', tim: 'E-commerce',       color: '#2fa56b', img: 'assets/people/siswanto.webp', note: 'Komisi affiliate, pesanan nol' },
  },
  allTeam: 'assets/people/all-team.jpg',

  /* ---------- zona (urut kiri → kanan) ---------- */
  zones: [
    { id: 0, name: 'Gerbang 2027', sub: 'Gambaran besar', bg: 'bg0_gerbang', sky: ['#f7b36a', '#ffe2b8'], ground: '#7a9a4a', tint: '#ff8a1f', particles: 'motes',
      npcs: [{ who: 'zulhaj', lines: [   // cek
        'Selamat datang di 2027! Rencana ini bukan aku karang sendiri. Ini hasil rapat tim tanggal 2 Desember.',
        'Waktu catatan tiga tim dijejerin, ternyata masalahnya mirip semua. Jadi Q1 kita pakai buat beresin cara kerja dulu.',
        'Jalan terus ke kanan. Kalau mau cepat, tekan N buat langsung lompat ke stasiun berikutnya.',
      ] }] },
    { id: 1, name: 'Bengkel Desain', sub: 'Raihan · Awan', bg: 'bg1_desain', sky: ['#8fd0f0', '#e8f6ff'], ground: '#8a6a44', tint: '#3d8fd6', particles: 'motes',
      npcs: [
        { who: 'raihan', lines: [   // cek
          'Brief yang masuk sering kepanjangan, kerasa banget ditulis AI. Bacanya lama, intinya malah nggak ketemu.',
          'Makanya kita usul satu format brief aja. Maksimal satu halaman.',
        ] },
        { who: 'awan', lines: [   // cek
          'Request suka langsung masuk ke satu orang, jadi bebannya nggak rata.',
          'File aset juga berantakan. Nyari file lama bisa lama banget, hardisk juga udah penuh.',
        ] },
      ] },
    { id: 2, name: 'Studio Konten', sub: 'Felin · Rizky · Chandra · Shafa', bg: 'bg2_konten', sky: ['#f5a35c', '#ffd9a0'], ground: '#7b5a3c', tint: '#e0457b', particles: 'motes',
      npcs: [
        { who: 'felin', lines: [   // cek
          'Request mendadak tuh yang bikin rencana konten sering bubar.',
          'Tahun depan kita main di hook. Tiga detik pertama harus jelas, bahasanya kayak orang ngomong beneran.',
        ] },
        { who: 'rizky', lines: [   // cek
          'Sony A7III kita jamuran gara-gara nggak ada dry box. Gimbal juga belum punya.',
          'Aku pengen belajar AI buat editing, misalnya buat rough cut. Finishing-nya tetap manual.',
        ] },
        { who: 'chandra', lines: [   // cek
          'Reels Goda kepenuhan konten collab KOL. Konten buatan tim sendiri jadi tenggelam.',
          'Usulnya: collab ke akun Goda maksimal satu konten KOL per minggu. Sisanya tayang di akun KOL masing-masing.',
        ] },
        { who: 'shafa', lines: [   // cek
          'TVC dikerjain in-house sambil tetap pegang daily content. Waktunya mepet banget.',
          'Series Bokem juga butuh property dulu sebelum bisa jalan.',
        ] },
      ] },
    { id: 3, name: 'Pasar E-commerce', sub: 'Nanduy · Siswanto', bg: 'bg3_pasar', sky: ['#e07a5a', '#ffc58a'], ground: '#6e5038', tint: '#2fa56b', particles: 'lanterns',
      npcs: [
        { who: 'nanduy', lines: [   // cek
          'Target 2027 Rp3 M, naik sekitar 11% dari Rp2,7 M tahun ini.',
          'Biar nggak cuma bismillah, kita harus tahu tambahan Rp300 jutanya datang dari mana.',
        ] },
        { who: 'siswanto', lines: [   // cek
          'Di Shopee kita bayar komisi affiliate, tapi pesanan dari affiliate belum ada.',
          'Di TikTok, rating toko masih kecil dan toko sering ditutup pas lagi live.',
        ] },
      ] },
    { id: 4, name: 'Menara Satu Sistem', sub: 'Yang bisa digabung', bg: 'bg4_menara', sky: ['#3b4a8a', '#8fa6e0'], ground: '#5a5a6a', tint: '#7fe3ff', particles: 'fireflies', npcs: [] },
    { id: 5, name: 'Jalan Waktu 2027', sub: 'Prioritas & timeline', bg: 'bg5_waktu', sky: ['#9fd4c8', '#f4e9c8'], ground: '#7a8a4a', tint: '#ffcf4a', particles: 'leaves', npcs: [] },
    { id: 6, name: 'Gerbang Keputusan', sub: 'Butuh jawaban atasan', bg: 'bg6_gerbang_keputusan', sky: ['#1d1638', '#4a3a78'], ground: '#4a3e52', tint: '#ffcf4a', particles: 'sparks',
      npcs: [{ who: 'zulhaj', lines: [   // cek
        'Sampai sini rencananya udah jelas. Tinggal enam hal yang butuh keputusan atasan.',
        'Semua yang masih kosong juga aku kumpulin di sini, biar gampang dicek satu-satu.',
      ] }] },
  ],

  /* ---------- 25 stasiun ---------- */
  stations: [
    // ===== Z0 Gerbang 2027 =====
    { no: 1, zone: 0, title: 'Lima masalah yang muncul di semua tim', kicker: 'Gambaran besar',
      blocks: [
        { t: 'p', html: 'Catatan tiga tim disandingkan, dan kendalanya mirip. Masalah utama kita ada di <b>cara kerja</b>, bukan di ide.' },
        { t: 'table', head: ['#', 'Masalah', 'Muncul di', 'Contohnya'], rows: [
          ['1', '<b>Request masuk tanpa jalur</b>', 'Desain, Video', 'Kerjaan numpuk di satu orang, banyak yang mendadak'],
          ['2', '<b>Aset berantakan dan tidak siap</b>', 'Desain, Video, E-com', 'Foto produk dari China telat, file susah dicari, belum ada SOP'],
          ['3', '<b>Data tersebar di mana-mana</b>', 'Semua tim', 'Desain, video, dan e-com masing-masing minta dashboard sendiri'],
          ['4', '<b>Konten terasa "AI banget"</b>', 'Desain, Video', 'Brief kepanjangan, caption dan bahasa video generik'],
          ['5', '<b>Alat kerja kurang memadai</b>', 'Desain, Video', 'Hardisk penuh, kamera jamuran, belum ada gimbal'],
        ] },
        { t: 'callout', html: '<b>Artinya untuk 2027:</b> jangan langsung tancap gas bikin konten lebih banyak. Q1 dipakai merapikan sistem dulu, supaya Q2–Q4 produksi lebih cepat dan tim tidak kewalahan.' },
      ] },
    { no: 2, zone: 0, title: 'Satu aturan AI untuk semua tim', kicker: 'AI untuk tenaga, bukan untuk ide',
      blocks: [
        { t: 'p', html: 'Tim minta "pakai AI" sekaligus mengeluh "jangan terlalu AI". Dua-duanya bisa jalan bareng kalau aturannya jelas.' },
        { t: 'quote', text: 'AI dipakai untuk tenaga, bukan untuk ide.', by: 'Kesepakatan rapat' },
        { t: 'cols', cols: [
          { h: 'Boleh pakai AI', tone: 'good', items: ['Resize & variasi format', 'Upscale, hapus background', 'Rough cut video', 'Cari referensi'] },
          { h: 'Tetap dari kepala kita', tone: 'warm', items: ['Ide & konsep', 'Hook & copy', 'Arah visual', 'Keputusan akhir'] },
        ] },
      ] },
    { no: 3, zone: 0, title: 'Tema 2027: Rapi Dulu, Baru Ngebut', kicker: 'Urutan prioritas',
      blocks: [
        { t: 'season', items: [
          { q: 'Q1', n: 'Rapi', m: 'Jan–Mar', d: 'Sistem, aset, SOP, alat kerja', c: '#3d8fd6' },
          { q: 'Q2–Q3', n: 'Ngebut', m: 'Apr–Sep', d: 'Produksi rutin, series, affiliate, iklan', c: '#ff8a1f' },
          { q: 'Q4', n: 'Panen', m: 'Okt–Des', d: 'Puncak penjualan, kampanye akhir tahun, evaluasi', c: '#2fa56b' },
        ] },
        { t: 'p', html: 'Nama temanya boleh diganti. Yang penting urutannya disepakati: <b>rapikan dulu, baru ngebut</b>.' },
      ] },

    // ===== Z1 Bengkel Desain =====
    { no: 4, zone: 1, title: 'Kendala tim Desain', kicker: 'Raihan · Awan',
      blocks: [
        { t: 'list', items: [
          '<b>Brief susah dipakai.</b> Terasa ditulis AI, panjang, lama dibaca, intinya tidak ketemu.',
          '<b>Request tidak ada jalurnya.</b> Semua masuk ke satu orang, beban tidak merata.',
          '<b>Aset produk telat</b>, terutama foto dan 3D dari China. Desain sering menunggu aset.',
          '<b>File aset berantakan.</b> Lama mencari file yang pernah dipakai.',
          '<b>Belum punya foto model sendiri.</b> Masih pakai stok atau foto seadanya.',
          '<b>Belum ada langganan AI Pro</b> untuk desain.',
          '<b>Hardisk penuh</b>, perlu upgrade.',
        ] },
      ] },
    { no: 5, zone: 1, title: 'Benahi alur kerja & jalur aset', kicker: 'Rencana Desain A–B · Q1',
      blocks: [
        { t: 'check', items: [
          '<b>Satu format brief</b>, maksimal 1 halaman (Lampiran A)',
          '<b>Form request desain</b>: semua permintaan lewat satu pintu, lalu dibagi rata (Lampiran B)',
          '<b>SOP aset</b>: penamaan file, struktur folder, siapa yang upload (Lampiran C)',
        ] },
        { t: 'h', text: 'Aset produk siap sebelum dibutuhkan' },
        { t: 'table', head: ['Jarak ke launching', 'Jalur', 'Catatan'], rows: [
          ['± 1 bulan', '<b>Foto di China</b>', 'Pabrik/tim China kirim foto & 3D sesuai shot list dari kita'],
          ['± 3 bulan', '<b>Foto di sini</b>', 'Unit sampel dikirim, kita foto sendiri dengan kontrol penuh'],
        ] },
        { t: 'callout', tone: 'warn', html: 'Jalur ini cuma jalan kalau tim desain tahu jadwal produk baru sejak awal tahun. Roadmap produk 2027 dari manajemen {{isi}}' },
      ] },
    { no: 6, zone: 1, title: 'Bank foto sendiri & Key Visual per musim', kicker: 'Rencana Desain C–D',
      blocks: [
        { t: 'list', items: [
          'Sesi foto produk dan lifestyle dengan <b>model pilihan kita sendiri</b> (talent luar atau orang internal yang cocok).',
          'Target: stok foto per kategori produk yang bisa dipakai ulang untuk e-com, sosmed, dan materi dealer.',
        ] },
        { t: 'h', text: 'Kalender Key Visual (KV)' },
        { t: 'table', head: ['Musim', 'Waktu', 'Momen'], rows: [
          ['Awal tahun', 'Jan–Feb', 'Tahun baru, Imlek'],
          ['Ramadan & Lebaran', 'Feb–Mar', 'Ramadan 2027 jatuh sekitar awal Februari, jadi KV harus siap Januari. Tanggal pasti {{cek}}'],
          ['Mid-year', 'Jun–Jul', 'Liburan sekolah, tahun ajaran baru, 7.7 (KV disiapkan Mei)'],
          ['Kemerdekaan', 'Agustus', '17-an'],
          ['Akhir tahun', 'Sep–Des', '9.9, 10.10, 11.11, 12.12, Natal, tahun baru'],
        ] },
      ] },
    { no: 7, zone: 1, title: 'AI, dashboard & kebutuhan Desain', kicker: 'Rencana Desain E',
      blocks: [
        { t: 'list', items: [
          'Langganan <b>AI Pro</b> untuk desain.',
          'Pelajari integrasi AI dengan Adobe (MCP Adobe) untuk kerjaan berulang: resize multi-format, variasi banner.',
          '<b>Dashboard desain</b>: request yang jalan, yang selesai, dan link aset terbaru.',
        ] },
        { t: 'table', head: ['Item', 'Untuk apa', 'Prioritas', 'Biaya'], rows: [
          ['Upgrade hardisk / storage', 'File aset & project', '<span class="pr hi">Tinggi</span>', '{{isi}}'],
          ['Budget sesi foto + model', 'Bank foto sendiri', '<span class="pr hi">Tinggi</span>', '{{isi}}'],
          ['Langganan AI Pro (desain)', 'Efisiensi produksi', '<span class="pr md">Sedang</span>', '{{isi}}'],
        ] },
      ] },

    // ===== Z2 Studio Konten =====
    { no: 8, zone: 2, title: 'Empat pilar konten 2027', kicker: 'Felin · Rizky · Chandra · Shafa',
      blocks: [
        { t: 'pillars', items: [
          { n: 'Edukasi', d: 'Cara pakai, perawatan, mitos vs fakta kendaraan listrik, perbandingan', f: 'Bikin orang yakin beli', c: '#3d8fd6' },
          { n: 'Talent', d: 'Konten berwajah, karakter, keseharian pengguna', f: 'Bikin brand terasa dekat', c: '#e0457b' },
          { n: 'Event', d: 'Liputan launching, aktivasi, event dealer', f: 'Bukti brand aktif', c: '#ff8a1f' },
          { n: 'Series', d: 'Konten berseri seperti Bokem', f: 'Bikin orang balik lagi nonton', c: '#2fa56b' },
        ] },
      ] },
    { no: 9, zone: 2, title: 'Kendala tim Content Creation', kicker: 'Kondisi sekarang',
      blocks: [
        { t: 'list', items: [
          '<b>Banyak request mendadak</b>, rencana konten sering bubar.',
          '<b>Flow produksi belum matang</b>: ide → skrip → syuting → edit → approval belum punya alur.',
          '<b>Alat kurang.</b> Belum ada gimbal, dan <b>Sony A7III jamuran</b> karena tidak ada dry box.',
          '<b>Property series Bokem belum ada.</b>',
          '<b>Reels @godaindonesia kepenuhan collab KOL.</b> Konten tim sendiri tenggelam, dan konten KOL jadi terasa seperti iklan padahal kekuatannya justru natural (UGC).',
          '<b>TVC dikerjakan in-house sambil pegang daily content</b>, waktunya mepet.',
          'Tim merasa <b>perlu belajar AI</b> untuk editing.',
        ] },
      ] },
    { no: 10, zone: 2, title: 'Produksi rutin, Bokem & guideline editing', kicker: 'Rencana Konten A–C',
      blocks: [
        { t: 'h', text: 'A. Produksi rutin & konsisten' },
        { t: 'list', items: [
          'Target <b>15 video</b> langsung di TikTok. Per bulan atau per minggu? {{konfirmasi}}',
          'Pilar dan jadwal posting dijaga konsisten.',
          '<b>Main di hook</b>: 3 detik pertama harus jelas. Hook ditulis dulu sebelum syuting.',
          'Bahasa seperti orang ngomong beneran. Bukan bahasa iklan, bukan bahasa AI.',
        ] },
        { t: 'h', text: 'B. Series Bokem' },
        { t: 'list', items: ['Siapkan property yang dibutuhkan.', 'Konsep singkat, jumlah episode, jadwal tayang {{isi}}'] },
        { t: 'h', text: 'C. Guideline editing' },
        { t: 'list', items: [
          'Style editing dan look dibedakan per unit produk, supaya tiap seri punya karakter.',
          'Atur font, warna subtitle, gaya transisi, dan durasi ideal per platform.',
          'Eksplor angle videografi baru supaya tidak itu-itu saja.',
        ] },
      ] },
    { no: 11, zone: 2, title: 'Atur ulang kolaborasi KOL', kicker: 'Rencana Konten D',
      blocks: [
        { t: 'quote', text: 'Tidak semua konten KOL harus di-collab ke @godaindonesia.', by: 'Prinsip baru' },
        { t: 'table', head: ['', 'Aturan baru'], rows: [
          ['<b>Collab ke akun Goda</b>', 'Maksimal <b>1 konten KOL per minggu</b>, dipilih yang paling bagus'],
          ['<b>Sisanya</b>', 'Tayang di akun KOL masing-masing tanpa collab, cukup tag/mention Goda'],
          ['<b>Reels Goda</b>', 'Untuk konten buatan tim sendiri (4 pilar)'],
        ] },
        { t: 'cols', cols: [
          { h: 'Kenapa begini', tone: 'good', items: ['Konten KOL terasa natural, seperti UGC, bukan iklan titipan', 'KOL bebas main di niche dan gayanya sendiri', 'Feed Goda punya identitas, konten tim tidak tenggelam'] },
          { h: 'Yang perlu disiapkan', tone: 'warm', items: ['Kriteria "KOL terbaik minggu ini": views, engagement, cocok dengan pilar/kampanye', 'Perjanjian KOL diperbarui: collab bukan kewajiban default. Efek ke harga/deliverable {{cek}}', 'Kalender KOL disinkronkan dengan kalender konten internal', 'Siapa yang memilih konten KOL mingguan {{isi}}'] },
        ] },
      ] },
    { no: 12, zone: 2, title: 'TVC, AI, aset video & kebutuhan', kicker: 'Rencana Konten E–G',
      blocks: [
        { t: 'h', text: 'E. TVC punya jalur produksi sendiri' },
        { t: 'cols', cols: [
          { h: 'In-house', tone: 'warm', items: ['Timeline longgar, usulan minimal 6–8 minggu', 'Selama produksi, beban daily content dikurangi'] },
          { h: 'Vendor', tone: 'good', items: ['Tim pegang konsep dan supervisi', 'Eksekusi oleh production house'] },
        ] },
        { t: 'h', text: 'F–G. AI, tools & aset video' },
        { t: 'list', items: [
          'Langganan <b>Higgsfield</b> dan alokasikan waktu belajar.',
          'Coba <b>AI editing</b>: footage masuk → rough cut, finishing tetap manual.',
          '<b>Dashboard content</b>: jadwal, status produksi, performa per video.',
          '<b>SOP aset video</b>: footage mentah, B-roll, musik, template disimpan di mana dan dengan nama apa.',
          'Lengkapi bank B-roll produk supaya konten pendek tidak perlu syuting ulang.',
        ] },
        { t: 'table', head: ['Item', 'Untuk apa', 'Prioritas', 'Biaya'], rows: [
          ['Service Sony A7III + dry box', 'Selamatkan kamera, cegah jamur lagi', '<span class="pr ur">Mendesak</span>', '{{isi}}'],
          ['Gimbal kamera', 'Kualitas footage', '<span class="pr hi">Tinggi</span>', '{{isi}}'],
          ['Property series Bokem', 'Produksi series', '<span class="pr md">Sedang</span>', '{{isi}}'],
          ['Langganan Higgsfield', 'AI video', '<span class="pr md">Sedang</span>', '{{isi}}'],
        ] },
      ] },

    // ===== Z3 Pasar E-commerce =====
    { no: 13, zone: 3, title: 'Angka: dari Rp2,7 M ke Rp3 M', kicker: 'Nanduy · Siswanto',
      blocks: [
        { t: 'kpi', items: [['Omset 2026', 'Rp2,7 M', ''], ['Target 2027', 'Rp3 M', ''], ['Kenaikan', '± +11%', ''], ['Rata-rata / bulan', '± Rp250 jt', '']] },
        { t: 'p', html: 'Kenaikan 11% tergolong aman. Kalau affiliate, iklan luar Shopee, dan bundling benar-benar jalan, target bisa didorong lebih tinggi. Supaya target tidak cuma "bismillah", tambahan <b>Rp300 jt</b> harus jelas datang dari mana:' },
        { t: 'table', head: ['Sumber tambahan', 'Estimasi'], rows: [
          ['Affiliate yang benar-benar menghasilkan pesanan', '{{isi}}'],
          ['Bundling (contoh: helm Starship)', '{{isi}}'],
          ['Perbaikan konversi dari iklan', '{{isi}}'],
          ['Channel baru (WA / pembayaran offline)', '{{isi}}'],
        ] },
      ] },
    { no: 14, zone: 3, title: 'Kendala tim E-commerce', kicker: 'Harga · Platform · Operasional',
      blocks: [
        { t: 'cols3', cols: [
          { h: 'Harga & biaya', items: ['Potongan pajak marketplace kita yang tanggung, sepeda listrik lebih besar. Harga jadi tinggi, kalah saing. Struktur pajak & potongan dengan finance {{bahas}}', 'Shopee: bayar persentase affiliate, tapi pesanan dari affiliate belum ada'] },
          { h: 'Platform', items: ['Shopee cenderung memihak customer. Sengketa hampir selalu dimenangkan pembeli', 'TikTok: rating toko masih kecil, aturan ketat, toko sering ditutup saat live'] },
          { h: 'Operasional', items: ['Pembayaran untuk penjualan offline & WA masih terbatas', 'Data dashboard terpisah per platform', 'Rak display harus disediakan sendiri', 'Iklan TikTok menaikkan pengunjung tapi konversi rendah; iklan masih terlalu fokus di Shopee'] },
        ] },
      ] },
    { no: 15, zone: 3, title: 'Affiliate, visual toko & konversi', kicker: 'Rencana E-com A–C',
      blocks: [
        { t: 'h', text: 'A. Affiliate yang benar-benar jualan' },
        { t: 'list', items: [
          'Evaluasi affiliate Shopee: siapa yang aktif, siapa yang cuma terdaftar.',
          'Rekrut affiliate yang cocok dengan produk: komunitas sepeda, ojol, ibu-ibu antar-jemput anak.',
          'Kasih <b>materi siap pakai</b> (video & foto dari tim kreatif) supaya mereka gampang posting.',
        ] },
        { t: 'h', text: 'B. Visual toko lebih profesional' },
        { t: 'list', items: ['Foto produk, banner, dan infografis spesifikasi dari bank aset baru (nyambung ke tim Desain).', 'Halaman produk dilengkapi video pendek dari tim video.'] },
        { t: 'h', text: 'C. Naikkan konversi, jangan cuma traffic' },
        { t: 'check', items: [
          'Harga: kalah karena masalah pajak di atas?',
          'Halaman produk: sudah menjawab keraguan pembeli (garansi, servis, pengiriman)?',
          'Ulasan: rating toko TikTok dinaikkan dulu supaya orang percaya',
        ] },
      ] },
    { no: 16, zone: 3, title: 'Bundling, dashboard, Goda Care & channel WA', kicker: 'Rencana E-com D–G',
      blocks: [
        { t: 'list', items: [
          '<b>D. Helm Starship</b> masuk etalase, dijual satuan dan bundling dengan unit. Stok merchandise dirapikan dan masuk dashboard.',
          '<b>E. Dashboard e-commerce terintegrasi</b>: semua platform satu tampilan (omset, stok, iklan, pesanan affiliate) + <b>reminder stok menipis</b>.',
          '<b>F. Goda Care</b>: hotline resmi untuk pertanyaan, komplain, dan klaim garansi. Komplain yang beres sebelum jadi sengketa = risiko kalah banding di Shopee berkurang.',
          '<b>G. Channel offline & WA</b>: tambah metode pembayaran untuk transaksi lewat WA dan offline.',
        ] },
        { t: 'callout', tone: 'warn', html: 'Goda Care: siapa yang pegang, jam operasional, nomor/kanal {{bahas}}' },
      ] },

    // ===== Z4 Menara Satu Sistem =====
    { no: 17, zone: 4, title: 'Satu dashboard, bukan tiga', kicker: 'Dikembangkan dari Terminal Workdesk',
      blocks: [
        { t: 'p', html: 'Desain, video, dan e-com masing-masing minta dashboard. Lebih hemat kalau dikerjakan sekali: <b>satu sistem, tiga tab</b>.' },
        { t: 'tabs3', items: [
          { n: 'Desain', d: 'Request masuk, status, link aset terbaru', c: '#3d8fd6' },
          { n: 'Content', d: 'Kalender konten, status produksi, performa video', c: '#e0457b' },
          { n: 'E-commerce', d: 'Omset, stok, iklan, affiliate, reminder stok menipis', c: '#2fa56b' },
        ] },
        { t: 'p', html: 'Form request desain (Lampiran B) juga bisa langsung masuk ke tab Desain, jadi tidak perlu Google Form terpisah. Platform final {{isi}}' },
      ] },
    { no: 18, zone: 4, title: 'Satu bank aset & peta ketergantungan', kicker: 'Siapa menunggu siapa',
      blocks: [
        { t: 'p', html: 'Foto produk, 3D, footage, KV, dan template disimpan di <b>satu tempat dengan satu SOP</b>. Desain, video, e-com, dan dealer ambil dari sumber yang sama.' },
        { t: 'flow', steps: [
          { n: 'Roadmap produk 2027', s: 'manajemen' },
          { n: 'Jalur aset & KV', s: 'Desain' },
          { n: 'Bank aset', s: 'Desain + Video' },
          { n: 'Visual toko & materi affiliate', s: 'E-commerce' },
        ] },
        { t: 'flow', steps: [
          { n: 'Format brief + form request', s: 'semua peminta' },
          { n: 'Antrean rata', s: 'koordinator' },
          { n: 'Desain & video tepat waktu', s: 'Desain + Video' },
        ] },
        { t: 'callout', html: 'Dua rantai ini yang bikin Q1 penting: kalau ujung kirinya macet (roadmap belum ada, brief belum rapi), semua tim di kanannya ikut menunggu.' },
      ] },

    // ===== Z5 Jalan Waktu =====
    { no: 19, zone: 5, title: 'Q1 · Jan–Mar · Rapi', kicker: 'Musim hujan: beres-beres',
      blocks: [
        { t: 'check', items: [
          '<b>KV Lebaran</b> siap di Januari (Ramadan mulai sekitar awal Februari)',
          'Format brief & form request desain mulai dipakai',
          'SOP aset + rapikan folder lama',
          'Service kamera, beli dry box, gimbal, upgrade hardisk',
          'Minta roadmap produk 2027, lalu jadwalkan foto produk',
          'Bahas masalah pajak marketplace dengan finance',
        ] },
      ] },
    { no: 20, zone: 5, title: 'Q2 · Apr–Jun · Ngebut', kicker: 'Musim panas: produksi jalan',
      blocks: [
        { t: 'check', items: [
          'Sesi foto model, bank foto mulai terisi',
          'Series Bokem tayang',
          'Program affiliate baru jalan',
          'Dashboard versi pertama (3 tab)',
          'Goda Care dibuka',
          'KV mid-year disiapkan (tayang Jun–Jul)',
        ] },
      ] },
    { no: 21, zone: 5, title: 'Q3 · Jul–Sep · Ngebut', kicker: 'Masih ngebut, mulai ngintip panen',
      blocks: [
        { t: 'check', items: [
          'KV mid-year & 17-an tayang',
          'Iklan di luar Shopee',
          'Bundling helm Starship',
          'Kampanye 9.9 + KV akhir tahun mulai',
          '<b>Evaluasi tengah tahun</b>: target omset aman atau tidak?',
        ] },
      ] },
    { no: 22, zone: 5, title: 'Q4 · Okt–Des · Panen', kicker: 'Musim panen',
      blocks: [
        { t: 'check', items: [
          'Kampanye 10.10, 11.11, 12.12',
          'Natal & tahun baru',
          'TVC (kalau diputuskan produksi)',
          'Evaluasi tahunan & bahan plan 2028',
        ] },
      ] },

    // ===== Z6 Gerbang Keputusan =====
    { no: 23, zone: 6, title: 'Enam keputusan untuk atasan', kicker: 'Perlu dijawab sebelum plan dikunci', special: 'decisions',
      blocks: [
        { t: 'decisions', items: [
          { n: 'Roadmap produk 2027', q: 'Produk apa saja yang launching dan kapan?', why: 'Tanpa ini jalur aset (1 bulan / 3 bulan) dan KV tidak bisa dijadwalkan.', go: 5 },
          { n: 'TVC: in-house atau vendor?', q: 'In-house butuh 6–8 minggu dan beban daily dikurangi. Vendor: tim pegang konsep + supervisi.', why: 'Menentukan beban tim konten di Q4.', go: 12 },
          { n: 'Pajak marketplace', q: 'Ada cara mengatur harga atau struktur penjualan supaya tidak kalah saing?', why: 'Harga tinggi bisa jadi penyebab konversi rendah.', go: 14 },
          { n: 'Budget alat & langganan', q: 'Mana yang disetujui? (lihat Tas Gear, tombol Tab)', why: 'Kamera jamuran statusnya mendesak.', go: 12 },
          { n: 'Target omset Rp3 M', q: 'Sudah final, atau didorong lebih tinggi kalau affiliate & iklan disetujui?', why: 'Pecahan tambahan Rp300 jt masih kosong.', go: 13 },
          { n: 'Goda Care', q: 'Di bawah tim siapa?', why: 'Hotline ini yang menahan komplain sebelum jadi sengketa Shopee.', go: 16 },
        ] },
      ] },
    { no: 24, zone: 6, title: 'Yang masih kosong', kicker: 'Belum ada datanya, sengaja tidak dikarang', special: 'blanks',
      blocks: [{ t: 'blanks' }] },
    { no: 25, zone: 6, title: 'Lampiran: format brief, form request, SOP aset', kicker: 'Tiga gulungan', special: 'lampiran',
      blocks: [
        { t: 'scrolls', items: [
          { n: 'A · Format Brief', pre: 'BRIEF: [Nama project]\nDari: [Nama / divisi]      Deadline: [tanggal]\n\n1. BUAT APA?      (1 kalimat)\n2. UNTUK SIAPA?   (siapa yang lihat)\n3. PESAN UTAMA    (1 kalimat yang harus nempel)\n4. WAJIB ADA      produk · harga/promo · logo/info lain\n5. FORMAT & UKURAN (contoh: A4 cetak + 1080x1350 IG)\n6. REFERENSI      (opsional, maks. 3)', note: 'Maksimal 1 halaman. Tulis pakai kata-kata sendiri. Kalau pesan utama tidak bisa ditulis dalam satu kalimat, brief belum siap dikirim.' },
          { n: 'B · Form Request Desain', rows: [
            ['Nama peminta', ''], ['Divisi', 'Marketing / Sales / Dealer / E-com / Lainnya'], ['Jenis', 'Poster / Feed / Story / Banner e-com / Video / Cetak / Lainnya'],
            ['Tanggal request · Deadline', ''], ['Urgensi', 'Normal (min. 5 hari kerja) / Mendesak (2–4 hari, alasan wajib)'], ['Brief', 'Format Lampiran A'],
            ['Aset dari peminta', 'Link foto / logo / data'], ['PIC desainer', 'diisi koordinator'], ['Status', 'Masuk / Dikerjakan / Revisi / Selesai'],
          ], note: 'Semua request wajib lewat form; chat pribadi tidak diproses. Revisi maks. 2 kali, revisi ke-3 = request baru. "Mendesak" tanpa alasan masuk antrean normal. Koordinator & platform form {{isi}}' },
          { n: 'C · SOP Aset', pre: 'GODA_ASSET/\n├── 01_PRODUK/[Seri]/[Unit]/  FOTO_STUDIO · FOTO_LIFESTYLE · 3D\n├── 02_KV/2027_[Musim]/\n├── 03_VIDEO/  FOOTAGE_MENTAH · BROLL · FINAL\n├── 04_TEMPLATE/\n└── 05_LOGO_BRAND/\n\n[TANGGAL]_[PRODUK]_[JENIS]_[VERSI]\n20270115_GALACTIC-X_FEED-PROMO_V2.psd', note: 'File final diupload maks. H+1 setelah approve. File tidak dipakai jangan dihapus, pindah ke ARSIP. Tiap bulan satu orang bergiliran cek kerapihan folder.' },
        ] },
      ] },
  ],

  /* ---------- tas gear (kebutuhan alat & langganan) ---------- */
  gear: [
    { n: 'Service A7III + dry box', tim: 'Content', pr: 'Mendesak', icon: '📷' },
    { n: 'Upgrade hardisk', tim: 'Desain', pr: 'Tinggi', icon: '💾' },
    { n: 'Sesi foto + model', tim: 'Desain', pr: 'Tinggi', icon: '📸' },
    { n: 'Gimbal kamera', tim: 'Content', pr: 'Tinggi', icon: '🎥' },
    { n: 'Langganan AI Pro', tim: 'Desain', pr: 'Sedang', icon: '✨' },
    { n: 'Langganan Higgsfield', tim: 'Content', pr: 'Sedang', icon: '🎬' },
    { n: 'Property Bokem', tim: 'Content', pr: 'Sedang', icon: '🎭' },
  ],
};
