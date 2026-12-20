/* =====================================================================
   LA LEZIONE NEL BO — CONTENUTO DELLA FORMAZIONE (Italiano)
   Motore: assets/engine.js · schede di esempio: le schede REALI della Lezione 1 di Vibe Coding in bo-copy/
   (blocchi t:"bocard"; it → corso 2330, pl → 2331, ogni altra lingua → 2328 in inglese)
   Una nuova lingua = copia questo file come content-xx.js, traducilo, imposta lang: "xx"
   e aggiungi la lingua a TRAINING_LANGS in index.html.
   - Traduci SOLO il testo tra virgolette. Non cambiare chiavi, id, flag, link,
     nomi di file, tag HTML né i numeri dopo  a:  (0 = prima opzione).
   - Verifiche del modulo: tutte le opzioni di una domanda hanno più o meno la STESSA
     lunghezza. Il tutor risponde a tutte le domande e poi controlla: si vede solo il
     punteggio, nessuna risposta è segnata come giusta o sbagliata. Per superare: passPct (80%).
   - Ogni passo ha tre parti: exp (Spiegazione) · ex (Esempio) · you (Tocca a te).
   - Percorso bloccato: il sondaggio iniziale apre il passo 1, e ogni passo si apre
     solo quando si risolve “Tocca a te” del passo precedente.
   - Gli id delle domande dei sondaggi (start / final) NON si traducono: sono le
     colonne dei risultati.
   ===================================================================== */
