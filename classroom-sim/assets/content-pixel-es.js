/* ============================================================
   Mini-courses Classroom simulator · PIXEL ART · Lesson 1 · SPANISH (LATAM)
   Source: Mini Cursos/Pixel Art.txt (Lesson 1 “Coin reward animation”).
   The Teacher notes are shortened and the parallel-format lines were removed.
   Translate only the text inside quotes / backticks. Keep HTML tags, ${...} placeholders,
   keys, ids, file names and URLs unchanged.
   ============================================================ */
window.CONTENT = { lang: 'es' };

/* =========================================================
   INTERFACE STRINGS
   ========================================================= */
CONTENT.ui = {
  title: 'Simulador de Classroom · Nuevo formato de clase',
  headerTitle: 'Clase con el nuevo formato · Classroom',
  online: '2 en línea',
  guideChip: 'Parte 1 · Guía de la clase',
  freeChip: 'Exploración libre',
  leave: 'Abandonar sesión',
  classroom: 'Aula',
  assignments: 'Tareas',
  prevTask: 'Previous task',
  nextTask: 'Next task',
  leadGroup: 'Lead the group',
  endSession: 'Abandonar sesión',
  student: 'Sofia',
  tutorInitial: 'T',
  tutorYou: 'Tutor (tú)',
  following: 'Following the teacher',
  platformLang: 'ES ˅',
  platformUser: 'Tutor',
  teacherNotes: 'Teacher notes',
  submit: '✔ Submit',
  check: '✔ Comprobar',
  sent: '✓ Enviado',
  choose: 'Elegir…',
  upload: 'Suelta un archivo aquí o haz clic para subirlo',
  coachStep: (n, total) => `Guía de la clase · ${n}/${total}`,
  next: 'Siguiente →',
  skip: 'Siguiente →',
  back: '← Atrás',
  replay: '↺ Repetir la guía',
  clickHint: '👆 Haz clic en el elemento resaltado (o usa Siguiente)',
  openSections: (opened, total) => `Abre todas las secciones (${opened}/${total})`,
  scrollEndNotes: 'Desplázate hasta el final de las notas',
  scrollEndCard: 'Desplázate hasta el final de la tarjeta'
};

/* Start card (the introduction is in the training, above the simulator) */
CONTENT.start = {
  kicker: 'Simulador de Classroom · Parte 1',
  title: 'Una clase con el nuevo formato',
  text: 'Sofia entró a una clase con el <b>nuevo formato</b>: toda la clase está en las tarjetas, sin diapositivas. Sigue la guía para ver cómo la das en Classroom, desde la vista del tutor. Después, en la Parte 2, vas a resolver dos situaciones en vivo.',
  btn: 'COMENZAR LA GUÍA →'
};

/* =========================================================
   LESSON CARDS — Pixel Art, Lesson 1 “Coin reward animation”
   ========================================================= */
