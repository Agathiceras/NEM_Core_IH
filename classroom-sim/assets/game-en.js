/* ============================================================
   Classroom simulator · PART 2 (live situations) · ENGLISH texts
   Shared by every course. The engine is assets/game.js.
   Translate only the text inside quotes / backticks. Keep {placeholders}, HTML tags,
   and file names unchanged.
   ============================================================ */
window.GAME_TEXT = {
  startPart2: 'Start Part 2: live situations →',
  backCourses: '← Choose another course',
  skipGuide: 'Already did the guide? Go straight to the live situations →',
  shareTip: 'Share screen',
  annotTip: 'Annotate',
  chatTip: 'Chat',
  part: 'Part 2 · Situation {n}/{total}',
  score: '⭐ {n}/{total}',
  timer: '⏱ {s}s',

  intro: {
    kicker: 'Part 2',
    title: '🎮 Live situations',
    text: 'Now the lesson is live. Sofia will ask you for help <b>two times</b>. Listen to her and solve each situation with the tools of Classroom.',
    rules: [
      '🔊 <b>Turn up the volume</b> and listen carefully: Sofia speaks.',
      '⏱ You have <b>30 seconds</b> for each situation. The time starts when she finishes speaking.',
      '🧰 Use what you’d use in a real lesson: the <b>chat</b>, <b>screen sharing</b> and the <b>annotation</b> tool, <b>Lead the group</b>.',
      '⭐ Each situation you solve gives you one point. You need <b>both (2 of 2)</b> to finish the simulator.'
    ],
    btn: 'Start situation 1 →'
  },

  alert: '🔔 <b>Sofia needs help!</b> You have <b>30 seconds</b> to solve it.',
  sharing: '🔴 You are sharing your screen',
  stopShare: 'Stop sharing',
  annotOn: '✏️ Annotation on: click on the screen to point at something.',
  annotNeedsShare: 'Share your screen first to use the annotation tool.',
  chatTitle: 'Chat',
  chatPh: 'Write a message…',
  send: 'Send',
  you: 'You',

  situations: [
    { audio: 'audio/Situation_1.mp3',
      says: 'I need help, please! I can’t find where to see the activities. I can only see your camera.',
      badge: '📷 Classroom view',
      reply: 'Oh, I see it now! I’m in Assignments. Thank you! 😊',
      win: { title: 'Great choice!', text: 'Sofia was still in the <b>Classroom</b> view, where she only sees the cameras. The activities are in the <b>Assignments</b> tab, and now she’s there.' },
      fail: { title: 'Good try!', text: 'Sofia was still in the <b>Classroom</b> view, so she only saw the cameras. What you could have done:',
        options: ['💬 <b>Write in the chat</b> that she should open the <b>Assignments</b> tab.', '🖥️ <b>Share your screen</b> and, with the <b>annotation</b> tool, point at the <b>Assignments</b> tab.'] } },
    { audio: 'audio/Situation_2.mp3',
      says: 'I need help! I’m lost. The activity I’m seeing on my screen doesn’t match what you’re explaining.',
      badge: '👀 On another card',
      reply: 'Now I see the same card as you! 👍',
      win: { title: 'Great choice!', text: 'Sofia was in Assignments, but she wasn’t <b>following</b> you. With <b>Lead the group</b> on, she sees the same card as you, wherever you go.' },
      fail: { title: 'Good try!', text: 'Sofia was in Assignments, but on another card: she wasn’t following you. What you could have done:',
        options: ['🔗 Turn on <b>Lead the group</b> (follow mode): Sofia sees the same card as you, and when you move, she moves too.'] } }
  ],
  next: 'Next situation →',
  seeResult: 'See my result →',

  end: {
    kicker: 'Simulator complete',
    title: '🏆 You’ve completed the Classroom simulator!',
    score: 'You solved {n} of {total} situations.',
    text: '<p>Now close this window with <b>✕ Close</b> at the top and answer the <b>final survey</b> in the training.</p>',
    replay: '↺ Play the situations again',
    explore: 'Explore the classroom freely →',
    /* Fewer than 2 points: the simulator is not finished */
    failKicker: 'Not finished yet',
    failTitle: '🔁 Almost! Try the situations again',
    failText: '<p>You need to solve <b>both situations</b> to finish the simulator.</p><p>🔊 <b>Turn up the volume</b> and listen carefully to what Sofia says — then think: which Classroom tool solves it?</p>',
    tryAgain: '↺ Try the situations again'
  }
};
