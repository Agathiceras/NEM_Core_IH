/* ============================================================
   Mini-courses Classroom simulator · PIXEL ART · Lesson 1 · TÜRKÇE
   Source: Mini Cursos/Pixel Art.txt (Lesson 1 “Coin reward animation”).
   The Teacher notes are shortened and the parallel-format lines were removed.
   Translate only the text inside quotes / backticks. Keep HTML tags, ${...} placeholders,
   keys, ids, file names and URLs unchanged.
   ============================================================ */
window.CONTENT = { lang: 'tr' };

/* =========================================================
   INTERFACE STRINGS
   ========================================================= */
CONTENT.ui = {
  title: 'Classroom Simülatörü · Yeni ders formatı',
  headerTitle: 'Yeni formatta ders · Classroom',
  online: '2 çevrimiçi',
  guideChip: 'Bölüm 1 · Ders rehberi',
  freeChip: 'Serbest keşif',
  leave: 'Leave',
  classroom: 'Classroom',
  assignments: 'Assignments',
  prevTask: 'Previous task',
  nextTask: 'Next task',
  leadGroup: 'Lead the group',
  endSession: 'End session',
  student: 'Sofia',
  tutorInitial: 'E',
  tutorYou: 'Eğitmen (siz)',
  following: 'Following the teacher',
  platformLang: 'TR ˅',
  platformUser: 'Eğitmen',
  teacherNotes: 'Teacher notes',
  submit: '✔ Submit',
  check: '✔ Check',
  sent: '✓ Sent',
  choose: 'Seç…',
  upload: 'Dosyayı buraya bırak veya yüklemek için tıkla',
  coachStep: (n, total) => `Ders rehberi · ${n}/${total}`,
  next: 'İleri →',
  skip: 'İleri →',
  back: '← Geri',
  replay: '↺ Rehberi tekrar oynat',
  clickHint: '👆 Vurgulanan öğeye tıklayın (veya İleri’yi kullanın)',
  openSections: (opened, total) => `Tüm bölümleri açın (${opened}/${total})`,
  scrollEndNotes: 'Notların sonuna kadar kaydırın',
  scrollEndCard: 'Kartın sonuna kadar kaydırın'
};

/* Start card (the introduction is in the training, above the simulator) */
CONTENT.start = {
  kicker: 'Classroom simülatörü · Bölüm 1',
  title: 'Yeni formatta bir ders',
  text: 'Sofia <b>yeni formatta</b> bir derse katıldı: dersin tamamı kartlardadır, slayt yoktur. Classroom’da bu dersi nasıl yürüttüğünüzü eğitmen görünümünden görmek için rehberi takip edin. Ardından Bölüm 2’de iki canlı durumu çözeceksiniz.',
  btn: 'REHBERİ BAŞLAT →'
};

/* =========================================================
   LESSON CARDS — Pixel Art, Lesson 1 “Coin reward animation”
   ========================================================= */
