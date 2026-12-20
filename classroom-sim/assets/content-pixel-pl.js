/* ============================================================
   Mini-courses Classroom simulator · PIXEL ART · Lesson 1 · POLISH
   Source: Mini Cursos/Pixel Art.txt (Lesson 1 “Coin reward animation”).
   The Teacher notes are shortened and the parallel-format lines were removed.
   Translate only the text inside quotes / backticks. Keep HTML tags, ${...} placeholders,
   keys, ids, file names and URLs unchanged.
   ============================================================ */
window.CONTENT = { lang: 'pl' };

/* =========================================================
   INTERFACE STRINGS
   ========================================================= */
CONTENT.ui = {
  title: 'Symulator Classroom · Nowy format lekcji',
  headerTitle: 'Lekcja w nowym formacie · Classroom',
  online: '2 online',
  guideChip: 'Część 1 · Przewodnik po lekcji',
  freeChip: 'Swobodne zwiedzanie',
  leave: 'Opuść sesję',
  classroom: 'Klasa',
  assignments: 'Zadania',
  prevTask: 'Previous task',
  nextTask: 'Next task',
  leadGroup: 'Lead the group',
  endSession: 'Opuść sesję',
  student: 'Sofia',
  tutorInitial: 'T',
  tutorYou: 'Tutor (ty)',
  following: 'Following the teacher',
  platformLang: 'PL ˅',
  platformUser: 'Tutor',
  teacherNotes: 'Teacher notes',
  submit: '✔ Submit',
  check: '✔ Sprawdź',
  sent: '✓ Wysłano',
  choose: 'Wybierz…',
  upload: 'Upuść tu plik albo kliknij, żeby go przesłać',
  coachStep: (n, total) => `Przewodnik po lekcji · ${n}/${total}`,
  next: 'Dalej →',
  skip: 'Dalej →',
  back: '← Wstecz',
  replay: '↺ Powtórz przewodnik',
  clickHint: '👆 Kliknij podświetlony element (albo użyj przycisku Dalej)',
  openSections: (opened, total) => `Otwórz wszystkie sekcje (${opened}/${total})`,
  scrollEndNotes: 'Przewiń do końca notatek',
  scrollEndCard: 'Przewiń do końca karty'
};

/* Start card (the introduction is in the training, above the simulator) */
CONTENT.start = {
  kicker: 'Symulator Classroom · Część 1',
  title: 'Lekcja w nowym formacie',
  text: 'Sofia dołączyła do lekcji w <b>nowym formacie</b>: cała lekcja jest w kartach, bez slajdów. Idź za przewodnikiem i zobacz, jak prowadzisz taką lekcję w Classroom z widoku tutora. Potem, w Części 2, rozwiążesz dwie sytuacje na żywo.',
  btn: 'ROZPOCZNIJ PRZEWODNIK →'
};

/* =========================================================
   LESSON CARDS — Pixel Art, Lesson 1 “Coin reward animation”
   ========================================================= */
