/* =====================================================================
   LEKCJA W BO — TREŚĆ SZKOLENIA (Polski)
   Silnik: assets/engine.js · karty przykładowe: PRAWDZIWE karty Lekcji 1 kursu Vibe Coding w bo-copy/
   (bloki t:"bocard"; it → kurs 2330, pl → 2331, każdy inny język → 2328 po angielsku)
   Nowy język = skopiuj ten plik jako content-xx.js, przetłumacz go, ustaw lang: "xx"
   i dodaj język do TRAINING_LANGS w index.html.
   - Tłumacz TYLKO tekst w cudzysłowach. Nie zmieniaj kluczy, id, flag, linków,
     nazw plików, tagów HTML ani liczb po  a:  (0 = pierwsza opcja).
   - Sprawdziany modułów: wszystkie opcje pytania mają mniej więcej TAKĄ SAMĄ
     długość. Tutor odpowiada na wszystkie pytania, a potem sprawdza: widać tylko
     wynik, żadna odpowiedź nie jest oznaczona jako dobra lub zła. Próg zaliczenia: passPct (80%).
   - Każdy krok ma trzy części: exp (Wyjaśnienie) · ex (Przykład) · you (Twoja kolej).
   - Zablokowana ścieżka: ankieta początkowa otwiera krok 1, a każdy kolejny krok
     otwiera się dopiero po rozwiązaniu „Twojej kolei” w poprzednim kroku.
   - Id pytań ankiet (start / final) NIE są tłumaczone: to kolumny wyników.
   ===================================================================== */