CONTENT.activities = ({ M, tnotes, spoiler, media, banner, ul, ol, test, group, example, checklist, order, choice, dnd, input, fileBox, cols, purple, video, table }) => {
  // The notes of one card: time, goal, check-in question and the three usual sections
  const cn = (title, time, goal, ask, calls, worked, behind) => tnotes(
    `<h2>“${title}” kartı</h2><p><strong>⏱ ${time}</strong></p><p><strong>🎯</strong> ${goal}</p><p><strong>👀 Kontrol sorusu:</strong> ${ask}</p>` +
    spoiler('🤝 Öğrenci yardım isterse', table(['Öğrencinin gördüğü', 'Ne yapmalı'], calls)) +
    spoiler('✅ İşe yaradığını nasıl anlarsınız', `<p>${worked}</p>`) +
    spoiler('⏩ Öğrenci geride kalırsa', `<p>${behind}</p>`));
  const H = M('f90151a0-0f8c-4e89-ba29-26406a61f366.png'), H2 = M('c1f3d633-03d1-43e0-b536-93508980ce4c.png');
  const stuck = extra => spoiler('Bir şey çalışmıyor mu?', extra + '<p>Hâlâ takıldın mı? Elini kaldır ve eğitmenini çağır.</p>');
  const waiting = txt => purple(`⏳ <strong>Eğitmenini mi bekliyorsun?</strong> ${txt}`);

  return [
  /* ---------- 1 ---------- */
  { title:'Hazır mısın? İlk piksel görevin! 👾', html:
    tnotes(`
      <h1>Dersten önce: Ödül parası animasyonu</h1>
      <p><strong>Ders 1 / 5 · 60 dakika · 10 kart ve ödev</strong></p>
      <p><strong>Ders nasıl ilerler:</strong></p>
      ${ol(['<b>Açılış (00–05):</b> selamlaşma, hedef, öğrenciler Sparks’a giriş yapar.','<b>Ana çalışma:</b> 16×16 bir proje ve ısınma → dış hat → altın rengi ve sembol → ışık ve gölge → dönme 🏁 → kontrol → GIF, yayınlama, bağlantı.','<b>Kapanış (55–60):</b> sunum, jetonlar, ödev.'])}
      <p><strong>🏁 Ana sonuç:</strong> öğrencinin Pixel Studio’da kendi 16×16 madeni parası: basamaklı bir dış hat, altın rengi, bir sembol, sol üstten gelen ışık ve bir gölge. Para döner: 🟢 7. karttaki şemadan silüetleri kopyalayarak 4 kare; 🟡 yalnızca genişliklere bakarak 4 kare; 🔴 6 kare, parlama dönüşle birlikte hareket eder. GIF Sparks’ta yayınlanır (Private olabilir), bilgisayara kaydedilir ve bağlantı 9. karttadır.</p>
      ${spoiler('🗺 Ders akışı', table(['Zaman','Kart'], [['00–05','1 · İlk piksel görevin'],['05–12','2 · İlk pikseller'],['12–15','3 · Basit şekil, net karakter'],['15–20','4 · Dış hat'],['20–28','5 · Tasarım ve altın'],['28–35','6 · Işık ve derinlik'],['35–47','7 · Paranı canlandır 🏁'],['47–50','8 · Animasyonunu kontrol et'],['50–55','9 · Kaydet ve yayınla'],['55–60','10 · Jetonlar ve gelecek ders']]) + '<p>Öğrenciler çalışmalarını kontrol listeleri, karşılaştırma için bir resim ve kısa testlerle kontrol eder. Süreler yeni başlayan bir öğrenciye göredir.</p>')}
      ${spoiler('⏳ Zaman azsa: tüm ders için tek kural', '<p>1. kartta bir saat söyleyin: başlangıç + 45 dakika. O saatte öğrenciler çizdikleri kareyi bitirir ve 8. karta geçer. İki dönme karesi (para ve dar para) zaten bir dönüş gibi oynar, bu yüzden 2. kare asla atlanmaz. Sadece bir kare mi var? Öğrenci GIF yerine PNG yayınlar. <b>Asla atlanmaz:</b> 2. kare, yayınlama, jetonlar, ödev.</p>')}
      ${spoiler('🧑‍🎨 Öğrenci beklerken', table(['Nerede','Öğrenci ne yapar'], [['Sparks içeri almıyor (kart 1)','Kareli kâğıda 4×4 bir para çizer.'],['Başka bir öğrenciye yardım ediyorsunuz (kart 2–9)','Draft’ta (slot 0): koşu oyunu için bir kristal veya kalp.'],['Erken bitirdi (kart 7–9)','⭐ Bir sonraki animasyon seviyesi veya aynı tarzda ikinci bir ödül nesnesi.']]))}
      ${spoiler('📋 Dersten önce', ul(['Test öğrencisiyle Sparks’a giriş yapın ve Pixel Studio’yu bir kez açın: Studio’nun açıldığını ve 16×16 bir tuval oluşturulabildiğini kontrol edin.','Bir öğrencinin tüm programlar için 3 Studio slotu ve bir Draft’ı vardır. Bu ders bir slot ve Draft gerektirir.','<b>Slotlar, kurs boyunca tek kural:</b> yayınlanmış ve indirilmiş bir çalışma slotundan çıkarılabilir. Yayınlanmamış bir çalışmayı asla silmeyin.']))}
      ${spoiler('🛠 Teknik sorun çıkarsa', table(['Ne oldu','Ne yapmalı'], [['Sparks giriş sayfasını yine gösteriyor','Sayfayı bir kez yenileyin, sonra <b>Sign in with Kodland</b>. Hâlâ döngüde mi? Siz girişi düzeltirken öğrenci kâğıda çizer (1. kart bunu söyler).'],['Tüm Studio slotları dolu','Öğrenci, yayınlanmış ve indirilmiş bir çalışmanın slotunu temizler. Yayınlanmamış bir çalışmayı asla silmeyin.'],['Pixel Studio hiç açılmıyor','Öğrenci parayı kareli kâğıda çizer ve 9. karta bir fotoğrafını yükler. Sparks projesi dersten sonra sizinle birlikte yapılır.']]))}`, 'tn-first') +
    tnotes(`<h2>“İlk piksel görevin” kartı</h2><p><strong>⏱ 00–05 · açılış, sizinle birlikte</strong></p>${ol(['Ses ve görüntüyü kontrol edin. Ruh hâli numarasını sorun.','Hedefi söyleyin: “Bugün bir oyun için kendi paranı çizecek ve onu döndüreceksin.”','Dersin nasıl ilerlediğini söyleyin: öğrenciler kartlarda adım adım çalışır ve size ihtiyaç duyduklarında el kaldırır.','Son kartlar için saati söyleyin: başlangıç + 45 dakika. “Saat 17:45’te, ne yaptıysan onunla 8. karta geç.”','Öğrenciler butonla Sparks’a giriş yapar.'])}<p>5 dakika sonra Sparks hâlâ açılmadı mı? Öğrenci mor kutudaki kâğıt parayı çizer, siz de ilk fırsatta yardım edersiniz.</p>`) +
    banner(M('137a6776-301b-4017-98f7-7c9875d26ead.jpg')) +
    `<h1>Hazır mısın? İlk piksel görevin! 👾</h1><p>Bugün bir oyun parası çizecek ve onu döndüreceksin.</p>
     <h2>1. Merhaba de</h2><p>Kameranı ve mikrofonunu aç. Eğitmenine bir numara söyle: <strong>1</strong> 🚀 hazırım · <strong>2</strong> 👀 merak ediyorum · <strong>3</strong> 🤔 biraz heyecanlıyım.</p>
     <h2>2. Ders nasıl işliyor</h2><p>Bu kartlarla adım adım çalışırsın. Eğitmenine ihtiyacın olduğunda elini kaldır.</p><p>⏰ Eğitmeninin son kartlar için söylediği saati unutma.</p>
     <h2>3. Bu kursta neler yapacaksın</h2>` +
    cols([`<img src="${M('866551a8-495d-4804-8715-e01fb5e8cf89.gif')}" alt=""><strong>Ders 1</strong> · bir ödül parası`, `<img src="${M('eca108fe-d403-45f6-a9ef-19dcb65b596d.gif')}" alt=""><strong>Ders 2–3</strong> · kahramanın`, `<img src="${M('545ebd00-e4eb-43fe-8902-d3f6a4742ddd.gif')}" alt=""><strong>Ders 4–5</strong> · düşmanlar ve proje sayfan`]) +
    `<h2>4. Sparks’a giriş yap</h2>` + `<p style="text-align:center"><span class="link-btn2">Kodland Sparks</span></p><p><strong>Sign in with Kodland</strong> butonuna tıkla, sonra buraya geri dön.</p>` +
    purple('⏳ <strong>Sparks seni içeri almıyor mu?</strong> Kareli kâğıda 4×4 bir para çiz.') +
    spoiler('🎬 Bu kursta neler yapacağını izle', video(M('c0ff5ab6-b4a8-4b2a-b277-7e0abf2fc31d.mp4'))) +
    stuck(`<p><strong>Sparks giriş sayfasını yine gösteriyor.</strong> Sayfayı bir kez yenile. <strong>Sign in with Kodland</strong> ile giriş yap. Bu arada kâğıt paranı çiz.</p><p><strong>Mikrofonu veya kamerayı bulamıyorum.</strong> Ders penceresinin alt çubuğuna bak. 🎙️ veya 🎥 simgesine tıkla.</p><img src="${M('1021f4a8-1f6e-48fd-ac1c-1fc18847ab9a.png')}" alt="" style="max-width:50%">`)
  },

  /* ---------- 2 ---------- */
  { title:'İlk pikseller 🧪', html:
    cn('İlk pikseller', '05–12 · öğrenciler kendi başına',
      'Öğrenci 16×16 bir Pixel Art projesi oluşturur ve bir yıldız ile bir elma çizer. Amaç: net bir şekil için birkaç piksel yeterlidir. Burada hata yapmak sorun değil.',
      'yıldıza bakın ve sorun: “Bir arkadaşın, etiket olmadan bunun yıldız olduğunu anlar mı?”',
      [['Studio’da boş slot yok','Yayınlanmış ve indirilmiş bir çalışmanın slotunu temizleyin. Yayınlanmamış bir çalışmayı asla silmeyin.'],['Tuval 16×16 değil','Yeni bir proje oluşturun ve 16×16’yı seçin.'],['Bir aracı bulamıyor','Karttaki kopya kâğıdı açılır bölümü.'],['Pixel Studio açılmıyor','Öğrenci kareli kâğıda çizer. Paranın fotoğrafı 9. karta yüklenir.']],
      '16×16 bir tuval açık. Yıldız (en fazla 3 renk) ve elma (en fazla 4 renk) etiket olmadan anlaşılıyor. Şekiller kaba olabilir.',
      '12. dakikada yıldız yeterlidir. Elma ve dinozor bekleyebilir.') +
    banner(H) +
    `<h1>İlk pikseller 🧪</h1><p class="lead-line">⏱ 7 dakika · 🎨 Piksel yolu: 1 / 8</p><p>Isınmak için iki hızlı çizim. Hata yapmak sorun değil.</p><p>🖍 <strong>Pixel Studio yok mu?</strong> Kareli kâğıda çiz.</p>
     <h2>1. Bir proje oluştur</h2>` +
    media(M('6f288680-efee-4df4-9f6d-73ba1382cc24.png'), '<p>Sparks’ta üstteki <strong>Studio</strong>’ya tıkla.</p>') +
    media(M('435504f0-31c3-4abe-88b1-661c764fc777.png'), '<p>Boş bir slot seç → <strong>Pixel Art</strong> → <strong>16 × 16</strong>.</p>') +
    `<h2>2. Bir yıldız çiz ⭐</h2><p><strong>Pencil</strong> (kalem) aracını al. En fazla 3 renkle bir yıldız çiz.</p>` +
    spoiler('İlk denemenden sonra aç', '<p>Ortadaki bir pikselle veya küçük bir baklava şekliyle başla, sonra uçları ekle. Uçlar sığmıyor mu? Onları kısalt.</p>') +
    `<h2>3. Bir elma çiz 🍎</h2><p>Tuvali temizle. En fazla 4 renkle, sapı ve yaprağı olan bir elma çiz.</p>` +
    spoiler('İlk denemenden sonra aç', '<p>Önce basit, yuvarlak bir şekil çiz. Üstten ve alttan birkaç piksel sil. Sonra bir sap ve bir yaprak ekle.</p>') +
    `<h2>✅ Kendini kontrol et</h2>` + checklist(['Bir arkadaşım yıldızımı etiket olmadan anlar','Elmamın bir sapı ve bir yaprağı var']) +
    waiting('Draft’ta (slot 0) bir kristal veya bir kalp çiz.') +
    spoiler('⭐ Erken mi bitirdin?', '<p>Küçük bir dinozor çiz: kafa, gövde, kuyruk, iki bacak ve senin seçeceğin bir özellik.</p>') +
    spoiler('🧰 Editör kopya kâğıdı', ul(['<strong>Pencil</strong> (kalem) pikselleri elle ekler.','<strong>Eraser</strong> (silgi) ihtiyacın olmayanı siler.','<strong>Fill</strong> (doldur) kapalı bir alanı doldurur.','<strong>Eyedropper</strong> (damlalık) resimden bir renk alır.','<strong>Line, square and circle</strong> (çizgi, kare ve daire) düzgün şekiller yapmana yardım eder.','<strong>Light and shade</strong> (açık ve koyu) rengi daha açık veya daha koyu yapar.','<strong>Grid</strong> (ızgara) tek tek pikselleri gösterir.','Geri al: 🪟 Ctrl + Z, 🍎 Cmd + Z.','Ayna modu, para gibi iki tarafı aynı olan şeylerde yardımcı olur.']) + `<img src="${M('9c724534-29dd-40c4-89c1-74dbca616559.gif')}" alt="" style="max-width:75%"><img src="${M('43b3078d-a2f5-4085-8e7a-d183a0fcbd47.png')}" alt="" style="max-width:50%">`) +
    stuck('<p><strong>Boş slot yok mu?</strong> Yayınladığın ve indirdiğin bir çalışmayı bul. Onun slotunu temizle.</p><p><strong>Tuvalim 16 × 16 değil.</strong> Yeni bir proje oluştur ve <strong>16 × 16</strong>’yı seç.</p><p><strong>Pixel Studio açılmıyor.</strong> Kareli kâğıda çiz. Paranın fotoğrafını 9. karta yükleyeceksin.</p>')
  },

  /* ---------- 3 ---------- */
  { title:'Basit şekil, net karakter ✨', html:
    cn('Basit şekil, net karakter', '12–15 · öğrenciler kendi başına',
      'Öğrenci kursun kuralını öğrenir: şekil basit ama karakter yine de net. Sonra para çizme adımlarını sıraya koyar.',
      '“Elmanı elma yapan 2–3 özellik hangileri?”',
      [['Sıralama testi “yanlış” diyor','Sorun: “Doldurmadan önce neye ihtiyacın var? Işık ve gölgeden önce neye ihtiyacın var?”']],
      'Sıra doğru: dış hat → altın rengi ve sembol → gölge → parlama.',
      'Öğrenci üç kuralı okur ve testi yapar. Bir dakika yeterlidir.') +
    banner(H) +
    `<h1>Basit şekil, net karakter ✨</h1><p class="lead-line">⏱ 3 dakika · 🎨 Piksel yolu: 2 / 8</p>
     <img class="center-img" src="${M('623a08f5-ed39-4a2b-87cf-08e38fecccb8.jpg')}" alt="">
     <h2>Üç kural</h2>` +
    ol(['<strong>Silüeti sadeleştir.</strong> 2–4 ana özelliği koru.','<strong>Köşegenleri tek piksellik basamaklarla yap.</strong>','<strong>Birbirine uyan az sayıda renk kullan.</strong>']) +
    `<h2>✅ Para çizme adımlarını sıraya koy</h2>` +
    order(['Gölge tarafına koyu pikseller ekle.','Basamaklı bir dış hat çiz.','Işığın geldiği tarafa açık pikseller ekle.','Parayı bir ana renkle doldur ve bir sembol ekle.']) +
    stuck('<p><strong>Test sıranın yanlış olduğunu söylüyor.</strong> Düşün: doldurmadan önce neye ihtiyacın var? Tekrar dene.</p>')
  },

  /* ---------- 4 ---------- */
  { title:'Dış hat ⬛', html:
    cn('Dış hat', '15–20 · öğrenciler kendi başına',
      'Öğrenci temiz bir 16×16 tuvale kapalı, yuvarlak bir dış hat çizer: köşegenlerde basamaklar, içinde bir sembol için boşluk.',
      'öğrenciden uzaklaştırmasını isteyin: “Uzaktan yuvarlak görünüyor mu?”',
      [['Daire düzgün değil','Sol ve sağ yarıları karşılaştırın. Ayna modu veya bir yarıyı silip yeniden çizmek.'],['Circle aracı fazla yumuşak veya fazla ince bir şekil veriyor','Sorun değil. Tek pikselleri Pencil ile elle düzeltin.']],
      'Dış hat kapalı (boşluk yok), koyu ve yuvarlak. Köşegenler basamaklı, dışarı taşan tek piksel yok. İçinde bir sembol için yer var.',
      'Circle aracı veya ayna modu kullanılabilir: kapalı bir dış hat, elle çizmekten daha önemlidir.') +
    banner(H) +
    `<h1>Dış hat ⬛</h1><p class="lead-line">⏱ 5 dakika · 🎨 Piksel yolu: 3 / 8</p>
     <img class="center-img" src="${M('19e6b412-ec0d-4bf1-91a2-b3b560022a1b.png')}" alt="" style="max-width:240px;image-rendering:pixelated">
     <h2>1. Koyu bir renk seç</h2><p>Tuvalini temizle. Koyu bir renk seç.</p>
     <h2>2. Bir daire çiz</h2><p>Elle, <strong>Circle</strong> (daire) aracıyla ya da ayna moduyla çiz (kopya kâğıdı: 2. kart).</p>
     <h2>✅ Kendini kontrol et</h2>` +
    checklist(['Dış hat kapalı, hiç boşluk yok','Köşegenler basamaklardan oluşuyor','İçinde bir sembol için yer var']) +
    waiting('Kristalin veya kalbin üzerinde çalış.') +
    stuck('<p><strong>Dış hat düzgün görünmüyor.</strong> Sol ve sağ yarıları karşılaştır. Dışarı taşan tek piksellere bak. Ayna modunu aç ya da bir yarıyı silip yeniden çiz.</p>')
  },

  /* ---------- 5 ---------- */
  { title:'Tasarım ve altın 🟡', html:
    cn('Tasarım ve altın', '20–28 · öğrenciler kendi başına',
      'Öğrenci bir sembol ve bir altın stili seçer, palet testini yapar, parayı altın rengiyle doldurur ve sembolü çizer.',
      '“Neden bu sembol? Paran oyunda ne kazandırıyor?”',
      [['Doldurma tüm tuvali kapladı','Dış hatta bir boşluk var. Geri alın, boşluğu bulun, pikseli ekleyin, tekrar doldurun.'],['Sembol sığmıyor','Daha basit bir sembol: 3–5 piksel yükseklik yeterli.'],['Sembol seçemiyor','Yıldız, şimşek, kalp veya takma adının ilk harfi.']],
      'Para ana altın tonuyla dolu. Sembol ortada ve öğrenci uzaklaştırdığında net. Palette en az üç ton var: koyu, ana, açık.',
      'Sembol olarak bir yıldız veya ilk harf. Palet testi dersin sonuna kalabilir.') +
    banner(H) +
    `<h1>Tasarım ve altın 🟡</h1><p class="lead-line">⏱ 8 dakika · 🎨 Piksel yolu: 4 / 8</p>
     <h2>1. Tasarımını seç</h2><p><strong>Sembol:</strong> bir yıldız, şimşek, bir kalp, adının ilk harfi veya kendi fikrin.</p><p><strong>Altın:</strong> parlak, eski veya sihirli; üç tonda: koyu, ana, açık. Araç: <strong>Light and shade</strong> (açık ve koyu), 2. kart.</p>
     <h2>2. Her ismi kendi paletine sürükle</h2>` +
    dnd(['Altın para','Buz kristali','Orman tılsımı'], [M('b3a9e6e6-43e6-4799-a72b-42675c586c14.jpg'), M('9b975230-3d50-49d1-9f87-dc07cddd9a54.jpg'), M('b75a2d1f-a4cb-4f3d-a126-1ed088ef5148.jpg')]) +
    `<h2>3. Altınla doldur</h2>` + media(M('2ae68c74-e86c-47d7-8993-ce0a9348e050.png'), '<p><strong>Fill</strong> (doldur) aracını ve ana altın tonunu al. Dış hattın içine tıkla.</p>', 'narrow') +
    `<h2>4. Sembolünü ekle</h2><p>Sembolünü <strong>Pencil</strong> ile ortaya çiz.</p>
     <h2>✅ Kendini kontrol et</h2>` + checklist(['Sadece para altın renginde, arka plan değil','Uzaklaştırınca sembolümü hâlâ görüyorum']) +
    waiting('Kristaline veya kalbine üç ton ver.') +
    stuck('<p><strong>Doldurma tüm tuvali kapladı.</strong> Dış hatta bir boşluk var. Geri al (🪟 Ctrl + Z, 🍎 Cmd + Z), boşluğu bul, eksik pikseli ekle ve tekrar doldur.</p><p><strong>Sembolüm sığmıyor.</strong> Daha basit yap: 3–5 piksel yükseklik yeterli.</p>')
  },

  /* ---------- 6 ---------- */
  { title:'Işık ve derinlik 💡', html:
    cn('Işık ve derinlik', '28–35 · öğrenciler kendi başına',
      'Öğrenci bir gölge ve bir parlama ekler. <strong>Kursun her dersinde ışık sol üstten gelir</strong>: parlama paranın sol üstünde, gölge sağ altındadır. Aynı kural kahraman, düşmanlar ve arka plan için de geçerlidir.',
      '“Işığın nereden geliyor? Parmağınla göster.”',
      [['Para düz görünüyor','Gölge ile ana altın rengi birbirine çok yakın. Daha koyu bir gölge tonu.'],['Parlama büyük beyaz bir leke','İki veya üç açık piksel yeterli.'],['AI mentor açılmıyor','Karttaki açılır bölümde bulunan üç fikir.']],
      'Dış hattın içinde, alt ve sağ kenarlarda daha koyu bir ton. Sol üstte birkaç açık piksel. Test yapılmış.',
      'Sağ altta kısa bir gölge çizgisi ve sol üstte 2 açık piksel yeterli.') +
    banner(H) +
    `<h1>Işık ve derinlik 💡</h1><p class="lead-line">⏱ 7 dakika · 🎨 Piksel yolu: 5 / 8</p><p>☀️ Bu kursta ışık her zaman <strong>sol üstten</strong> gelir.</p>
     <h2>1. Gölge ekle</h2><p>Koyu altın rengini dış hattın içinde, alt ve sağ kenarlarda kullan.</p>
     <h2>2. Parlama ekle</h2><p>Sol üste 2–3 açık piksel ekle, büyük beyaz bir leke değil.</p>
     <h2>✅ Her biri ne işe yarar?</h2>` +
    group([['Basamaklı dış hat','şekli düzgün yapar'],['Gölge','daha az ışık alan tarafı gösterir'],['Parlama','en çok ışık alan kısmı gösterir']]) +
    waiting('Kristaline veya kalbine bir gölge ve bir parlama ekle.') +
    spoiler('🤖 Takıldın mı? AI mentora sor', '<p>Önce kendin dene. Sonra Studio’da <strong>AI mentor</strong>’u aç. Çizimini görür ve açıklar ama senin yerine çizmez.</p>' + example('Örnek', '“16 × 16 bir altın para çiziyorum. Işık sol üstten geliyor. Param düz görünüyor. Kontrol etmem gereken 3 şey söyle.”') + '<p><strong>AI mentor açılmıyor mu?</strong> Şu 3 şeyi kontrol et: Gölge ana altın renginden çok daha koyu mu? Parlama sadece 2–3 piksel mi? Gölge ve parlama karşı taraflarda mı?</p>') +
    stuck('<p><strong>Param hâlâ düz görünüyor.</strong> Gölge tonunu daha koyu yap.</p><p><strong>Dış hattın üzerine boyadım.</strong> Geri al (🪟 Ctrl + Z, 🍎 Cmd + Z) ve sadece içini boya.</p>')
  },

  /* ---------- 7 ---------- */
  { title:'Paranı canlandır 🏁', html:
    cn('Paranı canlandır 🏁', '35–47 · ana çalışma, öğrenciler kendi başına',
      'Para döner. Herkes 4 kare yapar: para → dar → kenar → dar. 🟢 silüetleri şemadan piksel piksel kopyalar. 🟡 onları yalnızca genişliklere bakarak çizer. 🔴 6 kare yapar ve parlama dönüşle birlikte hareket eder. <strong>Dönme genişlikleri:</strong> 🟢 ve 🟡 senin paran → 8 → 2 → 8 piksel genişlik, yükseklik aynı kalır. 🔴 senin paran → 10 → 6 → 2 → 6 → 10. 4. kare, 2. karenin kopyasıdır.',
      'yaklaşık 40. dakikada öğrenciyle birlikte Play’e basın: “Yükseklik aynı kalıyor mu? Işık hâlâ sol üstte mi?”',
      [['Bir kareyi nasıl kopyalayacağını bulamıyor','Tuvalin altında, karelerin yanındaki Duplicate frame (kareyi çoğalt) butonu.'],['Bir kareyi sona taşıyamıyor','Kare şeridinde sürüklesin. Sürüklenmiyor mu? 3. kare bitince 2. kareyi çoğaltsın: kopya onun arkasına gelir.'],['Oynatınca para yukarı veya aşağı zıplıyor','Bir karede yükseklik değişmiş. Üst ve alt satırları 1. kareyle karşılaştırın.'],['Dönme, paranın dönmesi gibi değil incelmesi gibi görünüyor','Her karede gölgeyi sağ tarafta tutsun. Kenar karesinde koyu tarafı olan altın bir çizgi.'],['🟢 şemayı kopyalamak çok uzun sürüyor','1. ve 2. kareler zaten bir dönüş gibi oynar. 2. kareyi bitirsin, sonra 8. kart.']],
      '🟢 ve 🟡 aynı yükseklikte 4 kare, döngüde zıplama yok. 🔴 6 kare, her karede parlama paranın ışık alan tarafında. Zaman azsa: 2 kare yeterli.',
      'Söylediğiniz saatte öğrenci 2. kareyi bitirir ve 8. karta geçer. Sadece bir kare mi var? Öğrenci 9. kartta bir PNG yayınlar.') +
    banner(H) +
    `<h1>Paranı canlandır 🏁</h1><p class="lead-line">⏱ 12 dakika · 🎨 Piksel yolu: 6 / 8</p><p>Paran döner: <strong>dar, kenar, dar</strong>. Yükseklik aynı kalır.</p>
     <h2>Seviyeni seç</h2>` +
    choice([['🟢 Şemayı kopyala','Her kareyi şemadan piksel piksel kopyala. Sonra kendi paran gibi boya.'],['🟡 Sadece genişlikler','Şemaya bakma. 2. kare 8 piksel genişliğinde, 3. kare 2 piksel. Şekli kendin bul.'],['🔴 6 karede dönme','Genişlikler: senin paran → 10 → 6 → 2 → 6 → 10 piksel. Parlama dönüşle birlikte hareket eder.']]) +
    `<img class="center-img" src="${M('e616b4f1-6629-41d0-ab21-e60c275a874e.png')}" alt="Dönme şeması">
     <h2>1. Kareyi çoğalt</h2>` + media(M('9a08c77d-6673-48c9-b985-0fffd72c6af7.png'), '<p><strong>Duplicate frame</strong> (kareyi çoğalt) butonuna tıkla. Artık 2. karen var.</p>') +
    `<h2>2. 2. kare: dar para</h2><p>Kenarları sil. Dış hattı <strong>8 piksel genişliğinde</strong>, aynı yükseklikte çiz. Gölge sağda, ışık sol üstte.</p><p>⏰ Eğitmeninin söylediği saat geldi mi? 2. kareyi bitir, sonra 8. karta geç.</p>
     <h2>3. 3. kare: kenar</h2><p>2. kareyi çoğalt. Onu <strong>2 piksel genişliğinde</strong> yap: sağ tarafı koyu olan altın bir çizgi.</p>
     <h2>4. 4. kare ve oynat</h2><p>2. kareyi çoğalt ve kopyayı sona sürükle. <strong>Play</strong>’e tıkla ve hızı ayarla.</p>` +
    purple('⏳ <strong>Erken mi bitirdin?</strong> Bir sonraki seviyeyi dene ya da parıldayan bir kristal çiz.') +
    `<img class="center-img" src="${M('8c4d1ccc-8a8d-435d-bc5a-696112734647.gif')}" alt="" style="max-width:120px;image-rendering:pixelated">` +
    stuck('<p><strong>Duplicate frame’i bulamıyorum.</strong> Tuvalin altına, karelerin yanına bak.</p><p><strong>Para yukarı veya aşağı zıplıyor.</strong> Bir karede yükseklik değişmiş. Üst ve alt satırları 1. kareyle karşılaştır.</p><p><strong>Dönmüyor, inceliyor gibi görünüyor.</strong> Her karede gölgeyi sağ tarafta tut.</p>')
  },

  /* ---------- 8 ---------- */
  { title:'Animasyonunu kontrol et ✅', html:
    cn('Animasyonunu kontrol et', '47–50 · öğrenciler kendi başına',
      'Öğrenci animasyonu oynatır ve listeyle kontrol eder. Gerekirse bir şeyi düzeltir.',
      '“İşaretlemesi en zor olan madde hangisiydi?”',
      [['Para döngüde zıplıyor','Bir karede yükseklik değişmiş. Üst ve alt satırları 1. kareyle karşılaştırın.'],['Sadece bir kare var','Sorun değil, zaman az. 9. kart: bir PNG yayınlasın.']],
      'Tüm maddeler işaretli ya da öğrenci hangisinin eksik olduğunu ve nedenini biliyor.',
      'Bir kez Play ve liste. Sadece yukarı veya aşağı zıplama için düzeltme.') +
    banner(H) +
    `<h1>Animasyonunu kontrol et ✅</h1><p class="lead-line">⏱ 3 dakika · 🎨 Piksel yolu: 7 / 8</p>` +
    media(M('f3a19d95-0878-4094-9a4b-093186042076.gif'), '<p><strong>Play</strong>’e tıkla. 3 kez izle ve doğru olanları işaretle.</p>', 'narrow') +
    checklist(['Açıkça bir altın para','Yükseklik her karede aynı','Gölge her karede sağda','Hız doğru geliyor','Döngüde ani bir zıplama yok']) +
    stuck('<p><strong>Para yukarı veya aşağı zıplıyor.</strong> Her karenin üst ve alt satırlarını 1. kareyle karşılaştır ve düzelt.</p><p><strong>Sadece bir karem var.</strong> Sorun değil. 9. kartta bir PNG kaydet ve yayınla.</p>')
  },

  /* ---------- 9 ---------- */
  { title:'Kaydet ve yayınla 💾', html:
    cn('Kaydet ve yayınla', '50–55 · öğrenciler kendi başına',
      'Öğrenci GIF’i bilgisayara kaydeder, parayı Sparks’ta yayınlar (Private olabilir) ve bağlantıyı buraya yapıştırır. <strong>Dosya neden gerekli:</strong> yayınlanmış bir Pixel Studio çizimi Studio’da tekrar açılmaz. Daha sonra değiştirmek için öğrenci kaydettiği dosyayı yeni bir tuvale aktarır.',
      'öğrencinin yapıştırdığı bağlantıyı açın.',
      [['GIF’i bilgisayarda bulamıyor','Downloads (İndirilenler) klasörü. Zaten yayınladı mı? Parayı Sparks’ta açsın ve sayfasından indirsin.'],['Hangi kitleyi seçeceğini bilmiyor','Private olabilir. Siz yine de görürsünüz.'],['Sadece bir kare var','GIF yerine PNG kaydetsin, sonra yayınlasın.'],['Pixel Studio hiç açılmadı','Öğrenci kâğıt paranın fotoğrafını yükler.']],
      'Bağlantı parayı Sparks’ta açıyor. GIF (veya PNG) bilgisayarda: öğrenciden dosyayı göstermesini isteyin.',
      'Yayınlama asla atlanmaz. Zaman biterse yayınlamayı 10. karttaki sunumda bitirin.') +
    banner(H2) +
    `<h1>Kaydet ve yayınla 💾</h1><p class="lead-line">⏱ 5 dakika · 🎨 Piksel yolu: 8 / 8</p>
     <h2>1. GIF’i bilgisayarına kaydet</h2>` +
    media(M('993b55f8-6f64-410d-a5c9-28b5825a09fd.png'), '<p>Üstteki indirme butonuna tıkla. <strong>GIF</strong>’i seç ve <strong>Downloads</strong> (İndirilenler) klasörüne kaydet. Sadece bir kare mi var? <strong>PNG</strong>’yi seç.</p>') +
    `<p>Bu dosyayı sakla: yayınlanmış bir para Studio’da tekrar açılmaz.</p><h2>2. Sparks’ta yayınla</h2>` +
    media(M('abaf9cc9-5940-4631-b366-3621d12e3c6e.png'), '<p>Sağ üstteki <strong>Publish</strong> butonuna tıkla. Paran hakkında bir satır yaz. <strong>Private</strong> olabilir. <strong>Publish</strong>’e tıkla.</p>') +
    `<h2>3. Paranın bağlantısını yapıştır</h2><p>Paranı Sparks’ta aç. Tarayıcıdaki adresi kopyala.</p>` +
    input('Sparks’taki paranın bağlantısını yapıştır') + `<p><strong>Submit</strong>’e tıkla!</p><p>🖍 <strong>Bugün Pixel Studio yok muydu?</strong> Bunun yerine kâğıt paranın fotoğrafını yükle.</p>` + fileBox() +
    stuck('<p><strong>GIF’imi bulamıyorum.</strong> <strong>Downloads</strong> (İndirilenler) klasörüne bak. Zaten yayınladın mı? Paranı Sparks’ta aç ve sayfasından indir.</p><p><strong>Hangi kitle?</strong> <strong>Private</strong>’ı seç. Eğitmenin yine de görebilir.</p>')
  },

  /* ---------- 10 ---------- */
  { title:'Jetonlar ve gelecek ders 🪙', html:
    tnotes(`<h2>“Jetonlar ve gelecek ders” kartı</h2><p><strong>⏱ 55–60 · kapanış, sizinle birlikte</strong></p>${ol(['<strong>55–57 · Sunum.</strong> Parayı öğrenciyle birlikte izleyin. Geri bildirim: isim + ne iyi oldu + bir öneri. “Alex, şimşek sembolün küçükken bile net. Öneri: gölgeyi bir ton daha koyu yap.” Öğrencileri karşılaştırmayın.','<strong>57–58 · Jetonlar.</strong> Öğrenciye kaç jetonu olduğunu sorun.','<strong>58–59 · Değerlendirme.</strong> “En iyi hangi adım gitti? Bir sonraki oyun nesnende neyi değiştirirdin?”','<strong>59–60 · Ödev ve gelecek ders</strong>, her biri tek cümleyle.'])}<p><strong>Başarı:</strong> para net, dönüyor, çalışma yayınlanmış ve dosya kaydedilmiş.</p>`) +
    banner(H2) +
    `<h1>Jetonlar ve gelecek ders 🪙</h1><p>Paranı eğitmenine göster.</p><h2>Yaptığın her adım için bir jeton al</h2>` +
    checklist(['🪙 16 × 16 bir tuval oluşturdum','🪙 Basamaklı bir dış hat çizdim','🪙 Altın rengi, sembol, gölge ve parlama ekledim','🪙 Param dönüyor','🪙 Paramı kaydettim ve yayınladım']) +
    media(M('76f8f901-e3eb-4530-85ca-9bcf13cc0ab3.gif'), '<p>💬 Eğitmenine söyle: en iyi hangi adım gitti?</p>', 'narrow') +
    `<h2>🚀 Sırada ne var?</h2>` + cols(['<h3>🔭 Gelecek ders</h3>64 × 64 bir tuvalde kendi anime kahramanın.', '<h3>⚡ Ödev</h3>Oyunun için bir bulut veya bir çalı. Yaklaşık 20 dakika.'])
  },

  /* ---------- 11 ---------- */
  { title:'Ödev: bir arka plan öğesi ⛅', html:
    tnotes(`<h2>“Ödev” kartı</h2><p><strong>🎯</strong> Koşu oyunu için 32×32 bir bulut veya çalı, dersin adımlarıyla: dış hat, doldurma, gölge, parlama, sol üstten ışık. Sparks’ta yayınlanmış (Private olabilir), PNG bilgisayara kaydedilmiş.</p><p><strong>Kontrol:</strong> bağlantı açılıyor. Silüet etiket olmadan anlaşılıyor. En az bir koyu ve bir açık ton, sol üstten ışık. 🟡 iki nesne. 🔴 2 karelik bir GIF.</p><p><strong>Geri bildirim:</strong> isim + ne iyi oldu + bir öneri.</p>`) +
    banner(H2) +
    `<h1>Ödev: bir arka plan öğesi ⛅</h1><p>Oyun dünyanın küçük bir parçasını yap, bütün bir arka planı değil.</p>` +
    media(M('e2c57e0a-1318-4cc7-b547-f3c5eac1b09f.jpg'), '<p><strong>32 × 32</strong> bir tuvalde bir bulut veya bir çalı. Paran için kullandığın adımların aynısını kullan: dış hat, doldurma, gölge, parlama. Işık sol üstten!</p>') +
    `<h2>1. Seviyeni seç</h2>` +
    choice([['🟢 Bir nesne','Bir bulut veya bir çalı.'],['🟡 İki nesne','Aynı dış hat rengi ve aynı ışıkla bir bulut ve bir çalı.'],['🔴 Hareket ediyor','İkinci bir kare ekle: çalı rüzgârda sallansın veya bulut 1 piksel kaysın. GIF olarak kaydet.']]) +
    `<h2>2. Kaydet ve yayınla</h2><p>Bilgisayarına bir <strong>PNG</strong> kaydet (🔴 için GIF). Sonra Sparks’ta <strong>Publish</strong> yap, <strong>Private</strong> olabilir.</p>
     <h2>3. Bağlantıyı yapıştır</h2>` + input('Sparks’taki çalışmanın bağlantısını yapıştır') + `<p><strong>Submit</strong>’e tıkla!</p>
     <h2>✅ Kendini kontrol et</h2>` + checklist(['Şekil etiket olmadan anlaşılıyor','Bir koyu ve bir açık tonu var','Işık sol üstten geliyor','Dosya bilgisayarıma kaydedildi'])
  }
  ];
};