CONTENT.activities = ({ M, tnotes, spoiler, media, banner, ul, ol, test, group, example, checklist, order, choice, dnd, input, fileBox, cols, purple, video, table }) => {
  // The notes of one card: time, goal, check-in question and the three usual sections
  const cn = (title, time, goal, ask, calls, worked, behind) => tnotes(
    `<h2>Karta „${title}”</h2><p><strong>⏱ ${time}</strong></p><p><strong>🎯</strong> ${goal}</p><p><strong>👀 Pytanie kontrolne:</strong> ${ask}</p>` +
    spoiler('🤝 Gdy uczeń prosi o pomoc', table(['Co widzi uczeń', 'Co zrobić'], calls)) +
    spoiler('✅ Jak poznać, że się udało', `<p>${worked}</p>`) +
    spoiler('⏩ Gdy uczeń zostaje w tyle', `<p>${behind}</p>`));
  const H = M('f90151a0-0f8c-4e89-ba29-26406a61f366.png'), H2 = M('c1f3d633-03d1-43e0-b536-93508980ce4c.png');
  const stuck = extra => spoiler('Coś nie działa?', extra + '<p>Dalej nie wychodzi? Podnieś rękę i zawołaj swojego tutora.</p>');
  const waiting = txt => purple(`⏳ <strong>Czekasz na tutora?</strong> ${txt}`);

  return [
  /* ---------- 1 ---------- */
  { title:'Gotowi? Twoja pierwsza pikselowa misja! 👾', html:
    tnotes(`
      <h1>Przed lekcją: animacja monety-nagrody</h1>
      <p><strong>Lekcja 1 z 5 · 60 minut · 10 kart i zadanie domowe</strong></p>
      <p><strong>Przebieg lekcji:</strong></p>
      ${ol(['<b>Początek (00–05):</b> powitanie, cel, uczniowie logują się do Sparks.','<b>Główna praca:</b> projekt 16×16 i rozgrzewka → kontur → złoto i symbol → światło i cień → obrót 🏁 → sprawdzenie → GIF, publikacja, link.','<b>Zakończenie (55–60):</b> pokaz, monety, zadanie domowe.'])}
      <p><strong>🏁 Główny rezultat:</strong> własna moneta ucznia 16×16 w Pixel Studio: schodkowy kontur, złoto, symbol, światło z lewej góry i cień. Moneta się obraca: 🟢 4 klatki, sylwetki przerysowane ze schematu w karcie 7; 🟡 4 klatki tylko na podstawie szerokości; 🔴 6 klatek, blask przesuwa się razem z obrotem. GIF jest opublikowany w Sparks (prywatnie wystarczy), zapisany na komputerze, a link jest w karcie 9.</p>
      ${spoiler('🗺 Plan lekcji', table(['Czas','Karta'], [['00–05','1 · Twoja pierwsza pikselowa misja'],['05–12','2 · Pierwsze piksele'],['12–15','3 · Prosty kształt, wyraźny charakter'],['15–20','4 · Kontur'],['20–28','5 · Projekt i złoto'],['28–35','6 · Światło i głębia'],['35–47','7 · Ożyw swoją monetę 🏁'],['47–50','8 · Sprawdź animację'],['50–55','9 · Zapisz i opublikuj'],['55–60','10 · Monety i następna lekcja']]) + '<p>Uczniowie sprawdzają swoją pracę za pomocą list kontrolnych, obrazka do porównania i krótkich testów. Minuty są rozpisane dla początkującego.</p>')}
      ${spoiler('⏳ Mało czasu: jedna zasada na całą lekcję', '<p>W karcie 1 podaj konkretną godzinę: start + 45 minut. O tej godzinie uczniowie kończą klatkę, którą właśnie rysują, i przechodzą do karty 8. Dwie klatki obrotu (moneta i wąska moneta) już wyglądają jak obrót, więc klatki 2 nigdy się nie pomija. Tylko jedna klatka? Uczeń publikuje PNG zamiast GIF-a. <b>Nigdy nie pomijaj:</b> klatki 2, publikacji, monet, zadania domowego.</p>')}
      ${spoiler('🧑‍🎨 Gdy uczeń czeka', table(['Gdzie','Co robi uczeń'], [['Sparks go nie wpuszcza (karta 1)','Rysuje monetę 4×4 na papierze w kratkę.'],['Pomagasz innemu uczniowi (karty 2–9)','W Drafcie (szkic, slot 0): kryształ albo serce do runnera.'],['Skończył wcześniej (karty 7–9)','⭐ Kolejny poziom animacji albo drugi przedmiot-nagroda w tym samym stylu.']]))}
      ${spoiler('📋 Przed lekcją', ul(['Zaloguj się do Sparks na konto testowego ucznia i raz otwórz Pixel Studio: sprawdź, czy Studio się otwiera i czy da się utworzyć płótno 16×16.','Uczeń ma w Studio 3 sloty na wszystkie programy plus Draft. Ta lekcja potrzebuje jednego slotu i Draftu.','<b>Sloty, jedna zasada na cały kurs:</b> praca opublikowana i pobrana może zwolnić swój slot. Nigdy nie czyść nieopublikowanej pracy.']))}
      ${spoiler('🛠 Gdy zawiedzie technika', table(['Co się stało','Co zrobić'], [['Sparks znowu pokazuje stronę logowania','Odśwież raz, potem <b>Sign in with Kodland</b>. Dalej się zapętla? Uczeń rysuje na papierze (karta 1 mu to mówi), a ty w tym czasie naprawiasz logowanie.'],['Wszystkie sloty w Studio są zajęte','Uczeń czyści slot pracy opublikowanej i pobranej. Nigdy nie czyść nieopublikowanej pracy.'],['Pixel Studio w ogóle się nie otwiera','Uczeń rysuje monetę na papierze w kratkę i przesyła zdjęcie w karcie 9. Projekt w Sparks robicie razem po lekcji.']]))}`, 'tn-first') +
    tnotes(`<h2>Karta „Twoja pierwsza pikselowa misja”</h2><p><strong>⏱ 00–05 · początek, z tobą</strong></p>${ol(['Sprawdź dźwięk i obraz. Zapytaj o liczbę nastroju.','Powiedz, jaki jest cel: „Dziś rysujesz własną monetę do gry i sprawiasz, że się obraca.”','Powiedz, jak przebiega lekcja: uczniowie przechodzą przez karty krok po kroku i podnoszą rękę, gdy cię potrzebują.','Podaj godzinę na ostatnie karty: start + 45 minut. „O 17:45 przejdź do karty 8 z tym, co masz.”','Uczniowie logują się do Sparks przyciskiem.'])}<p>Po 5 minutach Sparks dalej się nie otwiera? Uczeń rysuje papierową monetę z fioletowego bloku, a ty pomagasz, jak tylko możesz.</p>`) +
    banner(M('137a6776-301b-4017-98f7-7c9875d26ead.jpg')) +
    `<h1>Gotowi? Twoja pierwsza pikselowa misja! 👾</h1><p>Dziś narysujesz monetę do gry i sprawisz, że będzie się obracać.</p>
     <h2>1. Przywitaj się</h2><p>Włącz kamerę i mikrofon. Podaj tutorowi liczbę: <strong>1</strong> 🚀 pełna gotowość · <strong>2</strong> 👀 ciekawość · <strong>3</strong> 🤔 lekki stresik.</p>
     <h2>2. Jak działa lekcja</h2><p>Pracujesz z tymi kartami, krok po kroku. Podnieś rękę, gdy potrzebujesz tutora.</p><p>⏰ Zapamiętaj godzinę, którą tutor poda ci na ostatnie karty.</p>
     <h2>3. Co zrobisz na tym kursie</h2>` +
    cols([`<img src="${M('866551a8-495d-4804-8715-e01fb5e8cf89.gif')}" alt=""><strong>Lekcja 1</strong> · moneta-nagroda`, `<img src="${M('eca108fe-d403-45f6-a9ef-19dcb65b596d.gif')}" alt=""><strong>Lekcje 2–3</strong> · twój bohater`, `<img src="${M('545ebd00-e4eb-43fe-8902-d3f6a4742ddd.gif')}" alt=""><strong>Lekcje 4–5</strong> · przeciwnicy i strona twojego projektu`]) +
    `<h2>4. Zaloguj się do Sparks</h2>` + `<p style="text-align:center"><span class="link-btn2">Kodland Sparks</span></p><p>Kliknij <strong>Sign in with Kodland</strong>, a potem wróć tutaj.</p>` +
    purple('⏳ <strong>Sparks cię nie wpuszcza?</strong> Narysuj monetę 4×4 na papierze w kratkę.') +
    spoiler('🎬 Zobacz, co zrobisz na tym kursie', video(M('c0ff5ab6-b4a8-4b2a-b277-7e0abf2fc31d.mp4'))) +
    stuck(`<p><strong>Sparks znowu pokazuje stronę logowania.</strong> Odśwież stronę jeden raz. Zaloguj się przez <strong>Sign in with Kodland</strong>. W międzyczasie narysuj monetę na papierze.</p><p><strong>Nie mogę znaleźć mikrofonu ani kamery.</strong> Spójrz na dolny pasek okna lekcji. Kliknij ikonę 🎙️ albo 🎥.</p><img src="${M('1021f4a8-1f6e-48fd-ac1c-1fc18847ab9a.png')}" alt="" style="max-width:50%">`)
  },

  /* ---------- 2 ---------- */
  { title:'Pierwsze piksele 🧪', html:
    cn('Pierwsze piksele', '05–12 · uczniowie pracują samodzielnie',
      'Uczeń tworzy projekt Pixel Art 16×16 i rysuje gwiazdę oraz jabłko. Chodzi o to, że kilka pikseli wystarczy na wyraźny kształt. Tu błędy są w porządku.',
      'spójrz na gwiazdę i zapytaj: „Czy kolega poznałby, że to gwiazda, bez podpisu?”',
      [['Brak wolnego slotu w Studio','Wyczyścić slot pracy opublikowanej i pobranej. Nigdy nie czyścić nieopublikowanej pracy.'],['Płótno nie ma 16×16','Utworzyć nowy projekt i wybrać 16×16.'],['Nie może znaleźć narzędzia','Rozwijana ściągawka w karcie.'],['Pixel Studio się nie otwiera','Uczeń rysuje na papierze w kratkę. Zdjęcie monety trafia do karty 9.']],
      'Płótno 16×16 jest otwarte. Gwiazdę (do 3 kolorów) i jabłko (do 4 kolorów) widać bez podpisu. Kształty mogą być niedokładne.',
      'W 12. minucie gwiazda wystarczy. Jabłko i dinozaur mogą poczekać.') +
    banner(H) +
    `<h1>Pierwsze piksele 🧪</h1><p class="lead-line">⏱ 7 minut · 🎨 Pikselowa ścieżka: 1 z 8</p><p>Dwa szybkie rysunki na rozgrzewkę. Błędy są w porządku.</p><p>🖍 <strong>Nie masz Pixel Studio?</strong> Rysuj na papierze w kratkę.</p>
     <h2>1. Utwórz projekt</h2>` +
    media(M('6f288680-efee-4df4-9f6d-73ba1382cc24.png'), '<p>W Sparks kliknij <strong>Studio</strong> na górze.</p>') +
    media(M('435504f0-31c3-4abe-88b1-661c764fc777.png'), '<p>Wybierz wolny slot → <strong>Pixel Art</strong> → <strong>16 × 16</strong>.</p>') +
    `<h2>2. Narysuj gwiazdę ⭐</h2><p>Weź <strong>Pencil</strong> (ołówek). Narysuj gwiazdę, maksymalnie 3 kolory.</p>` +
    spoiler('Otwórz po pierwszej próbie', '<p>Zacznij od piksela na środku albo małego rombu, a potem dodaj ramiona. Ramiona się nie mieszczą? Zrób je krótsze.</p>') +
    `<h2>3. Narysuj jabłko 🍎</h2><p>Wyczyść płótno. Narysuj jabłko z ogonkiem i listkiem, maksymalnie 4 kolory.</p>` +
    spoiler('Otwórz po pierwszej próbie', '<p>Najpierw narysuj prosty okrągły kształt. Usuń kilka pikseli na górze i na dole. Potem dodaj ogonek i listek.</p>') +
    `<h2>✅ Sprawdź się</h2>` + checklist(['Kolega poznałby moją gwiazdę bez podpisu','Moje jabłko ma ogonek i listek']) +
    waiting('Narysuj kryształ albo serce w Drafcie (szkic, slot 0).') +
    spoiler('⭐ Masz już gotowe?', '<p>Narysuj małego dinozaura: głowa, tułów, ogon, dwie nogi i jeden szczegół według własnego pomysłu.</p>') +
    spoiler('🧰 Ściągawka z edytora', ul(['<strong>Pencil</strong> (ołówek) dodaje piksele ręcznie.','<strong>Eraser</strong> (gumka) usuwa to, czego nie potrzebujesz.','<strong>Fill</strong> (wypełnienie) wypełnia zamknięty obszar.','<strong>Eyedropper</strong> (pipeta) pobiera kolor z obrazka.','<strong>Line, square i circle</strong> (linia, kwadrat i koło) pomagają robić równe kształty.','<strong>Light and shade</strong> (światło i cień) rozjaśniają albo przyciemniają kolor.','<strong>Grid</strong> (siatka) pokazuje pojedyncze piksele.','Cofnij: 🪟 Ctrl + Z, 🍎 Cmd + Z.','Tryb lustra pomaga przy rzeczach, które są takie same z obu stron, na przykład przy monecie.']) + `<img src="${M('9c724534-29dd-40c4-89c1-74dbca616559.gif')}" alt="" style="max-width:75%"><img src="${M('43b3078d-a2f5-4085-8e7a-d183a0fcbd47.png')}" alt="" style="max-width:50%">`) +
    stuck('<p><strong>Nie ma wolnego slotu?</strong> Znajdź pracę, którą już opublikowano i pobrano. Wyczyść jej slot.</p><p><strong>Moje płótno nie ma 16 × 16.</strong> Utwórz nowy projekt i wybierz <strong>16 × 16</strong>.</p><p><strong>Pixel Studio się nie otwiera.</strong> Rysuj na papierze w kratkę. W karcie 9 prześlesz zdjęcie swojej monety.</p>')
  },

  /* ---------- 3 ---------- */
  { title:'Prosty kształt, wyraźny charakter ✨', html:
    cn('Prosty kształt, wyraźny charakter', '12–15 · uczniowie pracują samodzielnie',
      'Uczeń poznaje zasadę kursu: prosty kształt, a charakter nadal wyraźny. Potem układa kroki rysowania monety w kolejności.',
      '„Jakie 2–3 cechy sprawiają, że twoje jabłko jest jabłkiem?”',
      [['Test kolejności pokazuje „źle”','Zapytaj: „Czego potrzebujesz, zanim coś wypełnisz? Czego potrzebujesz przed światłem i cieniem?”']],
      'Kolejność jest dobra: kontur → złoto i symbol → cień → blask.',
      'Uczeń czyta trzy zasady i robi test. Minuta wystarczy.') +
    banner(H) +
    `<h1>Prosty kształt, wyraźny charakter ✨</h1><p class="lead-line">⏱ 3 minuty · 🎨 Pikselowa ścieżka: 2 z 8</p>
     <img class="center-img" src="${M('623a08f5-ed39-4a2b-87cf-08e38fecccb8.jpg')}" alt="">
     <h2>Trzy zasady</h2>` +
    ol(['<strong>Uprość sylwetkę.</strong> Zostaw 2–4 główne cechy.','<strong>Buduj skosy ze schodków</strong> z pojedynczych pikseli.','<strong>Używaj niewielu kolorów</strong>, które do siebie pasują.']) +
    `<h2>✅ Ułóż kroki rysowania monety w kolejności</h2>` +
    order(['Dodaj ciemne piksele po stronie cienia.','Narysuj schodkowy kontur.','Dodaj jasne piksele po stronie, z której pada światło.','Wypełnij monetę kolorem bazowym i dodaj symbol.']) +
    stuck('<p><strong>Test mówi, że kolejność jest zła.</strong> Pomyśl: czego potrzebujesz, zanim coś wypełnisz? Spróbuj jeszcze raz.</p>')
  },

  /* ---------- 4 ---------- */
  { title:'Kontur ⬛', html:
    cn('Kontur', '15–20 · uczniowie pracują samodzielnie',
      'Uczeń rysuje zamknięty, okrągły kontur na czystym płótnie 16×16: schodki na skosach, w środku miejsce na symbol.',
      'poproś ucznia, żeby oddalił widok: „Czy z daleka wygląda na okrągłą?”',
      [['Koło jest nierówne','Porównać lewą i prawą połowę. Tryb lustra albo zmazać jedną połowę i narysować ją od nowa.'],['Narzędzie Circle daje zbyt gładki albo zbyt cienki kształt','W porządku. Poprawić pojedyncze piksele ręcznie ołówkiem (Pencil).']],
      'Kontur jest zamknięty (bez dziur), ciemny, okrągły. Skosy są schodkowe, nie wystają pojedyncze piksele. W środku jest miejsce na symbol.',
      'Narzędzie Circle albo tryb lustra są w porządku: zamknięty kontur jest ważniejszy niż rysowanie ręczne.') +
    banner(H) +
    `<h1>Kontur ⬛</h1><p class="lead-line">⏱ 5 minut · 🎨 Pikselowa ścieżka: 3 z 8</p>
     <img class="center-img" src="${M('19e6b412-ec0d-4bf1-91a2-b3b560022a1b.png')}" alt="" style="max-width:240px;image-rendering:pixelated">
     <h2>1. Wybierz ciemny kolor</h2><p>Wyczyść płótno. Wybierz ciemny kolor.</p>
     <h2>2. Narysuj koło</h2><p>Narysuj je ręcznie, narzędziem <strong>Circle</strong> (koło) albo w trybie lustra (ściągawka: karta 2).</p>
     <h2>✅ Sprawdź się</h2>` +
    checklist(['Kontur jest zamknięty, bez dziur','Skosy są zrobione ze schodków','W środku jest miejsce na symbol']) +
    waiting('Pracuj nad swoim kryształem albo sercem.') +
    stuck('<p><strong>Kontur wygląda nierówno.</strong> Porównaj lewą i prawą połowę. Poszukaj pojedynczych pikseli, które wystają. Włącz tryb lustra albo zmaż jedną połowę i narysuj ją od nowa.</p>')
  },

  /* ---------- 5 ---------- */
  { title:'Projekt i złoto 🟡', html:
    cn('Projekt i złoto', '20–28 · uczniowie pracują samodzielnie',
      'Uczeń wybiera symbol i styl złota, robi test z paletami, wypełnia monetę złotem i rysuje symbol.',
      '„Dlaczego ten symbol? Co daje twoja moneta w grze?”',
      [['Wypełnienie zalało całe płótno','W konturze jest dziura. Cofnąć, znaleźć dziurę, dodać piksel, wypełnić jeszcze raz.'],['Symbol się nie mieści','Prostszy symbol: 3–5 pikseli wysokości wystarczy.'],['Nie może wybrać symbolu','Gwiazda, błyskawica, serce albo pierwsza litera nicku.']],
      'Moneta jest wypełniona głównym odcieniem złota. Symbol jest na środku i widać go wyraźnie po oddaleniu widoku. Paleta ma co najmniej trzy odcienie: ciemny, główny, jasny.',
      'Gwiazda albo pierwsza litera jako symbol. Test z paletami może poczekać do końca lekcji.') +
    banner(H) +
    `<h1>Projekt i złoto 🟡</h1><p class="lead-line">⏱ 8 minut · 🎨 Pikselowa ścieżka: 4 z 8</p>
     <h2>1. Wybierz swój projekt</h2><p><strong>Symbol:</strong> gwiazda, błyskawica, serce, twoja pierwsza litera albo twój własny pomysł.</p><p><strong>Złoto:</strong> błyszczące, stare albo magiczne, w trzech odcieniach: ciemny, główny, jasny. Narzędzie: <strong>Light and shade</strong> (światło i cień), karta 2.</p>
     <h2>2. Przeciągnij każdą nazwę do jej palety</h2>` +
    dnd(['Złota moneta','Lodowy kryształ','Leśny amulet'], [M('b3a9e6e6-43e6-4799-a72b-42675c586c14.jpg'), M('9b975230-3d50-49d1-9f87-dc07cddd9a54.jpg'), M('b75a2d1f-a4cb-4f3d-a126-1ed088ef5148.jpg')]) +
    `<h2>3. Wypełnij złotem</h2>` + media(M('2ae68c74-e86c-47d7-8993-ce0a9348e050.png'), '<p>Weź <strong>Fill</strong> (wypełnienie) i główny odcień złota. Kliknij wewnątrz konturu.</p>', 'narrow') +
    `<h2>4. Dodaj swój symbol</h2><p>Narysuj symbol na środku ołówkiem (<strong>Pencil</strong>).</p>
     <h2>✅ Sprawdź się</h2>` + checklist(['Złota jest tylko moneta, nie tło','Po oddaleniu widoku nadal widzę mój symbol']) +
    waiting('Daj swojemu kryształowi albo sercu trzy odcienie.') +
    stuck('<p><strong>Wypełnienie zalało całe płótno.</strong> W konturze jest dziura. Cofnij (🪟 Ctrl + Z, 🍎 Cmd + Z), znajdź dziurę, dodaj brakujący piksel i wypełnij jeszcze raz.</p><p><strong>Mój symbol się nie mieści.</strong> Uprość go: 3–5 pikseli wysokości wystarczy.</p>')
  },

  /* ---------- 6 ---------- */
  { title:'Światło i głębia 💡', html:
    cn('Światło i głębia', '28–35 · uczniowie pracują samodzielnie',
      'Uczeń dodaje cień i blask. <strong>Światło pada z lewej góry na każdej lekcji kursu</strong>: blask jest w lewym górnym rogu monety, cień w prawym dolnym. Ta sama zasada dotyczy bohatera, przeciwników i tła.',
      '„Skąd pada twoje światło? Pokaż mi palcem.”',
      [['Moneta wygląda płasko','Cień i główne złoto są zbyt podobne. Ciemniejszy odcień cienia.'],['Blask to duża biała plama','Dwa albo trzy jasne piksele wystarczą.'],['Mentor AI się nie otwiera','Trzy wskazówki w rozwijanej sekcji karty.']],
      'Ciemniejszy odcień na dolnej i prawej stronie, wewnątrz konturu. Kilka jasnych pikseli w lewym górnym rogu. Test zrobiony.',
      'Krótka linia cienia w prawym dolnym rogu i 2 jasne piksele w lewym górnym wystarczą.') +
    banner(H) +
    `<h1>Światło i głębia 💡</h1><p class="lead-line">⏱ 7 minut · 🎨 Pikselowa ścieżka: 5 z 8</p><p>☀️ Na tym kursie światło zawsze pada z <strong>lewej góry</strong>.</p>
     <h2>1. Dodaj cień</h2><p>Użyj ciemnego złota na dolnej i prawej stronie, wewnątrz konturu.</p>
     <h2>2. Dodaj blask</h2><p>Dodaj 2–3 jasne piksele w lewym górnym rogu, a nie dużą białą plamę.</p>
     <h2>✅ Co robi każdy z nich?</h2>` +
    group([['Schodkowy kontur','sprawia, że kształt jest równy'],['Cień','pokazuje stronę, na którą pada mniej światła'],['Blask','pokazuje miejsce, na które pada najwięcej światła']]) +
    waiting('Daj swojemu kryształowi albo sercu cień i blask.') +
    spoiler('🤖 Coś nie wychodzi? Zapytaj mentora AI', '<p>Najpierw spróbuj samodzielnie. Potem otwórz <strong>AI mentor</strong> (mentor AI) w Studio. Widzi twój rysunek i tłumaczy, ale nie rysuje za ciebie.</p>' + example('Przykład', '„Rysuję złotą monetę 16 × 16. Światło pada z lewej góry. Moja moneta wygląda płasko. Podaj mi 3 rzeczy do sprawdzenia.”') + '<p><strong>Mentor AI się nie otwiera?</strong> Sprawdź te 3 rzeczy: Czy cień jest dużo ciemniejszy niż główne złoto? Czy blask ma tylko 2–3 piksele? Czy cień i blask są po przeciwnych stronach?</p>') +
    stuck('<p><strong>Moja moneta dalej wygląda płasko.</strong> Przyciemnij odcień cienia.</p><p><strong>Kontur jest zamalowany.</strong> Cofnij (🪟 Ctrl + Z, 🍎 Cmd + Z) i maluj tylko w środku.</p>')
  },

  /* ---------- 7 ---------- */
  { title:'Ożyw swoją monetę 🏁', html:
    cn('Ożyw swoją monetę 🏁', '35–47 · główna praca, uczniowie pracują samodzielnie',
      'Moneta się obraca. Każdy robi 4 klatki: moneta → wąska → rant → wąska. 🟢 przerysowuje sylwetki ze schematu piksel po pikselu. 🟡 rysuje je tylko na podstawie szerokości. 🔴 robi 6 klatek, a blask przesuwa się razem z obrotem. <strong>Szerokości obrotu:</strong> 🟢 i 🟡 twoja moneta → 8 → 2 → 8 pikseli szerokości, wysokość się nie zmienia. 🔴 twoja moneta → 10 → 6 → 2 → 6 → 10. Klatka 4 to kopia klatki 2.',
      'około 40. minuty naciśnij razem z uczniem Play: „Czy wysokość się nie zmienia? Czy światło nadal pada z lewej góry?”',
      [['Nie wie, jak skopiować klatkę','Przycisk Duplicate frame pod płótnem, obok klatek.'],['Nie może przenieść klatki na koniec','Przeciągnąć ją na pasku klatek. Nie da się przeciągnąć? Zduplikować klatkę 2, gdy klatka 3 jest gotowa: kopia pojawi się za nią.'],['Moneta podskakuje w górę albo w dół podczas odtwarzania','W jednej klatce zmieniła się wysokość. Porównać górny i dolny rząd z klatką 1.'],['Wygląda, jakby moneta chudła, a nie się obracała','Trzymać cień po prawej stronie w każdej klatce. W klatce z rantem: złota linia z ciemną stroną.'],['🟢 przerysowywanie schematu trwa za długo','Klatki 1 i 2 już wyglądają jak obrót. Skończyć klatkę 2, potem karta 8.']],
      '🟢 i 🟡 4 klatki o tej samej wysokości, pętla nie skacze. 🔴 6 klatek, blask jest w każdej klatce po oświetlonej stronie monety. Mało czasu: 2 klatki wystarczą.',
      'O podanej przez ciebie godzinie uczeń kończy klatkę 2 i przechodzi do karty 8. Tylko jedna klatka? Uczeń publikuje PNG w karcie 9.') +
    banner(H) +
    `<h1>Ożyw swoją monetę 🏁</h1><p class="lead-line">⏱ 12 minut · 🎨 Pikselowa ścieżka: 6 z 8</p><p>Twoja moneta się obraca: <strong>wąska, rant, wąska</strong>. Wysokość się nie zmienia.</p>
     <h2>Wybierz swój poziom</h2>` +
    choice([['🟢 Przerysuj schemat','Przerysuj każdą klatkę ze schematu, piksel po pikselu. Potem pokoloruj ją jak swoją monetę.'],['🟡 Tylko szerokości','Nie patrz na schemat. Klatka 2 ma 8 pikseli szerokości, klatka 3 ma 2 piksele. Znajdź kształt samodzielnie.'],['🔴 Obrót w 6 klatkach','Szerokości: twoja moneta → 10 → 6 → 2 → 6 → 10 pikseli. Blask przesuwa się razem z obrotem.']]) +
    `<img class="center-img" src="${M('e616b4f1-6629-41d0-ab21-e60c275a874e.png')}" alt="Schemat obrotu">
     <h2>1. Zduplikuj klatkę</h2>` + media(M('9a08c77d-6673-48c9-b985-0fffd72c6af7.png'), '<p>Kliknij <strong>Duplicate frame</strong> (duplikuj klatkę). Teraz masz klatkę 2.</p>') +
    `<h2>2. Klatka 2: wąska moneta</h2><p>Zmaż boki. Narysuj kontur o szerokości <strong>8 pikseli</strong>, ta sama wysokość. Cień po prawej, światło z lewej góry.</p><p>⏰ Już jest godzina, którą podał ci tutor? Skończ klatkę 2 i przejdź do karty 8.</p>
     <h2>3. Klatka 3: rant</h2><p>Zduplikuj klatkę 2. Zrób ją na <strong>2 piksele szerokości</strong>: złota linia z ciemną prawą stroną.</p>
     <h2>4. Klatka 4 i odtwarzanie</h2><p>Zduplikuj klatkę 2 i przeciągnij kopię na koniec. Kliknij <strong>Play</strong> (odtwórz) i ustaw prędkość.</p>` +
    purple('⏳ <strong>Masz już gotowe?</strong> Spróbuj kolejnego poziomu albo narysuj błyszczący kryształ.') +
    `<img class="center-img" src="${M('8c4d1ccc-8a8d-435d-bc5a-696112734647.gif')}" alt="" style="max-width:120px;image-rendering:pixelated">` +
    stuck('<p><strong>Nie mogę znaleźć Duplicate frame.</strong> Spójrz pod płótno, obok klatek.</p><p><strong>Moneta podskakuje w górę albo w dół.</strong> W jednej klatce zmieniła się wysokość. Porównaj górny i dolny rząd z klatką 1.</p><p><strong>Wygląda, jakby chudła, a nie się obracała.</strong> Trzymaj cień po prawej stronie w każdej klatce.</p>')
  },

  /* ---------- 8 ---------- */
  { title:'Sprawdź animację ✅', html:
    cn('Sprawdź animację', '47–50 · uczniowie pracują samodzielnie',
      'Uczeń odtwarza animację i sprawdza ją z listą. W razie potrzeby poprawia jedną rzecz.',
      '„Który punkt najtrudniej było odhaczyć?”',
      [['Moneta skacze w pętli','W jednej klatce zmieniła się wysokość. Porównać górny i dolny rząd z klatką 1.'],['Tylko jedna klatka','W porządku, brakuje czasu. Karta 9: opublikować PNG.']],
      'Wszystkie punkty są odhaczone albo uczeń wie, którego nie ma i dlaczego.',
      'Jedno Play i lista. Poprawki tylko wtedy, gdy moneta skacze w górę albo w dół.') +
    banner(H) +
    `<h1>Sprawdź animację ✅</h1><p class="lead-line">⏱ 3 minuty · 🎨 Pikselowa ścieżka: 7 z 8</p>` +
    media(M('f3a19d95-0878-4094-9a4b-093186042076.gif'), '<p>Kliknij <strong>Play</strong>. Obejrzyj ją 3 razy i zaznacz, co się zgadza.</p>', 'narrow') +
    checklist(['Od razu widać, że to złota moneta','Wysokość jest taka sama w każdej klatce','Cień jest po prawej w każdej klatce','Prędkość jest w sam raz','Pętla nie ma nagłego skoku']) +
    stuck('<p><strong>Moneta podskakuje w górę albo w dół.</strong> Porównaj górny i dolny rząd każdej klatki z klatką 1 i popraw je.</p><p><strong>Mam tylko jedną klatkę.</strong> Nic nie szkodzi. W karcie 9 zapisz i opublikuj PNG.</p>')
  },

  /* ---------- 9 ---------- */
  { title:'Zapisz i opublikuj 💾', html:
    cn('Zapisz i opublikuj', '50–55 · uczniowie pracują samodzielnie',
      'Uczeń zapisuje GIF na komputerze, publikuje monetę w Sparks (prywatnie wystarczy) i wkleja tu link. <strong>Po co plik:</strong> opublikowanego rysunku z Pixel Studio nie da się ponownie otworzyć w Studio. Żeby go później zmienić, uczeń importuje zapisany plik do nowego płótna.',
      'otwórz link, który wkleił uczeń.',
      [['Nie może znaleźć GIF-a na komputerze','Folder Pobrane (Downloads). Już opublikowany? Otworzyć monetę w Sparks i pobrać ją z jej strony.'],['Nie wie, jaką widownię wybrać','Private (prywatnie) wystarczy. I tak to widzisz.'],['Tylko jedna klatka','Zapisać PNG zamiast GIF-a, potem opublikować.'],['Pixel Studio w ogóle się nie otworzyło','Uczeń przesyła zdjęcie papierowej monety.']],
      'Link otwiera monetę w Sparks. GIF (albo PNG) jest na komputerze: poproś ucznia, żeby pokazał plik.',
      'Publikacji nigdy się nie pomija. Jeśli brakuje czasu, publikację kończy się podczas pokazu, w karcie 10.') +
    banner(H2) +
    `<h1>Zapisz i opublikuj 💾</h1><p class="lead-line">⏱ 5 minut · 🎨 Pikselowa ścieżka: 8 z 8</p>
     <h2>1. Zapisz GIF na komputerze</h2>` +
    media(M('993b55f8-6f64-410d-a5c9-28b5825a09fd.png'), '<p>Kliknij przycisk pobierania na górze. Wybierz <strong>GIF</strong> i zapisz go w folderze <strong>Pobrane</strong> (Downloads). Tylko jedna klatka? Wybierz <strong>PNG</strong>.</p>') +
    `<p>Zachowaj ten plik: opublikowanej monety nie da się ponownie otworzyć w Studio.</p><h2>2. Opublikuj w Sparks</h2>` +
    media(M('abaf9cc9-5940-4631-b366-3621d12e3c6e.png'), '<p>Kliknij <strong>Publish</strong> (opublikuj) w prawym górnym rogu. Napisz jedno zdanie o swojej monecie. <strong>Private</strong> (prywatnie) wystarczy. Kliknij <strong>Publish</strong>.</p>') +
    `<h2>3. Wklej link do swojej monety</h2><p>Otwórz swoją monetę w Sparks. Skopiuj adres z przeglądarki.</p>` +
    input('Wklej link do swojej monety w Sparks') + `<p>Kliknij <strong>Submit</strong> (wyślij)!</p><p>🖍 <strong>Dziś bez Pixel Studio?</strong> Prześlij zamiast tego zdjęcie swojej papierowej monety.</p>` + fileBox() +
    stuck('<p><strong>Nie mogę znaleźć mojego GIF-a.</strong> Zajrzyj do folderu <strong>Pobrane</strong>. Już opublikowana? Otwórz swoją monetę w Sparks i pobierz ją z jej strony.</p><p><strong>Jaką widownię wybrać?</strong> Wybierz <strong>Private</strong>. Twój tutor i tak ją zobaczy.</p>')
  },

  /* ---------- 10 ---------- */
  { title:'Monety i następna lekcja 🪙', html:
    tnotes(`<h2>Karta „Monety i następna lekcja”</h2><p><strong>⏱ 55–60 · zakończenie, z tobą</strong></p>${ol(['<strong>55–57 · Pokaz.</strong> Obejrzyjcie monetę razem z uczniem. Informacja zwrotna: imię + co się udało + jedna wskazówka. „Alex, twój symbol błyskawicy jest wyraźny nawet w małym rozmiarze. Wskazówka: zrób cień o jeden odcień ciemniejszy.” Nie porównuj uczniów.','<strong>57–58 · Monety.</strong> Zapytaj, ile monet ma uczeń.','<strong>58–59 · Refleksja.</strong> „Który krok wyszedł ci najlepiej? Co zmienisz w swoim następnym elemencie do gry?”','<strong>59–60 · Zadanie domowe i następna lekcja</strong>, każde w jednym zdaniu.'])}<p><strong>Sukces:</strong> moneta jest czytelna, obraca się, praca jest opublikowana, a plik zapisany.</p>`) +
    banner(H2) +
    `<h1>Monety i następna lekcja 🪙</h1><p>Pokaż tutorowi swoją monetę.</p><h2>Weź monetę za każdy zrobiony krok</h2>` +
    checklist(['🪙 Mam płótno 16 × 16','🪙 Mam schodkowy kontur','🪙 Moja moneta ma złoto, symbol, cień i blask','🪙 Moja moneta się obraca','🪙 Moja moneta jest zapisana i opublikowana']) +
    media(M('76f8f901-e3eb-4530-85ca-9bcf13cc0ab3.gif'), '<p>💬 Powiedz tutorowi: który krok wyszedł ci najlepiej?</p>', 'narrow') +
    `<h2>🚀 Co dalej?</h2>` + cols(['<h3>🔭 Następnym razem</h3>Twój własny bohater anime na płótnie 64 × 64.', '<h3>⚡ Zadanie domowe</h3>Chmura albo krzak do twojej gry. Około 20 minut.'])
  },

  /* ---------- 11 ---------- */
  { title:'Zadanie domowe: element tła ⛅', html:
    tnotes(`<h2>Karta „Zadanie domowe”</h2><p><strong>🎯</strong> Chmura albo krzak 32×32 do runnera, z krokami z lekcji: kontur, wypełnienie, cień, blask, światło z lewej góry. Opublikowane w Sparks (prywatnie wystarczy), PNG zapisany na komputerze.</p><p><strong>Sprawdzenie:</strong> link się otwiera. Sylwetkę widać bez podpisu. Co najmniej jeden ciemny i jeden jasny odcień, światło z lewej góry. 🟡 oba obiekty. 🔴 GIF z 2 klatkami.</p><p><strong>Informacja zwrotna:</strong> imię + co się udało + jedna wskazówka.</p>`) +
    banner(H2) +
    `<h1>Zadanie domowe: element tła ⛅</h1><p>Zrób jeden mały kawałek świata swojej gry, a nie całe tło.</p>` +
    media(M('e2c57e0a-1318-4cc7-b547-f3c5eac1b09f.jpg'), '<p>Chmura albo krzak na płótnie <strong>32 × 32</strong>. Użyj tych samych kroków co przy monecie: kontur, wypełnienie, cień, blask. Światło z lewej góry!</p>') +
    `<h2>1. Wybierz swój poziom</h2>` +
    choice([['🟢 Jeden obiekt','Chmura albo krzak.'],['🟡 Dwa obiekty','Chmura i krzak, z tym samym kolorem konturu i tym samym światłem.'],['🔴 Ruch','Dodaj drugą klatkę: krzak porusza się na wietrze albo chmura przesuwa się o 1 piksel. Zapisz to jako GIF.']]) +
    `<h2>2. Zapisz i opublikuj</h2><p>Zapisz <strong>PNG</strong> na komputerze (GIF dla 🔴). Potem kliknij <strong>Publish</strong> w Sparks, <strong>Private</strong> wystarczy.</p>
     <h2>3. Wklej link</h2>` + input('Wklej link do swojej pracy w Sparks') + `<p>Kliknij <strong>Submit</strong>!</p>
     <h2>✅ Sprawdź się</h2>` + checklist(['Kształt widać bez podpisu','Jest ciemny i jasny odcień','Światło pada z lewej góry','Plik jest zapisany na moim komputerze'])
  }
  ];
};

