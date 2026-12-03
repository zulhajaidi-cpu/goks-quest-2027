'use strict';
/* GOKS Quest 2027 — isi deck Plan Creative Marketing GODA 2027.
   Sumber: brainstorming tim 2 Des 2026, GODA E-commerce Dashboard, dan riset publik (sumber di catatan kaki tiap panel).
   Tanda: {{isi}} Perlu diisi · {{cek}} Perlu dicek · {{bahas}} Perlu dibahas · {{konfirmasi}} Perlu dikonfirmasi
   Angka berlabel "usulan" atau "asumsi" = hitungan kami, bukan data resmi. // cek = kalimat per orang, mohon dikoreksi. */

window.PLAN = {
  judul: 'GOKS Quest 2027',
  tema: 'Rapi Dulu, Baru Ngebut',
  rapat: 'Rapat brainstorming Plan 2027 · 2 Desember 2026',

  /* ---------- orang asli ---------- */
  people: {
    zulhaj:   { name: 'Zulhaj',   tim: 'SPV Creative',     color: '#ff8a1f', img: 'assets/people/zulhaj.webp',   note: 'AI jadi asisten tim, bukan sebaliknya' },
    raihan:   { name: 'Raihan',   tim: 'Desain',           color: '#3d8fd6', img: 'assets/people/raihan.webp',   note: 'Brief 1 halaman, 1 pesan utama' },
    awan:     { name: 'Awan',     tim: 'Desain',           color: '#3d8fd6', img: 'assets/people/awan.webp',     note: 'Bank aset yang ketemu dalam detik' },
    felin:    { name: 'Felin',    tim: 'Content Creation', color: '#e0457b', img: 'assets/people/felin.webp',    note: 'Menang di 3 detik pertama' },
    rizky:    { name: 'Rizky',    tim: 'Content Creation', color: '#e0457b', img: 'assets/people/rizky.webp',    note: 'AI rough cut, kita finishing' },
    chandra:  { name: 'Chandra',  tim: 'Content Creation', color: '#e0457b', img: 'assets/people/chandra.webp',  note: 'KOL natural, bukan iklan titipan' },
    shafa:    { name: 'Shafa',    tim: 'Content Creation', color: '#e0457b', img: 'assets/people/shafa.webp',    note: 'Bokem Beraksi jadi karakter GODA!' },
    nanduy:   { name: 'Nanduy',   tim: 'E-commerce',       color: '#2fa56b', img: 'assets/people/nanduy.webp',   note: 'Rp3 M, jelas sumbernya' },
    siswanto: { name: 'Siswanto', tim: 'E-commerce',       color: '#2fa56b', img: 'assets/people/siswanto.webp', note: 'Affiliate yang beneran jualan' },
  },
  allTeam: 'assets/people/all-team.jpg',

  /* ---------- zona (urut kiri → kanan) ---------- */
  zones: [
    { id: 0, name: 'Titik Berangkat', sub: '2026 dan arah 2027', bg: 'bg0_gerbang', sky: ['#f7b36a', '#ffe2b8'], ground: '#7a9a4a', tint: '#ff8a1f', particles: 'motes',
      npcs: [{ who: 'zulhaj', lines: [   // cek
        'Selamat datang di Plan 2027. Semua yang ada di jalan ini lahir dari rapat tim tanggal 2 Desember.',
        '2026 membuktikan produk kita dicari. 2027 kita buktikan tim ini bisa bergerak lebih cepat dari pasar.',
        'Tekan N untuk lompat ke stasiun berikutnya, Tab untuk melihat peta.',
      ] }] },
    { id: 1, name: 'Creative OS', sub: 'GOKS Workdesk + kokpit AI', bg: 'bg4_menara', sky: ['#3b4a8a', '#8fa6e0'], ground: '#5a5a6a', tint: '#7fe3ff', particles: 'fireflies', npcs: [] },
    { id: 2, name: 'Studio Desain', sub: 'Raihan · Awan', bg: 'bg1_desain', sky: ['#8fd0f0', '#e8f6ff'], ground: '#8a6a44', tint: '#3d8fd6', particles: 'motes',
      npcs: [
        { who: 'raihan', lines: [   // cek
          'Brief yang baik itu satu halaman dan satu pesan utama. Merapikannya biar dibantu AI.',
          'Dengan form request, semua permintaan masuk lewat satu pintu dan antreannya jadi adil.',
        ] },
        { who: 'awan', lines: [   // cek
          'Bayangkan ketik "GD 003 hijau lifestyle", lalu semua fotonya muncul dalam hitungan detik.',
          'Itu target bank aset kita tahun depan. Tidak ada lagi cari file berjam-jam.',
        ] },
      ] },
    { id: 3, name: 'Studio Konten', sub: 'Felin · Rizky · Chandra · Shafa', bg: 'bg2_konten', sky: ['#f5a35c', '#ffd9a0'], ground: '#7b5a3c', tint: '#e0457b', particles: 'motes',
      npcs: [
        { who: 'felin', lines: [   // cek
          'Tiga detik pertama menentukan semuanya. Hook ditulis dulu, baru syuting.',
          'Radar tren membantu kita tahu apa yang ramai hari ini, bukan minggu lalu.',
        ] },
        { who: 'rizky', lines: [   // cek
          'AI menyusun rough cut, kita yang memberi rasa di finishing.',
          'Dengan kamera yang sehat dan gimbal, kualitas gambar kita naik kelas.',
        ] },
        { who: 'chandra', lines: [   // cek
          'Konten KOL paling kuat justru saat terasa natural di akun mereka sendiri.',
          'Feed GODA kita jadikan rumah untuk konten tim: konsisten dan punya identitas.',
        ] },
        { who: 'shafa', lines: [   // cek
          'Bokem itu bocah kompleks yang hobi roasting. Karakter yang kuat bikin GODA gampang diingat.',
          'Satu episode cukup satu situasi sehari-hari: antre bensin, kunci hilang, belanjaan nggak muat.',
        ] },
      ] },
    { id: 4, name: 'Pasar Digital', sub: 'Nanduy · Siswanto', bg: 'bg3_pasar', sky: ['#e07a5a', '#ffc58a'], ground: '#6e5038', tint: '#2fa56b', particles: 'lanterns',
      npcs: [
        { who: 'nanduy', lines: [   // cek
          'Rp3 M itu batas bawah. Dengan affiliate dan konversi yang lebih baik, Rp3,5 M realistis.',
          'Setiap rupiah tambahan sudah kita petakan sumbernya.',
        ] },
        { who: 'siswanto', lines: [   // cek
          'Affiliate yang kita cari bukan yang banyak, tapi yang beneran jualan: komunitas, ojol, keluarga muda.',
          'Komplain yang selesai di Goda Care tidak akan sampai jadi sengketa.',
        ] },
      ] },
    { id: 5, name: 'Jalan Waktu 2027', sub: 'Roadmap per kuartal', bg: 'bg5_waktu', sky: ['#9fd4c8', '#f4e9c8'], ground: '#7a8a4a', tint: '#ffcf4a', particles: 'leaves', npcs: [] },
    { id: 6, name: 'Gerbang Keputusan', sub: 'Investasi & persetujuan', bg: 'bg6_gerbang_keputusan', sky: ['#1d1638', '#4a3a78'], ground: '#4a3e52', tint: '#ffcf4a', particles: 'sparks',
      npcs: [{ who: 'zulhaj', lines: [   // cek
        'Rencananya sudah lengkap. Sekarang tinggal beberapa keputusan untuk mulai bergerak.',
        'Investasi alatnya kira-kira setara laba bersih e-commerce satu bulan.',
      ] }] },
  ],

  /* ---------- 23 stasiun ---------- */
  stations: [
    // ===== Z0 Titik Berangkat =====
    { no: 1, zone: 0, title: 'Fondasinya sudah ada', kicker: 'Rapor 2026',
      blocks: [
        { t: 'kpi', items: [['Omzet marketplace 2026', '± Rp2,7 M'], ['November 2026', '166% target'], ['Project per bulan', '14'], ['Data per order', 'Live']] },
        { t: 'p', html: 'Kita masuk 2027 dengan produk yang dicari, tim yang solid, dan data yang mulai terbaca per order. Pertanyaannya bukan lagi <b>bisa atau tidak</b>, tapi <b>seberapa cepat dan seberapa besar</b>.' },
        { t: 'callout', html: '<b>Konteks pasar:</b> penjualan motor listrik 2025 turun 28,6% (55.059 unit) karena pembeli menunggu kepastian subsidi Rp5 jt/unit. Sepeda listrik justru tumbuh sebagai alternatif. Ini momentum untuk GODA.' },
        { t: 'src', text: 'AISMOLI/Kemenhub via detikOto (awal 2026) · Katadata (Agu 2026)' },
      ] },
    { no: 2, zone: 0, title: 'Satu akar, lima gejala', kicker: 'Hasil brainstorming 2 Des',
      blocks: [
        { t: 'p', html: 'Catatan tiga tim menunjukkan pola yang sama. Idenya banyak, tapi <b>sistem kerjanya belum dirancang untuk skala</b>.' },
        { t: 'table', head: ['Gejala', 'Dampak ke bisnis'], rows: [
          ['Request masuk tanpa jalur', 'Desain menumpuk di satu orang, materi kampanye telat'],
          ['Aset tercecer, foto produk telat', 'Listing & iklan tayang dengan visual seadanya'],
          ['Data di banyak tempat', 'Keputusan diambil dari perasaan, bukan angka'],
          ['Konten terasa generik', 'Engagement turun, brand mudah dilupakan'],
          ['Alat tertinggal', 'Kualitas produksi tidak setara ambisi'],
        ] },
        { t: 'callout', html: 'Jawabannya bukan menambah orang, tapi <b>membangun sistem yang bekerja untuk tim</b>.' },
      ] },
    { no: 3, zone: 0, title: 'AI jadi asisten, tim jadi pionir', kicker: 'Visi 2027',
      blocks: [
        { t: 'quote', text: 'AI mengerjakan yang berulang. Tim fokus pada ide, rasa, dan keputusan.', by: 'Prinsip kerja Creative Marketing 2027' },
        { t: 'pillars', items: [
          { n: 'Creative OS', d: 'GOKS Workdesk + kokpit AI untuk tiap tim', f: 'Kerja lebih rapi', c: '#7fe3ff' },
          { n: 'Trend Pioneer', d: 'Brand sepeda listrik pertama yang masuk tren umum dalam 24 jam', f: 'Lebih cepat dari pasar', c: '#e0457b' },
          { n: 'Commerce Engine', d: 'Affiliate, konversi, dan harga yang sehat', f: 'Omzet & margin naik', c: '#2fa56b' },
        ] },
        { t: 'kpi', items: [['North Star · omzet', 'Rp3–3,5 M'], ['Request → desain jadi', '≤ 3 hari kerja'], ['Konten tren', '1 / minggu'], ['Konversi Shopee', '0,30%+']] },
      ] },

    // ===== Z1 Creative OS =====
    { no: 4, zone: 1, title: 'Satu Workdesk, tiga kokpit AI', kicker: 'Ide utama 2027',
      blocks: [
        { t: 'p', html: 'GOKS Workdesk sudah dipakai harian untuk task, approval, dan KPI. Tahun depan, tiap tim mendapat <b>kokpit sendiri</b> dengan asisten AI yang membaca data, merangkum, dan memberi saran.' },
        { t: 'tabs3', items: [
          { n: 'Desain', d: 'Form request + brief AI, antrean adil, radar tren visual, bank aset pintar', c: '#3d8fd6' },
          { n: 'Konten', d: 'Rekap performa, kalender, radar tren viral, generator hook', c: '#e0457b' },
          { n: 'Commerce', d: 'Laba per order, funnel, pantauan harga, temuan otomatis', c: '#2fa56b' },
        ] },
        { t: 'flow', steps: [{ n: 'Data masuk', s: 'order, konten, request' }, { n: 'AI merangkum', s: 'pola & temuan' }, { n: 'Tim memutuskan', s: 'ide & eksekusi' }, { n: 'Hasil tercatat', s: 'jadi pelajaran' }] },
        { t: 'buttons', items: [{ text: 'Simulasi Kokpit Desain', url: 'https://zulhajaidi-cpu.github.io/goks-kokpit-2027/desain/' }, { text: 'Simulasi Kokpit Konten', url: 'https://zulhajaidi-cpu.github.io/goks-kokpit-2027/konten/' }] },
      ] },
    { no: 5, zone: 1, title: 'Bukti: kokpit Commerce sudah jalan', kicker: 'Bukan konsep, sudah live', il: false,
      blocks: [
        { t: 'shots', items: ['assets/ilustrasi/dash-ringkasan.webp', 'assets/ilustrasi/dash-strategi.webp', 'assets/ilustrasi/dash-traffic.webp', 'assets/ilustrasi/dash-laporan.webp', 'assets/ilustrasi/dash-srp.webp'] },
        { t: 'kpi', items: [['Seller dipantau', '102'], ['Temuan otomatis', '10 / minggu'], ['Laba', 'per order'], ['Laporan tim', 'otomatis']] },
        { t: 'p', html: 'GODA E-commerce Dashboard menghitung laba bersih per order, membaca funnel per platform, memantau harga 102 seller, lalu menulis temuan dan tindakannya sendiri. <b>Pola yang sama kita duplikasi ke tim Desain dan Konten.</b>' },
        { t: 'buttons', items: [{ text: '▶ Video demo 30 detik', video: 'assets/video/dashboard-demo.mp4' }, { text: 'Buka dashboard', url: 'https://goda-ecommerce-dashboard.vercel.app' }] },
      ] },
    { no: 6, zone: 1, title: 'Aturan main AI', kicker: 'AI untuk tenaga, manusia untuk rasa',
      blocks: [
        { t: 'cols', cols: [
          { h: 'AI mengerjakan', tone: 'good', items: ['Merangkum data & laporan', 'Resize, variasi format, hapus background', 'Rough cut video & subtitle', 'Riset tren & referensi', 'Draf brief dan opsi hook'] },
          { h: 'Tim memutuskan', tone: 'warm', items: ['Ide, konsep, dan cerita', 'Hook & copy final', 'Arah visual & rasa brand', 'Prioritas & persetujuan', 'Semua yang tayang atas nama GODA'] },
        ] },
        { t: 'callout', html: '<b>Data pelanggan tidak dikirim ke AI.</b> Yang dianalisis hanya angka agregat, seperti yang sudah diterapkan di dashboard e-commerce.' },
      ] },

    // ===== Z2 Studio Desain =====
    { no: 7, zone: 2, title: 'Kokpit Desain', kicker: 'Raihan · Awan',
      blocks: [
        { t: 'list', items: [
          '<b>Form request + brief AI.</b> Permintaan mentah dirapikan jadi brief 1 halaman. Kalau pesan utamanya tidak jelas, request ditahan.',
          '<b>Antrean adil.</b> Beban dibagi rata, SLA terlihat semua orang: normal 5 hari kerja, mendesak 2–4 hari.',
          '<b>Radar tren visual.</b> Rangkuman mingguan dari Pinterest Trends, Behance, dan laporan tren (Adobe, Canva) jadi moodboard siap pakai.',
          '<b>Bank aset pintar.</b> Semua foto, 3D, KV, dan template diberi tag otomatis oleh AI dan bisa dicari dengan kalimat biasa.',
          '<b>Auto-format.</b> Satu master desain menjadi feed, story, banner marketplace, dan materi cetak.',
        ] },
        { t: 'kpi', items: [['Request → jadi', '≤ 3 hari'], ['Cari aset', '< 1 menit'], ['Request lewat form', '100%'], ['Revisi', 'maks. 2x']] },
      ] },
    { no: 8, zone: 2, title: 'GODA Visual Universe', kicker: 'Satu wajah di semua kanal',
      blocks: [
        { t: 'table', head: ['Musim', 'Waktu', 'Key Visual siap'], rows: [
          ['Imlek + Ramadan & Lebaran', 'Imlek 6 Feb · 1 Ramadan 8 Feb · Lebaran ±9–10 Mar', '<b>pertengahan Januari</b> {{cek}}'],
          ['Mid-year', 'Liburan sekolah, 7.7', 'akhir Mei'],
          ['Kemerdekaan', '17 Agustus', 'akhir Juli'],
          ['Akhir tahun', '9.9 · 10.10 · 11.11 · 12.12 · Natal', 'akhir Agustus'],
        ] },
        { t: 'cols', cols: [
          { h: 'Bank foto sendiri', tone: 'good', items: ['Foto produk & lifestyle dengan model pilihan kita, 1 sesi per kuartal', 'Launching ±1 bulan: foto dari pabrik sesuai shot list kita', 'Launching ±3 bulan: unit sampel difoto di sini'] },
          { h: 'Arah visual 2027', tone: 'warm', items: ['<b>Local flavor</b>: rasa Indonesia yang membumi', '<b>Imperfect by design</b>: kolase, tekstur, tipografi besar', 'Real & tidak terlalu dipoles, sesuai tren "Reali-TEA"'] },
        ] },
        { t: 'src', text: 'SKB 3 Menteri libur 2027 · Adobe Creative Trends 2026 · Canva Design Trends · TikTok Next 2026' },
      ] },

    // ===== Z3 Studio Konten =====
    { no: 9, zone: 3, title: 'Kokpit Konten', kicker: 'Felin · Rizky · Chandra · Shafa',
      blocks: [
        { t: 'list', items: [
          '<b>Rekap performa otomatis.</b> Views, retensi 3 detik, share, dan klik produk per video, ditarik tiap hari.',
          '<b>Kalender & plan konten.</b> Enam pilar (edukasi, problem solving, series, entertain, promo, event) terjadwal dan seimbang, bisa diisi tim sendiri.',
          '<b>Radar tren viral.</b> Tren umum dari TikTok Creative Center, Google Trends, YouTube, dan hashtag Instagram, dirangkum AI tiap pagi.',
          '<b>Generator hook.</b> AI menyusun 10 opsi hook, tim memilih dan menulis ulang dengan bahasa sendiri.',
          '<b>Pustaka "yang berhasil".</b> Pola hook, durasi, dan format pemenang tersimpan, jadi tim tidak mengulang trial-and-error.',
        ] },
        { t: 'callout', html: 'Catatan teknis: TikTok Creative Center belum punya API resmi, jadi radar memakai scraper harian (±US$2 per 1.000 data) ditambah sumber resmi yang tersedia.' },
      ] },
    { no: 10, zone: 3, title: 'Trend Pioneer: 24 jam dari tren ke tayang', kicker: 'Ide perintis 2027',
      blocks: [
        { t: 'kpi', items: [['Tren TikTok redup', '48% dalam 5 hari'], ['Bertahan > 14 hari', 'hanya 26,7%'], ['Orang RI cari info di TikTok', '37%'], ['Target kita', '1 konten tren / minggu']] },
        { t: 'flow', steps: [{ n: 'Radar menangkap', s: 'pagi, otomatis' }, { n: 'Stand-up 15 menit', s: 'pilih 1 tren' }, { n: 'Produksi cepat', s: 'template + talent' }, { n: 'Tayang < 24 jam', s: 'ukur & simpan pola' }] },
        { t: 'p', html: 'Tujuannya bukan ikut tren sepeda listrik, tapi menjadi <b>brand sepeda listrik pertama yang masuk ke tren umum</b>: audio viral, meme kantor, POV harian. Konten juga ditulis untuk <b>pencarian</b>, karena TikTok kini dipakai seperti mesin pencari.' },
        { t: 'src', text: 'Publicis × TikTok (Apr 2026) · Milieu Insight · TikTok Next 2026' },
      ] },
    { no: 11, zone: 3, title: 'Bokem Beraksi: karakter IP GODA', kicker: 'Series konten · uji coba', il: false,
      blocks: [
        { t: 'imgside', src: 'assets/ilustrasi/bokem-cover.webp', html: '<b>Bokem (Bocah Kompleks)</b>: polos, ceplas-ceplos, sok tahu, hobi roasting. Ditemani Bokem 2 di balik kamera yang jadi "kompor". Tujuannya membuat GODA dikenali lewat <b>karakter</b>, bukan sekadar konten.<br><br><b>5 wilayah cerita:</b> listrik vs bensin · masalah sehari-hari · kepraktisan (keyless, colok di rumah) · daya angkut · lifestyle & modifikasi.' },
        { t: 'table', head: ['Contoh episode', '"Motor berisik, dompet minimalis"'], rows: [
          ['Hook', '"Bang, motornya kok berisik banget? Lagi asma ya?"'],
          ['Masalah', 'Bau asap, tiap hari jajan bensin, dompet makin tipis'],
          ['Solusi', '"Mending naik GODA. Nggak berisik, tinggal ngecas di rumah."'],
          ['Punchline', '"Dadah Bang, sisa uang jajanku masih banyak!"'],
        ] },
        { t: 'kpi', items: [['Format', 'Short-form'], ['Frekuensi', '2× seminggu'], ['Status', 'Uji coba'], ['Evaluasi', 'Engagement & karakter']] },
        { t: 'buttons', items: [{ text: '▶ Contoh gaya konten (TikTok)', embed: 'https://www.tiktok.com/player/v1/7565759405082397960?autoplay=1', url: 'https://www.tiktok.com/@daffaariqqqq/video/7565759405082397960' }, { text: 'Buka deck Bokem', url: 'https://drive.google.com/file/d/1luzaLPQd9ZVVgZ32GBRgdcD6dLq9AKyr/view?usp=sharing' }] },
      ] },
    { no: 12, zone: 3, title: 'Usulan KOL & mesin UGC', kicker: 'KOL dipegang Branding · tim konten mengusulkan',
      blocks: [
        { t: 'callout', html: 'Program KOL (kandidat, kontrak, jadwal collab) milik <b>divisi Branding</b>. Tim konten tidak mengeksekusi, cukup mengirim <b>usulan</b> dari data Radar Tren & Performa.' },
        { t: 'table', head: ['Kanal', 'Usulan tim konten ke Branding'], rows: [
          ['Collab ke @godaindonesia', 'Maksimal 1 konten KOL per minggu, dipilih yang performanya terbaik'],
          ['Akun KOL', 'Tayang sebagai UGC dengan tag GODA + kode affiliate'],
          ['Reels GODA', 'Tetap rumah konten tim (6 pilar); Promo kualitas ala TVC untuk citra premium'],
        ] },
        { t: 'cols', cols: [
          { h: 'Komunitas & ambassador', tone: 'good', items: ['GODA Riders Club: pemilik, ojol, keluarga muda', 'Ride bulanan & konten bersama', 'Kompetitor (Alva) sudah punya owners club 500+ anggota'] },
          { h: 'Konten dari dalam', tone: 'warm', items: ['Dealer & karyawan jadi kreator (EGC)', 'Brief mingguan + template siap rekam', 'Di brand lain, EGC menyumbang ±30% impresi video'] },
        ] },
        { t: 'p', html: 'Cara & jadwal kirim usulan KOL ke Branding {{isi}} · Usulan kontrak: collab bukan lagi kewajiban default (keputusan di Branding) {{cek}}' },
      ] },

    // ===== Z4 Pasar Digital =====
    { no: 13, zone: 4, title: 'Jalan ke Rp3–3,5 M', kicker: 'Nanduy · Siswanto',
      blocks: [
        { t: 'kpi', items: [['2026', '± Rp2,7 M'], ['Target dasar 2027', 'Rp3 M (+11%)'], ['Target stretch', 'Rp3,5 M (+30%)'], ['Rata-rata / bulan', 'Rp250–290 jt']] },
        { t: 'table', head: ['Tuas', 'Asumsi (usulan)', 'Potensi / tahun'], rows: [
          ['Konversi Shopee', 'CR naik ke ±0,30% pada traffic yang sama', '+Rp200–440 jt'],
          ['Affiliate & komunitas', '10 affiliate aktif × 1 unit tiap 2 bulan', '+Rp150–360 jt'],
          ['TikTok Live & GMV', 'Live 3× seminggu, margin TikTok diperbaiki dulu', '+Rp120–180 jt'],
          ['WA, offline & Goda Care', '+Rp10 jt/bulan dari kanal langsung', '+Rp120 jt'],
          ['Bundling helm Starship', '20% pembeli unit ambil helm (harga {{cek}})', '+Rp25–50 jt'],
        ] },
        { t: 'callout', html: 'Total potensi <b>±Rp0,6–1,1 M</b>: Rp3 M aman, <b>Rp3,5 M realistis</b> kalau affiliate dan konversi jalan di Q2.' },
      ] },
    { no: 14, zone: 4, title: 'Konversi, bukan cuma traffic', kicker: 'Data funnel Shopee 2025–2026',
      blocks: [
        { t: 'kpi', items: [['Des 2025', '212 rb → 181 order'], ['Mei 2026', '34 rb → 203 order'], ['Konversi', '0,05–0,59%'], ['Batal', '10–33%']] },
        { t: 'p', html: 'Traffic paling tinggi tidak otomatis menghasilkan order terbanyak. <b>Kualitas pengunjung dan halaman produk</b> yang menentukan.' },
        { t: 'check', items: [
          'Halaman produk menjawab keraguan: garansi, servis, ongkir, cicilan',
          'Video pendek dari tim konten di setiap listing unit',
          'Rating TikTok naik dulu (target ≥ 4,7) sebelum iklan dibesarkan',
          'Iklan diarahkan ke produk dengan margin sehat, bukan sekadar yang ramai',
        ] },
        { t: 'callout', html: '<b>Peluang biaya:</b> sejak 16 Sep 2026, komisi TikTok Shop/Tokopedia dibatasi maksimal <b>Rp60 rb per item</b>, sedangkan admin Shopee 2,5–10% ditambah Rp1.250 per order. Untuk unit Rp8,5 jt, selisihnya bisa ratusan ribu per order.' },
        { t: 'src', text: 'GODA E-commerce Dashboard · Katadata (Des 2025, Sep 2026)' },
      ] },
    { no: 15, zone: 4, title: 'Harga sehat & Goda Care', kicker: 'Lindungi nilai brand',
      blocks: [
        { t: 'kpi', items: [['Seller dipantau', '102'], ['≥ 30% di bawah SRP', '69 seller'], ['Model paling banyak', '001 Lemon (47)'], ['Biaya platform', '13,4% omzet']] },
        { t: 'cols', cols: [
          { h: 'Harga sehat', tone: 'warm', items: ['Laporkan listing mencurigakan ke platform', 'Peringatan resmi ke dealer yang banting harga', 'Label "Garansi Resmi GODA" di iklan & listing', 'Pajak marketplace: PPh 22 0,5% dipotong platform dan bisa dikreditkan {{bahas}}'] },
          { h: 'Goda Care', tone: 'good', items: ['Hotline resmi WhatsApp Business: tanya, komplain, klaim garansi', 'Usulan jam layanan 09.00–21.00', 'Komplain selesai sebelum jadi sengketa marketplace', 'PIC & struktur tim {{bahas}}'] },
        ] },
        { t: 'src', text: 'GODA E-commerce Dashboard (30 hari terakhir) · pajak.go.id (PMK 37/2025)' },
      ] },

    // ===== Z5 Jalan Waktu =====
    { no: 16, zone: 5, title: 'Q1 · Rapi', kicker: 'Januari–Maret · bangun fondasi',
      blocks: [
        { t: 'check', items: [
          '<b>KV Imlek + Ramadan + Lebaran</b> siap pertengahan Januari',
          'Kokpit Desain v1: form request, brief AI, antrean',
          'Kokpit Konten v1: rekap performa + kalender',
          'Bokem Beraksi tayang 2× seminggu (Selasa & Jumat)',
          'SOP aset + bank aset bersama (NAS) + rapikan folder lama',
          'Service kamera, dry cabinet, gimbal',
          'Roadmap produk 2027 dari manajemen → jadwal foto produk',
          'Diskusi PPh 22 marketplace dengan finance',
        ] },
      ] },
    { no: 17, zone: 5, title: 'Q2 · Ngebut', kicker: 'April–Juni · mesin mulai jalan',
      blocks: [
        { t: 'check', items: [
          'Radar tren live + ritme 1 konten tren per minggu',
          'Evaluasi Bokem: lanjut rutin & tambah karakter pendukung',
          'Program affiliate & GODA Riders Club dimulai',
          'Goda Care dibuka',
          'Sesi foto model pertama, bank foto mulai terisi',
          'KV mid-year siap akhir Mei',
        ] },
      ] },
    { no: 18, zone: 5, title: 'Q3 · Ngebut', kicker: 'Juli–September · perluas jangkauan',
      blocks: [
        { t: 'check', items: [
          'KV 17-an + kampanye Kemerdekaan',
          'Iklan di luar Shopee (TikTok GMV, Meta)',
          'Bundling helm Starship',
          'Bokem jadi seri rutin + kampanye 9.9',
          '<b>Evaluasi tengah tahun:</b> lanjut ke target stretch Rp3,5 M?',
        ] },
      ] },
    { no: 19, zone: 5, title: 'Q4 · Panen', kicker: 'Oktober–Desember · puncak penjualan',
      blocks: [
        { t: 'check', items: [
          'Kampanye 10.10, 11.11, 12.12',
          'Natal & tahun baru',
          'TVC tayang (kalau disetujui)',
          'Evaluasi tahunan & bahan plan 2028, disusun otomatis dari kokpit',
        ] },
      ] },

    // ===== Z6 Gerbang Keputusan =====
    { no: 20, zone: 6, title: 'Investasi 2027', kicker: 'Alat & langganan · harga pasar Des 2026',
      blocks: [
        { t: 'table', head: ['Item', 'Untuk', 'Estimasi'], rows: [
          ['Service & cleaning Sony A7III', 'Selamatkan kamera', 'Rp0,4–1,5 jt {{cek}}'],
          ['Dry cabinet 50 L', 'Cegah jamur', 'Rp1,6–1,8 jt'],
          ['Gimbal DJI RS 4 Mini', 'Footage stabil', 'Rp4,4–4,7 jt'],
          ['NAS 2-bay + 2×4 TB', 'Bank aset bersama', 'Rp10,6–11 jt'],
          ['Sesi foto + model (per kuartal)', 'Bank foto sendiri', '±Rp3–5 jt / sesi (asumsi)'],
          ['Property Bokem', 'Produksi series', '±Rp2–5 jt (asumsi)'],
          ['Google AI Pro (Gemini + Veo)', 'Ilustrasi, video, riset', 'Rp309 rb / bulan'],
          ['Higgsfield Plus', 'Video AI', '±US$59 / bulan'],
          ['Adobe CC Pro (Firefly)', 'Desain + AI', 'Rp577 rb / bulan / akun'],
        ] },
        { t: 'callout', html: '<b>Sekali beli ±Rp22–28 jt</b> (termasuk 1 sesi foto & property) + <b>langganan ±Rp2–2,5 jt/bulan</b>. Itu kira-kira setara laba bersih e-commerce satu bulan (November: Rp32,6 jt), atau tiga unit GD 003 tambahan.' },
        { t: 'src', text: 'Tokopedia, Plaza Kamera, CIMB Poin Xtra, JPC Kemang, situs resmi Google/Adobe/Higgsfield (Des 2026)' },
      ] },
    { no: 21, zone: 6, title: 'Enam keputusan untuk mulai bergerak', kicker: 'Perlu jawaban sebelum plan dikunci', il: false,
      blocks: [
        { t: 'decisions', items: [
          { n: 'Roadmap produk 2027', q: 'Produk apa yang launching dan kapan?', why: 'Menentukan jalur foto (1 atau 3 bulan) dan jadwal KV.', go: 8 },
          { n: 'Budget investasi', q: 'Setujui ±Rp22–28 jt sekali beli + ±Rp2–2,5 jt/bulan?', why: 'Kamera jamuran statusnya mendesak.', go: 20 },
          { n: 'Kokpit AI per tim', q: 'Jadikan prioritas pengembangan Workdesk di Q1?', why: 'Fondasi semua target kecepatan 2027.', go: 4 },
          { n: 'TVC: in-house atau vendor?', q: 'In-house butuh 6–8 minggu dan beban harian dikurangi. Vendor: tim pegang konsep.', why: 'Menentukan beban tim konten di Q4.', go: 19 },
          { n: 'Target omzet', q: 'Kunci Rp3 M sebagai dasar dan Rp3,5 M sebagai stretch?', why: 'Sumber tambahannya sudah dipetakan.', go: 13 },
          { n: 'Goda Care & strategi kanal', q: 'Di bawah tim siapa? Dorong unit lewat TikTok/Tokopedia (komisi maks. Rp60 rb)?', why: 'Menahan sengketa dan menekan biaya platform.', go: 15 },
        ] },
      ] },
    { no: 22, zone: 6, title: 'Yang masih perlu dikonfirmasi', kicker: 'Sudah diriset, tinggal dipastikan', special: 'blanks', il: false,
      blocks: [{ t: 'blanks' }] },
    { no: 23, zone: 6, title: 'Lampiran: brief, form request, SOP aset', kicker: 'Alat kerja siap pakai', special: 'lampiran', il: false,
      blocks: [
        { t: 'scrolls', items: [
          { n: 'A · Format Brief', pre: 'BRIEF: [Nama project]\nDari: [Nama / divisi]      Deadline: [tanggal]\n\n1. BUAT APA?      (1 kalimat)\n2. UNTUK SIAPA?   (siapa yang lihat)\n3. PESAN UTAMA    (1 kalimat yang harus nempel)\n4. WAJIB ADA      produk · harga/promo · logo/info lain\n5. FORMAT & UKURAN (contoh: A4 cetak + 1080x1350 IG)\n6. REFERENSI      (opsional, maks. 3)', note: 'Maksimal 1 halaman. Kalau pesan utama tidak bisa ditulis dalam satu kalimat, brief belum siap dikirim.' },
          { n: 'B · Form Request Desain', rows: [
            ['Nama peminta', ''], ['Divisi', 'Marketing / Sales / Dealer / E-com / Lainnya'], ['Jenis', 'Poster / Feed / Story / Banner e-com / Video / Cetak'],
            ['Tanggal request · Deadline', ''], ['Urgensi', 'Normal (min. 5 hari kerja) / Mendesak (2–4 hari, alasan wajib)'], ['Brief', 'Format Lampiran A'],
            ['Aset dari peminta', 'Link foto / logo / data'], ['PIC desainer', 'diisi koordinator'], ['Status', 'Masuk / Dikerjakan / Revisi / Selesai'],
          ], note: 'Berjalan di Kokpit Desain GOKS Workdesk. Revisi maks. 2 kali, revisi ke-3 = request baru. Koordinator {{isi}}' },
          { n: 'C · SOP Aset', pre: 'GODA_ASSET/\n├── 01_PRODUK/[Seri]/[Unit]/  FOTO_STUDIO · FOTO_LIFESTYLE · 3D\n├── 02_KV/2027_[Musim]/\n├── 03_VIDEO/  FOOTAGE_MENTAH · BROLL · FINAL\n├── 04_TEMPLATE/\n└── 05_LOGO_BRAND/\n\n[TANGGAL]_[PRODUK]_[JENIS]_[VERSI]\n20270115_GALACTIC-X_FEED-PROMO_V2.psd', note: 'File final diupload maks. H+1 setelah approve. File lama dipindah ke ARSIP, tidak dihapus.' },
        ] },
      ] },
  ],

  /* ---------- tas gear ---------- */
  gear: [
    { n: 'Service A7III + dry cabinet', tim: 'Konten', pr: 'Mendesak', icon: '📷', cost: 'Rp2–3,3 jt' },
    { n: 'NAS bank aset 2×4 TB', tim: 'Desain', pr: 'Tinggi', icon: '💾', cost: 'Rp10,6–11 jt' },
    { n: 'Gimbal DJI RS 4 Mini', tim: 'Konten', pr: 'Tinggi', icon: '🎥', cost: 'Rp4,4–4,7 jt' },
    { n: 'Sesi foto + model', tim: 'Desain', pr: 'Tinggi', icon: '📸', cost: '±Rp3–5 jt / sesi' },
    { n: 'Google AI Pro', tim: 'Semua', pr: 'Sedang', icon: '✨', cost: 'Rp309 rb / bln' },
    { n: 'Higgsfield Plus', tim: 'Konten', pr: 'Sedang', icon: '🎬', cost: '±US$59 / bln' },
    { n: 'Property Bokem', tim: 'Konten', pr: 'Sedang', icon: '🎭', cost: '±Rp2–5 jt' },
  ],
};
