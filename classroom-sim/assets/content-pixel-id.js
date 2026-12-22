/* ============================================================
   Mini-courses Classroom simulator · PIXEL ART · Lesson 1 · ENGLISH
   Source: Mini Cursos/Pixel Art.txt (Lesson 1 “Coin reward animation”).
   The Teacher notes are shortened and the parallel-format lines were removed.
   Translate only the text inside quotes / backticks. Keep HTML tags, ${...} placeholders,
   keys, ids, file names and URLs unchanged.
   ============================================================ */
window.CONTENT = { lang: 'id' };

/* =========================================================
   INTERFACE STRINGS
   ========================================================= */
CONTENT.ui = {
  title: 'Simulator Classroom · Format pelajaran baru',
  headerTitle: 'Pelajaran format baru · Classroom',
  online: '2 daring',
  guideChip: 'Bagian 1 · Panduan pelajaran',
  freeChip: 'Jelajah bebas',
  leave: 'Keluar',
  classroom: 'Classroom',
  assignments: 'Assignments',
  prevTask: 'Tugas sebelumnya',
  nextTask: 'Tugas berikutnya',
  leadGroup: 'Lead the group',
  endSession: 'Akhiri sesi',
  student: 'Sofia',
  tutorInitial: 'T',
  tutorYou: 'Tutor (Anda)',
  following: 'Mengikuti guru',
  platformLang: 'EN ˅',
  platformUser: 'Tutor',
  teacherNotes: 'Teacher notes',
  submit: '✔ Submit',
  check: '✔ Check',
  sent: '✓ Sent',
  choose: 'Choose…',
  upload: 'Drop a file here or click to upload',
  coachStep: (n, total) => `Panduan pelajaran ·${n}/${total}`,
  next: 'Lanjut →',
  skip: 'Lanjut →',
  back: '← Kembali',
  replay: '↺ Ulangi panduan',
  clickHint: '👆 Klik elemen yang disorot (atau pakai Lanjut)',
  openSections: (opened, total) => `Buka semua bagian (${opened}/${total})`,
  scrollEndNotes: 'Gulir sampai akhir catatan',
  scrollEndCard: 'Gulir sampai akhir kartu'
};

/* Start card (the introduction is in the training, above the simulator) */
CONTENT.start = {
  kicker: 'Simulator Classroom · Bagian 1',
  title: 'Pelajaran dalam format baru',
  text: 'Sofia bergabung di pelajaran dengan <b>format baru</b>: seluruh pelajaran ada di kartu, tanpa slide. Ikuti panduan untuk melihat cara mengajarkannya di Classroom, dari tampilan tutor. Lalu di Bagian 2 Anda akan menyelesaikan dua situasi langsung.',
  btn: 'MULAI PANDUAN →'
};

/* =========================================================
   LESSON CARDS — Pixel Art, Lesson 1 “Coin reward animation”
   ========================================================= */