/* =========================================================
   GUIDED TOUR STEPS
   Translate title, text and btn. Keep target / accept / read / side / wide / next / last as they are.
   ========================================================= */
CONTENT.guide = [
  { title:'Witaj w klasie', next:true,
    text:'To jest <b>Classroom</b> z twojego widoku jako tutora. Sofia dołączyła do lekcji w <b>nowym formacie</b>.<br><br>Wszystko, czego potrzebujesz do poprowadzenia lekcji, jest <b>w kartach lekcji</b>. Otwórzmy je.<br><br><small>Używaj przycisków <b>← Wstecz</b> i <b>Dalej →</b>, żeby w każdej chwili poruszać się po przewodniku.</small>' },
  { title:'Otwórz materiały lekcji', target:'.tb-group', accept:['openTasks','toggleDropdown'],
    text:'Materiały lekcji są w zakładce <b>Zadania</b>. Kliknij <b>Zadania</b>.' },
  { title:'Wybierz pierwszą kartę', target:'#dd-0', accept:['pickActivity:0'],
    text:'To lista kart lekcji, po kolei: 10 kart i zadanie domowe.<br><br>Kliknij <b>pierwszą kartę</b>.' },
  { title:'Dwa widoki tej samej karty', next:true, wide:true,
    text:'Zanim pójdziesz dalej: ty i Sofia jesteście na tej samej karcie, ale nie widzicie tego samego.' +
      `<div class="views">
        <div class="view"><div class="vh">👩‍🏫 Co widzisz <b>ty</b></div>
          <div class="mock"><div class="m-tn">Teacher notes<small>tylko dla ciebie</small></div><div class="mk-c">Treść karty</div></div></div>
        <div class="view"><div class="vh">👧 Co widzi <b>Sofia</b></div>
          <div class="mock"><div class="mk-c">Treść karty</div></div></div>
      </div>` +
      '<ul class="c-list"><li>Ramki z <b>pomarańczową przerywaną obwódką</b> to <b>Teacher notes</b> (notatki dla tutora). Na tym kursie są na <b>górze</b> każdej karty.</li><li>Widzisz je tylko ty. Sofia widzi tylko treść karty.</li><li>Każda karta ma własne notatki: przeczytaj je przed lekcją.</li></ul>' },
  { title:'Notatki do całej lekcji', target:'#taskScroll', side:true, read:{ scope:'#tn-first' },
    text:'Pierwsza karta zaczyna się od notatek do <b>całej lekcji</b>: jej przebieg, <b>główny rezultat 🏁</b> i pięć sekcji — <b>plan lekcji</b> z minutami, co robić, gdy masz <b>mało czasu</b>, co robi uczeń, <b>gdy czeka</b>, co sprawdzić <b>przed lekcją</b> i co zrobić, <b>gdy zawiedzie technika</b>.<br><br><b>Otwórz wszystkie sekcje</b> i <b>przewiń do końca notatek</b>.' },
  { title:'Początek lekcji i to, co widzi Sofia', target:'#taskScroll', side:true, read:{},
    text:'Dalej są notatki do <b>tej karty</b>: początek lekcji krok po kroku — dźwięk i obraz, cel, godzina na ostatnie karty i logowanie do Sparks.<br><br>Poniżej jest karta tak, jak widzi ją <b>Sofia</b>. Przewiń <b>całą kartę</b>.' },
  { title:'Lead the group', target:'#leadToggle', accept:['toggleLead'],
    text:'Teraz włącz <b>Lead the group</b>. Ten przełącznik masz tylko ty.' +
      `<div class="lead-demo">
        <div><span class="ld-sw"></span><b>OFF</b> — przechodzisz do innej karty, a Sofia zostaje tam, gdzie była.</div>
        <div><span class="ld-sw on"></span><b>ON</b> — każdą kartę, którą otwierasz, i każde przewinięcie Sofia widzi w tym samym momencie.</div>
      </div>` +
      'Kliknij przełącznik.' },
  { title:'Sofia podąża za tobą', target:'.vt.student', next:true,
    text:'<b>Lead the group</b> jest włączone ✅ Na obrazku Sofii widać teraz napis <b>Following the teacher</b> (podąża za nauczycielem).<br><br>Używaj go zawsze, gdy przechodzicie razem przez kartę, żeby Sofia zawsze widziała tę samą kartę co ty.' },
  { title:'Następna karta', target:'#btnNext', accept:['nextTask'],
    text:'Strzałka w prawo przenosi cię do <b>następnej karty</b>. Kliknij ją.' },
  { title:'Notatki w każdej karcie', target:'#taskScroll', side:true, read:{},
    text:'Notatki w każdej karcie mają ten sam układ:<ul class="c-list"><li>⏱ <b>czas</b> karty,</li><li>🎯 jej <b>cel</b>,</li><li>👀 <b>pytanie kontrolne</b> do zadania,</li><li>i trzy sekcje: <b>Gdy uczeń prosi o pomoc</b> · <b>Jak poznać, że się udało</b> · <b>Gdy uczeń zostaje w tyle</b>.</li></ul>Przeczytaj kartę do końca.' },
  { title:'Idź dalej', target:'#btnNext', accept:['nextTask'],
    text:'Kliknij <b>Next task</b> (następne zadanie), żeby przejść do następnej karty.' },
  { title:'Aktywność interaktywna', target:'#taskScroll', side:true, read:{},
    text:'Ta karta ma aktywność interaktywną: <b>ułóż kroki w kolejności</b>. Takie aktywności — testy, układanie kolejności, dopasowywanie, przeciąganie i upuszczanie — <b>zapisują wynik automatycznie</b> na platformie Sofii.<br><br>Pamiętaj: Sofia musi je zrobić na <b>swojej</b> platformie. Przewiń do końca karty.' },
  { title:'Przejdź do dowolnej karty', target:'#btnList', accept:['toggleDropdown'],
    text:'Możesz przejść od razu do dowolnej karty. Kliknij <b>ikonę listy</b> obok zakładki Zadania.' },
  { title:'Otwórz „Zapisz i opublikuj”', target:'#dd-8', accept:['pickActivity:8'],
    text:'Kliknij <b>„Zapisz i opublikuj”</b>, kartę 9.' },
  { title:'Publikacja, wklejenie linku, Submit', target:'#taskScroll', side:true, read:{}, last:true, btn:'Zakończ Część 1 ✓',
    text:'Tutaj Sofia zapisuje swoją pracę, publikuje ją w Sparks i wkleja link.<br><br><b>Pole z linkiem wymaga kliknięcia Submit</b>: jeśli Sofia go nie kliknie, link nigdy do ciebie nie dotrze. Publikacja w Sparks i wklejenie linku to <b>dwa osobne kroki</b> — przypomnij jej o obu.<br><br>Przewiń do końca karty, żeby zakończyć Część 1.' }
];

/* =========================================================
   FINISH SCREEN
   ========================================================= */
CONTENT.finish = {
  kicker: 'Część 1 ukończona',
  title: '🎓 Tak wygląda lekcja w nowym formacie w Classroom',
  intro: 'Teraz wiesz, jak lekcja w nowym formacie wygląda z widoku tutora:',
  steps: [
    'Lekcja to seria <b>kart</b> w zakładce <b>Zadania</b>.',
    '<b>Teacher notes</b> są w każdej karcie i widzisz je tylko <b>ty</b>. Pierwsza karta ma notatki do całej lekcji.',
    'Notatki w każdej karcie: ⏱ czas, 🎯 cel, 👀 pytanie kontrolne oraz co zrobić, gdy uczeń potrzebuje pomocy albo zostaje w tyle.',
    '<b>Lead the group</b> sprawia, że uczniowie podążają za kartą, którą otwierasz.',
    'Aktywności interaktywne zapisują się automatycznie; <b>linki i pliki wymagają Submit</b>.'
  ],
  tip: '<b>Część 2:</b> dwie sytuacje na żywo. Sofia poprosi cię o pomoc — na rozwiązanie każdej masz <b>30 sekund</b>.',
  explore: 'Swobodnie zwiedzaj klasę →'
};
