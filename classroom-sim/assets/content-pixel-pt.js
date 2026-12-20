/* ============================================================
   Mini-courses Classroom simulator · PIXEL ART · Lesson 1 · PORTUGUÊS (Brasil)
   Source: Mini Cursos/Pixel Art.txt (Lesson 1 “Coin reward animation”).
   The Teacher notes are shortened and the parallel-format lines were removed.
   Translate only the text inside quotes / backticks. Keep HTML tags, ${...} placeholders,
   keys, ids, file names and URLs unchanged.
   ============================================================ */
window.CONTENT = { lang: 'pt' };

/* =========================================================
   INTERFACE STRINGS
   ========================================================= */
CONTENT.ui = {
  title: 'Simulador do Classroom · Novo formato de aula',
  headerTitle: 'Aula no novo formato · Classroom',
  online: '2 online',
  guideChip: 'Parte 1 · Guia da aula',
  freeChip: 'Exploração livre',
  leave: 'Leave',
  classroom: 'Classroom',
  assignments: 'Assignments',
  prevTask: 'Previous task',
  nextTask: 'Next task',
  leadGroup: 'Lead the group',
  endSession: 'End session',
  student: 'Sofia',
  tutorInitial: 'T',
  tutorYou: 'Tutor (você)',
  following: 'Seguindo o tutor',
  platformLang: 'PT ˅',
  platformUser: 'Tutor',
  teacherNotes: 'Teacher notes',
  submit: '✔ Submit',
  check: '✔ Verificar',
  sent: '✓ Enviado',
  choose: 'Escolher…',
  upload: 'Solte um arquivo aqui ou clique para enviar',
  coachStep: (n, total) => `Guia da aula · ${n}/${total}`,
  next: 'Próximo →',
  skip: 'Próximo →',
  back: '← Voltar',
  replay: '↺ Repetir o guia',
  clickHint: '👆 Clique no elemento destacado (ou use Próximo)',
  openSections: (opened, total) => `Abra todas as seções (${opened}/${total})`,
  scrollEndNotes: 'Role até o fim das notas',
  scrollEndCard: 'Role até o fim do card'
};

/* Start card (the introduction is in the training, above the simulator) */
CONTENT.start = {
  kicker: 'Simulador do Classroom · Parte 1',
  title: 'Uma aula no novo formato',
  text: 'A Sofia entrou em uma aula no <b>novo formato</b>: a aula inteira está nos cards, sem slides. Siga o guia para ver como você dá essa aula no Classroom, pela visão do tutor. Depois, na Parte 2, você vai resolver duas situações ao vivo.',
  btn: 'INICIAR O GUIA →'
};

/* =========================================================
   LESSON CARDS — Pixel Art, Lesson 1 “Coin reward animation”
   ========================================================= */
