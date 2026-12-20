/* =====================================================================
   LA CLASE EN EL BO — CONTENIDO DE LA CAPACITACIÓN (Español LATAM)
   Motor: assets/engine.js · tarjetas de ejemplo: las tarjetas REALES de la Clase 1 de Code & Game lvl 1 (2238, en español) en bo-copy/
   (bloques t:"bocard"; it → curso 2330, pl → 2331, cualquier otro idioma → 2328 en inglés)
   Un idioma nuevo = copia este archivo como content-xx.js, tradúcelo, pon lang: "xx"
   y agrega el idioma a TRAINING_LANGS en index.html.
   - Traduce SOLO el texto entre comillas. No cambies claves, ids, flags, enlaces,
     nombres de archivo, etiquetas HTML ni los números después de  a:  (0 = primera opción).
   - Verificaciones del módulo: todas las opciones de una pregunta tienen más o menos
     la MISMA longitud. El tutor responde todas las preguntas y luego revisa: solo se
     muestra el puntaje, ninguna respuesta se marca como correcta o incorrecta.
     Para aprobar: passPct (80%).
   - Cada paso tiene tres partes: exp (Explicación) · ex (Ejemplo) · you (Tu turno).
   - Recorrido bloqueado: la encuesta inicial abre el paso 1, y cada paso se abre solo
     cuando se resuelve “Tu turno” del paso anterior.
   - Los ids de las preguntas de las encuestas (start / final) NO se traducen: son las
     columnas de los resultados.
   ===================================================================== */
