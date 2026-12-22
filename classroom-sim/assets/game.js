/* =====================================================================
   Classroom simulator · PART 2 — live situations (shared by every course)
   Texts: assets/game-en.js (window.GAME_TEXT). Loaded after the simulator's own script,
   so it uses its globals: S, T, I, $, render, perform, curRoom, modal, closeModal, reportDone.
   Situations (30 seconds each, the timer starts when the student stops speaking):
     1 · Sofia only sees the cameras   → chat “Assignments” OR share screen + annotate the Assignments tab
     2 · Sofia sees another card        → turn on Lead the group
   (The old 'Sofia can't log in to Sparks' situation was removed: students now get in automatically.)
   ===================================================================== */
(function(){
  const G = window.GAME = {};
  const t = G.t = window.GAME_TEXT;
  const SIT = t.situations, N = SIT.length, TIME = 30, LEAD = 1;   // LEAD = the Lead the group situation
  const fill = (s, v) => String(s).replace(/\{(\w+)\}/g, (m, k) => v[k] !== undefined ? v[k] : m);
  const st = G.st = { sit:-1, live:false, left:TIME, score:0, solved:[], sharing:false, annot:false, chatOpen:false, unread:false, stuShare:null, clip:'', boOpen:false, msgs:[] };
  let timer = null, later = [];
  const wait = (fn, ms) => later.push(setTimeout(fn, ms));
  const clearAll = () => { clearInterval(timer); timer = null; later.forEach(clearTimeout); later = []; };
  const audio = new Audio();

  /* ---------- fixed layers (outside #app, so render() doesn’t rebuild them) ---------- */
  document.body.insertAdjacentHTML('beforeend', `
    <div id="gnote"></div>
    <div id="gshare"><span>${t.sharing}</span><button id="gStop">${t.stopShare}</button></div>
    <div id="gdraw"></div>
    <div id="gchat"><div class="gc-h"><b>${t.chatTitle}</b><button id="gChatX">✕</button></div><div class="gc-list" id="gcList"></div>
      <div class="gc-in"><input id="gcInput" placeholder="${t.chatPh}" autocomplete="off"><button id="gcSend">${t.send}</button></div></div>
    <div id="gbo"></div>
    <div id="gbohint"></div>`);
  const $g = s => document.querySelector(s);

  /* ---------- hooks used by the simulator ---------- */
  G.hudHTML = () => st.sit < 0 || st.sit >= N ? '' :
    `<span class="hud-chip mode">${fill(t.part, { n:st.sit + 1, total:N })}</span><span class="hud-chip gtime ${st.live && st.left <= 10 ? 'low' : ''}" id="gTimer">${fill(t.timer, { s:st.live ? st.left : TIME })}</span><span class="hud-chip">${fill(t.score, { n:st.score, total:N })}</span>`;
  G.headerBtns = () => '';
  G.tileBadge = () => S.phase === 'game' && st.sit >= 0 && st.sit < N && !st.solved[st.sit] ? `<span class="follow-badge alone">${SIT[st.sit].badge}</span>` : '';
  G.stageHTML = () => {
    if (!st.stuShare) return '';
    return `<div class="stage tasks"><div class="share gshare-view"><span class="gsv-tag">🖥️ ${T.student} · ${SIT[st.sit].badge.replace(/^\S+\s/, '')}</span><img src="${st.stuShare}" alt=""></div>
      <div class="right-col">${teacherTile()}${studentTile(S.room)}</div></div>`;
  };
  G.tool = action => {
    if (action === 'chat'){ st.chatOpen = !st.chatOpen; st.unread = false; drawChat(); }
    if (action === 'share'){ st.sharing = !st.sharing; if (!st.sharing) setAnnot(false); drawShare(); }
    if (action === 'annot'){
      if (!st.sharing){ note('🖍️ ' + t.annotNeedsShare, 2600); return; }
      setAnnot(!st.annot);
    }
  };
  G.onAction = action => {
    if (st.sit === LEAD && st.live && action === 'toggleLead' && curRoom().lead) win(LEAD);
  };

  /* ---------- small UI helpers ---------- */
  function note(html, ms){ const n = $g('#gnote'); n.innerHTML = html; n.classList.add('show'); clearTimeout(note.t); if (ms) note.t = setTimeout(() => n.classList.remove('show'), ms); }
  const hideNote = () => $g('#gnote').classList.remove('show');
  function drawShare(){ $g('#gshare').classList.toggle('show', st.sharing); if (!st.sharing) $g('#gdraw').innerHTML = ''; }
  function setAnnot(on){ st.annot = on; document.body.classList.toggle('g-annot', on); if (on) note(t.annotOn, 3000); render(); }
  function drawChat(){
    const c = $g('#gchat'); c.classList.toggle('show', st.chatOpen);
    $g('#gcList').innerHTML = st.msgs.map(m => `<div class="gm ${m.me ? 'me' : ''}"><b>${m.me ? t.you : T.student}</b><span>${m.text.replace(/</g, '&lt;').replace(/\n/g, '<br>')}</span></div>`).join('');
    $g('#gcList').scrollTop = 1e6;
    if (st.chatOpen) setTimeout(() => $g('#gcInput').focus(), 50);
    const b = document.getElementById('btnChat'); if (b){ b.classList.toggle('on-blue', st.chatOpen); const u = b.querySelector('.unread'); if (u && !st.unread) u.remove(); }
  }
  function studentSays(text){ st.msgs.push({ me:false, text }); if (!st.chatOpen) st.unread = true; drawChat(); render(); }
  function updateHud(){ const el = document.getElementById('gTimer'); if (el){ el.textContent = fill(t.timer, { s:st.left }); el.classList.toggle('low', st.left <= 10); } }

  /* ---------- the flow ---------- */
  G.intro = () => {
    clearAll(); audio.pause();
    S.phase = 'game';
    Object.assign(st, { sit:-1, live:false, score:0, solved:[], stuShare:null, msgs:[], unread:false, early:false });
    st.sharing = false; setAnnotQuiet(false); drawShare(); st.chatOpen = false; drawChat();
    const r = curRoom(); r.mode = 'tasks'; if (r.activity === null) r.activity = 0; r.lead = false; S.following = false; S.dropdown = false;
    render();
    const I2 = t.intro;
    modal(`<div class="m-card info recap"><div class="rc-kicker">${I2.kicker}</div><h2>${I2.title}</h2><p>${I2.text}</p>
      <ul class="rc-steps g-rules">${I2.rules.map((x, i) => `<li style="animation-delay:${0.1 + i * 0.25}s"><span>${x}</span></li>`).join('')}</ul>
      <div class="btns"><button class="btn-y" id="gGo">${I2.btn}</button></div></div>`);
    $g('#gGo').onclick = () => { closeModal(); startSit(0); };
  };
  function setAnnotQuiet(on){ st.annot = on; document.body.classList.toggle('g-annot', on); }

  function startSit(i){
    clearAll(); hideNote();
    st.sit = i; st.live = false; st.left = TIME; st.stuShare = null;
    const r = curRoom();
    if (i === LEAD){ r.mode = 'tasks'; r.lead = false; S.following = false; }   // Sofia is not following you
    render();
    // Sofia speaks: the audio and a caption; the 30 seconds start when she stops
    const S1 = SIT[i], cap = $('#caption');
    cap.innerHTML = `<span class="eq"><i></i><i></i><i></i><i></i></span><span><span class="who">${T.student}:</span> ${S1.says}</span>`;
    cap.style.display = 'flex';
    let started = false;
    const go = () => { if (started) return; started = true; cap.style.display = 'none'; startTimer(); };
    audio.src = S1.audio; audio.currentTime = 0;
    audio.onended = () => wait(go, 300);
    audio.play().catch(() => wait(go, 6000));
    wait(go, 12000);   // safety net if the audio can’t play
  }
  function startTimer(){
    st.live = true; st.left = TIME; render();
    if (st.sit === 0 && st.early){ st.early = false; win(0); return; }
    note(t.alert, 4000);
    timer = setInterval(() => { st.left--; updateHud(); if (st.left <= 0) lose(st.sit); }, 1000);
  }
  function stopTimer(){ clearInterval(timer); timer = null; st.live = false; }

  function win(i){
    if (st.sit !== i || !st.live || st.solved[i]) return;
    stopTimer(); st.solved[i] = true; st.score++;
    const r = curRoom();
    render();
    wait(() => studentSays(SIT[i].reply), 900);
    // 3 seconds later: the congratulations
    wait(() => {
      const W = SIT[i].win;
      modal(`<div class="m-card good"><div class="m-icon">🎉</div><h2>${W.title}</h2><p>${W.text}</p><p class="g-pts">+1 ⭐</p>
        <div class="btns"><button class="btn-y" id="gNext">${i < N - 1 ? t.next : t.seeResult}</button></div></div>`);
      $g('#gNext').onclick = () => { closeModal(); after(i); };
    }, 3000);
  }
  function lose(i){
    if (st.sit !== i || st.solved[i]) return;
    stopTimer(); render();
    const F = SIT[i].fail;
    modal(`<div class="m-card info debrief"><div class="m-icon" style="text-align:center">💪</div><h2>${F.title}</h2><p>${F.text}</p>
      <ul class="rc-steps">${F.options.map((x, k) => `<li style="animation-delay:${0.1 + k * 0.25}s"><span>${x}</span></li>`).join('')}</ul>
      <div class="btns"><button class="btn-y" id="gNext">${i < N - 1 ? t.next : t.seeResult}</button></div></div>`);
    $g('#gNext').onclick = () => { closeModal(); after(i); };
  }
  function after(i){
    st.stuShare = null; st.sharing = false; setAnnotQuiet(false); drawShare();
    if (i < N - 1) startSit(i + 1); else end();
  }
  const PASS = N;   // both situations solved to finish (they can try again as many times as they want)
  function end(){
    clearAll(); st.sit = N; st.live = false;
    const E = t.end;
    if (st.score < PASS){
      render();
      modal(`<div class="m-card info recap" style="text-align:center"><div class="rc-kicker">${E.failKicker}</div><h2>${E.failTitle}</h2>
        <div class="g-stars">${Array.from({ length:N }, (_, k) => k < st.score ? '⭐' : '☆').join(' ')}</div>
        <p><b>${fill(E.score, { n:st.score, total:N })}</b></p>${E.failText}
        <div class="btns"><button class="btn-y" id="gAgain">${E.tryAgain}</button></div></div>`);
      $g('#gAgain').onclick = () => { closeModal(); G.intro(); };
      return;
    }
    S.phase = 'done'; render();
    if (typeof reportDone === 'function') reportDone();
    modal(`<div class="m-card info recap" style="text-align:center"><div class="rc-kicker">${E.kicker}</div><h2>${E.title}</h2>
      <div class="g-stars">${Array.from({ length:N }, (_, k) => k < st.score ? '⭐' : '☆').join(' ')}</div>
      <p><b>${fill(E.score, { n:st.score, total:N })}</b></p>${E.text}
      <div class="btns"><button class="btn-p" id="gAgain">${E.replay}</button><button class="btn-y" id="gFree">${E.explore}</button></div></div>`);
    $g('#gAgain').onclick = () => { closeModal(); G.intro(); };
    $g('#gFree').onclick = closeModal;
  }

  /* ---------- chat: Enter or Send ---------- */
  // Situation 1: any message that sends Sofia to the Assignments tab counts, typos included
  // (assignment, asignment, asisgment, assigments, asignaciones, tareas, tasks…; pt: tarefas, atividades; tr: ödevler, görevler, etkinlik, aktivite; it: compiti; pl: zadania)
  const ASSIGN = /a+s+i*s*[gn]+|as+i+[gs]+|tare|task|activ|ativ|[öo]dev|g[öo]rev|etkinlik|aktivite|compit|attivit|zada[nń]|zadani|tugas|aktivitas|задан|задач|активн|مهام|المهمة|واجب|نشاط|أنشطة|انشطة/i;
  function sendChat(){
    const inp = $g('#gcInput'), text = inp.value.trim(); if (!text) return;
    st.msgs.push({ me:true, text }); inp.value = ''; drawChat();
    if (S.phase !== 'game') return;
    // Written while Sofia is still speaking: it counts as soon as the 30 seconds start
    if (st.sit === 0 && !st.live && !st.solved[0] && ASSIGN.test(text)){ st.early = true; return; }
    if (!st.live) return;
    if (st.sit === 0 && ASSIGN.test(text)) win(0);
  }
  $g('#gcSend').onclick = sendChat;
  $g('#gcInput').addEventListener('keydown', e => { if (e.key === 'Enter'){ e.preventDefault(); sendChat(); } });
  $g('#gChatX').onclick = () => { st.chatOpen = false; drawChat(); };
  $g('#gStop').onclick = () => { st.sharing = false; setAnnotQuiet(false); drawShare(); render(); };

  /* ---------- annotation: while it’s on, a click draws a mark instead of clicking ---------- */
  document.addEventListener('click', e => {
    if (!st.annot) return;
    if (e.target.closest('#btnAnnot,#btnShare,#gshare,#gnote,#gchat,#modal,#gbo')) return;
    e.preventDefault(); e.stopPropagation();
    const layer = $g('#gdraw'), tab = e.target.closest('.tb-group');
    if (tab){
      const r = tab.getBoundingClientRect();
      layer.insertAdjacentHTML('beforeend', `<i class="g-ring" style="left:${r.left - 10}px;top:${r.top - 10}px;width:${r.width + 20}px;height:${r.height + 20}px"></i>`);
      if (st.sit === 0 && st.live && st.sharing) win(0);
    } else {
      layer.insertAdjacentHTML('beforeend', `<i class="g-dot" style="left:${e.clientX - 9}px;top:${e.clientY - 9}px"></i>`);
    }
  }, true);


  // ?part=2 opens Part 2 directly (&sit=2 starts at that situation)
  if (/[?&]part=2/.test(location.search)) setTimeout(() => {
    $('#intro').style.display = 'none'; G.intro();
    const m = /[?&]sit=([1-2])/.exec(location.search);
    if (m){ closeModal(); startSit(+m[1] - 1); }
  }, 0);
})();