CONTENT.activities = ({ M, tnotes, spoiler, media, banner, ul, ol, test, group, example, checklist, order, choice, dnd, input, fileBox, cols, purple, video, table }) => {
  // The notes of one card: time, goal, check-in question and the three usual sections
  const cn = (title, time, goal, ask, calls, worked, behind) => tnotes(
    `<h2>Tarjeta “${title}”</h2><p><strong>⏱ ${time}</strong></p><p><strong>🎯</strong> ${goal}</p><p><strong>👀 Pregunta de seguimiento:</strong> ${ask}</p>` +
    spoiler('🤝 Si un estudiante pide ayuda', table(['Lo que ve el estudiante', 'Qué hacer'], calls)) +
    spoiler('✅ Cómo saber que funcionó', `<p>${worked}</p>`) +
    spoiler('⏩ Si un estudiante va atrasado', `<p>${behind}</p>`));
  const H = M('f90151a0-0f8c-4e89-ba29-26406a61f366.png'), H2 = M('c1f3d633-03d1-43e0-b536-93508980ce4c.png');
  const stuck = extra => spoiler('¿Algo no funciona?', extra + '<p>¿Sigues con problemas? Levanta la mano y llama a tu tutor.</p>');
  const waiting = txt => purple(`⏳ <strong>¿Esperas a tu tutor?</strong> ${txt}`);

  return [
  /* ---------- 1 ---------- */
  { title:'¿Todo listo? ¡Tu primera misión pixel! 👾', html:
    tnotes(`
      <h1>Antes de la clase: animación de una moneda de recompensa</h1>
      <p><strong>Clase 1 de 5 · 60 minutos · 10 tarjetas y la tarea</strong></p>
      <p><strong>Cómo va la clase:</strong></p>
      ${ol(['<b>Apertura (00–05):</b> saludo, el objetivo, los estudiantes inician sesión en Sparks.','<b>Trabajo principal:</b> un proyecto de 16×16 y un calentamiento → contorno → dorado y un símbolo → luz y sombra → el giro 🏁 → revisión → GIF, publicar, enlace.','<b>Cierre (55–60):</b> la muestra, las monedas, la tarea.'])}
      <p><strong>🏁 Resultado principal:</strong> la moneda de 16×16 del propio estudiante en Pixel Studio: un contorno escalonado, dorado, un símbolo, luz desde arriba a la izquierda y una sombra. La moneda gira: 🟢 4 fotogramas, copiando las siluetas del esquema de la tarjeta 7; 🟡 4 fotogramas solo con los anchos; 🔴 6 fotogramas, el brillo se mueve con el giro. El GIF se publica en Sparks (privado está bien), se guarda en la computadora y el enlace va en la tarjeta 9.</p>
      ${spoiler('🗺 Ruta de la clase', table(['Tiempo','Tarjeta'], [['00–05','1 · Tu primera misión pixel'],['05–12','2 · Primeros píxeles'],['12–15','3 · Forma simple, personaje claro'],['15–20','4 · El contorno'],['20–28','5 · Diseño y dorado'],['28–35','6 · Luz y profundidad'],['35–47','7 · Dale vida a tu moneda 🏁'],['47–50','8 · Revisa tu animación'],['50–55','9 · Guarda y publica'],['55–60','10 · Monedas y la próxima clase']]) + '<p>Los estudiantes revisan su trabajo con listas de control, una imagen para comparar y pruebas cortas. Los minutos son para un principiante.</p>')}
      ${spoiler('⏳ Poco tiempo: una regla para toda la clase', '<p>En la tarjeta 1, di una hora concreta: el inicio + 45 minutos. A esa hora, los estudiantes terminan el fotograma que están dibujando y pasan a la tarjeta 8. Dos fotogramas del giro (la moneda y la moneda estrecha) ya se ven como un giro, así que el fotograma 2 nunca se recorta. ¿Solo un fotograma? El estudiante publica un PNG en lugar de un GIF. <b>Nunca se recorta:</b> el fotograma 2, la publicación, las monedas, la tarea.</p>')}
      ${spoiler('🧑‍🎨 Mientras un estudiante espera', table(['Dónde','Qué hace el estudiante'], [['Sparks no lo deja entrar (tarjeta 1)','Dibuja una moneda de 4×4 en papel cuadriculado.'],['Estás ayudando a otro estudiante (tarjetas 2–9)','En el Draft (borrador, espacio 0): un cristal o un corazón para el runner.'],['Terminó antes (tarjetas 7–9)','⭐ El siguiente nivel de animación, o un segundo objeto de recompensa con el mismo estilo.']]))}
      ${spoiler('📋 Antes de la clase', ul(['Inicia sesión en Sparks con el estudiante de prueba y abre Pixel Studio una vez: comprueba que el Studio se abre y que se puede crear un lienzo de 16×16.','Un estudiante tiene 3 espacios (slots) en el Studio para todos los programas, más el Draft. Esta clase necesita un espacio y el Draft.','<b>Espacios, una regla para todo el curso:</b> un trabajo publicado y descargado puede dejar su espacio. Nunca borres un trabajo que no esté publicado.']))}
      ${spoiler('🛠 Si falla la tecnología', table(['Qué pasó','Qué hacer'], [['Sparks vuelve a mostrar la página de inicio de sesión','Actualiza una vez y luego <b>Sign in with Kodland</b>. ¿Sigue en un bucle? El estudiante dibuja en papel (la tarjeta 1 se lo indica) mientras arreglas el inicio de sesión.'],['Todos los espacios del Studio están llenos','El estudiante borra el espacio de un trabajo publicado y descargado. Nunca borres un trabajo que no esté publicado.'],['Pixel Studio no abre para nada','El estudiante dibuja la moneda en papel cuadriculado y sube una foto en la tarjeta 9. El proyecto de Sparks se hace contigo después de la clase.']]))}`, 'tn-first') +
    tnotes(`<h2>Tarjeta “Tu primera misión pixel”</h2><p><strong>⏱ 00–05 · apertura, contigo</strong></p>${ol(['Revisa el sonido y el video. Pide el número de ánimo.','Di el objetivo: “Hoy dibujas tu propia moneda para un juego y la haces girar.”','Di cómo va la clase: los estudiantes avanzan por las tarjetas paso a paso y levantan la mano cuando te necesitan.','Di la hora para las últimas tarjetas: el inicio + 45 minutos. “A las 17:45, pasa a la tarjeta 8 con lo que tengas.”','Los estudiantes inician sesión en Sparks con el botón.'])}<p>¿Sparks sigue sin abrir después de 5 minutos? El estudiante dibuja la moneda en papel del bloque morado, y tú lo ayudas en cuanto puedas.</p>`) +
    banner(M('137a6776-301b-4017-98f7-7c9875d26ead.jpg')) +
    `<h1>¿Todo listo? ¡Tu primera misión pixel! 👾</h1><p>Hoy dibujas una moneda para un juego y la haces girar.</p>
     <h2>1. Saluda</h2><p>Enciende tu cámara y tu micrófono. Dile un número a tu tutor: <strong>1</strong> 🚀 listo · <strong>2</strong> 👀 con curiosidad · <strong>3</strong> 🤔 un poco nervioso.</p>
     <h2>2. Cómo funciona la clase</h2><p>Trabajas con estas tarjetas, paso a paso. Levanta la mano cuando necesites a tu tutor.</p><p>⏰ Recuerda la hora que te da tu tutor para las últimas tarjetas.</p>
     <h2>3. Lo que vas a crear en este curso</h2>` +
    cols([`<img src="${M('866551a8-495d-4804-8715-e01fb5e8cf89.gif')}" alt=""><strong>Clase 1</strong> · una moneda de recompensa`, `<img src="${M('eca108fe-d403-45f6-a9ef-19dcb65b596d.gif')}" alt=""><strong>Clases 2–3</strong> · tu héroe`, `<img src="${M('545ebd00-e4eb-43fe-8902-d3f6a4742ddd.gif')}" alt=""><strong>Clases 4–5</strong> · enemigos y la página de tu proyecto`]) +
    `<h2>4. Inicia sesión en Sparks</h2>` + `<p style="text-align:center"><span class="link-btn2">Kodland Sparks</span></p><p>Haz clic en <strong>Sign in with Kodland</strong> y luego vuelve aquí.</p>` +
    purple('⏳ <strong>¿Sparks no te deja entrar?</strong> Dibuja una moneda de 4×4 en papel cuadriculado.') +
    spoiler('🎬 Mira lo que vas a crear en este curso', video(M('c0ff5ab6-b4a8-4b2a-b277-7e0abf2fc31d.mp4'))) +
    stuck(`<p><strong>Sparks vuelve a mostrar la página de inicio de sesión.</strong> Actualiza la página una vez. Inicia sesión con <strong>Sign in with Kodland</strong>. Mientras tanto, dibuja la moneda en papel.</p><p><strong>No encuentro el micrófono ni la cámara.</strong> Mira la barra de abajo de la ventana de la clase. Haz clic en el ícono 🎙️ o 🎥.</p><img src="${M('1021f4a8-1f6e-48fd-ac1c-1fc18847ab9a.png')}" alt="" style="max-width:50%">`)
  },

  /* ---------- 2 ---------- */
  { title:'Primeros píxeles 🧪', html:
    cn('Primeros píxeles', '05–12 · los estudiantes trabajan solos',
      'El estudiante crea un proyecto de Pixel Art de 16×16 y dibuja una estrella y una manzana. La idea: unos pocos píxeles bastan para una forma clara. Aquí los errores están bien.',
      'mira la estrella y pregunta: “¿Un amigo sabría que es una estrella sin una etiqueta?”',
      [['No hay un espacio libre en el Studio','Borrar el espacio de un trabajo publicado y descargado. Nunca borrar un trabajo que no esté publicado.'],['El lienzo no es de 16×16','Crear un proyecto nuevo y elegir 16×16.'],['No encuentra una herramienta','El desplegable de la guía rápida en la tarjeta.'],['Pixel Studio no abre','El estudiante dibuja en papel cuadriculado. La foto de la moneda va en la tarjeta 9.']],
      'Hay un lienzo de 16×16 abierto. Una estrella (hasta 3 colores) y una manzana (hasta 4 colores) se reconocen sin etiqueta. Las formas pueden ser toscas.',
      'En el minuto 12, la estrella es suficiente. La manzana y el dinosaurio pueden esperar.') +
    banner(H) +
    `<h1>Primeros píxeles 🧪</h1><p class="lead-line">⏱ 7 minutos · 🎨 Ruta pixel: 1 de 8</p><p>Dos dibujos rápidos para calentar. Los errores están bien.</p><p>🖍 <strong>¿No tienes Pixel Studio?</strong> Dibuja en papel cuadriculado.</p>
     <h2>1. Crea un proyecto</h2>` +
    media(M('6f288680-efee-4df4-9f6d-73ba1382cc24.png'), '<p>En Sparks, haz clic en <strong>Studio</strong> arriba.</p>') +
    media(M('435504f0-31c3-4abe-88b1-661c764fc777.png'), '<p>Elige un espacio libre → <strong>Pixel Art</strong> → <strong>16 × 16</strong>.</p>') +
    `<h2>2. Dibuja una estrella ⭐</h2><p>Toma el <strong>Pencil</strong> (lápiz). Dibuja una estrella, con hasta 3 colores.</p>` +
    spoiler('Ábrelo después de tu primer intento', '<p>Empieza con un píxel en el centro o un rombo pequeño, y luego agrega las puntas. ¿Las puntas no entran? Hazlas más cortas.</p>') +
    `<h2>3. Dibuja una manzana 🍎</h2><p>Limpia el lienzo. Dibuja una manzana con un tallo y una hoja, con hasta 4 colores.</p>` +
    spoiler('Ábrelo después de tu primer intento', '<p>Primero dibuja una forma redonda simple. Quita algunos píxeles arriba y abajo. Luego agrega un tallo y una hoja.</p>') +
    `<h2>✅ Revisa tu trabajo</h2>` + checklist(['Un amigo reconocería mi estrella sin una etiqueta','Mi manzana tiene un tallo y una hoja']) +
    waiting('Dibuja un cristal o un corazón en el Draft (borrador, espacio 0).') +
    spoiler('⭐ ¿Terminaste antes?', '<p>Dibuja un dinosaurio pequeño: cabeza, cuerpo, cola, dos patas y un detalle que tú elijas.</p>') +
    spoiler('🧰 Guía rápida del editor', ul(['<strong>Pencil</strong> (lápiz) agrega píxeles a mano.','<strong>Eraser</strong> (borrador) quita lo que no necesitas.','<strong>Fill</strong> (relleno) rellena un área cerrada.','<strong>Eyedropper</strong> (cuentagotas) toma un color del dibujo.','<strong>Line, square y circle</strong> (línea, cuadrado y círculo) te ayudan a hacer formas prolijas.','<strong>Light and shade</strong> (luz y sombra) hacen el color más claro o más oscuro.','<strong>Grid</strong> (cuadrícula) muestra cada píxel.','Deshacer: 🪟 Ctrl + Z, 🍎 Cmd + Z.','El modo espejo ayuda con cosas que son iguales de los dos lados, como una moneda.']) + `<img src="${M('9c724534-29dd-40c4-89c1-74dbca616559.gif')}" alt="" style="max-width:75%"><img src="${M('43b3078d-a2f5-4085-8e7a-d183a0fcbd47.png')}" alt="" style="max-width:50%">`) +
    stuck('<p><strong>¿No hay un espacio libre?</strong> Busca un trabajo que hayas publicado y descargado. Borra su espacio.</p><p><strong>Mi lienzo no es de 16 × 16.</strong> Crea un proyecto nuevo y elige <strong>16 × 16</strong>.</p><p><strong>Pixel Studio no abre.</strong> Dibuja en papel cuadriculado. En la tarjeta 9 vas a subir una foto de tu moneda.</p>')
  },

  /* ---------- 3 ---------- */
  { title:'Forma simple, personaje claro ✨', html:
    cn('Forma simple, personaje claro', '12–15 · los estudiantes trabajan solos',
      'El estudiante aprende la regla del curso: una forma simple, pero el personaje se sigue reconociendo. Luego ordena los pasos de la moneda.',
      '“¿Qué 2–3 rasgos hacen que tu manzana sea una manzana?”',
      [['La prueba de orden dice “incorrecto”','Pregunta: “¿Qué necesitas antes de poder rellenar? ¿Qué necesitas antes de la luz y la sombra?”']],
      'El orden es correcto: contorno → dorado y un símbolo → sombra → brillo.',
      'El estudiante lee las tres reglas y hace la prueba. Un minuto es suficiente.') +
    banner(H) +
    `<h1>Forma simple, personaje claro ✨</h1><p class="lead-line">⏱ 3 minutos · 🎨 Ruta pixel: 2 de 8</p>
     <img class="center-img" src="${M('623a08f5-ed39-4a2b-87cf-08e38fecccb8.jpg')}" alt="">
     <h2>Tres reglas</h2>` +
    ol(['<strong>Simplifica la silueta.</strong> Deja 2–4 rasgos principales.','<strong>Arma las diagonales con escalones</strong> de un píxel.','<strong>Usa pocos colores</strong> que combinen.']) +
    `<h2>✅ Ordena los pasos de la moneda</h2>` +
    order(['Agrega píxeles oscuros en el lado de la sombra.','Dibuja un contorno escalonado.','Agrega píxeles claros en el lado de donde viene la luz.','Rellena la moneda con un color base y agrega un símbolo.']) +
    stuck('<p><strong>La prueba dice que el orden es incorrecto.</strong> Piensa: ¿qué necesitas antes de poder rellenar? Inténtalo de nuevo.</p>')
  },

  /* ---------- 4 ---------- */
  { title:'El contorno ⬛', html:
    cn('El contorno', '15–20 · los estudiantes trabajan solos',
      'El estudiante dibuja un contorno redondo y cerrado en un lienzo limpio de 16×16: escalones en las diagonales y espacio adentro para un símbolo.',
      'pide al estudiante que aleje la imagen: “¿Se ve redonda desde lejos?”',
      [['El círculo está disparejo','Comparar la mitad izquierda y la derecha. Modo espejo, o borrar una mitad y dibujarla de nuevo.'],['La herramienta Circle da una forma demasiado suave o demasiado delgada','Está bien. Corregir píxeles sueltos a mano con el Pencil (lápiz).']],
      'El contorno está cerrado (sin huecos), es oscuro y redondo. Las diagonales son escalones, sin píxeles sueltos que sobresalgan. Hay espacio adentro para un símbolo.',
      'La herramienta Circle o el modo espejo están bien: un contorno cerrado importa más que dibujar a mano.') +
    banner(H) +
    `<h1>El contorno ⬛</h1><p class="lead-line">⏱ 5 minutos · 🎨 Ruta pixel: 3 de 8</p>
     <img class="center-img" src="${M('19e6b412-ec0d-4bf1-91a2-b3b560022a1b.png')}" alt="" style="max-width:240px;image-rendering:pixelated">
     <h2>1. Elige un color oscuro</h2><p>Limpia tu lienzo. Elige un color oscuro.</p>
     <h2>2. Dibuja un círculo</h2><p>Dibújalo a mano, con la herramienta <strong>Circle</strong> (círculo) o con el modo espejo (guía rápida: tarjeta 2).</p>
     <h2>✅ Revisa tu trabajo</h2>` +
    checklist(['El contorno está cerrado, sin huecos','Las diagonales están hechas de escalones','Hay espacio adentro para un símbolo']) +
    waiting('Trabaja en tu cristal o tu corazón.') +
    stuck('<p><strong>El contorno se ve disparejo.</strong> Compara la mitad izquierda y la derecha. Busca píxeles sueltos que sobresalgan. Activa el modo espejo, o borra una mitad y dibújala de nuevo.</p>')
  },

  /* ---------- 5 ---------- */
  { title:'Diseño y dorado 🟡', html:
    cn('Diseño y dorado', '20–28 · los estudiantes trabajan solos',
      'El estudiante elige un símbolo y un estilo de dorado, hace la prueba de paletas, rellena la moneda de dorado y dibuja el símbolo.',
      '“¿Por qué este símbolo? ¿Qué da tu moneda en el juego?”',
      [['El relleno cubrió todo el lienzo','Hay un hueco en el contorno. Deshacer, encontrar el hueco, agregar el píxel y rellenar de nuevo.'],['El símbolo no entra','Un símbolo más simple: 3–5 píxeles de alto es suficiente.'],['No puede elegir un símbolo','Estrella, rayo, corazón o la primera letra de su apodo.']],
      'La moneda está rellena con el tono principal de dorado. El símbolo está en el centro y se ve claro cuando el estudiante aleja la imagen. La paleta tiene al menos tres tonos: oscuro, principal y claro.',
      'Una estrella o la primera letra como símbolo. La prueba de paletas puede esperar hasta el final de la clase.') +
    banner(H) +
    `<h1>Diseño y dorado 🟡</h1><p class="lead-line">⏱ 8 minutos · 🎨 Ruta pixel: 4 de 8</p>
     <h2>1. Elige tu diseño</h2><p><strong>Símbolo:</strong> una estrella, un rayo, un corazón, tu primera letra o una idea tuya.</p><p><strong>Dorado:</strong> brillante, antiguo o mágico, en tres tonos: oscuro, principal y claro. Herramienta: <strong>Light and shade</strong> (luz y sombra), tarjeta 2.</p>
     <h2>2. Arrastra cada nombre a su paleta</h2>` +
    dnd(['Moneda de oro','Cristal de hielo','Amuleto del bosque'], [M('b3a9e6e6-43e6-4799-a72b-42675c586c14.jpg'), M('9b975230-3d50-49d1-9f87-dc07cddd9a54.jpg'), M('b75a2d1f-a4cb-4f3d-a126-1ed088ef5148.jpg')]) +
    `<h2>3. Rellena con dorado</h2>` + media(M('2ae68c74-e86c-47d7-8993-ce0a9348e050.png'), '<p>Toma <strong>Fill</strong> (relleno) y tu tono principal de dorado. Haz clic dentro del contorno.</p>', 'narrow') +
    `<h2>4. Agrega tu símbolo</h2><p>Dibuja tu símbolo en el centro con el <strong>Pencil</strong>.</p>
     <h2>✅ Revisa tu trabajo</h2>` + checklist(['Solo la moneda es dorada, no el fondo','Con la imagen alejada, todavía veo mi símbolo']) +
    waiting('Dale tres tonos a tu cristal o a tu corazón.') +
    stuck('<p><strong>El relleno cubrió todo el lienzo.</strong> Hay un hueco en el contorno. Deshaz (🪟 Ctrl + Z, 🍎 Cmd + Z), encuentra el hueco, agrega el píxel que falta y rellena de nuevo.</p><p><strong>Mi símbolo no entra.</strong> Hazlo más simple: 3–5 píxeles de alto es suficiente.</p>')
  },

  /* ---------- 6 ---------- */
  { title:'Luz y profundidad 💡', html:
    cn('Luz y profundidad', '28–35 · los estudiantes trabajan solos',
      'El estudiante agrega una sombra y un brillo. <strong>La luz viene de arriba a la izquierda en todas las clases del curso</strong>: el brillo está arriba a la izquierda de la moneda, y la sombra abajo a la derecha. La misma regla vale para el héroe, los enemigos y el fondo.',
      '“¿De dónde viene tu luz? Muéstrame con el dedo.”',
      [['La moneda se ve plana','La sombra y el dorado principal son muy parecidos. Un tono de sombra más oscuro.'],['El brillo es una gran mancha blanca','Dos o tres píxeles claros son suficientes.'],['El mentor de IA no abre','Las tres ideas del desplegable de la tarjeta.']],
      'Un tono más oscuro en los lados de abajo y de la derecha, dentro del contorno. Unos pocos píxeles claros arriba a la izquierda. La prueba está hecha.',
      'Una línea corta de sombra abajo a la derecha y 2 píxeles claros arriba a la izquierda son suficientes.') +
    banner(H) +
    `<h1>Luz y profundidad 💡</h1><p class="lead-line">⏱ 7 minutos · 🎨 Ruta pixel: 5 de 8</p><p>☀️ En este curso, la luz siempre viene de <strong>arriba a la izquierda</strong>.</p>
     <h2>1. Agrega una sombra</h2><p>Usa tu dorado oscuro en los lados de abajo y de la derecha, dentro del contorno.</p>
     <h2>2. Agrega un brillo</h2><p>Agrega 2–3 píxeles claros arriba a la izquierda, no una gran mancha blanca.</p>
     <h2>✅ ¿Qué hace cada uno?</h2>` +
    group([['Contorno escalonado','hace que la forma se vea prolija'],['Sombra','muestra el lado que recibe menos luz'],['Brillo','muestra la parte que recibe más luz']]) +
    waiting('Dale a tu cristal o a tu corazón una sombra y un brillo.') +
    spoiler('🤖 ¿Te trabaste? Pregúntale al mentor de IA', '<p>Primero inténtalo por tu cuenta. Luego abre el <strong>AI mentor</strong> (mentor de IA) en el Studio. Ve tu dibujo y te explica, pero no dibuja por ti.</p>' + example('Ejemplo', '“Estoy dibujando una moneda dorada de 16 × 16. La luz viene de arriba a la izquierda. Mi moneda se ve plana. Dime 3 cosas que debo revisar.”') + '<p><strong>¿El mentor de IA no abre?</strong> Revisa estas 3 cosas: ¿La sombra es mucho más oscura que el dorado principal? ¿El brillo es de solo 2–3 píxeles? ¿La sombra y el brillo están en lados opuestos?</p>') +
    stuck('<p><strong>Mi moneda todavía se ve plana.</strong> Haz más oscuro el tono de la sombra.</p><p><strong>Pinté encima del contorno.</strong> Deshaz (🪟 Ctrl + Z, 🍎 Cmd + Z) y pinta solo adentro.</p>')
  },

  /* ---------- 7 ---------- */
  { title:'Dale vida a tu moneda 🏁', html:
    cn('Dale vida a tu moneda 🏁', '35–47 · el trabajo principal, los estudiantes trabajan solos',
      'La moneda gira. Todos hacen 4 fotogramas: la moneda → estrecha → el canto → estrecha. 🟢 copia las siluetas píxel por píxel del esquema. 🟡 las dibuja solo con los anchos. 🔴 hace 6 fotogramas, y el brillo se mueve con el giro. <strong>Anchos del giro:</strong> 🟢 y 🟡 tu moneda → 8 → 2 → 8 píxeles de ancho, la altura no cambia. 🔴 tu moneda → 10 → 6 → 2 → 6 → 10. El fotograma 4 es una copia del fotograma 2.',
      'cerca del minuto 40, presiona Play con el estudiante: “¿La altura sigue igual? ¿La luz sigue arriba a la izquierda?”',
      [['No encuentra cómo copiar un fotograma','El botón Duplicate frame debajo del lienzo, junto a los fotogramas.'],['No puede mover un fotograma al final','Arrastrarlo en la tira de fotogramas. ¿No se arrastra? Duplicar el fotograma 2 cuando el fotograma 3 esté listo: la copia queda después.'],['La moneda salta hacia arriba o hacia abajo cuando se reproduce','La altura cambió en un fotograma. Comparar las filas de arriba y de abajo con el fotograma 1.'],['El giro parece que la moneda se adelgaza, no que gira','Mantener la sombra del lado derecho en todos los fotogramas. En el fotograma del canto, una línea dorada con un lado oscuro.'],['🟢 copiar el esquema lleva demasiado tiempo','Los fotogramas 1 y 2 ya se ven como un giro. Terminar el fotograma 2 y luego la tarjeta 8.']],
      '🟢 y 🟡 4 fotogramas con la misma altura, el bucle no da saltos. 🔴 6 fotogramas, el brillo está en el lado iluminado de la moneda en todos los fotogramas. Con poco tiempo: 2 fotogramas son suficientes.',
      'A la hora que diste, el estudiante termina el fotograma 2 y pasa a la tarjeta 8. ¿Solo un fotograma? El estudiante publica un PNG en la tarjeta 9.') +
    banner(H) +
    `<h1>Dale vida a tu moneda 🏁</h1><p class="lead-line">⏱ 12 minutos · 🎨 Ruta pixel: 6 de 8</p><p>Tu moneda gira: <strong>estrecha, canto, estrecha</strong>. La altura no cambia.</p>
     <h2>Elige tu nivel</h2>` +
    choice([['🟢 Copia el esquema','Copia cada fotograma del esquema, píxel por píxel. Luego coloréalo como tu moneda.'],['🟡 Solo los anchos','No mires el esquema. El fotograma 2 tiene 8 píxeles de ancho, el fotograma 3 tiene 2. Encuentra la forma tú mismo.'],['🔴 Giro en 6 fotogramas','Anchos: tu moneda → 10 → 6 → 2 → 6 → 10 píxeles. El brillo se mueve con el giro.']]) +
    `<img class="center-img" src="${M('e616b4f1-6629-41d0-ab21-e60c275a874e.png')}" alt="Esquema del giro">
     <h2>1. Duplica el fotograma</h2>` + media(M('9a08c77d-6673-48c9-b985-0fffd72c6af7.png'), '<p>Haz clic en <strong>Duplicate frame</strong> (duplicar fotograma). Ahora tienes el fotograma 2.</p>') +
    `<h2>2. Fotograma 2: la moneda estrecha</h2><p>Borra los lados. Dibuja el contorno de <strong>8 píxeles de ancho</strong>, con la misma altura. Sombra a la derecha, luz arriba a la izquierda.</p><p>⏰ ¿Ya es la hora que te dio tu tutor? Termina el fotograma 2 y pasa a la tarjeta 8.</p>
     <h2>3. Fotograma 3: el canto</h2><p>Duplica el fotograma 2. Hazlo de <strong>2 píxeles de ancho</strong>: una línea dorada con el lado derecho oscuro.</p>
     <h2>4. Fotograma 4 y reproducir</h2><p>Duplica el fotograma 2 y arrastra la copia al final. Haz clic en <strong>Play</strong> (reproducir) y ajusta la velocidad.</p>` +
    purple('⏳ <strong>¿Terminaste antes?</strong> Prueba el siguiente nivel o dibuja un cristal brillante.') +
    `<img class="center-img" src="${M('8c4d1ccc-8a8d-435d-bc5a-696112734647.gif')}" alt="" style="max-width:120px;image-rendering:pixelated">` +
    stuck('<p><strong>No encuentro Duplicate frame.</strong> Mira debajo del lienzo, junto a los fotogramas.</p><p><strong>La moneda salta hacia arriba o hacia abajo.</strong> La altura cambió en un fotograma. Compara las filas de arriba y de abajo con el fotograma 1.</p><p><strong>Se ve delgada, no parece que gira.</strong> Mantén la sombra del lado derecho en todos los fotogramas.</p>')
  },

  /* ---------- 8 ---------- */
  { title:'Revisa tu animación ✅', html:
    cn('Revisa tu animación', '47–50 · los estudiantes trabajan solos',
      'El estudiante reproduce la animación y la revisa con la lista. Corrige una cosa si hace falta.',
      '“¿Qué punto fue el más difícil de marcar?”',
      [['La moneda salta en el bucle','La altura cambió en un fotograma. Comparar las filas de arriba y de abajo con el fotograma 1.'],['Solo hay un fotograma','Está bien, hay poco tiempo. Tarjeta 9: publicar un PNG.']],
      'Todos los puntos están marcados, o el estudiante sabe cuál no y por qué.',
      'Un Play y la lista. Solo corrige si la moneda salta hacia arriba o hacia abajo.') +
    banner(H) +
    `<h1>Revisa tu animación ✅</h1><p class="lead-line">⏱ 3 minutos · 🎨 Ruta pixel: 7 de 8</p>` +
    media(M('f3a19d95-0878-4094-9a4b-093186042076.gif'), '<p>Haz clic en <strong>Play</strong>. Mírala 3 veces y marca lo que es cierto.</p>', 'narrow') +
    checklist(['Se ve claramente que es una moneda de oro','La altura es la misma en todos los fotogramas','La sombra está a la derecha en todos los fotogramas','La velocidad se siente bien','El bucle no tiene saltos bruscos']) +
    stuck('<p><strong>La moneda salta hacia arriba o hacia abajo.</strong> Compara las filas de arriba y de abajo de cada fotograma con el fotograma 1 y corrígelas.</p><p><strong>Solo tengo un fotograma.</strong> Está bien. En la tarjeta 9, guarda y publica un PNG.</p>')
  },

  /* ---------- 9 ---------- */
  { title:'Guarda y publica 💾', html:
    cn('Guarda y publica', '50–55 · los estudiantes trabajan solos',
      'El estudiante guarda el GIF en la computadora, publica la moneda en Sparks (privado está bien) y pega el enlace aquí. <strong>Por qué el archivo:</strong> un dibujo de Pixel Studio ya publicado no se vuelve a abrir en el Studio. Para cambiarlo después, el estudiante importa el archivo guardado en un lienzo nuevo.',
      'abre el enlace que pegó el estudiante.',
      [['No encuentra el GIF en la computadora','La carpeta Descargas (Downloads). ¿Ya lo publicó? Abrir la moneda en Sparks y descargarla desde su página.'],['No sabe qué público elegir','Private (privado) está bien. Tú lo ves de todas formas.'],['Solo hay un fotograma','Guardar un PNG en lugar de un GIF y luego publicar.'],['Pixel Studio nunca abrió','El estudiante sube una foto de la moneda en papel.']],
      'El enlace abre la moneda en Sparks. El GIF (o el PNG) está en la computadora: pide al estudiante que muestre el archivo.',
      'La publicación nunca se recorta. Si se acaba el tiempo, se termina de publicar en la muestra, tarjeta 10.') +
    banner(H2) +
    `<h1>Guarda y publica 💾</h1><p class="lead-line">⏱ 5 minutos · 🎨 Ruta pixel: 8 de 8</p>
     <h2>1. Guarda el GIF en tu computadora</h2>` +
    media(M('993b55f8-6f64-410d-a5c9-28b5825a09fd.png'), '<p>Haz clic en el botón de descarga, arriba. Elige <strong>GIF</strong> y guárdalo en <strong>Descargas</strong> (Downloads). ¿Solo un fotograma? Elige <strong>PNG</strong>.</p>') +
    `<p>Guarda bien este archivo: una moneda publicada no se vuelve a abrir en el Studio.</p><h2>2. Publica en Sparks</h2>` +
    media(M('abaf9cc9-5940-4631-b366-3621d12e3c6e.png'), '<p>Haz clic en <strong>Publish</strong> (publicar), arriba a la derecha. Escribe una línea sobre tu moneda. <strong>Private</strong> (privado) está bien. Haz clic en <strong>Publish</strong>.</p>') +
    `<h2>3. Pega el enlace de tu moneda</h2><p>Abre tu moneda en Sparks. Copia la dirección del navegador.</p>` +
    input('Pega el enlace de tu moneda en Sparks') + `<p>¡Haz clic en <strong>Submit</strong> (enviar)!</p><p>🖍 <strong>¿Hoy no tienes Pixel Studio?</strong> Sube una foto de tu moneda en papel.</p>` + fileBox() +
    stuck('<p><strong>No encuentro mi GIF.</strong> Busca en <strong>Descargas</strong>. ¿Ya la publicaste? Abre tu moneda en Sparks y descárgala desde su página.</p><p><strong>¿Qué público elijo?</strong> Elige <strong>Private</strong>. Tu tutor la puede ver igual.</p>')
  },

  /* ---------- 10 ---------- */
  { title:'Monedas y la próxima clase 🪙', html:
    tnotes(`<h2>Tarjeta “Monedas y la próxima clase”</h2><p><strong>⏱ 55–60 · cierre, contigo</strong></p>${ol(['<strong>55–57 · La muestra.</strong> Miren la moneda junto con el estudiante. Comentarios: nombre + lo que funcionó + un consejo. “Alex, tu símbolo de rayo se ve claro incluso en pequeño. Consejo: haz la sombra un tono más oscura.” No compares a los estudiantes.','<strong>57–58 · Monedas.</strong> Pregunta cuántas monedas tiene el estudiante.','<strong>58–59 · Reflexión.</strong> “¿Qué paso te salió mejor? ¿Qué cambiarías en tu próximo recurso para un juego?”','<strong>59–60 · La tarea y la próxima clase</strong>, en una oración cada una.'])}<p><strong>Éxito:</strong> la moneda se entiende, gira, el trabajo está publicado y el archivo está guardado.</p>`) +
    banner(H2) +
    `<h1>Monedas y la próxima clase 🪙</h1><p>Muéstrale tu moneda a tu tutor.</p><h2>Toma una moneda por cada paso que hiciste</h2>` +
    checklist(['🪙 Creé un lienzo de 16 × 16','🪙 Dibujé un contorno escalonado','🪙 Agregué dorado, un símbolo, una sombra y un brillo','🪙 Mi moneda gira','🪙 Guardé y publiqué mi moneda']) +
    media(M('76f8f901-e3eb-4530-85ca-9bcf13cc0ab3.gif'), '<p>💬 Cuéntale a tu tutor: ¿qué paso te salió mejor?</p>', 'narrow') +
    `<h2>🚀 ¿Qué sigue?</h2>` + cols(['<h3>🔭 La próxima clase</h3>Tu propio héroe de anime en un lienzo de 64 × 64.', '<h3>⚡ Tarea</h3>Una nube o un arbusto para tu juego. Unos 20 minutos.'])
  },

  /* ---------- 11 ---------- */
  { title:'Tarea: un elemento del fondo ⛅', html:
    tnotes(`<h2>Tarjeta “Tarea”</h2><p><strong>🎯</strong> Una nube o un arbusto de 32×32 para el runner, con los pasos de la clase: contorno, relleno, sombra, brillo, luz desde arriba a la izquierda. Publicado en Sparks (privado está bien), con el PNG guardado en la computadora.</p><p><strong>Revisión:</strong> el enlace abre. La silueta se reconoce sin etiqueta. Al menos un tono oscuro y uno claro, luz desde arriba a la izquierda. 🟡 los dos objetos. 🔴 un GIF de 2 fotogramas.</p><p><strong>Comentarios:</strong> nombre + lo que funcionó + un consejo.</p>`) +
    banner(H2) +
    `<h1>Tarea: un elemento del fondo ⛅</h1><p>Crea una pequeña parte del mundo de tu juego, no un fondo completo.</p>` +
    media(M('e2c57e0a-1318-4cc7-b547-f3c5eac1b09f.jpg'), '<p>Una nube o un arbusto, en un lienzo de <strong>32 × 32</strong>. Usa los mismos pasos que para tu moneda: contorno, relleno, sombra, brillo. ¡La luz viene de arriba a la izquierda!</p>') +
    `<h2>1. Elige tu nivel</h2>` +
    choice([['🟢 Un objeto','Una nube o un arbusto.'],['🟡 Dos objetos','Una nube y un arbusto, con el mismo color de contorno y la misma luz.'],['🔴 Se mueve','Agrega un segundo fotograma: el arbusto se mueve con el viento, o la nube flota 1 píxel. Guárdalo como GIF.']]) +
    `<h2>2. Guarda y publica</h2><p>Guarda un <strong>PNG</strong> en tu computadora (un GIF para 🔴). Luego haz <strong>Publish</strong> en Sparks; <strong>Private</strong> está bien.</p>
     <h2>3. Pega el enlace</h2>` + input('Pega el enlace de tu trabajo en Sparks') + `<p>¡Haz clic en <strong>Submit</strong>!</p>
     <h2>✅ Revisa tu trabajo</h2>` + checklist(['La forma se reconoce sin una etiqueta','Tiene un tono oscuro y un tono claro','La luz viene de arriba a la izquierda','El archivo está guardado en mi computadora'])
  }
  ];
};