window.EM2 = {
  id: "ih-em-model-v2",            // LMS training id
  lang: "it",
  title: "Insegnare con la lezione nel BO",
  chip: "Formazione per tutor · Nuovo formato di lezione",
  footer: "kodland · Insegnare con la lezione nel BO",
  passPct: 80,
  // Web App URL (Google Apps Script) del Google Sheet dei sondaggi IH (una scheda per formazione + sondaggio).
  // Lo stesso URL in ogni lingua. Vuoto = le risposte vanno solo all’LMS (evento postMessage "survey").
  surveyUrl: "https://script.google.com/macros/s/AKfycbyqcgAH0k4lQ93-Ilt4N1FZfYffj_ubiLuj0S_3eNAGYh-VuoHjmt-7tX3Px_k9xgE-/exec",

  ui: {
    stepOf: "Passo {n} di {total}",
    nextUp: "Prossimo passo",
    finish: "Concludi la formazione",
    back: "← Indietro",
    next: "Continua →",
    start: "Iniziamo →",
    welcome: "Benvenuti",
    done: "Fatto",
    keyTakeaway: "Idea chiave:",
    howTitle: "Ogni passo funziona allo stesso modo",
    outcomesTitle: "Alla fine di questa formazione sarai in grado di:",
    secs: {
      exp: ["💡", "Spiegazione", "Cosa ti serve sapere"],
      ex:  ["👀", "Esempio", "Guardalo nella lezione reale"],
      you: ["✍️", "Tocca a te", "Provalo tu"]
    },
    viewTutor: "👩‍🏫 Cosa vedi tu",
    viewStudent: "🧒 Cosa vede lo studente",
    tagStudent: "🧒 Vista dello studente",
    tagNotes: "👩‍🏫 Teacher notes",
    tagTutor: "👩‍🏫 Vista del tutor",
    realCard: "Scheda reale:",
    cardOf: "{course} · Lezione {lesson} · scheda {n}.",
    lookHere: "👀 Guarda qui",
    quizRight: "✅ Corretto! ",
    quizWrong: "❌ Sbagliato. Rivedi il contenuto qui sopra e riprova.",
    wrongMark: "❌ Sbagliato",
    checkAnswers: "Controlla le mie risposte",
    answered: "{n}/{total} risposte",
    retry: "↺ Riprova",
    checkPass: "✅ {right}/{total} corrette. Ottimo lavoro!",
    checkFail: "❌ {right}/{total} corrette. Ti serve il {pct}%. Rivedi il contenuto qui sopra e riprova.",
    checkLocked: "🔒 Prima trova il materiale della lezione nel BO.",
    surveyTag: "La tua opinione · nessuna risposta sbagliata",
    lockRule: "Ogni passo si apre quando risolvi “Tocca a te” del passo precedente.",
    lockedNext: "Risolvi “Tocca a te” per aprire il passo successivo.",
    lockedStep: "🔒 Questo passo si apre quando risolvi “Tocca a te” del passo precedente.",
    startLocked: "Rispondi al sondaggio qui sopra per iniziare la formazione.",
    simOpen: "▶ Apri il simulatore",
    simReopen: "↺ Riapri il simulatore",
    simDone: "✅ Simulatore completato",
    simTodo: "○ Simulatore da fare",
    winTodo: "Il simulatore è aperto. Quando finisci, qui compare un messaggio.",
    winDone: "✅ Fatto! Chiudi questa finestra con ✕ Chiudi e continua nella formazione.",
    zoom: "Ingrandisci",
    surveyMulti: "Scegli tutte le risposte che valgono per te.",
    surveyWrite: "Scrivi qui…",
    surveyOptional: "facoltativo",
    surveySend: "Invia le mie risposte",
    surveyMissing: "Rispondi a tutte le domande che non sono facoltative.",
    surveyThanks: "✅ <b>Grazie!</b> Le tue risposte sono state inviate.",
    finalTitle: "Hai completato la formazione! 🎉",
    finalText: "<b>Prossimo passo: completa il DST.</b> Torna sulla <b>piattaforma LMS</b> e rispondi al DST, il test finale di questa formazione.",
    close: "Chiudi",
    menu: "Menu",
    menuHide: "Nascondi il menu: il contenuto usa tutto lo schermo",
    menuShow: "Mostra il menu",
    reviewMode: "Modalità revisione",
    reviewTip: "Ogni passo è aperto e ogni verifica è già completata con le risposte giuste, così puoi rivedere il contenuto liberamente. Non si salva né si invia nulla all’LMS.",
    videoOpen: "Apri in una nuova scheda ↗",
    devLink: "🛠 Sviluppatore",
    devAll: "Segna tutto come fatto",
    // Shown above every video in the translated versions only (the videos are in English).
    // Say which language to choose: the language of this file.
    subsTip: "<b>Il video è in inglese.</b> Attiva i sottotitoli automatici: clicca su <b>CC</b> (o su ⚙️ → Sottotitoli → Traduci automaticamente) e scegli <b>Italiano</b>.",
    // Start survey: who you are (goes with your answers to the results sheet)
    emailLabel: "La tua e-mail aziendale di Kodland",
    emailPlaceholder: "nome.cognome@kodland.org",
    emailError: "Scrivi la tua e-mail aziendale di Kodland (finisce con @kodland…).",
    regionLabel: "La tua regione",
    regionPlaceholder: "Scegli la tua regione…",
    regionError: "Scegli la tua regione.",
    // [id (do NOT translate), visible name]
    regions: [["brazil", "Brasile"], ["latam", "LATAM (inclusa la Spagna)"], ["mena", "MENA"], ["italy", "Italia"], ["poland", "Polonia"], ["uk", "Regno Unito"], ["usa", "USA"], ["indonesia", "Indonesia"], ["gcc", "GCC"], ["cis", "CSI"]]
  },

  intro: {
    kicker: "Formazione per tutor",
    title: "Insegnare con la lezione nel BO",
    lead: "Ti diamo il benvenuto! I corsi nel nuovo formato funzionano in modo un po’ diverso: non c’è il manuale sulla Wiki e non c’è la presentazione, perché tutta la lezione vive nel BO. In circa 75 minuti ti mostriamo dove trovarla, come prepararla, come guidarla in Classroom, come imparano i tuoi studenti in questo formato e come creano in Kodland Sparks. E metterai tutto in pratica in prima persona, passo dopo passo.",
    meta: ["⏱ Circa 75 min", "10 passi", "Pratica nel BO, in Sparks e in Classroom", "Brevi verifiche dei moduli", "2 sondaggi brevi"],
    outcomes: [
      "Trovare e preparare qualsiasi lezione nel BO, con le Teacher notes come guida",
      "Guidare il tuo gruppo in Classroom senza slide e assicurarti che ogni progetto venga consegnato",
      "Insegnare in modo che i tuoi studenti esplorino, creino i propri progetti e li condividano in Kodland Sparks"
    ],
    // Pop-up when the tutor clicks "Let’s start" (before step 1)
    warn: { title: "Prima di iniziare",
      html: "Fai ogni verifica e ogni esercizio pratico con attenzione. Se le attività non vengono completate correttamente, ti verrà chiesto di <b>ripetere la formazione</b>.",
      btn: "Continua!" }
  },

  /* Il sondaggio iniziale (pagina di benvenuto): “Iniziamo” si apre quando viene inviato */
  surveys: {
    start: { id: "start", identity: true, e: "👋", title: "Prima di iniziare: una breve domanda su di te",
      intro: "La tua e-mail e tre brevi domande. Non ci sono risposte giuste o sbagliate: ci aiutano solo a supportarti meglio.",
      questions: [
        { id: "feeling", type: "choice", q: "Come ti senti, in questo momento, all’idea di insegnare con il nuovo formato di lezione?",
          o: ["😟 Preoccupazione", "😐 Incertezza", "🙂 Serenità", "🤩 Entusiasmo"] },
        { id: "formats", type: "multi", q: "In quali formati hai tenuto lezioni?",
          o: ["📚 Tradizionale (Wiki + presentazioni)", "👥 Parallelo", "🧩 Nuovo modello (istruzioni nella piattaforma)"] },
        { id: "confidence", type: "scale", q: "Quanta sicurezza senti nell’insegnare con i nuovi modelli?",
          low: "Per niente", high: "Totale" }
      ]}
  },

  steps: [
    /* ================= 1 ================= */
    { id: "bo", t: "Dalla Wiki al BO", k: "5 min",
      bridge: "Partiamo dal cambiamento più grande: dove vive ora la lezione, e perché.",
      exp: [
        { t: "html", html: "<p>Finora la tua lezione era divisa in più posti: il <b>manuale sulla Wiki</b> per te e, nel BO, la <b>presentazione</b> che condividevi sullo schermo, i materiali del corso e le istruzioni per gli studenti. Nel nuovo formato non ci sono né il manuale sulla Wiki né la presentazione, ed è voluto: non manca niente.</p>" },
        { t: "ba", before: ["Prima", ["Prima trovavi tutto nel BO, ma ti mandava in posti diversi: le istruzioni per tenere la lezione ti portavano sulla <b>Wiki</b>, e la presentazione con la teoria su <b>Google Slides</b>", "Tu condividevi lo schermo e i tuoi studenti guardavano", "Perché le attività risultassero completate, dovevi dire ai tuoi studenti di cliccare su <b>Submit</b>"], "media/With_Wiki.png"],
                   now: ["Ora", ["Tutto il contenuto della lezione è dentro gli <b>assignments</b>. Niente presentazione, niente manuali sulla Wiki", "Al posto della Wiki ora hai le <b>Teacher notes</b> dentro gli assignments, e le vedi solo tu", "Al posto di mostrare Google Slides ora usi un pulsante, <b>Lead the group</b> (più avanti vedrai come funziona): i tuoi studenti vedono le tue schede e seguono la lezione", "Le risposte ai test vengono <b>salvate e valutate automaticamente</b>. Solo un link o il file di un progetto richiede il pulsante <b>Submit</b>"], "media/With_BO.png"] },
        { t: "html", html: "<p><b>Perché è una buona notizia per te</b></p><ul><li><b>Tutto in un unico posto.</b> La tua guida sta accanto all’attività di cui parla.</li><li><b>I tuoi studenti fanno, non guardano soltanto.</b> Tutti lavorano nella scheda, quindi la lezione è pratica fin dal primo minuto.</li><li><b>Il loro lavoro conta.</b> Quello che gli studenti fanno nelle schede viene salvato nei loro esercizi in classe e a casa.</li><li><b>Sempre aggiornato.</b> Quando il team del corso migliora una scheda, vedi subito la nuova versione.</li></ul>" }
      ],
      ex: [
        { t: "callout", kind: "tip", e: "👆", html: "Provalo nell’esempio: clicca su <b>👩‍🏫 Cosa vedi tu</b> e su <b>🧒 Cosa vede lo studente</b> e confronta come vedi la scheda <b>tu</b> e come la vede il tuo <b>studente</b> in Classroom." },
        { t: "bocard", task: 4, mode: "both", cap: "Una scheda, due viste: tu vedi in alto le Teacher notes, il tuo studente vede solo l’attività." }
      ],
      you: [
        { t: "check", id: "wiki", title: "Verifica del modulo: dalla Wiki al BO",
          intro: "Tre domande veloci. Rispondi a tutte e poi controlla. Ti serve il {pct}%.",
          fail: "❌ {right}/{total} corrette. Rivedi la spiegazione qui sopra e riprova.",
          questions: [
            { q: "Stai preparando una lezione nel nuovo formato e non trovi né il manuale sulla Wiki né la presentazione. Cosa succede?",
              o: ["Sono andati persi, quindi scrivi al supporto",
                  "Non esistono: la tua guida è nella lezione del BO",
                  "Devi usare il manuale di un corso simile"],
              a: 1 },
            { q: "Non ci sono più le slide. Come seguono la lezione i tuoi studenti?",
              o: ["Condividi la pagina del BO sul tuo schermo",
                  "Con Lead the group vedono le tue schede",
                  "Ogni studente legge la Wiki per conto suo"],
              a: 1 },
            { q: "Uno studente risponde alle domande del test di una scheda. Cos’altro deve fare perché conti?",
              o: ["Niente: le risposte ai test si salvano e si valutano da sole",
                  "Cliccare su Submit sotto il test, o le risposte si perdono",
                  "Inviarti in chat uno screenshot con tutte le risposte"],
              a: 0 }
          ]}
      ],
      key: "Niente Wiki, niente slide: la lezione <b>sono</b> le schede nel BO, e la tua guida è <b>dentro</b> di esse." },

    /* ================= 2 ================= */
    { id: "find", t: "Prepara la lezione", k: "6 min",
      bridge: "Allora, dov’è il manuale per preparare la lezione? Buone notizie: non ti serve più.",
      exp: [
        { t: "html", html: "<p class=\"bigq\">❓ Come preparo la lezione senza un manuale?</p><p>Semplice: il contenuto di <b>ogni lezione è nel BO</b>. Questo breve video ti mostra come trovarlo:</p>" },
        { t: "callout", kind: "tip", e: "📝", html: "Il video usa il corso <b>Pixel Art</b> come esempio. Trovi la lezione <b>allo stesso modo in ogni corso nel nuovo formato</b>, ma le note possono essere organizzate in modo un po’ diverso da corso a corso: il numero di sezioni a scomparsa, per esempio, non è sempre lo stesso." },
        { t: "video", src: "https://drive.google.com/file/d/15FygE2GD1DvcpDvNTQdJsFP9LQry-q15/preview",
          title: "Come trovare il materiale della lezione nel BO",
          list: ["Apri nel BO il corso del tuo gruppo.",
                 "Apri la lezione: le sue schede <b>sono</b> la lezione.",
                 "Inizia dalla scheda 1: contiene le note per tutta la lezione. Nell’esempio vedi il risultato principale, il percorso della lezione, “Poco tempo” e “Se la tecnologia non funziona”; il tuo corso potrebbe organizzarle in modo un po’ diverso."] },
        { t: "callout", kind: "tip", e: "🎬", html: "<b>Alcuni corsi hanno anche un video nelle Teacher notes</b> che spiega la lezione. Non tutti i corsi nel nuovo formato ce l’hanno: se la tua lezione lo ha, guardalo mentre ti prepari. È il modo più veloce per capire la lezione prima di passare alle schede." },
        { t: "callout", kind: "warn", e: "⚠️", html: "Apri sempre il corso del <b>tuo</b> gruppo, nella lingua del tuo gruppo." },
        { t: "callout", kind: "ok", e: "🧭", html: "<b>Ora tocca a te.</b> Ti eserciterai a trovare le istruzioni di una lezione in diversi corsi nel nuovo formato. Strada facendo vedrai anche i diversi tipi di Teacher notes che un corso può avere." }
      ],
      key: "Il corso del tuo gruppo → la lezione → <b>prima la scheda 1</b> (e il video della lezione nelle note, se c’è), poi tutte le altre." },

    /* ================= 3 ================= */
    { id: "practice", t: "Pratica: trova una lezione nel BO", k: "10 min",
      bridge: "Tocca a te! Questa volta senza guida: trova in autonomia il materiale di una lezione nel BO.",
      exp: [
        { t: "html", html: "<p>Qui hai una copia del BO, esattamente come la vedrai nel tuo lavoro. Si apre in una finestra dentro la formazione, con tre corsi nel nuovo formato. Immagina di aver appena ricevuto un nuovo gruppo: studia <b>Vibe Coding</b>.</p><div class=\"goal\">🎯 Il tuo compito: trova il materiale della <b>Lezione 1 di Vibe Coding</b> (il corso <b>[2330] Vibe Coding … [Italy]</b>) e leggi le sue Teacher notes.</div><ul><li>Usa ciò che hai visto nel video del passo 2. Ce la puoi fare!</li><li>Quando apri il materiale giusto, un messaggio te lo segnala.</li><li>Poi esplora liberamente gli altri due corsi, <b>Code & Game lvl 1</b> e <b>Game Studio Camp</b> (ha un modulo di Pixel Art). Apri una lezione in ciascuno e confronta le loro Teacher notes con quelle di Vibe Coding.</li><li>Chiudi la finestra con <b>✕ Chiudi</b> e rispondi alla verifica del modulo.</li></ul>" }
      ],
      you: [
        { t: "boSim", flag: "boFound", msg: "bo-lesson-found", src: "bo-copy/index.html", e: "🗂️", badge: "Il BO",
          title: "BO: trova il materiale della lezione",
          text: "Una copia del vero BO. Trova la Lezione 1 di Vibe Coding e leggi le sue Teacher notes, poi esplora gli altri due corsi: circa 10 minuti.",
          doneText: "✅ Hai trovato il materiale della lezione", todoText: "○ Trova il materiale della lezione nel BO",
          winTodo: "🎯 Trova il materiale della Lezione 1 di Vibe Coding e leggi le sue Teacher notes. Quando lo trovi, compare un messaggio.",
          winDone: "✅ Trovato! Leggi le Teacher notes, esplora gli altri due corsi, poi chiudi questa finestra con ✕ Chiudi e rispondi alla verifica del modulo." },
        { t: "check", id: "bo", needs: "boFound", title: "Verifica del modulo: trovare e preparare la lezione",
          intro: "Cinque brevi domande su ciò che hai trovato nel BO. Rispondi a tutte e poi controlla. Ti serve il {pct}%.",
          fail: "❌ {right}/{total} corrette. Riapri il BO, guarda le note dei tre corsi e riprova.",
          questions: [
            { survey: true, q: "È stato facile trovare il materiale della lezione nel BO?",
              o: ["Sì, l’ho trovato subito",
                  "Sì, dopo uno o due tentativi",
                  "Ci ho messo un po’ a trovarlo",
                  "No, è stato difficile trovarlo"] },
            { q: "Quale percorso porta al materiale di una lezione nel BO?",
              o: ["La Wiki → il manuale del corso → la pagina della lezione",
                  "Courses → il corso → Assignments → l’attività",
                  "La chat del gruppo → il link inviato dal coordinatore",
                  "Il mio profilo → Impostazioni → Download → il file della lezione"],
              a: 1 },
            { q: "Come si chiama il blocco dove trovi cosa fare in ogni scheda della lezione?",
              o: ["Manuale della lezione",
                  "Teacher notes",
                  "Guida di studio",
                  "Piano del corso"],
              a: 1 },
            { q: "Tutti i corsi hanno le stesse Teacher notes?",
              o: ["Sì, ogni corso usa le stesse sezioni",
                  "No, le sezioni cambiano da corso a corso",
                  "Solo i corsi per la stessa fascia d’età"],
              a: 1 },
            { q: "In quale scheda trovi il piano di tutta la lezione?",
              o: ["Scheda 1",
                  "L’ultima scheda",
                  "La scheda dei compiti",
                  "Una scheda a caso"],
              a: 0 }
          ]}
      ],
      key: "Se hai trovato questa lezione, puoi trovare <b>qualsiasi</b> lezione: Courses → il corso → Assignments → l’attività. Ogni corso organizza le sue note a modo suo." },

    /* ================= 4 ================= */
    { id: "notes", t: "Le note di ogni scheda", k: "5 min",
      bridge: "Dopo la scheda 1, ogni scheda ha le sue brevi note. Ogni parte risponde a una domanda che ti verrà a metà lezione.",
      exp: [
        { t: "html", html: "<p><b>In ogni corso</b>, le note di una scheda rispondono a tre domande. I nomi e il formato cambiano da corso a corso:</p>" },
        { t: "qa", items: [
          ["⏱ Tempo", "“Qui spendo 5 minuti o 20?”"],
          ["🎯 Obiettivo della scheda", "“Cosa devono ottenere i miei studenti da questa scheda?”"],
          ["👩‍🏫 Cosa deve fare l’insegnante", "“Cosa faccio in questa scheda, passo dopo passo?”"]
        ]},
        { t: "html", html: "<p><b>Le note e i suggerimenti in più dipendono dal corso.</b> Alcuni corsi aggiungono altre sezioni, con nomi ed emoji propri. In Vibe Coding, per esempio, trovi queste (il tuo corso potrebbe averne altre, o nessuna):</p>" },
        { t: "qa", items: [
          ["🖥 Mostra prima", "“Cosa mostro sul mio schermo prima che lo facciano i miei studenti?”"],
          ["❓ Verifica", "“Cosa chiedo per capire se hanno capito?”"],
          ["🤝 Problemi comuni", "“Il mio studente vede questo problema: cosa faccio?”"],
          ["🧯 Piano B", "“Lo strumento o l’AI non risponde: come continua a lavorare il mio studente?”"]
        ]}
      ],
      ex: [
        { t: "bocard", task: 7, mode: "tutor", hl: ["🤝"], cap: "Leggi le note in alto (il tempo, cosa mostrare prima, la verifica) e apri le sezioni. Nel tuo corso le sezioni in più potrebbero essere diverse." }
      ],
      you: [
        { t: "check", id: "notes", title: "Verifica del modulo: le note di ogni scheda",
          intro: "Due domande dalle tue lezioni. Rispondi a entrambe e poi controlla. Ti serve il {pct}%.",
          fail: "❌ {right}/{total} corrette. Rivedi la spiegazione qui sopra e riprova.",
          questions: [
            { q: "Quali parti trovi nelle note di una scheda in ogni corso?",
              o: ["Tempo, obiettivo della scheda e cosa deve fare l’insegnante",
                  "Domanda iniziale, aiuto per gli studenti e il risultato",
                  "Solo il tempo: il resto delle note si trova sulla Wiki",
                  "Le risposte di ogni attività nella scheda dello studente"],
              a: 0 },
            { q: "Le note del tuo corso non hanno la sezione “🤝 Problemi comuni”. Cosa significa?",
              o: ["La scheda è rotta: lo segnali al supporto",
                  "Va tutto bene: le sezioni in più variano per corso",
                  "Usi al suo posto le note di un altro corso"],
              a: 1 }
          ]}
      ],
      key: "Ogni scheda: <b>tempo, obiettivo e cosa fai tu</b>. I suggerimenti in più dipendono dal corso." },

    /* ================= 5 · Due tipi di attività ================= */
    { id: "submit", t: "Due tipi di attività", k: "6 min",
      bridge: "Prima di lasciare le schede: ciò che gli studenti fanno al loro interno deve essere salvato. Ecco come funziona.",
      exp: [
        { t: "html", html: "<p>Le schede hanno <b>due tipi di attività</b>, e ognuno si salva in modo diverso:</p>" },
        { t: "ba", before: ["✅ Si salva automaticamente", ["Test: scelte, ordinamento, abbinamento, trascina e rilascia, liste di controllo", "Si salva e si valuta da solo: il risultato appare nell’angolo in alto a destra", "<b>Nessun pulsante Submit</b>"]],
                   now: ["📤 Serve Submit", ["Un <b>link</b> o il <b>file di un progetto</b>", "Lo studente clicca sul pulsante blu <b>Submit</b>, proprio accanto al campo", "<b>Senza Submit non si salva nulla</b>, anche se il lavoro è fatto sullo schermo"]] },
        { t: "html", html: "<p>Il progetto è il cuore della lezione, quindi assicurati che <b>ogni</b> studente lo consegni. E ricorda: nelle lezioni in cui i tuoi studenti pubblicano un progetto in Kodland Sparks, pubblicare <b>non</b> significa consegnare. Incollano il link nella scheda e cliccano su <b>Submit</b>.</p>" }
      ],
      ex: [
        { t: "html", html: "<p><b>1. La piattaforma reale.</b> Questo è ciò che vedono i tuoi studenti nelle loro schede:</p>" },
        { t: "clips", items: [
          { src: "media/result_good_EM.mp4", tag: "✅ Si salva automaticamente", cls: "ok", cap: "Le tessere al posto giusto si illuminano. Il risultato appare nell’angolo in alto a destra." },
          { src: "media/result_bad_EM.mp4", tag: "🔁 Si verifica da sola", cls: "ok", cap: "Ogni risposta si verifica da sola: il risultato si aggiorna da solo, senza Submit." },
          { src: "media/send_bottom.mp4", tag: "📤 Serve Submit", cls: "ko", cap: "Un link o il file di un progetto: solo il pulsante accanto al campo (<b>Submit</b> o <b>Send</b>) lo consegna: “Accepted”." }
        ]},
        { t: "html", html: "<p><b>2. Ora provalo tu</b>, come studente, in una scheda come quella reale:</p>" },
        { t: "acts" }
      ],
      sub: { ex: "Prima la piattaforma reale, poi provalo" },
      you: [
        { t: "check", id: "submit", title: "Verifica del modulo: due tipi di attività",
          intro: "Tre situazioni dalle tue lezioni. Rispondi a tutte e poi controlla. Ti serve il {pct}%.",
          fail: "❌ {right}/{total} corrette. Riprova la scheda qui sopra e fai un altro tentativo.",
          questions: [
            { q: "Tutti i tuoi studenti hanno incollato sullo schermo il link del loro progetto, ma il giorno dopo nessun progetto c’è. Perché?",
              o: ["L’attività della scheda era rotta",
                  "Nessuno ha cliccato su Submit per consegnarlo",
                  "Il tutor ha chiuso la lezione troppo presto"],
              a: 1 },
            { q: "Quale di queste richiede il pulsante Submit?",
              o: ["Un test con quattro opzioni",
                  "Mettere i passaggi in ordine",
                  "Il link a un progetto"],
              a: 2 },
            { q: "Uno studente ha pubblicato il suo progetto. È già consegnato?",
              o: ["Sì, pubblicare equivale a consegnare",
                  "Solo se il progetto è visibile a tutti",
                  "Non ancora: il link va nella scheda, poi Submit"],
              a: 2 }
          ]}
      ],
      key: "I test si salvano da soli. Prima di chiudere, chiedi sempre: <b>“Tutti hanno consegnato il loro progetto?”</b>" },

    /* ================= 6 · In Classroom: Lead the group ================= */
    { id: "lead", t: "In Classroom: Lead the group", k: "6 min",
      bridge: "Sai dov’è il materiale e come si salva il lavoro dei tuoi studenti. Ora vediamo come appare la lezione in Classroom.",
      exp: [
        { t: "html", html: "<p class=\"bigq\">❓ Se tutto il materiale è nel BO, cosa succede in Classroom? Uso ancora le presentazioni?</p><p><b>Niente più slide.</b> Tutta la lezione è nella scheda <b>Compiti</b> (Assignments) in Classroom, con le schede, le spiegazioni e le attività.</p><p>E perché tutti ti seguano, proprio come con una presentazione, Classroom ha un pulsante nella sua barra: <b>Lead the group</b>. Sempre in questo ordine:</p><ol class=\"do\"><li><b>Prima</b> apri la scheda <b>Compiti</b> e apri una scheda.</li><li><b>Poi</b> clicca sul pulsante <b>Lead the group</b> nella barra di Classroom.</li><li>Da quel momento i tuoi studenti vedono <b>automaticamente</b> tutto ciò che hai aperto, e ognuno lavora nella propria copia. Non devi chiedere loro di aprire o attivare niente.</li></ol><ul><li>Uno studente che entra in ritardo arriva direttamente alla scheda che hai aperta.</li><li>Accanto a ogni nome vedi chi ti sta seguendo e chi lavora per conto suo.</li><li>Uno studente può cliccare su <b>Work independently</b> e tornare con <b>Return</b>.</li><li>I tuoi studenti non vedono mai le tue Teacher notes.</li></ul>" },
        { t: "callout", kind: "warn", e: "🎨", html: "<b>Dentro gli strumenti integrati non si copia niente.</b> Lead the group porta i tuoi studenti alla scheda che apri, ma ciò che fai <b>dentro</b> uno strumento, come lo Studio integrato o Wordwall, non si ripete sui loro schermi. E vale anche il contrario: se i tuoi studenti stanno disegnando nello Studio integrato e tu ti sposti con Lead the group attivo, le tue azioni possono interferire con il loro disegno. Mentre creano, resta sulla loro scheda." }
      ],
      ex: [
        { t: "callout", kind: "tip", e: "🎬", html: "Guarda bene l’ordine: <b>prima</b> la scheda Compiti e una scheda, <b>poi</b> il pulsante <b>Lead the group</b> nella barra di Classroom. Gli studenti passano da soli alla stessa attività, senza cliccare niente, al ritmo del tutor." },
        { t: "video", src: "https://drive.google.com/file/d/1zCH9K3m9L1ccSflLVLIPPdefhj_iVx0P/preview", title: "Lead the group in azione" }
      ],
      you: [
        { t: "check", id: "leadgrp", title: "Verifica del modulo: Lead the group",
          intro: "Quattro domande veloci. Rispondi a tutte e poi controlla. Ti serve il {pct}%.",
          fail: "❌ {right}/{total} corrette. Rivedi la spiegazione e il video, e riprova.",
          questions: [
            { q: "Vuoi che tutti ti seguano. In che ordine lo fai?",
              o: ["Attivi Lead the group, poi chiedi agli studenti di aprire Compiti",
                  "Apri Compiti e una scheda, poi clicchi su Lead the group nella barra",
                  "Condividi lo schermo, poi invii a tutti il link della scheda aperta"],
              a: 1 },
            { q: "Lead the group è attivo. Chiedi ai tuoi studenti di aprire la scheda Compiti?",
              o: ["Sì, altrimenti non vedono la scheda che apri",
                  "No, vedono automaticamente ciò che hai aperto",
                  "Solo agli studenti entrati in ritardo a lezione"],
              a: 1 },
            { q: "Con Lead the group attivo, disegni qualcosa nello Studio integrato. Cosa vedono i tuoi studenti?",
              o: ["Il tuo disegno compare anche nel loro Studio",
                  "La scheda, ma le tue azioni nello strumento non si ripetono",
                  "Niente: il loro schermo resta vuoto finché non finisci"],
              a: 1 },
            { q: "Lead the group è attivo e uno studente clicca su “Work independently”. Cosa succede?",
              o: ["Esce dalla lezione e deve rientrare",
                  "Lavora da solo e vede un pulsante “Return”",
                  "Il suo lavoro non si salva più nella scheda"],
              a: 1 }
          ]}
      ],
      key: "Niente slide: apri <b>Compiti</b> e una scheda, clicca su <b>Lead the group</b> nella barra di Classroom, e tutti vedono ciò che apri." },

    /* ================= 7 · Come imparano i tuoi studenti ================= */
    { id: "learn", t: "Come imparano i tuoi studenti", k: "10 min",
      bridge: "Sai come guidare la lezione. Ora la parte più importante: <b>come</b> insegni in questo formato, perché i tuoi studenti imparino davvero.",
      exp: [
        { t: "html", html: "<p>La piattaforma è solo metà del lavoro. In questo formato i tuoi studenti non copiano quello che fai tu: <b>costruiscono il proprio progetto</b>, e tu li guidi in un ciclo che si ripete in ogni lezione:</p>" },
        { t: "cycle", cls: "loop", items: [
          ["Obiettivo", "Cosa creerò oggi?"],
          ["Prima versione", "Qualcosa che funziona, anche se è semplice."],
          ["Problema", "Qualcosa si rompe o non sembra giusto."],
          ["Correzione", "Scoprono il perché e provano una soluzione."],
          ["Miglioramento", "Lo rendono migliore, a modo loro."],
          ["Presentazione", "Lo presentano e ricevono un feedback."],
          ["Riflessione", "Cosa ho creato? Cosa ho imparato?"]
        ]},
        { t: "qa", cols: 2, items: [
          ["🔍 Lasciali esplorare prima", "Dai ai tuoi studenti la possibilità di sperimentare e scoprire da soli. Non mostrare subito come si fa e non dare loro la risposta “giusta”."],
          ["🐞 Gli errori fanno parte dell’apprendimento", "Quando qualcosa si rompe, non sistemarlo al posto loro. Chiedi: <i>Cosa vedi? Secondo te perché succede? Cosa proverai? Ha funzionato?</i>"],
          ["🎨 Le loro scelte", "Ogni progetto dovrebbe essere diverso. Non imporre idee: lascia che ogni studente scelga il suo eroe, la sua storia, il suo stile."],
          ["🪜 Più aiuto all’inizio, più libertà dopo", "Guidali da vicino all’inizio del corso e di ogni compito, poi fai un passo indietro. Agli studenti veloci dai un compito in più o una versione più difficile del progetto; per chi resta indietro, un piccolo suggerimento alla volta, e il progetto di riserva quando la lezione ne prevede uno."],
          ["💬 Feedback da tre parti", "Da <b>te</b> (nome + cosa ha funzionato + un consiglio), dal <b>gruppo</b> (nella presentazione finale, e con reazioni e recensioni in Sparks) e dallo <b>studente stesso</b> (nella riflessione)."],
          ["🤖 Usa l’AI, in modo intelligente", "Non lasciare fuori l’AI. Insegna l’ordine: <b>prima provi, poi chiedi all’AI, poi decidi</b> cosa prendere dalla sua risposta, e perché."]
        ]},
        { t: "callout", kind: "tip", e: "🌟", html: "<b>Mostrare e pubblicare conta.</b> Quando gli studenti mostrano il loro progetto, ricevono un buon feedback e pubblicano il loro lavoro, vedono il risultato del loro impegno e come reagiscono gli altri. È questo che li tiene motivati a continuare a imparare." }
      ],
      ex: [
        { t: "video", src: "https://drive.google.com/file/d/19lmD5drfCsvbXDvtanSNWH14bH0Fd0-9/preview",
          title: "Una lezione reale con il materiale nel BO",
          note: "Una lezione di <b>Sound Design</b> guidata con le schede e Lead the group. Non serve guardarla tutta: guarda l’inizio, una scheda e la chiusura. Ogni corso nel nuovo formato funziona allo stesso modo." }
      ],
      sub: { ex: "Una lezione reale" },
      you: [
        { t: "check", id: "learn", title: "Verifica del modulo: come imparano i tuoi studenti",
          intro: "Tre situazioni dalle tue lezioni. Rispondi a tutte e poi controlla. Ti serve il {pct}%.",
          fail: "❌ {right}/{total} corrette. Rivedi la spiegazione qui sopra e riprova.",
          questions: [
            { q: "Uno studente scrive: “Il mio progetto non funziona più, me lo sistemi?” Cosa fai per prima cosa?",
              o: ["Lo sistemi sul suo schermo, così non resta indietro",
                  "Chiedi cosa vede, perché succede, cosa proverà",
                  "Gli invii in chat la soluzione pronta della scheda"],
              a: 1 },
            { q: "Vedi che tutti i progetti del tuo gruppo sono identici al tuo esempio. Cosa dovrebbe cambiare?",
              o: ["Niente: lo stesso progetto è più facile da controllare",
                  "Mostrare l’esempio più a lungo, così lo copiano meglio",
                  "Lasciare che ognuno scelga la propria idea e il proprio stile"],
              a: 2 },
            { q: "Uno studente ha finito il compito molto prima degli altri. Cosa fai?",
              o: ["Gli dai un compito in più o una versione più difficile",
                  "Lo lasci aspettare in silenzio che il gruppo finisca",
                  "Gli chiedi di aiutare facendo i compiti degli altri"],
              a: 0 }
          ]}
      ],
      key: "Obiettivo → prima versione → problema → correzione → miglioramento → presentazione → riflessione. <b>Loro provano, tu fai domande.</b>" },

    /* ================= 8 · Kodland Sparks ================= */
    { id: "sparks", t: "Kodland Sparks: dove gli studenti creano", k: "10 min",
      bridge: "Una novità di questo formato: i progetti che i tuoi studenti pubblicano finiscono in un nuovo spazio, <b>Kodland Sparks</b>. Lì non si limitano a pubblicare: possono anche creare quasi ogni tipo di progetto di codice o multimediale, direttamente lì. In questo passo imparerai a muoverti in Kodland Sparks, come si pubblica un progetto e come i tuoi studenti lo condividono.",
      exp: [
        { t: "html", html: "<p><b>Kodland Sparks</b> è la piattaforma dove i tuoi studenti <b>costruiscono</b> i loro progetti, li <b>pubblicano</b> e ricevono feedback dai compagni e da un mentore AI. Lì vive anche il loro portfolio di tutto il corso. Le schede della lezione dicono ai tuoi studenti <b>quando</b> andare su Sparks, e il lavoro vero e proprio si svolge lì.</p>" },
        { t: "qa", cols: 2, items: [
          ["🧒 Come entrano i tuoi studenti", "Con <b>Sign in with Kodland</b>. Il login e la password della loro piattaforma Kodland <b>si compilano automaticamente</b>: non devono scrivere niente e non c’è nessuna registrazione a parte."],
          ["👩‍🏫 Come entri tu", "Usi <b>le tue credenziali</b>, diverse da quelle del BO. Te le dà il <b>dipartimento Operations o Teaching</b>. Finché non le hai, il video qui sotto ti mostra cosa c’è dentro."]
        ]},
        { t: "html", html: "<p><b>Cosa fanno i tuoi studenti in Sparks</b></p><ul><li><b>📰 Feed:</b> vedono i progetti dei compagni, reagiscono e leggono il feedback del mentore AI.</li><li><b>📁 I miei progetti:</b> tutto ciò che hanno salvato o pubblicato, in un unico posto.</li><li><b>🎨 Studio:</b> dove costruiscono in classe: giochi e app web, Python, Scratch, pixel art, animazione, musica, skin.</li><li><b>🚀 Pubblica progetto:</b> condividono un progetto finito e scelgono chi può vederlo (anche privato va bene).</li><li><b>🏆 Sfide:</b> compiti con verifica automatica e cristalli come premio.</li><li><b>🤖 Assistente AI:</b> consigli, idee e spiegazioni. L’AI suggerisce, l’autore decide.</li></ul><p>Non ci sono i classici “mi piace”: gli studenti lasciano <b>reazioni</b> e brevi <b>recensioni</b> (impressione generale, punti di forza, cosa migliorare). Le tue recensioni da tutor sono evidenziate.</p>" },
        { t: "callout", kind: "warn", e: "🔗", html: "<b>Pubblicare in Sparks non è consegnare.</b> Non tutte le lezioni prevedono la pubblicazione: te lo dicono le note della lezione. Quando c’è, i tuoi studenti pubblicano il progetto, poi incollano il link nella scheda della lezione e cliccano su <b>Submit</b>. Sono due passaggi diversi: ricordali entrambi." }
      ],
      ex: [
        { t: "callout", kind: "tip", e: "🔄", html: "<b>Sparks viene aggiornato di continuo</b>, quindi ciò che vedi potrebbe essere un po’ diverso dal video. È normale: le parti principali restano le stesse." },
        { t: "video", src: "https://drive.google.com/file/d/1isAQDb0ga-CaZnxQPCRKNqKqfP_GEh0R/preview",
          title: "Come funziona Kodland Sparks",
          note: "Un breve tour della piattaforma che usano i tuoi studenti. Guarda come <b>creano nello Studio</b>, <b>pubblicano</b> il loro lavoro e costruiscono la loro <b>pagina del progetto</b>." }
      ],
      you: [
        { t: "boSim", flag: "sparksSent", msg: "sparks-link-sent", src: "sparks-practice/index.html", e: "🚀", badge: "Pratica",
          title: "Mettiti nei panni dello studente: consegna il tuo progetto",
          text: "Un browser come quello dei tuoi studenti: il gioco è pubblicato in Kodland Sparks, e la scheda della lezione “Publish V1” di Vibe Coding è aperta in un’altra scheda del browser. Copia il link del progetto e consegnalo: circa 3 minuti.",
          doneText: "✅ Hai consegnato il progetto", todoText: "○ Consegna il link del progetto",
          winTodo: "🎯 Copia il link del progetto in Sparks, incollalo nella scheda e clicca su Submit. Quando è consegnato, qui compare un messaggio.",
          winDone: "✅ Consegnato! Chiudi questa finestra con ✕ Chiudi e rispondi alla verifica del modulo." },
        { t: "check", id: "sparks", title: "Verifica del modulo: Kodland Sparks",
          intro: "Cinque domande veloci. Rispondi a tutte e poi controlla. Ti serve il {pct}%.",
          fail: "❌ {right}/{total} corrette. Rivedi la spiegazione qui sopra e riprova.",
          questions: [
            { q: "Uno studente clicca su “Sign in with Kodland” in Sparks. Cosa deve scrivere?",
              o: ["Una nuova e-mail e password, per registrarsi in Sparks",
                  "Niente: il suo login Kodland si compila da solo",
                  "Le tue credenziali da tutor, che gli invii in chat"],
              a: 1 },
            { q: "Sparks sembra un po’ diverso dal video di questa formazione. Cosa significa?",
              o: ["Va tutto bene: Sparks viene aggiornato di continuo",
                  "Hai aperto un sito falso: chiudilo e avvisa il supporto",
                  "I tuoi studenti devono aspettare che venga sistemato"],
              a: 0 },
            { q: "Come entri tu, il tutor, in Kodland Sparks?",
              o: ["Con lo stesso login e la stessa password del BO",
                  "Con le credenziali di Operations o Teaching",
                  "Con il login di uno dei tuoi studenti"],
              a: 1 },
            { q: "Durante la lezione, dove costruiscono il loro progetto gli studenti in Sparks?",
              o: ["Nel Feed, accanto al lavoro dei compagni",
                  "Nelle Sfide, per guadagnare più cristalli",
                  "Nello Studio, e poi lo pubblicano da lì"],
              a: 2 },
            { q: "Uno studente ha pubblicato il suo gioco. Da dove copia il link per consegnarlo?",
              o: ["Dalla barra degli indirizzi della pagina del progetto",
                  "Dal Feed, sotto il progetto di un compagno di classe",
                  "Dalla chat, dove sei tu a inviarglielo durante la lezione"],
              a: 0 }
          ]}
      ],
      key: "I tuoi studenti: <b>Sign in with Kodland</b>, niente da scrivere. Tu: credenziali da <b>Operations o Teaching</b>. Quando la lezione lo chiede: pubblica → link nella scheda → <b>Submit</b>." },

    /* ================= 9 · La tua routine di preparazione ================= */
    { id: "routine", t: "La tua routine di preparazione", k: "5 min",
      bridge: "Sai dov’è tutto. Ecco cosa fare prima e durante ogni lezione in questo formato.",
      exp: [
        { t: "html", html: "<p>Non devi imparare la lezione a memoria. Ti basta sapere <b>dove</b> sono le cose e aver fatto tu tutta la lezione.</p>" },
        { t: "routine", items: [
          ["📅", "Il giorno prima", ["Apri nel BO il corso del tuo gruppo e poi la lezione.", "Se il tuo corso ha nelle Teacher notes un video che spiega la lezione, guardalo. Non tutti i corsi nel nuovo formato ce l’hanno.", "Leggi la scheda 1 e le Teacher notes di ogni scheda.", "Fai ciò che la scheda 1 ti chiede di preparare.", "<b>Fai tu tutta la lezione</b>, come la farebbe uno studente: ogni compito, fino al progetto.", "Leggi anche la lezione successiva, per incuriosire i tuoi studenti alla fine."]],
          ["⏰", "Poco prima della lezione", ["Apri la lezione nel BO, con le Teacher notes in una seconda finestra.", "Disattiva la <b>traduzione automatica</b> del browser: rovina codici e comandi.", "Apri il risultato finito che mostrerai all’inizio.", "Sappi dov’è la soluzione pronta o il progetto di riserva."]],
          ["🎥", "Durante la lezione", ["Inizia puntuale: apri <b>Compiti</b> e una scheda, poi clicca su <b>Lead the group</b> nella barra di Classroom.", "Segna le presenze durante il riscaldamento.", "In ogni scheda, segui le sue Teacher notes.", "Ogni studente <b>consegna il suo progetto</b>: un link o un file + <b>Submit</b> (e lo pubblica in Sparks quando la lezione lo chiede).", "Ultimi minuti: la presentazione e la riflessione (da non tagliare mai), i compiti, una frase sulla prossima lezione."]]
        ]}
      ],
      ex: [
        { t: "bocard", task: 1, mode: "notes", hl: ["📋"], cap: "In Vibe Coding, la scheda 1 ha una sezione “📋 Prima della lezione” con cosa controllare il giorno prima. Nel tuo corso potrebbe essere organizzata in modo diverso." }
      ],
      you: [
        { t: "check", id: "prep", sort: true, title: "La tua checklist prima della lezione",
          intro: "Quali di queste cose fanno parte della tua preparazione e quali no? Ordina ogni elemento e poi controlla: vedi solo il tuo punteggio. Ti serve il {pct}%.",
          o: ["✅ Fa parte della mia preparazione", "❌ Non ne fa parte"],
          fail: "❌ {right}/{total} corrette. Rivedi la routine qui sopra e riprova.",
          questions: [
            { q: "Aprire nel BO il corso del mio gruppo, poi la lezione", a: 0 },
            { q: "Preparare una presentazione con slide per mostrare la lezione", a: 1 },
            { q: "Leggere la scheda 1: risultato principale, regola “poco tempo”, soluzioni tecniche", a: 0 },
            { q: "Cercare il manuale della lezione sulla Wiki", a: 1 },
            { q: "Leggere le Teacher notes di ogni scheda", a: 0 },
            { q: "Imparare ogni scheda a memoria, parola per parola", a: 1 },
            { q: "Fare io tutta la lezione, come la farebbe uno studente", a: 0 },
            { q: "Inviare agli studenti le risposte delle attività", a: 1 },
            { q: "Sapere dov’è il backup o la soluzione pronta", a: 0 },
            { q: "Leggere la lezione successiva, per incuriosire gli studenti", a: 0 },
            { q: "Guardare il video della lezione nelle Teacher notes, se il corso ne ha uno", a: 0 },
            { q: "Disattivare la traduzione automatica del mio browser", a: 0 },
            { q: "Preparare una mia idea per il progetto, da far copiare a ogni studente", a: 1 }
          ]}
      ],
      key: "Leggi le note, <b>fai tu tutta la lezione</b> e sappi dov’è il backup." },

    /* ================= 10 · Simulatore di Classroom ================= */
    { id: "sim", t: "Esercitati nel simulatore di Classroom", k: "15 min",
      bridge: "Hai visto tutti i pezzi. Ora tieni una lezione nel nuovo formato in Classroom e risolvi situazioni reali. Niente paura: niente di ciò che fai arriva a uno studente vero.",
      exp: [
        { t: "steps", items: [
          ["Parte 1 · La guida", "Un tour passo dopo passo di una lezione nel nuovo formato in Classroom. È il ripasso finale di tutta la formazione, quindi non saltarlo."],
          ["Parte 2 · Situazioni dal vivo", "Sofia parla (alza il volume 🔊) e hai 30 secondi per risolvere ogni situazione con gli strumenti di Classroom. Risolvile entrambe (2 su 2)."],
          ["Torna alla formazione", "Quando finisci, chiudi la finestra con ✕ Chiudi e rispondi al sondaggio finale qui sotto."]
        ]}
      ],
      you: [
        { t: "sim", flag: "classSim", msg: "mc-classroom-done", e: "🎥", badge: "Simulatore",
          title: "Classroom: la guida + 3 situazioni reali",
          text: "Una lezione dal vivo nel nuovo formato: il materiale è nelle schede, niente slide. Prima la guida, poi risolvi ciò che succede: circa 15 minuti.",
          note: "Il simulatore si apre in una finestra dentro la formazione. Inizia dalla <b>guida</b> (Parte 1), poi risolvi le <b>situazioni dal vivo</b> (Parte 2).",
          winTodo: "Parte 1: la guida · Parte 2: situazioni dal vivo. Quando finisci entrambe, qui compare un messaggio.",
          winDone: "✅ Simulatore completato! Chiudi questa finestra con ✕ Chiudi e rispondi al sondaggio finale.",
          src: "classroom-sim/Classroom_Sim.html?course=pixel" },
        { t: "survey", id: "final", needs: "classSim", e: "🏁", title: "Sondaggio finale: come ti senti adesso?",
          intro: "Ultimo passo! Non ci sono risposte giuste o sbagliate: la tua opinione ci aiuta a migliorare la formazione.",
          lockMsg: "🔒 Prima completa il simulatore di Classroom.",
          questions: [
            { id: "feeling_now", type: "choice", q: "Come ti senti ora all’idea di insegnare con il nuovo formato di lezione?",
              o: ["😟 Preoccupazione", "😐 Incertezza", "🙂 Serenità", "🤩 Entusiasmo"] },
            { id: "confidence_now", type: "scale", q: "Quanta sicurezza senti ora nell’insegnare con i nuovi modelli?",
              low: "Per niente", high: "Totale" },
            { id: "change", type: "open", optional: true, q: "C’è qualcosa che cambieresti in questa formazione?" },
            { id: "contribution", type: "open", optional: true, q: "Vuoi aggiungere altro? Ogni idea è benvenuta." }
          ]}
      ],
      key: "Esercitati una volta adesso, e la tua prima lezione ti sembrerà già familiare." }
  ],

  end: {
    title: "Formazione completata. Ottimo lavoro! 🎉",
    lead: "Sai dove vive la lezione, come trovarla e prepararla e come guidarla in Classroom. I tuoi studenti sono fortunati ad averti!"
  },

  /* Passo 5 · la scheda interattiva (somiglia alla piattaforma reale) */
  acts: {
    crumb: "I miei corsi",
    cardName: "07 · SALVA · Consegna il tuo progetto",
    user: "studente",
    title: "Consegna il tuo progetto",
    bannerText: "Metti i passaggi in ordine, poi consegna il link del tuo progetto.",
    checkedLbl: "Si verifica:",
    orderChecked: "quando l’intero ordine è giusto. Gli errori lungo la strada non contano.",
    linkChecked: "quando premi Submit.",
    result: "Risultato",
    orderTitle: "Compito 1 · Metti i passaggi in ordine",
    order: ["Finisci il tuo progetto nello Studio", "Clicca su Publish", "Copia il link del tuo progetto", "Incolla qui il link e premi Submit"],
    start: [2, 0, 3, 1],
    orderOk: "✅ Salvato automaticamente: il risultato è nell’angolo in alto a destra. Non serve Submit.",
    linkTitle: "Compito 2 · Il tuo link",
    linkText: "Incolla il link del tuo progetto pubblicato.",
    placeholder: "https://…",
    submit: "✔ Submit",
    accepted: "Accepted",
    empty: "Prima incolla un link.",
    sentMsg: "📤 Accepted: ora il tutor può vederlo. Senza Submit non verrebbe registrato nulla.",
    assignments: "Compiti",
    pos: "7 di 9",
    cap: "Prova entrambi: <b>trascina i passaggi</b> con il mouse nell’ordine giusto, poi incolla un link qualsiasi e premi <b>Submit</b>."
  }
};