/* =========================================================
   GUIDED TOUR STEPS
   Translate title, text and btn. Keep target / accept / read / side / wide / next / last as they are.
   ========================================================= */
CONTENT.guide = [
  { title:'Sınıfa hoş geldiniz', next:true,
    text:'Bu, eğitmen olarak sizin görünümünüzden <b>Classroom</b>. Sofia <b>yeni formatta</b> bir derse katıldı.<br><br>Dersi yürütmek için gereken her şey <b>ders kartlarının içinde</b>. Hadi onları açalım.<br><br><small>Rehberde istediğiniz zaman ilerlemek veya geri dönmek için <b>← Geri</b> ve <b>İleri →</b> butonlarını kullanın.</small>' },
  { title:'Ders materyallerini açın', target:'.tb-group', accept:['openTasks','toggleDropdown'],
    text:'Ders materyalleri <b>Assignments</b> bölümündedir. <b>Assignments</b>’a tıklayın.' },
  { title:'İlk kartı seçin', target:'#dd-0', accept:['pickActivity:0'],
    text:'Bu, dersin kart listesidir, sırasıyla: 10 kart ve ödev.<br><br><b>İlk karta</b> tıklayın.' },
  { title:'Aynı kartın iki görünümü', next:true, wide:true,
    text:'Devam etmeden önce: Sofia ile aynı karttasınız ama aynı şeyi görmüyorsunuz.' +
      `<div class="views">
        <div class="view"><div class="vh">👩‍🏫 <b>Sizin</b> gördüğünüz</div>
          <div class="mock"><div class="m-tn">Teacher notes<small>yalnızca sizin için</small></div><div class="mk-c">Kart içeriği</div></div></div>
        <div class="view"><div class="vh">👧 <b>Sofia’nın</b> gördüğü</div>
          <div class="mock"><div class="mk-c">Kart içeriği</div></div></div>
      </div>` +
      '<ul class="c-list"><li><b>Turuncu kesikli çerçeveli</b> kutular <b>Teacher notes</b>’tur (eğitmen notları). Bu kursta her kartın <b>en üstünde</b> yer alırlar.</li><li>Onları yalnızca siz görürsünüz. Sofia yalnızca kart içeriğini görür.</li><li>Her kartın kendi notları vardır: dersten önce onları okuyun.</li></ul>' },
  { title:'Tüm dersin notları', target:'#taskScroll', side:true, read:{ scope:'#tn-first' },
    text:'İlk kart <b>tüm dersin</b> notlarıyla başlar: ders nasıl ilerler, <b>ana sonuç 🏁</b> ve beş bölüm — dakikalarıyla birlikte <b>ders akışı</b>, <b>zaman azsa</b> ne yapılacağı, öğrencinin <b>beklerken</b> ne yaptığı, <b>dersten önce</b> neyin kontrol edileceği ve <b>teknik sorun çıkarsa</b> ne yapılacağı.<br><br><b>Tüm bölümleri açın</b> ve <b>notların sonuna kadar kaydırın</b>.' },
  { title:'Açılış ve Sofia’nın gördüğü', target:'#taskScroll', side:true, read:{},
    text:'Sonra <b>bu kartın</b> notları gelir: adım adım açılış — ses ve görüntü, hedef, saat ve Sparks’a giriş.<br><br>Aşağıda kartın <b>Sofia’nın</b> gördüğü hâli var. <b>Kartın tamamını</b> kaydırın.' },
  { title:'Lead the group', target:'#leadToggle', accept:['toggleLead'],
    text:'Şimdi <b>Lead the group</b>’u açın. Bu anahtar yalnızca sizde vardır.' +
      `<div class="lead-demo">
        <div><span class="ld-sw"></span><b>KAPALI</b> — siz başka bir karta geçersiniz, Sofia olduğu yerde kalır.</div>
        <div><span class="ld-sw on"></span><b>AÇIK</b> — açtığınız her kartı ve yaptığınız her kaydırmayı Sofia aynı anda görür.</div>
      </div>` +
      'Anahtara tıklayın.' },
  { title:'Sofia sizi takip ediyor', target:'.vt.student', next:true,
    text:'<b>Lead the group</b> açık ✅ Sofia’nın görüntüsünde artık <b>Following the teacher</b> yazıyor.<br><br>Bir kartı birlikte incelediğiniz her seferde kullanın; böylece Sofia her zaman sizinle aynı kartı görür.' },
  { title:'Sonraki kart', target:'#btnNext', accept:['nextTask'],
    text:'Sağı gösteren ok sizi <b>sonraki karta</b> götürür. Tıklayın.' },
  { title:'Her kartta notlar', target:'#taskScroll', side:true, read:{},
    text:'Her kartın notları aynı yapıdadır:<ul class="c-list"><li>⏱ kartın <b>süresi</b>,</li><li>🎯 <b>hedefi</b>,</li><li>👀 sorulacak bir <b>kontrol sorusu</b>,</li><li>ve üç bölüm: <b>Öğrenci yardım isterse</b> · <b>İşe yaradığını nasıl anlarsınız</b> · <b>Öğrenci geride kalırsa</b>.</li></ul>Kartı sonuna kadar okuyun.' },
  { title:'Devam edin', target:'#btnNext', accept:['nextTask'],
    text:'Sonraki karta geçmek için <b>Next task</b>’a tıklayın.' },
  { title:'Etkileşimli bir etkinlik', target:'#taskScroll', side:true, read:{},
    text:'Bu kartta etkileşimli bir etkinlik var: <b>adımları sıraya koyma</b>. Bu tür etkinlikler — testler, sıralama, eşleştirme, sürükle bırak — sonucu Sofia’nın platformunda <b>otomatik olarak kaydeder</b>.<br><br>Unutmayın: Sofia bunları <b>kendi</b> platformunda yapmalıdır. Kartın sonuna kadar kaydırın.' },
  { title:'Herhangi bir karta atlayın', target:'#btnList', accept:['toggleDropdown'],
    text:'Doğrudan herhangi bir karta atlayabilirsiniz. Assignments’ın yanındaki <b>liste simgesine</b> tıklayın.' },
  { title:'“Kaydet ve yayınla” kartını açın', target:'#dd-8', accept:['pickActivity:8'],
    text:'9. kart olan <b>“Kaydet ve yayınla”</b>ya tıklayın.' },
  { title:'Yayınla, bağlantıyı yapıştır, Submit', target:'#taskScroll', side:true, read:{}, last:true, btn:'Bölüm 1’i bitir ✓',
    text:'Burada Sofia çalışmasını kaydeder, Sparks’ta yayınlar ve bağlantıyı yapıştırır.<br><br>Bir <b>bağlantı alanı Submit gerektirir</b>: Sofia ona tıklamazsa bağlantı size asla ulaşmaz. Sparks’ta yayınlamak ve bağlantıyı yapıştırmak <b>iki ayrı adımdır</b> — ona ikisini de hatırlatın.<br><br>Bölüm 1’i bitirmek için kartın sonuna kadar kaydırın.' }
];

