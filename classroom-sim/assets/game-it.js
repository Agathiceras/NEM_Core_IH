/* ============================================================
   Classroom simulator · PART 2 (live situations) · ITALIAN texts
   Shared by every course. The engine is assets/game.js.
   Translate only the text inside quotes / backticks. Keep {placeholders}, HTML tags,
   and file names unchanged.
   Note: Sofia's audio is in Italian (audio/*_ITA*.mp3); the "says" captions are shown on screen.
   ============================================================ */
window.GAME_TEXT = {
  startPart2: 'Inizia la Parte 2: situazioni dal vivo →',
  backCourses: '← Scegli un altro corso',
  skipGuide: 'Hai già fatto la guida? Vai direttamente alle situazioni dal vivo →',
  shareTip: 'Condividi schermo',
  annotTip: 'Annota',
  chatTip: 'Chat',
  part: 'Parte 2 · Situazione {n}/{total}',
  score: '⭐ {n}/{total}',
  timer: '⏱ {s} s',

  intro: {
    kicker: 'Parte 2',
    title: '🎮 Situazioni dal vivo',
    text: 'Ora la lezione è dal vivo. Sofia ti chiederà aiuto <b>due volte</b>. Ascoltala e risolvi ogni situazione con gli strumenti di Classroom.',
    rules: [
      '🔊 <b>Alza il volume</b> e ascolta con attenzione: Sofia parla.',
      '⏱ Hai <b>30 secondi</b> per ogni situazione. Il tempo parte quando lei finisce di parlare.',
      '🧰 Usa quello che useresti in una lezione vera: la <b>chat</b>, la <b>condivisione dello schermo</b> e lo strumento di <b>annotazione</b>, <b>Lead the group</b>.',
      '⭐ Ogni situazione che risolvi ti dà un punto. Devi risolverle <b>entrambe (2 su 2)</b> per completare il simulatore.'
    ],
    btn: 'Inizia la situazione 1 →'
  },

  alert: '🔔 <b>Sofia ha bisogno di aiuto!</b> Hai <b>30 secondi</b> per risolvere.',
  sharing: '🔴 Stai condividendo lo schermo',
  stopShare: 'Interrompi condivisione',
  annotOn: '✏️ Annotazione attiva: clicca sullo schermo per indicare qualcosa.',
  annotNeedsShare: 'Prima condividi lo schermo per usare lo strumento di annotazione.',
  chatTitle: 'Chat',
  chatPh: 'Scrivi un messaggio…',
  send: 'Send',
  you: 'Tu',

  situations: [
    { audio: 'audio/Situation_1_ITAmp3.mp3',
      says: 'Mi serve aiuto, per favore! Non trovo dove vedere le attività. Vedo solo la tua videocamera.',
      badge: '📷 Vista Aula',
      reply: 'Ah, ora lo vedo! Sono in Compiti. Grazie! 😊',
      win: { title: 'Ottima scelta!', text: 'Sofia era ancora nella vista <b>Aula</b>, dove vede solo le videocamere. Le attività sono nella scheda <b>Compiti</b>, e ora lei è lì.' },
      fail: { title: 'Bel tentativo!', text: 'Sofia era ancora nella vista <b>Aula</b>, quindi vedeva solo le videocamere. Cosa potevi fare:',
        options: ['💬 <b>Scrivere in chat</b> di aprire la scheda <b>Compiti</b>.', '🖥️ <b>Condividere lo schermo</b> e, con lo strumento di <b>annotazione</b>, indicare la scheda <b>Compiti</b>.'] } },
    { audio: 'audio/Situation_2_ITA.mp3',
      says: 'Mi serve aiuto! Mi sono persa. L’attività che vedo sul mio schermo non corrisponde a quello che stai spiegando.',
      badge: '👀 Su un’altra scheda',
      reply: 'Ora vedo la tua stessa scheda! 👍',
      win: { title: 'Ottima scelta!', text: 'Sofia era in Compiti, ma non ti stava <b>seguendo</b>. Con <b>Lead the group</b> attivo, vede la tua stessa scheda, ovunque tu vada.' },
      fail: { title: 'Bel tentativo!', text: 'Sofia era in Compiti, ma su un’altra scheda: non ti stava seguendo. Cosa potevi fare:',
        options: ['🔗 Attivare <b>Lead the group</b> (modalità “segui”): Sofia vede la tua stessa scheda e, quando ti sposti, si sposta anche lei.'] } }
  ],
  next: 'Situazione successiva →',
  seeResult: 'Vedi il mio risultato →',

  end: {
    kicker: 'Simulatore completato',
    title: '🏆 Hai completato il simulatore di Classroom!',
    score: 'Hai risolto {n} situazioni su {total}.',
    text: '<p>Ora chiudi questa finestra con <b>✕ Chiudi</b> in alto e rispondi al <b>questionario finale</b> nella formazione.</p>',
    replay: '↺ Rigioca le situazioni',
    explore: 'Esplora liberamente l’aula →',
    /* Fewer than 2 points: the simulator is not finished */
    failKicker: 'Non hai ancora finito',
    failTitle: '🔁 Quasi! Riprova le situazioni',
    failText: '<p>Devi risolvere <b>entrambe le situazioni</b> per completare il simulatore.</p><p>🔊 <b>Alza il volume</b> e ascolta con attenzione cosa dice Sofia — poi pensa: quale strumento di Classroom lo risolve?</p>',
    tryAgain: '↺ Riprova le situazioni'
  }
};
