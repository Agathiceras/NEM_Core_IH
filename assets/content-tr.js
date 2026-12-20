/* =====================================================================
   THE LESSON IN THE BO — TRAINING CONTENT (Türkçe)
   Engine: assets/engine.js · example cards: the REAL cards of Vibe Coding Lesson 1 in bo-copy/
   (blocks t:"bocard"; it → course 2330, pl → 2331, every other language → 2328 in English)
   A new language = copy this file as content-xx.js, translate, set lang: "xx",
   and add the language to TRAINING_LANGS in index.html.
   - Translate ONLY the text inside quotes. Keep keys, ids, flags, links,
     file names, HTML tags and the numbers after  a:  (0 = first option).
   - Module checks: all options of a question have about the SAME length.
     The tutor answers every question, then checks: only the score is shown,
     no answer is marked right or wrong. Pass: passPct (80%).
   - Each step has three parts: exp (Explanation) · ex (Example) · you (Your turn).
   - Locked path: the start survey opens step 1, and each step opens only
     when "Your turn" of the step before is solved.
   - Survey question ids (start / final) are NOT translated: they are the
     columns of the results.
   ===================================================================== */
window.EM2 = {
  id: "ih-em-model-v2",            // LMS training id
  lang: "tr",
  title: "BO’daki dersle eğitim vermek",
  chip: "Eğitmen eğitimi · Yeni ders formatı",
  footer: "kodland · BO’daki dersle eğitim vermek",
  passPct: 80,
  // Web App URL (Google Apps Script) of the IH surveys Google Sheet (one tab per training + survey).
  // Same URL in every language. Empty = the answers only go to the LMS (postMessage event "survey").
  surveyUrl: "https://script.google.com/macros/s/AKfycbyqcgAH0k4lQ93-Ilt4N1FZfYffj_ubiLuj0S_3eNAGYh-VuoHjmt-7tX3Px_k9xgE-/exec",

  ui: {
    stepOf: "Adım {n} / {total}",
    nextUp: "Sıradaki",
    finish: "Eğitimi bitir",
    back: "← Geri",
    next: "Devam →",
    start: "Başlayalım →",
    welcome: "Hoş geldiniz",
    done: "Tamamlandı",
    keyTakeaway: "Akılda kalsın:",
    howTitle: "Her adım aynı şekilde işler",
    outcomesTitle: "Bu eğitimin sonunda şunları yapabileceksiniz:",
    secs: {
      exp: ["💡", "Açıklama", "Bilmeniz gerekenler"],
      ex:  ["👀", "Örnek", "Gerçek derste görün"],
      you: ["✍️", "Sıra sizde", "Kendiniz deneyin"]
    },
    viewTutor: "👩‍🏫 Sizin gördüğünüz",
    viewStudent: "🧒 Öğrencinin gördüğü",
    tagStudent: "🧒 Öğrenci görünümü",
    tagNotes: "👩‍🏫 Teacher notes",
    tagTutor: "👩‍🏫 Eğitmen görünümü",
    realCard: "Gerçek kart:",
    cardOf: "{course} · Ders {lesson} · kart {n}.",
    lookHere: "👀 Buraya bakın",
    quizRight: "✅ Doğru! ",
    quizWrong: "❌ Yanlış. Yukarıdaki içeriği gözden geçirip tekrar deneyin.",
    wrongMark: "❌ Yanlış",
    checkAnswers: "Cevaplarımı kontrol et",
    answered: "{n}/{total} cevaplandı",
    retry: "↺ Tekrar dene",
    checkPass: "✅ {right}/{total} doğru. Tebrikler!",
    checkFail: "❌ {right}/{total} doğru. %{pct} gerekiyor. Yukarıdaki içeriğe bir kez daha göz atıp tekrar deneyin.",
    checkLocked: "🔒 Önce ders materyalini BO’da bulun.",
    surveyTag: "Sizin görüşünüz · yanlış cevap yok",
    lockRule: "Her adım, bir önceki adımın “Sıra sizde” bölümünü çözdüğünüzde açılır.",
    lockedNext: "Sonraki adımı açmak için “Sıra sizde” bölümünü çözün.",
    lockedStep: "🔒 Bu adım, bir önceki adımın “Sıra sizde” bölümünü çözdüğünüzde açılır.",
    startLocked: "Eğitime başlamak için yukarıdaki anketi cevaplayın.",
    simOpen: "▶ Simülatörü aç",
    simReopen: "↺ Simülatörü tekrar aç",
    simDone: "✅ Simülatör tamamlandı",
    simTodo: "○ Simülatör bekliyor",
    winTodo: "Simülatör açık. Bitirdiğinizde burada bir mesaj görünür.",
    winDone: "✅ Bitti! Bu pencereyi ✕ Kapat ile kapatın ve eğitime devam edin.",
    zoom: "Yakınlaştır",
    surveyMulti: "Uygun olanların hepsini seçin.",
    surveyWrite: "Buraya yazın…",
    surveyOptional: "isteğe bağlı",
    surveySend: "Cevaplarımı gönder",
    surveyMissing: "Lütfen isteğe bağlı olmayan her soruyu cevaplayın.",
    surveyThanks: "✅ <b>Teşekkürler!</b> Cevaplarınız gönderildi.",
    finalTitle: "Eğitimi tamamladınız! 🎉",
    finalText: "<b>Sonraki adım: DST’yi tamamlayın.</b> <b>LMS platformuna</b> dönün ve bu eğitimin final testi olan DST’yi yanıtlayın.",
    close: "Kapat",
    menu: "Menü",
    menuHide: "Menüyü gizle: içerik tüm ekranı kullanır",
    menuShow: "Menüyü göster",
    reviewMode: "İnceleme modu",
    reviewTip: "Tüm adımlar açık ve tüm kontroller doğru cevaplarıyla tamamlanmış durumda; içeriği serbestçe inceleyebilirsiniz. Hiçbir şey kaydedilmez veya LMS'e gönderilmez.",
    videoOpen: "Yeni sekmede aç ↗",
    devLink: "🛠 Geliştirici",
    devAll: "Hepsini tamamlandı say",
    // Shown above every video in the translated versions only (the videos are in English).
    // Say which language to choose: the language of this file.
    subsTip: "<b>Video İngilizcedir.</b> Otomatik altyazıları açın: <b>CC</b> düğmesine tıklayın (veya ⚙️ → Altyazılar → Otomatik çevir) ve <b>Türkçe</b>yi seçin.",
    // Start survey: who you are (goes with your answers to the results sheet)
    emailLabel: "Kodland kurumsal e-posta adresiniz",
    emailPlaceholder: "name.surname@kodland.org",
    emailError: "Lütfen Kodland kurumsal e-posta adresinizi yazın (@kodland… ile biter).",
    regionLabel: "Bölgeniz",
    regionPlaceholder: "Bölgenizi seçin…",
    regionError: "Lütfen bölgenizi seçin.",
    // [id (do NOT translate), visible name]
    regions: [["brazil", "Brezilya"], ["latam", "LATAM (İspanya dahil)"], ["mena", "MENA"], ["italy", "İtalya"], ["poland", "Polonya"], ["uk", "Birleşik Krallık"], ["usa", "ABD"], ["indonesia", "Endonezya"], ["gcc", "GCC"], ["cis", "BDT"]]
  },

  intro: {
    kicker: "Eğitmen eğitimi",
    title: "BO’daki dersle eğitim vermek",
    lead: "Hoş geldiniz! Yeni formattaki kurslar biraz farklı işler: Wiki kılavuzu ve sunum yok, çünkü dersin tamamı BO’da. Yaklaşık 75 dakikada size dersi nerede bulacağınızı, nasıl hazırlayacağınızı, Classroom’da nasıl yürüteceğinizi, bu formatta öğrencilerinizin nasıl öğrendiğini ve Kodland Sparks’ta nasıl üretim yaptıklarını göstereceğiz. Ve hepsini adım adım kendiniz de deneyeceksiniz.",
    meta: ["⏱ Yaklaşık 75 dk", "10 adım", "BO’da, Sparks’ta ve Classroom’da pratik", "Kısa modül kontrolleri", "2 kısa anket"],
    outcomes: [
      "Teacher notes’u rehberiniz yaparak herhangi bir dersi BO’da bulmak ve hazırlamak",
      "Grubunuzu Classroom’da slayt olmadan yönetmek ve her projenin teslim edildiğinden emin olmak",
      "Öğrencileriniz keşfetsin, kendi projelerini oluştursun ve onları Kodland Sparks’ta paylaşsın diye ders vermek"
    ],
    // Pop-up when the tutor clicks "Let’s start" (before step 1)
    warn: { title: "Başlamadan önce",
      html: "Her kontrolü ve her pratik görevi özenle yapın. Görevler düzgün şekilde tamamlanmazsa sizden <b>eğitimi tekrarlamanız</b> istenecektir.",
      btn: "Devam!" }
  },

  /* The start survey (Welcome page): "Let’s start" opens when it is sent */
  surveys: {
    start: { id: "start", identity: true, e: "👋", title: "Başlamadan önce: kısa bir durum kontrolü",
      intro: "E-posta adresiniz ve üç kısa soru. Doğru ya da yanlış cevap yok: sadece size daha iyi destek olmamıza yardımcı olur.",
      questions: [
        { id: "feeling", type: "choice", q: "Şu anda yeni ders formatıyla eğitim vermek konusunda kendinizi nasıl hissediyorsunuz?",
          o: ["😟 Endişeli", "😐 Emin değilim", "🙂 Sakin", "🤩 Heyecanlı"] },
        { id: "formats", type: "multi", q: "Hangi formatlarda ders verdiniz?",
          o: ["📚 Geleneksel (Wiki + sunumlar)", "👥 Paralel", "🧩 Yeni model (talimatlar platformda)"] },
        { id: "confidence", type: "scale", q: "Yeni modellerle eğitim verme konusunda kendinize ne kadar güveniyorsunuz?",
          low: "Hiç", high: "Tamamen" }
      ]}
  },

  steps: [
    /* ================= 1 ================= */
    { id: "bo", t: "Wiki’den BO’ya", k: "5 dk",
      bridge: "En büyük değişiklikle başlayalım: dersin artık nerede olduğu ve neden.",
      exp: [
        { t: "html", html: "<p>Şimdiye kadar dersiniz farklı yerlere dağılmıştı: sizin için <b>Wiki’deki kılavuz</b>, BO’da ise ekranda paylaştığınız <b>sunum</b>, kurs materyalleri ve öğrenciler için talimatlar. Yeni formatta Wiki kılavuzu ve sunum yok ve bu bilinçli bir tercih: eksik bir şey yok.</p>" },
        { t: "ba", before: ["Önce", ["Önceden her şeyi BO’da bulurdunuz, ama BO sizi farklı yerlere gönderirdi: dersi anlatma talimatları sizi <b>Wiki</b>’ye, teorinin olduğu sunum ise <b>Google Slides</b>’a götürürdü", "Siz ekranınızı paylaşırdınız, öğrencileriniz izlerdi", "Etkinliklerin tamamlanmış görünmesi için öğrencilerinize <b>Submit</b>’e tıklamalarını söylemeniz gerekirdi"], "media/With_Wiki.png"],
                   now: ["Şimdi", ["Dersin tüm içeriği <b>Assignments</b>’ın içinde. Sunum yok, Wiki’de kılavuz yok", "Wiki yerine artık Assignments’ın içinde <b>Teacher notes</b> var ve onları yalnızca siz görürsünüz", "Google Slides göstermek yerine artık bir düğme kullanıyorsunuz: <b>Lead the group</b> (nasıl çalıştığını ileride göreceksiniz). Öğrencileriniz sizin kartlarınızı görür ve dersi takip eder", "Test cevapları <b>otomatik olarak kaydedilir ve puanlanır</b>. Yalnızca bir bağlantı veya proje dosyası için <b>Submit</b> düğmesi gerekir"], "media/With_BO.png"] },
        { t: "html", html: "<p><b>Bu sizin için neden iyi bir haber</b></p><ul><li><b>Her şey tek bir yerde.</b> Rehberiniz, anlattığı etkinliğin hemen yanında.</li><li><b>Öğrencileriniz sadece izlemez, yapar.</b> Herkes kartta çalışır, böylece ders ilk dakikadan itibaren pratiktir.</li><li><b>Çalışmaları sayılır.</b> Öğrencilerin kartlarda yaptıkları, ders içi çalışmalarına ve ödevlerine kaydedilir.</li><li><b>Her zaman güncel.</b> Kurs ekibi bir kartı geliştirdiğinde yeni sürümü hemen görürsünüz.</li></ul>" }
      ],
      ex: [
        { t: "callout", kind: "tip", e: "👆", html: "Örnekte deneyin: <b>👩‍🏫 Sizin gördüğünüz</b> ve <b>🧒 Öğrencinin gördüğü</b> düğmelerine tıklayın ve kartı Classroom’da <b>sizin</b> nasıl, <b>öğrencinizin</b> nasıl gördüğünü karşılaştırın." },
        { t: "bocard", task: 4, mode: "both", cap: "Bir kart, iki görünüm: siz üstte Teacher notes’u görürsünüz, öğrenciniz yalnızca etkinliği görür." }
      ],
      you: [
        { t: "check", id: "wiki", title: "Modül kontrolü: Wiki’den BO’ya",
          intro: "Üç kısa soru. Hepsini cevaplayın, sonra kontrol edin. %{pct} gerekiyor.",
          fail: "❌ {right}/{total} doğru. Yukarıdaki açıklamaya bir kez daha göz atıp tekrar deneyin.",
          questions: [
            { q: "Yeni formatta bir derse hazırlanıyorsunuz ve Wiki kılavuzunu ya da sunumu bulamıyorsunuz. Ne oluyor?",
              o: ["Kayboldular, bu yüzden desteğe yazmalısınız",
                  "Hiç yoklar: rehberiniz BO’daki dersin içinde",
                  "Benzer bir kursun kılavuzunu kullanmalısınız"],
              a: 1 },
            { q: "Artık slayt yok. Öğrencileriniz dersi nasıl takip eder?",
              o: ["BO sayfasını ekranınızda paylaşırsınız",
                  "Lead the group ile kartlarınızı görürler",
                  "Her öğrenci Wiki’yi kendi başına okur"],
              a: 1 },
            { q: "Bir öğrenci bir kartın test sorularını cevaplıyor. Sayılması için başka ne yapmalı?",
              o: ["Hiçbir şey: test cevapları otomatik kaydedilir ve puanlanır",
                  "Testin altındaki Submit’e tıklamalı, yoksa cevaplar kaybolur",
                  "Cevapların ekran görüntüsünü size sohbetten göndermeli"],
              a: 0 }
          ]}
      ],
      key: "Wiki yok, slayt yok: ders BO’daki kartların <b>kendisidir</b> ve rehberiniz onların <b>içindedir</b>." },

    /* ================= 2 ================= */
    { id: "find", t: "Derse hazırlanın", k: "6 dk",
      bridge: "Peki dersi hazırlamak için kılavuz nerede? İyi haber: artık bir kılavuza ihtiyacınız yok.",
      exp: [
        { t: "html", html: "<p class=\"bigq\">❓ Peki kılavuz olmadan derse nasıl hazırlanırım?</p><p>Çok kolay: <b>her dersin içeriği BO’da</b>. Bu kısa video onu nasıl bulacağınızı gösteriyor:</p>" },
        { t: "callout", kind: "tip", e: "📝", html: "Videoda örnek olarak <b>Pixel Art</b> kursu kullanılıyor. Dersi <b>yeni formattaki her kursta aynı şekilde</b> bulursunuz, ama notlar kurstan kursa biraz farklı düzenlenmiş olabilir: örneğin açılır bölümlerin (toggle) sayısı her zaman aynı değildir." },
        { t: "video", src: "https://drive.google.com/file/d/15FygE2GD1DvcpDvNTQdJsFP9LQry-q15/preview",
          title: "Ders materyali BO’da nasıl bulunur",
          list: ["BO’da grubunuzun kursunu açın.",
                 "Dersi açın: kartları dersin <b>kendisidir</b>.",
                 "Kart 1 ile başlayın: tüm dersin notları oradadır. Örnekte ana sonucu, ders akışını, “Zaman azsa” ve “Teknik sorun çıkarsa” bölümlerini görürsünüz; sizin kursunuz bunları biraz farklı düzenleyebilir."] },
        { t: "callout", kind: "tip", e: "🎬", html: "<b>Bazı kurslarda Teacher notes’ta dersi anlatan bir video da vardır.</b> Yeni formattaki her kursta yoktur: dersinizde varsa, hazırlanırken izleyin. Kartlara geçmeden önce dersi anlamanın en hızlı yolu budur." },
        { t: "callout", kind: "warn", e: "⚠️", html: "Her zaman <b>kendi</b> grubunuzun kursunu, grubunuzun dilinde açın." },
        { t: "callout", kind: "ok", e: "🧭", html: "<b>Sırada: sıra sizde.</b> Yeni formattaki farklı kurslarda bir dersin talimatlarını bulma pratiği yapacaksınız. Bu sırada bir kursta bulunabilecek farklı Teacher notes türlerini de göreceksiniz." }
      ],
      key: "Grubunuzun kursu → ders → <b>önce kart 1</b> (ve varsa notlardaki ders videosu), sonra her kart." },

    /* ================= 3 ================= */
    { id: "practice", t: "Pratik: BO’da bir ders bulun", k: "10 dk",
      bridge: "Sıra sizde! Bu sefer rehber yok: bir dersin materyalini BO’da kendiniz bulun.",
      exp: [
        { t: "html", html: "<p>Burada BO’nun bir kopyası var, tam olarak işinizde göreceğiniz gibi. Eğitimin içinde bir pencerede, yeni formattaki üç kursla açılır. Yeni bir grup aldığınızı düşünün: <b>Vibe Coding</b> kursunu çalışıyorlar.</p><div class=\"goal\">🎯 Göreviniz: <b>Vibe Coding Ders 1</b> (<b>[2328] Vibe Coding … [test]</b> kursu, İngilizce)’in materyalini bulun ve Teacher notes’unu okuyun.</div><ul><li>2. adımdaki videoda gördüklerinizi kullanın. Yapabilirsiniz!</li><li>Doğru materyali açtığınızda bir mesaj size haber verir.</li><li>Sonra diğer iki kursu, <b>Code & Game lvl 1</b> ve <b>Game Studio Camp</b>’i (içinde bir Pixel Art modülü var) serbestçe keşfedin. Her birinde bir ders açın ve Teacher notes’larını Vibe Coding’inkilerle karşılaştırın.</li><li>Pencereyi <b>✕ Kapat</b> ile kapatın ve modül kontrolünü cevaplayın.</li></ul>" }
      ],
      you: [
        { t: "boSim", flag: "boFound", msg: "bo-lesson-found", src: "bo-copy/index.html", e: "🗂️", badge: "BO",
          title: "BO: ders materyalini bulun",
          text: "Gerçek BO’nun bir kopyası. Vibe Coding Ders 1’i bulun ve Teacher notes’unu okuyun, sonra diğer iki kursu keşfedin: yaklaşık 10 dakika.",
          doneText: "✅ Ders materyalini buldunuz", todoText: "○ Ders materyalini BO’da bulun",
          winTodo: "🎯 Vibe Coding Ders 1’in materyalini bulun ve Teacher notes’unu okuyun. Bulduğunuzda bir mesaj görünür.",
          winDone: "✅ Buldunuz! Teacher notes’u okuyun, diğer iki kursu keşfedin, sonra bu pencereyi ✕ Kapat ile kapatın ve modül kontrolünü cevaplayın." },
        { t: "check", id: "bo", needs: "boFound", title: "Modül kontrolü: dersi bulmak ve hazırlamak",
          intro: "BO’da bulduklarınızla ilgili beş kısa soru. Hepsini cevaplayın, sonra kontrol edin. %{pct} gerekiyor.",
          fail: "❌ {right}/{total} doğru. BO’yu tekrar açın, üç kursun notlarına bakın ve bir kez daha deneyin.",
          questions: [
            { survey: true, q: "Ders materyalini BO’da bulmak kolay mıydı?",
              o: ["Evet, hemen buldum",
                  "Evet, bir iki denemeden sonra",
                  "Bulmam biraz zaman aldı",
                  "Hayır, bulmak zordu"] },
            { q: "Hangi yol sizi BO’da bir dersin materyaline götürür?",
              o: ["Wiki → kurs kılavuzu → ders sayfası",
                  "Courses → kurs → Assignments → etkinlik",
                  "Grup sohbeti → koordinatörün gönderdiği bağlantı",
                  "Profilim → Ayarlar → İndirilenler → ders dosyası"],
              a: 1 },
            { q: "Dersin her kartında ne yapacağınızı bulduğunuz bölümün adı nedir?",
              o: ["Ders kılavuzu",
                  "Teacher notes",
                  "Çalışma rehberi",
                  "Kurs planı"],
              a: 1 },
            { q: "Tüm kursların Teacher notes’u aynı mı?",
              o: ["Evet, her kurs aynı bölümleri kullanır",
                  "Hayır, bölümler kurstan kursa değişir",
                  "Yalnızca aynı yaş grubundaki kurslarda"],
              a: 1 },
            { q: "Tüm dersin planını hangi kartta bulursunuz?",
              o: ["Kart 1’de",
                  "Son kartta",
                  "Ödev kartında",
                  "Rastgele bir kartta"],
              a: 0 }
          ]}
      ],
      key: "Bu dersi bulabildiyseniz <b>her</b> dersi bulabilirsiniz: Courses → kurs → Assignments → etkinlik. Her kurs notlarını kendi şekilde düzenler." },

    /* ================= 4 ================= */
    { id: "notes", t: "Her kartın notları", k: "5 dk",
      bridge: "Kart 1’den sonra her kartın kendi kısa notları vardır. Her bölüm, dersin ortasında aklınıza gelecek bir soruyu cevaplar.",
      exp: [
        { t: "html", html: "<p><b>Her kursta</b> bir kartın notları üç soruyu cevaplar. Adları ve biçimi kurstan kursa değişir:</p>" },
        { t: "qa", items: [
          ["⏱ Süre", "“Burada 5 dakika mı geçireyim, yoksa 20 mi?”"],
          ["🎯 Kartın amacı", "“Öğrencilerim bu karttan ne kazanmalı?”"],
          ["👩‍🏫 Öğretmenin yapması gerekenler", "“Bu kartta adım adım ne yapıyorum?”"]
        ]},
        { t: "html", html: "<p><b>Ek notlar ve ipuçları kursa bağlıdır.</b> Bazı kurslar kendi adları ve emojileriyle başka bölümler de ekler. Örneğin Vibe Coding’de şunları bulursunuz (sizin kursunuzda başkaları olabilir ya da hiç olmayabilir):</p>" },
        { t: "qa", items: [
          ["🖥 Show first", "(Önce göster) “Öğrencilerim yapmadan önce ekranımda ne göstereyim?”"],
          ["❓ Check", "(Kontrol) “Anladıklarını görmek için ne sorayım?”"],
          ["🤝 Common problems", "(Sık görülen sorunlar) “Öğrencim şu sorunu yaşıyor: ne yapayım?”"],
          ["🧯 Plan B", "(B planı) “Araç ya da yapay zekâ cevap vermiyor: öğrencim çalışmaya nasıl devam eder?”"]
        ]}
      ],
      ex: [
        { t: "bocard", task: 7, mode: "tutor", hl: ["🤝"], cap: "Üstteki notları okuyun (süre, önce gösterecekleriniz, kontrol) ve bölümleri açın. Sizin kursunuzda ek bölümler farklı görünebilir." }
      ],
      you: [
        { t: "check", id: "notes", title: "Modül kontrolü: her kartın notları",
          intro: "Derslerinizden iki soru. İkisini de cevaplayın, sonra kontrol edin. %{pct} gerekiyor.",
          fail: "❌ {right}/{total} doğru. Yukarıdaki açıklamaya bir kez daha göz atıp tekrar deneyin.",
          questions: [
            { q: "Her kursta bir kartın notlarında hangi bölümleri bulursunuz?",
              o: ["Süre, kartın amacı ve öğretmenin yapması gerekenler",
                  "Kontrol sorusu, öğrencilere yardım ve sonuç bölümü",
                  "Yalnızca süre: notların geri kalanı Wiki’de bulunur",
                  "Öğrencinin kartındaki her etkinliğin doğru cevapları"],
              a: 0 },
            { q: "Kursunuzun notlarında “🤝 Common problems” bölümü yok. Bu ne anlama gelir?",
              o: ["Kart bozuk: bunu desteğe bildirirsiniz",
                  "Sorun yok: ek bölümler kursa göre değişir",
                  "Başka bir kursun notlarını kullanırsınız"],
              a: 1 }
          ]}
      ],
      key: "Her kart: <b>süre, amaç ve sizin yapacaklarınız</b>. Ek ipuçları kursa bağlıdır." },

    /* ================= 5 · Two types of activity ================= */
    { id: "submit", t: "İki tür etkinlik", k: "6 dk",
      bridge: "Kartlardan ayrılmadan önce: öğrencilerinizin kartlarda yaptıkları kaydedilmeli. İşte nasıl çalıştığı.",
      exp: [
        { t: "html", html: "<p>Kartlarda <b>iki tür etkinlik</b> vardır ve her biri farklı bir şekilde kaydedilir:</p>" },
        { t: "ba", before: ["✅ Otomatik kaydedilir", ["Testler: seçmeler, sıralama, eşleştirme, sürükle-bırak, kontrol listeleri", "Kendiliğinden kaydedilir ve puanlanır: sonuç sağ üst köşede görünür", "<b>Submit düğmesi yok</b>"]],
                   now: ["📤 Submit gerekir", ["Bir <b>bağlantı</b> veya bir <b>proje dosyası</b>", "Öğrenci, alanın hemen yanındaki mavi <b>Submit</b> düğmesine tıklar", "<b>Submit yoksa hiçbir şey kaydedilmez</b>, çalışma ekranda yapılmış olsa bile"]] },
        { t: "html", html: "<p>Proje dersin kalbidir, bu yüzden <b>her</b> öğrencinin onu teslim ettiğinden emin olun. Ve unutmayın: öğrencilerinizin Kodland Sparks’ta proje yayınladığı derslerde yayınlamak, teslim etmek <b>değildir</b>. Bağlantıyı karta yapıştırır ve <b>Submit</b>’e tıklarlar.</p>" }
      ],
      ex: [
        { t: "html", html: "<p><b>1. Gerçek platform.</b> Öğrencileriniz kartlarında bunu görür:</p>" },
        { t: "clips", items: [
          { src: "media/result_good_EM.mp4", tag: "✅ Otomatik kaydedilir", cls: "ok", cap: "Doğru yere konan kartlar yanar. Sonuç sağ üst köşede görünür." },
          { src: "media/result_bad_EM.mp4", tag: "🔁 Kendiliğinden kontrol edilir", cls: "ok", cap: "Her cevap kendiliğinden kontrol edilir: sonuç kendi kendine güncellenir, Submit gerekmez." },
          { src: "media/send_bottom.mp4", tag: "📤 Submit gerekir", cls: "ko", cap: "Bir bağlantı veya proje dosyası: onu yalnızca alanın yanındaki düğme (<b>Submit</b> veya <b>Send</b>) teslim eder: “Accepted”." }
        ]},
        { t: "html", html: "<p><b>2. Şimdi siz deneyin</b>, bir öğrenci olarak, gerçeğine benzeyen bir kartta:</p>" },
        { t: "acts" }
      ],
      sub: { ex: "Önce gerçek platform, sonra deneyin" },
      you: [
        { t: "check", id: "submit", title: "Modül kontrolü: iki tür etkinlik",
          intro: "Derslerinizden üç durum. Hepsini cevaplayın, sonra kontrol edin. %{pct} gerekiyor.",
          fail: "❌ {right}/{total} doğru. Yukarıdaki kartı tekrar deneyip bir kez daha cevaplayın.",
          questions: [
            { q: "Tüm öğrencileriniz projelerinin bağlantısını ekrana yapıştırdı, ama ertesi gün kimsenin projesi orada değil. Neden?",
              o: ["Karttaki etkinlik düzgün çalışmıyordu",
                  "Teslim için kimse Submit’e tıklamadı",
                  "Eğitmen dersi fazla erken kapattı"],
              a: 1 },
            { q: "Bunlardan hangisi Submit düğmesi gerektirir?",
              o: ["Dört seçenekli bir test",
                  "Adımları sıraya koymak",
                  "Bir projenin bağlantısı"],
              a: 2 },
            { q: "Bir öğrenci projesini yayınladı. Teslim edilmiş sayılır mı?",
              o: ["Evet, yayınlamak teslim etmekle aynıdır",
                  "Yalnızca proje herkese görünür olursa",
                  "Henüz değil: bağlantı karta, sonra Submit"],
              a: 2 }
          ]}
      ],
      key: "Testler kendiliğinden kaydedilir. Kapatmadan önce her zaman sorun: <b>“Herkes projesini teslim etti mi?”</b>" },

    /* ================= 6 · In Classroom: Lead the group ================= */
    { id: "lead", t: "Classroom’da: Lead the group", k: "6 dk",
      bridge: "Materyalin nerede olduğunu ve öğrencilerinizin çalışmasının nasıl kaydedildiğini biliyorsunuz. Şimdi dersin Classroom’da nasıl göründüğüne bakalım.",
      exp: [
        { t: "html", html: "<p class=\"bigq\">❓ Tüm materyal BO’daysa Classroom’da ne oluyor? Hâlâ sunum kullanıyor muyum?</p><p><b>Artık slayt yok.</b> Dersin tamamı Classroom’daki <b>Assignments</b> sekmesinde, kartlar, açıklamalar ve etkinliklerle birlikte.</p><p>Ve herkesin sizi bir sunumdaki gibi takip etmesi için Classroom’un çubuğunda bir düğme var: <b>Lead the group</b>. Her zaman bu sırayla:</p><ol class=\"do\"><li><b>Önce</b> <b>Assignments</b> sekmesini açın ve bir kart açın.</li><li><b>Sonra</b> Classroom çubuğundaki <b>Lead the group</b> düğmesine tıklayın.</li><li>Bundan sonra öğrencileriniz sizin açık olan her şeyi <b>otomatik olarak</b> görür ve her biri kendi kopyasında çalışır. Onlardan herhangi bir şeyi açmalarını istemenize gerek yok.</li></ol><ul><li>Geç katılan bir öğrenci, sizin açık olan kartınıza gelir.</li><li>Her ismin yanında kimin sizi takip ettiğini ve kimin tek başına çalıştığını görürsünüz.</li><li>Bir öğrenci <b>Work independently</b>’ye tıklayabilir ve <b>Return</b> ile geri dönebilir.</li><li>Öğrencileriniz Teacher notes’unuzu asla görmez.</li></ul>" },
        { t: "callout", kind: "warn", e: "🎨", html: "<b>Yerleşik araçların içinde hiçbir şey kopyalanmaz.</b> Lead the group öğrencilerinizi açtığınız karta götürür, ama bir aracın <b>içinde</b> yaptıklarınız (örneğin yerleşik Studio’da veya Wordwall’da) onların ekranında tekrarlanmaz. Tersi de geçerli: öğrencileriniz yerleşik Studio’da çizim yaparken siz Lead the group açıkken başka yerlere geçerseniz, hareketleriniz onların çizimini bozabilir. Onlar üretirken, onların kartında kalın." }
      ],
      ex: [
        { t: "callout", kind: "tip", e: "🎬", html: "Sıraya dikkatle bakın: <b>önce</b> Assignments sekmesi ve bir kart, <b>sonra</b> Classroom çubuğundaki <b>Lead the group</b> düğmesi. Öğrenciler hiçbir şeye tıklamadan, kendiliğinden aynı etkinliğe, eğitmenin hızında geçer." },
        { t: "video", src: "https://drive.google.com/file/d/1zCH9K3m9L1ccSflLVLIPPdefhj_iVx0P/preview", title: "Lead the group iş başında" }
      ],
      you: [
        { t: "check", id: "leadgrp", title: "Modül kontrolü: Lead the group",
          intro: "Dört kısa soru. Hepsini cevaplayın, sonra kontrol edin. %{pct} gerekiyor.",
          fail: "❌ {right}/{total} doğru. Açıklamaya ve videoya bir kez daha göz atıp tekrar deneyin.",
          questions: [
            { q: "Herkesin sizi takip etmesini istiyorsunuz. Bunu hangi sırayla yaparsınız?",
              o: ["Lead the group’u açar, sonra öğrencilerden Assignments’ı açmalarını istersiniz",
                  "Assignments’ı ve bir kartı açar, sonra çubuktaki Lead the group’a tıklarsınız",
                  "Ekranınızı paylaşır, sonra herkese kartın bağlantısını gönderirsiniz"],
              a: 1 },
            { q: "Lead the group açık. Öğrencilerinizden Assignments sekmesini açmalarını ister misiniz?",
              o: ["Evet, yoksa açtığınız kartı göremezler",
                  "Hayır, sizin açık olanı otomatik olarak görürler",
                  "Yalnızca derse geç katılan öğrencilerden"],
              a: 1 },
            { q: "Lead the group açıkken yerleşik Studio’da bir şey çiziyorsunuz. Öğrencileriniz ne görür?",
              o: ["Çiziminiz aynı anda onların Studio’sunda da belirir",
                  "Kartı görürler; araçtaki hareketleriniz tekrarlanmaz",
                  "Hiçbir şey: siz bitirene kadar ekranları boş kalır"],
              a: 1 },
            { q: "Lead the group açık ve bir öğrenci “Work independently”ye tıklıyor. Ne olur?",
              o: ["Dersten çıkar ve yeniden katılması gerekir",
                  "Tek başına çalışır ve bir “Return” düğmesi görür",
                  "Karttaki çalışması artık kaydedilmez"],
              a: 1 }
          ]}
      ],
      key: "Slayt yok: <b>Assignments</b>’ı ve bir kartı açın, Classroom çubuğundaki <b>Lead the group</b>’a tıklayın; herkes sizin açtığınızı görür." },

    /* ================= 7 · How your students learn ================= */
    { id: "learn", t: "Öğrencileriniz nasıl öğrenir", k: "10 dk",
      bridge: "Dersi nasıl yürüteceğinizi biliyorsunuz. Şimdi en önemli kısım: öğrencileriniz gerçekten öğrensin diye bu formatta <b>nasıl</b> ders verdiğiniz.",
      exp: [
        { t: "html", html: "<p>Platform işin sadece yarısı. Bu formatta öğrencileriniz sizin yaptığınızı kopyalamaz: <b>kendi projelerini oluştururlar</b> ve siz onlara her derste tekrarlanan bir döngüde rehberlik edersiniz:</p>" },
        { t: "cycle", cls: "loop", items: [
          ["Amaç", "Bugün ne yapacağım?"],
          ["İlk sürüm", "Basit de olsa çalışan bir şey."],
          ["Sorun", "Bir şey bozulur ya da doğru görünmez."],
          ["Düzeltme", "Nedenini bulur ve bir çözüm denerler."],
          ["Geliştirme", "Kendi yollarıyla daha iyi hale getirirler."],
          ["Gösterme", "Projelerini sunar ve geri bildirim alırlar."],
          ["Değerlendirme", "Ne yaptım? Ne öğrendim?"]
        ]},
        { t: "qa", cols: 2, items: [
          ["🔍 Önce keşfetmelerine izin verin", "Öğrencilerinize deneme ve kendi başlarına bulma fırsatı verin. Nasıl yapılacağını hemen göstermeyin ve onlara “doğru” cevabı vermeyin."],
          ["🐞 Hatalar öğrenmenin parçasıdır", "Bir şey bozulduğunda onların yerine düzeltmeyin. Sorun: <i>Ne görüyorsun? Sence neden oluyor? Ne deneyeceksin? İşe yaradı mı?</i>"],
          ["🎨 Kendi seçimleri", "Her proje farklı olmalı. Fikir dayatmayın: her öğrenci kendi kahramanını, hikâyesini, tarzını seçsin."],
          ["🪜 Başta daha çok yardım, sonra daha çok özgürlük", "Kursun ve her görevin başında yakından rehberlik edin, sonra geri çekilin. Hızlı öğrencilere ek bir görev ya da projenin daha zor bir versiyonunu verin; geride kalan öğrencilere her seferinde küçük bir ipucu verin ve derste varsa yedek projeyi kullanın."],
          ["💬 Üç taraftan geri bildirim", "<b>Sizden</b> (isim + neyin iyi olduğu + bir ipucu), <b>gruptan</b> (sunumda ve Sparks’taki tepkiler ve değerlendirmelerle) ve <b>öğrencinin kendisinden</b> (değerlendirme bölümünde)."],
          ["🤖 Yapay zekâyı akıllıca kullanın", "Yapay zekâyı dışarıda bırakmayın. Sırayı öğretin: <b>önce dene, sonra yapay zekâya sor, sonra</b> cevabından neyi alacağına ve nedenine <b>karar ver</b>."]
        ]},
        { t: "callout", kind: "tip", e: "🌟", html: "<b>Göstermek ve yayınlamak önemlidir.</b> Öğrenciler projelerini gösterdiğinde, iyi geri bildirim aldığında ve çalışmalarını yayınladığında emeklerinin sonucunu ve başkalarının buna nasıl tepki verdiğini görürler. Öğrenmeye devam etme motivasyonlarını sağlayan da budur." }
      ],
      ex: [
        { t: "video", src: "https://drive.google.com/file/d/19lmD5drfCsvbXDvtanSNWH14bH0Fd0-9/preview",
          title: "Materyali BO’da olan gerçek bir ders",
          note: "Kartlar ve Lead the group ile yürütülen bir <b>Sound Design</b> dersi. Tamamını izlemeniz gerekmez: açılışa, bir karta ve kapanışa bakın. Yeni formattaki her kurs aynı şekilde işler." }
      ],
      sub: { ex: "Gerçek bir ders" },
      you: [
        { t: "check", id: "learn", title: "Modül kontrolü: öğrencileriniz nasıl öğrenir",
          intro: "Derslerinizden üç durum. Hepsini cevaplayın, sonra kontrol edin. %{pct} gerekiyor.",
          fail: "❌ {right}/{total} doğru. Yukarıdaki açıklamaya bir kez daha göz atıp tekrar deneyin.",
          questions: [
            { q: "Bir öğrenci yazıyor: “Projem çalışmayı bıraktı, düzeltebilir misiniz?” Önce ne yaparsınız?",
              o: ["Geri kalmasın diye onun ekranında düzeltirsiniz",
                  "Ne gördüğünü, nedenini, ne deneyeceğini sorarsınız",
                  "Kartın hazır çözümünü sohbetten ona gönderirsiniz"],
              a: 1 },
            { q: "Grubunuzdaki tüm projelerin tıpatıp sizin örneğiniz gibi göründüğünü fark ediyorsunuz. Ne değişmeli?",
              o: ["Hiçbir şey: aynı projeyi kontrol etmek daha kolay",
                  "Daha iyi kopyalasınlar diye örneği daha uzun gösterin",
                  "Her öğrenci kendi fikrini ve tarzını seçebilsin"],
              a: 2 },
            { q: "Bir öğrenci görevi diğerlerinden çok önce bitirdi. Ne yaparsınız?",
              o: ["Ona ek bir görev ya da daha zor bir versiyon verirsiniz",
                  "Grup bitirene kadar sessizce beklemesine izin verirsiniz",
                  "Diğerlerinin görevlerini yaparak yardım etmesini istersiniz"],
              a: 0 }
          ]}
      ],
      key: "Amaç → ilk sürüm → sorun → düzeltme → geliştirme → gösterme → değerlendirme. <b>Onlar dener, siz sorarsınız.</b>" },

    /* ================= 8 · Kodland Sparks ================= */
    { id: "sparks", t: "Kodland Sparks: öğrencilerin üretim yaptığı yer", k: "10 dk",
      bridge: "Bu formatta yeni bir şey var: öğrencilerinizin yayınladığı projeler yeni bir merkeze, <b>Kodland Sparks</b>’a gider. Orada sadece yayınlamazlar: neredeyse her türlü kod ya da medya projesini doğrudan orada oluşturabilirler. Bu adımda Kodland Sparks’ta nasıl gezineceğinizi, bir projenin nasıl yayınlandığını ve öğrencilerinizin onu nasıl paylaştığını öğreneceksiniz.",
      exp: [
        { t: "html", html: "<p><b>Kodland Sparks</b>, öğrencilerinizin projelerini <b>oluşturduğu</b>, <b>yayınladığı</b> ve sınıf arkadaşlarından ve bir yapay zekâ mentordan geri bildirim aldığı platformdur. Tüm kurs boyunca oluşturdukları portfolyo da oradadır. Ders kartları öğrencilerinize Sparks’a <b>ne zaman</b> gideceklerini söyler; çalışmanın kendisi orada yapılır.</p>" },
        { t: "qa", cols: 2, items: [
          ["🧒 Öğrencileriniz nasıl giriş yapar", "<b>Sign in with Kodland</b> ile. Kodland platformundaki kullanıcı adları ve şifreleri <b>otomatik olarak doldurulur</b>: hiçbir şey yazmaları gerekmez ve ayrıca bir kayıt yoktur."],
          ["👩‍🏫 Siz nasıl giriş yaparsınız", "BO’dakilerden farklı, <b>kendi giriş bilgilerinizi</b> kullanırsınız. Bunları size <b>Operasyon veya Eğitim departmanı</b> verir. Bunlar size verilene kadar aşağıdaki video içeride ne olduğunu gösterir."]
        ]},
        { t: "html", html: "<p><b>Öğrencileriniz Sparks’ta ne yapar</b></p><ul><li><b>📰 Feed:</b> sınıf arkadaşlarının projelerini görür ve onlara tepki verir, yapay zekâ mentorun geri bildirimini okurlar.</li><li><b>📁 My projects:</b> kaydettikleri veya yayınladıkları her şey, tek bir yerde.</li><li><b>🎨 Studio:</b> derste üretim yaptıkları yer: oyunlar ve web uygulamaları, Python, Scratch, piksel sanatı, animasyon, müzik, skinler.</li><li><b>🚀 Publish project:</b> bitmiş bir projeyi paylaşır ve kimin görebileceğini seçerler (gizli de olabilir).</li><li><b>🏆 Challenges:</b> otomatik kontrollü görevler ve ödül olarak kristaller.</li><li><b>🤖 Yapay zekâ yardımcısı:</b> ipuçları, fikirler ve açıklamalar. Yapay zekâ önerir, karar yazarındır.</li></ul><p>Klasik beğeniler yoktur: öğrenciler <b>tepkiler</b> ve kısa <b>değerlendirmeler</b> bırakır (genel izlenim, güçlü yönler, geliştirilecekler). Eğitmen olarak sizin değerlendirmeleriniz öne çıkarılır.</p>" },
        { t: "callout", kind: "warn", e: "🔗", html: "<b>Sparks’ta yayınlamak teslim etmek değildir.</b> Her derste yayınlama yoktur: ne zaman olduğunu dersin notları söyler. Olduğunda, öğrencileriniz projelerini yayınlar, sonra bağlantıyı ders kartına yapıştırır ve <b>Submit</b>’e tıklar. İki ayrı adım: ikisini de hatırlatın." }
      ],
      ex: [
        { t: "callout", kind: "tip", e: "🔄", html: "<b>Sparks sürekli güncellenir</b>, bu yüzden gördükleriniz videodakinden biraz farklı görünebilir. Bu normaldir: ana bölümler aynı kalır." },
        { t: "video", src: "https://drive.google.com/file/d/1isAQDb0ga-CaZnxQPCRKNqKqfP_GEh0R/preview",
          title: "Kodland Sparks nasıl çalışır",
          note: "Öğrencilerinizin kullandığı platformda kısa bir tur. <b>Studio’da nasıl ürettiklerini</b>, çalışmalarını nasıl <b>yayınladıklarını</b> ve <b>proje sayfalarını</b> nasıl oluşturduklarını izleyin." }
      ],
      you: [
        { t: "boSim", flag: "sparksSent", msg: "sparks-link-sent", src: "sparks-practice/index.html", e: "🚀", badge: "Pratik",
          title: "Öğrenci olun: projenizi teslim edin",
          text: "Öğrencilerinizinkine benzer bir tarayıcı: oyun Kodland Sparks’ta yayınlanmış, Vibe Coding’in “Publish V1” ders kartı ise başka bir sekmede açık. Projenin bağlantısını kopyalayın ve teslim edin: yaklaşık 3 dakika.",
          doneText: "✅ Projeyi teslim ettiniz", todoText: "○ Projenin bağlantısını teslim edin",
          winTodo: "🎯 Projenin bağlantısını Sparks’tan kopyalayın, karta yapıştırın ve Submit’e tıklayın. Teslim edildiğinde burada bir mesaj görünür.",
          winDone: "✅ Teslim edildi! Bu pencereyi ✕ Kapat ile kapatın ve modül kontrolünü cevaplayın." },
        { t: "check", id: "sparks", title: "Modül kontrolü: Kodland Sparks",
          intro: "Beş kısa soru. Hepsini cevaplayın, sonra kontrol edin. %{pct} gerekiyor.",
          fail: "❌ {right}/{total} doğru. Yukarıdaki açıklamaya bir kez daha göz atıp tekrar deneyin.",
          questions: [
            { q: "Bir öğrenci Sparks’ta “Sign in with Kodland”a tıklıyor. Ne yazması gerekir?",
              o: ["Sparks’a kayıt için yeni bir e-posta ve şifre",
                  "Hiçbir şey: Kodland girişi onun için doldurulur",
                  "Sohbetten gönderdiğiniz eğitmen giriş bilgileri"],
              a: 1 },
            { q: "Sparks, bu eğitimdeki videodan biraz farklı görünüyor. Bu ne anlama gelir?",
              o: ["Sorun yok: Sparks sürekli olarak güncellenmektedir",
                  "Sahte bir siteye girdiniz: kapatıp desteğe bildirin",
                  "Öğrencileriniz çalışmak için düzelmesini beklemeli"],
              a: 0 },
            { q: "Siz, eğitmen olarak, Kodland Sparks’a nasıl giriş yaparsınız?",
              o: ["BO ile aynı kullanıcı adı ve şifreyle",
                  "Operasyon veya Eğitim’den gelen bilgilerle",
                  "Kendi öğrencilerinizden birinin bilgileriyle"],
              a: 1 },
            { q: "Derste öğrencileriniz projelerini Sparks’ta nerede oluşturur?",
              o: ["Feed’de, sınıf arkadaşlarının çalışmalarının yanında",
                  "Challenges’ta, daha fazla kristal kazanmak için",
                  "Studio’da, sonra projeyi orada yayınlarlar"],
              a: 2 },
            { q: "Bir öğrenci oyununu yayınladı. Teslim etmek için bağlantıyı nereden kopyalar?",
              o: ["Proje sayfasının adres çubuğundan",
                  "Feed’de, bir arkadaşının projesinden",
                  "Sizin sohbette gönderdiğiniz mesajdan"],
              a: 0 }
          ]}
      ],
      key: "Öğrencileriniz: <b>Sign in with Kodland</b>, hiçbir şey yazmadan. Siz: <b>Operasyon veya Eğitim</b>’den gelen bilgiler. Ders istediğinde: yayınla → bağlantı karta → <b>Submit</b>." },

    /* ================= 9 · Your preparation routine ================= */
    { id: "routine", t: "Hazırlık rutininiz", k: "5 dk",
      bridge: "Her şeyin nerede olduğunu biliyorsunuz. İşte bu formattaki her dersten önce ve ders sırasında yapacaklarınız.",
      exp: [
        { t: "html", html: "<p>Dersi ezberlemenize gerek yok. Sadece her şeyin <b>nerede</b> olduğunu bilmeniz ve dersin tamamını kendiniz yapmış olmanız yeterli.</p>" },
        { t: "routine", items: [
          ["📅", "Bir gün önce", ["BO’da grubunuzun kursunu, sonra dersi açın.", "Kursunuzda Teacher notes’ta dersi anlatan bir video varsa, izleyin. Yeni formattaki her kursta yoktur.", "Kart 1’i ve her kartın Teacher notes’unu okuyun.", "Kart 1’in hazırlamanızı istediklerini yapın.", "<b>Dersin tamamını kendiniz yapın</b>, bir öğrencinin yapacağı gibi: projeye kadar her görevi.", "Dersin sonunda öğrencilerinizin merakını uyandırmak için bir sonraki dersi de okuyun."]],
          ["⏰", "Dersten hemen önce", ["Dersi BO’da açın, Teacher notes ikinci bir pencerede olsun.", "Tarayıcınızın <b>otomatik çevirisini</b> kapatın: kodları ve komutları bozar.", "Başta göstereceğiniz bitmiş sonucu açın.", "Hazır çözümün veya yedek projenin nerede olduğunu bilin."]],
          ["🎥", "Derste", ["Zamanında başlayın: <b>Assignments</b>’ı ve bir kartı açın, sonra Classroom çubuğundaki <b>Lead the group</b>’a tıklayın.", "Yoklamayı ısınma sırasında alın.", "Her kartta, o kartın Teacher notes’unu izleyin.", "Her öğrenci <b>projesini teslim eder</b>: bir bağlantı veya dosya + <b>Submit</b> (ve ders istediğinde projeyi Sparks’ta yayınlar).", "Son dakikalar: sunum ve değerlendirme (asla kesilmez), ödev, bir sonraki ders hakkında tek bir cümle."]]
        ]}
      ],
      ex: [
        { t: "bocard", task: 1, mode: "notes", hl: ["📋"], cap: "Vibe Coding’de kart 1’de, bir gün önce neyi kontrol edeceğinizi söyleyen bir “📋 Before the lesson” (Dersten önce) bölümü var. Sizin kursunuzda farklı düzenlenmiş olabilir." }
      ],
      you: [
        { t: "check", id: "prep", sort: true, title: "Dersten önceki kontrol listeniz",
          intro: "Bunlardan hangileri hazırlığınızın parçası, hangileri değil? Her maddeyi sıralayın, sonra kontrol edin: yalnızca puanınızı görürsünüz. %{pct} gerekiyor.",
          o: ["✅ Hazırlığımın parçası", "❌ Parçası değil"],
          fail: "❌ {right}/{total} doğru. Yukarıdaki rutine bir kez daha göz atıp tekrar deneyin.",
          questions: [
            { q: "BO’da grubumun kursunu, sonra dersi açmak", a: 0 },
            { q: "Dersi göstermek için slayt sunumu hazırlamak", a: 1 },
            { q: "Kart 1’i okumak: ana sonuç, zaman kuralı, teknik çözümler", a: 0 },
            { q: "Ders kılavuzunu Wiki’de aramak", a: 1 },
            { q: "Her kartın Teacher notes’unu okumak", a: 0 },
            { q: "Her kartı kelimesi kelimesine ezberlemek", a: 1 },
            { q: "Dersin tamamını bir öğrenci gibi kendim yapmak", a: 0 },
            { q: "Öğrencilere etkinliklerin cevaplarını göndermek", a: 1 },
            { q: "Yedeğin veya hazır çözümün nerede olduğunu bilmek", a: 0 },
            { q: "Öğrencilerin merakını uyandırmak için sonraki dersi okumak", a: 0 },
            { q: "Kursta varsa, Teacher notes’taki ders videosunu izlemek", a: 0 },
            { q: "Tarayıcımın otomatik çevirisini kapatmak", a: 0 },
            { q: "Her öğrencinin kopyalaması için proje fikrimi hazırlamak", a: 1 }
          ]}
      ],
      key: "Notları okuyun, <b>dersin tamamını kendiniz yapın</b> ve yedeğin nerede olduğunu bilin." },

    /* ================= 10 · Classroom simulator ================= */
    { id: "sim", t: "Classroom simülatöründe pratik yapın", k: "15 dk",
      bridge: "Tüm parçaları gördünüz. Şimdi Classroom’da yeni formatta bir ders verin ve gerçek durumları çözün. Rahat olun: yaptığınız hiçbir şey gerçek bir öğrenciye ulaşmaz.",
      exp: [
        { t: "steps", items: [
          ["Bölüm 1 · Rehber", "Classroom’da yeni formattaki bir derste adım adım bir tur. Bu, tüm eğitimin son tekrarıdır, bu yüzden atlamayın."],
          ["Bölüm 2 · Canlı durumlar", "Sofia konuşur (sesi açın 🔊) ve her durumu Classroom araçlarıyla çözmek için 30 saniyeniz vardır. İki durumu da (2/2) çözün."],
          ["Eğitime dönüş", "Bitirdiğinizde pencereyi ✕ Kapat ile kapatın ve aşağıdaki son anketi cevaplayın."]
        ]}
      ],
      you: [
        { t: "sim", flag: "classSim", msg: "mc-classroom-done", e: "🎥", badge: "Simülatör",
          title: "Classroom: rehber + 3 gerçek durum",
          text: "Yeni formatta canlı bir ders: materyal kartlarda, slayt yok. Önce rehber, sonra olanları siz çözersiniz: yaklaşık 15 dakika.",
          note: "Simülatör, eğitimin içinde bir pencerede açılır. <b>Rehberle</b> (Bölüm 1) başlayın, sonra <b>canlı durumları</b> (Bölüm 2) çözün.",
          winTodo: "Bölüm 1: rehber · Bölüm 2: canlı durumlar. İkisini de bitirdiğinizde burada bir mesaj görünür.",
          winDone: "✅ Simülatör tamamlandı! Bu pencereyi ✕ Kapat ile kapatın ve son anketi cevaplayın.",
          src: "classroom-sim/Classroom_Sim.html?course=pixel" },
        { t: "survey", id: "final", needs: "classSim", e: "🏁", title: "Son anket: şimdi nasıl hissediyorsunuz?",
          intro: "Son adım! Doğru ya da yanlış cevap yok: görüşünüz eğitimi daha iyi hale getirmemize yardımcı olur.",
          lockMsg: "🔒 Önce Classroom simülatörünü bitirin.",
          questions: [
            { id: "feeling_now", type: "choice", q: "Yeni ders formatıyla eğitim vermek konusunda şimdi kendinizi nasıl hissediyorsunuz?",
              o: ["😟 Endişeli", "😐 Emin değilim", "🙂 Sakin", "🤩 Heyecanlı"] },
            { id: "confidence_now", type: "scale", q: "Yeni modellerle eğitim verme konusunda şimdi kendinize ne kadar güveniyorsunuz?",
              low: "Hiç", high: "Tamamen" },
            { id: "change", type: "open", optional: true, q: "Bu eğitimde değiştireceğiniz bir şey var mı?" },
            { id: "contribution", type: "open", optional: true, q: "Eklemek istediğiniz başka bir şey var mı? Her fikre açığız." }
          ]}
      ],
      key: "Şimdi bir kez pratik yapın; ilk dersiniz size şimdiden tanıdık gelecek." }
  ],

  end: {
    title: "Eğitim tamamlandı. Tebrikler! 🎉",
    lead: "Dersin nerede olduğunu, onu nasıl bulup hazırlayacağınızı ve Classroom’da nasıl yürüteceğinizi biliyorsunuz. Öğrencileriniz sizinle çok şanslı!"
  },

  /* Step 5 · the interactive card (looks like the real platform) */
  acts: {
    crumb: "Kurslarım",
    cardName: "07 · KAYDET · Projenizi teslim edin",
    user: "öğrenci",
    title: "Projenizi teslim edin",
    bannerText: "Adımları sıraya koyun, sonra projenizin bağlantısını teslim edin.",
    checkedLbl: "Kontrol edilir:",
    orderChecked: "sıranın tamamı doğru olduğunda. Yol boyunca yapılan hatalar sayılmaz.",
    linkChecked: "Submit’e bastığınızda.",
    result: "Sonuç",
    orderTitle: "Görev 1 · Adımları sıraya koyun",
    order: ["Projenizi Studio’da bitirin", "Publish’e tıklayın", "Projenizin bağlantısını kopyalayın", "Bağlantıyı buraya yapıştırın ve Submit’e basın"],
    start: [2, 0, 3, 1],
    orderOk: "✅ Otomatik kaydedildi: sonuç sağ üst köşede. Submit gerekmez.",
    linkTitle: "Görev 2 · Bağlantınız",
    linkText: "Yayınlanmış projenizin bağlantısını yapıştırın.",
    placeholder: "https://…",
    submit: "✔ Submit",
    accepted: "Accepted",
    empty: "Önce bir bağlantı yapıştırın.",
    sentMsg: "📤 Accepted: artık eğitmen görebilir. Submit olmadan hiçbir şey kaydedilmezdi.",
    assignments: "Assignments",
    pos: "7 / 9",
    cap: "İkisini de deneyin: <b>adımları fareyle doğru sıraya sürükleyin</b>, sonra herhangi bir bağlantı yapıştırıp <b>Submit</b>’e basın."
  }
};