window.EM2 = {
  id: "ih-em-model-v2",            // LMS training id
  lang: "pl",
  title: "Prowadzenie lekcji z materiałem w BO",
  chip: "Szkolenie dla tutorów · Nowy format lekcji",
  footer: "kodland · Prowadzenie lekcji z materiałem w BO",
  passPct: 80,
  // Web App URL (Google Apps Script) arkusza Google z ankietami IH (jedna zakładka na szkolenie + ankietę).
  // Ten sam URL w każdym języku. Puste = odpowiedzi trafiają tylko do LMS (zdarzenie postMessage "survey").
  surveyUrl: "https://script.google.com/macros/s/AKfycbyqcgAH0k4lQ93-Ilt4N1FZfYffj_ubiLuj0S_3eNAGYh-VuoHjmt-7tX3Px_k9xgE-/exec",

  ui: {
    stepOf: "Krok {n} z {total}",
    nextUp: "Następny krok",
    finish: "Zakończ szkolenie",
    back: "← Wstecz",
    next: "Dalej →",
    start: "Zaczynamy →",
    welcome: "Witamy",
    done: "Gotowe",
    keyTakeaway: "Najważniejsza myśl:",
    howTitle: "Każdy krok działa tak samo",
    outcomesTitle: "Po tym szkoleniu będziesz umieć:",
    secs: {
      exp: ["💡", "Wyjaśnienie", "Co musisz wiedzieć"],
      ex:  ["👀", "Przykład", "Zobacz to w prawdziwej lekcji"],
      you: ["✍️", "Twoja kolej", "Spróbuj samodzielnie"]
    },
    viewTutor: "👩‍🏫 Co widzisz ty",
    viewStudent: "🧒 Co widzi uczeń",
    tagStudent: "🧒 Widok ucznia",
    tagNotes: "👩‍🏫 Teacher notes",
    tagTutor: "👩‍🏫 Widok tutora",
    realCard: "Prawdziwa karta:",
    cardOf: "{course} · Lekcja {lesson} · karta {n}.",
    lookHere: "👀 Spójrz tutaj",
    quizRight: "✅ Dobrze! ",
    quizWrong: "❌ Źle. Przejrzyj treść powyżej i spróbuj ponownie.",
    wrongMark: "❌ Źle",
    checkAnswers: "Sprawdź moje odpowiedzi",
    answered: "Odpowiedzi: {n}/{total}",
    retry: "↺ Spróbuj ponownie",
    checkPass: "✅ Poprawnych odpowiedzi: {right}/{total}. Świetna robota!",
    checkFail: "❌ Poprawnych odpowiedzi: {right}/{total}. Potrzebujesz {pct}%. Przejrzyj jeszcze raz treść powyżej i spróbuj ponownie.",
    checkLocked: "🔒 Najpierw znajdź materiał lekcji w BO.",
    surveyTag: "Twoja opinia · nie ma złych odpowiedzi",
    lockRule: "Każdy krok otwiera się, gdy rozwiążesz „Twoją kolej” w poprzednim kroku.",
    lockedNext: "Rozwiąż „Twoją kolej”, aby otworzyć następny krok.",
    lockedStep: "🔒 Ten krok otworzy się po rozwiązaniu „Twojej kolei” w poprzednim kroku.",
    startLocked: "Odpowiedz na ankietę powyżej, aby zacząć szkolenie.",
    simOpen: "▶ Otwórz symulator",
    simReopen: "↺ Otwórz symulator ponownie",
    simDone: "✅ Symulator ukończony",
    simTodo: "○ Symulator do zrobienia",
    winTodo: "Symulator jest otwarty. Gdy skończysz, pojawi się tu komunikat.",
    winDone: "✅ Gotowe! Zamknij to okno przyciskiem ✕ Zamknij i wróć do szkolenia.",
    zoom: "Powiększ",
    surveyMulti: "Zaznacz wszystkie pasujące odpowiedzi.",
    surveyWrite: "Napisz tutaj…",
    surveyOptional: "opcjonalnie",
    surveySend: "Wyślij moje odpowiedzi",
    surveyMissing: "Odpowiedz na wszystkie pytania, które nie są opcjonalne.",
    surveyThanks: "✅ <b>Dziękujemy!</b> Twoje odpowiedzi zostały wysłane.",
    finalTitle: "Szkolenie ukończone! 🎉",
    finalText: "<b>Następny krok: wypełnij DST.</b> Wróć na <b>platformę LMS</b> i odpowiedz na pytania DST, końcowego testu tego szkolenia.",
    close: "Zamknij",
    menu: "Menu",
    menuHide: "Ukryj menu: treść zajmie cały ekran",
    menuShow: "Pokaż menu",
    reviewMode: "Tryb przeglądu",
    reviewTip: "Każdy krok jest otwarty, a każdy sprawdzian jest już zaliczony z dobrymi odpowiedziami, więc możesz swobodnie przeglądać treść. Nic nie jest zapisywane ani wysyłane do LMS.",
    videoOpen: "Otwórz w nowej karcie ↗",
    devLink: "🛠 Deweloper",
    devAll: "Oznacz wszystko jako gotowe",
    // Shown above every video in the translated versions only (the videos are in English).
    // Say which language to choose: the language of this file.
    subsTip: "<b>Film jest po angielsku.</b> Włącz automatyczne napisy: kliknij <b>CC</b> (lub ⚙️ → Napisy → Przetłumacz automatycznie) i wybierz <b>polski</b>.",
    // Start survey: who you are (goes with your answers to the results sheet)
    emailLabel: "Twój służbowy e-mail Kodland",
    emailPlaceholder: "imie.nazwisko@kodland.org",
    emailError: "Wpisz swój służbowy e-mail Kodland (kończy się na @kodland…).",
    regionLabel: "Twój region",
    regionPlaceholder: "Wybierz swój region…",
    regionError: "Wybierz swój region.",
    // [id (do NOT translate), visible name]
    regions: [["brazil", "Brazylia"], ["latam", "LATAM (w tym Hiszpania)"], ["mena", "MENA"], ["italy", "Włochy"], ["poland", "Polska"], ["uk", "Wielka Brytania"], ["usa", "USA"], ["indonesia", "Indonezja"], ["gcc", "GCC"], ["cis", "WNP"]]
  },

  intro: {
    kicker: "Szkolenie dla tutorów",
    title: "Prowadzenie lekcji z materiałem w BO",
    lead: "Witamy! Kursy w nowym formacie działają trochę inaczej: nie ma podręcznika na Wiki ani prezentacji, bo cała lekcja jest w BO. W około 75 minut pokażemy ci, gdzie ją znaleźć, jak ją przygotować, jak poprowadzić ją w Classroom, jak uczniowie uczą się w tym formacie i jak tworzą w Kodland Sparks. Wszystko przećwiczysz samodzielnie, krok po kroku.",
    meta: ["⏱ Około 75 min", "10 kroków", "Ćwiczenia w BO, w Sparks i w Classroom", "Krótkie sprawdziany modułów", "2 krótkie ankiety"],
    outcomes: [
      "Znaleźć i przygotować każdą lekcję w BO, z Teacher notes jako przewodnikiem",
      "Prowadzić grupę w Classroom bez slajdów i dopilnować, żeby każdy projekt został oddany",
      "Uczyć tak, żeby uczniowie odkrywali, tworzyli własne projekty i udostępniali je w Kodland Sparks"
    ],
    // Okienko po kliknięciu „Zaczynamy” (przed krokiem 1)
    warn: { title: "Zanim zaczniesz",
      html: "Rzetelnie wykonaj każdy sprawdzian i każde zadanie praktyczne. Jeśli zadania nie zostaną wykonane rzetelnie, poprosimy cię o <b>ponowne przejście szkolenia</b>.",
      btn: "Dalej!" }
  },

  /* Ankieta początkowa (strona powitalna): „Zaczynamy” otwiera się po jej wysłaniu */
  surveys: {
    start: { id: "start", identity: true, e: "👋", title: "Zanim zaczniesz: krótkie pytania o ciebie",
      intro: "Twój e-mail i trzy krótkie pytania. Nie ma dobrych ani złych odpowiedzi: pomagają nam lepiej cię wspierać.",
      questions: [
        { id: "feeling", type: "choice", q: "Jak czujesz się teraz w związku z prowadzeniem zajęć w nowym formacie lekcji?",
          o: ["😟 Obawa", "😐 Niepewność", "🙂 Spokój", "🤩 Entuzjazm"] },
        { id: "formats", type: "multi", q: "W jakich formatach zdarzało ci się prowadzić lekcje?",
          o: ["📚 Tradycyjny (Wiki + prezentacje)", "👥 Równoległy", "🧩 Nowy model (instrukcje na platformie)"] },
        { id: "confidence", type: "scale", q: "Jak pewnie czujesz się, prowadząc zajęcia w nowych modelach?",
          low: "Wcale", high: "W pełni" }
      ]}
  },

  steps: [
    /* ================= 1 ================= */
    { id: "bo", t: "Z Wiki do BO", k: "5 min",
      bridge: "Zacznijmy od największej zmiany: gdzie lekcja jest teraz i dlaczego.",
      exp: [
        { t: "html", html: "<p>Do tej pory twoja lekcja była rozproszona po różnych miejscach: <b>podręcznik na Wiki</b> dla ciebie, a w BO <b>prezentacja</b> udostępniana na ekranie, materiały kursu i instrukcje dla uczniów. W nowym formacie nie ma podręcznika na Wiki ani prezentacji i to celowo: niczego nie brakuje.</p>" },
        { t: "ba", before: ["Wcześniej", ["Wszystko jest w BO, ale odsyła cię w różne miejsca: instrukcje do prowadzenia lekcji prowadzą na <b>Wiki</b>, a prezentacja z teorią do <b>Google Slides</b>", "Udostępniasz ekran, a uczniowie patrzą", "Żeby aktywności były oznaczone jako ukończone, musisz prosić uczniów o kliknięcie <b>Submit</b>"], "media/With_Wiki.png"],
                   now: ["Teraz", ["Cała treść lekcji jest w <b>Assignments</b>. Bez prezentacji i bez podręczników na Wiki", "Zamiast Wiki masz teraz <b>Teacher notes</b> w zadaniach, i widzisz je tylko ty", "Zamiast pokazywać Google Slides, używasz teraz przycisku <b>Lead the group</b> (za chwilę zobaczysz, jak działa): uczniowie widzą twoje karty i podążają za lekcją", "Odpowiedzi w testach <b>zapisują się i są oceniane automatycznie</b>. Tylko link lub plik projektu wymaga przycisku <b>Submit</b>"], "media/With_BO.png"] },
        { t: "html", html: "<p><b>Dlaczego to dobra wiadomość dla ciebie</b></p><ul><li><b>Wszystko w jednym miejscu.</b> Twój przewodnik jest tuż obok aktywności, o której mówi.</li><li><b>Uczniowie działają, a nie tylko patrzą.</b> Wszyscy pracują w karcie, więc lekcja to praktyka od pierwszej minuty.</li><li><b>Ich praca się liczy.</b> To, co uczniowie robią w kartach, zapisuje się w ich zadaniach na zajęciach i w pracy domowej.</li><li><b>Zawsze aktualne.</b> Gdy zespół kursu ulepszy kartę, od razu widzisz nową wersję.</li></ul>" }
      ],
      ex: [
        { t: "callout", kind: "tip", e: "👆", html: "Wypróbuj w przykładzie: kliknij <b>👩‍🏫 Co widzisz ty</b> i <b>🧒 Co widzi uczeń</b> i porównaj, jak kartę widzisz <b>ty</b>, a jak twój <b>uczeń</b> w Classroom." },
        { t: "bocard", task: 4, mode: "both", cap: "Jedna karta, dwa widoki: ty widzisz na górze Teacher notes, twój uczeń widzi tylko aktywność." }
      ],
      you: [
        { t: "check", id: "wiki", title: "Sprawdzian modułu: z Wiki do BO",
          intro: "Trzy szybkie pytania. Odpowiedz na wszystkie, a potem sprawdź. Potrzebujesz {pct}%.",
          fail: "❌ Poprawnych odpowiedzi: {right}/{total}. Przejrzyj jeszcze raz wyjaśnienie powyżej i spróbuj ponownie.",
          questions: [
            { q: "Przygotowujesz lekcję w nowym formacie i nie możesz znaleźć ani podręcznika na Wiki, ani prezentacji. Co się dzieje?",
              o: ["Zaginęły, więc trzeba napisać do supportu",
                  "Ich nie ma: twój przewodnik jest w lekcji w BO",
                  "Trzeba użyć podręcznika podobnego kursu"],
              a: 1 },
            { q: "Nie ma już slajdów. Jak uczniowie podążają za lekcją?",
              o: ["Udostępniasz im na ekranie stronę z BO",
                  "Dzięki Lead the group widzą twoje karty",
                  "Każdy uczeń czyta Wiki na własną rękę"],
              a: 1 },
            { q: "Uczeń odpowiada na pytania testowe w karcie. Co jeszcze musi zrobić, żeby to się liczyło?",
              o: ["Nic: odpowiedzi w testach zapisują się i oceniają same",
                  "Kliknąć Submit pod testem, inaczej odpowiedzi przepadną",
                  "Wysłać ci na czacie zrzut ekranu z odpowiedziami"],
              a: 0 }
          ]}
      ],
      key: "Bez Wiki i bez slajdów: lekcją <b>są</b> karty w BO, a twój przewodnik jest <b>w nich</b>." },

    /* ================= 2 ================= */
    { id: "find", t: "Przygotuj się do lekcji", k: "6 min",
      bridge: "Gdzie więc jest podręcznik do przygotowania lekcji? Dobra wiadomość: już go nie potrzebujesz.",
      exp: [
        { t: "html", html: "<p class=\"bigq\">❓ Jak mam przygotować się do lekcji bez podręcznika?</p><p>To proste: treść <b>każdej lekcji jest w BO</b>. Ten krótki film pokazuje, jak ją znaleźć:</p>" },
        { t: "callout", kind: "tip", e: "📝", html: "W filmie przykładem jest kurs <b>Pixel Art</b>. Lekcję znajdziesz <b>tak samo w każdym kursie w nowym formacie</b>, ale notatki mogą być w różnych kursach zorganizowane trochę inaczej: na przykład liczba rozwijanych sekcji nie zawsze jest taka sama." },
        { t: "video", src: "https://drive.google.com/file/d/15FygE2GD1DvcpDvNTQdJsFP9LQry-q15/preview",
          title: "Jak znaleźć materiał lekcji w BO",
          list: ["Otwórz w BO kurs swojej grupy.",
                 "Otwórz lekcję: jej karty <b>są</b> lekcją.",
                 "Zacznij od karty 1: zawiera notatki do całej lekcji. W przykładzie widzisz główny rezultat, plan lekcji, „Mało czasu” i „Gdy zawiedzie technika”; twój kurs może je organizować trochę inaczej."] },
        { t: "callout", kind: "tip", e: "🎬", html: "<b>Niektóre kursy mają w Teacher notes także film</b>, który wyjaśnia lekcję. Nie każdy kurs w nowym formacie go ma: jeśli twoja lekcja ma taki film, obejrzyj go podczas przygotowań. To najszybszy sposób, żeby zrozumieć lekcję, zanim przejdziesz przez karty." },
        { t: "callout", kind: "warn", e: "⚠️", html: "Zawsze otwieraj kurs <b>swojej</b> grupy, w języku twojej grupy." },
        { t: "callout", kind: "ok", e: "🧭", html: "<b>Za chwilę: twoja kolej.</b> Przećwiczysz szukanie instrukcji do lekcji w różnych kursach w nowym formacie. Po drodze zobaczysz też różne rodzaje Teacher notes, jakie może mieć kurs." }
      ],
      key: "Kurs twojej grupy → lekcja → <b>najpierw karta 1</b> (i film o lekcji w notatkach, jeśli jest), potem każda kolejna karta." },

    /* ================= 3 ================= */
    { id: "practice", t: "Ćwiczenie: znajdź lekcję w BO", k: "10 min",
      bridge: "Twoja kolej! Tym razem bez przewodnika: znajdź samodzielnie materiał lekcji w BO.",
      exp: [
        { t: "html", html: "<p>Tutaj masz kopię BO, dokładnie taką, jaką zobaczysz w pracy. Otwiera się w oknie wewnątrz szkolenia i są w niej trzy kursy w nowym formacie. Wyobraź sobie, że właśnie dostajesz nową grupę: uczy się <b>Vibe Coding</b>.</p><div class=\"goal\">🎯 Twoje zadanie: znajdź materiał <b>Lekcji 1 kursu Vibe Coding</b> (kurs <b>[2331] Vibe Coding … [Poland]</b>) i przeczytaj jej Teacher notes.</div><ul><li>Skorzystaj z tego, co pokazano w filmie w kroku 2. Dasz radę!</li><li>Gdy otworzysz właściwy materiał, pojawi się komunikat.</li><li>Potem swobodnie przejrzyj dwa pozostałe kursy: <b>Code & Game lvl 1</b> i <b>Game Studio Camp</b> (ma moduł Pixel Art). Otwórz w każdym z nich jakąś lekcję i porównaj jej Teacher notes z notatkami Vibe Coding.</li><li>Zamknij okno przyciskiem <b>✕ Zamknij</b> i odpowiedz na sprawdzian modułu.</li></ul>" }
      ],
      you: [
        { t: "boSim", flag: "boFound", msg: "bo-lesson-found", src: "bo-copy/index.html", e: "🗂️", badge: "BO",
          title: "BO: znajdź materiał lekcji",
          text: "Kopia prawdziwego BO. Znajdź Lekcję 1 kursu Vibe Coding i przeczytaj jej Teacher notes, a potem przejrzyj dwa pozostałe kursy: około 10 minut.",
          doneText: "✅ Materiał lekcji znaleziony", todoText: "○ Znajdź materiał lekcji w BO",
          winTodo: "🎯 Znajdź materiał Lekcji 1 kursu Vibe Coding i przeczytaj jej Teacher notes. Gdy go znajdziesz, pojawi się komunikat.",
          winDone: "✅ Jest! Przeczytaj Teacher notes, przejrzyj dwa pozostałe kursy, a potem zamknij to okno przyciskiem ✕ Zamknij i odpowiedz na sprawdzian modułu." },
        { t: "check", id: "bo", needs: "boFound", title: "Sprawdzian modułu: znajdowanie i przygotowanie lekcji",
          intro: "Pięć krótkich pytań o to, co udało ci się znaleźć w BO. Odpowiedz na wszystkie, a potem sprawdź. Potrzebujesz {pct}%.",
          fail: "❌ Poprawnych odpowiedzi: {right}/{total}. Otwórz jeszcze raz BO, przejrzyj notatki trzech kursów i spróbuj ponownie.",
          questions: [
            { survey: true, q: "Czy łatwo było znaleźć materiał lekcji w BO?",
              o: ["Tak, udało się od razu",
                  "Tak, po jednej lub dwóch próbach",
                  "Zajęło mi to chwilę",
                  "Nie, było trudno go znaleźć"] },
            { q: "Jaka ścieżka prowadzi do materiału lekcji w BO?",
              o: ["Wiki → podręcznik kursu → strona lekcji",
                  "Courses → kurs → Assignments → aktywność",
                  "Czat grupy → link wysłany przez koordynatora",
                  "Mój profil → Ustawienia → Pobrane → plik lekcji"],
              a: 1 },
            { q: "Jak nazywa się blok, w którym znajdziesz, co robić w każdej karcie lekcji?",
              o: ["Lesson manual",
                  "Teacher notes",
                  "Study guide",
                  "Course plan"],
              a: 1 },
            { q: "Czy wszystkie kursy mają takie same Teacher notes?",
              o: ["Tak, każdy kurs ma dokładnie te same sekcje",
                  "Nie, sekcje zmieniają się w zależności od kursu",
                  "Tylko kursy dla tej samej grupy wiekowej"],
              a: 1 },
            { q: "W której karcie znajdziesz plan całej lekcji?",
              o: ["W karcie 1",
                  "W ostatniej karcie",
                  "W karcie z pracą domową",
                  "W dowolnej, losowej karcie"],
              a: 0 }
          ]}
      ],
      key: "Jeśli udało ci się znaleźć tę lekcję, znajdziesz <b>każdą</b>: Courses → kurs → Assignments → aktywność. Każdy kurs organizuje swoje notatki na swój sposób." },

    /* ================= 4 ================= */
    { id: "notes", t: "Notatki każdej karty", k: "5 min",
      bridge: "Po karcie 1 każda karta ma własne krótkie notatki. Każda ich część odpowiada na pytanie, które pojawi się w środku lekcji.",
      exp: [
        { t: "html", html: "<p><b>W każdym kursie</b> notatki karty odpowiadają na trzy pytania. Nazwy i format różnią się w zależności od kursu:</p>" },
        { t: "qa", items: [
          ["⏱ Czas", "„Poświęcam tu 5 minut czy 20?”"],
          ["🎯 Cel karty", "„Co uczniowie mają wynieść z tej karty?”"],
          ["👩‍🏫 Co ma zrobić nauczyciel", "„Co robię w tej karcie, krok po kroku?”"]
        ]},
        { t: "html", html: "<p><b>Dodatkowe notatki i wskazówki zależą od kursu.</b> Niektóre kursy dodają więcej sekcji, z własnymi nazwami i emoji. W Vibe Coding znajdziesz na przykład takie (twój kurs może mieć inne albo nie mieć ich wcale):</p>" },
        { t: "qa", items: [
          ["🖥 Najpierw pokaż", "„Co pokazuję na swoim ekranie, zanim zrobią to uczniowie?”"],
          ["❓ Sprawdź", "„O co zapytać, żeby sprawdzić, czy zrozumieli?”"],
          ["🤝 Typowe problemy", "„Uczeń ma taki problem: co robię?”"],
          ["🧯 Plan B", "„Narzędzie albo AI nie odpowiada: jak uczeń może dalej pracować?”"]
        ]}
      ],
      ex: [
        { t: "bocard", task: 7, mode: "tutor", hl: ["🤝"], cap: "Przeczytaj notatki na górze (czas, co najpierw pokazać, pytanie sprawdzające) i otwórz sekcje. W twoim kursie dodatkowe sekcje mogą wyglądać inaczej." }
      ],
      you: [
        { t: "check", id: "notes", title: "Sprawdzian modułu: notatki każdej karty",
          intro: "Dwa pytania z twoich lekcji. Odpowiedz na oba, a potem sprawdź. Potrzebujesz {pct}%.",
          fail: "❌ Poprawnych odpowiedzi: {right}/{total}. Przejrzyj jeszcze raz wyjaśnienie powyżej i spróbuj ponownie.",
          questions: [
            { q: "Które części znajdziesz w notatkach karty w każdym kursie?",
              o: ["Czas, cel karty i to, co ma zrobić nauczyciel",
                  "Pytanie na start, pomoc dla uczniów i rezultat",
                  "Tylko czas: reszta notatek jest na Wiki",
                  "Odpowiedzi do każdej aktywności w karcie ucznia"],
              a: 0 },
            { q: "Notatki twojego kursu nie mają sekcji „🤝 Typowe problemy”. Co to znaczy?",
              o: ["Karta jest zepsuta: zgłaszasz to do supportu",
                  "Wszystko w porządku: dodatkowe sekcje są różne",
                  "Korzystasz zamiast tego z notatek innego kursu"],
              a: 1 }
          ]}
      ],
      key: "Każda karta: <b>czas, cel i to, co robisz</b>. Dodatkowe wskazówki zależą od kursu." },

    /* ================= 5 · Dwa rodzaje aktywności ================= */
    { id: "submit", t: "Dwa rodzaje aktywności", k: "6 min",
      bridge: "Zanim zostawimy karty: to, co uczniowie w nich robią, musi się zapisać. Oto jak to działa.",
      exp: [
        { t: "html", html: "<p>Karty mają <b>dwa rodzaje aktywności</b>, a każdy zapisuje się inaczej:</p>" },
        { t: "ba", before: ["✅ Zapisuje się automatycznie", ["Testy: wybór odpowiedzi, kolejność, łączenie w pary, przeciąganie, listy kontrolne", "Zapisuje się i ocenia samo: wynik pojawia się w prawym górnym rogu", "<b>Bez przycisku Submit</b>"]],
                   now: ["📤 Wymaga Submit", ["<b>Link</b> albo <b>plik projektu</b>", "Uczeń klika niebieski przycisk <b>Submit</b>, tuż obok pola", "<b>Bez Submit nic się nie zapisze</b>, nawet jeśli praca jest zrobiona na ekranie"]] },
        { t: "html", html: "<p>Projekt to serce lekcji, więc dopilnuj, żeby oddał go <b>każdy</b> uczeń. I pamiętaj: na lekcjach, na których uczniowie publikują projekt w Kodland Sparks, publikacja to <b>nie</b> oddanie. Wklejają link do karty i klikają <b>Submit</b>.</p>" }
      ],
      ex: [
        { t: "html", html: "<p><b>1. Prawdziwa platforma.</b> Tak wyglądają karty u twoich uczniów:</p>" },
        { t: "clips", items: [
          { src: "media/result_good_EM.mp4", tag: "✅ Zapisuje się automatycznie", cls: "ok", cap: "Elementy na właściwym miejscu się zapalają. Wynik pojawia się w prawym górnym rogu." },
          { src: "media/result_bad_EM.mp4", tag: "🔁 Sprawdza się samo", cls: "ok", cap: "Każda odpowiedź sprawdza się sama: wynik aktualizuje się automatycznie, bez Submit." },
          { src: "media/send_bottom.mp4", tag: "📤 Wymaga Submit", cls: "ko", cap: "Link albo plik projektu: odda go tylko przycisk obok pola (<b>Submit</b> lub <b>Send</b>): „Accepted”." }
        ]},
        { t: "html", html: "<p><b>2. Teraz spróbuj samodzielnie</b>, jako uczeń, w karcie podobnej do prawdziwej:</p>" },
        { t: "acts" }
      ],
      sub: { ex: "Najpierw prawdziwa platforma, potem spróbuj samodzielnie" },
      you: [
        { t: "check", id: "submit", title: "Sprawdzian modułu: dwa rodzaje aktywności",
          intro: "Trzy sytuacje z twoich lekcji. Odpowiedz na wszystkie, a potem sprawdź. Potrzebujesz {pct}%.",
          fail: "❌ Poprawnych odpowiedzi: {right}/{total}. Spróbuj jeszcze raz z kartą powyżej i podejdź ponownie.",
          questions: [
            { q: "Wszyscy uczniowie wkleili na ekranie link do swojego projektu, ale następnego dnia nie ma ani jednego projektu. Dlaczego?",
              o: ["Aktywność w karcie była zepsuta",
                  "Nikt nie kliknął Submit, żeby go oddać",
                  "Tutor za wcześnie zamknął lekcję"],
              a: 1 },
            { q: "Co z tego wymaga przycisku Submit?",
              o: ["Test z czterema odpowiedziami",
                  "Układanie kroków w kolejności",
                  "Link do gotowego projektu"],
              a: 2 },
            { q: "Uczeń opublikował swój projekt. Czy jest już oddany?",
              o: ["Tak, publikacja to to samo co oddanie",
                  "Tylko jeśli projekt jest widoczny dla wszystkich",
                  "Jeszcze nie: link idzie do karty, potem Submit"],
              a: 2 }
          ]}
      ],
      key: "Testy zapisują się same. Zanim zamkniesz lekcję, zawsze zapytaj: <b>„Czy wszyscy oddali swój projekt?”</b>" },

    /* ================= 6 · W Classroom: Lead the group ================= */
    { id: "lead", t: "W Classroom: Lead the group", k: "6 min",
      bridge: "Wiesz już, gdzie jest materiał i jak zapisuje się praca uczniów. Zobaczmy teraz, jak lekcja wygląda w Classroom.",
      exp: [
        { t: "html", html: "<p class=\"bigq\">❓ Skoro cały materiał jest w BO, co dzieje się w Classroom? Czy nadal używam prezentacji?</p><p><b>Koniec ze slajdami.</b> Cała lekcja jest w Classroom w zakładce <b>Zadania</b> (Assignments), z kartami, wyjaśnieniami i aktywnościami.</p><p>A żeby wszyscy podążali za tobą, tak jak przy prezentacji, Classroom ma na swoim pasku przycisk <b>Lead the group</b>. Zawsze w tej kolejności:</p><ol class=\"do\"><li><b>Najpierw</b> otwórz zakładkę <b>Zadania</b> i otwórz jedną z kart.</li><li><b>Potem</b> kliknij przycisk <b>Lead the group</b> na pasku Classroom.</li><li>Od tej chwili uczniowie <b>automatycznie</b> widzą to, co masz otwarte, a każdy pracuje w swojej kopii. Nie musisz ich prosić, żeby cokolwiek otwierali albo włączali.</li></ol><ul><li>Uczeń, który dołącza później, trafia od razu do karty, którą masz otwartą.</li><li>Obok każdego imienia widzisz, kto za tobą podąża, a kto pracuje samodzielnie.</li><li>Uczeń może kliknąć <b>Work independently</b> i wrócić przyciskiem <b>Return</b>.</li><li>Uczniowie nigdy nie widzą twoich Teacher notes.</li></ul>" },
        { t: "callout", kind: "warn", e: "🎨", html: "<b>W narzędziach wbudowanych nic się nie kopiuje.</b> Lead the group przenosi uczniów do karty, którą otwierasz, ale to, co robisz <b>wewnątrz</b> narzędzia, np. we wbudowanym Studio albo w Wordwall, nie powtarza się na ich ekranach. I odwrotnie: jeśli uczniowie rysują we wbudowanym Studio, a ty przechodzisz między kartami z włączonym Lead the group, twoje działania mogą przeszkodzić im w rysowaniu. Kiedy tworzą, zostań na ich karcie." }
      ],
      ex: [
        { t: "callout", kind: "tip", e: "🎬", html: "Zwróć uwagę na kolejność: <b>najpierw</b> zakładka Zadania i karta, <b>potem</b> przycisk <b>Lead the group</b> na pasku Classroom. Uczniowie sami przechodzą do tej samej aktywności, niczego nie klikając, w tempie tutora." },
        { t: "video", src: "https://drive.google.com/file/d/1zCH9K3m9L1ccSflLVLIPPdefhj_iVx0P/preview", title: "Lead the group w akcji" }
      ],
      you: [
        { t: "check", id: "leadgrp", title: "Sprawdzian modułu: Lead the group",
          intro: "Cztery szybkie pytania. Odpowiedz na wszystkie, a potem sprawdź. Potrzebujesz {pct}%.",
          fail: "❌ Poprawnych odpowiedzi: {right}/{total}. Przejrzyj jeszcze raz wyjaśnienie i film, a potem spróbuj ponownie.",
          questions: [
            { q: "Chcesz, żeby wszyscy za tobą podążali. W jakiej kolejności to robisz?",
              o: ["Włączasz Lead the group, potem prosisz uczniów o Zadania",
                  "Otwierasz Zadania i kartę, potem klikasz Lead the group",
                  "Udostępniasz ekran, potem wysyłasz wszystkim link do karty"],
              a: 1 },
            { q: "Lead the group jest włączone. Czy prosisz uczniów, żeby otworzyli zakładkę Zadania?",
              o: ["Tak, inaczej nie zobaczą karty, którą otwierasz",
                  "Nie, automatycznie widzą to, co masz otwarte",
                  "Tylko uczniów, którzy dołączyli do lekcji później"],
              a: 1 },
            { q: "Przy włączonym Lead the group rysujesz coś we wbudowanym Studio. Co widzą uczniowie?",
              o: ["Twój rysunek pojawia się też w ich Studio",
                  "Kartę, ale bez twoich działań w narzędziu",
                  "Nic: ich ekran jest pusty, aż skończysz"],
              a: 1 },
            { q: "Lead the group jest włączone, a uczeń klika „Work independently”. Co się dzieje?",
              o: ["Opuszcza lekcję i musi dołączyć ponownie",
                  "Pracuje samodzielnie i widzi przycisk „Return”",
                  "Jego praca przestaje się zapisywać w karcie"],
              a: 1 }
          ]}
      ],
      key: "Bez slajdów: otwórz <b>Zadania</b> i kartę, kliknij <b>Lead the group</b> na pasku Classroom, a wszyscy zobaczą to, co otwierasz." },

    /* ================= 7 · Jak uczą się twoi uczniowie ================= */
    { id: "learn", t: "Jak uczą się twoi uczniowie", k: "10 min",
      bridge: "Wiesz już, jak poprowadzić lekcję. Teraz najważniejsze: <b>jak</b> uczyć w tym formacie, żeby uczniowie naprawdę się uczyli.",
      exp: [
        { t: "html", html: "<p>Platforma to tylko połowa sukcesu. W tym formacie uczniowie nie kopiują tego, co robisz: <b>budują własny projekt</b>, a ty prowadzisz ich przez cykl, który powtarza się na każdej lekcji:</p>" },
        { t: "cycle", cls: "loop", items: [
          ["Cel", "Co dziś zrobię?"],
          ["Pierwsza wersja", "Coś, co działa, nawet jeśli jest proste."],
          ["Problem", "Coś się psuje albo nie wygląda tak, jak trzeba."],
          ["Poprawka", "Szukają przyczyny i próbują ją rozwiązać."],
          ["Ulepszenie", "Ulepszają projekt po swojemu."],
          ["Pokaz", "Prezentują go i dostają informację zwrotną."],
          ["Refleksja", "Co mi się udało stworzyć? Czego się dziś nauczyłem/-am?"]
        ]},
        { t: "qa", cols: 2, items: [
          ["🔍 Najpierw niech odkrywają", "Daj uczniom szansę eksperymentować i dochodzić do rozwiązań samodzielnie. Nie pokazuj od razu, jak to zrobić, i nie podawaj „poprawnej” odpowiedzi."],
          ["🐞 Błędy to część nauki", "Gdy coś się psuje, nie naprawiaj tego za nich. Zapytaj: <i>Co widzisz? Jak myślisz, dlaczego tak się dzieje? Co spróbujesz zrobić? Zadziałało?</i>"],
          ["🎨 Ich własne wybory", "Każdy projekt powinien być inny. Nie narzucaj pomysłów: pozwól każdemu uczniowi wybrać swojego bohatera, swoją historię, swój styl."],
          ["🪜 Na początku więcej pomocy, potem więcej swobody", "Prowadź uważnie na początku kursu i każdego zadania, a potem stopniowo się wycofuj. Szybsi uczniowie dostają dodatkowe zadanie albo trudniejszą wersję projektu; uczniom, którzy zostają w tyle, dawaj po jednej małej wskazówce, a jeśli lekcja ma projekt zapasowy, sięgnij po niego."],
          ["💬 Informacja zwrotna z trzech stron", "Od <b>ciebie</b> (imię + co się udało + jedna wskazówka), od <b>grupy</b> (podczas pokazu oraz przez reakcje i recenzje w Sparks) i od <b>samego ucznia</b> (w refleksji)."],
          ["🤖 Korzystaj z AI mądrze", "Nie odsuwaj AI na bok. Naucz kolejności: <b>najpierw spróbuj, potem zapytaj AI, a potem zdecyduj</b>, co wziąć z jej odpowiedzi i dlaczego."]
        ]},
        { t: "callout", kind: "tip", e: "🌟", html: "<b>Pokazywanie i publikowanie mają znaczenie.</b> Gdy uczniowie pokazują swój projekt, dostają dobrą informację zwrotną i publikują swoją pracę, widzą efekt swojego wysiłku i to, jak reagują na niego inni. To właśnie motywuje ich do dalszej nauki." }
      ],
      ex: [
        { t: "video", src: "https://drive.google.com/file/d/19lmD5drfCsvbXDvtanSNWH14bH0Fd0-9/preview",
          title: "Prawdziwa lekcja z materiałem w BO",
          note: "Lekcja <b>Sound Design</b> poprowadzona z użyciem kart i Lead the group. Nie musisz oglądać całości: zobacz początek, jedną kartę i zakończenie. Każdy kurs w nowym formacie działa tak samo." }
      ],
      sub: { ex: "Prawdziwa lekcja" },
      you: [
        { t: "check", id: "learn", title: "Sprawdzian modułu: jak uczą się twoi uczniowie",
          intro: "Trzy sytuacje z twoich lekcji. Odpowiedz na wszystkie, a potem sprawdź. Potrzebujesz {pct}%.",
          fail: "❌ Poprawnych odpowiedzi: {right}/{total}. Przejrzyj jeszcze raz wyjaśnienie powyżej i spróbuj ponownie.",
          questions: [
            { q: "Uczeń pisze: „Mój projekt przestał działać, naprawisz go?” Co robisz najpierw?",
              o: ["Naprawiasz go na jego ekranie, żeby nie został w tyle",
                  "Pytasz, co widzi, dlaczego tak jest i co spróbuje",
                  "Wysyłasz mu na czacie gotowe rozwiązanie karty"],
              a: 1 },
            { q: "Widzisz, że wszystkie projekty w twojej grupie wyglądają dokładnie jak twój przykład. Co powinno się zmienić?",
              o: ["Nic: ten sam projekt łatwiej jest sprawdzić",
                  "Dłużej pokazywać przykład, żeby lepiej go kopiowali",
                  "Pozwolić każdemu wybrać własny pomysł i styl"],
              a: 2 },
            { q: "Uczeń skończył zadanie dużo wcześniej niż inni. Co robisz?",
              o: ["Dajesz mu dodatkowe zadanie lub trudniejszą wersję",
                  "Każesz mu cicho czekać, aż reszta grupy skończy",
                  "Prosisz, żeby pomógł, robiąc zadania za innych"],
              a: 0 }
          ]}
      ],
      key: "Cel → pierwsza wersja → problem → poprawka → ulepszenie → pokaz → refleksja. <b>Oni próbują, ty pytasz.</b>" },

    /* ================= 8 · Kodland Sparks ================= */
    { id: "sparks", t: "Kodland Sparks: tu uczniowie tworzą", k: "10 min",
      bridge: "Nowość w tym formacie: projekty, które publikują twoi uczniowie, trafiają na nową platformę, <b>Kodland Sparks</b>. Tam nie tylko publikują: mogą też od razu tworzyć niemal każdy projekt z kodem albo multimediami. W tym kroku dowiesz się, jak poruszać się po Kodland Sparks, jak publikuje się projekt i jak uczniowie go udostępniają.",
      exp: [
        { t: "html", html: "<p><b>Kodland Sparks</b> to platforma, na której uczniowie <b>budują</b> swoje projekty, <b>publikują</b> je i dostają informację zwrotną od kolegów i od mentora AI. Tam też znajduje się ich portfolio z całego kursu. Karty lekcji mówią uczniom, <b>kiedy</b> wejść do Sparks, a sama praca odbywa się właśnie tam.</p>" },
        { t: "qa", cols: 2, items: [
          ["🧒 Jak wchodzą uczniowie", "Przez <b>Sign in with Kodland</b>. Login i hasło do ich platformy Kodland <b>uzupełniają się automatycznie</b>: nie muszą niczego wpisywać i nie ma osobnej rejestracji."],
          ["👩‍🏫 Jak wchodzisz ty", "Używasz <b>własnych danych logowania</b>, innych niż do BO. Dostajesz je od <b>działu Operations lub Teaching</b>. Dopóki ich nie masz, film poniżej pokazuje, co jest w środku."]
        ]},
        { t: "html", html: "<p><b>Co uczniowie robią w Sparks</b></p><ul><li><b>📰 Feed:</b> oglądają projekty kolegów, reagują na nie i czytają informację zwrotną od mentora AI.</li><li><b>📁 Moje projekty:</b> wszystko, co zapisali lub opublikowali, w jednym miejscu.</li><li><b>🎨 Studio:</b> tu tworzą na zajęciach: gry i aplikacje webowe, Python, Scratch, pixel art, animacje, muzykę, skiny.</li><li><b>🚀 Opublikuj projekt:</b> udostępniają gotowy projekt i wybierają, kto może go zobaczyć (prywatny też jest w porządku).</li><li><b>🏆 Wyzwania:</b> zadania z automatycznym sprawdzaniem i kryształami w nagrodę.</li><li><b>🤖 Asystent AI:</b> wskazówki, pomysły i wyjaśnienia. AI podpowiada, autor decyduje.</li></ul><p>Nie ma klasycznych „lajków”: uczniowie zostawiają <b>reakcje</b> i krótkie <b>recenzje</b> (ogólne wrażenie, mocne strony, co poprawić). Twoje recenzje jako tutora są wyróżnione.</p>" },
        { t: "callout", kind: "warn", e: "🔗", html: "<b>Opublikowanie w Sparks to nie oddanie pracy.</b> Nie każda lekcja obejmuje publikację: kiedy tak jest, mówią ci o tym notatki lekcji. Wtedy uczniowie publikują projekt, potem wklejają link do karty lekcji i klikają <b>Submit</b>. To dwa różne kroki: przypomnij o obu." }
      ],
      ex: [
        { t: "callout", kind: "tip", e: "🔄", html: "<b>Sparks jest stale aktualizowany</b>, więc to, co widzisz, może wyglądać trochę inaczej niż w filmie. To normalne: główne elementy pozostają takie same." },
        { t: "video", src: "https://drive.google.com/file/d/1isAQDb0ga-CaZnxQPCRKNqKqfP_GEh0R/preview",
          title: "Jak działa Kodland Sparks",
          note: "Krótki przegląd platformy, z której korzystają uczniowie. Zobacz, jak <b>tworzą w Studio</b>, <b>publikują</b> swoją pracę i budują <b>stronę projektu</b>." }
      ],
      you: [
        { t: "boSim", flag: "sparksSent", msg: "sparks-link-sent", src: "sparks-practice/index.html", e: "🚀", badge: "Ćwiczenie",
          title: "Wciel się w ucznia: oddaj swój projekt",
          text: "Przeglądarka taka jak u twoich uczniów: gra jest opublikowana w Kodland Sparks, a w drugiej karcie przeglądarki czeka karta lekcji „Opublikuj V1” kursu Vibe Coding. Skopiuj link do projektu i oddaj go: około 3 minut.",
          doneText: "✅ Projekt oddany", todoText: "○ Oddaj link do projektu",
          winTodo: "🎯 Skopiuj link do projektu w Sparks, wklej go w karcie lekcji i kliknij Wyślij. Gdy projekt zostanie oddany, pojawi się tu komunikat.",
          winDone: "✅ Oddane! Zamknij to okno przyciskiem ✕ Zamknij i odpowiedz na sprawdzian modułu." },
        { t: "check", id: "sparks", title: "Sprawdzian modułu: Kodland Sparks",
          intro: "Pięć szybkich pytań. Odpowiedz na wszystkie, a potem sprawdź. Potrzebujesz {pct}%.",
          fail: "❌ Poprawnych odpowiedzi: {right}/{total}. Przejrzyj jeszcze raz wyjaśnienie powyżej i spróbuj ponownie.",
          questions: [
            { q: "Uczeń klika w Sparks „Sign in with Kodland”. Co musi wpisać?",
              o: ["Nowy e-mail i hasło, żeby zarejestrować się w Sparks",
                  "Nic: jego login Kodland uzupełnia się automatycznie",
                  "Twoje dane tutora, które wysyłasz mu na czacie"],
              a: 1 },
            { q: "Sparks wygląda trochę inaczej niż w filmie z tego szkolenia. Co to znaczy?",
              o: ["Wszystko w porządku: Sparks jest stale aktualizowany",
                  "To fałszywa strona: zamknij ją i zgłoś to supportowi",
                  "Uczniowie muszą czekać z pracą, aż ktoś to naprawi"],
              a: 0 },
            { q: "Jak ty, jako tutor, wchodzisz do Kodland Sparks?",
              o: ["Tym samym loginem i hasłem co do BO",
                  "Danymi od działu Operations lub Teaching",
                  "Loginem jednego z twoich uczniów"],
              a: 1 },
            { q: "Gdzie podczas lekcji uczniowie budują swój projekt w Sparks?",
              o: ["W Feed, obok projektów swoich kolegów",
                  "W Wyzwaniach, żeby zdobyć więcej kryształów",
                  "W Studio, a potem tam go publikują"],
              a: 2 },
            { q: "Uczeń opublikował swoją grę. Skąd kopiuje link, żeby ją oddać?",
              o: ["Z paska adresu na stronie projektu",
                  "Z Feed, spod projektu kolegi z grupy",
                  "Z czatu, do którego mu go wysyłasz"],
              a: 0 }
          ]}
      ],
      key: "Uczniowie: <b>Sign in with Kodland</b>, nic nie wpisują. Ty: dane od <b>Operations lub Teaching</b>. Gdy lekcja tego wymaga: opublikuj → link w karcie → <b>Submit</b>." },

    /* ================= 9 · Twoja rutyna przygotowania ================= */
    { id: "routine", t: "Twoja rutyna przygotowania", k: "5 min",
      bridge: "Wiesz już, gdzie jest wszystko. Oto, co robić przed każdą lekcją w tym formacie i w jej trakcie.",
      exp: [
        { t: "html", html: "<p>Nie musisz uczyć się lekcji na pamięć. Wystarczy, że wiesz, <b>gdzie</b> co jest, i że wcześniej samodzielnie przejdziesz całą lekcję.</p>" },
        { t: "routine", items: [
          ["📅", "Dzień wcześniej", ["Otwórz w BO kurs swojej grupy, a potem lekcję.", "Jeśli w Teacher notes twojego kursu jest film, który wyjaśnia lekcję, obejrzyj go. Nie każdy kurs w nowym formacie go ma.", "Przeczytaj kartę 1 i Teacher notes każdej karty.", "Przygotuj to, o co prosi karta 1.", "<b>Przejdź samodzielnie całą lekcję</b>, tak jak zrobiłby to uczeń: każde zadanie, aż po projekt.", "Przeczytaj też następną lekcję, żeby na końcu wzbudzić ciekawość uczniów."]],
          ["⏰", "Tuż przed lekcją", ["Otwórz lekcję w BO, a Teacher notes w drugim oknie.", "Wyłącz <b>automatyczne tłumaczenie</b> w przeglądarce: psuje kody i polecenia.", "Otwórz gotowy rezultat, który pokażesz na początku.", "Wiedz, gdzie jest gotowe rozwiązanie lub projekt zapasowy."]],
          ["🎥", "Na lekcji", ["Zacznij punktualnie: otwórz <b>Zadania</b> i kartę, a potem kliknij <b>Lead the group</b> na pasku Classroom.", "Sprawdź obecność podczas rozgrzewki.", "W każdej karcie kieruj się jej Teacher notes.", "Każdy uczeń <b>oddaje swój projekt</b>: link lub plik + <b>Submit</b> (i publikuje go w Sparks, gdy lekcja tego wymaga).", "Ostatnie minuty: pokaz i refleksja (nigdy ich nie skracaj), praca domowa, jedno zdanie o następnej lekcji."]]
        ]}
      ],
      ex: [
        { t: "bocard", task: 1, mode: "notes", hl: ["📋"], cap: "W Vibe Coding karta 1 ma sekcję „📋 Przed lekcją”, która mówi, co sprawdzić dzień wcześniej. W twoim kursie może to być zorganizowane inaczej." }
      ],
      you: [
        { t: "check", id: "prep", sort: true, title: "Twoja lista kontrolna przed lekcją",
          intro: "Które z tych rzeczy są częścią twojego przygotowania, a które nie? Posortuj każdą pozycję, a potem sprawdź: zobaczysz tylko wynik. Potrzebujesz {pct}%.",
          o: ["✅ Część mojego przygotowania", "❌ Nie jest jego częścią"],
          fail: "❌ Poprawnych odpowiedzi: {right}/{total}. Przejrzyj jeszcze raz rutynę powyżej i spróbuj ponownie.",
          questions: [
            { q: "Otworzyć w BO kurs mojej grupy, a potem lekcję", a: 0 },
            { q: "Przygotować prezentację ze slajdami do pokazania lekcji", a: 1 },
            { q: "Przeczytać kartę 1: główny rezultat, zasada „mało czasu”, rozwiązania problemów technicznych", a: 0 },
            { q: "Szukać podręcznika lekcji na Wiki", a: 1 },
            { q: "Przeczytać Teacher notes każdej karty", a: 0 },
            { q: "Nauczyć się każdej karty na pamięć, słowo po słowie", a: 1 },
            { q: "Samodzielnie przejść całą lekcję, tak jak uczeń", a: 0 },
            { q: "Wysłać uczniom odpowiedzi do aktywności", a: 1 },
            { q: "Wiedzieć, gdzie jest projekt zapasowy lub gotowe rozwiązanie", a: 0 },
            { q: "Przeczytać następną lekcję, żeby wzbudzić ciekawość uczniów", a: 0 },
            { q: "Obejrzeć film o lekcji w Teacher notes, jeśli kurs go ma", a: 0 },
            { q: "Wyłączyć automatyczne tłumaczenie w przeglądarce", a: 0 },
            { q: "Przygotować własny pomysł na projekt, który skopiuje każdy uczeń", a: 1 }
          ]}
      ],
      key: "Przeczytaj notatki, <b>przejdź samodzielnie całą lekcję</b> i wiedz, gdzie jest projekt zapasowy." },

    /* ================= 10 · Symulator Classroom ================= */
    { id: "sim", t: "Ćwiczenia w symulatorze Classroom", k: "15 min",
      bridge: "Znasz już wszystkie elementy. Teraz poprowadź lekcję w nowym formacie w Classroom i rozwiąż prawdziwe sytuacje. Spokojnie: nic, co zrobisz, nie dotrze do prawdziwego ucznia.",
      exp: [
        { t: "steps", items: [
          ["Część 1 · Przewodnik", "Przewodnik krok po kroku po lekcji w nowym formacie w Classroom. To końcowa powtórka całego szkolenia, więc go nie pomijaj."],
          ["Część 2 · Sytuacje na żywo", "Sofia mówi (podgłośnij dźwięk 🔊), a ty masz 30 sekund na rozwiązanie każdej sytuacji za pomocą narzędzi Classroom. Rozwiąż obie (2 z 2)."],
          ["Powrót do szkolenia", "Gdy skończysz, zamknij okno przyciskiem ✕ Zamknij i wypełnij ankietę końcową poniżej."]
        ]}
      ],
      you: [
        { t: "sim", flag: "classSim", msg: "mc-classroom-done", e: "🎥", badge: "Symulator",
          title: "Classroom: przewodnik + 3 prawdziwe sytuacje",
          text: "Lekcja na żywo w nowym formacie: materiał jest w kartach, bez slajdów. Najpierw przewodnik, potem rozwiązujesz to, co się dzieje: około 15 minut.",
          note: "Symulator otwiera się w oknie wewnątrz szkolenia. Zacznij od <b>przewodnika</b> (Część 1), a potem rozwiąż <b>sytuacje na żywo</b> (Część 2).",
          winTodo: "Część 1: przewodnik · Część 2: sytuacje na żywo. Gdy skończysz obie, pojawi się tu komunikat.",
          winDone: "✅ Symulator ukończony! Zamknij to okno przyciskiem ✕ Zamknij i wypełnij ankietę końcową.",
          src: "classroom-sim/Classroom_Sim.html?course=pixel" },
        { t: "survey", id: "final", needs: "classSim", e: "🏁", title: "Ankieta końcowa: jak się teraz czujesz?",
          intro: "Ostatni krok! Nie ma dobrych ani złych odpowiedzi: twoja opinia pomaga nam ulepszać szkolenie.",
          lockMsg: "🔒 Najpierw ukończ symulator Classroom.",
          questions: [
            { id: "feeling_now", type: "choice", q: "Jak czujesz się teraz w związku z prowadzeniem zajęć w nowym formacie lekcji?",
              o: ["😟 Obawa", "😐 Niepewność", "🙂 Spokój", "🤩 Entuzjazm"] },
            { id: "confidence_now", type: "scale", q: "Jak pewnie czujesz się teraz, prowadząc zajęcia w nowych modelach?",
              low: "Wcale", high: "W pełni" },
            { id: "change", type: "open", optional: true, q: "Czy coś w tym szkoleniu warto zmienić?" },
            { id: "contribution", type: "open", optional: true, q: "Chcesz jeszcze coś dodać? Każdy pomysł jest mile widziany." }
          ]}
      ],
      key: "Poćwicz raz teraz, a twoja pierwsza lekcja będzie ci już znajoma." }
  ],

  end: {
    title: "Szkolenie ukończone. Świetna robota! 🎉",
    lead: "Wiesz, gdzie jest lekcja, jak ją znaleźć i przygotować oraz jak poprowadzić ją w Classroom. Twoi uczniowie mają szczęście, że cię mają!"
  },

  /* Krok 5 · interaktywna karta (wygląda jak prawdziwa platforma) */
  acts: {
    crumb: "Moje kursy",
    cardName: "07 · ZAPISZ · Oddaj swój projekt",
    user: "uczeń",
    title: "Oddaj swój projekt",
    bannerText: "Ułóż kroki w kolejności, a potem oddaj link do swojego projektu.",
    checkedLbl: "Sprawdza się:",
    orderChecked: "gdy cała kolejność jest poprawna. Błędy po drodze się nie liczą.",
    linkChecked: "gdy naciśniesz Submit.",
    result: "Wynik",
    orderTitle: "Zadanie 1 · Ułóż kroki w kolejności",
    order: ["Dokończ swój projekt w Studio", "Kliknij Publish", "Skopiuj link do swojego projektu", "Wklej tu link i naciśnij Submit"],
    start: [2, 0, 3, 1],
    orderOk: "✅ Zapisano automatycznie: wynik jest w prawym górnym rogu. Submit nie jest potrzebne.",
    linkTitle: "Zadanie 2 · Twój link",
    linkText: "Wklej link do swojego opublikowanego projektu.",
    placeholder: "https://…",
    submit: "✔ Submit",
    accepted: "Accepted",
    empty: "Najpierw wklej link.",
    sentMsg: "📤 Accepted: teraz tutor może to zobaczyć. Bez Submit nic by się nie zapisało.",
    assignments: "Zadania",
    pos: "7 z 9",
    cap: "Wypróbuj oba: <b>przeciągnij kroki</b> myszką do właściwej kolejności, potem wklej dowolny link i naciśnij <b>Submit</b>."
  }
};