/* =========================================================
   GUIDED TOUR STEPS
   Translate title, text and btn. Keep target / accept / read / side / wide / next / last as they are.
   ========================================================= */
CONTENT.guide = [
  { title:'Bienvenido al aula', next:true,
    text:'Esto es <b>Classroom</b>, desde tu vista como tutor. Sofia entró a una clase con el <b>nuevo formato</b>.<br><br>Todo lo que necesitas para dar la clase está <b>dentro de las tarjetas de la clase</b>. Vamos a abrirlas.<br><br><small>Usa <b>← Atrás</b> y <b>Siguiente →</b> para moverte por la guía en cualquier momento.</small>' },
  { title:'Abre los materiales de la clase', target:'.tb-group', accept:['openTasks','toggleDropdown'],
    text:'Los materiales de la clase están en <b>Tareas</b>. Haz clic en <b>Tareas</b>.' },
  { title:'Elige la primera tarjeta', target:'#dd-0', accept:['pickActivity:0'],
    text:'Esta es la lista de tarjetas de la clase, en orden: 10 tarjetas y la tarea.<br><br>Haz clic en la <b>primera tarjeta</b>.' },
  { title:'Dos vistas de la misma tarjeta', next:true, wide:true,
    text:'Antes de seguir: tú y Sofia están en la misma tarjeta, pero no ven lo mismo.' +
      `<div class="views">
        <div class="view"><div class="vh">👩‍🏫 Lo que ves <b>tú</b></div>
          <div class="mock"><div class="m-tn">Teacher notes<small>solo para ti</small></div><div class="mk-c">Contenido de la tarjeta</div></div></div>
        <div class="view"><div class="vh">👧 Lo que ve <b>Sofia</b></div>
          <div class="mock"><div class="mk-c">Contenido de la tarjeta</div></div></div>
      </div>` +
      '<ul class="c-list"><li>Los recuadros con el <b>borde naranja punteado</b> son las <b>Teacher notes</b> (notas para el tutor). En este curso están <b>arriba</b> de cada tarjeta.</li><li>Solo tú las ves. Sofia ve solo el contenido de la tarjeta.</li><li>Cada tarjeta tiene sus propias notas: léelas antes de la clase.</li></ul>' },
  { title:'Las notas de toda la clase', target:'#taskScroll', side:true, read:{ scope:'#tn-first' },
    text:'La primera tarjeta empieza con las notas de <b>toda la clase</b>: cómo va, el <b>resultado principal 🏁</b> y cinco secciones: la <b>ruta de la clase</b> con los minutos, qué hacer si tienes <b>poco tiempo</b>, qué hace un estudiante <b>mientras espera</b>, qué revisar <b>antes de la clase</b> y qué hacer <b>si falla la tecnología</b>.<br><br><b>Abre todas las secciones</b> y <b>desplázate hasta el final de las notas</b>.' },
  { title:'La apertura y lo que ve Sofia', target:'#taskScroll', side:true, read:{},
    text:'Después vienen las notas de <b>esta tarjeta</b>: la apertura, paso a paso: sonido y video, el objetivo, la hora para las últimas tarjetas y el inicio de sesión en Sparks.<br><br>Abajo está la tarjeta como la ve <b>Sofia</b>. Recorre <b>toda la tarjeta</b>.' },
  { title:'Lead the group', target:'#leadToggle', accept:['toggleLead'],
    text:'Ahora activa <b>Lead the group</b>. Solo tú tienes este interruptor.' +
      `<div class="lead-demo">
        <div><span class="ld-sw"></span><b>OFF</b> — tú pasas a otra tarjeta, y Sofia se queda donde estaba.</div>
        <div><span class="ld-sw on"></span><b>ON</b> — cada tarjeta que abres y cada desplazamiento que haces, Sofia lo ve al mismo tiempo.</div>
      </div>` +
      'Haz clic en el interruptor.' },
  { title:'Sofia te está siguiendo', target:'.vt.student', next:true,
    text:'<b>Lead the group</b> está activado ✅ La imagen de Sofia ahora dice <b>Following the teacher</b> (siguiendo al tutor).<br><br>Úsalo cada vez que recorran una tarjeta juntos, para que Sofia siempre vea la misma tarjeta que tú.' },
  { title:'Siguiente tarjeta', target:'#btnNext', accept:['nextTask'],
    text:'La flecha que apunta a la derecha te lleva a la <b>siguiente tarjeta</b>. Haz clic en ella.' },
  { title:'Notas en cada tarjeta', target:'#taskScroll', side:true, read:{},
    text:'Las notas de cada tarjeta tienen la misma forma:<ul class="c-list"><li>⏱ el <b>tiempo</b> de la tarjeta,</li><li>🎯 su <b>objetivo</b>,</li><li>👀 una <b>pregunta de seguimiento</b> para hacer,</li><li>y tres secciones: <b>Si un estudiante pide ayuda</b> · <b>Cómo saber que funcionó</b> · <b>Si un estudiante va atrasado</b>.</li></ul>Lee la tarjeta hasta el final.' },
  { title:'Sigue avanzando', target:'#btnNext', accept:['nextTask'],
    text:'Haz clic en <b>Next task</b> (siguiente tarea) para ir a la siguiente tarjeta.' },
  { title:'Una actividad interactiva', target:'#taskScroll', side:true, read:{},
    text:'Esta tarjeta tiene una actividad interactiva: <b>ordenar los pasos</b>. Las actividades como esta —pruebas, ordenar, relacionar, arrastrar y soltar— <b>guardan el resultado automáticamente</b> en la plataforma de Sofia.<br><br>Recuerda: Sofia tiene que hacerlas en <b>su propia</b> plataforma. Desplázate hasta el final de la tarjeta.' },
  { title:'Salta a cualquier tarjeta', target:'#btnList', accept:['toggleDropdown'],
    text:'Puedes saltar directo a cualquier tarjeta. Haz clic en el <b>ícono de lista</b> junto a Tareas.' },
  { title:'Abre “Guarda y publica”', target:'#dd-8', accept:['pickActivity:8'],
    text:'Haz clic en <b>“Guarda y publica”</b>, la tarjeta 9.' },
  { title:'Publicar, pegar el enlace, Submit', target:'#taskScroll', side:true, read:{}, last:true, btn:'Terminar la Parte 1 ✓',
    text:'Aquí Sofia guarda su trabajo, lo publica en Sparks y pega el enlace.<br><br>Un <b>campo de enlace necesita Submit</b>: si Sofia no hace clic, el enlace nunca te llega. Publicar en Sparks y pegar el enlace son <b>dos pasos distintos</b>: recuérdale los dos.<br><br>Desplázate hasta el final de la tarjeta para terminar la Parte 1.' }
];

/* =========================================================
   FINISH SCREEN
   ========================================================= */
CONTENT.finish = {
  kicker: 'Parte 1 completada',
  title: '🎓 Así es una clase con el nuevo formato en Classroom',
  intro: 'Viste cómo se ve una clase con el nuevo formato desde la vista del tutor:',
  steps: [
    'La clase es una serie de <b>tarjetas</b> en <b>Tareas</b>.',
    'Las <b>Teacher notes</b> están dentro de cada tarjeta y solo las ves <b>tú</b>. La primera tarjeta tiene las notas de toda la clase.',
    'Las notas de cada tarjeta: ⏱ tiempo, 🎯 objetivo, 👀 una pregunta de seguimiento, y qué hacer si un estudiante necesita ayuda o va atrasado.',
    '<b>Lead the group</b> hace que los estudiantes sigan la tarjeta que abres.',
    'Las actividades interactivas se guardan solas; <b>los enlaces y los archivos necesitan Submit</b>.'
  ],
  tip: '<b>Parte 2:</b> dos situaciones en vivo. Sofia te va a pedir ayuda: tienes <b>30 segundos</b> para resolver cada una.',
  explore: 'Explorar el aula libremente →'
};