CONTENT.activities = ({ M, tnotes, spoiler, media, banner, ul, ol, test, group, example, checklist, order, choice, dnd, input, fileBox, cols, purple, video, table }) => {
  // The notes of one card: time, goal, check-in question and the three usual sections
  const cn = (title, time, goal, ask, calls, worked, behind) => tnotes(
    `<h2>Card “${title}”</h2><p><strong>⏱ ${time}</strong></p><p><strong>🎯</strong> ${goal}</p><p><strong>👀 Pergunta de acompanhamento:</strong> ${ask}</p>` +
    spoiler('🤝 Se um aluno pedir ajuda', table(['O que o aluno vê', 'O que fazer'], calls)) +
    spoiler('✅ Como saber se deu certo', `<p>${worked}</p>`) +
    spoiler('⏩ Se um aluno estiver atrasado', `<p>${behind}</p>`));
  const H = M('f90151a0-0f8c-4e89-ba29-26406a61f366.png'), H2 = M('c1f3d633-03d1-43e0-b536-93508980ce4c.png');
  const stuck = extra => spoiler('Algo não funciona?', extra + '<p>Ainda com problemas? Levante a mão e chame o seu tutor.</p>');
  const waiting = txt => purple(`⏳ <strong>Esperando o seu tutor?</strong> ${txt}`);

  return [
  /* ---------- 1 ---------- */
  { title:'Tudo pronto? Sua primeira missão pixel! 👾', html:
    tnotes(`
      <h1>Antes da aula: Animação de moeda de recompensa</h1>
      <p><strong>Aula 1 de 5 · 60 minutos · 10 cards e tarefa de casa</strong></p>
      <p><strong>Como a aula acontece:</strong></p>
      ${ol(['<b>Abertura (00–05):</b> cumprimento, o objetivo, os alunos entram no Sparks.','<b>Trabalho principal:</b> um projeto 16×16 e um aquecimento → contorno → dourado e um símbolo → luz e sombra → o giro 🏁 → verificação → GIF, publicar, link.','<b>Encerramento (55–60):</b> a apresentação, as moedas, a tarefa de casa.'])}
      <p><strong>🏁 Resultado principal:</strong> a moeda 16×16 do próprio aluno no Pixel Studio: um contorno em degraus, dourado, um símbolo, luz vindo de cima à esquerda e uma sombra. A moeda gira: 🟢 4 quadros, copiando as silhuetas do esquema do card 7; 🟡 4 quadros só pelas larguras; 🔴 6 quadros, o brilho se move com o giro. O GIF é publicado no Sparks (privado está ok), salvo no computador, e o link fica no card 9.</p>
      ${spoiler('🗺 Roteiro da aula', table(['Tempo','Card'], [['00–05','1 · Sua primeira missão pixel'],['05–12','2 · Primeiros pixels'],['12–15','3 · Forma simples, personagem claro'],['15–20','4 · O contorno'],['20–28','5 · Design e dourado'],['28–35','6 · Luz e profundidade'],['35–47','7 · Dê vida à sua moeda 🏁'],['47–50','8 · Confira a sua animação'],['50–55','9 · Salvar e publicar'],['55–60','10 · Moedas e próxima aula']]) + '<p>Os alunos conferem o trabalho com checklists, uma imagem para comparar e testes curtos. Os minutos são para um iniciante.</p>')}
      ${spoiler('⏳ Pouco tempo: uma regra para a aula toda', '<p>No card 1, diga um horário: o início + 45 minutos. Nesse horário, os alunos terminam o quadro que estão desenhando e vão para o card 8. Dois quadros do giro (a moeda e a moeda estreita) já funcionam como um giro, então o quadro 2 nunca é cortado. Só um quadro? O aluno publica um PNG em vez de um GIF. <b>Nunca corte:</b> o quadro 2, a publicação, as moedas, a tarefa de casa.</p>')}
      ${spoiler('🧑‍🎨 Enquanto um aluno espera', table(['Onde','O que o aluno faz'], [['O Sparks não deixa entrar (card 1)','Desenha uma moeda 4×4 em papel quadriculado.'],['Você está ajudando outro aluno (cards 2–9)','No Draft (rascunho, slot 0): um cristal ou um coração para o runner.'],['Terminou antes (cards 7–9)','⭐ O próximo nível de animação, ou um segundo item de recompensa no mesmo estilo.']]))}
      ${spoiler('📋 Antes da aula', ul(['Entre no Sparks com o aluno de teste e abra o Pixel Studio uma vez: confira se o Studio abre e se dá para criar um canvas 16×16.','Um aluno tem 3 slots no Studio para todos os programas, mais o Draft. Esta aula precisa de um slot e do Draft.','<b>Slots, uma regra para o curso todo:</b> um trabalho publicado e baixado pode sair do seu slot. Nunca apague um trabalho que não foi publicado.']))}
      ${spoiler('🛠 Se a tecnologia falhar', table(['O que aconteceu','O que fazer'], [['O Sparks mostra a página de login de novo','Atualize uma vez e depois clique em <b>Sign in with Kodland</b>. Continua em loop? O aluno desenha no papel (o card 1 explica) enquanto você resolve o login.'],['Todos os slots do Studio estão cheios','O aluno apaga o slot de um trabalho publicado e baixado. Nunca apague um trabalho que não foi publicado.'],['O Pixel Studio não abre de jeito nenhum','O aluno desenha a moeda em papel quadriculado e envia uma foto no card 9. O projeto no Sparks é feito com você depois da aula.']]))}`, 'tn-first') +
    tnotes(`<h2>Card “Sua primeira missão pixel”</h2><p><strong>⏱ 00–05 · abertura, com você</strong></p>${ol(['Confira o som e o vídeo. Pergunte o número do humor.','Diga o objetivo: “Hoje você vai desenhar a sua própria moeda para um jogo e fazer ela girar.”','Diga como a aula acontece: os alunos avançam pelos cards passo a passo e levantam a mão quando precisam de você.','Diga o horário para os últimos cards: o início + 45 minutos. “Às 17:45, vá para o card 8 com o que você tiver.”','Os alunos entram no Sparks com o botão.'])}<p>O Sparks ainda não abriu depois de 5 minutos? O aluno desenha a moeda de papel do bloco roxo, e você ajuda assim que puder.</p>`) +
    banner(M('137a6776-301b-4017-98f7-7c9875d26ead.jpg')) +
    `<h1>Tudo pronto? Sua primeira missão pixel! 👾</h1><p>Hoje você vai desenhar uma moeda de jogo e fazer ela girar.</p>
     <h2>1. Diga oi</h2><p>Ligue a câmera e o microfone. Diga um número ao seu tutor: <strong>1</strong> 🚀 pronto · <strong>2</strong> 👀 curioso · <strong>3</strong> 🤔 um pouco nervoso.</p>
     <h2>2. Como a aula funciona</h2><p>Você trabalha com estes cards, passo a passo. Levante a mão quando precisar do seu tutor.</p><p>⏰ Lembre o horário que o seu tutor der para os últimos cards.</p>
     <h2>3. O que você vai criar neste curso</h2>` +
    cols([`<img src="${M('866551a8-495d-4804-8715-e01fb5e8cf89.gif')}" alt=""><strong>Aula 1</strong> · uma moeda de recompensa`, `<img src="${M('eca108fe-d403-45f6-a9ef-19dcb65b596d.gif')}" alt=""><strong>Aulas 2–3</strong> · o seu herói`, `<img src="${M('545ebd00-e4eb-43fe-8902-d3f6a4742ddd.gif')}" alt=""><strong>Aulas 4–5</strong> · inimigos e a página do seu projeto`]) +
    `<h2>4. Entre no Sparks</h2>` + `<p style="text-align:center"><span class="link-btn2">Kodland Sparks</span></p><p>Clique em <strong>Sign in with Kodland</strong> (entrar com a Kodland) e depois volte aqui.</p>` +
    purple('⏳ <strong>O Sparks não deixa você entrar?</strong> Desenhe uma moeda 4×4 em papel quadriculado.') +
    spoiler('🎬 Veja o que você vai criar neste curso', video(M('c0ff5ab6-b4a8-4b2a-b277-7e0abf2fc31d.mp4'))) +
    stuck(`<p><strong>O Sparks mostra a página de login de novo.</strong> Atualize a página uma vez. Entre com <strong>Sign in with Kodland</strong>. Enquanto isso, desenhe a moeda de papel.</p><p><strong>Não encontro o microfone ou a câmera.</strong> Olhe a barra de baixo da janela da aula. Clique no ícone 🎙️ ou 🎥.</p><img src="${M('1021f4a8-1f6e-48fd-ac1c-1fc18847ab9a.png')}" alt="" style="max-width:50%">`)
  },

  /* ---------- 2 ---------- */
  { title:'Primeiros pixels 🧪', html:
    cn('Primeiros pixels', '05–12 · alunos sozinhos',
      'O aluno cria um projeto Pixel Art 16×16 e desenha uma estrela e uma maçã. A ideia: poucos pixels bastam para uma forma clara. Aqui, errar está ok.',
      'olhe a estrela e pergunte: “Um amigo saberia que é uma estrela sem uma legenda?”',
      [['Nenhum slot vazio no Studio','Apague o slot de um trabalho publicado e baixado. Nunca apague um trabalho que não foi publicado.'],['O canvas não é 16×16','Crie um novo projeto e escolha 16×16.'],['Não encontra uma ferramenta','O resumo das ferramentas, na seção recolhível do card.'],['O Pixel Studio não abre','O aluno desenha em papel quadriculado. A foto da moeda vai para o card 9.']],
      'Um canvas 16×16 está aberto. Uma estrela (até 3 cores) e uma maçã (até 4 cores) ficam claras sem legenda. As formas podem ser simples.',
      'No minuto 12, a estrela basta. A maçã e o dinossauro podem esperar.') +
    banner(H) +
    `<h1>Primeiros pixels 🧪</h1><p class="lead-line">⏱ 7 minutos · 🎨 Trilha pixel: 1 de 8</p><p>Dois desenhos rápidos para aquecer. Errar está ok.</p><p>🖍 <strong>Sem Pixel Studio?</strong> Desenhe em papel quadriculado.</p>
     <h2>1. Crie um projeto</h2>` +
    media(M('6f288680-efee-4df4-9f6d-73ba1382cc24.png'), '<p>No Sparks, clique em <strong>Studio</strong> no topo.</p>') +
    media(M('435504f0-31c3-4abe-88b1-661c764fc777.png'), '<p>Escolha um slot vazio → <strong>Pixel Art</strong> → <strong>16 × 16</strong>.</p>') +
    `<h2>2. Desenhe uma estrela ⭐</h2><p>Pegue o <strong>Pencil</strong> (lápis). Desenhe uma estrela, com até 3 cores.</p>` +
    spoiler('Abra depois da sua primeira tentativa', '<p>Comece com um pixel no centro ou um pequeno losango e depois adicione as pontas. As pontas não cabem? Deixe-as mais curtas.</p>') +
    `<h2>3. Desenhe uma maçã 🍎</h2><p>Limpe o canvas. Desenhe uma maçã com um cabinho e uma folha, com até 4 cores.</p>` +
    spoiler('Abra depois da sua primeira tentativa', '<p>Primeiro, desenhe uma forma redonda simples. Tire alguns pixels de cima e de baixo. Depois, adicione um cabinho e uma folha.</p>') +
    `<h2>✅ Confira</h2>` + checklist(['Um amigo reconheceria a minha estrela sem legenda','A minha maçã tem um cabinho e uma folha']) +
    waiting('Desenhe um cristal ou um coração no Draft (slot 0).') +
    spoiler('⭐ Terminou antes?', '<p>Desenhe um pequeno dinossauro: cabeça, corpo, cauda, duas pernas e um detalhe que você escolher.</p>') +
    spoiler('🧰 Resumo das ferramentas do editor', ul(['<strong>Pencil</strong> (lápis) adiciona pixels à mão.','<strong>Eraser</strong> (borracha) tira o que você não precisa.','<strong>Fill</strong> (preencher) preenche uma área fechada.','<strong>Eyedropper</strong> (conta-gotas) pega uma cor do desenho.','<strong>Line, square and circle</strong> (linha, quadrado e círculo) ajudam a fazer formas bem definidas.','<strong>Light and shade</strong> (luz e sombra) deixam a cor mais clara ou mais escura.','<strong>Grid</strong> (grade) mostra cada pixel.','Desfazer: 🪟 Ctrl + Z, 🍎 Cmd + Z.','O modo espelho ajuda com coisas que são iguais dos dois lados, como uma moeda.']) + `<img src="${M('9c724534-29dd-40c4-89c1-74dbca616559.gif')}" alt="" style="max-width:75%"><img src="${M('43b3078d-a2f5-4085-8e7a-d183a0fcbd47.png')}" alt="" style="max-width:50%">`) +
    stuck('<p><strong>Nenhum slot vazio?</strong> Encontre um trabalho que você publicou e baixou. Apague o slot dele.</p><p><strong>O meu canvas não é 16 × 16.</strong> Crie um novo projeto e escolha <strong>16 × 16</strong>.</p><p><strong>O Pixel Studio não abre.</strong> Desenhe em papel quadriculado. Você vai enviar uma foto da sua moeda no card 9.</p>')
  },

  /* ---------- 3 ---------- */
  { title:'Forma simples, personagem claro ✨', html:
    cn('Forma simples, personagem claro', '12–15 · alunos sozinhos',
      'O aluno aprende a regra do curso: uma forma simples, mas o personagem continua claro. Depois, coloca os passos da moeda em ordem.',
      '“Quais 2–3 detalhes fazem a sua maçã ser uma maçã?”',
      [['O teste de ordem diz “errado”','Pergunte: “Do que você precisa antes de preencher? Do que você precisa antes da luz e da sombra?”']],
      'A ordem está certa: contorno → dourado e um símbolo → sombra → brilho.',
      'O aluno lê as três regras e faz o teste. Um minuto basta.') +
    banner(H) +
    `<h1>Forma simples, personagem claro ✨</h1><p class="lead-line">⏱ 3 minutos · 🎨 Trilha pixel: 2 de 8</p>
     <img class="center-img" src="${M('623a08f5-ed39-4a2b-87cf-08e38fecccb8.jpg')}" alt="">
     <h2>Três regras</h2>` +
    ol(['<strong>Simplifique a silhueta.</strong> Mantenha 2–4 detalhes principais.','<strong>Faça as diagonais com degraus</strong> de pixels soltos.','<strong>Use poucas cores</strong> que combinam.']) +
    `<h2>✅ Coloque os passos da moeda em ordem</h2>` +
    order(['Adicione pixels escuros no lado da sombra.','Desenhe um contorno em degraus.','Adicione pixels claros no lado de onde vem a luz.','Preencha a moeda com uma cor base e adicione um símbolo.']) +
    stuck('<p><strong>O teste diz que a ordem está errada.</strong> Pense: do que você precisa antes de preencher? Tente de novo.</p>')
  },

  /* ---------- 4 ---------- */
  { title:'O contorno ⬛', html:
    cn('O contorno', '15–20 · alunos sozinhos',
      'O aluno desenha um contorno redondo e fechado em um canvas 16×16 limpo: degraus nas diagonais, espaço dentro para um símbolo.',
      'peça ao aluno para diminuir o zoom: “De longe, parece redondo?”',
      [['O círculo está irregular','Compare as metades esquerda e direita. Modo espelho, ou apague uma metade e desenhe de novo.'],['A ferramenta Circle dá uma forma lisa demais ou fina demais','Tudo bem. Corrija os pixels soltos à mão com o Pencil.']],
      'O contorno está fechado (sem buracos), escuro, redondo. As diagonais são degraus, nenhum pixel solto fica para fora. Há espaço dentro para um símbolo.',
      'A ferramenta Circle ou o modo espelho estão ok: um contorno fechado importa mais do que desenhar à mão.') +
    banner(H) +
    `<h1>O contorno ⬛</h1><p class="lead-line">⏱ 5 minutos · 🎨 Trilha pixel: 3 de 8</p>
     <img class="center-img" src="${M('19e6b412-ec0d-4bf1-91a2-b3b560022a1b.png')}" alt="" style="max-width:240px;image-rendering:pixelated">
     <h2>1. Escolha uma cor escura</h2><p>Limpe o seu canvas. Escolha uma cor escura.</p>
     <h2>2. Desenhe um círculo</h2><p>Desenhe à mão, com a ferramenta <strong>Circle</strong> (círculo) ou com o modo espelho (resumo das ferramentas: card 2).</p>
     <h2>✅ Confira</h2>` +
    checklist(['O contorno está fechado, sem buracos','As diagonais são feitas de degraus','Há espaço dentro para um símbolo']) +
    waiting('Trabalhe no seu cristal ou coração.') +
    stuck('<p><strong>O contorno parece irregular.</strong> Compare as metades esquerda e direita. Procure pixels soltos que ficam para fora. Ative o modo espelho, ou apague uma metade e desenhe de novo.</p>')
  },

  /* ---------- 5 ---------- */
  { title:'Design e dourado 🟡', html:
    cn('Design e dourado', '20–28 · alunos sozinhos',
      'O aluno escolhe um símbolo e um estilo de dourado, faz o teste da paleta, preenche a moeda com dourado e desenha o símbolo.',
      '“Por que esse símbolo? O que a sua moeda dá no jogo?”',
      [['O preenchimento cobriu o canvas inteiro','Há um buraco no contorno. Desfaça, encontre o buraco, adicione o pixel e preencha de novo.'],['O símbolo não cabe','Um símbolo mais simples: 3–5 pixels de altura bastam.'],['Não consegue escolher um símbolo','Estrela, raio, coração ou a primeira letra do apelido.']],
      'A moeda está preenchida com o tom de dourado principal. O símbolo está no centro e fica claro quando o aluno diminui o zoom. A paleta tem pelo menos três tons: escuro, principal, claro.',
      'Uma estrela ou a primeira letra como símbolo. O teste da paleta pode esperar o fim da aula.') +
    banner(H) +
    `<h1>Design e dourado 🟡</h1><p class="lead-line">⏱ 8 minutos · 🎨 Trilha pixel: 4 de 8</p>
     <h2>1. Escolha o seu design</h2><p><strong>Símbolo:</strong> uma estrela, um raio, um coração, a sua primeira letra ou uma ideia sua.</p><p><strong>Dourado:</strong> brilhante, antigo ou mágico, em três tons: escuro, principal, claro. Ferramenta: <strong>Light and shade</strong>, card 2.</p>
     <h2>2. Arraste cada nome para a sua paleta</h2>` +
    dnd(['Moeda de ouro','Cristal de gelo','Amuleto da floresta'], [M('b3a9e6e6-43e6-4799-a72b-42675c586c14.jpg'), M('9b975230-3d50-49d1-9f87-dc07cddd9a54.jpg'), M('b75a2d1f-a4cb-4f3d-a126-1ed088ef5148.jpg')]) +
    `<h2>3. Preencha com dourado</h2>` + media(M('2ae68c74-e86c-47d7-8993-ce0a9348e050.png'), '<p>Pegue o <strong>Fill</strong> (preencher) e o seu tom de dourado principal. Clique dentro do contorno.</p>', 'narrow') +
    `<h2>4. Adicione o seu símbolo</h2><p>Desenhe o seu símbolo no centro com o <strong>Pencil</strong>.</p>
     <h2>✅ Confira</h2>` + checklist(['Só a moeda está dourada, não o fundo','Com o zoom diminuído, ainda vejo o meu símbolo']) +
    waiting('Dê três tons ao seu cristal ou coração.') +
    stuck('<p><strong>O preenchimento cobriu o canvas inteiro.</strong> Há um buraco no contorno. Desfaça (🪟 Ctrl + Z, 🍎 Cmd + Z), encontre o buraco, adicione o pixel que falta e preencha de novo.</p><p><strong>O meu símbolo não cabe.</strong> Deixe-o mais simples: 3–5 pixels de altura bastam.</p>')
  },

  /* ---------- 6 ---------- */
  { title:'Luz e profundidade 💡', html:
    cn('Luz e profundidade', '28–35 · alunos sozinhos',
      'O aluno adiciona uma sombra e um brilho. <strong>A luz vem de cima à esquerda em todas as aulas do curso</strong>: o brilho fica no canto superior esquerdo da moeda, a sombra no canto inferior direito. A mesma regra vale para o herói, os inimigos e o fundo.',
      '“De onde vem a sua luz? Me mostre com o dedo.”',
      [['A moeda parece achatada','A sombra e o dourado principal estão parecidos demais. Um tom de sombra mais escuro.'],['O brilho é uma grande mancha branca','Dois ou três pixels claros bastam.'],['O AI mentor não abre','As três ideias na seção recolhível do card.']],
      'Um tom mais escuro nos lados de baixo e da direita, dentro do contorno. Alguns pixels claros no canto superior esquerdo. O teste está feito.',
      'Uma linha curta de sombra embaixo à direita e 2 pixels claros em cima à esquerda bastam.') +
    banner(H) +
    `<h1>Luz e profundidade 💡</h1><p class="lead-line">⏱ 7 minutos · 🎨 Trilha pixel: 5 de 8</p><p>☀️ Neste curso, a luz sempre vem de <strong>cima à esquerda</strong>.</p>
     <h2>1. Adicione uma sombra</h2><p>Use o seu dourado escuro nos lados de baixo e da direita, dentro do contorno.</p>
     <h2>2. Adicione um brilho</h2><p>Adicione 2–3 pixels claros em cima à esquerda, não uma grande mancha branca.</p>
     <h2>✅ O que cada um faz?</h2>` +
    group([['Contorno em degraus','deixa a forma bem definida'],['Sombra','mostra o lado que recebe menos luz'],['Brilho','mostra a parte que recebe mais luz']]) +
    waiting('Dê uma sombra e um brilho ao seu cristal ou coração.') +
    spoiler('🤖 Travou? Pergunte ao AI mentor', '<p>Primeiro, tente sozinho. Depois, abra o <strong>AI mentor</strong> (mentor de IA) no Studio. Ele vê o seu desenho e explica, mas não desenha por você.</p>' + example('Exemplo', '“Estou desenhando uma moeda de ouro 16 × 16. A luz vem de cima à esquerda. A minha moeda parece achatada. Me diga 3 coisas para conferir.”') + '<p><strong>O AI mentor não abre?</strong> Confira estas 3 coisas: A sombra está bem mais escura que o dourado principal? O brilho tem só 2–3 pixels? A sombra e o brilho estão em lados opostos?</p>') +
    stuck('<p><strong>A minha moeda ainda parece achatada.</strong> Deixe o tom da sombra mais escuro.</p><p><strong>Pintei por cima do contorno.</strong> Desfaça (🪟 Ctrl + Z, 🍎 Cmd + Z) e pinte só por dentro.</p>')
  },

  /* ---------- 7 ---------- */
  { title:'Dê vida à sua moeda 🏁', html:
    cn('Dê vida à sua moeda 🏁', '35–47 · o trabalho principal, alunos sozinhos',
      'A moeda gira. Todos fazem 4 quadros: a moeda → estreita → a borda → estreita. 🟢 copia as silhuetas do esquema pixel por pixel. 🟡 desenha só pelas larguras. 🔴 faz 6 quadros, e o brilho se move com o giro. <strong>Larguras do giro:</strong> 🟢 e 🟡 a sua moeda → 8 → 2 → 8 pixels de largura, a altura não muda. 🔴 a sua moeda → 10 → 6 → 2 → 6 → 10. O quadro 4 é uma cópia do quadro 2.',
      'por volta do minuto 40, aperte Play com o aluno: “A altura continua a mesma? A luz continua em cima à esquerda?”',
      [['Não encontra como copiar um quadro','O botão Duplicate frame embaixo do canvas, ao lado dos quadros.'],['Não consegue mover um quadro para o fim','Arraste-o na faixa de quadros. Não arrasta? Duplique o quadro 2 quando o quadro 3 estiver pronto: a cópia vai depois dele.'],['A moeda pula para cima ou para baixo ao tocar','A altura mudou em um quadro. Compare as linhas de cima e de baixo com o quadro 1.'],['O giro parece a moeda ficando fina, não girando','Mantenha a sombra do lado direito em todos os quadros. No quadro da borda, uma linha dourada com um lado escuro.'],['🟢 copiar o esquema demora demais','Os quadros 1 e 2 já funcionam como um giro. Termine o quadro 2 e depois vá para o card 8.']],
      '🟢 e 🟡 4 quadros com a mesma altura, o loop não tem pulo. 🔴 6 quadros, o brilho fica no lado iluminado da moeda em todos os quadros. Pouco tempo: 2 quadros bastam.',
      'No horário que você deu, o aluno termina o quadro 2 e vai para o card 8. Só um quadro? O aluno publica um PNG no card 9.') +
    banner(H) +
    `<h1>Dê vida à sua moeda 🏁</h1><p class="lead-line">⏱ 12 minutos · 🎨 Trilha pixel: 6 de 8</p><p>A sua moeda gira: <strong>estreita, borda, estreita</strong>. A altura não muda.</p>
     <h2>Escolha o seu nível</h2>` +
    choice([['🟢 Copie o esquema','Copie cada quadro do esquema, pixel por pixel. Depois, pinte como a sua moeda.'],['🟡 Só as larguras','Não olhe o esquema. O quadro 2 tem 8 pixels de largura, o quadro 3 tem 2 pixels. Descubra a forma sozinho.'],['🔴 Giro em 6 quadros','Larguras: a sua moeda → 10 → 6 → 2 → 6 → 10 pixels. O brilho se move com o giro.']]) +
    `<img class="center-img" src="${M('e616b4f1-6629-41d0-ab21-e60c275a874e.png')}" alt="Esquema do giro">
     <h2>1. Duplique o quadro</h2>` + media(M('9a08c77d-6673-48c9-b985-0fffd72c6af7.png'), '<p>Clique em <strong>Duplicate frame</strong> (duplicar quadro). Agora você tem o quadro 2.</p>') +
    `<h2>2. Quadro 2: a moeda estreita</h2><p>Apague os lados. Desenhe o contorno com <strong>8 pixels de largura</strong>, a mesma altura. Sombra à direita, luz em cima à esquerda.</p><p>⏰ Chegou o horário que o seu tutor deu? Termine o quadro 2 e depois vá para o card 8.</p>
     <h2>3. Quadro 3: a borda</h2><p>Duplique o quadro 2. Deixe-o com <strong>2 pixels de largura</strong>: uma linha dourada com o lado direito escuro.</p>
     <h2>4. Quadro 4 e Play</h2><p>Duplique o quadro 2 e arraste a cópia para o fim. Clique em <strong>Play</strong> e ajuste a velocidade.</p>` +
    purple('⏳ <strong>Terminou antes?</strong> Tente o próximo nível ou desenhe um cristal brilhante.') +
    `<img class="center-img" src="${M('8c4d1ccc-8a8d-435d-bc5a-696112734647.gif')}" alt="" style="max-width:120px;image-rendering:pixelated">` +
    stuck('<p><strong>Não encontro o Duplicate frame.</strong> Olhe embaixo do canvas, ao lado dos quadros.</p><p><strong>A moeda pula para cima ou para baixo.</strong> A altura mudou em um quadro. Compare as linhas de cima e de baixo com o quadro 1.</p><p><strong>Parece fina, não girando.</strong> Mantenha a sombra do lado direito em todos os quadros.</p>')
  },

  /* ---------- 8 ---------- */
  { title:'Confira a sua animação ✅', html:
    cn('Confira a sua animação', '47–50 · alunos sozinhos',
      'O aluno toca a animação e confere com a lista. Corrige uma coisa, se precisar.',
      '“Qual ponto foi o mais difícil de marcar?”',
      [['A moeda pula no loop','A altura mudou em um quadro. Compare as linhas de cima e de baixo com o quadro 1.'],['Só um quadro','Tudo bem, pouco tempo. Card 9: publique um PNG.']],
      'Todos os pontos estão marcados, ou o aluno sabe qual não está e por quê.',
      'Um Play e a lista. Correções só para um pulo para cima ou para baixo.') +
    banner(H) +
    `<h1>Confira a sua animação ✅</h1><p class="lead-line">⏱ 3 minutos · 🎨 Trilha pixel: 7 de 8</p>` +
    media(M('f3a19d95-0878-4094-9a4b-093186042076.gif'), '<p>Clique em <strong>Play</strong>. Assista 3 vezes e marque o que é verdade.</p>', 'narrow') +
    checklist(['Dá para ver claramente que é uma moeda de ouro','A altura é a mesma em todos os quadros','A sombra está à direita em todos os quadros','A velocidade parece boa','O loop não tem pulo de repente']) +
    stuck('<p><strong>A moeda pula para cima ou para baixo.</strong> Compare as linhas de cima e de baixo de cada quadro com o quadro 1 e corrija.</p><p><strong>Só tenho um quadro.</strong> Tudo bem. No card 9, salve e publique um PNG.</p>')
  },

  /* ---------- 9 ---------- */
  { title:'Salvar e publicar 💾', html:
    cn('Salvar e publicar', '50–55 · alunos sozinhos',
      'O aluno salva o GIF no computador, publica a moeda no Sparks (privado está ok) e cola o link aqui. <strong>Por que o arquivo:</strong> um desenho publicado no Pixel Studio não abre de novo no Studio. Para mudar depois, o aluno importa o arquivo salvo em um novo canvas.',
      'abra o link que o aluno colou.',
      [['Não encontra o GIF no computador','A pasta Downloads. Já publicou? Abra a moeda no Sparks e baixe pela página dela.'],['Não sabe qual público escolher','Privado está ok. Você vê de qualquer jeito.'],['Só um quadro','Salve um PNG em vez de um GIF e depois publique.'],['O Pixel Studio nunca abriu','O aluno envia uma foto da moeda de papel.']],
      'O link abre a moeda no Sparks. O GIF (ou PNG) está no computador: peça ao aluno para mostrar o arquivo.',
      'A publicação nunca é cortada. Se o tempo acabar, termine a publicação na apresentação, card 10.') +
    banner(H2) +
    `<h1>Salvar e publicar 💾</h1><p class="lead-line">⏱ 5 minutos · 🎨 Trilha pixel: 8 de 8</p>
     <h2>1. Salve o GIF no seu computador</h2>` +
    media(M('993b55f8-6f64-410d-a5c9-28b5825a09fd.png'), '<p>Clique no botão de download no topo. Escolha <strong>GIF</strong> e salve em <strong>Downloads</strong>. Só um quadro? Escolha <strong>PNG</strong>.</p>') +
    `<p>Guarde este arquivo: uma moeda publicada não abre de novo no Studio.</p><h2>2. Publique no Sparks</h2>` +
    media(M('abaf9cc9-5940-4631-b366-3621d12e3c6e.png'), '<p>Clique em <strong>Publish</strong> (publicar) no canto superior direito. Escreva uma frase sobre a sua moeda. <strong>Private</strong> (privado) está ok. Clique em <strong>Publish</strong>.</p>') +
    `<h2>3. Cole o link da sua moeda</h2><p>Abra a sua moeda no Sparks. Copie o endereço do navegador.</p>` +
    input('Cole o link da sua moeda no Sparks') + `<p>Clique em <strong>Submit</strong> (enviar)!</p><p>🖍 <strong>Sem Pixel Studio hoje?</strong> Envie uma foto da sua moeda de papel.</p>` + fileBox() +
    stuck('<p><strong>Não encontro o meu GIF.</strong> Olhe em <strong>Downloads</strong>. Já publicou? Abra a sua moeda no Sparks e baixe pela página dela.</p><p><strong>Qual público?</strong> Escolha <strong>Private</strong>. O seu tutor consegue ver mesmo assim.</p>')
  },

  /* ---------- 10 ---------- */
  { title:'Moedas e próxima aula 🪙', html:
    tnotes(`<h2>Card “Moedas e próxima aula”</h2><p><strong>⏱ 55–60 · encerramento, com você</strong></p>${ol(['<strong>55–57 · A apresentação.</strong> Assista à moeda com o aluno. Feedback: nome + o que funcionou + uma dica. “Alex, o seu símbolo de raio fica claro mesmo pequeno. Dica: deixe a sombra um tom mais escura.” Não compare os alunos.','<strong>57–58 · Moedas.</strong> Pergunte quantas moedas o aluno tem.','<strong>58–59 · Reflexão.</strong> “Qual passo foi melhor? O que você mudaria no seu próximo elemento de jogo?”','<strong>59–60 · Tarefa de casa e próxima aula</strong>, uma frase para cada.'])}<p><strong>Sucesso:</strong> a moeda está clara, ela gira, o trabalho está publicado e o arquivo está salvo.</p>`) +
    banner(H2) +
    `<h1>Moedas e próxima aula 🪙</h1><p>Mostre a sua moeda ao seu tutor.</p><h2>Pegue uma moeda para cada passo que você fez</h2>` +
    checklist(['🪙 Criei um canvas 16 × 16','🪙 Desenhei um contorno em degraus','🪙 Adicionei dourado, um símbolo, uma sombra e um brilho','🪙 A minha moeda gira','🪙 Salvei e publiquei a minha moeda']) +
    media(M('76f8f901-e3eb-4530-85ca-9bcf13cc0ab3.gif'), '<p>💬 Conte ao seu tutor: qual passo foi melhor?</p>', 'narrow') +
    `<h2>🚀 O que vem agora?</h2>` + cols(['<h3>🔭 Próxima aula</h3>O seu próprio herói de anime em um canvas 64 × 64.', '<h3>⚡ Tarefa de casa</h3>Uma nuvem ou um arbusto para o seu jogo. Cerca de 20 minutos.'])
  },

  /* ---------- 11 ---------- */
  { title:'Tarefa de casa: um elemento de fundo ⛅', html:
    tnotes(`<h2>Card “Tarefa de casa”</h2><p><strong>🎯</strong> Uma nuvem ou um arbusto 32×32 para o runner, com os passos da aula: contorno, preenchimento, sombra, brilho, luz de cima à esquerda. Publicado no Sparks (privado está ok), PNG salvo no computador.</p><p><strong>Conferir:</strong> o link abre. A silhueta fica clara sem legenda. Pelo menos um tom escuro e um claro, luz de cima à esquerda. 🟡 os dois objetos. 🔴 um GIF de 2 quadros.</p><p><strong>Feedback:</strong> nome + o que funcionou + uma dica.</p>`) +
    banner(H2) +
    `<h1>Tarefa de casa: um elemento de fundo ⛅</h1><p>Crie uma pequena parte do mundo do seu jogo, não um fundo inteiro.</p>` +
    media(M('e2c57e0a-1318-4cc7-b547-f3c5eac1b09f.jpg'), '<p>Uma nuvem ou um arbusto, em um canvas <strong>32 × 32</strong>. Use os mesmos passos da sua moeda: contorno, preenchimento, sombra, brilho. Luz de cima à esquerda!</p>') +
    `<h2>1. Escolha o seu nível</h2>` +
    choice([['🟢 Um objeto','Uma nuvem ou um arbusto.'],['🟡 Dois objetos','Uma nuvem e um arbusto, com a mesma cor de contorno e a mesma luz.'],['🔴 Ele se move','Adicione um segundo quadro: o arbusto balança com o vento, ou a nuvem flutua 1 pixel. Salve como GIF.']]) +
    `<h2>2. Salve e publique</h2><p>Salve um <strong>PNG</strong> no seu computador (um GIF para 🔴). Depois, clique em <strong>Publish</strong> no Sparks, <strong>Private</strong> está ok.</p>
     <h2>3. Cole o link</h2>` + input('Cole o link do seu trabalho no Sparks') + `<p>Clique em <strong>Submit</strong>!</p>
     <h2>✅ Confira</h2>` + checklist(['A forma fica clara sem legenda','Tem um tom escuro e um tom claro','A luz vem de cima à esquerda','O arquivo está salvo no meu computador'])
  }
  ];
};

