/* ============================================================
   Classroom simulator · PART 2 (live situations) · POLISH texts
   Shared by every course. The engine is assets/game.js.
   Translate only the text inside quotes / backticks. Keep {placeholders}, HTML tags,
   and file names unchanged.
   Note: Sofia's audio is in Polish (audio/*_POL.mp3); the "says" captions are shown on screen.
   ============================================================ */
window.GAME_TEXT = {
  startPart2: 'Rozpocznij Część 2: sytuacje na żywo →',
  backCourses: '← Wybierz inny kurs',
  skipGuide: 'Przewodnik masz już za sobą? Przejdź od razu do sytuacji na żywo →',
  shareTip: 'Udostępnij ekran',
  annotTip: 'Adnotacje',
  chatTip: 'Czat',
  part: 'Część 2 · Sytuacja {n}/{total}',
  score: '⭐ {n}/{total}',
  timer: '⏱ {s} s',

  intro: {
    kicker: 'Część 2',
    title: '🎮 Sytuacje na żywo',
    text: 'Teraz lekcja jest na żywo. Sofia poprosi cię o pomoc <b>dwa razy</b>. Posłuchaj jej i rozwiąż każdą sytuację za pomocą narzędzi Classroom.',
    rules: [
      '🔊 <b>Podgłośnij dźwięk</b> i słuchaj uważnie: Sofia mówi.',
      '⏱ Na każdą sytuację masz <b>30 sekund</b>. Czas startuje, gdy Sofia skończy mówić.',
      '🧰 Używaj tego, co na prawdziwej lekcji: <b>czatu</b>, <b>udostępniania ekranu</b> i narzędzia <b>adnotacji</b>, <b>Lead the group</b>.',
      '⭐ Każda rozwiązana sytuacja daje ci jeden punkt. Musisz rozwiązać <b>obie (2 z 2)</b>, żeby ukończyć symulator.'
    ],
    btn: 'Rozpocznij sytuację 1 →'
  },

  alert: '🔔 <b>Sofia potrzebuje pomocy!</b> Masz <b>30 sekund</b>, żeby to rozwiązać.',
  sharing: '🔴 Udostępniasz swój ekran',
  stopShare: 'Zatrzymaj udostępnianie',
  annotOn: '✏️ Adnotacje włączone: kliknij na ekranie, żeby coś wskazać.',
  annotNeedsShare: 'Najpierw udostępnij ekran, żeby użyć narzędzia adnotacji.',
  chatTitle: 'Czat',
  chatPh: 'Napisz wiadomość…',
  send: 'Send',
  you: 'Ty',

  situations: [
    { audio: 'audio/Situation_1_POL.mp3',
      says: 'Pomocy, proszę! Nie wiem, gdzie są zadania. Widzę tylko twoją kamerę.',
      badge: '📷 Widok Klasa',
      reply: 'Aaa, już widzę! Jestem w zakładce Zadania. Dzięki! 😊',
      win: { title: 'Świetny wybór!', text: 'Sofia była jeszcze w widoku <b>Klasa</b>, gdzie widzi tylko kamery. Aktywności są w zakładce <b>Zadania</b> i teraz już tam jest.' },
      fail: { title: 'Dobra próba!', text: 'Sofia była jeszcze w widoku <b>Klasa</b>, więc widziała tylko kamery. Co można było zrobić:',
        options: ['💬 <b>Napisać na czacie</b>, żeby otworzyła zakładkę <b>Zadania</b>.', '🖥️ <b>Udostępnić ekran</b> i narzędziem <b>adnotacji</b> wskazać zakładkę <b>Zadania</b>.'] } },
    { audio: 'audio/Situation_2_POL.mp3',
      says: 'Pomocy! Zgubiłam się. Zadanie, które widzę na ekranie, nie pasuje do tego, co tłumaczysz.',
      badge: '👀 Na innej karcie',
      reply: 'Teraz widzę tę samą kartę co ty! 👍',
      win: { title: 'Świetny wybór!', text: 'Sofia była w zakładce Zadania, ale nie <b>podążała</b> za tobą. Gdy <b>Lead the group</b> jest włączone, widzi tę samą kartę co ty, gdziekolwiek przejdziesz.' },
      fail: { title: 'Dobra próba!', text: 'Sofia była w zakładce Zadania, ale na innej karcie: nie podążała za tobą. Co można było zrobić:',
        options: ['🔗 Włączyć <b>Lead the group</b> (tryb podążania): Sofia widzi tę samą kartę co ty, a gdy ty przechodzisz dalej, ona też.'] } }
  ],
  next: 'Następna sytuacja →',
  seeResult: 'Zobacz mój wynik →',

  end: {
    kicker: 'Symulator ukończony',
    title: '🏆 Symulator Classroom ukończony!',
    score: 'Rozwiązane sytuacje: {n} z {total}.',
    text: '<p>Teraz zamknij to okno przyciskiem <b>✕ Zamknij</b> na górze i wypełnij <b>ankietę końcową</b> w szkoleniu.</p>',
    replay: '↺ Zagraj w sytuacje jeszcze raz',
    explore: 'Swobodnie zwiedzaj klasę →',
    /* Fewer than 2 points: the simulator is not finished */
    failKicker: 'Jeszcze nie koniec',
    failTitle: '🔁 Prawie! Spróbuj sytuacji jeszcze raz',
    failText: '<p>Żeby ukończyć symulator, musisz rozwiązać <b>obie</b> sytuacje.</p><p>🔊 <b>Podgłośnij dźwięk</b> i uważnie posłuchaj, co mówi Sofia — potem pomyśl: które narzędzie Classroom to rozwiąże?</p>',
    tryAgain: '↺ Spróbuj sytuacji jeszcze raz'
  }
};
