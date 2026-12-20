/* ============================================================
   Classroom simulator · PART 2 (live situations) · SPANISH (LATAM) texts
   Shared by every course. The engine is assets/game.js.
   Translate only the text inside quotes / backticks. Keep {placeholders}, HTML tags,
   and file names unchanged.
   Note: Sofia's audio is in Spanish (audio/*_ESP.mp3); the "says" captions are shown on screen.
   ============================================================ */
window.GAME_TEXT = {
  startPart2: 'Comenzar la Parte 2: situaciones en vivo →',
  backCourses: '← Elegir otro curso',
  skipGuide: '¿Ya hiciste la guía? Ve directo a las situaciones en vivo →',
  shareTip: 'Compartir pantalla',
  annotTip: 'Anotar',
  chatTip: 'Chat',
  part: 'Parte 2 · Situación {n}/{total}',
  score: '⭐ {n}/{total}',
  timer: '⏱ {s} s',

  intro: {
    kicker: 'Parte 2',
    title: '🎮 Situaciones en vivo',
    text: 'Ahora la clase es en vivo. Sofia te va a pedir ayuda <b>dos veces</b>. Escúchala y resuelve cada situación con las herramientas de Classroom.',
    rules: [
      '🔊 <b>Sube el volumen</b> y escucha con atención: Sofia habla.',
      '⏱ Tienes <b>30 segundos</b> para cada situación. El tiempo empieza cuando ella termina de hablar.',
      '🧰 Usa lo que usarías en una clase real: el <b>chat</b>, <b>compartir pantalla</b> y la herramienta de <b>anotación</b>, <b>Lead the group</b>.',
      '⭐ Cada situación que resuelves te da un punto. Necesitas resolver <b>las dos (2 de 2)</b> para terminar el simulador.'
    ],
    btn: 'Comenzar la situación 1 →'
  },

  alert: '🔔 <b>¡Sofia necesita ayuda!</b> Tienes <b>30 segundos</b> para resolverlo.',
  sharing: '🔴 Estás compartiendo tu pantalla',
  stopShare: 'Dejar de compartir',
  annotOn: '✏️ Anotación activada: haz clic en la pantalla para señalar algo.',
  annotNeedsShare: 'Primero comparte tu pantalla para usar la herramienta de anotación.',
  chatTitle: 'Chat',
  chatPh: 'Escribe un mensaje…',
  send: 'Send',
  you: 'Tú',

  situations: [
    { audio: 'audio/Situation_1_ESP.mp3',
      says: '¡Necesito ayuda, por favor! No encuentro dónde ver las actividades. Solo veo tu cámara.',
      badge: '📷 Vista Aula',
      reply: '¡Ah, ya lo veo! Estoy en Tareas. ¡Gracias! 😊',
      win: { title: '¡Muy bien!', text: 'Sofia seguía en la vista <b>Aula</b>, donde solo ve las cámaras. Las actividades están en la pestaña <b>Tareas</b>, y ahora ya está ahí.' },
      fail: { title: '¡Buen intento!', text: 'Sofia seguía en la vista <b>Aula</b>, así que solo veía las cámaras. Lo que podías hacer:',
        options: ['💬 <b>Escribir en el chat</b> que abra la pestaña <b>Tareas</b>.', '🖥️ <b>Compartir tu pantalla</b> y, con la herramienta de <b>anotación</b>, señalar la pestaña <b>Tareas</b>.'] } },
    { audio: 'audio/Situation_2_ESP.mp3',
      says: '¡Necesito ayuda! Estoy perdida. La actividad que veo en mi pantalla no coincide con lo que estás explicando.',
      badge: '👀 En otra tarjeta',
      reply: '¡Ahora veo la misma tarjeta que tú! 👍',
      win: { title: '¡Muy bien!', text: 'Sofia estaba en Tareas, pero no te estaba <b>siguiendo</b>. Con <b>Lead the group</b> activado, ve la misma tarjeta que tú, vayas a donde vayas.' },
      fail: { title: '¡Buen intento!', text: 'Sofia estaba en Tareas, pero en otra tarjeta: no te estaba siguiendo. Lo que podías hacer:',
        options: ['🔗 Activar <b>Lead the group</b> (modo seguimiento): Sofia ve la misma tarjeta que tú y, cuando te mueves, ella también se mueve.'] } }
  ],
  next: 'Siguiente situación →',
  seeResult: 'Ver mi resultado →',

  end: {
    kicker: 'Simulador completado',
    title: '🏆 ¡Completaste el simulador de Classroom!',
    score: 'Resolviste {n} de {total} situaciones.',
    text: '<p>Ahora cierra esta ventana con <b>✕ Cerrar</b> arriba y responde la <b>encuesta final</b> en la capacitación.</p>',
    replay: '↺ Jugar las situaciones de nuevo',
    explore: 'Explorar el aula libremente →',
    /* Fewer than 2 points: the simulator is not finished */
    failKicker: 'Todavía no terminaste',
    failTitle: '🔁 ¡Casi! Intenta las situaciones de nuevo',
    failText: '<p>Necesitas resolver <b>las dos situaciones</b> para terminar el simulador.</p><p>🔊 <b>Sube el volumen</b> y escucha con atención lo que dice Sofia — luego piensa: ¿qué herramienta de Classroom lo resuelve?</p>',
    tryAgain: '↺ Intentar las situaciones de nuevo'
  }
};
