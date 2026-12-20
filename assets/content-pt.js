/* =====================================================================
   THE LESSON IN THE BO — TRAINING CONTENT (Português do Brasil)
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
  lang: "pt",
  title: "Ensinar com a aula no BO",
  chip: "Treinamento para tutores · Novo formato de aula",
  footer: "kodland · Ensinar com a aula no BO",
  passPct: 80,
  // Web App URL (Google Apps Script) of the IH surveys Google Sheet (one tab per training + survey).
  // Same URL in every language. Empty = the answers only go to the LMS (postMessage event "survey").
  surveyUrl: "https://script.google.com/macros/s/AKfycbyqcgAH0k4lQ93-Ilt4N1FZfYffj_ubiLuj0S_3eNAGYh-VuoHjmt-7tX3Px_k9xgE-/exec",

  ui: {
    stepOf: "Etapa {n} de {total}",
    nextUp: "A seguir",
    finish: "Concluir o treinamento",
    back: "← Voltar",
    next: "Continuar →",
    start: "Vamos começar →",
    welcome: "Boas-vindas",
    done: "Concluído",
    keyTakeaway: "Ponto-chave:",
    howTitle: "Todas as etapas funcionam do mesmo jeito",
    outcomesTitle: "Ao final deste treinamento, você vai conseguir:",
    secs: {
      exp: ["💡", "Explicação", "O que você precisa saber"],
      ex:  ["👀", "Exemplo", "Veja na aula real"],
      you: ["✍️", "Sua vez", "Experimente você mesmo"]
    },
    viewTutor: "👩‍🏫 O que você vê",
    viewStudent: "🧒 O que o aluno vê",
    tagStudent: "🧒 Visão do aluno",
    tagNotes: "👩‍🏫 Teacher notes",
    tagTutor: "👩‍🏫 Visão do tutor",
    realCard: "Card real:",
    cardOf: "{course} · Aula {lesson} · card {n}.",
    lookHere: "👀 Olhe aqui",
    quizRight: "✅ Correto! ",
    quizWrong: "❌ Incorreto. Revise o conteúdo acima e tente de novo.",
    wrongMark: "❌ Incorreto",
    checkAnswers: "Verificar minhas respostas",
    answered: "{n}/{total} respondidas",
    retry: "↺ Tentar de novo",
    checkPass: "✅ {right}/{total} corretas. Muito bem!",
    checkFail: "❌ {right}/{total} corretas. Você precisa de {pct}%. Dê mais uma olhada no conteúdo acima e tente de novo.",
    checkLocked: "🔒 Primeiro encontre o material da aula no BO.",
    surveyTag: "Sua opinião · não há resposta errada",
    lockRule: "Cada etapa se abre quando você resolve o “Sua vez” da etapa anterior.",
    lockedNext: "Resolva o “Sua vez” para abrir a próxima etapa.",
    lockedStep: "🔒 Esta etapa se abre quando você resolve o “Sua vez” da etapa anterior.",
    startLocked: "Responda à pesquisa acima para começar o treinamento.",
    simOpen: "▶ Abrir o simulador",
    simReopen: "↺ Abrir o simulador de novo",
    simDone: "✅ Simulador concluído",
    simTodo: "○ Simulador pendente",
    winTodo: "O simulador está aberto. Quando você terminar, uma mensagem aparece aqui.",
    winDone: "✅ Pronto! Feche esta janela com ✕ Fechar e continue no treinamento.",
    zoom: "Zoom",
    surveyMulti: "Escolha todas as opções que se aplicam.",
    surveyWrite: "Escreva aqui…",
    surveyOptional: "opcional",
    surveySend: "Enviar minhas respostas",
    surveyMissing: "Responda a todas as perguntas que não são opcionais.",
    surveyThanks: "✅ <b>Obrigado!</b> Suas respostas foram enviadas.",
    finalTitle: "Você concluiu o treinamento! 🎉",
    finalText: "<b>Próxima etapa: complete o DST.</b> Volte para a <b>plataforma LMS</b> e responda o DST, o teste final deste treinamento.",
    close: "Fechar",
    menu: "Menu",
    menuHide: "Ocultar o menu: o conteúdo usa a tela inteira",
    menuShow: "Mostrar o menu",
    reviewMode: "Modo revisão",
    reviewTip: "Todos os passos estão abertos e todas as verificações já estão concluídas com as respostas certas, para você revisar o conteúdo livremente. Nada é salvo nem enviado ao LMS.",
    videoOpen: "Abrir em uma nova aba ↗",
    devLink: "🛠 Desenvolvedor",
    devAll: "Marcar tudo como concluído",
    // Shown above every video in the translated versions only (the videos are in English).
    // Say which language to choose: the language of this file.
    subsTip: "<b>O vídeo está em inglês.</b> Ative as legendas automáticas: clique em <b>CC</b> (ou em ⚙️ → Legendas → Traduzir automaticamente) e escolha <b>Português</b>.",
    // Start survey: who you are (goes with your answers to the results sheet)
    emailLabel: "Seu e-mail corporativo da Kodland",
    emailPlaceholder: "nome.sobrenome@kodland.org",
    emailError: "Escreva seu e-mail corporativo da Kodland (ele termina em @kodland…).",
    regionLabel: "Sua região",
    regionPlaceholder: "Escolha sua região…",
    regionError: "Escolha sua região.",
    // [id (do NOT translate), visible name]
    regions: [["brazil", "Brasil"], ["latam", "LATAM (incl. Espanha)"], ["mena", "MENA"], ["italy", "Itália"], ["poland", "Polônia"], ["uk", "Reino Unido"], ["usa", "EUA"], ["indonesia", "Indonésia"], ["gcc", "GCC"], ["cis", "CEI"]]
  },

  intro: {
    kicker: "Treinamento para tutores",
    title: "Ensinar com a aula no BO",
    lead: "Boas-vindas! Os cursos no novo formato funcionam um pouco diferente: não há manual na Wiki nem apresentação, porque a aula inteira fica no BO. Em cerca de 75 minutos, vamos mostrar onde encontrá-la, como prepará-la, como conduzi-la no Classroom, como seus alunos aprendem neste formato e como eles criam no Kodland Sparks. E você vai praticar tudo isso, passo a passo.",
    meta: ["⏱ Cerca de 75 min", "10 etapas", "Prática no BO, no Sparks e no Classroom", "Verificações curtas dos módulos", "2 pesquisas curtas"],
    outcomes: [
      "Encontrar e preparar qualquer aula no BO, com as Teacher notes como seu guia",
      "Conduzir a sua turma no Classroom sem slides e garantir que todo projeto seja entregue",
      "Ensinar de um jeito que seus alunos explorem, criem os próprios projetos e os compartilhem no Kodland Sparks"
    ],
    // Pop-up when the tutor clicks "Let’s start" (before step 1)
    warn: { title: "Antes de começar",
      html: "Faça cada verificação e cada tarefa prática com atenção. Se as tarefas não forem concluídas corretamente, você vai precisar <b>refazer o treinamento</b>.",
      btn: "Vamos lá!" }
  },

  /* The start survey (Welcome page): "Let’s start" opens when it is sent */
  surveys: {
    start: { id: "start", identity: true, e: "👋", title: "Antes de começar: um check-in rápido",
      intro: "Seu e-mail e três perguntas curtas. Não há respostas certas ou erradas: elas só nos ajudam a apoiar você melhor.",
      questions: [
        { id: "feeling", type: "choice", q: "Como você se sente agora em relação a ensinar com o novo formato de aula?",
          o: ["😟 Preocupado(a)", "😐 Inseguro(a)", "🙂 Tranquilo(a)", "🤩 Animado(a)"] },
        { id: "formats", type: "multi", q: "Em quais formatos você já deu aulas?",
          o: ["📚 Tradicional (Wiki + apresentações)", "👥 Paralelo", "🧩 Novo modelo (instruções na plataforma)"] },
        { id: "confidence", type: "scale", q: "Quão confiante você se sente para ensinar com os novos modelos?",
          low: "Nada", high: "Totalmente" }
      ]}
  },

  steps: [
    /* ================= 1 ================= */
    { id: "bo", t: "Da Wiki para o BO", k: "5 min",
      bridge: "Vamos começar pela maior mudança: onde a aula fica agora, e por quê.",
      exp: [
        { t: "html", html: "<p>Até agora, a sua aula ficava dividida em vários lugares: o <b>manual na Wiki</b>, para você, e no BO a <b>apresentação</b> que você compartilhava na tela, os materiais do curso e as instruções para os alunos. No novo formato, não há manual na Wiki nem apresentação, e isso é de propósito: não está faltando nada.</p>" },
        { t: "ba", before: ["Antes", ["Antes, você encontrava tudo no BO, mas ele mandava você para lugares diferentes: as instruções para dar a aula levavam você para a <b>Wiki</b>, e a apresentação com a teoria levava você para o <b>Google Slides</b>", "Você compartilhava a tela e seus alunos assistiam", "Para que as atividades aparecessem como concluídas, você precisava pedir aos seus alunos que clicassem em <b>Submit</b>"], "media/With_Wiki.png"],
                   now: ["Agora", ["Todo o conteúdo da aula está dentro dos <b>Assignments</b>. Sem apresentação, sem manuais na Wiki", "No lugar da Wiki, agora você tem as <b>Teacher notes</b> dentro dos Assignments, e só você as vê", "No lugar do Google Slides, agora você usa um botão, o <b>Lead the group</b> (você vai ver como ele funciona mais adiante): seus alunos veem os seus cards e acompanham a aula", "As respostas dos testes ficam <b>salvas e são corrigidas automaticamente</b>. Só um link ou um arquivo de projeto precisa do botão <b>Submit</b>"], "media/With_BO.png"] },
        { t: "html", html: "<p><b>Por que isso é uma boa notícia para você</b></p><ul><li><b>Tudo em um só lugar.</b> Seu guia fica bem ao lado da atividade de que ele fala.</li><li><b>Seus alunos fazem, não só assistem.</b> Todos trabalham no card, então a aula é prática desde o primeiro minuto.</li><li><b>O trabalho deles conta.</b> O que os alunos fazem nos cards fica salvo nas atividades de aula e na lição de casa.</li><li><b>Sempre atualizado.</b> Quando a equipe do curso melhora um card, você vê a nova versão na hora.</li></ul>" }
      ],
      ex: [
        { t: "callout", kind: "tip", e: "👆", html: "Experimente no exemplo: clique em <b>👩‍🏫 O que você vê</b> e em <b>🧒 O que o aluno vê</b>, e compare como <b>você</b> vê o card e como o seu <b>aluno</b> o vê no Classroom." },
        { t: "bocard", task: 4, mode: "both", cap: "Um card, duas visões: você vê as Teacher notes em cima, seu aluno vê só a atividade." }
      ],
      you: [
        { t: "check", id: "wiki", title: "Verificação do módulo: da Wiki para o BO",
          intro: "Três perguntas rápidas. Responda a todas e depois verifique. Você precisa de {pct}%.",
          fail: "❌ {right}/{total} corretas. Dê mais uma olhada na explicação acima e tente de novo.",
          questions: [
            { q: "Você está preparando uma aula no novo formato e não encontra o manual da Wiki nem a apresentação. O que está acontecendo?",
              o: ["Eles se perderam, então você deve escrever ao suporte",
                  "Eles não existem: o seu guia está na aula do BO",
                  "Você deve usar o manual de um curso parecido"],
              a: 1 },
            { q: "Não há mais slides. Como seus alunos acompanham a aula?",
              o: ["Você compartilha a página do BO na sua tela",
                  "Com o Lead the group, eles veem os seus cards",
                  "Cada aluno lê a Wiki do curso por conta própria"],
              a: 1 },
            { q: "Um aluno responde às perguntas de teste de um card. O que mais ele precisa fazer para que contem?",
              o: ["Nada: as respostas dos testes são salvas e corrigidas sozinhas",
                  "Clicar em Submit embaixo do teste, senão as respostas se perdem",
                  "Enviar a você um print das respostas no chat da turma"],
              a: 0 }
          ]}
      ],
      key: "Sem Wiki, sem slides: a aula <b>são</b> os cards no BO, e seu guia está <b>dentro</b> deles." },

    /* ================= 2 ================= */
    { id: "find", t: "Prepare-se para a aula", k: "6 min",
      bridge: "Então, onde está o manual para preparar a aula? Boa notícia: você não precisa mais de um.",
      exp: [
        { t: "html", html: "<p class=\"bigq\">❓ Então, como preparo a aula sem um manual?</p><p>É fácil: o conteúdo de <b>todas as aulas está no BO</b>. Este vídeo curto mostra como encontrá-lo:</p>" },
        { t: "callout", kind: "tip", e: "📝", html: "O vídeo usa o curso <b>Pixel Art</b> como exemplo. Você encontra a aula <b>do mesmo jeito em todo curso no novo formato</b>, mas as notas podem estar organizadas de um jeito um pouco diferente de um curso para outro: o número de toggles, por exemplo, nem sempre é o mesmo." },
        { t: "video", src: "https://drive.google.com/file/d/15FygE2GD1DvcpDvNTQdJsFP9LQry-q15/preview",
          title: "Como encontrar o material da aula no BO",
          list: ["Abra no BO o curso da sua turma.",
                 "Abra a aula: os cards dela <b>são</b> a aula.",
                 "Comece pelo card 1: ele tem as notas da aula inteira. No exemplo, você vê o resultado principal, o roteiro da aula, “Pouco tempo” e “Se a tecnologia falhar”; o seu curso pode organizá-las de um jeito um pouco diferente."] },
        { t: "callout", kind: "tip", e: "🎬", html: "<b>Alguns cursos também têm um vídeo nas Teacher notes</b> que explica a aula. Nem todo curso no novo formato tem um: se a sua aula tiver, assista a ele quando for se preparar. É o jeito mais rápido de entender a aula antes de passar pelos cards." },
        { t: "callout", kind: "warn", e: "⚠️", html: "Sempre abra o curso da <b>sua</b> turma, no idioma da sua turma." },
        { t: "callout", kind: "ok", e: "🧭", html: "<b>A seguir: sua vez.</b> Você vai praticar como encontrar as instruções de uma aula em diferentes cursos no novo formato. No caminho, você também vai conhecer os diferentes tipos de Teacher notes que um curso pode ter." }
      ],
      key: "O curso da sua turma → a aula → <b>primeiro o card 1</b> (e o vídeo da aula nas notas, se houver um), depois cada card." },

    /* ================= 3 ================= */
    { id: "practice", t: "Prática: encontre uma aula no BO", k: "10 min",
      bridge: "Sua vez! Desta vez sem guia: encontre sozinho o material de uma aula no BO.",
      exp: [
        { t: "html", html: "<p>Aqui você tem uma cópia do BO, exatamente como vai vê-lo no seu trabalho. Ela abre em uma janela dentro do treinamento, com três cursos no novo formato. Imagine que você acabou de receber uma turma nova: ela estuda <b>Vibe Coding</b>.</p><div class=\"goal\">🎯 Sua tarefa: encontre o material da <b>Lesson 1 de Vibe Coding</b> (o curso <b>[2328] Vibe Coding … [test]</b>, em inglês) e leia as Teacher notes dela.</div><ul><li>Use o que você viu no vídeo da etapa 2. Você consegue!</li><li>Quando você abrir o material certo, uma mensagem avisa.</li><li>Depois explore à vontade os outros dois cursos, <b>Code & Game lvl 1</b> e <b>Game Studio Camp</b> (ele tem um módulo de Pixel Art). Abra uma aula em cada um e compare as Teacher notes deles com as de Vibe Coding.</li><li>Feche a janela com <b>✕ Fechar</b> e responda à verificação do módulo.</li></ul>" }
      ],
      you: [
        { t: "boSim", flag: "boFound", msg: "bo-lesson-found", src: "bo-copy/index.html", e: "🗂️", badge: "O BO",
          title: "BO: encontre o material da aula",
          text: "Uma cópia do BO real. Encontre a Lesson 1 de Vibe Coding e leia as Teacher notes dela, depois explore os outros dois cursos: cerca de 10 minutos.",
          doneText: "✅ Você encontrou o material da aula", todoText: "○ Encontre o material da aula no BO",
          winTodo: "🎯 Encontre o material da Lesson 1 de Vibe Coding e leia as Teacher notes dela. Quando você encontrar, uma mensagem aparece.",
          winDone: "✅ Você encontrou! Leia as Teacher notes, explore os outros dois cursos, depois feche esta janela com ✕ Fechar e responda à verificação do módulo." },
        { t: "check", id: "bo", needs: "boFound", title: "Verificação do módulo: encontrar e preparar a aula",
          intro: "Cinco perguntas curtas sobre o que você encontrou no BO. Responda a todas e depois verifique. Você precisa de {pct}%.",
          fail: "❌ {right}/{total} corretas. Abra o BO de novo, olhe as notas dos três cursos e tente mais uma vez.",
          questions: [
            { survey: true, q: "Foi fácil encontrar o material da aula no BO?",
              o: ["Sim, encontrei na hora",
                  "Sim, depois de uma ou duas tentativas",
                  "Demorei um pouco para encontrar",
                  "Não, foi difícil de encontrar"] },
            { q: "Qual caminho leva você ao material de uma aula no BO?",
              o: ["A Wiki → o manual do curso → a página da aula",
                  "Courses → o curso → Assignments → a atividade",
                  "O chat da turma → o link enviado pelo coordenador",
                  "Meu perfil → Configurações → Downloads → o arquivo"],
              a: 1 },
            { q: "Como se chama o bloco onde você encontra o que fazer em cada card da aula?",
              o: ["Manual da aula",
                  "Teacher notes",
                  "Guia de estudo",
                  "Plano do curso"],
              a: 1 },
            { q: "Todos os cursos têm as mesmas Teacher notes?",
              o: ["Sim, todo curso usa as mesmas seções",
                  "Não, as seções mudam de curso para curso",
                  "Só os cursos da mesma faixa etária"],
              a: 1 },
            { q: "Em qual card você encontra o plano da aula inteira?",
              o: ["No card 1",
                  "No último card",
                  "No card da lição de casa",
                  "Em qualquer card"],
              a: 0 }
          ]}
      ],
      key: "Se você encontrou esta aula, consegue encontrar <b>qualquer</b> aula: Courses → o curso → Assignments → a atividade. Cada curso organiza as notas do seu jeito." },

    /* ================= 4 ================= */
    { id: "notes", t: "As notas de cada card", k: "5 min",
      bridge: "Depois do card 1, cada card tem as próprias notas curtas. Cada parte responde a uma pergunta que você vai ter no meio da aula.",
      exp: [
        { t: "html", html: "<p><b>Em todo curso</b>, as notas de um card respondem a três perguntas. Os nomes e o formato mudam de curso para curso:</p>" },
        { t: "qa", items: [
          ["⏱ Tempo", "“Fico 5 minutos aqui, ou 20?”"],
          ["🎯 Objetivo do card", "“O que meus alunos devem tirar deste card?”"],
          ["👩‍🏫 O que o professor deve fazer", "“O que eu faço neste card, passo a passo?”"]
        ]},
        { t: "html", html: "<p><b>Notas e dicas extras dependem do curso.</b> Alguns cursos acrescentam mais seções, com nomes e emojis próprios. Em Vibe Coding, por exemplo, você encontra estas (o seu curso pode ter outras, ou nenhuma):</p>" },
        { t: "qa", items: [
          ["🖥 Show first", "(Mostre primeiro) “O que eu mostro na minha tela antes de meus alunos fazerem?”"],
          ["❓ Check", "(Verificação) “O que eu pergunto para ver se entenderam?”"],
          ["🤝 Common problems", "(Problemas comuns) “Meu aluno está vendo este problema: o que eu faço?”"],
          ["🧯 Plan B", "(Plano B) “A ferramenta ou a IA não responde: como meu aluno continua trabalhando?”"]
        ]}
      ],
      ex: [
        { t: "bocard", task: 7, mode: "tutor", hl: ["🤝"], cap: "Leia as notas em cima (o tempo, o que você mostra primeiro, a verificação) e abra as seções. O card de exemplo está em inglês. No seu curso, as seções extras podem ser diferentes." }
      ],
      you: [
        { t: "check", id: "notes", title: "Verificação do módulo: as notas de cada card",
          intro: "Duas perguntas das suas aulas. Responda às duas e depois verifique. Você precisa de {pct}%.",
          fail: "❌ {right}/{total} corretas. Dê mais uma olhada na explicação acima e tente de novo.",
          questions: [
            { q: "Quais partes você encontra nas notas de um card em todo curso?",
              o: ["Tempo, objetivo do card e o que o professor deve fazer",
                  "Pergunta de acompanhamento, ajuda aos alunos e resultado",
                  "Só o tempo: o resto das notas fica na Wiki do curso",
                  "As respostas de todas as atividades do card do aluno"],
              a: 0 },
            { q: "As notas do seu curso não têm a seção “🤝 Common problems”. O que isso significa?",
              o: ["O card está com defeito: você avisa o suporte",
                  "Não há nada errado: as seções extras variam",
                  "Você passa a usar as notas de outro curso"],
              a: 1 }
          ]}
      ],
      key: "Todo card: <b>tempo, objetivo e o que você faz</b>. As dicas extras dependem do curso." },

    /* ================= 5 · Two types of activity ================= */
    { id: "submit", t: "Dois tipos de atividade", k: "6 min",
      bridge: "Antes de sair dos cards: o que seus alunos fazem neles precisa ficar salvo. Veja como funciona.",
      exp: [
        { t: "html", html: "<p>Os cards têm <b>dois tipos de atividade</b>, e cada um é salvo de um jeito diferente:</p>" },
        { t: "ba", before: ["✅ Salvo automaticamente", ["Testes: escolhas, ordenar, associar, arrastar e soltar, checklists", "Salvo e corrigido sozinho: o resultado aparece no canto superior direito", "<b>Sem botão Submit</b>"]],
                   now: ["📤 Precisa de Submit", ["Um <b>link</b> ou um <b>arquivo de projeto</b>", "O aluno clica no botão azul <b>Submit</b>, bem ao lado do campo", "<b>Sem Submit, nada fica salvo</b>, mesmo que o trabalho esteja feito na tela"]] },
        { t: "html", html: "<p>O projeto é o coração da aula, então garanta que <b>todos</b> os alunos o entreguem. E lembre-se: nas aulas em que seus alunos publicam um projeto no Kodland Sparks, publicar <b>não</b> é entregar. Eles colam o link no card e clicam em <b>Submit</b>.</p>" }
      ],
      ex: [
        { t: "html", html: "<p><b>1. A plataforma real.</b> Isto é o que seus alunos veem nos cards deles:</p>" },
        { t: "clips", items: [
          { src: "media/result_good_EM.mp4", tag: "✅ Salvo automaticamente", cls: "ok", cap: "Os cards no lugar certo se acendem. O resultado aparece no canto superior direito." },
          { src: "media/result_bad_EM.mp4", tag: "🔁 Corrigido sozinho", cls: "ok", cap: "Cada resposta é corrigida sozinha: o resultado se atualiza por conta própria, sem Submit." },
          { src: "media/send_bottom.mp4", tag: "📤 Precisa de Submit", cls: "ko", cap: "Um link ou um arquivo de projeto: só o botão ao lado do campo (<b>Submit</b> ou <b>Send</b>) o entrega: “Accepted”." }
        ]},
        { t: "html", html: "<p><b>2. Agora experimente você mesmo</b>, como aluno, em um card igual ao real:</p>" },
        { t: "acts" }
      ],
      sub: { ex: "Primeiro a plataforma real, depois experimente" },
      you: [
        { t: "check", id: "submit", title: "Verificação do módulo: dois tipos de atividade",
          intro: "Três situações das suas aulas. Responda a todas e depois verifique. Você precisa de {pct}%.",
          fail: "❌ {right}/{total} corretas. Experimente o card acima de novo e tente mais uma vez.",
          questions: [
            { q: "Todos os seus alunos colaram na tela o link do projeto, mas no dia seguinte o projeto de ninguém está lá. Por quê?",
              o: ["A atividade no card estava com defeito",
                  "Ninguém clicou em Submit para entregar",
                  "O tutor encerrou a aula cedo demais"],
              a: 1 },
            { q: "Qual destes precisa do botão Submit?",
              o: ["Um teste com quatro opções",
                  "Colocar passos em ordem",
                  "O link de um projeto"],
              a: 2 },
            { q: "Um aluno publicou o projeto. Ele está entregue?",
              o: ["Sim, publicar é o mesmo que entregar",
                  "Só se o projeto estiver visível para todos",
                  "Ainda não: o link vai no card, depois Submit"],
              a: 2 }
          ]}
      ],
      key: "Os testes se salvam sozinhos. Antes de encerrar, sempre pergunte: <b>“Todo mundo entregou o projeto?”</b>" },

    /* ================= 6 · In Classroom: Lead the group ================= */
    { id: "lead", t: "No Classroom: Lead the group", k: "6 min",
      bridge: "Você sabe onde está o material e como o trabalho dos seus alunos fica salvo. Agora vamos ver como a aula aparece no Classroom.",
      exp: [
        { t: "html", html: "<p class=\"bigq\">❓ Se todo o material está no BO, o que acontece no Classroom? Ainda uso apresentações?</p><p><b>Chega de slides.</b> A aula inteira está na aba <b>Assignments</b> do Classroom, com os cards, as explicações e as atividades.</p><p>E para que todos acompanhem você, como em uma apresentação, o Classroom tem um botão na barra: <b>Lead the group</b>. Sempre nesta ordem:</p><ol class=\"do\"><li><b>Primeiro</b>, abra a aba <b>Assignments</b> e abra um card.</li><li><b>Depois</b>, clique no botão <b>Lead the group</b> na barra do Classroom.</li><li>A partir daí, seus alunos veem <b>automaticamente</b> o que você tem aberto, e cada um trabalha na própria cópia. Você não precisa pedir que eles abram ou ativem nada.</li></ol><ul><li>Um aluno que entra atrasado cai no card que você deixou aberto.</li><li>Ao lado de cada nome, você vê quem está seguindo você e quem está trabalhando sozinho.</li><li>Um aluno pode clicar em <b>Work independently</b> e voltar com <b>Return</b>.</li><li>Seus alunos nunca veem as suas Teacher notes.</li></ul>" },
        { t: "callout", kind: "warn", e: "🎨", html: "<b>Dentro das ferramentas integradas, nada é copiado.</b> O Lead the group leva seus alunos para o card que você abre, mas o que você faz <b>dentro</b> de uma ferramenta, como o Studio integrado ou o Wordwall, não se repete na tela deles. E o contrário também: se seus alunos estão desenhando no Studio integrado e você navega com o Lead the group ativado, as suas ações podem atrapalhar o desenho deles. Enquanto eles criam, fique no card deles." }
      ],
      ex: [
        { t: "callout", kind: "tip", e: "🎬", html: "Olhe com atenção a ordem: <b>primeiro</b> a aba Assignments e um card, <b>depois</b> o botão <b>Lead the group</b> na barra do Classroom. Os alunos vão sozinhos para a mesma atividade, sem clicar em nada, no ritmo do tutor." },
        { t: "video", src: "https://drive.google.com/file/d/1zCH9K3m9L1ccSflLVLIPPdefhj_iVx0P/preview", title: "Lead the group na prática" }
      ],
      you: [
        { t: "check", id: "leadgrp", title: "Verificação do módulo: Lead the group",
          intro: "Quatro perguntas rápidas. Responda a todas e depois verifique. Você precisa de {pct}%.",
          fail: "❌ {right}/{total} corretas. Dê mais uma olhada na explicação e no vídeo e tente mais uma vez.",
          questions: [
            { q: "Você quer que todos sigam você. Em que ordem você faz isso?",
              o: ["Ativa o Lead the group, depois pede aos alunos que abram Assignments",
                  "Abre Assignments e um card, depois clica em Lead the group na barra",
                  "Compartilha a tela, depois envia a todos o link do card no chat"],
              a: 1 },
            { q: "O Lead the group está ativado. Você pede aos alunos que abram a aba Assignments?",
              o: ["Sim, senão eles não veem o card que você abre",
                  "Não, eles veem automaticamente o que você abriu",
                  "Só aos alunos que entraram atrasados na aula"],
              a: 1 },
            { q: "Com o Lead the group ativado, você desenha algo no Studio integrado. O que seus alunos veem?",
              o: ["O seu desenho aparece no Studio deles também",
                  "O card, mas as suas ações na ferramenta não se repetem",
                  "Nada: a tela deles fica em branco até você terminar"],
              a: 1 },
            { q: "O Lead the group está ativado e um aluno clica em “Work independently”. O que acontece?",
              o: ["Ele sai da aula e precisa entrar de novo",
                  "Ele trabalha sozinho e vê um botão “Return”",
                  "O trabalho dele deixa de ser salvo no card"],
              a: 1 }
          ]}
      ],
      key: "Sem slides: abra <b>Assignments</b> e um card, clique em <b>Lead the group</b> na barra do Classroom, e todos veem o que você abre." },

    /* ================= 7 · How your students learn ================= */
    { id: "learn", t: "Como seus alunos aprendem", k: "10 min",
      bridge: "Você sabe conduzir a aula. Agora a parte mais importante: <b>como</b> ensinar neste formato, para que seus alunos aprendam de verdade.",
      exp: [
        { t: "html", html: "<p>A plataforma é só metade. Neste formato, seus alunos não copiam o que você faz: eles <b>constroem o próprio projeto</b>, e você os guia por um ciclo que se repete em toda aula:</p>" },
        { t: "cycle", cls: "loop", items: [
          ["Objetivo", "O que vou fazer hoje?"],
          ["Primeira versão", "Algo que funcione, mesmo que seja simples."],
          ["Problema", "Algo quebra ou não fica do jeito certo."],
          ["Correção", "Eles descobrem o porquê e tentam uma solução."],
          ["Melhoria", "Eles deixam melhor, do jeito deles."],
          ["Apresentação", "Eles mostram o projeto e recebem feedback."],
          ["Reflexão", "O que eu fiz? O que eu aprendi?"]
        ]},
        { t: "qa", cols: 2, items: [
          ["🔍 Deixe que explorem primeiro", "Dê aos seus alunos a chance de experimentar e descobrir sozinhos. Não mostre logo como fazer e não dê a resposta “certa”."],
          ["🐞 Errar faz parte de aprender", "Quando algo quebra, não resolva por eles. Pergunte: <i>O que você está vendo? Por que você acha que isso acontece? O que vai tentar? Funcionou?</i>"],
          ["🎨 As escolhas são deles", "Cada projeto deve ser diferente. Não dite ideias: deixe cada aluno escolher o seu herói, a sua história, o seu estilo."],
          ["🪜 Mais ajuda no início, mais liberdade depois", "Acompanhe de perto no começo do curso e de cada tarefa, depois dê um passo atrás. Os alunos rápidos recebem uma tarefa extra ou uma versão mais difícil do projeto; para os que ficam para trás, uma pequena dica de cada vez, e o projeto reserva quando a aula tiver um."],
          ["💬 Feedback de três lados", "De <b>você</b> (nome + o que funcionou + uma dica), da <b>turma</b> (na apresentação, e com reações e avaliações no Sparks) e do <b>próprio aluno</b> (na reflexão)."],
          ["🤖 Use a IA do jeito inteligente", "Não deixe a IA de fora. Ensine a ordem: <b>tentar primeiro, depois perguntar à IA, depois decidir</b> o que aproveitar da resposta, e por quê."]
        ]},
        { t: "callout", kind: "tip", e: "🌟", html: "<b>Mostrar e publicar fazem diferença.</b> Quando os alunos mostram o projeto, recebem um bom feedback e publicam o trabalho, eles veem o resultado do próprio esforço e como os outros reagem a ele. É isso que os mantém motivados a continuar aprendendo." }
      ],
      ex: [
        { t: "video", src: "https://drive.google.com/file/d/19lmD5drfCsvbXDvtanSNWH14bH0Fd0-9/preview",
          title: "Uma aula real com o material no BO",
          note: "Uma aula de <b>Sound Design</b> conduzida com os cards e o Lead the group. Você não precisa assistir a tudo: veja o início, um card e o encerramento. Todo curso no novo formato funciona do mesmo jeito." }
      ],
      sub: { ex: "Uma aula real" },
      you: [
        { t: "check", id: "learn", title: "Verificação do módulo: como seus alunos aprendem",
          intro: "Três situações das suas aulas. Responda a todas e depois verifique. Você precisa de {pct}%.",
          fail: "❌ {right}/{total} corretas. Dê mais uma olhada na explicação acima e tente de novo.",
          questions: [
            { q: "Um aluno escreve: “Meu projeto parou de funcionar, você pode consertar?” O que você faz primeiro?",
              o: ["Conserta na tela dele, para ele não ficar para trás",
                  "Pergunta o que vê, por que acontece e o que vai tentar",
                  "Envia no chat a solução pronta do card, para ele copiar"],
              a: 1 },
            { q: "Você percebe que todos os projetos da turma estão iguaizinhos ao seu exemplo. O que deve mudar?",
              o: ["Nada: projetos iguais são mais fáceis de corrigir",
                  "Mostrar o exemplo por mais tempo, para copiarem melhor",
                  "Deixar cada aluno escolher a própria ideia e estilo"],
              a: 2 },
            { q: "Um aluno terminou a tarefa muito antes dos outros. O que você faz?",
              o: ["Dá a ele uma tarefa extra ou uma versão mais difícil",
                  "Pede que ele espere em silêncio até a turma terminar",
                  "Pede que ele ajude fazendo as tarefas dos outros"],
              a: 0 }
          ]}
      ],
      key: "Objetivo → primeira versão → problema → correção → melhoria → apresentação → reflexão. <b>Eles tentam, você pergunta.</b>" },

    /* ================= 8 · Kodland Sparks ================= */
    { id: "sparks", t: "Kodland Sparks: onde os alunos criam", k: "10 min",
      bridge: "Uma novidade deste formato: os projetos que seus alunos publicam vão para um novo hub, o <b>Kodland Sparks</b>. Lá eles não só publicam: também podem criar quase qualquer tipo de projeto de código ou de mídia, ali mesmo. Nesta etapa, você vai aprender a navegar pelo Kodland Sparks, como um projeto é publicado e como seus alunos o compartilham.",
      exp: [
        { t: "html", html: "<p>O <b>Kodland Sparks</b> é a plataforma onde seus alunos <b>constroem</b> os projetos, os <b>publicam</b> e recebem feedback dos colegas e de um mentor de IA. O portfólio deles do curso inteiro também fica lá. Os cards da aula dizem aos seus alunos <b>quando</b> ir para o Sparks, e o trabalho em si acontece lá.</p>" },
        { t: "qa", cols: 2, items: [
          ["🧒 Como seus alunos entram", "Com <b>Sign in with Kodland</b>. O login e a senha da plataforma Kodland deles são <b>preenchidos automaticamente</b>: eles não precisam digitar nada, e não há cadastro separado."],
          ["👩‍🏫 Como você entra", "Você usa <b>as suas próprias credenciais</b>, diferentes das do BO. Quem as fornece é o <b>departamento de Operações ou de Ensino</b>. Até você recebê-las, o vídeo abaixo mostra o que há lá dentro."]
        ]},
        { t: "html", html: "<p><b>O que seus alunos fazem no Sparks</b></p><ul><li><b>📰 Feed:</b> veem os projetos dos colegas, reagem a eles e leem o feedback do mentor de IA.</li><li><b>📁 Meus projetos:</b> tudo o que salvaram ou publicaram, em um só lugar.</li><li><b>🎨 Studio:</b> onde constroem na aula: jogos e apps web, Python, Scratch, pixel art, animação, música, skins.</li><li><b>🚀 Publicar projeto:</b> compartilham um projeto pronto e escolhem quem pode vê-lo (privado também vale).</li><li><b>🏆 Desafios:</b> tarefas com correção automática e cristais como recompensa.</li><li><b>🤖 Assistente de IA:</b> dicas, ideias e explicações. A IA sugere, o autor decide.</li></ul><p>Não há curtidas clássicas: os alunos deixam <b>reações</b> e <b>avaliações</b> curtas (impressão geral, pontos fortes, o que melhorar). As suas avaliações como tutor aparecem em destaque.</p>" },
        { t: "callout", kind: "warn", e: "🔗", html: "<b>Publicar no Sparks não é entregar.</b> Nem toda aula inclui publicar: as notas da aula dizem quando. Quando incluir, seus alunos publicam o projeto, depois colam o link no card da aula e clicam em <b>Submit</b>. São dois passos diferentes: lembre-os dos dois." }
      ],
      ex: [
        { t: "callout", kind: "tip", e: "🔄", html: "<b>O Sparks é atualizado o tempo todo</b>, então o que você vê pode estar um pouco diferente do vídeo. Isso é normal: as partes principais continuam as mesmas." },
        { t: "video", src: "https://drive.google.com/file/d/1isAQDb0ga-CaZnxQPCRKNqKqfP_GEh0R/preview",
          title: "Como o Kodland Sparks funciona",
          note: "Um tour rápido pela plataforma que seus alunos usam. Veja como eles <b>criam no Studio</b>, <b>publicam</b> o trabalho e montam a <b>página do projeto</b>." }
      ],
      you: [
        { t: "boSim", flag: "sparksSent", msg: "sparks-link-sent", src: "sparks-practice/index.html", e: "🚀", badge: "Prática",
          title: "Seja o aluno: entregue o seu projeto",
          text: "Um navegador igual ao dos seus alunos: o jogo está publicado no Kodland Sparks, e o card da aula “Publish V1” de Vibe Coding está aberto em outra aba. Copie o link do projeto e entregue-o: cerca de 3 minutos.",
          doneText: "✅ Você entregou o projeto", todoText: "○ Entregue o link do projeto",
          winTodo: "🎯 Copie o link do projeto no Sparks, cole-o no card e clique em Submit. Quando ele for entregue, uma mensagem aparece aqui.",
          winDone: "✅ Entregue! Feche esta janela com ✕ Fechar e responda à verificação do módulo." },
        { t: "check", id: "sparks", title: "Verificação do módulo: Kodland Sparks",
          intro: "Cinco perguntas rápidas. Responda a todas e depois verifique. Você precisa de {pct}%.",
          fail: "❌ {right}/{total} corretas. Dê mais uma olhada na explicação acima e tente de novo.",
          questions: [
            { q: "Um aluno clica em “Sign in with Kodland” no Sparks. O que ele precisa digitar?",
              o: ["Um e-mail e uma senha novos, para se cadastrar no Sparks",
                  "Nada: o login Kodland dele é preenchido automaticamente",
                  "As suas credenciais de tutor, que você envia no chat"],
              a: 1 },
            { q: "O Sparks está um pouco diferente do vídeo deste treinamento. O que isso significa?",
              o: ["Não há nada errado: o Sparks é atualizado o tempo todo",
                  "Você abriu um site falso: feche-o e avise o suporte",
                  "Seus alunos precisam esperar a correção para trabalhar"],
              a: 0 },
            { q: "Como você, tutor, entra no Kodland Sparks?",
              o: ["Com o mesmo login e senha do BO",
                  "Com credenciais de Operações ou Ensino",
                  "Com o login de um dos seus alunos"],
              a: 1 },
            { q: "Na aula, onde seus alunos constroem o projeto no Sparks?",
              o: ["No Feed, ao lado do trabalho dos colegas",
                  "Nos Desafios, para ganhar mais cristais",
                  "No Studio, e depois publicam por lá"],
              a: 2 },
            { q: "Um aluno publicou o jogo. De onde ele copia o link para entregá-lo?",
              o: ["Da barra de endereço da página do projeto",
                  "Do Feed, embaixo do projeto de um colega",
                  "Do chat, onde você envia o link para ele"],
              a: 0 }
          ]}
      ],
      key: "Seus alunos: <b>Sign in with Kodland</b>, sem digitar nada. Você: credenciais de <b>Operações ou Ensino</b>. Quando a aula pedir: publicar → link no card → <b>Submit</b>." },

    /* ================= 9 · Your preparation routine ================= */
    { id: "routine", t: "Sua rotina de preparação", k: "5 min",
      bridge: "Você sabe onde está tudo. Veja o que fazer antes e durante cada aula neste formato.",
      exp: [
        { t: "html", html: "<p>Você não precisa decorar a aula. Só precisa saber <b>onde</b> as coisas estão e ter feito a aula inteira você mesmo.</p>" },
        { t: "routine", items: [
          ["📅", "No dia anterior", ["Abra no BO o curso da sua turma e depois a aula.", "Se o seu curso tiver um vídeo nas Teacher notes que explica a aula, assista a ele. Nem todo curso no novo formato tem um.", "Leia o card 1 e as Teacher notes de todos os cards.", "Faça o que o card 1 pede para você preparar.", "<b>Faça a aula inteira você mesmo</b>, como um aluno faria: todas as tarefas, até o projeto.", "Leia também a próxima aula, para deixar seus alunos curiosos no final."]],
          ["⏰", "Logo antes da aula", ["Abra a aula no BO, com as Teacher notes em uma segunda janela.", "Desative a <b>tradução automática</b> do seu navegador: ela estraga códigos e comandos.", "Abra o resultado pronto que você vai mostrar no início.", "Saiba onde está a solução pronta ou o projeto reserva."]],
          ["🎥", "Na aula", ["Comece no horário: abra <b>Assignments</b> e um card, depois clique em <b>Lead the group</b> na barra do Classroom.", "Marque a presença durante o aquecimento.", "Em todo card, siga as Teacher notes dele.", "Cada aluno <b>entrega o projeto</b>: um link ou um arquivo + <b>Submit</b> (e o publica no Sparks quando a aula pedir).", "Últimos minutos: a apresentação dos projetos e a reflexão (nunca cortar), a lição de casa, uma frase sobre a próxima aula."]]
        ]}
      ],
      ex: [
        { t: "bocard", task: 1, mode: "notes", hl: ["📋"], cap: "Em Vibe Coding, o card 1 tem uma seção “📋 Before the lesson” (Antes da aula) com o que verificar no dia anterior. No seu curso, ela pode estar organizada de outro jeito." }
      ],
      you: [
        { t: "check", id: "prep", sort: true, title: "Seu checklist antes da aula",
          intro: "Quais destes itens fazem parte da sua preparação, e quais não? Classifique todos os itens e depois verifique: você vê só o seu resultado. Você precisa de {pct}%.",
          o: ["✅ Faz parte da minha preparação", "❌ Não faz parte"],
          fail: "❌ {right}/{total} corretas. Dê mais uma olhada na rotina acima e tente de novo.",
          questions: [
            { q: "Abrir no BO o curso da minha turma e depois a aula", a: 0 },
            { q: "Preparar uma apresentação de slides para mostrar a aula", a: 1 },
            { q: "Ler o card 1: resultado principal, regra de pouco tempo, soluções técnicas", a: 0 },
            { q: "Procurar o manual da aula na Wiki", a: 1 },
            { q: "Ler as Teacher notes de todos os cards", a: 0 },
            { q: "Decorar cada card, palavra por palavra", a: 1 },
            { q: "Fazer a aula inteira eu mesmo, como um aluno faria", a: 0 },
            { q: "Enviar aos alunos as respostas das atividades", a: 1 },
            { q: "Saber onde está o plano reserva ou a solução pronta", a: 0 },
            { q: "Ler a próxima aula, para deixar os alunos curiosos", a: 0 },
            { q: "Assistir ao vídeo nas Teacher notes que explica a aula, se o curso tiver um", a: 0 },
            { q: "Desativar a tradução automática do meu navegador", a: 0 },
            { q: "Preparar a minha própria ideia de projeto para todos os alunos copiarem", a: 1 }
          ]}
      ],
      key: "Leia as notas, <b>faça a aula inteira você mesmo</b> e saiba onde está o plano reserva." },

    /* ================= 10 · Classroom simulator ================= */
    { id: "sim", t: "Pratique no simulador do Classroom", k: "15 min",
      bridge: "Você já viu todas as peças. Agora dê uma aula no novo formato no Classroom e resolva situações reais. Fique tranquilo: nada do que você fizer chega a um aluno de verdade.",
      exp: [
        { t: "steps", items: [
          ["Parte 1 · O guia", "Um tour passo a passo por uma aula do novo formato no Classroom. É a sua revisão final de todo o treinamento, então não pule."],
          ["Parte 2 · Situações ao vivo", "A Sofia fala (aumente o volume 🔊) e você tem 30 segundos para resolver cada situação com as ferramentas do Classroom. Resolva as duas (2 de 2)."],
          ["De volta ao treinamento", "Quando terminar, feche a janela com ✕ Fechar e responda à pesquisa final abaixo."]
        ]}
      ],
      you: [
        { t: "sim", flag: "classSim", msg: "mc-classroom-done", e: "🎥", badge: "Simulador",
          title: "Classroom: o guia + 3 situações reais",
          text: "Uma aula ao vivo no novo formato: o material está nos cards, sem slides. Primeiro o guia, depois você resolve o que acontece: cerca de 15 minutos.",
          note: "O simulador abre em uma janela dentro do treinamento. Comece pelo <b>guia</b> (Parte 1) e depois resolva as <b>situações ao vivo</b> (Parte 2).",
          winTodo: "Parte 1: o guia · Parte 2: situações ao vivo. Quando você terminar as duas, uma mensagem aparece aqui.",
          winDone: "✅ Simulador concluído! Feche esta janela com ✕ Fechar e responda à pesquisa final.",
          src: "classroom-sim/Classroom_Sim.html?course=pixel" },
        { t: "survey", id: "final", needs: "classSim", e: "🏁", title: "Pesquisa final: como você se sente agora?",
          intro: "Última etapa! Não há respostas certas ou erradas: sua opinião nos ajuda a melhorar o treinamento.",
          lockMsg: "🔒 Primeiro termine o simulador do Classroom.",
          questions: [
            { id: "feeling_now", type: "choice", q: "Como você se sente agora em relação a ensinar com o novo formato de aula?",
              o: ["😟 Preocupado(a)", "😐 Inseguro(a)", "🙂 Tranquilo(a)", "🤩 Animado(a)"] },
            { id: "confidence_now", type: "scale", q: "Quão confiante você se sente agora para ensinar com os novos modelos?",
              low: "Nada", high: "Totalmente" },
            { id: "change", type: "open", optional: true, q: "Tem algo que você mudaria neste treinamento?" },
            { id: "contribution", type: "open", optional: true, q: "Quer acrescentar mais alguma coisa? Toda ideia é bem-vinda." }
          ]}
      ],
      key: "Pratique uma vez agora, e a sua primeira aula já vai parecer familiar." }
  ],

  end: {
    title: "Treinamento concluído. Muito bem! 🎉",
    lead: "Você sabe onde a aula fica, como encontrá-la e prepará-la, e como conduzi-la no Classroom. Seus alunos têm sorte de ter você!"
  },

  /* Step 5 · the interactive card (looks like the real platform) */
  acts: {
    crumb: "Meus cursos",
    cardName: "07 · SALVAR · Entregue o seu projeto",
    user: "aluno",
    title: "Entregue o seu projeto",
    bannerText: "Coloque os passos em ordem e depois entregue o link do seu projeto.",
    checkedLbl: "Corrigido:",
    orderChecked: "quando a ordem toda estiver certa. Os erros no caminho não contam.",
    linkChecked: "quando você clicar em Submit.",
    result: "Resultado",
    orderTitle: "Tarefa 1 · Coloque os passos em ordem",
    order: ["Termine o seu projeto no Studio", "Clique em Publish", "Copie o link do seu projeto", "Cole o link aqui e clique em Submit"],
    start: [2, 0, 3, 1],
    orderOk: "✅ Salvo automaticamente: o resultado está no canto superior direito. Não precisa de Submit.",
    linkTitle: "Tarefa 2 · Seu link",
    linkText: "Cole o link do seu projeto publicado.",
    placeholder: "https://…",
    submit: "✔ Submit",
    accepted: "Accepted",
    empty: "Primeiro cole um link.",
    sentMsg: "📤 Accepted: agora o tutor pode ver. Sem Submit, nada ficaria registrado.",
    assignments: "Assignments",
    pos: "7 de 9",
    cap: "Experimente os dois: <b>arraste os passos</b> com o mouse para a ordem certa, depois cole qualquer link e clique em <b>Submit</b>."
  }
};