/* =========================================================
   GUIDED TOUR STEPS
   Translate title, text and btn. Keep target / accept / read / side / wide / next / last as they are.
   ========================================================= */
CONTENT.guide = [
  { title:'Boas-vindas à sala de aula', next:true,
    text:'Este é o <b>Classroom</b>, pela sua visão de tutor. A Sofia entrou em uma aula no <b>novo formato</b>.<br><br>Tudo o que você precisa para dar a aula está <b>dentro dos cards da aula</b>. Vamos abri-los.<br><br><small>Use <b>← Voltar</b> e <b>Próximo →</b> para andar pelo guia quando quiser.</small>' },
  { title:'Abra os materiais da aula', target:'.tb-group', accept:['openTasks','toggleDropdown'],
    text:'Os materiais da aula estão em <b>Assignments</b>. Clique em <b>Assignments</b>.' },
  { title:'Escolha o primeiro card', target:'#dd-0', accept:['pickActivity:0'],
    text:'Esta é a lista de cards da aula, em ordem: 10 cards e a tarefa de casa.<br><br>Clique no <b>primeiro card</b>.' },
  { title:'Duas visões do mesmo card', next:true, wide:true,
    text:'Antes de continuar: você e a Sofia estão no mesmo card, mas não veem a mesma coisa.' +
      `<div class="views">
        <div class="view"><div class="vh">👩‍🏫 O que <b>você</b> vê</div>
          <div class="mock"><div class="m-tn">Teacher notes<small>só para você</small></div><div class="mk-c">Conteúdo do card</div></div></div>
        <div class="view"><div class="vh">👧 O que a <b>Sofia</b> vê</div>
          <div class="mock"><div class="mk-c">Conteúdo do card</div></div></div>
      </div>` +
      '<ul class="c-list"><li>Os blocos com a <b>borda laranja tracejada</b> são as <b>Teacher notes</b>. Neste curso, elas ficam no <b>topo</b> de cada card.</li><li>Só você as vê. A Sofia vê apenas o conteúdo do card.</li><li>Cada card tem as suas próprias notas: leia-as antes da aula.</li></ul>' },
  { title:'As notas da aula inteira', target:'#taskScroll', side:true, read:{ scope:'#tn-first' },
    text:'O primeiro card começa com as notas da <b>aula inteira</b>: como ela acontece, o <b>resultado principal 🏁</b> e cinco seções — o <b>roteiro da aula</b> com os minutos, o que fazer quando há <b>pouco tempo</b>, o que um aluno faz <b>enquanto espera</b>, o que conferir <b>antes da aula</b> e o que fazer <b>se a tecnologia falhar</b>.<br><br><b>Abra todas as seções</b> e <b>role até o fim das notas</b>.' },
  { title:'A abertura e o que a Sofia vê', target:'#taskScroll', side:true, read:{},
    text:'Depois vêm as notas <b>deste card</b>: a abertura, passo a passo — som e vídeo, o objetivo, o horário e a entrada no Sparks.<br><br>Abaixo está o card como a <b>Sofia</b> o vê. Role pelo <b>card inteiro</b>.' },
  { title:'Lead the group', target:'#leadToggle', accept:['toggleLead'],
    text:'Agora ative o <b>Lead the group</b> (liderar o grupo). Só você tem este botão.' +
      `<div class="lead-demo">
        <div><span class="ld-sw"></span><b>OFF</b> — você vai para outro card, e a Sofia fica onde estava.</div>
        <div><span class="ld-sw on"></span><b>ON</b> — cada card que você abre e cada rolagem que você faz, a Sofia vê ao mesmo tempo.</div>
      </div>` +
      'Clique no botão.' },
  { title:'A Sofia está seguindo você', target:'.vt.student', next:true,
    text:'O <b>Lead the group</b> está ativado ✅ A imagem da Sofia agora mostra <b>Seguindo o tutor</b>.<br><br>Use sempre que vocês passarem por um card juntos, para que a Sofia veja sempre o mesmo card que você.' },
  { title:'Próximo card', target:'#btnNext', accept:['nextTask'],
    text:'A seta para a direita leva você ao <b>próximo card</b>. Clique nela.' },
  { title:'Notas em todos os cards', target:'#taskScroll', side:true, read:{},
    text:'As notas de todos os cards têm a mesma estrutura:<ul class="c-list"><li>⏱ o <b>tempo</b> do card,</li><li>🎯 o <b>objetivo</b> dele,</li><li>👀 uma <b>pergunta de acompanhamento</b> para fazer,</li><li>e três seções: <b>Se um aluno pedir ajuda</b> · <b>Como saber se deu certo</b> · <b>Se um aluno estiver atrasado</b>.</li></ul>Leia o card até o fim.' },
  { title:'Continue', target:'#btnNext', accept:['nextTask'],
    text:'Clique em <b>Next task</b> para ir ao próximo card.' },
  { title:'Uma atividade interativa', target:'#taskScroll', side:true, read:{},
    text:'Este card tem uma atividade interativa: <b>colocar os passos em ordem</b>. Atividades como esta — testes, ordenar, relacionar, arrastar e soltar — <b>salvam o resultado automaticamente</b> na plataforma da Sofia.<br><br>Lembre-se: a Sofia precisa fazê-las na <b>própria</b> plataforma. Role até o fim do card.' },
  { title:'Vá direto para qualquer card', target:'#btnList', accept:['toggleDropdown'],
    text:'Você pode ir direto para qualquer card. Clique no <b>ícone de lista</b> ao lado de Assignments.' },
  { title:'Abra “Salvar e publicar”', target:'#dd-8', accept:['pickActivity:8'],
    text:'Clique em <b>“Salvar e publicar”</b>, card 9.' },
  { title:'Publicar, colar o link, Submit', target:'#taskScroll', side:true, read:{}, last:true, btn:'Concluir a Parte 1 ✓',
    text:'Aqui a Sofia salva o trabalho, publica no Sparks e cola o link.<br><br>Um <b>campo de link precisa de Submit</b>: se a Sofia não clicar, o link nunca chega até você. Publicar no Sparks e colar o link são <b>dois passos diferentes</b> — lembre a Sofia dos dois.<br><br>Role até o fim do card para concluir a Parte 1.' }
];

/* =========================================================
   FINISH SCREEN
   ========================================================= */
CONTENT.finish = {
  kicker: 'Parte 1 concluída',
  title: '🎓 Assim é uma aula no novo formato no Classroom',
  intro: 'Você viu como é uma aula no novo formato pela visão do tutor:',
  steps: [
    'A aula é uma série de <b>cards</b> em <b>Assignments</b>.',
    'As <b>Teacher notes</b> ficam dentro de cada card e só <b>você</b> as vê. O primeiro card tem as notas da aula inteira.',
    'As notas de cada card: ⏱ tempo, 🎯 objetivo, 👀 uma pergunta de acompanhamento e o que fazer se um aluno precisar de ajuda ou estiver atrasado.',
    'O <b>Lead the group</b> faz os alunos seguirem o card que você abre.',
    'As atividades interativas salvam automaticamente; <b>links e arquivos precisam de Submit</b>.'
  ],
  tip: '<b>Parte 2:</b> duas situações ao vivo. A Sofia vai pedir ajuda — você tem <b>30 segundos</b> para resolver cada uma.',
  explore: 'Explorar a sala de aula livremente →'
};
