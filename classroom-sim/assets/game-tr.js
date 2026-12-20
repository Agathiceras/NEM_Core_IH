/* ============================================================
   Classroom simulator · PART 2 (live situations) · TÜRKÇE texts
   Shared by every course. The engine is assets/game.js.
   Translate only the text inside quotes / backticks. Keep {placeholders}, HTML tags,
   and file names unchanged.
   Sofia's audio stays in English; the "says" lines are her on-screen captions.
   ============================================================ */
window.GAME_TEXT = {
  startPart2: 'Bölüm 2’yi başlat: canlı durumlar →',
  backCourses: '← Başka bir kurs seç',
  skipGuide: 'Rehberi zaten tamamladınız mı? Doğrudan canlı durumlara geçin →',
  shareTip: 'Ekranı paylaş',
  annotTip: 'Açıklama ekle',
  chatTip: 'Sohbet',
  part: 'Bölüm 2 · Durum {n}/{total}',
  score: '⭐ {n}/{total}',
  timer: '⏱ {s} sn',

  intro: {
    kicker: 'Bölüm 2',
    title: '🎮 Canlı durumlar',
    text: 'Şimdi ders canlı. Sofia sizden <b>iki kez</b> yardım isteyecek. Onu dinleyin ve her durumu Classroom araçlarıyla çözün.',
    rules: [
      '🔊 <b>Sesi açın</b> ve dikkatle dinleyin: Sofia konuşuyor (İngilizce, altyazılı).',
      '⏱ Her durum için <b>30 saniyeniz</b> var. Süre, Sofia konuşmasını bitirdiğinde başlar.',
      '🧰 Gerçek bir derste kullanacağınız araçları kullanın: <b>sohbet</b>, <b>ekran paylaşımı</b> ve <b>açıklama</b> aracı, <b>Lead the group</b>.',
      '⭐ Çözdüğünüz her durum size bir puan kazandırır. Simülatörü bitirmek için <b>iki durumu da (2/2)</b> çözmeniz gerekir.'
    ],
    btn: '1. durumu başlat →'
  },

  alert: '🔔 <b>Sofia’nın yardıma ihtiyacı var!</b> Çözmek için <b>30 saniyeniz</b> var.',
  sharing: '🔴 Ekranınızı paylaşıyorsunuz',
  stopShare: 'Paylaşımı durdur',
  annotOn: '✏️ Açıklama açık: bir şeyi göstermek için ekrana tıklayın.',
  annotNeedsShare: 'Açıklama aracını kullanmak için önce ekranınızı paylaşın.',
  chatTitle: 'Sohbet',
  chatPh: 'Bir mesaj yazın…',
  send: 'Send',
  you: 'Siz',

  situations: [
    { audio: 'audio/Situation_1.mp3',
      says: 'Yardım eder misiniz lütfen! Etkinlikleri nerede göreceğimi bulamıyorum. Sadece sizin kameranızı görüyorum.',
      badge: '📷 Classroom görünümü',
      reply: 'Ah, şimdi gördüm! Assignments’tayım. Teşekkürler! 😊',
      win: { title: 'Harika seçim!', text: 'Sofia hâlâ yalnızca kameraları gördüğü <b>Classroom</b> görünümündeydi. Etkinlikler <b>Assignments</b> sekmesinde ve şimdi orada.' },
      fail: { title: 'İyi deneme!', text: 'Sofia hâlâ <b>Classroom</b> görünümündeydi, bu yüzden yalnızca kameraları görüyordu. Şunları yapabilirdiniz:',
        options: ['💬 <b>Sohbete</b>, <b>Assignments</b> sekmesini açması gerektiğini <b>yazmak</b>.', '🖥️ <b>Ekranınızı paylaşıp</b> <b>açıklama</b> aracıyla <b>Assignments</b> sekmesini göstermek.'] } },
    { audio: 'audio/Situation_2.mp3',
      says: 'Yardım edin! Kayboldum. Ekranımda gördüğüm etkinlik sizin anlattığınızla uyuşmuyor.',
      badge: '👀 Başka bir kartta',
      reply: 'Şimdi sizinle aynı kartı görüyorum! 👍',
      win: { title: 'Harika seçim!', text: 'Sofia Assignments’taydı ama sizi <b>takip etmiyordu</b>. <b>Lead the group</b> açıkken, nereye giderseniz gidin sizinle aynı kartı görür.' },
      fail: { title: 'İyi deneme!', text: 'Sofia Assignments’taydı ama başka bir karttaydı: sizi takip etmiyordu. Şunu yapabilirdiniz:',
        options: ['🔗 <b>Lead the group</b>’u (takip modu) açmak: Sofia sizinle aynı kartı görür ve siz ilerledikçe o da ilerler.'] } }
  ],
  next: 'Sonraki durum →',
  seeResult: 'Sonucumu gör →',

  end: {
    kicker: 'Simülatör tamamlandı',
    title: '🏆 Classroom simülatörünü tamamladınız!',
    score: '{total} durumdan {n} tanesini çözdünüz.',
    text: '<p>Şimdi bu pencereyi üstteki <b>✕ Kapat</b> ile kapatın ve eğitimdeki <b>son anketi</b> yanıtlayın.</p>',
    replay: '↺ Durumları tekrar oyna',
    explore: 'Sınıfı serbestçe keşfedin →',
    /* Fewer than 2 points: the simulator is not finished */
    failKicker: 'Henüz bitmedi',
    failTitle: '🔁 Az kaldı! Durumları tekrar deneyin',
    failText: '<p>Simülatörü bitirmek için <b>iki durumu da</b> çözmeniz gerekir.</p><p>🔊 <b>Sesi açın</b> ve Sofia’nın söylediklerini dikkatle dinleyin — sonra düşünün: bunu hangi Classroom aracı çözer?</p>',
    tryAgain: '↺ Durumları tekrar dene'
  }
};
