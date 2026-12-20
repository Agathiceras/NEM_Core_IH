/* ============================================================
   Mini-courses Classroom simulator · PIXEL ART · Lesson 1 · ITALIAN
   Source: Mini Cursos/Pixel Art.txt (Lesson 1 “Coin reward animation”).
   The Teacher notes are shortened and the parallel-format lines were removed.
   Translate only the text inside quotes / backticks. Keep HTML tags, ${...} placeholders,
   keys, ids, file names and URLs unchanged.
   ============================================================ */
window.CONTENT = { lang: 'it' };

/* =========================================================
   INTERFACE STRINGS
   ========================================================= */
CONTENT.ui = {
  title: 'Simulatore di Classroom · Nuovo formato di lezione',
  headerTitle: 'Lezione nel nuovo formato · Classroom',
  online: '2 online',
  guideChip: 'Parte 1 · Guida alla lezione',
  freeChip: 'Esplorazione libera',
  leave: 'Lascia sessione',
  classroom: 'Aula',
  assignments: 'Compiti',
  prevTask: 'Previous task',
  nextTask: 'Next task',
  leadGroup: 'Lead the group',
  endSession: 'Lascia sessione',
  student: 'Sofia',
  tutorInitial: 'T',
  tutorYou: 'Tutor (tu)',
  following: 'Following the teacher',
  platformLang: 'IT ˅',
  platformUser: 'Tutor',
  teacherNotes: 'Teacher notes',
  submit: '✔ Submit',
  check: '✔ Verifica',
  sent: '✓ Inviato',
  choose: 'Scegli…',
  upload: 'Trascina qui un file o clicca per caricarlo',
  coachStep: (n, total) => `Guida alla lezione · ${n}/${total}`,
  next: 'Avanti →',
  skip: 'Avanti →',
  back: '← Indietro',
  replay: '↺ Rivedi la guida',
  clickHint: '👆 Clicca sull’elemento evidenziato (o usa Avanti)',
  openSections: (opened, total) => `Apri tutte le sezioni (${opened}/${total})`,
  scrollEndNotes: 'Scorri fino alla fine delle note',
  scrollEndCard: 'Scorri fino alla fine della scheda'
};

/* Start card (the introduction is in the training, above the simulator) */
CONTENT.start = {
  kicker: 'Simulatore di Classroom · Parte 1',
  title: 'Una lezione nel nuovo formato',
  text: 'Sofia è entrata in una lezione con il <b>nuovo formato</b>: tutta la lezione è nelle schede, senza slide. Segui la guida per vedere come la tieni in Classroom, dalla vista del tutor. Poi, nella Parte 2, risolverai due situazioni dal vivo.',
  btn: 'INIZIA LA GUIDA →'
};

/* =========================================================
   LESSON CARDS — Pixel Art, Lesson 1 “Coin reward animation”
   ========================================================= */