CONTENT.activities = ({ M, tnotes, spoiler, media, banner, ul, ol, test, group, example, checklist, order, choice, dnd, input, fileBox, cols, purple, video, table }) => {
  // The notes of one card: time, goal, check-in question and the three usual sections
  const cn = (title, time, goal, ask, calls, worked, behind) => tnotes(
    `<h2>Kartu “${title}”</h2><p><strong>⏱ ${time}</strong></p><p><strong>🎯</strong> ${goal}</p><p><strong>👀 Pertanyaan cek:</strong>${ask}</p>` +
    spoiler('🤝 Jika siswa meminta bantuan', table(['Yang dilihat siswa', 'Yang harus dilakukan'], calls)) +
    spoiler('✅ Cara tahu sudah berhasil', `<p>${worked}</p>`) +
    spoiler('⏩ Jika siswa tertinggal', `<p>${behind}</p>`));
  const H = M('f90151a0-0f8c-4e89-ba29-26406a61f366.png'), H2 = M('c1f3d633-03d1-43e0-b536-93508980ce4c.png');
  const stuck = extra => spoiler('Ada yang tidak jalan?', extra + '<p>Masih macet? Angkat tangan dan panggil tutormu.</p>');
  const waiting = txt => purple(`⏳ <strong>Sedang menunggu tutor?</strong>${txt}`);

  return [
  /* ---------- 1 ---------- */
  { title:'Siap? Misi piksel pertamamu! 👾', html:
    tnotes(`\n      <h1>Sebelum pelajaran: animasi hadiah koin</h1>\n      <p><strong>Pelajaran 1 dari 5 · 60 menit · 10 kartu dan pekerjaan rumah</strong></p>\n      <p><strong>Alur pelajaran:</strong></p>\n${ol(['<b>Pembukaan (00–05):</b> sapaan, tujuan, siswa masuk ke Sparks.','<b>Kegiatan utama:</b> proyek 16×16 dan pemanasan → garis luar → emas dan simbol → cahaya dan bayangan → putaran 🏁 → cek → GIF, publikasi, tautan.','<b>Penutup (55–60):</b> pameran, koin, pekerjaan rumah.'])}\n      <p><strong>🏁 Hasil utama:</strong> koin 16×16 buatan siswa di Pixel Studio: garis luar bertangga, warna emas, simbol, cahaya dari kiri atas, dan bayangan. Koinnya berputar: 🟢 4 frame, menyalin siluet dari skema di kartu 7; 🟡 4 frame hanya dari lebarnya; 🔴 6 frame, kilau bergerak mengikuti putaran. GIF dipublikasikan di Sparks (privat boleh), disimpan di komputer, dan tautannya ada di kartu 9.</p>\n${spoiler('🗺 Alur pelajaran', table(['Waktu','Kartu'], [['00–05','1 · Misi piksel pertamamu'],['05–12','2 · Piksel pertama'],['12–15','3 · Bentuk sederhana, karakter jelas'],['15–20','4 · Garis luar'],['20–28','5 · Desain dan emas'],['28–35','6 · Cahaya dan kedalaman'],['35–47','7 · Hidupkan koinmu 🏁'],['47–50','8 · Cek animasimu'],['50–55','9 · Simpan dan publikasikan'],['55–60','10 · Koin dan pertemuan berikutnya']]) + '<p>Siswa memeriksa pekerjaannya dengan daftar centang, gambar pembanding, dan tes singkat. Durasi menit untuk pemula.</p>')}
      ${spoiler('⏳ Waktu terbatas: satu aturan untuk seluruh pelajaran', '<p>Di kartu 1, sebutkan jam: waktu mulai + 45 menit. Pada jam itu siswa menyelesaikan frame yang sedang digambar lalu ke kartu 8. Dua frame putaran (koin dan koin sempit) sudah terlihat berputar, jadi frame 2 tidak pernah dipotong. Hanya satu frame? Siswa memublikasikan PNG, bukan GIF. <b>Jangan pernah dipotong:</b> frame 2, publikasi, koin, pekerjaan rumah.</p>')}
      ${spoiler('🧑‍🎨 Saat siswa menunggu', table(['Di mana','Yang dilakukan siswa'], [['Sparks tidak mengizinkan masuk (kartu 1)','Menggambar koin 4×4 di kertas kotak-kotak.'],['Anda sedang membantu siswa lain (kartu 2–9)','Di Draft (slot 0): kristal atau hati untuk si pelari.'],['Selesai lebih awal (kartu 7–9)','⭐ Level animasi berikutnya, atau item hadiah kedua dengan gaya yang sama.']]))}
      ${spoiler('📋 Sebelum pelajaran', ul(['Masuk ke Sparks dengan siswa uji dan buka Pixel Studio sekali: pastikan Studio terbuka dan kanvas 16×16 bisa dibuat.','Siswa punya 3 slot Studio untuk semua program plus Draft. Pelajaran ini perlu satu slot dan Draft.','<b>Slot, satu aturan untuk kursus:</b> karya yang sudah dipublikasikan dan diunduh boleh dikeluarkan dari slot. Jangan pernah menghapus karya yang belum dipublikasikan.']))}
      ${spoiler('🛠 Jika teknologi bermasalah', table(['Yang terjadi','Yang harus dilakukan'], [['Sparks menampilkan halaman masuk lagi','Muat ulang sekali, lalu <b>Sign in with Kodland</b>. Masih berulang? Siswa menggambar di kertas (kartu 1 memberitahunya) sementara Anda membereskan login.'],['Semua slot Studio penuh','Siswa mengosongkan slot karya yang sudah dipublikasikan dan diunduh. Jangan pernah menghapus karya yang belum dipublikasikan.'],['Pixel Studio tidak terbuka sama sekali','Siswa menggambar koin di kertas kotak-kotak dan mengunggah fotonya di kartu 9. Proyek Sparks dibuat bersama Anda setelah pelajaran.']]))}`, 'tn-first') +
    tnotes(`<h2>Kartu “Misi piksel pertamamu”</h2><p><strong>⏱ 00–05 · pembukaan, bersama Anda</strong></p>${ol(['Cek suara dan video. Tanyakan angka suasana hati.','Sampaikan tujuan: “Hari ini kamu menggambar koin game buatanmu dan membuatnya berputar.”','Jelaskan alurnya: siswa mengerjakan kartu satu per satu, dan mengangkat tangan jika butuh Anda.','Sebutkan jam untuk kartu terakhir: waktu mulai + 45 menit. “Pukul 17.45, lanjut ke kartu 8 dengan apa yang sudah ada.”','Siswa masuk ke Sparks dengan tombolnya.'])}<p>Sparks belum terbuka setelah 5 menit? Siswa menggambar koin kertas dari blok ungu, dan Anda membantu secepatnya.</p>`) +
    banner(M('137a6776-301b-4017-98f7-7c9875d26ead.jpg')) +
    `<h1>Siap? Misi piksel pertamamu! 👾</h1><p>Hari ini kamu menggambar koin game dan membuatnya berputar.</p>\n     <h2>1. Sapa dulu</h2><p>Nyalakan kamera dan mikrofon. Beri tahu tutormu sebuah angka: <strong>1</strong> 🚀 siap · <strong>2</strong> 👀 penasaran · <strong>3</strong> 🤔 agak gugup.</p>\n     <h2>2. Cara kerja pelajaran</h2><p>Kamu mengerjakan kartu-kartu ini satu per satu. Angkat tangan jika butuh tutor.</p><p>⏰ Ingat jam yang diberikan tutor untuk kartu terakhir.</p>\n     <h2>3. Yang akan kamu buat di kursus ini</h2>` +
    cols([`<img src="${M('866551a8-495d-4804-8715-e01fb5e8cf89.gif')}" alt=""><strong>Pelajaran 1</strong> · koin hadiah`, `<img src="${M('eca108fe-d403-45f6-a9ef-19dcb65b596d.gif')}" alt=""><strong>Pelajaran 2–3</strong> · pahlawanmu`, `<img src="${M('545ebd00-e4eb-43fe-8902-d3f6a4742ddd.gif')}" alt=""><strong>Pelajaran 4–5</strong> · musuh dan halaman proyekmu`]) +
    `<h2>4. Masuk ke Sparks</h2>` + `<p style="text-align:center"><span class="link-btn2">Kodland Sparks</span></p><p>Klik <strong>Sign in with Kodland</strong>, lalu kembali ke sini.</p>` +
    purple('⏳ <strong>Sparks tidak mengizinkanmu masuk?</strong> Gambar koin 4×4 di kertas kotak-kotak.') +
    spoiler('🎬 Tonton apa yang akan kamu buat di kursus ini', video(M('c0ff5ab6-b4a8-4b2a-b277-7e0abf2fc31d.mp4'))) +
    stuck(`<p><strong>Sparks menampilkan halaman masuk lagi.</strong> Muat ulang halaman sekali. Masuk dengan <strong>Sign in with Kodland</strong>. Sementara itu, gambar koin di kertas.</p><p><strong>Aku tidak menemukan mikrofon atau kamera.</strong> Lihat bilah bawah jendela pelajaran. Klik ikon 🎙️ atau 🎥.</p><img src="${M('1021f4a8-1f6e-48fd-ac1c-1fc18847ab9a.png')}" alt="" style="max-width:50%">`)
  },

  /* ---------- 2 ---------- */
  { title:'Piksel pertama 🧪', html:
    cn('Piksel pertama', '05–12 · siswa bekerja sendiri',
      'Siswa membuat proyek Pixel Art 16×16 lalu menggambar bintang dan apel. Intinya: beberapa piksel sudah cukup untuk bentuk yang jelas. Salah tidak apa-apa di sini.',
      'lihat bintangnya dan tanyakan: “Apakah temanmu tahu ini bintang tanpa diberi label?”',
      [['Tidak ada slot kosong di Studio','Kosongkan slot karya yang sudah dipublikasikan dan diunduh. Jangan pernah menghapus karya yang belum dipublikasikan.'],['Kanvasnya bukan 16×16','Buat proyek baru dan pilih 16×16.'],['Tidak menemukan alat','Toggle contekan di kartu.'],['Pixel Studio tidak terbuka','Siswa menggambar di kertas kotak-kotak. Foto koinnya masuk ke kartu 9.']],
      'Kanvas 16×16 terbuka. Bintang (maksimal 3 warna) dan apel (maksimal 4 warna) jelas tanpa label. Bentuknya boleh kasar.',
      'Di menit ke-12, bintang saja sudah cukup. Apel dan dinosaurus bisa nanti.') +
    banner(H) +
    `<h1>Piksel pertama 🧪</h1><p class="lead-line">⏱ 7 menit · 🎨 Jalur piksel: 1 dari 8</p><p>Dua gambar cepat untuk pemanasan. Salah tidak apa-apa.</p><p>🖍 <strong>Tidak ada Pixel Studio?</strong> Gambar di kertas kotak-kotak.</p>\n     <h2>1. Buat proyek</h2>` +
    media(M('6f288680-efee-4df4-9f6d-73ba1382cc24.png'), '<p>Di Sparks, klik <strong>Studio</strong> di bagian atas.</p>') +
    media(M('435504f0-31c3-4abe-88b1-661c764fc777.png'), '<p>Pilih slot kosong → <strong>Pixel Art</strong> → <strong>16 × 16</strong>.</p>') +
    `<h2>2. Gambar bintang ⭐</h2><p>Ambil <strong>Pencil</strong>. Gambar sebuah bintang, maksimal 3 warna.</p>` +
    spoiler('Buka setelah percobaan pertamamu', '<p>Mulai dengan satu piksel tengah atau belah ketupat kecil, lalu tambahkan ujung-ujungnya. Ujungnya tidak muat? Buat lebih pendek.</p>') +
    `<h2>3. Gambar apel 🍎</h2><p>Bersihkan kanvas. Gambar apel dengan tangkai dan daun, maksimal 4 warna.</p>` +
    spoiler('Buka setelah percobaan pertamamu', '<p>Gambar dulu bentuk bulat sederhana. Hapus beberapa piksel di atas dan bawah. Lalu tambahkan tangkai dan daun.</p>') +
    `<h2>✅ Cek sendiri</h2>` + checklist(['Teman akan tahu itu bintang tanpa label','Apelku punya tangkai dan daun']) +
    waiting('Gambar kristal atau hati di Draft (slot 0).') +
    spoiler('⭐ Selesai lebih awal?', '<p>Gambar dinosaurus kecil: kepala, badan, ekor, dua kaki, dan satu ciri pilihanmu.</p>') +
    spoiler('🧰 Contekan editor', ul(['<strong>Pencil</strong> menambah piksel satu per satu.','<strong>Eraser</strong> menghapus yang tidak perlu.','<strong>Fill</strong> mengisi area tertutup.','<strong>Eyedropper</strong> mengambil warna dari gambar.','<strong>Line, square, dan circle</strong> membantu membuat bentuk yang rapi.','<strong>Light and shade</strong> membuat warna lebih terang atau gelap.','<strong>Grid</strong> menampilkan tiap piksel.','Urungkan: 🪟 Ctrl + Z, 🍎 Cmd + Z.','Mode cermin membantu untuk benda yang sama di kedua sisi, seperti koin.']) + `<img src="${M('9c724534-29dd-40c4-89c1-74dbca616559.gif')}" alt="" style="max-width:75%"><img src="${M('43b3078d-a2f5-4085-8e7a-d183a0fcbd47.png')}" alt="" style="max-width:50%">`) +
    stuck('<p><strong>Tidak ada slot kosong?</strong> Cari karya yang sudah kamu publikasikan dan unduh. Kosongkan slotnya.</p><p><strong>Kanvasku bukan 16 × 16.</strong> Buat proyek baru dan pilih <strong>16 × 16</strong>.</p><p><strong>Pixel Studio tidak terbuka.</strong> Gambar di kertas kotak-kotak. Kamu akan mengunggah foto koinmu di kartu 9.</p>')
  },

  /* ---------- 3 ---------- */
  { title:'Bentuk sederhana, karakter jelas ✨', html:
    cn('Bentuk sederhana, karakter jelas', '12–15 · siswa bekerja sendiri',
      'Siswa mempelajari aturan kursus: bentuk sederhana, tetapi karakternya tetap jelas. Lalu mengurutkan langkah membuat koin.',
      '“2–3 ciri apa yang membuat apelmu terlihat seperti apel?”',
      [['Tes urutan menyatakan “salah”','Tanyakan: “Apa yang dibutuhkan sebelum bisa mengisi warna? Apa yang dibutuhkan sebelum cahaya dan bayangan?”']],
      'Urutannya benar: garis luar → emas dan simbol → bayangan → kilau.',
      'Siswa membaca tiga aturan dan mengerjakan tes. Satu menit cukup.') +
    banner(H) +
    `<h1>Bentuk sederhana, karakter jelas ✨</h1><p class="lead-line">⏱ 3 menit · 🎨 Jalur piksel: 2 dari 8</p>\n     <img class="center-img" src="${M('623a08f5-ed39-4a2b-87cf-08e38fecccb8.jpg')}" alt="">\n     <h2>Tiga aturan</h2>` +
    ol(['<strong>Sederhanakan siluetnya.</strong> Pertahankan 2–4 ciri utama.','<strong>Buat diagonal bertangga</strong> dari piksel tunggal.','<strong>Pakai sedikit warna</strong> yang serasi.']) +
    `<h2>✅ Urutkan langkah membuat koin</h2>` +
    order(['Tambahkan piksel gelap di sisi bayangan.','Gambar garis luar bertangga.','Tambahkan piksel terang di sisi datangnya cahaya.','Isi koin dengan warna dasar dan tambahkan simbol.']) +
    stuck('<p><strong>Tes bilang urutannya salah.</strong> Pikirkan: apa yang kamu butuhkan sebelum bisa mengisi warna? Coba lagi.</p>')
  },

  /* ---------- 4 ---------- */
  { title:'Garis luar ⬛', html:
    cn('Garis luar', '15–20 · siswa bekerja sendiri',
      'Siswa menggambar garis luar bulat tertutup di kanvas 16×16 yang bersih: bertangga di diagonal, ada ruang di dalam untuk simbol.',
      'minta siswa memperkecil tampilan: “Apakah dari jauh terlihat bulat?”',
      [['Lingkarannya tidak rata','Bandingkan sisi kiri dan kanan. Pakai mode cermin, atau hapus satu sisi dan gambar lagi.'],['Alat Circle menghasilkan bentuk yang terlalu halus atau tipis','Tidak apa-apa. Perbaiki piksel satu per satu dengan Pencil.']],
      'Garis luar tertutup (tanpa celah), gelap, bulat. Diagonalnya bertangga, tidak ada piksel yang menonjol. Ada ruang untuk simbol di dalam.',
      'Alat Circle atau mode cermin boleh: garis luar yang tertutup lebih penting daripada digambar tangan.') +
    banner(H) +
    `<h1>Garis luar ⬛</h1><p class="lead-line">⏱ 5 menit · 🎨 Jalur piksel: 3 dari 8</p>\n     <img class="center-img" src="${M('19e6b412-ec0d-4bf1-91a2-b3b560022a1b.png')}" alt="" style="max-width:240px;image-rendering:pixelated">\n     <h2>1. Pilih warna gelap</h2><p>Bersihkan kanvas. Pilih warna gelap.</p>\n     <h2>2. Gambar lingkaran</h2><p>Gambar dengan tangan, dengan alat <strong>Circle</strong>, atau dengan mode cermin (contekan: kartu 2).</p>\n     <h2>✅ Cek sendiri</h2>` +
    checklist(['Garis luarnya tertutup, tanpa celah','Diagonalnya dibuat bertangga','Ada ruang di dalam untuk simbol']) +
    waiting('Kerjakan kristal atau hatimu.') +
    stuck('<p><strong>Garis luarnya tidak rata.</strong> Bandingkan sisi kiri dan kanan. Cari piksel yang menonjol. Nyalakan mode cermin, atau hapus satu sisi dan gambar lagi.</p>')
  },

  /* ---------- 5 ---------- */
  { title:'Desain dan emas 🟡', html:
    cn('Desain dan emas', '20–28 · siswa bekerja sendiri',
      'Siswa memilih simbol dan gaya emas, mengerjakan tes palet, mengisi koin dengan warna emas, dan menggambar simbolnya.',
      '“Kenapa simbol ini? Apa yang diberikan koinmu di dalam game?”',
      [['Fill mengisi seluruh kanvas','Ada celah di garis luar. Urungkan, cari celahnya, tambahkan piksel, isi lagi.'],['Simbolnya tidak muat','Simbol yang lebih sederhana: tinggi 3–5 piksel cukup.'],['Tidak bisa memilih simbol','Bintang, petir, hati, atau huruf pertama nama panggilan.']],
      'Koin terisi warna emas utama. Simbol ada di tengah dan tetap jelas saat diperkecil. Palet punya minimal tiga tingkat warna: gelap, utama, terang.',
      'Bintang atau huruf pertama sebagai simbol. Tes palet bisa di akhir pelajaran.') +
    banner(H) +
    `<h1>Desain dan emas 🟡</h1><p class="lead-line">⏱ 8 menit · 🎨 Jalur piksel: 4 dari 8</p>\n     <h2>1. Pilih desainmu</h2><p><strong>Simbol:</strong> bintang, petir, hati, huruf pertamamu, atau idemu sendiri.</p><p><strong>Emas:</strong> mengilap, kuno, atau ajaib, dalam tiga tingkat: gelap, utama, terang. Alat: <strong>Light and shade</strong>, kartu 2.</p>\n     <h2>2. Seret setiap nama ke paletnya</h2>` +
    dnd(['Koin emas','Kristal es','Jimat hutan'], [M('b3a9e6e6-43e6-4799-a72b-42675c586c14.jpg'), M('9b975230-3d50-49d1-9f87-dc07cddd9a54.jpg'), M('b75a2d1f-a4cb-4f3d-a126-1ed088ef5148.jpg')]) +
    `<h2>3. Isi dengan warna emas</h2>` + media(M('2ae68c74-e86c-47d7-8993-ce0a9348e050.png'), '<p>Ambil <strong>Fill</strong> dan warna emas utama. Klik di dalam garis luar.</p>', 'narrow') +
    `<h2>4. Tambahkan simbolmu</h2><p>Gambar simbolmu di tengah dengan <strong>Pencil</strong>.</p>\n     <h2>✅ Cek sendiri</h2>` + checklist(['Hanya koinnya yang emas, latarnya tidak','Saat diperkecil, simbolku masih terlihat']) +
    waiting('Beri kristal atau hatimu tiga tingkat warna.') +
    stuck('<p><strong>Fill mengisi seluruh kanvas.</strong> Ada celah di garis luar. Urungkan (🪟 Ctrl + Z, 🍎 Cmd + Z), cari celahnya, tambahkan piksel yang hilang, lalu isi lagi.</p><p><strong>Simbolku tidak muat.</strong> Buat lebih sederhana: tinggi 3–5 piksel cukup.</p>')
  },

  /* ---------- 6 ---------- */
  { title:'Cahaya dan kedalaman 💡', html:
    cn('Cahaya dan kedalaman', '28–35 · siswa bekerja sendiri',
      'Siswa menambahkan bayangan dan kilau. <strong>Di semua pelajaran kursus ini cahaya datang dari kiri atas</strong>: kilau di kiri atas koin, bayangan di kanan bawah. Aturan yang sama berlaku untuk pahlawan, musuh, dan latar.',
      '“Cahayamu datang dari mana? Tunjukkan dengan jarimu.”',
      [['Koinnya terlihat datar','Warna bayangan terlalu mirip emas utama. Gunakan bayangan yang lebih gelap.'],['Kilaunya berupa bercak putih besar','Dua atau tiga piksel terang cukup.'],['Mentor AI tidak terbuka','Tiga ide di toggle kartu.']],
      'Warna lebih gelap di sisi bawah dan kanan dalam garis luar. Beberapa piksel terang di kiri atas. Tes sudah selesai.',
      'Garis bayangan pendek di kanan bawah dan 2 piksel terang di kiri atas sudah cukup.') +
    banner(H) +
    `<h1>Cahaya dan kedalaman 💡</h1><p class="lead-line">⏱ 7 menit · 🎨 Jalur piksel: 5 dari 8</p><p>☀️ Di kursus ini, cahaya selalu datang dari <strong>kiri atas</strong>.</p>\n     <h2>1. Tambahkan bayangan</h2><p>Pakai emas gelap di sisi bawah dan kanan, di dalam garis luar.</p>\n     <h2>2. Tambahkan kilau</h2><p>Tambahkan 2–3 piksel terang di kiri atas, jangan bercak putih besar.</p>\n     <h2>✅ Apa fungsi masing-masing?</h2>` +
    group([['Garis luar bertangga','membuat bentuk rapi'],['Bayangan','menunjukkan sisi yang kurang kena cahaya'],['Kilau','menunjukkan bagian yang paling kena cahaya']]) +
    waiting('Beri kristal atau hatimu bayangan dan kilau.') +
    spoiler('🤖 Macet? Tanya mentor AI', '<p>Coba sendiri dulu. Lalu buka <strong>mentor AI</strong> di Studio. Ia melihat gambarmu dan menjelaskan, tetapi tidak menggambarkan untukmu.</p>' + example('Contoh', '“Aku menggambar koin emas 16 × 16. Cahaya dari kiri atas. Koinku terlihat datar. Sebutkan 3 hal yang perlu kucek.”') + '<p><strong>Mentor AI tidak terbuka?</strong> Cek 3 hal ini: Apakah bayangan jauh lebih gelap dari emas utama? Apakah kilau hanya 2–3 piksel? Apakah bayangan dan kilau di sisi berlawanan?</p>') +
    stuck('<p><strong>Koinku masih terlihat datar.</strong> Buat warna bayangan lebih gelap.</p><p><strong>Aku mewarnai di atas garis luar.</strong> Urungkan (🪟 Ctrl + Z, 🍎 Cmd + Z) dan warnai hanya bagian dalam.</p>')
  },

  /* ---------- 7 ---------- */
  { title:'Hidupkan koinmu 🏁', html:
    cn('Hidupkan koinmu 🏁', '35–47 · kegiatan utama, siswa bekerja sendiri',
      'Koin berputar. Semua membuat 4 frame: koin → sempit → tepi → sempit. 🟢 menyalin siluet piksel demi piksel dari skema. 🟡 menggambarnya hanya dari lebarnya. 🔴 membuat 6 frame, dan kilau bergerak mengikuti putaran. <strong>Lebar putaran:</strong> 🟢 dan 🟡 koinmu → 8 → 2 → 8 piksel, tingginya tetap. 🔴 koinmu → 10 → 6 → 2 → 6 → 10. Frame 4 adalah salinan frame 2.',
      'sekitar menit ke-40, tekan Play bersama siswa: “Apakah tingginya tetap sama? Apakah cahaya masih di kiri atas?”',
      [['Tidak tahu cara menyalin frame','Tombol duplikat frame di bawah kanvas, di samping frame.'],['Tidak bisa memindahkan frame ke akhir','Seret di deretan frame. Tidak bisa diseret? Duplikat frame 2 setelah frame 3 selesai: salinannya berada sesudahnya.'],['Koin melompat naik turun saat diputar','Tingginya berubah di salah satu frame. Bandingkan baris atas dan bawah dengan frame 1.'],['Putarannya terlihat seperti koin menipis, bukan berputar','Pertahankan bayangan di sisi kanan pada setiap frame. Di frame tepi, garis emas dengan sisi gelap.'],['🟢 menyalin skema terlalu lama','Frame 1 dan 2 sudah terlihat berputar. Selesaikan frame 2, lalu kartu 8.']],
      '🟢 dan 🟡 4 frame dengan tinggi sama, loop tanpa lompatan. 🔴 6 frame, kilau berada di sisi terang koin di setiap frame. Waktu terbatas: 2 frame cukup.',
      'Pada jam yang Anda sebutkan, siswa menyelesaikan frame 2 lalu ke kartu 8. Hanya satu frame? Siswa memublikasikan PNG di kartu 9.') +
    banner(H) +
    `<h1>Hidupkan koinmu 🏁</h1><p class="lead-line">⏱ 12 menit · 🎨 Jalur piksel: 6 dari 8</p><p>Koinmu berputar: <strong>sempit, tepi, sempit</strong>. Tingginya tetap.</p>\n     <h2>Pilih levelmu</h2>` +
    choice([['🟢 Salin skema','Salin setiap frame dari skema, piksel demi piksel. Lalu warnai seperti koinmu.'],['🟡 Hanya lebar','Jangan lihat skema. Frame 2 lebarnya 8 piksel, frame 3 2 piksel. Temukan bentuknya sendiri.'],['🔴 Putaran 6 frame','Lebar: koinmu → 10 → 6 → 2 → 6 → 10 piksel. Kilau bergerak mengikuti putaran.']]) +
    `<img class="center-img" src="${M('e616b4f1-6629-41d0-ab21-e60c275a874e.png')}" alt="Skema putaran">\n     <h2>1. Duplikat frame</h2>` + media(M('9a08c77d-6673-48c9-b985-0fffd72c6af7.png'), '<p>Klik <strong>Duplicate frame</strong>. Sekarang kamu punya frame 2.</p>') +
    `<h2>2. Frame 2: koin sempit</h2><p>Hapus bagian sisinya. Gambar garis luar <strong>selebar 8 piksel</strong>, tinggi sama. Bayangan di kanan, cahaya di kiri atas.</p><p>⏰ Sudah jam yang diberikan tutor? Selesaikan frame 2, lalu ke kartu 8.</p>\n     <h2>3. Frame 3: tepi koin</h2><p>Duplikat frame 2. Buat <strong>selebar 2 piksel</strong>: garis emas dengan sisi kanan gelap.</p>\n     <h2>4. Frame 4 dan putar</h2><p>Duplikat frame 2 dan seret salinannya ke akhir. Klik <strong>Play</strong> dan atur kecepatan.</p>` +
    purple('⏳ <strong>Selesai lebih awal?</strong> Coba level berikutnya atau gambar kristal berkilau.') +
    `<img class="center-img" src="${M('8c4d1ccc-8a8d-435d-bc5a-696112734647.gif')}" alt="" style="max-width:120px;image-rendering:pixelated">` +
    stuck('<p><strong>Aku tidak menemukan Duplicate frame.</strong> Lihat di bawah kanvas, di samping frame.</p><p><strong>Koinnya melompat naik turun.</strong> Tingginya berubah di salah satu frame. Bandingkan baris atas dan bawah dengan frame 1.</p><p><strong>Terlihat menipis, bukan berputar.</strong> Pertahankan bayangan di sisi kanan pada setiap frame.</p>')
  },

  /* ---------- 8 ---------- */
  { title:'Cek animasimu ✅', html:
    cn('Cek animasimu', '47–50 · siswa bekerja sendiri',
      'Siswa memutar animasi dan memeriksanya dengan daftar. Memperbaiki satu hal jika perlu.',
      '“Poin mana yang paling sulit dicentang?”',
      [['Koin melompat saat loop','Tingginya berubah di salah satu frame. Bandingkan baris atas dan bawah dengan frame 1.'],['Hanya satu frame','Tidak apa-apa, waktunya terbatas. Kartu 9: publikasikan PNG.']],
      'Semua poin tercentang, atau siswa tahu mana yang belum dan mengapa.',
      'Satu kali Play dan daftar cek. Perbaikan hanya untuk lompatan naik turun.') +
    banner(H) +
    `<h1>Cek animasimu ✅</h1><p class="lead-line">⏱ 3 menit · 🎨 Jalur piksel: 7 dari 8</p>` +
    media(M('f3a19d95-0878-4094-9a4b-093186042076.gif'), '<p>Klik <strong>Play</strong>. Tonton 3 kali dan centang yang benar.</p>', 'narrow') +
    checklist(['Jelas terlihat koin emas','Tingginya sama di setiap frame','Bayangan di kanan pada setiap frame','Kecepatannya terasa pas','Loopnya tidak melompat']) +
    stuck('<p><strong>Koin melompat naik turun.</strong> Bandingkan baris atas dan bawah tiap frame dengan frame 1 lalu perbaiki.</p><p><strong>Frame-ku hanya satu.</strong> Tidak apa-apa. Di kartu 9, simpan dan publikasikan PNG.</p>')
  },

  /* ---------- 9 ---------- */
  { title:'Simpan dan publikasikan 💾', html:
    cn('Simpan dan publikasikan', '50–55 · siswa bekerja sendiri',
      'Siswa menyimpan GIF di komputer, memublikasikan koin di Sparks (privat boleh), dan menempelkan tautannya di sini. <strong>Mengapa perlu file:</strong> gambar Pixel Studio yang sudah dipublikasikan tidak bisa dibuka lagi di Studio. Untuk mengubahnya, siswa mengimpor file tersimpan ke kanvas baru.',
      'buka tautan yang ditempel siswa.',
      [['Tidak menemukan GIF di komputer','Folder Downloads. Sudah dipublikasikan? Buka koin di Sparks dan unduh dari halamannya.'],['Tidak tahu harus memilih audiens apa','Privat boleh. Anda tetap bisa melihatnya.'],['Hanya satu frame','Simpan PNG, bukan GIF, lalu publikasikan.'],['Pixel Studio tidak pernah terbuka','Siswa mengunggah foto koin kertas.']],
      'Tautannya membuka koin di Sparks. GIF (atau PNG) ada di komputer: minta siswa menunjukkan filenya.',
      'Publikasi tidak pernah dipotong. Jika waktu habis, selesaikan publikasi saat pameran, kartu 10.') +
    banner(H2) +
    `<h1>Simpan dan publikasikan 💾</h1><p class="lead-line">⏱ 5 menit · 🎨 Jalur piksel: 8 dari 8</p>\n     <h2>1. Simpan GIF di komputermu</h2>` +
    media(M('993b55f8-6f64-410d-a5c9-28b5825a09fd.png'), '<p>Klik tombol unduh di bagian atas. Pilih <strong>GIF</strong> dan simpan di <strong>Downloads</strong>. Hanya satu frame? Pilih <strong>PNG</strong>.</p>') +
    `<p>Simpan file ini: koin yang sudah dipublikasikan tidak bisa dibuka lagi di Studio.</p><h2>2. Publikasikan di Sparks</h2>` +
    media(M('abaf9cc9-5940-4631-b366-3621d12e3c6e.png'), '<p>Klik <strong>Publish</strong> di kanan atas. Tulis satu kalimat tentang koinmu. <strong>Private</strong> boleh. Klik <strong>Publish</strong>.</p>') +
    `<h2>3. Tempel tautan koinmu</h2><p>Buka koinmu di Sparks. Salin alamat dari browser.</p>` +
    input('Tempel tautan koinmu di Sparks') + `<p>Klik <strong>Submit</strong>!</p><p>🖍 <strong>Hari ini tidak ada Pixel Studio?</strong> Unggah foto koin kertasmu.</p>` + fileBox() +
    stuck('<p><strong>Aku tidak menemukan GIF-ku.</strong> Cari di <strong>Downloads</strong>. Sudah dipublikasikan? Buka koinmu di Sparks dan unduh dari halamannya.</p><p><strong>Audiens yang mana?</strong> Pilih <strong>Private</strong>. Tutormu tetap bisa melihatnya.</p>')
  },

  /* ---------- 10 ---------- */
  { title:'Koin dan pertemuan berikutnya 🪙', html:
    tnotes(`<h2>Kartu “Koin dan pertemuan berikutnya”</h2><p><strong>⏱ 55–60 · penutup, bersama Anda</strong></p>${ol(['<strong>55–57 · Pameran.</strong> Tonton koin bersama siswa. Masukan: nama + yang sudah bagus + satu saran. “Alex, simbol petirmu jelas meski kecil. Saran: buat bayangan satu tingkat lebih gelap.” Jangan membandingkan siswa.','<strong>57–58 · Koin.</strong> Tanyakan berapa koin yang siswa punya.','<strong>58–59 · Refleksi.</strong> “Langkah mana yang paling lancar? Apa yang akan kamu ubah di aset game berikutnya?”','<strong>59–60 · Pekerjaan rumah dan pertemuan berikutnya</strong>, masing-masing satu kalimat.'])}<p><strong>Berhasil jika:</strong> koinnya jelas, berputar, karyanya dipublikasikan, dan filenya tersimpan.</p>`) +
    banner(H2) +
    `<h1>Koin dan pertemuan berikutnya 🪙</h1><p>Tunjukkan koinmu kepada tutor.</p><h2>Ambil satu koin untuk tiap langkah yang kamu lakukan</h2>` +
    checklist(['🪙 Aku membuat kanvas 16 × 16','🪙 Aku menggambar garis luar bertangga','🪙 Aku menambahkan emas, simbol, bayangan, dan kilau','🪙 Koinku berputar','🪙 Aku menyimpan dan memublikasikan koinku']) +
    media(M('76f8f901-e3eb-4530-85ca-9bcf13cc0ab3.gif'), '<p>💬 Beri tahu tutormu: langkah mana yang paling lancar?</p>', 'narrow') +
    `<h2>🚀 Apa selanjutnya?</h2>` + cols(['<h3>🔭 Pertemuan berikutnya</h3>Pahlawan anime-mu sendiri di kanvas 64 × 64.', '<h3>⚡ Pekerjaan rumah</h3>Awan atau semak untuk game-mu. Sekitar 20 menit.'])
  },

  /* ---------- 11 ---------- */
  { title:'Pekerjaan rumah: elemen latar ⛅', html:
    tnotes(`<h2>Kartu “Pekerjaan rumah”</h2><p><strong>🎯</strong> Awan atau semak 32×32 untuk game lari, dengan langkah seperti di pelajaran: garis luar, isi, bayangan, kilau, cahaya dari kiri atas. Dipublikasikan di Sparks (privat boleh), PNG disimpan di komputer.</p><p><strong>Cek:</strong> tautannya terbuka. Siluet jelas tanpa label. Minimal satu warna gelap dan satu terang, cahaya dari kiri atas. 🟡 dua objek. 🔴 GIF 2 frame.</p><p><strong>Masukan:</strong> nama + yang sudah bagus + satu saran.</p>`) +
    banner(H2) +
    `<h1>Pekerjaan rumah: elemen latar ⛅</h1><p>Buat satu bagian kecil dari dunia game-mu, bukan seluruh latar.</p>` +
    media(M('e2c57e0a-1318-4cc7-b547-f3c5eac1b09f.jpg'), '<p>Awan atau semak di kanvas <strong>32 × 32</strong>. Pakai langkah yang sama seperti koinmu: garis luar, isi, bayangan, kilau. Cahaya dari kiri atas!</p>') +
    `<h2>1. Pilih levelmu</h2>` +
    choice([['🟢 Satu objek','Awan atau semak.'],['🟡 Dua objek','Awan dan semak, dengan warna garis luar dan cahaya yang sama.'],['🔴 Bergerak','Tambahkan frame kedua: semak bergoyang tertiup angin, atau awan bergeser 1 piksel. Simpan sebagai GIF.']]) +
    `<h2>2. Simpan dan publikasikan</h2><p>Simpan <strong>PNG</strong> di komputer (GIF untuk 🔴). Lalu <strong>Publish</strong> di Sparks, <strong>Private</strong> boleh.</p>\n     <h2>3. Tempel tautannya</h2>` + input('Tempel tautan karyamu di Sparks') + `<p>Klik <strong>Submit</strong>!</p>\n     <h2>✅ Cek sendiri</h2>` + checklist(['Bentuknya jelas tanpa label','Ada warna gelap dan warna terang','Cahaya datang dari kiri atas','Filenya tersimpan di komputerku'])
  }
  ];
};

