/* ============================================================
   Classroom simulator · PART 2 (live situations) · PORTUGUÊS (Brasil)
   Shared by every course. The engine is assets/game.js.
   Translate only the text inside quotes / backticks. Keep {placeholders}, HTML tags,
   and file names unchanged.
   Sofia's audio stays in English; the "says" lines are her on-screen captions.
   ============================================================ */
window.GAME_TEXT = {
  startPart2: 'Iniciar a Parte 2: situações ao vivo →',
  backCourses: '← Escolher outro curso',
  skipGuide: 'Já fez o guia? Vá direto para as situações ao vivo →',
  shareTip: 'Compartilhar tela',
  annotTip: 'Anotar',
  chatTip: 'Chat',
  part: 'Parte 2 · Situação {n}/{total}',
  score: '⭐ {n}/{total}',
  timer: '⏱ {s}s',

  intro: {
    kicker: 'Parte 2',
    title: '🎮 Situações ao vivo',
    text: 'Agora a aula está ao vivo. A Sofia vai pedir a sua ajuda <b>duas vezes</b>. Escute o que ela diz e resolva cada situação com as ferramentas do Classroom.',
    rules: [
      '🔊 <b>Aumente o volume</b> e escute com atenção: a Sofia fala (em inglês, com legendas).',
      '⏱ Você tem <b>30 segundos</b> para cada situação. O tempo começa quando ela termina de falar.',
      '🧰 Use o que você usaria em uma aula real: o <b>chat</b>, o <b>compartilhamento de tela</b> e a ferramenta de <b>anotação</b>, o <b>Lead the group</b>.',
      '⭐ Cada situação resolvida vale um ponto. Você precisa resolver <b>as duas (2 de 2)</b> para concluir o simulador.'
    ],
    btn: 'Iniciar a situação 1 →'
  },

  alert: '🔔 <b>A Sofia precisa de ajuda!</b> Você tem <b>30 segundos</b> para resolver.',
  sharing: '🔴 Você está compartilhando a sua tela',
  stopShare: 'Parar de compartilhar',
  annotOn: '✏️ Anotação ativada: clique na tela para apontar algo.',
  annotNeedsShare: 'Primeiro compartilhe a sua tela para usar a ferramenta de anotação.',
  chatTitle: 'Chat',
  chatPh: 'Escreva uma mensagem…',
  send: 'Send',
  you: 'Você',

  situations: [
    { audio: 'audio/Situation_1.mp3',
      says: 'Preciso de ajuda, por favor! Não encontro onde ver as atividades. Só consigo ver a sua câmera.',
      badge: '📷 Visão do Classroom',
      reply: 'Ah, agora estou vendo! Estou em Assignments. Obrigada! 😊',
      win: { title: 'Ótima escolha!', text: 'A Sofia ainda estava na visão <b>Classroom</b>, onde só vê as câmeras. As atividades ficam na aba <b>Assignments</b>, e agora ela está lá.' },
      fail: { title: 'Boa tentativa!', text: 'A Sofia ainda estava na visão <b>Classroom</b>, então só via as câmeras. O que você poderia ter feito:',
        options: ['💬 <b>Escrever no chat</b> que ela deve abrir a aba <b>Assignments</b>.', '🖥️ <b>Compartilhar a sua tela</b> e, com a ferramenta de <b>anotação</b>, apontar a aba <b>Assignments</b>.'] } },
    { audio: 'audio/Situation_2.mp3',
      says: 'Preciso de ajuda! Estou perdida. A atividade que estou vendo na minha tela não é a que você está explicando.',
      badge: '👀 Em outro card',
      reply: 'Agora vejo o mesmo card que você! 👍',
      win: { title: 'Ótima escolha!', text: 'A Sofia estava em Assignments, mas não estava <b>seguindo</b> você. Com o <b>Lead the group</b> ativado, ela vê o mesmo card que você, aonde quer que você vá.' },
      fail: { title: 'Boa tentativa!', text: 'A Sofia estava em Assignments, mas em outro card: ela não estava seguindo você. O que você poderia ter feito:',
        options: ['🔗 Ativar o <b>Lead the group</b> (modo seguir): a Sofia vê o mesmo card que você e, quando você muda de card, ela muda junto.'] } }
  ],
  next: 'Próxima situação →',
  seeResult: 'Ver o meu resultado →',

  end: {
    kicker: 'Simulador concluído',
    title: '🏆 Você concluiu o simulador do Classroom!',
    score: 'Você resolveu {n} de {total} situações.',
    text: '<p>Agora feche esta janela com <b>✕ Fechar</b> no topo e responda à <b>pesquisa final</b> no treinamento.</p>',
    replay: '↺ Jogar as situações de novo',
    explore: 'Explorar a sala de aula livremente →',
    /* Fewer than 2 points: the simulator is not finished */
    failKicker: 'Ainda não concluído',
    failTitle: '🔁 Quase! Tente as situações de novo',
    failText: '<p>Você precisa resolver <b>as duas situações</b> para concluir o simulador.</p><p>🔊 <b>Aumente o volume</b> e escute com atenção o que a Sofia diz — depois pense: qual ferramenta do Classroom resolve isso?</p>',
    tryAgain: '↺ Tentar as situações de novo'
  }
};