window.EM2 = {
  id: "ih-em-model-v2",            // LMS training id
  lang: "es",
  title: "Enseñar con la clase en el BO",
  chip: "Capacitación para tutores · Nuevo formato de clase",
  footer: "kodland · Enseñar con la clase en el BO",
  passPct: 80,
  // Web App URL (Google Apps Script) de la hoja de Google de las encuestas IH (una pestaña por capacitación + encuesta).
  // La misma URL en todos los idiomas. Vacía = las respuestas solo van al LMS (evento postMessage "survey").
  surveyUrl: "https://script.google.com/macros/s/AKfycbyqcgAH0k4lQ93-Ilt4N1FZfYffj_ubiLuj0S_3eNAGYh-VuoHjmt-7tX3Px_k9xgE-/exec",

  ui: {
    stepOf: "Paso {n} de {total}",
    nextUp: "Lo que sigue",
    finish: "Terminar la capacitación",
    back: "← Atrás",
    next: "Continuar →",
    start: "¡Empecemos! →",
    welcome: "Bienvenida",
    done: "Listo",
    keyTakeaway: "Idea clave:",
    howTitle: "Todos los pasos funcionan igual",
    outcomesTitle: "Al final de esta capacitación vas a poder:",
    secs: {
      exp: ["💡", "Explicación", "Lo que necesitas saber"],
      ex:  ["👀", "Ejemplo", "Míralo en la clase real"],
      you: ["✍️", "Tu turno", "Pruébalo tú"]
    },
    viewTutor: "👩‍🏫 Lo que ves tú",
    viewStudent: "🧒 Lo que ve el estudiante",
    tagStudent: "🧒 Vista del estudiante",
    tagNotes: "👩‍🏫 Teacher notes",
    tagTutor: "👩‍🏫 Vista del tutor",
    realCard: "Tarjeta real:",
    cardOf: "{course} · Clase {lesson} · tarjeta {n}.",
    lookHere: "👀 Mira aquí",
    quizRight: "✅ ¡Correcto! ",
    quizWrong: "❌ Incorrecto. Repasa el contenido de arriba y vuelve a intentarlo.",
    wrongMark: "❌ Incorrecto",
    checkAnswers: "Revisar mis respuestas",
    answered: "{n}/{total} respondidas",
    retry: "↺ Intentar de nuevo",
    checkPass: "✅ {right}/{total} correctas. ¡Muy bien!",
    checkFail: "❌ {right}/{total} correctas. Necesitas {pct}%. Vuelve a mirar el contenido de arriba e inténtalo de nuevo.",
    checkLocked: "🔒 Primero encuentra el material de la clase en el BO.",
    surveyTag: "Tu opinión · no hay respuestas incorrectas",
    lockRule: "Cada paso se abre cuando resuelves “Tu turno” del paso anterior.",
    lockedNext: "Resuelve “Tu turno” para abrir el siguiente paso.",
    lockedStep: "🔒 Este paso se abre cuando resuelves “Tu turno” del paso anterior.",
    startLocked: "Responde la encuesta de arriba para empezar la capacitación.",
    simOpen: "▶ Abrir el simulador",
    simReopen: "↺ Abrir el simulador otra vez",
    simDone: "✅ Simulador completado",
    simTodo: "○ Simulador pendiente",
    winTodo: "El simulador está abierto. Cuando termines, aparecerá un mensaje aquí.",
    winDone: "✅ ¡Listo! Cierra esta ventana con ✕ Cerrar y sigue con la capacitación.",
    zoom: "Zoom",
    surveyMulti: "Elige todas las que correspondan.",
    surveyWrite: "Escribe aquí…",
    surveyOptional: "opcional",
    surveySend: "Enviar mis respuestas",
    surveyMissing: "Por favor, responde todas las preguntas que no son opcionales.",
    surveyThanks: "✅ <b>¡Gracias!</b> Tus respuestas se enviaron.",
    finalTitle: "¡Completaste la capacitación! 🎉",
    finalText: "<b>Siguiente paso: completa la DST.</b> Vuelve a la <b>plataforma LMS</b> y responde la DST, la prueba final de esta capacitación.",
    close: "Cerrar",
    menu: "Menú",
    menuHide: "Ocultar el menú: el contenido usa toda la pantalla",
    menuShow: "Mostrar el menú",
    reviewMode: "Modo revisión",
    reviewTip: "Todos los pasos están abiertos y todas las pruebas ya están completas con sus respuestas correctas, para que puedas revisar el contenido libremente. No se guarda nada ni se envía al LMS.",
    videoOpen: "Abrir en una pestaña nueva ↗",
    devLink: "🛠 Desarrollador",
    devAll: "Marcar todo como hecho",
    // Se muestra arriba de cada video solo en las versiones traducidas (los videos están en inglés).
    // Indica qué idioma elegir: el idioma de este archivo.
    subsTip: "<b>El video está en inglés.</b> Activa los subtítulos automáticos: haz clic en <b>CC</b> (o en ⚙️ → Subtítulos → Traducir automáticamente) y elige <b>Español</b>.",
    // Encuesta inicial: quién eres (va con tus respuestas a la hoja de resultados)
    emailLabel: "Tu correo corporativo de Kodland",
    emailPlaceholder: "name.surname@kodland.org",
    emailError: "Por favor, escribe tu correo corporativo de Kodland (termina en @kodland…).",
    regionLabel: "Tu región",
    regionPlaceholder: "Elige tu región…",
    regionError: "Por favor, elige tu región.",
    // [id (NO traducir), nombre visible]
    regions: [["brazil", "Brasil"], ["latam", "LATAM (incl. España)"], ["mena", "MENA"], ["italy", "Italia"], ["poland", "Polonia"], ["uk", "Reino Unido"], ["usa", "EE. UU."], ["indonesia", "Indonesia"], ["gcc", "GCC"], ["cis", "CEI"]]
  },

  intro: {
    kicker: "Capacitación para tutores",
    title: "Enseñar con la clase en el BO",
    lead: "¡Bienvenido/a! Los cursos con el nuevo formato funcionan un poco distinto: no hay manual en la Wiki ni presentación, porque toda la clase vive en el BO. En unos 75 minutos te mostramos dónde encontrarla, cómo prepararla, cómo guiarla en Classroom, cómo aprenden tus estudiantes en este formato y cómo crean en Kodland Sparks. Y vas a practicar todo tú mismo/a, paso a paso.",
    meta: ["⏱ Unos 75 min", "10 pasos", "Práctica en el BO, en Sparks y en Classroom", "Verificaciones cortas del módulo", "2 encuestas cortas"],
    outcomes: [
      "Encontrar y preparar cualquier clase en el BO, con las Teacher notes como guía",
      "Guiar a tu grupo en Classroom sin diapositivas, y asegurarte de que se entregue cada proyecto",
      "Enseñar para que tus estudiantes exploren, creen sus propios proyectos y los compartan en Kodland Sparks"
    ],
    // Ventana emergente cuando el tutor hace clic en “¡Empecemos!” (antes del paso 1)
    warn: { title: "Antes de empezar",
      html: "Haz cada verificación y cada tarea práctica con cuidado. Si las tareas no se completan correctamente, se te pedirá <b>repetir la capacitación</b>.",
      btn: "¡Vamos!" }
  },

  /* La encuesta inicial (página de Bienvenida): “¡Empecemos!” se abre cuando se envía */
  surveys: {
    start: { id: "start", identity: true, e: "👋", title: "Antes de empezar: un breve check-in",
      intro: "Tu correo y tres preguntas cortas. No hay respuestas correctas ni incorrectas: solo nos ayudan a acompañarte mejor.",
      questions: [
        { id: "feeling", type: "choice", q: "¿Cómo te sientes ahora con la idea de dar clases con el nuevo formato?",
          o: ["😟 Preocupado/a", "😐 Inseguro/a", "🙂 Tranquilo/a", "🤩 Entusiasmado/a"] },
        { id: "formats", type: "multi", q: "¿En qué formatos has dado clases?",
          o: ["📚 Tradicional (Wiki + presentaciones)", "👥 Paralelo", "🧩 Nuevo modelo (instrucciones en la plataforma)"] },
        { id: "confidence", type: "scale", q: "¿Qué tan seguro/a te sientes al dar clases con los nuevos modelos?",
          low: "Nada", high: "Totalmente" }
      ]}
  },

  steps: [
    /* ================= 1 ================= */
    { id: "bo", t: "De la Wiki al BO", k: "5 min",
      bridge: "Empecemos por el cambio más grande: dónde vive la clase ahora, y por qué.",
      exp: [
        { t: "html", html: "<p>Hasta ahora, tu clase estaba repartida en varios lugares: el <b>manual en la Wiki</b> para ti y, en el BO, la <b>presentación</b> que compartías en pantalla, los materiales del curso y las instrucciones para los estudiantes. En el nuevo formato no hay manual en la Wiki ni presentación, y es a propósito: no falta nada.</p>" },
        { t: "ba", before: ["Antes", ["Antes encontrabas todo en el BO, pero te mandaba a distintos lugares: las instrucciones para dar la clase te llevaban a la <b>Wiki</b>, y la presentación con la teoría te llevaba a <b>Google Slides</b>", "Compartías tu pantalla y tus estudiantes miraban", "Para que las actividades se vieran como completadas, tenías que pedirles a tus estudiantes que hicieran clic en <b>Submit</b>"], "media/With_Wiki.png"],
                   now: ["Ahora", ["Todo el contenido de la clase está dentro de los <b>assignments</b>. Sin presentación, sin manuales en la Wiki", "En lugar de la Wiki, ahora tienes <b>Teacher notes</b> dentro de los assignments, y solo tú las ves", "En lugar de mostrar Google Slides, ahora usas un botón, <b>Lead the group</b> (más adelante verás cómo funciona): tus estudiantes ven tus tarjetas y siguen la clase", "Las respuestas de los tests se <b>guardan y se califican automáticamente</b>. Solo un enlace o un archivo de proyecto necesita el botón <b>Submit</b>"], "media/With_BO.png"] },
        { t: "html", html: "<p><b>Por qué es una buena noticia para ti</b></p><ul><li><b>Todo en un solo lugar.</b> Tu guía está justo al lado de la actividad de la que habla.</li><li><b>Tus estudiantes hacen, no solo miran.</b> Todos trabajan en la tarjeta, así que la clase es práctica desde el primer minuto.</li><li><b>Su trabajo cuenta.</b> Lo que los estudiantes hacen en las tarjetas se guarda en su trabajo en clase y en su tarea.</li><li><b>Siempre actualizado.</b> Cuando el equipo del curso mejora una tarjeta, ves la versión nueva al instante.</li></ul>" }
      ],
      ex: [
        { t: "callout", kind: "tip", e: "👆", html: "Pruébalo en el ejemplo: haz clic en <b>👩‍🏫 Lo que ves tú</b> y en <b>🧒 Lo que ve el estudiante</b>, y compara cómo ves <b>tú</b> la tarjeta y cómo la ve tu <b>estudiante</b> en Classroom." },
        { t: "bocard", task: 4, mode: "both", cap: "Una tarjeta, dos vistas: tú ves la actividad y, al final, las Notas para el tutor; tu estudiante ve solo la actividad." }
      ],
      you: [
        { t: "check", id: "wiki", title: "Verificación del módulo: de la Wiki al BO",
          intro: "Tres preguntas rápidas. Responde todas y luego revisa. Necesitas {pct}%.",
          fail: "❌ {right}/{total} correctas. Vuelve a mirar la explicación de arriba e inténtalo de nuevo.",
          questions: [
            { q: "Estás preparando una clase con el nuevo formato y no encuentras el manual de la Wiki ni la presentación. ¿Qué pasa?",
              o: ["Se perdieron, así que debes escribir a soporte",
                  "No existen: tu guía está en la clase del BO",
                  "Debes usar el manual de un curso parecido"],
              a: 1 },
            { q: "Ya no hay diapositivas. ¿Cómo siguen la clase tus estudiantes?",
              o: ["Compartes la página del BO en tu pantalla",
                  "Con Lead the group, ven tus tarjetas",
                  "Cada estudiante lee la Wiki por su cuenta"],
              a: 1 },
            { q: "Un estudiante responde las preguntas del test de una tarjeta. ¿Qué más debe hacer para que cuente?",
              o: ["Nada: las respuestas del test se guardan y califican solas",
                  "Hacer clic en Submit debajo del test, o se pierden",
                  "Enviarte una captura de las respuestas por el chat"],
              a: 0 }
          ]}
      ],
      key: "Sin Wiki ni diapositivas: la clase <b>son</b> las tarjetas del BO, y tu guía está <b>dentro</b> de ellas." },

    /* ================= 2 ================= */
    { id: "find", t: "Prepárate para la clase", k: "6 min",
      bridge: "Entonces, ¿dónde está el manual para preparar la clase? Buena noticia: ya no lo necesitas.",
      exp: [
        { t: "html", html: "<p class=\"bigq\">❓ Entonces, ¿cómo preparo la clase sin un manual?</p><p>Muy fácil: el contenido de <b>cada clase está en el BO</b>. Este video corto te muestra cómo encontrarlo:</p>" },
        { t: "callout", kind: "tip", e: "📝", html: "El video usa el curso <b>Pixel Art</b> como ejemplo. Encuentras la clase <b>de la misma forma en cada curso con el nuevo formato</b>, pero las notas pueden estar organizadas un poco distinto de un curso a otro: por ejemplo, la cantidad de desplegables no siempre es la misma." },
        { t: "video", src: "https://drive.google.com/file/d/15FygE2GD1DvcpDvNTQdJsFP9LQry-q15/preview",
          title: "Cómo encontrar el material de la clase en el BO",
          list: ["Abre el curso de tu grupo en el BO.",
                 "Abre la clase: sus tarjetas <b>son</b> la clase.",
                 "Empieza por la tarjeta 1: tiene las notas de toda la clase. En el ejemplo ves el resultado principal, la ruta de la clase, “Poco tiempo” y “Si falla la tecnología”; tu curso puede organizarlas un poco distinto."] },
        { t: "callout", kind: "tip", e: "🎬", html: "<b>Algunos cursos también tienen un video en las Teacher notes</b> que explica la clase. No todos los cursos con el nuevo formato lo tienen: si tu clase lo tiene, míralo cuando prepares. Es la forma más rápida de entender la clase antes de recorrer las tarjetas." },
        { t: "callout", kind: "warn", e: "⚠️", html: "Abre siempre el curso de <b>tu</b> grupo, en el idioma de tu grupo." },
        { t: "callout", kind: "ok", e: "🧭", html: "<b>Lo que sigue: tu turno.</b> Vas a practicar cómo encontrar las instrucciones de una clase en distintos cursos con el nuevo formato. En el camino, también vas a ver los distintos tipos de Teacher notes que puede tener un curso." }
      ],
      key: "El curso de tu grupo → la clase → <b>primero la tarjeta 1</b> (y el video de la clase en las notas, si lo hay), después cada tarjeta." },

    /* ================= 3 ================= */
    { id: "practice", t: "Práctica: encuentra una clase en el BO", k: "10 min",
      bridge: "¡Tu turno! Esta vez sin guía: encuentra tú solo/a el material de una clase en el BO.",
      exp: [
        { t: "html", html: "<p>Aquí tienes una copia del BO, tal como la vas a ver en tu trabajo. Se abre en una ventana dentro de la capacitación, con tres cursos del nuevo formato. Imagina que acabas de recibir un grupo nuevo de LatAm: estudian <b>Code & Game lvl 1</b>, en español.</p><div class=\"goal\">🎯 Tu tarea: encuentra el material de la <b>Clase 1 de Code & Game lvl 1</b> (el curso <b>[2238] Code & Game lvl 1 … [LatAm]</b>) y lee sus Notas para el tutor.</div><ul><li>Usa lo que viste en el video del paso 2. ¡Tú puedes!</li><li>Cuando abras el material correcto, un mensaje te lo dirá.</li><li>Después explora con libertad los otros cursos: <b>Vibe Coding</b> (en inglés, italiano y polaco) y <b>Game Studio Camp</b> (tiene un módulo de Pixel Art). Abre una clase en cada uno y compara sus notas con las de Code & Game.</li><li>Cierra la ventana con <b>✕ Cerrar</b> y responde la verificación del módulo.</li></ul>" }
      ],
      you: [
        { t: "boSim", flag: "boFound", msg: "bo-lesson-found", src: "bo-copy/index.html", e: "🗂️", badge: "El BO",
          title: "BO: encuentra el material de la clase",
          text: "Una copia del BO real. Encuentra la Clase 1 de Code & Game lvl 1 y lee sus Notas para el tutor; luego explora los otros cursos: unos 10 minutos.",
          doneText: "✅ Encontraste el material de la clase", todoText: "○ Encuentra el material de la clase en el BO",
          winTodo: "🎯 Encuentra el material de la Clase 1 de Code & Game lvl 1 [LatAm] y lee sus Notas para el tutor. Cuando lo encuentres, aparecerá un mensaje.",
          winDone: "✅ ¡Lo encontraste! Lee las Notas para el tutor, explora los otros cursos y luego cierra esta ventana con ✕ Cerrar y responde la verificación del módulo." },
        { t: "check", id: "bo", needs: "boFound", title: "Verificación del módulo: encontrar y preparar la clase",
          intro: "Cinco preguntas cortas sobre lo que encontraste en el BO. Responde todas y luego revisa. Necesitas {pct}%.",
          fail: "❌ {right}/{total} correctas. Abre el BO otra vez, mira las notas de los tres cursos e inténtalo de nuevo.",
          questions: [
            { survey: true, q: "¿Fue fácil encontrar el material de la clase en el BO?",
              o: ["Sí, lo encontré enseguida",
                  "Sí, después de uno o dos intentos",
                  "Me costó un rato encontrarlo",
                  "No, fue difícil encontrarlo"] },
            { q: "¿Qué camino te lleva al material de una clase en el BO?",
              o: ["La Wiki → el manual del curso → la página de la clase",
                  "Courses → el curso → Assignments → la actividad",
                  "El chat del grupo → el enlace que envió el coordinador",
                  "Mi perfil → Settings → Downloads → el archivo de la clase"],
              a: 1 },
            { q: "¿Cómo se llama el bloque donde encuentras qué hacer en cada tarjeta de la clase?",
              o: ["Lesson manual",
                  "Teacher notes",
                  "Study guide",
                  "Course plan"],
              a: 1 },
            { q: "¿Todos los cursos tienen las mismas Teacher notes?",
              o: ["Sí, todos los cursos usan las mismas secciones",
                  "No, las secciones cambian de un curso a otro",
                  "Solo los cursos del mismo grupo de edad"],
              a: 1 },
            { q: "¿En qué tarjeta encuentras el plan de toda la clase?",
              o: ["La tarjeta 1",
                  "La última tarjeta",
                  "La tarjeta de la tarea",
                  "Cualquier tarjeta al azar"],
              a: 0 }
          ]}
      ],
      key: "Si encontraste esta clase, puedes encontrar <b>cualquier</b> clase: Courses → el curso → Assignments → la actividad. Cada curso organiza sus notas a su manera." },

    /* ================= 4 ================= */
    { id: "notes", t: "Las notas de cada tarjeta", k: "5 min",
      bridge: "Después de la tarjeta 1, cada tarjeta tiene sus propias notas cortas. Cada parte responde una pregunta que te vas a hacer en plena clase.",
      exp: [
        { t: "html", html: "<p><b>En todos los cursos</b>, las notas de una tarjeta responden tres preguntas. Los nombres y el formato cambian de un curso a otro:</p>" },
        { t: "qa", items: [
          ["⏱ Tiempo", "“¿Paso 5 minutos aquí, o 20?”"],
          ["🎯 Objetivo de la tarjeta", "“¿Qué deben lograr mis estudiantes con esta tarjeta?”"],
          ["👩‍🏫 Qué debe hacer el profesor", "“¿Qué hago en esta tarjeta, paso a paso?”"]
        ]},
        { t: "html", html: "<p><b>Las notas extra y las pistas dependen del curso.</b> En <b>Code & Game lvl 1</b> (el ejemplo de abajo), las notas de cada tarjeta son un texto corto, al final de la tarjeta, sin secciones extra. Otros cursos agregan más secciones, con sus propios nombres y emojis. En Vibe Coding, por ejemplo, encuentras estas:</p>" },
        { t: "qa", items: [
          ["🖥 Show first (muestra primero)", "“¿Qué muestro en mi pantalla antes de que lo hagan mis estudiantes?”"],
          ["❓ Check (revisa)", "“¿Qué pregunto para ver si lo entendieron?”"],
          ["🤝 Common problems (problemas frecuentes)", "“Mi estudiante tiene este problema: ¿qué hago?”"],
          ["🧯 Plan B","“La herramienta o la IA no responde: ¿cómo sigue trabajando mi estudiante?”"]
        ]}
      ],
      ex: [
        { t: "bocard", task: 4, mode: "tutor", cap: "Lee las Notas para el tutor, al final de la tarjeta: el tiempo, qué explicar y mostrar, qué preguntar si hay un error, qué hacer si el grupo se atrasa y qué hacen quienes terminan antes." }
      ],
      you: [
        { t: "check", id: "notes", title: "Verificación del módulo: las notas de cada tarjeta",
          intro: "Dos preguntas de tus clases. Responde las dos y luego revisa. Necesitas {pct}%.",
          fail: "❌ {right}/{total} correctas. Vuelve a mirar la explicación de arriba e inténtalo de nuevo.",
          questions: [
            { q: "¿Qué partes encuentras en las notas de una tarjeta en todos los cursos?",
              o: ["Tiempo, objetivo de la tarjeta y qué debe hacer el profesor",
                  "Pregunta de seguimiento, ayuda al estudiante y resultado",
                  "Solo el tiempo: el resto de las notas está en la Wiki",
                  "Las respuestas de cada actividad de la tarjeta del estudiante"],
              a: 0 },
            { q: "Las notas de tu curso no tienen la sección “🤝 Common problems”. ¿Qué significa?",
              o: ["La tarjeta está rota: lo reportas a soporte",
                  "Nada está mal: las secciones extra varían por curso",
                  "Usas en su lugar las notas de otro curso"],
              a: 1 }
          ]}
      ],
      key: "Cada tarjeta: <b>tiempo, objetivo y qué haces tú</b>. Las pistas extra dependen del curso." },

    /* ================= 5 · Two types of activity ================= */
    { id: "submit", t: "Dos tipos de actividad", k: "6 min",
      bridge: "Antes de dejar las tarjetas: lo que tus estudiantes hacen en ellas tiene que quedar guardado. Así funciona.",
      exp: [
        { t: "html", html: "<p>Las tarjetas tienen <b>dos tipos de actividad</b>, y cada una se guarda de una forma distinta:</p>" },
        { t: "ba", before: ["✅ Se guarda automáticamente", ["Tests: opciones, ordenar, relacionar, arrastrar y soltar, listas de verificación", "Se guarda y se califica sola: el resultado aparece en la esquina superior derecha", "<b>Sin botón Submit</b>"]],
                   now: ["📤 Necesita Submit", ["Un <b>enlace</b> o un <b>archivo de proyecto</b>", "El estudiante hace clic en el botón azul <b>Submit</b>, justo al lado del campo", "<b>Sin Submit, no se guarda nada</b>, aunque el trabajo esté hecho en pantalla"]] },
        { t: "html", html: "<p>El proyecto es el corazón de la clase, así que asegúrate de que <b>cada</b> estudiante lo entregue. Y recuerda: en las clases en las que tus estudiantes publican un proyecto en Kodland Sparks, publicar <b>no</b> es entregarlo. Pegan el enlace en la tarjeta y hacen clic en <b>Submit</b>.</p>" }
      ],
      ex: [
        { t: "html", html: "<p><b>1. La plataforma real.</b> Esto es lo que ven tus estudiantes en sus tarjetas:</p>" },
        { t: "clips", items: [
          { src: "media/result_good_EM.mp4", tag: "✅ Se guarda automáticamente", cls: "ok", cap: "Las tarjetas en el lugar correcto se iluminan. El resultado aparece en la esquina superior derecha." },
          { src: "media/result_bad_EM.mp4", tag: "🔁 Se revisa sola", cls: "ok", cap: "Cada respuesta se revisa sola: el resultado se actualiza por sí mismo, sin Submit." },
          { src: "media/send_bottom.mp4", tag: "📤 Necesita Submit", cls: "ko", cap: "Un enlace o un archivo de proyecto: solo el botón junto al campo (<b>Submit</b> o <b>Send</b>) lo entrega: “Accepted”." }
        ]},
        { t: "html", html: "<p><b>2. Ahora pruébalo tú</b>, como estudiante, en una tarjeta como la real:</p>" },
        { t: "acts" }
      ],
      sub: { ex: "Primero la plataforma real, luego pruébalo" },
      you: [
        { t: "check", id: "submit", title: "Verificación del módulo: dos tipos de actividad",
          intro: "Tres situaciones de tus clases. Responde todas y luego revisa. Necesitas {pct}%.",
          fail: "❌ {right}/{total} correctas. Vuelve a probar la tarjeta de arriba e inténtalo otra vez.",
          questions: [
            { q: "Todos tus estudiantes pegaron el enlace de su proyecto en pantalla, pero al día siguiente no está el proyecto de nadie. ¿Por qué?",
              o: ["La actividad de la tarjeta estaba rota",
                  "Nadie hizo clic en Submit para entregarlo",
                  "El tutor cerró la clase demasiado pronto"],
              a: 1 },
            { q: "¿Cuál de estas necesita el botón Submit?",
              o: ["Un test con cuatro opciones",
                  "Ordenar los pasos de algo",
                  "El enlace a un proyecto"],
              a: 2 },
            { q: "Un estudiante publicó su proyecto. ¿Ya está entregado?",
              o: ["Sí, publicar es lo mismo que entregar",
                  "Solo si el proyecto es visible para todos",
                  "Todavía no: el enlace va en la tarjeta y Submit"],
              a: 2 }
          ]}
      ],
      key: "Los tests se guardan solos. Antes de cerrar, pregunta siempre: <b>“¿Todos entregaron su proyecto?”</b>" },

    /* ================= 6 · In Classroom: Lead the group ================= */
    { id: "lead", t: "En Classroom: Lead the group", k: "6 min",
      bridge: "Ya sabes dónde está el material y cómo se guarda el trabajo de tus estudiantes. Ahora veamos cómo se ve la clase en Classroom.",
      exp: [
        { t: "html", html: "<p class=\"bigq\">❓ Si todo el material está en el BO, ¿qué pasa en Classroom? ¿Sigo usando presentaciones?</p><p><b>Se acabaron las diapositivas.</b> Toda la clase está en la pestaña <b>Tareas</b> (Assignments) de Classroom, con las tarjetas, las explicaciones y las actividades.</p><p>Y para que todos te sigan, igual que con una presentación, Classroom tiene un botón en su barra: <b>Lead the group</b>. Siempre en este orden:</p><ol class=\"do\"><li><b>Primero</b>, abre la pestaña <b>Tareas</b> y abre una tarjeta.</li><li><b>Después</b>, haz clic en el botón <b>Lead the group</b> de la barra de Classroom.</li><li>Desde ese momento, tus estudiantes ven <b>automáticamente</b> lo que tienes abierto, y cada uno trabaja en su propia copia. No necesitas pedirles que abran ni activen nada.</li></ol><ul><li>Un estudiante que llega tarde entra directo a la tarjeta que tienes abierta.</li><li>Junto a cada nombre ves quién te sigue y quién trabaja por su cuenta.</li><li>Un estudiante puede hacer clic en <b>Work independently</b> y volver con <b>Return</b>.</li><li>Tus estudiantes nunca ven tus Teacher notes.</li></ul>" },
        { t: "callout", kind: "warn", e: "🎨", html: "<b>Dentro de las herramientas integradas, no se copia nada.</b> Lead the group lleva a tus estudiantes a la tarjeta que abres, pero lo que haces <b>dentro</b> de una herramienta, como el Studio integrado o Wordwall, no se repite en sus pantallas. Y al revés: si tus estudiantes están dibujando en el Studio integrado y tú te mueves con Lead the group activado, tus acciones pueden interferir con su dibujo. Mientras crean, quédate en su tarjeta." }
      ],
      ex: [
        { t: "callout", kind: "tip", e: "🎬", html: "Mira con atención el orden: <b>primero</b> la pestaña Tareas y una tarjeta, <b>después</b> el botón <b>Lead the group</b> de la barra de Classroom. Los estudiantes pasan solos a la misma actividad, sin hacer clic en nada, al ritmo del tutor." },
        { t: "video", src: "https://drive.google.com/file/d/1zCH9K3m9L1ccSflLVLIPPdefhj_iVx0P/preview", title: "Lead the group en acción" }
      ],
      you: [
        { t: "check", id: "leadgrp", title: "Verificación del módulo: Lead the group",
          intro: "Cuatro preguntas rápidas. Responde todas y luego revisa. Necesitas {pct}%.",
          fail: "❌ {right}/{total} correctas. Vuelve a mirar la explicación y el video, e inténtalo otra vez.",
          questions: [
            { q: "Quieres que todos te sigan. ¿En qué orden lo haces?",
              o: ["Activas Lead the group y luego pides que abran Tareas",
                  "Abres Tareas y una tarjeta, luego Lead the group en la barra",
                  "Compartes tu pantalla y luego envías a todos el enlace"],
              a: 1 },
            { q: "Lead the group está activado. ¿Pides a tus estudiantes que abran la pestaña Tareas?",
              o: ["Sí, o no van a ver la tarjeta que abres",
                  "No, ven automáticamente lo que tienes abierto",
                  "Solo a los estudiantes que llegaron tarde"],
              a: 1 },
            { q: "Con Lead the group activado, dibujas algo en el Studio integrado. ¿Qué ven tus estudiantes?",
              o: ["Tu dibujo aparece también en su Studio",
                  "La tarjeta, pero tus acciones en la herramienta no se repiten",
                  "Nada: su pantalla queda en blanco hasta que terminas"],
              a: 1 },
            { q: "Lead the group está activado y un estudiante hace clic en “Work independently”. ¿Qué pasa?",
              o: ["Sale de la clase y tiene que volver a entrar",
                  "Trabaja solo y ve un botón “Return”",
                  "Su trabajo deja de guardarse en la tarjeta"],
              a: 1 }
          ]}
      ],
      key: "Sin diapositivas: abre <b>Tareas</b> y una tarjeta, haz clic en <b>Lead the group</b> en la barra de Classroom, y todos ven lo que abres." },

    /* ================= 7 · How your students learn ================= */
    { id: "learn", t: "Cómo aprenden tus estudiantes", k: "10 min",
      bridge: "Ya sabes guiar la clase. Ahora lo más importante: <b>cómo</b> enseñas en este formato, para que tus estudiantes aprendan de verdad.",
      exp: [
        { t: "html", html: "<p>La plataforma es solo la mitad. En este formato tus estudiantes no copian lo que haces tú: <b>construyen su propio proyecto</b>, y tú los guías por un ciclo que se repite en cada clase:</p>" },
        { t: "cycle", cls: "loop", items: [
          ["Objetivo", "¿Qué voy a crear hoy?"],
          ["Primera versión", "Algo que funcione, aunque sea simple."],
          ["Problema", "Algo se rompe o no se ve bien."],
          ["Solución", "Descubren por qué y prueban una solución."],
          ["Mejora", "Lo hacen mejor, a su manera."],
          ["Muestra", "Lo presentan y reciben feedback."],
          ["Reflexión", "¿Qué hice? ¿Qué aprendí?"]
        ]},
        { t: "qa", cols: 2, items: [
          ["🔍 Déjalos explorar primero", "Dales a tus estudiantes la oportunidad de experimentar y descubrir por su cuenta. No les muestres enseguida cómo se hace, y no les des la respuesta “correcta”."],
          ["🐞 Los errores son parte del aprendizaje", "Cuando algo se rompe, no lo arregles por ellos. Pregunta: <i>¿Qué ves? ¿Por qué crees que pasa? ¿Qué vas a probar? ¿Funcionó?</i>"],
          ["🎨 Sus propias decisiones", "Cada proyecto debería ser distinto. No dictes ideas: deja que cada estudiante elija su héroe, su historia, su estilo."],
          ["🪜 Más ayuda al inicio, más libertad después", "Acompaña de cerca al principio del curso y de cada tarea, y luego da un paso atrás. Los estudiantes rápidos reciben una tarea extra o una versión más difícil del proyecto; a los que se atrasan, una pequeña pista a la vez, y el proyecto de respaldo cuando la clase lo tiene."],
          ["💬 Feedback desde tres lados", "De <b>ti</b> (nombre + lo que funcionó + un consejo), del <b>grupo</b> (en la muestra, y con reacciones y reseñas en Sparks) y del <b>propio estudiante</b> (en la reflexión)."],
          ["🤖 Usa la IA, de forma inteligente", "No dejes la IA afuera. Enseña el orden: <b>primero intentar, luego preguntar a la IA, y después decidir</b> qué tomar de su respuesta, y por qué."]
        ]},
        { t: "callout", kind: "tip", e: "🌟", html: "<b>Mostrar y publicar importan.</b> Cuando los estudiantes muestran su proyecto, reciben buen feedback y publican su trabajo, ven el resultado de su esfuerzo y cómo reaccionan los demás. Eso es lo que los mantiene motivados para seguir aprendiendo." }
      ],
      ex: [
        { t: "video", src: "https://drive.google.com/file/d/1Ri104o_dSwwbaE1j3ZBd66WlvBLyqlUL/preview",
          title: "Una clase real con el material en el BO",
          note: "Una clase real guiada con las tarjetas y Lead the group. No necesitas verla completa: mira el inicio, una tarjeta y el cierre. Todos los cursos con el nuevo formato funcionan igual." }
      ],
      sub: { ex: "Una clase real" },
      you: [
        { t: "check", id: "learn", title: "Verificación del módulo: cómo aprenden tus estudiantes",
          intro: "Tres situaciones de tus clases. Responde todas y luego revisa. Necesitas {pct}%.",
          fail: "❌ {right}/{total} correctas. Vuelve a mirar la explicación de arriba e inténtalo de nuevo.",
          questions: [
            { q: "Un estudiante escribe: “Mi proyecto dejó de funcionar, ¿me lo arreglas?” ¿Qué haces primero?",
              o: ["Lo arreglas en su pantalla, para que no se atrase",
                  "Le preguntas qué ve, por qué pasa y qué va a probar",
                  "Le envías por el chat la solución lista de la tarjeta"],
              a: 1 },
            { q: "Ves que todos los proyectos de tu grupo son idénticos a tu ejemplo. ¿Qué debería cambiar?",
              o: ["Nada: el mismo proyecto es más fácil de revisar",
                  "Mostrar el ejemplo más tiempo, para que lo copien mejor",
                  "Dejar que cada estudiante elija su propia idea y estilo"],
              a: 2 },
            { q: "Un estudiante terminó la tarea mucho antes que los demás. ¿Qué haces?",
              o: ["Le das una tarea extra o una versión más difícil",
                  "Le pides que espere en silencio a que el grupo termine",
                  "Le pides que ayude haciendo las tareas de los demás"],
              a: 0 }
          ]}
      ],
      key: "Objetivo → primera versión → problema → solución → mejora → muestra → reflexión. <b>Ellos prueban, tú preguntas.</b>" },

    /* ================= 8 · Kodland Sparks ================= */
    { id: "sparks", t: "Kodland Sparks: donde crean los estudiantes", k: "10 min",
      bridge: "Algo nuevo de este formato: los proyectos que publican tus estudiantes van a un espacio nuevo, <b>Kodland Sparks</b>. Ahí no solo publican: también pueden crear casi cualquier tipo de proyecto de código o multimedia, ahí mismo. En este paso vas a aprender a moverte por Kodland Sparks, cómo se publica un proyecto y cómo lo comparten tus estudiantes.",
      exp: [
        { t: "html", html: "<p><b>Kodland Sparks</b> es la plataforma donde tus estudiantes <b>construyen</b> sus proyectos, los <b>publican</b> y reciben feedback de sus compañeros y de un mentor con IA. Ahí también vive su portafolio de todo el curso. Las tarjetas de la clase les dicen a tus estudiantes <b>cuándo</b> ir a Sparks, y el trabajo en sí ocurre ahí.</p>" },
        { t: "qa", cols: 2, items: [
          ["🧒 Cómo entran tus estudiantes", "Con <b>Sign in with Kodland</b>. El usuario y la contraseña de su plataforma Kodland se <b>completan automáticamente</b>: no tienen que escribir nada, y no hay un registro aparte."],
          ["👩‍🏫 Cómo entras tú", "Usas <b>tus propias credenciales</b>, distintas de las del BO. Te las da el <b>departamento de Operaciones o el de Enseñanza</b>. Mientras no las tengas, el video de abajo te muestra lo que hay dentro."]
        ]},
        { t: "html", html: "<p><b>Qué hacen tus estudiantes en Sparks</b></p><ul><li><b>📰 Feed:</b> ven los proyectos de sus compañeros, reaccionan a ellos y leen el feedback del mentor con IA.</li><li><b>📁 Mis proyectos:</b> todo lo que guardaron o publicaron, en un solo lugar.</li><li><b>🎨 Studio:</b> donde construyen en clase: juegos y apps web, Python, Scratch, pixel art, animación, música, skins.</li><li><b>🚀 Publicar proyecto:</b> comparten un proyecto terminado y eligen quién puede verlo (privado también está bien).</li><li><b>🏆 Desafíos:</b> tareas con revisión automática y cristales como premio.</li><li><b>🤖 Asistente de IA:</b> consejos, ideas y explicaciones. La IA propone, el autor decide.</li></ul><p>No hay los clásicos “me gusta”: los estudiantes dejan <b>reacciones</b> y <b>reseñas</b> cortas (impresión general, puntos fuertes, qué mejorar). Tus reseñas como tutor aparecen destacadas.</p>" },
        { t: "callout", kind: "warn", e: "🔗", html: "<b>Publicar en Sparks no es entregar.</b> No todas las clases incluyen publicar: las notas de la clase te dicen cuándo. Cuando sí, tus estudiantes publican su proyecto, luego pegan el enlace en la tarjeta de la clase y hacen clic en <b>Submit</b>. Son dos pasos distintos: recuérdales los dos." }
      ],
      ex: [
        { t: "callout", kind: "tip", e: "🔄", html: "<b>Sparks se actualiza todo el tiempo</b>, así que lo que ves puede verse un poco distinto del video. Es normal: las partes principales siguen iguales." },
        { t: "video", src: "https://drive.google.com/file/d/1isAQDb0ga-CaZnxQPCRKNqKqfP_GEh0R/preview",
          title: "Cómo funciona Kodland Sparks",
          note: "Un recorrido corto por la plataforma que usan tus estudiantes. Mira cómo <b>crean en el Studio</b>, <b>publican</b> su trabajo y arman la <b>página de su proyecto</b>." }
      ],
      you: [
        { t: "boSim", flag: "sparksSent", msg: "sparks-link-sent", src: "sparks-practice/index.html", e: "🚀", badge: "Práctica",
          title: "Ponte en el lugar del estudiante: entrega tu proyecto",
          text: "Un navegador como el de tus estudiantes: el espectáculo de baile está publicado en Kodland Sparks, y la tarjeta “Revisa y comparte tu espectáculo con el mundo” de Code & Game lvl 1 está abierta en otra pestaña. Copia el enlace del proyecto y entrégalo: unos 3 minutos.",
          doneText: "✅ Entregaste el proyecto", todoText: "○ Entrega el enlace del proyecto",
          winTodo: "🎯 Copia el enlace del proyecto en Sparks, pégalo en la tarjeta y haz clic en Enviar. Cuando esté entregado, aparecerá un mensaje aquí.",
          winDone: "✅ ¡Entregado! Cierra esta ventana con ✕ Cerrar y responde la verificación del módulo." },
        { t: "check", id: "sparks", title: "Verificación del módulo: Kodland Sparks",
          intro: "Cinco preguntas rápidas. Responde todas y luego revisa. Necesitas {pct}%.",
          fail: "❌ {right}/{total} correctas. Vuelve a mirar la explicación de arriba e inténtalo de nuevo.",
          questions: [
            { q: "Un estudiante hace clic en “Sign in with Kodland” en Sparks. ¿Qué tiene que escribir?",
              o: ["Un correo y una contraseña nuevos, para registrarse",
                  "Nada: su usuario de Kodland se completa solo",
                  "Tus credenciales de tutor, que le envías por chat"],
              a: 1 },
            { q: "Sparks se ve un poco distinto del video de esta capacitación. ¿Qué significa?",
              o: ["Nada está mal: Sparks se actualiza todo el tiempo",
                  "Abriste un sitio falso: ciérralo y avisa a soporte",
                  "Tus estudiantes deben esperar a que lo arreglen"],
              a: 0 },
            { q: "¿Cómo entras tú, como tutor, a Kodland Sparks?",
              o: ["Con el mismo usuario y contraseña del BO",
                  "Con credenciales de Operaciones o Enseñanza",
                  "Con el usuario de uno de tus estudiantes"],
              a: 1 },
            { q: "En la clase, ¿dónde construyen su proyecto tus estudiantes en Sparks?",
              o: ["En el Feed, junto al trabajo de sus compañeros",
                  "En los Desafíos, para ganar más cristales",
                  "En el Studio, y luego lo publican desde ahí"],
              a: 2 },
            { q: "Un estudiante publicó su juego. ¿De dónde copia el enlace para entregarlo?",
              o: ["De la barra de direcciones de la página del proyecto",
                  "Del Feed, debajo del proyecto de un compañero",
                  "Del chat, donde tú se lo envías a cada uno"],
              a: 0 }
          ]}
      ],
      key: "Tus estudiantes: <b>Sign in with Kodland</b>, sin escribir nada. Tú: credenciales de <b>Operaciones o Enseñanza</b>. Cuando la clase lo pide: publicar → enlace en la tarjeta → <b>Submit</b>." },

    /* ================= 9 · Your preparation routine ================= */
    { id: "routine", t: "Tu rutina de preparación", k: "5 min",
      bridge: "Ya sabes dónde está todo. Esto es lo que haces antes y durante cada clase con este formato.",
      exp: [
        { t: "html", html: "<p>No necesitas aprenderte la clase de memoria. Solo necesitas saber <b>dónde</b> están las cosas y haber hecho tú toda la clase.</p>" },
        { t: "routine", items: [
          ["📅", "El día anterior", ["Abre el curso de tu grupo en el BO y luego la clase.", "Si tu curso tiene un video en las Teacher notes que explica la clase, míralo. No todos los cursos con el nuevo formato lo tienen.", "Lee la tarjeta 1 y las Teacher notes de cada tarjeta.", "Haz lo que la tarjeta 1 te pide preparar.", "<b>Haz tú toda la clase</b>, como lo haría un estudiante: cada tarea, hasta el proyecto.", "Lee también la próxima clase, para despertar la curiosidad de tus estudiantes al final."]],
          ["⏰", "Justo antes de la clase", ["Abre la clase en el BO, con las Teacher notes en una segunda ventana.", "Desactiva la <b>traducción automática</b> de tu navegador: rompe códigos y comandos.", "Abre el resultado terminado que vas a mostrar al inicio.", "Ten claro dónde está la solución lista o el proyecto de respaldo."]],
          ["🎥", "En la clase", ["Empieza a tiempo: abre <b>Tareas</b> y una tarjeta, luego haz clic en <b>Lead the group</b> en la barra de Classroom.", "Toma la asistencia durante el calentamiento.", "En cada tarjeta, sigue sus Teacher notes.", "Cada estudiante <b>entrega su proyecto</b>: un enlace o un archivo + <b>Submit</b> (y lo publica en Sparks cuando la clase lo pide).", "Últimos minutos: la muestra y la reflexión (nunca se recortan), la tarea y una frase sobre la próxima clase."]]
        ]}
      ],
      ex: [
        { t: "bocard", task: 1, mode: "notes", cap: "En Code & Game lvl 1, la tarjeta 1 tiene la parte “Prepara el espacio de trabajo”, con lo que hay que revisar antes de la clase (el proyecto inicial, el acceso a Sparks, Robby, guardar y publicar), y un video para preparar la clase. En tu curso puede estar organizada de otra forma." }
      ],
      you: [
        { t: "check", id: "prep", sort: true, title: "Tu lista antes de la clase",
          intro: "¿Cuáles de estas cosas son parte de tu preparación y cuáles no? Clasifica cada una y luego revisa: solo ves tu puntaje. Necesitas {pct}%.",
          o: ["✅ Parte de mi preparación", "❌ No es parte"],
          fail: "❌ {right}/{total} correctas. Vuelve a mirar la rutina de arriba e inténtalo de nuevo.",
          questions: [
            { q: "Abrir el curso de mi grupo en el BO y luego la clase", a: 0 },
            { q: "Preparar una presentación con diapositivas para mostrar la clase", a: 1 },
            { q: "Leer la tarjeta 1: resultado principal, regla si falta tiempo, soluciones técnicas", a: 0 },
            { q: "Buscar el manual de la clase en la Wiki", a: 1 },
            { q: "Leer las Teacher notes de cada tarjeta", a: 0 },
            { q: "Aprenderme cada tarjeta de memoria, palabra por palabra", a: 1 },
            { q: "Hacer yo toda la clase, como lo haría un estudiante", a: 0 },
            { q: "Enviar a los estudiantes las respuestas de las actividades", a: 1 },
            { q: "Saber dónde está el respaldo o la solución lista", a: 0 },
            { q: "Leer la próxima clase, para despertar la curiosidad de los estudiantes", a: 0 },
            { q: "Mirar el video de la clase en las Teacher notes, si el curso lo tiene", a: 0 },
            { q: "Desactivar la traducción automática de mi navegador", a: 0 },
            { q: "Preparar mi propia idea del proyecto, para que todos la copien", a: 1 }
          ]}
      ],
      key: "Lee las notas, <b>haz tú toda la clase</b> y ten claro dónde está el respaldo." },

    /* ================= 10 · Classroom simulator ================= */
    { id: "sim", t: "Practica en el simulador de Classroom", k: "15 min",
      bridge: "Ya viste todas las piezas. Ahora da una clase con el nuevo formato en Classroom y resuelve situaciones reales. Tranquilo/a: nada de lo que hagas llega a un estudiante real.",
      exp: [
        { t: "steps", items: [
          ["Parte 1 · La guía", "Un recorrido paso a paso por una clase del nuevo formato en Classroom. Es tu repaso final de toda la capacitación, así que no te lo saltes."],
          ["Parte 2 · Situaciones en vivo", "Sofía habla (sube el volumen 🔊) y tienes 30 segundos para resolver cada situación con las herramientas de Classroom. Resuelve las dos (2 de 2)."],
          ["De vuelta a la capacitación", "Cuando termines, cierra la ventana con ✕ Cerrar y responde la encuesta final de abajo."]
        ]}
      ],
      you: [
        { t: "sim", flag: "classSim", msg: "mc-classroom-done", e: "🎥", badge: "Simulador",
          title: "Classroom: la guía + 3 situaciones reales",
          text: "Una clase en vivo con el nuevo formato: el material está en las tarjetas, sin diapositivas. Primero la guía, luego resuelves lo que pasa: unos 15 minutos.",
          note: "El simulador se abre en una ventana dentro de la capacitación. Empieza con la <b>guía</b> (Parte 1) y luego resuelve las <b>situaciones en vivo</b> (Parte 2).",
          winTodo: "Parte 1: la guía · Parte 2: situaciones en vivo. Cuando termines las dos, aparecerá un mensaje aquí.",
          winDone: "✅ ¡Simulador completado! Cierra esta ventana con ✕ Cerrar y responde la encuesta final.",
          src: "classroom-sim/Classroom_Sim.html?course=pixel" },
        { t: "survey", id: "final", needs: "classSim", e: "🏁", title: "Encuesta final: ¿cómo te sientes ahora?",
          intro: "¡Último paso! No hay respuestas correctas ni incorrectas: tu opinión nos ayuda a mejorar la capacitación.",
          lockMsg: "🔒 Primero termina el simulador de Classroom.",
          questions: [
            { id: "feeling_now", type: "choice", q: "¿Cómo te sientes ahora con la idea de dar clases con el nuevo formato?",
              o: ["😟 Preocupado/a", "😐 Inseguro/a", "🙂 Tranquilo/a", "🤩 Entusiasmado/a"] },
            { id: "confidence_now", type: "scale", q: "¿Qué tan seguro/a te sientes ahora al dar clases con los nuevos modelos?",
              low: "Nada", high: "Totalmente" },
            { id: "change", type: "open", optional: true, q: "¿Hay algo que cambiarías de esta capacitación?" },
            { id: "contribution", type: "open", optional: true, q: "¿Algo más que quieras agregar? Toda idea es bienvenida." }
          ]}
      ],
      key: "Practica una vez ahora, y tu primera clase ya te va a resultar familiar." }
  ],

  end: {
    title: "Capacitación completada. ¡Muy bien! 🎉",
    lead: "Sabes dónde vive la clase, cómo encontrarla y prepararla, y cómo guiarla en Classroom. ¡Tus estudiantes tienen suerte de tenerte!"
  },

  /* Paso 5 · la tarjeta interactiva (se ve como la plataforma real) */
  acts: {
    crumb: "Mis cursos",
    cardName: "07 · GUARDAR · Entrega tu proyecto",
    user: "estudiante",
    title: "Entrega tu proyecto",
    bannerText: "Ordena los pasos y luego entrega el enlace de tu proyecto.",
    checkedLbl: "Se revisa:",
    orderChecked: "cuando todo el orden es correcto. Los errores en el camino no cuentan.",
    linkChecked: "cuando presionas Submit.",
    result: "Resultado",
    orderTitle: "Tarea 1 · Ordena los pasos",
    order: ["Termina tu proyecto en el Studio", "Haz clic en Publish", "Copia el enlace de tu proyecto", "Pega el enlace aquí y presiona Submit"],
    start: [2, 0, 3, 1],
    orderOk: "✅ Se guardó automáticamente: el resultado está en la esquina superior derecha. No hace falta Submit.",
    linkTitle: "Tarea 2 · Tu enlace",
    linkText: "Pega el enlace de tu proyecto publicado.",
    placeholder: "https://…",
    submit: "✔ Submit",
    accepted: "Accepted",
    empty: "Primero pega un enlace.",
    sentMsg: "📤 Accepted: ahora el tutor puede verlo. Sin Submit, no se registraría nada.",
    assignments: "Tareas",
    pos: "7 de 9",
    cap: "Prueba las dos: <b>arrastra los pasos</b> con el mouse al orden correcto, luego pega cualquier enlace y presiona <b>Submit</b>."
  }
};