CONTENT.activities = ({ M, tnotes, spoiler, media, banner, ul, ol, test, group, example, checklist, order, choice, dnd, input, fileBox, cols, purple, video, table }) => {
  // The notes of one card: time, goal, check-in question and the three usual sections
  const cn = (title, time, goal, ask, calls, worked, behind) => tnotes(
    `<h2>Scheda “${title}”</h2><p><strong>⏱ ${time}</strong></p><p><strong>🎯</strong> ${goal}</p><p><strong>👀 Domanda di controllo:</strong> ${ask}</p>` +
    spoiler('🤝 Se uno studente chiede aiuto', table(['Cosa vede lo studente', 'Cosa fare'], calls)) +
    spoiler('✅ Come capire che ha funzionato', `<p>${worked}</p>`) +
    spoiler('⏩ Se uno studente è indietro', `<p>${behind}</p>`));
  const H = M('f90151a0-0f8c-4e89-ba29-26406a61f366.png'), H2 = M('c1f3d633-03d1-43e0-b536-93508980ce4c.png');
  const stuck = extra => spoiler('Qualcosa non funziona?', extra + '<p>Sei ancora bloccato? Alza la mano e chiama il tuo tutor.</p>');
  const waiting = txt => purple(`⏳ <strong>Aspetti il tuo tutor?</strong> ${txt}`);

  return [
  /* ---------- 1 ---------- */
  { title:'Pronto? La tua prima missione pixel! 👾', html:
    tnotes(`
      <h1>Prima della lezione: animazione di una moneta premio</h1>
      <p><strong>Lezione 1 di 5 · 60 minuti · 10 schede e i compiti</strong></p>
      <p><strong>Come si svolge la lezione:</strong></p>
      ${ol(['<b>Apertura (00–05):</b> saluti, l’obiettivo, gli studenti accedono a Sparks.','<b>Lavoro principale:</b> un progetto 16×16 e un riscaldamento → contorno → oro e un simbolo → luce e ombra → la rotazione 🏁 → controllo → GIF, pubblicazione, link.','<b>Chiusura (55–60):</b> la presentazione, le monete, i compiti.'])}
      <p><strong>🏁 Risultato principale:</strong> la moneta 16×16 dello studente in Pixel Studio: un contorno a gradini, oro, un simbolo, luce dall’alto a sinistra e un’ombra. La moneta gira: 🟢 4 fotogrammi, copiando le sagome dallo schema della scheda 7; 🟡 4 fotogrammi solo con le larghezze; 🔴 6 fotogrammi, il riflesso si sposta con la rotazione. La GIF viene pubblicata su Sparks (va bene privata), salvata sul computer e il link va nella scheda 9.</p>
      ${spoiler('🗺 Percorso della lezione', table(['Tempo','Scheda'], [['00–05','1 · La tua prima missione pixel'],['05–12','2 · Primi pixel'],['12–15','3 · Forma semplice, personaggio chiaro'],['15–20','4 · Il contorno'],['20–28','5 · Design e oro'],['28–35','6 · Luce e profondità'],['35–47','7 · Dai vita alla tua moneta 🏁'],['47–50','8 · Controlla la tua animazione'],['50–55','9 · Salva e pubblica'],['55–60','10 · Monete e la prossima volta']]) + '<p>Gli studenti controllano il loro lavoro con checklist, un’immagine da confrontare e brevi test. I minuti sono pensati per un principiante.</p>')}
      ${spoiler('⏳ Poco tempo: una regola per tutta la lezione', '<p>Nella scheda 1, di’ un orario preciso: l’inizio + 45 minuti. A quell’ora gli studenti finiscono il fotogramma che stanno disegnando e passano alla scheda 8. Due fotogrammi della rotazione (la moneta e la moneta stretta) si vedono già come una rotazione, quindi il fotogramma 2 non si taglia mai. Solo un fotogramma? Lo studente pubblica un PNG invece di una GIF. <b>Non si taglia mai:</b> il fotogramma 2, la pubblicazione, le monete, i compiti.</p>')}
      ${spoiler('🧑‍🎨 Mentre uno studente aspetta', table(['Dove','Cosa fa lo studente'], [['Sparks non lo fa entrare (scheda 1)','Disegna una moneta 4×4 su carta a quadretti.'],['Stai aiutando un altro studente (schede 2–9)','Nel Draft (bozza, slot 0): un cristallo o un cuore per il runner.'],['Ha finito prima (schede 7–9)','⭐ Il livello di animazione successivo, o un secondo oggetto premio nello stesso stile.']]))}
      ${spoiler('📋 Prima della lezione', ul(['Accedi a Sparks con lo studente di prova e apri Pixel Studio una volta: controlla che lo Studio si apra e che si possa creare una tela 16×16.','Uno studente ha 3 slot nello Studio per tutti i programmi, più il Draft. Questa lezione richiede uno slot e il Draft.','<b>Slot, una regola per tutto il corso:</b> un lavoro pubblicato e scaricato può liberare il suo slot. Non cancellare mai un lavoro non pubblicato.']))}
      ${spoiler('🛠 Se la tecnologia non funziona', table(['Cosa è successo','Cosa fare'], [['Sparks mostra di nuovo la pagina di accesso','Aggiorna una volta, poi <b>Sign in with Kodland</b>. Continua a ripetersi? Lo studente disegna su carta (la scheda 1 glielo dice) mentre sistemi l’accesso.'],['Tutti gli slot dello Studio sono pieni','Lo studente libera lo slot di un lavoro pubblicato e scaricato. Non cancellare mai un lavoro non pubblicato.'],['Pixel Studio non si apre proprio','Lo studente disegna la moneta su carta a quadretti e carica una foto nella scheda 9. Il progetto su Sparks si fa con te dopo la lezione.']]))}`, 'tn-first') +
    tnotes(`<h2>Scheda “La tua prima missione pixel”</h2><p><strong>⏱ 00–05 · apertura, con te</strong></p>${ol(['Controlla audio e video. Chiedi il numero dell’umore.','Di’ l’obiettivo: “Oggi disegni la tua moneta per un gioco e la fai girare.”','Di’ come si svolge la lezione: gli studenti lavorano con le schede passo dopo passo e alzano la mano quando hanno bisogno di te.','Di’ l’orario per le ultime schede: l’inizio + 45 minuti. “Alle 17:45 passa alla scheda 8 con quello che hai.”','Gli studenti accedono a Sparks con il pulsante.'])}<p>Sparks ancora non si apre dopo 5 minuti? Lo studente disegna la moneta su carta del blocco viola, e tu lo aiuti appena puoi.</p>`) +
    banner(M('137a6776-301b-4017-98f7-7c9875d26ead.jpg')) +
    `<h1>Pronto? La tua prima missione pixel! 👾</h1><p>Oggi disegni una moneta per un gioco e la fai girare.</p>
     <h2>1. Saluta</h2><p>Accendi videocamera e microfono. Di’ un numero al tuo tutor: <strong>1</strong> 🚀 pronto · <strong>2</strong> 👀 curioso · <strong>3</strong> 🤔 un po’ agitato.</p>
     <h2>2. Come funziona la lezione</h2><p>Lavori con queste schede, passo dopo passo. Alza la mano quando ti serve il tuo tutor.</p><p>⏰ Ricorda l’orario che ti dà il tuo tutor per le ultime schede.</p>
     <h2>3. Cosa creerai in questo corso</h2>` +
    cols([`<img src="${M('866551a8-495d-4804-8715-e01fb5e8cf89.gif')}" alt=""><strong>Lezione 1</strong> · una moneta premio`, `<img src="${M('eca108fe-d403-45f6-a9ef-19dcb65b596d.gif')}" alt=""><strong>Lezioni 2–3</strong> · il tuo eroe`, `<img src="${M('545ebd00-e4eb-43fe-8902-d3f6a4742ddd.gif')}" alt=""><strong>Lezioni 4–5</strong> · i nemici e la pagina del tuo progetto`]) +
    `<h2>4. Accedi a Sparks</h2>` + `<p style="text-align:center"><span class="link-btn2">Kodland Sparks</span></p><p>Clicca su <strong>Sign in with Kodland</strong>, poi torna qui.</p>` +
    purple('⏳ <strong>Sparks non ti fa entrare?</strong> Disegna una moneta 4×4 su carta a quadretti.') +
    spoiler('🎬 Guarda cosa creerai in questo corso', video(M('c0ff5ab6-b4a8-4b2a-b277-7e0abf2fc31d.mp4'))) +
    stuck(`<p><strong>Sparks mostra di nuovo la pagina di accesso.</strong> Aggiorna la pagina una volta. Accedi con <strong>Sign in with Kodland</strong>. Nel frattempo, disegna la moneta su carta.</p><p><strong>Non trovo il microfono o la videocamera.</strong> Guarda la barra in basso nella finestra della lezione. Clicca sull’icona 🎙️ o 🎥.</p><img src="${M('1021f4a8-1f6e-48fd-ac1c-1fc18847ab9a.png')}" alt="" style="max-width:50%">`)
  },

  /* ---------- 2 ---------- */
  { title:'Primi pixel 🧪', html:
    cn('Primi pixel', '05–12 · gli studenti lavorano da soli',
      'Lo studente crea un progetto Pixel Art 16×16 e disegna una stella e una mela. Il punto: bastano pochi pixel per una forma chiara. Qui sbagliare va benissimo.',
      'guarda la stella e chiedi: “Un amico capirebbe che è una stella senza una scritta?”',
      [['Nessuno slot libero nello Studio','Liberare lo slot di un lavoro pubblicato e scaricato. Non cancellare mai un lavoro non pubblicato.'],['La tela non è 16×16','Creare un nuovo progetto e scegliere 16×16.'],['Non trova uno strumento','Il menu a tendina della guida rapida nella scheda.'],['Pixel Studio non si apre','Lo studente disegna su carta a quadretti. La foto della moneta va nella scheda 9.']],
      'C’è una tela 16×16 aperta. Una stella (fino a 3 colori) e una mela (fino a 4 colori) si riconoscono senza scritta. Le forme possono essere approssimative.',
      'Al minuto 12 la stella basta. La mela e il dinosauro possono aspettare.') +
    banner(H) +
    `<h1>Primi pixel 🧪</h1><p class="lead-line">⏱ 7 minuti · 🎨 Percorso pixel: 1 di 8</p><p>Due disegni veloci per scaldarti. Sbagliare va benissimo.</p><p>🖍 <strong>Niente Pixel Studio?</strong> Disegna su carta a quadretti.</p>
     <h2>1. Crea un progetto</h2>` +
    media(M('6f288680-efee-4df4-9f6d-73ba1382cc24.png'), '<p>Su Sparks, clicca su <strong>Studio</strong> in alto.</p>') +
    media(M('435504f0-31c3-4abe-88b1-661c764fc777.png'), '<p>Scegli uno slot libero → <strong>Pixel Art</strong> → <strong>16 × 16</strong>.</p>') +
    `<h2>2. Disegna una stella ⭐</h2><p>Prendi la <strong>Pencil</strong> (matita). Disegna una stella, con al massimo 3 colori.</p>` +
    spoiler('Aprilo dopo il primo tentativo', '<p>Parti da un pixel al centro o da un piccolo rombo, poi aggiungi le punte. Le punte non ci stanno? Falle più corte.</p>') +
    `<h2>3. Disegna una mela 🍎</h2><p>Pulisci la tela. Disegna una mela con un picciolo e una foglia, con al massimo 4 colori.</p>` +
    spoiler('Aprilo dopo il primo tentativo', '<p>Prima disegna una semplice forma rotonda. Togli qualche pixel in alto e in basso. Poi aggiungi un picciolo e una foglia.</p>') +
    `<h2>✅ Controlla il tuo lavoro</h2>` + checklist(['Un amico riconoscerebbe la mia stella senza una scritta','La mia mela ha un picciolo e una foglia']) +
    waiting('Disegna un cristallo o un cuore nel Draft (bozza, slot 0).') +
    spoiler('⭐ Hai finito prima?', '<p>Disegna un piccolo dinosauro: testa, corpo, coda, due zampe e un dettaglio che scegli tu.</p>') +
    spoiler('🧰 Guida rapida dell’editor', ul(['<strong>Pencil</strong> (matita) aggiunge pixel a mano.','<strong>Eraser</strong> (gomma) toglie quello che non ti serve.','<strong>Fill</strong> (riempimento) riempie un’area chiusa.','<strong>Eyedropper</strong> (contagocce) prende un colore dal disegno.','<strong>Line, square e circle</strong> (linea, quadrato e cerchio) ti aiutano a fare forme ordinate.','<strong>Light and shade</strong> (luce e ombra) rendono il colore più chiaro o più scuro.','<strong>Grid</strong> (griglia) mostra i singoli pixel.','Annulla: 🪟 Ctrl + Z, 🍎 Cmd + Z.','La modalità specchio aiuta con le cose uguali sui due lati, come una moneta.']) + `<img src="${M('9c724534-29dd-40c4-89c1-74dbca616559.gif')}" alt="" style="max-width:75%"><img src="${M('43b3078d-a2f5-4085-8e7a-d183a0fcbd47.png')}" alt="" style="max-width:50%">`) +
    stuck('<p><strong>Nessuno slot libero?</strong> Trova un lavoro che hai pubblicato e scaricato. Libera il suo slot.</p><p><strong>La mia tela non è 16 × 16.</strong> Crea un nuovo progetto e scegli <strong>16 × 16</strong>.</p><p><strong>Pixel Studio non si apre.</strong> Disegna su carta a quadretti. Nella scheda 9 caricherai una foto della tua moneta.</p>')
  },

  /* ---------- 3 ---------- */
  { title:'Forma semplice, personaggio chiaro ✨', html:
    cn('Forma semplice, personaggio chiaro', '12–15 · gli studenti lavorano da soli',
      'Lo studente impara la regola del corso: una forma semplice, ma il personaggio si riconosce comunque. Poi mette in ordine i passaggi della moneta.',
      '“Quali 2–3 caratteristiche fanno della tua mela una mela?”',
      [['Il test sull’ordine dice “sbagliato”','Chiedi: “Cosa ti serve prima di poter riempire? Cosa ti serve prima di luce e ombra?”']],
      'L’ordine è giusto: contorno → oro e un simbolo → ombra → riflesso.',
      'Lo studente legge le tre regole e fa il test. Basta un minuto.') +
    banner(H) +
    `<h1>Forma semplice, personaggio chiaro ✨</h1><p class="lead-line">⏱ 3 minuti · 🎨 Percorso pixel: 2 di 8</p>
     <img class="center-img" src="${M('623a08f5-ed39-4a2b-87cf-08e38fecccb8.jpg')}" alt="">
     <h2>Tre regole</h2>` +
    ol(['<strong>Semplifica la sagoma.</strong> Tieni 2–4 caratteristiche principali.','<strong>Costruisci le diagonali a gradini</strong> di un pixel.','<strong>Usa pochi colori</strong> che stanno bene insieme.']) +
    `<h2>✅ Metti in ordine i passaggi della moneta</h2>` +
    order(['Aggiungi pixel scuri sul lato in ombra.','Disegna un contorno a gradini.','Aggiungi pixel chiari sul lato da cui arriva la luce.','Riempi la moneta con un colore base e aggiungi un simbolo.']) +
    stuck('<p><strong>Il test dice che l’ordine è sbagliato.</strong> Pensa: cosa ti serve prima di poter riempire? Riprova.</p>')
  },

  /* ---------- 4 ---------- */
  { title:'Il contorno ⬛', html:
    cn('Il contorno', '15–20 · gli studenti lavorano da soli',
      'Lo studente disegna un contorno rotondo e chiuso su una tela 16×16 pulita: gradini sulle diagonali, spazio all’interno per un simbolo.',
      'chiedi allo studente di rimpicciolire la vista: “Da lontano sembra rotonda?”',
      [['Il cerchio è irregolare','Confrontare la metà sinistra e la destra. Modalità specchio, oppure cancellare una metà e ridisegnarla.'],['Lo strumento Circle dà una forma troppo morbida o troppo sottile','Va bene. Sistemare i singoli pixel a mano con la Pencil (matita).']],
      'Il contorno è chiuso (senza buchi), scuro e rotondo. Le diagonali sono a gradini, nessun pixel isolato sporge. C’è spazio all’interno per un simbolo.',
      'Lo strumento Circle o la modalità specchio vanno bene: un contorno chiuso conta più del disegno a mano.') +
    banner(H) +
    `<h1>Il contorno ⬛</h1><p class="lead-line">⏱ 5 minuti · 🎨 Percorso pixel: 3 di 8</p>
     <img class="center-img" src="${M('19e6b412-ec0d-4bf1-91a2-b3b560022a1b.png')}" alt="" style="max-width:240px;image-rendering:pixelated">
     <h2>1. Scegli un colore scuro</h2><p>Pulisci la tela. Scegli un colore scuro.</p>
     <h2>2. Disegna un cerchio</h2><p>Disegnalo a mano, con lo strumento <strong>Circle</strong> (cerchio) o con la modalità specchio (guida rapida: scheda 2).</p>
     <h2>✅ Controlla il tuo lavoro</h2>` +
    checklist(['Il contorno è chiuso, senza buchi','Le diagonali sono fatte a gradini','C’è spazio all’interno per un simbolo']) +
    waiting('Lavora al tuo cristallo o al tuo cuore.') +
    stuck('<p><strong>Il contorno sembra irregolare.</strong> Confronta la metà sinistra e la destra. Cerca i pixel isolati che sporgono. Attiva la modalità specchio, oppure cancella una metà e ridisegnala.</p>')
  },

  /* ---------- 5 ---------- */
  { title:'Design e oro 🟡', html:
    cn('Design e oro', '20–28 · gli studenti lavorano da soli',
      'Lo studente sceglie un simbolo e uno stile di oro, fa il test delle palette, riempie la moneta d’oro e disegna il simbolo.',
      '“Perché questo simbolo? Cosa dà la tua moneta nel gioco?”',
      [['Il riempimento ha coperto tutta la tela','C’è un buco nel contorno. Annullare, trovare il buco, aggiungere il pixel e riempire di nuovo.'],['Il simbolo non ci sta','Un simbolo più semplice: 3–5 pixel di altezza bastano.'],['Non riesce a scegliere un simbolo','Stella, fulmine, cuore o l’iniziale del suo nickname.']],
      'La moneta è riempita con la tonalità principale dell’oro. Il simbolo è al centro e si vede bene quando lo studente rimpicciolisce la vista. La palette ha almeno tre tonalità: scura, principale, chiara.',
      'Una stella o l’iniziale come simbolo. Il test delle palette può aspettare la fine della lezione.') +
    banner(H) +
    `<h1>Design e oro 🟡</h1><p class="lead-line">⏱ 8 minuti · 🎨 Percorso pixel: 4 di 8</p>
     <h2>1. Scegli il tuo design</h2><p><strong>Simbolo:</strong> una stella, un fulmine, un cuore, la tua iniziale o un’idea tua.</p><p><strong>Oro:</strong> brillante, antico o magico, in tre tonalità: scura, principale, chiara. Strumento: <strong>Light and shade</strong> (luce e ombra), scheda 2.</p>
     <h2>2. Trascina ogni nome sulla sua palette</h2>` +
    dnd(['Moneta d’oro','Cristallo di ghiaccio','Amuleto della foresta'], [M('b3a9e6e6-43e6-4799-a72b-42675c586c14.jpg'), M('9b975230-3d50-49d1-9f87-dc07cddd9a54.jpg'), M('b75a2d1f-a4cb-4f3d-a126-1ed088ef5148.jpg')]) +
    `<h2>3. Riempi d’oro</h2>` + media(M('2ae68c74-e86c-47d7-8993-ce0a9348e050.png'), '<p>Prendi <strong>Fill</strong> (riempimento) e la tua tonalità principale di oro. Clicca dentro il contorno.</p>', 'narrow') +
    `<h2>4. Aggiungi il tuo simbolo</h2><p>Disegna il tuo simbolo al centro con la <strong>Pencil</strong>.</p>
     <h2>✅ Controlla il tuo lavoro</h2>` + checklist(['Solo la moneta è d’oro, non lo sfondo','Rimpicciolendo la vista, vedo ancora il mio simbolo']) +
    waiting('Dai tre tonalità al tuo cristallo o al tuo cuore.') +
    stuck('<p><strong>Il riempimento ha coperto tutta la tela.</strong> C’è un buco nel contorno. Annulla (🪟 Ctrl + Z, 🍎 Cmd + Z), trova il buco, aggiungi il pixel mancante e riempi di nuovo.</p><p><strong>Il mio simbolo non ci sta.</strong> Fallo più semplice: 3–5 pixel di altezza bastano.</p>')
  },

  /* ---------- 6 ---------- */
  { title:'Luce e profondità 💡', html:
    cn('Luce e profondità', '28–35 · gli studenti lavorano da soli',
      'Lo studente aggiunge un’ombra e un riflesso. <strong>La luce arriva dall’alto a sinistra in tutte le lezioni del corso</strong>: il riflesso è in alto a sinistra della moneta, l’ombra in basso a destra. La stessa regola vale per l’eroe, i nemici e lo sfondo.',
      '“Da dove arriva la tua luce? Indicamelo con il dito.”',
      [['La moneta sembra piatta','L’ombra e l’oro principale sono troppo simili. Una tonalità d’ombra più scura.'],['Il riflesso è una grande macchia bianca','Bastano due o tre pixel chiari.'],['L’AI mentor non si apre','Le tre idee nel menu a tendina della scheda.']],
      'Una tonalità più scura sui lati in basso e a destra, dentro il contorno. Pochi pixel chiari in alto a sinistra. Il test è fatto.',
      'Bastano una breve linea d’ombra in basso a destra e 2 pixel chiari in alto a sinistra.') +
    banner(H) +
    `<h1>Luce e profondità 💡</h1><p class="lead-line">⏱ 7 minuti · 🎨 Percorso pixel: 5 di 8</p><p>☀️ In questo corso la luce arriva sempre dall’<strong>alto a sinistra</strong>.</p>
     <h2>1. Aggiungi un’ombra</h2><p>Usa il tuo oro scuro sui lati in basso e a destra, dentro il contorno.</p>
     <h2>2. Aggiungi un riflesso</h2><p>Aggiungi 2–3 pixel chiari in alto a sinistra, non una grande macchia bianca.</p>
     <h2>✅ A cosa serve ognuno?</h2>` +
    group([['Contorno a gradini','rende la forma ordinata'],['Ombra','mostra il lato che riceve meno luce'],['Riflesso','mostra la parte che riceve più luce']]) +
    waiting('Dai al tuo cristallo o al tuo cuore un’ombra e un riflesso.') +
    spoiler('🤖 Sei bloccato? Chiedi all’AI mentor', '<p>Prima prova da solo. Poi apri l’<strong>AI mentor</strong> (il mentor con l’intelligenza artificiale) nello Studio. Vede il tuo disegno e ti spiega, ma non disegna al posto tuo.</p>' + example('Esempio', '“Sto disegnando una moneta d’oro 16 × 16. La luce arriva dall’alto a sinistra. La mia moneta sembra piatta. Dimmi 3 cose da controllare.”') + '<p><strong>L’AI mentor non si apre?</strong> Controlla queste 3 cose: l’ombra è molto più scura dell’oro principale? Il riflesso è di soli 2–3 pixel? L’ombra e il riflesso sono su lati opposti?</p>') +
    stuck('<p><strong>La mia moneta sembra ancora piatta.</strong> Rendi più scura la tonalità dell’ombra.</p><p><strong>Ho colorato sopra il contorno.</strong> Annulla (🪟 Ctrl + Z, 🍎 Cmd + Z) e colora solo all’interno.</p>')
  },

  /* ---------- 7 ---------- */
  { title:'Dai vita alla tua moneta 🏁', html:
    cn('Dai vita alla tua moneta 🏁', '35–47 · il lavoro principale, gli studenti lavorano da soli',
      'La moneta gira. Tutti fanno 4 fotogrammi: la moneta → stretta → il bordo → stretta. 🟢 copia le sagome pixel per pixel dallo schema. 🟡 le disegna solo con le larghezze. 🔴 fa 6 fotogrammi, e il riflesso si sposta con la rotazione. <strong>Larghezze della rotazione:</strong> 🟢 e 🟡 la tua moneta → 8 → 2 → 8 pixel di larghezza, l’altezza resta uguale. 🔴 la tua moneta → 10 → 6 → 2 → 6 → 10. Il fotogramma 4 è una copia del fotogramma 2.',
      'verso il minuto 40, premi Play con lo studente: “L’altezza resta uguale? La luce è ancora in alto a sinistra?”',
      [['Non trova come copiare un fotogramma','Il pulsante Duplicate frame sotto la tela, accanto ai fotogrammi.'],['Non riesce a spostare un fotogramma alla fine','Trascinarlo nella striscia dei fotogrammi. Non si trascina? Duplicare il fotogramma 2 quando il fotogramma 3 è pronto: la copia va dopo.'],['La moneta salta su o giù quando parte','L’altezza è cambiata in un fotogramma. Confrontare le righe in alto e in basso con il fotogramma 1.'],['Sembra che la moneta si assottigli, non che giri','Tenere l’ombra sul lato destro in ogni fotogramma. Nel fotogramma del bordo, una linea d’oro con un lato scuro.'],['🟢 copiare lo schema richiede troppo tempo','I fotogrammi 1 e 2 si vedono già come una rotazione. Finire il fotogramma 2, poi la scheda 8.']],
      '🟢 e 🟡 4 fotogrammi con la stessa altezza, il loop non ha salti. 🔴 6 fotogrammi, il riflesso è sul lato illuminato della moneta in ogni fotogramma. Con poco tempo: bastano 2 fotogrammi.',
      'All’orario che hai dato, lo studente finisce il fotogramma 2 e passa alla scheda 8. Solo un fotogramma? Lo studente pubblica un PNG nella scheda 9.') +
    banner(H) +
    `<h1>Dai vita alla tua moneta 🏁</h1><p class="lead-line">⏱ 12 minuti · 🎨 Percorso pixel: 6 di 8</p><p>La tua moneta gira: <strong>stretta, bordo, stretta</strong>. L’altezza resta uguale.</p>
     <h2>Scegli il tuo livello</h2>` +
    choice([['🟢 Copia lo schema','Copia ogni fotogramma dallo schema, pixel per pixel. Poi coloralo come la tua moneta.'],['🟡 Solo le larghezze','Non guardare lo schema. Il fotogramma 2 è largo 8 pixel, il fotogramma 3 è largo 2. Trova la forma da solo.'],['🔴 Rotazione in 6 fotogrammi','Larghezze: la tua moneta → 10 → 6 → 2 → 6 → 10 pixel. Il riflesso si sposta con la rotazione.']]) +
    `<img class="center-img" src="${M('e616b4f1-6629-41d0-ab21-e60c275a874e.png')}" alt="Schema della rotazione">
     <h2>1. Duplica il fotogramma</h2>` + media(M('9a08c77d-6673-48c9-b985-0fffd72c6af7.png'), '<p>Clicca su <strong>Duplicate frame</strong> (duplica fotogramma). Ora hai il fotogramma 2.</p>') +
    `<h2>2. Fotogramma 2: la moneta stretta</h2><p>Cancella i lati. Disegna il contorno <strong>largo 8 pixel</strong>, con la stessa altezza. Ombra a destra, luce in alto a sinistra.</p><p>⏰ È arrivato l’orario che ti ha dato il tuo tutor? Finisci il fotogramma 2, poi passa alla scheda 8.</p>
     <h2>3. Fotogramma 3: il bordo</h2><p>Duplica il fotogramma 2. Rendilo <strong>largo 2 pixel</strong>: una linea d’oro con il lato destro scuro.</p>
     <h2>4. Fotogramma 4 e play</h2><p>Duplica il fotogramma 2 e trascina la copia alla fine. Clicca su <strong>Play</strong> (riproduci) e regola la velocità.</p>` +
    purple('⏳ <strong>Hai finito prima?</strong> Prova il livello successivo o disegna un cristallo scintillante.') +
    `<img class="center-img" src="${M('8c4d1ccc-8a8d-435d-bc5a-696112734647.gif')}" alt="" style="max-width:120px;image-rendering:pixelated">` +
    stuck('<p><strong>Non trovo Duplicate frame.</strong> Guarda sotto la tela, accanto ai fotogrammi.</p><p><strong>La moneta salta su o giù.</strong> L’altezza è cambiata in un fotogramma. Confronta le righe in alto e in basso con il fotogramma 1.</p><p><strong>Sembra che si assottigli, non che giri.</strong> Tieni l’ombra sul lato destro in ogni fotogramma.</p>')
  },

  /* ---------- 8 ---------- */
  { title:'Controlla la tua animazione ✅', html:
    cn('Controlla la tua animazione', '47–50 · gli studenti lavorano da soli',
      'Lo studente fa partire l’animazione e la controlla con la lista. Se serve, sistema una cosa.',
      '“Quale punto è stato il più difficile da spuntare?”',
      [['La moneta salta nel loop','L’altezza è cambiata in un fotogramma. Confrontare le righe in alto e in basso con il fotogramma 1.'],['C’è solo un fotogramma','Va bene, il tempo è poco. Scheda 9: pubblicare un PNG.']],
      'Tutti i punti sono spuntati, oppure lo studente sa quale no e perché.',
      'Un Play e la lista. Si corregge solo se la moneta salta su o giù.') +
    banner(H) +
    `<h1>Controlla la tua animazione ✅</h1><p class="lead-line">⏱ 3 minuti · 🎨 Percorso pixel: 7 di 8</p>` +
    media(M('f3a19d95-0878-4094-9a4b-093186042076.gif'), '<p>Clicca su <strong>Play</strong>. Guardala 3 volte e spunta ciò che è vero.</p>', 'narrow') +
    checklist(['Si vede chiaramente che è una moneta d’oro','L’altezza è la stessa in ogni fotogramma','L’ombra è a destra in ogni fotogramma','La velocità sembra giusta','Il loop non ha salti improvvisi']) +
    stuck('<p><strong>La moneta salta su o giù.</strong> Confronta le righe in alto e in basso di ogni fotogramma con il fotogramma 1 e sistemale.</p><p><strong>Ho solo un fotogramma.</strong> Va bene. Nella scheda 9, salva e pubblica un PNG.</p>')
  },

  /* ---------- 9 ---------- */
  { title:'Salva e pubblica 💾', html:
    cn('Salva e pubblica', '50–55 · gli studenti lavorano da soli',
      'Lo studente salva la GIF sul computer, pubblica la moneta su Sparks (va bene privata) e incolla qui il link. <strong>Perché il file:</strong> un disegno di Pixel Studio pubblicato non si riapre più nello Studio. Per modificarlo in seguito, lo studente importa il file salvato in una nuova tela.',
      'apri il link che ha incollato lo studente.',
      [['Non trova la GIF sul computer','La cartella Download (Downloads). L’ha già pubblicata? Aprire la moneta su Sparks e scaricarla dalla sua pagina.'],['Non sa quale pubblico scegliere','Private (privato) va bene. Tu la vedi comunque.'],['C’è solo un fotogramma','Salvare un PNG invece di una GIF, poi pubblicare.'],['Pixel Studio non si è mai aperto','Lo studente carica una foto della moneta su carta.']],
      'Il link apre la moneta su Sparks. La GIF (o il PNG) è sul computer: chiedi allo studente di mostrarti il file.',
      'La pubblicazione non si taglia mai. Se il tempo finisce, si completa durante la presentazione, scheda 10.') +
    banner(H2) +
    `<h1>Salva e pubblica 💾</h1><p class="lead-line">⏱ 5 minuti · 🎨 Percorso pixel: 8 di 8</p>
     <h2>1. Salva la GIF sul tuo computer</h2>` +
    media(M('993b55f8-6f64-410d-a5c9-28b5825a09fd.png'), '<p>Clicca sul pulsante di download in alto. Scegli <strong>GIF</strong> e salvala in <strong>Download</strong> (Downloads). Solo un fotogramma? Scegli <strong>PNG</strong>.</p>') +
    `<p>Conserva questo file: una moneta pubblicata non si riapre più nello Studio.</p><h2>2. Pubblica su Sparks</h2>` +
    media(M('abaf9cc9-5940-4631-b366-3621d12e3c6e.png'), '<p>Clicca su <strong>Publish</strong> (pubblica) in alto a destra. Scrivi una frase sulla tua moneta. <strong>Private</strong> (privato) va bene. Clicca su <strong>Publish</strong>.</p>') +
    `<h2>3. Incolla il link della tua moneta</h2><p>Apri la tua moneta su Sparks. Copia l’indirizzo dal browser.</p>` +
    input('Incolla il link della tua moneta su Sparks') + `<p>Clicca su <strong>Submit</strong> (invia)!</p><p>🖍 <strong>Oggi niente Pixel Studio?</strong> Carica invece una foto della tua moneta su carta.</p>` + fileBox() +
    stuck('<p><strong>Non trovo la mia GIF.</strong> Cerca in <strong>Download</strong>. L’hai già pubblicata? Apri la tua moneta su Sparks e scaricala dalla sua pagina.</p><p><strong>Quale pubblico scelgo?</strong> Scegli <strong>Private</strong>. Il tuo tutor la vede lo stesso.</p>')
  },

  /* ---------- 10 ---------- */
  { title:'Monete e la prossima volta 🪙', html:
    tnotes(`<h2>Scheda “Monete e la prossima volta”</h2><p><strong>⏱ 55–60 · chiusura, con te</strong></p>${ol(['<strong>55–57 · La presentazione.</strong> Guarda la moneta insieme allo studente. Feedback: nome + cosa ha funzionato + un consiglio. “Alex, il tuo simbolo del fulmine si vede bene anche da piccolo. Consiglio: rendi l’ombra di una tonalità più scura.” Non confrontare gli studenti.','<strong>57–58 · Le monete.</strong> Chiedi quante monete ha lo studente.','<strong>58–59 · Riflessione.</strong> “Quale passaggio ti è venuto meglio? Cosa cambieresti nel tuo prossimo elemento per un gioco?”','<strong>59–60 · I compiti e la prossima volta</strong>, una frase ciascuno.'])}<p><strong>Successo:</strong> la moneta si capisce, gira, il lavoro è pubblicato e il file è salvato.</p>`) +
    banner(H2) +
    `<h1>Monete e la prossima volta 🪙</h1><p>Mostra la tua moneta al tuo tutor.</p><h2>Prendi una moneta per ogni passaggio che hai fatto</h2>` +
    checklist(['🪙 Ho creato una tela 16 × 16','🪙 Ho disegnato un contorno a gradini','🪙 Ho aggiunto l’oro, un simbolo, un’ombra e un riflesso','🪙 La mia moneta gira','🪙 Ho salvato e pubblicato la mia moneta']) +
    media(M('76f8f901-e3eb-4530-85ca-9bcf13cc0ab3.gif'), '<p>💬 Racconta al tuo tutor: quale passaggio ti è venuto meglio?</p>', 'narrow') +
    `<h2>🚀 E adesso?</h2>` + cols(['<h3>🔭 La prossima volta</h3>Il tuo eroe in stile anime su una tela 64 × 64.', '<h3>⚡ Compiti</h3>Una nuvola o un cespuglio per il tuo gioco. Circa 20 minuti.'])
  },

  /* ---------- 11 ---------- */
  { title:'Compiti: un elemento dello sfondo ⛅', html:
    tnotes(`<h2>Scheda “Compiti”</h2><p><strong>🎯</strong> Una nuvola o un cespuglio 32×32 per il runner, con i passaggi della lezione: contorno, riempimento, ombra, riflesso, luce dall’alto a sinistra. Pubblicato su Sparks (va bene privato), PNG salvato sul computer.</p><p><strong>Controllo:</strong> il link si apre. La sagoma si riconosce senza scritta. Almeno una tonalità scura e una chiara, luce dall’alto a sinistra. 🟡 entrambi gli oggetti. 🔴 una GIF di 2 fotogrammi.</p><p><strong>Feedback:</strong> nome + cosa ha funzionato + un consiglio.</p>`) +
    banner(H2) +
    `<h1>Compiti: un elemento dello sfondo ⛅</h1><p>Crea una piccola parte del mondo del tuo gioco, non uno sfondo intero.</p>` +
    media(M('e2c57e0a-1318-4cc7-b547-f3c5eac1b09f.jpg'), '<p>Una nuvola o un cespuglio, su una tela <strong>32 × 32</strong>. Usa gli stessi passaggi della moneta: contorno, riempimento, ombra, riflesso. Luce dall’alto a sinistra!</p>') +
    `<h2>1. Scegli il tuo livello</h2>` +
    choice([['🟢 Un oggetto','Una nuvola o un cespuglio.'],['🟡 Due oggetti','Una nuvola e un cespuglio, con lo stesso colore del contorno e la stessa luce.'],['🔴 Si muove','Aggiungi un secondo fotogramma: il cespuglio si muove nel vento, o la nuvola si sposta di 1 pixel. Salvalo come GIF.']]) +
    `<h2>2. Salva e pubblica</h2><p>Salva un <strong>PNG</strong> sul tuo computer (una GIF per 🔴). Poi clicca su <strong>Publish</strong> su Sparks: <strong>Private</strong> va bene.</p>
     <h2>3. Incolla il link</h2>` + input('Incolla il link del tuo lavoro su Sparks') + `<p>Clicca su <strong>Submit</strong>!</p>
     <h2>✅ Controlla il tuo lavoro</h2>` + checklist(['La forma si riconosce senza una scritta','Ha una tonalità scura e una tonalità chiara','La luce arriva dall’alto a sinistra','Il file è salvato sul mio computer'])
  }
  ];
};