/* =========================================================
   FINISH SCREEN
   ========================================================= */
CONTENT.finish = {
  kicker: 'Bölüm 1 tamamlandı',
  title: '🎓 Classroom’da yeni formatta bir ders böyle görünür',
  intro: 'Yeni formattaki bir dersin eğitmen görünümünden nasıl göründüğünü gördünüz:',
  steps: [
    'Ders, <b>Assignments</b> içindeki bir dizi <b>karttan</b> oluşur.',
    '<b>Teacher notes</b> her kartın içindedir ve onları yalnızca <b>siz</b> görürsünüz. İlk kartta tüm dersin notları vardır.',
    'Her kartın notları: ⏱ süre, 🎯 hedef, 👀 bir kontrol sorusu ve öğrenci yardıma ihtiyaç duyarsa veya geride kalırsa ne yapılacağı.',
    '<b>Lead the group</b>, öğrencilerin sizin açtığınız kartı takip etmesini sağlar.',
    'Etkileşimli etkinlikler otomatik kaydedilir; <b>bağlantılar ve dosyalar Submit gerektirir</b>.'
  ],
  tip: '<b>Bölüm 2:</b> iki canlı durum. Sofia yardım isteyecek — her birini çözmek için <b>30 saniyeniz</b> var.',
  explore: 'Sınıfı serbestçe keşfedin →'
};
