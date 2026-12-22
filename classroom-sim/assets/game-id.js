/* ============================================================
   Classroom simulator · PART 2 (live situations) · ENGLISH texts
   Shared by every course. The engine is assets/game.js.
   Translate only the text inside quotes / backticks. Keep {placeholders}, HTML tags,
   and file names unchanged.
   ============================================================ */
window.GAME_TEXT = {
  startPart2: 'Mulai Bagian 2: situasi langsung →',
  backCourses: '← Pilih kursus lain',
  skipGuide: 'Sudah mengikuti panduan? Langsung ke situasi langsung →',
  shareTip: 'Bagikan layar',
  annotTip: 'Anotasi',
  chatTip: 'Chat',
  part: 'Bagian 2 · Situasi {n}/{total}',
  score: '⭐ {n}/{total}',
  timer: '⏱ {s}s',

  intro: {
    kicker: 'Bagian 2',
    title: '🎮 Situasi langsung',
    text: 'Sekarang pelajarannya berlangsung. Sofia akan meminta bantuan Anda <b>dua kali</b>. Dengarkan dia dan selesaikan tiap situasi dengan alat Classroom.',
    rules: [
      '🔊 <b>Keraskan volume</b> dan dengarkan baik-baik: Sofia berbicara.',
      '⏱ Anda punya <b>30 detik</b> untuk tiap situasi. Waktu mulai saat dia selesai berbicara.',
      '🧰 Gunakan yang biasa Anda pakai di kelas sungguhan: <b>chat</b>, <b>berbagi layar</b> dan alat <b>anotasi</b>, <b>Lead the group</b>.',
      '⭐ Setiap situasi yang selesai bernilai satu poin. Anda perlu <b>keduanya (2 dari 2)</b> untuk menyelesaikan simulator.'
    ],
    btn: 'Mulai situasi 1 →'
  },

  alert: '🔔 <b>Sofia butuh bantuan!</b> Anda punya <b>30 detik</b> untuk menyelesaikannya.',
  sharing: '🔴 Anda sedang membagikan layar',
  stopShare: 'Berhenti berbagi',
  annotOn: '✏️ Anotasi aktif: klik di layar untuk menunjuk sesuatu.',
  annotNeedsShare: 'Bagikan layar dulu untuk memakai alat anotasi.',
  chatTitle: 'Chat',
  chatPh: 'Tulis pesan…',
  send: 'Kirim',
  you: 'Anda',

  situations: [
    { audio: 'audio/Situation_1.mp3',
      says: 'Tolong, saya butuh bantuan! Saya tidak menemukan di mana melihat aktivitasnya. Saya hanya melihat kamera Anda.',
      badge: '📷 Tampilan Classroom',
      reply: 'Oh, sekarang kelihatan! Saya sudah di Assignments. Terima kasih! 😊',
      win: { title: 'Pilihan yang tepat!', text: 'Sofia masih berada di tampilan <b>Classroom</b>, yang hanya menampilkan kamera. Aktivitas ada di tab <b>Assignments</b>, dan sekarang dia sudah di sana.' },
      fail: { title: 'Usaha yang bagus!', text: 'Sofia masih di tampilan <b>Classroom</b>, jadi dia hanya melihat kamera. Yang bisa Anda lakukan:',
        options: ['💬 <b>Tulis di chat</b> agar dia membuka tab <b>Assignments</b>.', '🖥️ <b>Bagikan layar Anda</b> dan, dengan alat <b>anotasi</b>, tunjuk tab <b>Assignments</b>.'] } },
    { audio: 'audio/Situation_2.mp3',
      says: 'Saya butuh bantuan! Saya bingung. Aktivitas di layar saya tidak sama dengan yang Anda jelaskan.',
      badge: '👀 Di kartu lain',
      reply: 'Sekarang saya melihat kartu yang sama dengan Anda! 👍',
      win: { title: 'Pilihan yang tepat!', text: 'Sofia sudah di Assignments, tetapi tidak sedang <b>mengikuti</b> Anda. Dengan <b>Lead the group</b> menyala, dia melihat kartu yang sama dengan Anda, ke mana pun Anda pindah.' },
      fail: { title: 'Usaha yang bagus!', text: 'Sofia sudah di Assignments, tetapi di kartu lain: dia tidak mengikuti Anda. Yang bisa Anda lakukan:',
        options: ['🔗 Nyalakan <b>Lead the group</b> (mode ikuti): Sofia melihat kartu yang sama, dan saat Anda pindah, dia ikut pindah.'] } }
  ],
  next: 'Situasi berikutnya →',
  seeResult: 'Lihat hasil saya →',

  end: {
    kicker: 'Simulator selesai',
    title: '🏆 Anda telah menyelesaikan simulator Classroom!',
    score: 'Anda menyelesaikan {n} dari {total} situasi.',
    text: '<p>Sekarang tutup jendela ini dengan <b>✕ Tutup</b> di atas dan jawab <b>survei akhir</b> di pelatihan.</p>',
    replay: '↺ Mainkan situasi lagi',
    explore: 'Jelajahi kelas dengan bebas →',
    /* Fewer than 2 points: the simulator is not finished */
    failKicker: 'Belum selesai',
    failTitle: '🔁 Hampir! Coba lagi situasinya',
    failText: '<p>Anda perlu menyelesaikan <b>kedua situasi</b> untuk menuntaskan simulator.</p><p>🔊 <b>Keraskan volume</b> dan dengarkan baik-baik ucapan Sofia, lalu pikirkan: alat Classroom mana yang menyelesaikannya?</p>',
    tryAgain: '↺ Coba lagi situasinya'
  }
};
