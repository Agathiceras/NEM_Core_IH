/* Training hook (the only file added to the BO copy; the BO itself is not changed).
   Loaded by index.html and platform.html.
   - index.html: remembers the language of the training (?lang=en|es|pt|tr|it|pl) for the messages below
     (the BO interface has no Turkish, so the BO itself shows English in the Turkish training).
   - Step 3 · practice: platform.html with Vibe Coding Lesson 1 (2328/48996 en · 2330/49007 it · 2331/49014 pl):
       1) the training is told: postMessage {type:'bo-lesson-found'} to the parent window
          + a note in the browser storage as a backup channel;
       2) a big message in the centre, with confetti: this is the lesson manual, the Teacher notes are your guide.
   - &embed=1 : a real card shown inside a step of the training (no message, no confetti).
       &view=student hides the Teacher notes (what the student sees) · &hl=📋,🤝 opens and marks the toggles whose title has that text.
   - &practice=sparks : the card "Publish V1" inside the Sparks practice. Submit only accepts the link of the project
       opened in the Sparks tab (&url=...); then the training is told: postMessage {type:'sparks-link-sent'}. */
(function () {
  var q = new URLSearchParams(location.search);
  var LANGS = ['en', 'es', 'pt', 'tr', 'it', 'pl', 'id', 'ru', 'ar'];
  var isPlatform = /platform\.html$/i.test(location.pathname);
  // The language of the training lives in window.name ("kl-lang=xx;kl-found=1"): it lasts as long as this BO window
  // (the BO turns tr into en in its own links, so the first ?lang= of the window is the one of the training).
  // A new BO window of the training starts with an empty window.name.
  function nm(k) { var m = new RegExp('(?:^|;)' + k + '=([^;]*)').exec(window.name || ''); return m ? m[1] : null; }
  function setNm(k, v) { var s = (window.name || '').split(';').filter(function (x) { return x && x.indexOf(k + '=') !== 0; }); s.push(k + '=' + v); window.name = s.join(';'); }
  var ql = (q.get('lang') || '').toLowerCase();
  if (!isPlatform && !nm('kl-lang') && LANGS.indexOf(ql) >= 0) setNm('kl-lang', ql);
  try { if (nm('kl-lang')) sessionStorage.setItem('kl-train-lang', nm('kl-lang')); } catch (e) {}
  if (!isPlatform) return;

  var lg = 'en';
  try { lg = (q.get('tl') || nm('kl-lang') || sessionStorage.getItem('kl-train-lang') || q.get('lang') || 'en').toLowerCase(); } catch (e) {}
  function css(t) { var s = document.createElement('style'); s.textContent = t; document.head.appendChild(s); }
  function post(msg) {
    try { if (window.parent && window.parent !== window) window.parent.postMessage(msg, '*'); } catch (e) {}
    try { if (window.top && window.top !== window.parent) window.top.postMessage(msg, '*'); } catch (e) {}
    try { if (window.opener) window.opener.postMessage(msg, '*'); } catch (e) {}
  }
  // after every render of the platform (it redraws the card when the task changes)
  function afterRender(fn) {
    var run = function () { try { fn(); } catch (e) {} };
    new MutationObserver(function () { clearTimeout(afterRender._t); afterRender._t = setTimeout(run, 60); })
      .observe(document.getElementById('app') || document.body, { childList: true, subtree: true });
    setTimeout(run, 300);
  }

  /* ---------- a real card inside the training ---------- */
  if (q.get('embed') === '1') {
    if (q.get('view') === 'student') css('.tn{display:none!important}');
    var hl = (q.get('hl') || '').split(',').filter(Boolean);
    // Teacher notes at the bottom of the card (Code & Game): in the tutor view, scroll down to them and mark them
    if (!hl.length && q.get('view') !== 'student') {
      css('.tn.kl-tn{outline:3px solid #ec5fa6;outline-offset:3px}');
      afterRender(function () {
        var n = document.querySelector('.tn'), sc = document.getElementById('scroll');
        if (!n || !sc || n.classList.contains('kl-tn')) return;
        var r = n.getBoundingClientRect(), rs = sc.getBoundingClientRect();
        if (r.top - rs.top < 300) return;   // already at the top (Vibe Coding): nothing to do
        n.classList.add('kl-tn'); sc.scrollTop += r.top - rs.top - 20;
      });
    }
    if (hl.length) {
      css('.sp.kl-hl{outline:3px solid #ec5fa6;outline-offset:3px;border-radius:10px}.kl-look{margin-left:10px;background:#ec5fa6;color:#fff;border-radius:999px;padding:2px 9px;font-size:12px;font-weight:700}');
      var LOOK = { en: '👀 Look here', es: '👀 Mira aquí', pt: '👀 Olhe aqui', tr: '👀 Buraya bakın', it: '👀 Guarda qui', pl: '👀 Spójrz tutaj', id: '👀 Lihat di sini', ru: "👀 Смотрите сюда", ar: "👀 انظر هنا" };
      afterRender(function () {
        var first = null;
        Array.prototype.forEach.call(document.querySelectorAll('.sp'), function (sp) {
          var h = sp.querySelector('.sp__h span'); if (!h || sp.classList.contains('kl-hl')) return;
          if (hl.some(function (x) { return h.textContent.indexOf(x) >= 0; }) && (q.get('view') !== 'student' || !sp.closest('.tn'))) {
            sp.classList.add('kl-hl', 'open'); h.insertAdjacentHTML('beforeend', '<span class="kl-look">' + (LOOK[lg] || LOOK.en) + '</span>');
            if (!first) first = sp;
          }
        });
        // scroll only inside the card (scrollIntoView would also move the page of the training)
        var sc = first && document.getElementById('scroll');
        if (sc) { var r = first.getBoundingClientRect(), rs = sc.getBoundingClientRect(); sc.scrollTop += r.top - rs.top - 20; }
      });
    }
    return;
  }

  /* ---------- the Sparks practice: hand in the link of the project ---------- */
  if (q.get('practice') === 'sparks') {
    var URL0 = (q.get('url') || '').trim();
    var NO = {
      en: 'This isn’t the link of your project. Go to the <b>Kodland Sparks</b> tab, copy the address at the top and paste it here.',
      es: 'Este no es el link de tu proyecto. Ve a la pestaña de <b>Kodland Sparks</b>, copia la dirección de arriba y pégala aquí.',
      pt: 'Este não é o link do seu projeto. Vá para a aba do <b>Kodland Sparks</b>, copie o endereço lá em cima e cole aqui.',
      tr: 'Bu, projenizin bağlantısı değil. <b>Kodland Sparks</b> sekmesine gidin, üstteki adresi kopyalayın ve buraya yapıştırın.',
      it: 'Questo non è il link del tuo progetto. Vai alla scheda di <b>Kodland Sparks</b>, copia l’indirizzo in alto e incollalo qui.',
      pl: 'To nie jest link do twojego projektu. Przejdź do karty <b>Kodland Sparks</b>, skopiuj adres u góry i wklej go tutaj.',
      id: 'Ini bukan tautan proyekmu. Buka tab <b>Kodland Sparks</b>, salin alamat di bagian atas lalu tempel di sini.',
      ru: "Это не ссылка на твой проект. Открой вкладку <b>Kodland Sparks</b>, скопируй адрес сверху и вставь его сюда.",
      ar: "هذا ليس رابط مشروعك. افتح تبويب <b>Kodland Sparks</b> وانسخ العنوان في الأعلى والصقه هنا."
    };
    css('.tn{display:none!important}' +   // the tutor plays the student here: no Teacher notes
        '.kl-no{margin-top:10px;background:#fff1f5;border:1px solid #f7b6cf;color:#8a1846;border-radius:10px;padding:10px 12px;font-size:14px;line-height:1.5}' +
        '.cx-input.kl-spot,.cx-essay.kl-spot{animation:klSpot 1.2s ease-in-out 3;border-radius:12px}@keyframes klSpot{0%,100%{box-shadow:0 0 0 0 rgba(236,95,166,0)}50%{box-shadow:0 0 0 6px rgba(236,95,166,.55)}}');
    var norm = function (s) { return String(s || '').trim().replace(/^https?:\/\//i, '').replace(/\/+$/, '').toLowerCase(); };
    // before the platform's own Submit handler: a wrong link is not sent
    document.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('.cx-input .cx-send, .cx-essay .cx-send'); if (!b || b.disabled) return;
      var box = b.closest('.cx-input, .cx-essay'), inp = box.querySelector('.cx-in, .cx-ta'), old = box.querySelector('.kl-no');
      if (URL0 && norm(inp.value) !== norm(URL0)) {
        e.stopImmediatePropagation(); e.preventDefault();
        if (!old) box.insertAdjacentHTML('beforeend', '<div class="kl-no">' + (NO[lg] || NO.en) + '</div>');
        return;
      }
      if (old) old.remove();
      setTimeout(function () { post({ type: 'sparks-link-sent', url: inp.value }); }, 50);
    }, true);
    afterRender(function () {
      var box = document.querySelector('.cx-input, .cx-essay');
      if (box && !box.dataset.klSeen) { box.dataset.klSeen = '1'; box.classList.add('kl-spot');
        var sc = document.getElementById('scroll'); if (sc) { var r = box.getBoundingClientRect(), rs = sc.getBoundingClientRect(); sc.scrollTop += r.top - rs.top - 120; } }
    });
    return;
  }

  /* ---------- step 3: the tutor found Lesson 1 of Vibe Coding ---------- */
  var FOUND = { '2328': '48996', '2330': '49007', '2331': '49014', '2238': '47269' };   // en/pt/tr · it · pl · es (Code & Game lvl 1)
  // each training language looks for the course in its own language: es → 2238, it → 2330, pl → 2331, en/pt/tr → 2328
  var TARGET = { es: '2238', it: '2330', pl: '2331' }[lg] || '2328';
  if (q.get('course') !== TARGET || FOUND[TARGET] !== q.get('lesson')) return;

  post({ type: 'bo-lesson-found', course: +q.get('course'), lesson: +q.get('lesson') });
  try { localStorage.setItem('kl-sim-done:bo-lesson-found', String(Date.now())); } catch (e) {}

  // Shown every time the BO window of the training is opened and the lesson is found (window.name lives as long as
  // that window/iframe: it doesn't come back while the tutor moves between the cards, but it does in a new window).
  if (nm('kl-found')) return;
  setNm('kl-found', '1');

  var TXT = {
    en: { title: 'You found the lesson manual!',
          done: '✅ Activity completed: you found the Teacher notes.',
          body: 'This is the material of <b>Lesson 1</b> of Vibe Coding. The yellow block with <b>{TN}</b> at the top of the card is your manual: the plan of the whole lesson, the main result, and what to do when you’re short on time or the tech fails. Every card has its own notes too.',
          next: '<b>Next step:</b> take a minute to read the {TN}: these are the notes you will teach Lesson 1 with. When you are ready, close this window with <b>✕ Close</b> at the top and answer the module check.',
          btn: 'Read the {TN}' },
    es: { title: '¡Encontraste el manual de la clase!',
          done: '✅ Actividad completada: encontraste las notas del tutor.',
          body: 'Este es el material de la <b>Lesson 1</b> de Vibe Coding. El bloque amarillo con <b>{TN}</b> arriba de la tarjeta es tu manual: el plan de toda la clase, el resultado principal y qué hacer si te falta tiempo o falla la tecnología. Cada tarjeta tiene también sus propias notas.',
          next: '<b>Siguiente paso:</b> tómate un minuto para leer las {TN}: son las notas con las que vas a dar la clase 1. Cuando estés listo/a, cierra esta ventana con <b>✕ Cerrar</b> arriba y responde la verificación del módulo.',
          btn: 'Leer las {TN}' },
    pt: { title: 'Você encontrou o manual da aula!',
          done: '✅ Atividade concluída: você encontrou as notas do tutor.',
          body: 'Este é o material da <b>Lesson 1</b> de Vibe Coding. O bloco amarelo com <b>{TN}</b> no topo do cartão é o seu manual: o plano da aula inteira, o resultado principal e o que fazer se faltar tempo ou a tecnologia falhar. Cada cartão também tem as suas próprias notas.',
          next: '<b>Próximo passo:</b> tire um minuto para ler as {TN}: são as notas com as quais você vai dar a aula 1. Quando estiver pronto, feche esta janela com <b>✕ Fechar</b> no topo e responda à verificação do módulo.',
          btn: 'Ler as {TN}' },
    tr: { title: 'Ders kılavuzunu buldunuz!',
          done: '✅ Etkinlik tamamlandı: öğretmen notlarını buldunuz.',
          body: 'Bu, Vibe Coding <b>Lesson 1</b> dersinin materyalidir. Kartın üstündeki <b>{TN}</b> yazan sarı blok sizin kılavuzunuzdur: tüm dersin planı, ana sonuç ve zaman yetmediğinde ya da teknoloji bozulduğunda ne yapacağınız. Her kartın da kendi notları vardır.',
          next: '<b>Sonraki adım:</b> {TN} bölümünü okumak için bir dakikanızı ayırın: Ders 1 dersini bu notlarla vereceksiniz. Hazır olduğunuzda bu pencereyi üstteki <b>✕ Kapat</b> ile kapatın ve modül kontrolünü yanıtlayın.',
          btn: '{TN} bölümünü oku' },
    it: { title: 'Hai trovato il manuale della lezione!',
          done: '✅ Attività completata: hai trovato le note per il tutor.',
          body: 'Questo è il materiale della <b>Lezione 1</b> di Vibe Coding. Il blocco giallo con <b>{TN}</b> in cima alla scheda è il tuo manuale: il piano di tutta la lezione, il risultato principale e cosa fare se manca tempo o la tecnologia non funziona. Ogni scheda ha anche le sue note.',
          next: '<b>Prossimo passo:</b> prenditi un minuto per leggere le {TN}: sono le note con cui terrai la lezione 1. Quando sei pronto, chiudi questa finestra con <b>✕ Chiudi</b> in alto e rispondi alla verifica del modulo.',
          btn: 'Leggi le {TN}' },
    pl: { title: 'Masz instrukcję do lekcji!',
          done: '✅ Zadanie wykonane: znalazłeś notatki dla nauczyciela.',
          body: 'To jest materiał <b>Lekcji 1</b> kursu Vibe Coding. Żółty blok <b>{TN}</b> na górze karty to twoja instrukcja: plan całej lekcji, główny rezultat i co zrobić, gdy brakuje czasu albo zawodzi technika. Każda karta ma też własne notatki.',
          next: '<b>Następny krok:</b> poświęć minutę na przeczytanie {TN}: to notatki, z którymi poprowadzisz lekcję 1. Kiedy skończysz, zamknij to okno przyciskiem <b>✕ Zamknij</b> u góry i odpowiedz na pytania sprawdzające.',
          btn: 'Przeczytaj {TN}' }
  };
  TXT.id = { title: 'Anda menemukan manual pelajaran!',
    done: '✅ Aktivitas selesai: Anda menemukan Teacher notes.',
    body: 'Ini materi <b>Lesson 1</b> Vibe Coding. Blok kuning bertuliskan <b>{TN}</b> di bagian atas kartu adalah manual Anda: rencana seluruh pelajaran, hasil utama, dan apa yang dilakukan jika waktu kurang atau teknologi bermasalah. Setiap kartu juga punya catatannya sendiri.',
    next: '<b>Langkah berikutnya:</b> luangkan satu menit untuk membaca {TN}: dengan catatan inilah Anda akan mengajar Lesson 1. Jika sudah siap, tutup jendela ini dengan <b>✕ Tutup</b> di atas lalu jawab kuis modul.',
    btn: 'Baca {TN}' };
  TXT.ru = {"title": "Вы нашли методичку урока!", "done": "✅ Задание выполнено: вы нашли Teacher notes.", "body": "Это материал <b>Lesson 1</b> курса Vibe Coding. Жёлтый блок <b>{TN}</b> в верхней части карточки — ваша методичка: план всего урока, главный результат и что делать, если не хватает времени или подвела техника. У каждой карточки есть и свои заметки.", "next": "<b>Следующий шаг:</b> уделите минуту и прочитайте {TN}: по этим заметкам вы будете вести Lesson 1. Когда будете готовы, закройте это окно кнопкой <b>✕ Закрыть</b> сверху и пройдите проверку по модулю.", "btn": "Читать {TN}"};
  TXT.ar = {"title": "وجدت دليل الدرس!", "done": "✅ اكتمل النشاط: وجدت Teacher notes.", "body": "هذه مادة <b>Lesson 1</b> في Vibe Coding. القسم الأصفر <b>{TN}</b> أعلى البطاقة هو دليلك: خطة الدرس كاملًا، والنتيجة الرئيسية، وما تفعله إذا ضاق الوقت أو تعطلت التقنية. ولكل بطاقة ملاحظاتها أيضًا.", "next": "<b>الخطوة التالية:</b> خصص دقيقة لقراءة {TN}: فبها ستدرّس Lesson 1. عندما تكون مستعدًا أغلق هذه النافذة بالضغط على <b>✕ إغلاق</b> وأجب عن اختبار الوحدة.", "btn": "اقرأ {TN}"};
  var CG = {
    en: 'This is the material of <b>Lesson 1</b> of Code & Game lvl 1. The yellow block with <b>{TN}</b> at the top of the first card is your manual: the summary and timing of the lesson, the key result, how to prepare and your role. Every card has its own notes too.',
    es: 'Este es el material de la <b>Clase 1</b> de Code & Game lvl 1. El bloque amarillo con <b>{TN}</b> arriba de la primera tarjeta es tu manual: el resumen y los tiempos de la clase, el resultado clave, cómo prepararte y tu rol. Cada tarjeta tiene también sus propias notas.'
  };
  var T = TXT[lg] || TXT.en;
  // Spanish training: the lesson to find is Lesson 1 of Code & Game lvl 1 (the others to explore: Vibe Coding + Game Studio Camp)
  if (q.get('course') === '2238') T = {
    title: T.title, done: T.done, btn: T.btn,
    body: (CG[lg] || CG.en),
    next: T.next.split('Code & Game lvl 1').join('Vibe Coding') };

  function show() {
    if (document.getElementById('klFound')) return;

    // the name of the block exactly as this BO shows it (Teacher notes / Notas para el tutor / Notas para o tutor ...)
    var lb = document.querySelector('.tn__t span'), TN = lb && lb.textContent.trim() ? lb.textContent.trim() : 'Teacher notes';
    var F = function (s) { return s.split('{TN}').join(TN); };
    css('#klFound{position:fixed;inset:0;z-index:99999;background:rgba(10,12,22,.66);display:flex;align-items:center;justify-content:center;padding:16px;font-family:Inter,system-ui,sans-serif;animation:klFade .25s ease-out}' +
      '#klFound .klc{position:relative;z-index:2;background:#fff;color:#1f2433;max-width:560px;width:100%;border-radius:22px;padding:30px 30px 24px;text-align:center;border-top:8px solid #2fbf68;box-shadow:0 30px 80px rgba(0,0,0,.45);animation:klPop .45s cubic-bezier(.2,1.4,.4,1)}' +
      '#klFound .kle{font-size:58px;line-height:1}' +
      '#klFound h2{margin:12px 0 8px;font-size:25px;line-height:1.25}' +
      '#klFound p{color:#454b5e;font-size:15px;line-height:1.6;margin:6px 0}' +
      '#klFound p.kldone{display:inline-block;background:#e6f8ee;color:#16733e;font-weight:700;border-radius:999px;padding:6px 14px;margin:2px 0 8px}' +
      '#klFound p.kln{color:#1f2433;margin:14px 0 0;background:#fff4c7;border-radius:12px;padding:12px 14px;text-align:left}' +
      '#klFound button{border:0;background:#1f2433;color:#fff;border-radius:10px;padding:12px 20px;font-weight:700;font-size:14px;cursor:pointer;margin-top:20px}' +
      '#klFound button:hover{background:#ec5fa6}' +
      '#klFound .klconf{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:1}' +
      '#klFound .klconf i{position:absolute;top:-20px;display:block;border-radius:2px;animation:klFall linear forwards}' +
      '@keyframes klFall{to{transform:translate3d(var(--dx),110vh,0) rotate(var(--r));opacity:.9}}' +
      '@keyframes klPop{from{transform:scale(.7);opacity:0}to{transform:scale(1);opacity:1}}' +
      '@keyframes klFade{from{opacity:0}to{opacity:1}}' +
      '.tn.kl-spot{animation:klSpot 1.2s ease-in-out 3;border-radius:12px}' +
      '@keyframes klSpot{0%,100%{box-shadow:0 0 0 0 rgba(236,95,166,0)}50%{box-shadow:0 0 0 6px rgba(236,95,166,.55)}}');
    var o = document.createElement('div');
    o.id = 'klFound';
    if (lg === 'ar') o.dir = 'rtl';
    var colors = ['#D3FF5F', '#ec5fa6', '#5b8cff', '#ffcc33', '#2fbf68', '#ff7a45'], conf = '';
    for (var i = 0; i < 140; i++) {
      var w = 6 + Math.random() * 7, h = w * (0.4 + Math.random() * 0.8);
      conf += '<i style="left:' + (Math.random() * 100) + '%;width:' + w + 'px;height:' + h + 'px;background:' + colors[i % colors.length] +
        ';--dx:' + (Math.random() * 200 - 100) + 'px;--r:' + (Math.random() * 900 - 450) + 'deg;animation-duration:' + (2.4 + Math.random() * 2.2) + 's;animation-delay:' + (Math.random() * 0.9) + 's"></i>';
    }
    o.innerHTML = '<div class="klconf">' + conf + '</div><div class="klc"><div class="kle">🎉</div><h2>' + T.title + '</h2>' + (T.done ? '<p class="kldone">' + T.done + '</p>' : '') + '<p>' + F(T.body) + '</p><p class="kln">' + F(T.next) + '</p><button id="klFoundOk">📖 ' + F(T.btn) + '</button></div>';
    document.body.appendChild(o);
    document.getElementById('klFoundOk').onclick = function () {
      o.remove();
      var n = document.querySelector('.tn');
      if (n) { n.scrollIntoView({ behavior: 'smooth', block: 'start' }); n.classList.add('kl-spot'); }
    };
  }
  if (document.readyState === 'complete') setTimeout(show, 400);
  else window.addEventListener('load', function () { setTimeout(show, 400); });
})();