/* =========================================================
   GUIDED TOUR STEPS
   Translate title, text and btn. Keep target / accept / read / side / wide / next / last as they are.
   ========================================================= */
CONTENT.guide = [
  { title:'Benvenuto in aula', next:true,
    text:'Questa è <b>Classroom</b>, dalla tua vista di tutor. Sofia è entrata in una lezione con il <b>nuovo formato</b>.<br><br>Tutto quello che ti serve per tenere la lezione si trova <b>dentro le schede della lezione</b>. Apriamole.<br><br><small>Usa <b>← Indietro</b> e <b>Avanti →</b> per muoverti nella guida in qualsiasi momento.</small>' },
  { title:'Apri i materiali della lezione', target:'.tb-group', accept:['openTasks','toggleDropdown'],
    text:'I materiali della lezione sono in <b>Compiti</b>. Clicca su <b>Compiti</b>.' },
  { title:'Scegli la prima scheda', target:'#dd-0', accept:['pickActivity:0'],
    text:'Questo è l’elenco delle schede della lezione, in ordine: 10 schede e i compiti.<br><br>Clicca sulla <b>prima scheda</b>.' },
  { title:'Due viste della stessa scheda', next:true, wide:true,
    text:'Prima di continuare: tu e Sofia siete sulla stessa scheda, ma non vedete la stessa cosa.' +
      `<div class="views">
        <div class="view"><div class="vh">👩‍🏫 Cosa vedi <b>tu</b></div>
          <div class="mock"><div class="m-tn">Teacher notes<small>solo per te</small></div><div class="mk-c">Contenuto della scheda</div></div></div>
        <div class="view"><div class="vh">👧 Cosa vede <b>Sofia</b></div>
          <div class="mock"><div class="mk-c">Contenuto della scheda</div></div></div>
      </div>` +
      '<ul class="c-list"><li>I riquadri con il <b>bordo arancione tratteggiato</b> sono le <b>Teacher notes</b> (note per il tutor). In questo corso si trovano <b>in cima</b> a ogni scheda.</li><li>Le vedi solo tu. Sofia vede solo il contenuto della scheda.</li><li>Ogni scheda ha le sue note: leggile prima della lezione.</li></ul>' },
  { title:'Le note per tutta la lezione', target:'#taskScroll', side:true, read:{ scope:'#tn-first' },
    text:'La prima scheda inizia con le note per <b>tutta la lezione</b>: come si svolge, il <b>risultato principale 🏁</b> e cinque sezioni: il <b>percorso della lezione</b> con i minuti, cosa fare se hai <b>poco tempo</b>, cosa fa uno studente <b>mentre aspetta</b>, cosa controllare <b>prima della lezione</b> e cosa fare <b>se la tecnologia non funziona</b>.<br><br><b>Apri tutte le sezioni</b> e <b>scorri fino alla fine delle note</b>.' },
  { title:'L’apertura e cosa vede Sofia', target:'#taskScroll', side:true, read:{},
    text:'Poi vengono le note di <b>questa scheda</b>: l’apertura, passo dopo passo: audio e video, l’obiettivo, l’orario per le ultime schede e l’accesso a Sparks.<br><br>Sotto c’è la scheda come la vede <b>Sofia</b>. Scorri <b>tutta la scheda</b>.' },
  { title:'Lead the group', target:'#leadToggle', accept:['toggleLead'],
    text:'Ora attiva <b>Lead the group</b>. Questo interruttore ce l’hai solo tu.' +
      `<div class="lead-demo">
        <div><span class="ld-sw"></span><b>OFF</b> — tu passi a un’altra scheda, e Sofia resta dov’era.</div>
        <div><span class="ld-sw on"></span><b>ON</b> — ogni scheda che apri e ogni scorrimento che fai, Sofia li vede nello stesso momento.</div>
      </div>` +
      'Clicca sull’interruttore.' },
  { title:'Sofia ti sta seguendo', target:'.vt.student', next:true,
    text:'<b>Lead the group</b> è attivo ✅ Ora sull’immagine di Sofia c’è scritto <b>Following the teacher</b> (segue il tutor).<br><br>Usalo ogni volta che guardate una scheda insieme, così Sofia vede sempre la tua stessa scheda.' },
  { title:'Scheda successiva', target:'#btnNext', accept:['nextTask'],
    text:'La freccia che punta a destra ti porta alla <b>scheda successiva</b>. Cliccala.' },
  { title:'Note in ogni scheda', target:'#taskScroll', side:true, read:{},
    text:'Le note di ogni scheda hanno la stessa struttura:<ul class="c-list"><li>⏱ il <b>tempo</b> della scheda,</li><li>🎯 il suo <b>obiettivo</b>,</li><li>👀 una <b>domanda di controllo</b> da fare,</li><li>e tre sezioni: <b>Se uno studente chiede aiuto</b> · <b>Come capire che ha funzionato</b> · <b>Se uno studente è indietro</b>.</li></ul>Leggi la scheda fino alla fine.' },
  { title:'Vai avanti', target:'#btnNext', accept:['nextTask'],
    text:'Clicca su <b>Next task</b> (attività successiva) per passare alla scheda successiva.' },
  { title:'Un’attività interattiva', target:'#taskScroll', side:true, read:{},
    text:'Questa scheda ha un’attività interattiva: <b>mettere in ordine i passaggi</b>. Le attività come questa — test, ordinare, abbinare, trascinare — <b>salvano il risultato automaticamente</b> sulla piattaforma di Sofia.<br><br>Ricorda: Sofia deve farle sulla <b>sua</b> piattaforma. Scorri fino alla fine della scheda.' },
  { title:'Salta a qualsiasi scheda', target:'#btnList', accept:['toggleDropdown'],
    text:'Puoi saltare direttamente a qualsiasi scheda. Clicca sull’<b>icona dell’elenco</b> accanto a Compiti.' },
  { title:'Apri “Salva e pubblica”', target:'#dd-8', accept:['pickActivity:8'],
    text:'Clicca su <b>“Salva e pubblica”</b>, la scheda 9.' },
  { title:'Pubblicare, incollare il link, Submit', target:'#taskScroll', side:true, read:{}, last:true, btn:'Completa la Parte 1 ✓',
    text:'Qui Sofia salva il suo lavoro, lo pubblica su Sparks e incolla il link.<br><br>Un <b>campo link richiede Submit</b>: se Sofia non ci clicca, il link non ti arriva mai. Pubblicare su Sparks e incollare il link sono <b>due passaggi diversi</b>: ricordale entrambi.<br><br>Scorri fino alla fine della scheda per completare la Parte 1.' }
];

/* =========================================================
   FINISH SCREEN
   ========================================================= */
CONTENT.finish = {
  kicker: 'Parte 1 completata',
  title: '🎓 Ecco una lezione nel nuovo formato in Classroom',
  intro: 'Hai visto come appare una lezione nel nuovo formato dalla vista del tutor:',
  steps: [
    'La lezione è una serie di <b>schede</b> in <b>Compiti</b>.',
    'Le <b>Teacher notes</b> sono dentro ogni scheda e le vedi solo <b>tu</b>. La prima scheda ha le note per tutta la lezione.',
    'Le note di ogni scheda: ⏱ tempo, 🎯 obiettivo, 👀 una domanda di controllo, e cosa fare se uno studente ha bisogno di aiuto o è indietro.',
    '<b>Lead the group</b> fa sì che gli studenti seguano la scheda che apri.',
    'Le attività interattive si salvano da sole; <b>link e file richiedono Submit</b>.'
  ],
  tip: '<b>Parte 2:</b> due situazioni dal vivo. Sofia ti chiederà aiuto: hai <b>30 secondi</b> per risolverne ognuna.',
  explore: 'Esplora liberamente l’aula →'
};