/* =========================================================
   GUIDED TOUR STEPS
   Translate title, text and btn. Keep target / accept / read / side / wide / next / last as they are.
   ========================================================= */
CONTENT.guide = [
  { title:'Selamat datang di kelas', next:true,
    text:'Ini <b>Classroom</b>, dari tampilan Anda sebagai tutor. Sofia bergabung di pelajaran dengan <b>format baru</b>.<br><br>Semua yang Anda perlukan untuk mengajar ada <b>di dalam kartu pelajaran</b>. Mari kita buka.<br><br><small>Gunakan <b>← Kembali</b> dan <b>Lanjut →</b> untuk berpindah di panduan kapan saja.</small>' },
  { title:'Buka materi pelajaran', target:'.tb-group', accept:['openTasks','toggleDropdown'],
    text:'Materi pelajaran ada di <b>Assignments</b>. Klik <b>Assignments</b>.' },
  { title:'Pilih kartu pertama', target:'#dd-0', accept:['pickActivity:0'],
    text:'Ini daftar kartu pelajaran secara berurutan: 10 kartu dan pekerjaan rumah.<br><br>Klik <b>kartu pertama</b>.' },
  { title:'Dua tampilan dari kartu yang sama', next:true, wide:true,
    text:'Sebelum lanjut: Anda dan Sofia berada di kartu yang sama, tetapi yang dilihat tidak sama.' +
      `<div class="views">\n        <div class="view"><div class="vh">👩‍🏫 Yang <b>Anda</b> lihat</div>\n          <div class="mock"><div class="m-tn">Teacher notes<small>hanya untuk Anda</small></div><div class="mk-c">Isi kartu</div></div></div>\n        <div class="view"><div class="vh">👧 Yang <b>Sofia</b> lihat</div>\n          <div class="mock"><div class="mk-c">Isi kartu</div></div></div>\n      </div>` +
      '<ul class="c-list"><li>Kotak dengan <b>garis putus-putus oranye</b> adalah <b>Teacher notes</b>. Di kursus ini letaknya di <b>bagian atas</b> setiap kartu.</li><li>Hanya Anda yang melihatnya. Sofia hanya melihat isi kartu.</li><li>Setiap kartu punya catatannya: bacalah sebelum pelajaran.</li></ul>' },
  { title:'Catatan untuk seluruh pelajaran', target:'#taskScroll', side:true, read:{ scope:'#tn-first' },
    text:'Kartu pertama diawali catatan untuk <b>seluruh pelajaran</b>: alurnya, <b>hasil utama 🏁</b>, dan lima bagian: <b>alur pelajaran</b> beserta menitnya, apa yang dilakukan jika <b>waktu terbatas</b>, apa yang dikerjakan siswa <b>saat menunggu</b>, apa yang dicek <b>sebelum pelajaran</b>, dan apa yang dilakukan <b>jika teknologi bermasalah</b>.<br><br><b>Buka semua bagian</b> dan <b>gulir sampai akhir catatan</b>.' },
  { title:'Pembukaan dan yang dilihat Sofia', target:'#taskScroll', side:true, read:{},
    text:'Berikutnya catatan <b>kartu ini</b>: pembukaan langkah demi langkah: suara dan video, tujuan, jam, dan masuk ke Sparks.<br><br>Di bawahnya adalah kartu seperti yang <b>Sofia</b> lihat. Gulir <b>seluruh kartu</b>.' },
  { title:'Lead the group', target:'#leadToggle', accept:['toggleLead'],
    text:'Sekarang nyalakan <b>Lead the group</b>. Hanya Anda yang punya tombol ini.' +
      `<div class="lead-demo">\n        <div><span class="ld-sw"></span><b>OFF</b>: Anda pindah ke kartu lain, Sofia tetap di tempatnya.</div>\n        <div><span class="ld-sw on"></span><b>ON</b>: setiap kartu yang Anda buka dan setiap guliran, Sofia melihatnya bersamaan.</div>\n      </div>` +
      'Klik tombolnya.' },
  { title:'Sofia mengikuti Anda', target:'.vt.student', next:true,
    text:'<b>Lead the group</b> menyala ✅ Gambar Sofia kini bertuliskan <b>Mengikuti guru</b>.<br><br>Gunakan setiap kali membahas kartu bersama, agar Sofia selalu melihat kartu yang sama.' },
  { title:'Kartu berikutnya', target:'#btnNext', accept:['nextTask'],
    text:'Panah ke kanan membawa Anda ke <b>kartu berikutnya</b>. Klik.' },
  { title:'Catatan di setiap kartu', target:'#taskScroll', side:true, read:{},
    text:'Catatan setiap kartu punya bentuk yang sama:<ul class="c-list"><li>⏱ <b>waktu</b> kartu,</li><li>🎯 <b>tujuannya</b>,</li><li>👀 <b>pertanyaan cek</b> untuk ditanyakan,</li><li>dan tiga bagian: <b>Jika siswa meminta bantuan</b> · <b>Cara tahu sudah berhasil</b> · <b>Jika siswa tertinggal</b>.</li></ul>Baca kartu sampai akhir.' },
  { title:'Lanjutkan', target:'#btnNext', accept:['nextTask'],
    text:'Klik <b>Tugas berikutnya</b> untuk ke kartu selanjutnya.' },
  { title:'Aktivitas interaktif', target:'#taskScroll', side:true, read:{},
    text:'Kartu ini berisi aktivitas interaktif: <b>mengurutkan langkah</b>. Aktivitas seperti ini (tes, urutan, mencocokkan, seret dan lepas) <b>menyimpan hasilnya otomatis</b> di platform Sofia.<br><br>Ingat: Sofia harus mengerjakannya di platform <b>miliknya sendiri</b>. Gulir sampai akhir kartu.' },
  { title:'Lompat ke kartu mana pun', target:'#btnList', accept:['toggleDropdown'],
    text:'Anda bisa langsung melompat ke kartu mana pun. Klik <b>ikon daftar</b> di samping Assignments.' },
  { title:'Buka “Simpan dan publikasikan”', target:'#dd-8', accept:['pickActivity:8'],
    text:'Klik <b>“Simpan dan publikasikan”</b>, kartu 9.' },
  { title:'Publikasikan, tempel tautan, Submit', target:'#taskScroll', side:true, read:{}, last:true, btn:'Selesaikan Bagian 1 ✓',
    text:'Di sini Sofia menyimpan karyanya, memublikasikannya di Sparks, dan menempelkan tautan.<br><br><b>Kolom tautan perlu Submit</b>: jika Sofia tidak mengkliknya, tautannya tidak pernah sampai ke Anda. Memublikasikan di Sparks dan menempel tautan adalah <b>dua langkah berbeda</b>: ingatkan keduanya.<br><br>Gulir sampai akhir kartu untuk menyelesaikan Bagian 1.' }
];

/* =========================================================
   FINISH SCREEN
   ========================================================= */
CONTENT.finish = {
  kicker: 'Bagian 1 selesai',
  title: '🎓 Inilah pelajaran format baru di Classroom',
  intro: 'Anda sudah melihat tampilan pelajaran format baru dari sisi tutor:',
  steps: [
    'Pelajaran berupa rangkaian <b>kartu</b> di <b>Assignments</b>.',
    '<b>Teacher notes</b> ada di dalam setiap kartu dan hanya <b>Anda</b> yang melihatnya. Kartu pertama berisi catatan untuk seluruh pelajaran.',
    'Catatan tiap kartu: ⏱ waktu, 🎯 tujuan, 👀 pertanyaan cek, serta apa yang dilakukan jika siswa butuh bantuan atau tertinggal.',
    '<b>Lead the group</b> membuat siswa mengikuti kartu yang Anda buka.',
    'Aktivitas interaktif tersimpan otomatis; <b>tautan dan file perlu Submit</b>.'
  ],
  tip: '<b>Bagian 2:</b> dua situasi langsung. Sofia akan meminta bantuan: Anda punya <b>30 detik</b> untuk menyelesaikan masing-masing.',
  explore: 'Jelajahi kelas dengan bebas →'
};
