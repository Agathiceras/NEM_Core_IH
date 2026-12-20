/* =====================================================================
   THE LESSON IN THE BO — TRAINING CONTENT (English)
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
  lang: "en",
  title: "Teaching with the lesson in the BO",
  chip: "Tutor training · New lesson format",
  footer: "kodland · Teaching with the lesson in the BO",
  passPct: 80,
  // Web App URL (Google Apps Script) of the IH surveys Google Sheet (one tab per training + survey).
  // Same URL in every language. Empty = the answers only go to the LMS (postMessage event "survey").
  surveyUrl: "https://script.google.com/macros/s/AKfycbyqcgAH0k4lQ93-Ilt4N1FZfYffj_ubiLuj0S_3eNAGYh-VuoHjmt-7tX3Px_k9xgE-/exec",

  ui: {
    stepOf: "Step {n} of {total}",
    nextUp: "Next up",
    finish: "Finish the training",
    back: "← Back",
    next: "Continue →",
    start: "Let’s start →",
    welcome: "Welcome",
    done: "Done",
    keyTakeaway: "Key takeaway:",
    howTitle: "Every step works the same way",
    outcomesTitle: "By the end of this training you’ll be able to:",
    secs: {
      exp: ["💡", "Explanation", "What you need to know"],
      ex:  ["👀", "Example", "See it in the real lesson"],
      you: ["✍️", "Your turn", "Try it yourself"]
    },
    viewTutor: "👩‍🏫 What you see",
    viewStudent: "🧒 What the student sees",
    tagStudent: "🧒 Student view",
    tagNotes: "👩‍🏫 Teacher notes",
    tagTutor: "👩‍🏫 Tutor view",
    realCard: "Real card:",
    cardOf: "{course} · Lesson {lesson} · card {n}.",
    lookHere: "👀 Look here",
    quizRight: "✅ Correct! ",
    quizWrong: "❌ Incorrect. Review the content above and try again.",
    wrongMark: "❌ Incorrect",
    checkAnswers: "Check my answers",
    answered: "{n}/{total} answered",
    retry: "↺ Try again",
    checkPass: "✅ {right}/{total} correct. Well done!",
    checkFail: "❌ {right}/{total} correct. You need {pct}%. Have another look at the content above and try again.",
    checkLocked: "🔒 Find the lesson material in the BO first.",
    surveyTag: "Your opinion · no wrong answer",
    lockRule: "Each step opens when you solve “Your turn” of the step before.",
    lockedNext: "Solve “Your turn” to open the next step.",
    lockedStep: "🔒 This step opens when you solve “Your turn” of the step before.",
    startLocked: "Answer the survey above to start the training.",
    simOpen: "▶ Open the simulator",
    simReopen: "↺ Open the simulator again",
    simDone: "✅ Simulator completed",
    simTodo: "○ Simulator pending",
    winTodo: "The simulator is open. When you finish, a message appears here.",
    winDone: "✅ Done! Close this window with ✕ Close and continue in the training.",
    zoom: "Zoom",
    surveyMulti: "Choose all that apply.",
    surveyWrite: "Write here…",
    surveyOptional: "optional",
    surveySend: "Send my answers",
    surveyMissing: "Please answer every question that isn’t optional.",
    surveyThanks: "✅ <b>Thank you!</b> Your answers have been sent.",
    finalTitle: "You’ve completed the training! 🎉",
    finalText: "<b>Next step: complete the DST.</b> Go back to the <b>LMS platform</b> and answer the DST, the final test of this training.",
    close: "Close",
    menu: "Menu",
    menuHide: "Hide the menu: the content uses the whole screen",
    menuShow: "Show the menu",
    reviewMode: "Review mode",
    reviewTip: "Every step is open and every check is already completed with its right answers, so you can review the content freely. Nothing is saved or sent to the LMS.",
    videoOpen: "Open in a new tab ↗",
    devLink: "🛠 Developer",
    devAll: "Mark all done",
    // Shown above every video in the translated versions only (the videos are in English).
    // Say which language to choose: the language of this file.
    subsTip: "<b>The video is in English.</b> Turn on the automatic subtitles: click <b>CC</b> (or ⚙️ → Subtitles) and choose <b>English</b>.",
    // Start survey: who you are (goes with your answers to the results sheet)
    emailLabel: "Your Kodland corporate e-mail",
    emailPlaceholder: "name.surname@kodland.org",
    emailError: "Please write your Kodland corporate e-mail (it ends in @kodland…).",
    regionLabel: "Your region",
    regionPlaceholder: "Choose your region…",
    regionError: "Please choose your region.",
    // [id (do NOT translate), visible name]
    regions: [["brazil", "Brazil"], ["latam", "LATAM (incl. Spain)"], ["mena", "MENA"], ["italy", "Italy"], ["poland", "Poland"], ["uk", "UK"], ["usa", "USA"], ["indonesia", "Indonesia"], ["gcc", "GCC"], ["cis", "CIS"]]
  },

  intro: {
    kicker: "Tutor training",
    title: "Teaching with the lesson in the BO",
    lead: "Welcome! Courses in the new format work a little differently: there’s no Wiki manual and no presentation, because the whole lesson lives in the BO. In about 75 minutes we’ll show you where to find it, how to prepare it, how to lead it in Classroom, how your students learn in this format and how they create in Kodland Sparks. And you’ll practise it all yourself, step by step.",
    meta: ["⏱ About 75 min", "10 steps", "Practice in the BO, in Sparks and in Classroom", "Short module checks", "2 short surveys"],
    outcomes: [
      "Find and prepare any lesson in the BO, with the Teacher notes as your guide",
      "Lead your group in Classroom without slides, and make sure every project is handed in",
      "Teach so your students explore, create their own projects and share them in Kodland Sparks"
    ],
    // Pop-up when the tutor clicks "Let’s start" (before step 1)
    warn: { title: "Before you start",
      html: "Do every check and every practice task properly. If the tasks are not completed properly, you will be asked to <b>retake the training</b>.",
      btn: "Continue!" }
  },

  /* The start survey (Welcome page): "Let’s start" opens when it is sent */
  surveys: {
    start: { id: "start", identity: true, e: "👋", title: "Before you start: a quick check-in",
      intro: "Your e-mail and three short questions. There are no right or wrong answers: they just help us support you better.",
      questions: [
        { id: "feeling", type: "choice", q: "How do you feel about teaching with the new lesson format right now?",
          o: ["😟 Worried", "😐 Unsure", "🙂 Calm", "🤩 Excited"] },
        { id: "formats", type: "multi", q: "In which formats have you taught lessons?",
          o: ["📚 Traditional (Wiki + presentations)", "👥 Parallel", "🧩 New model (instructions in the platform)"] },
        { id: "confidence", type: "scale", q: "How confident do you feel about teaching with the new models?",
          low: "Not at all", high: "Completely" }
      ]}
  },

  steps: [
    /* ================= 1 ================= */
    { id: "bo", t: "From the Wiki to the BO", k: "5 min",
      bridge: "Let’s start with the biggest change: where the lesson lives now, and why.",
      exp: [
        { t: "html", html: "<p>Until now, your lesson was split between places: the <b>manual in the Wiki</b> for you, and in the BO the <b>presentation</b> you shared on screen, the course materials and the instructions for students. In the new format there’s no Wiki manual and no presentation, and that’s on purpose: nothing is missing.</p>" },
        { t: "ba", before: ["Before", ["Before, you found everything in the BO, but it sent you to different places: the instructions to teach the lesson took you to the <b>Wiki</b>, and the presentation with the theory took you to <b>Google Slides</b>", "You shared your screen and your students watched", "For the activities to show as completed, you had to tell your students to click <b>Submit</b>"], "media/With_Wiki.png"],
                   now: ["Now", ["All the content of the lesson is inside the <b>assignments</b>. No presentation, no manuals in the Wiki", "Instead of the Wiki, you now have <b>Teacher notes</b> inside the assignments, and only you see them", "Instead of showing Google Slides, you now use a button, <b>Lead the group</b> (you’ll see how it works later): your students see your cards and follow the lesson", "Test answers are <b>saved and graded automatically</b>. Only a link or a project file needs the <b>Submit</b> button"], "media/With_BO.png"] },
        { t: "html", html: "<p><b>Why this is good news for you</b></p><ul><li><b>Everything in one place.</b> Your guide sits right next to the activity it talks about.</li><li><b>Your students do, they don’t just watch.</b> Everyone works in the card, so the lesson is practice from the very first minute.</li><li><b>Their work counts.</b> What students do in the cards is saved in their classwork and homework.</li><li><b>Always up to date.</b> When the course team improves a card, you see the new version right away.</li></ul>" }
      ],
      ex: [
        { t: "callout", kind: "tip", e: "👆", html: "Try it in the example: click <b>👩‍🏫 What you see</b> and <b>🧒 What the student sees</b>, and compare how <b>you</b> see the card and how your <b>student</b> sees it in Classroom." },
        { t: "bocard", task: 4, mode: "both", cap: "One card, two views: you see the Teacher notes on top, your student sees only the activity." }
      ],
      you: [
        { t: "check", id: "wiki", title: "Module check: from the Wiki to the BO",
          intro: "Three quick questions. Answer all of them, then check. You need {pct}%.",
          fail: "❌ {right}/{total} correct. Have another look at the explanation above and try again.",
          questions: [
            { q: "You’re preparing a lesson in the new format and can’t find the Wiki manual or the presentation. What’s going on?",
              o: ["They were lost, so you should write to support",
                  "There are none: your guide is in the BO lesson",
                  "You should use the manual of a similar course"],
              a: 1 },
            { q: "There are no slides any more. How do your students follow the lesson?",
              o: ["You share the BO page on your screen",
                  "With Lead the group, they see your cards",
                  "Each student reads the Wiki on their own"],
              a: 1 },
            { q: "A student answers the test questions of a card. What else must they do so it counts?",
              o: ["Nothing: test answers are saved and graded automatically",
                  "Click Submit under the test, or the answers are lost",
                  "Send you a screenshot of the answers in the chat"],
              a: 0 }
          ]}
      ],
      key: "No Wiki, no slides: the lesson <b>is</b> the cards in the BO, and your guide is <b>inside</b> them." },

    /* ================= 2 ================= */
    { id: "find", t: "Prepare for the lesson", k: "6 min",
      bridge: "So, where’s the manual to prepare the lesson? Good news: you don’t need one any more.",
      exp: [
        { t: "html", html: "<p class=\"bigq\">❓ So how do I prepare the lesson without a manual?</p><p>Easy: the content of <b>every lesson is in the BO</b>. This short video shows you how to find it:</p>" },
        { t: "callout", kind: "tip", e: "📝", html: "The video uses the <b>Pixel Art</b> course as an example. You find the lesson <b>the same way in every course in the new format</b>, but the notes can be organised a little differently from course to course: the number of toggles, for example, isn’t always the same." },
        { t: "video", src: "https://drive.google.com/file/d/15FygE2GD1DvcpDvNTQdJsFP9LQry-q15/preview",
          title: "How to find the lesson material in the BO",
          list: ["Open the course of your group in the BO.",
                 "Open the lesson: its cards <b>are</b> the lesson.",
                 "Start with card 1: it has the notes for the whole lesson. In the example you see the main result, the lesson route, “Short on time” and “If the tech fails”; your course may organise them a little differently."] },
        { t: "callout", kind: "tip", e: "🎬", html: "<b>Some courses also have a video in the Teacher notes</b> that explains the lesson. Not every course in the new format has one: if your lesson does, watch it when you prepare. It’s the quickest way to understand the lesson before you go through the cards." },
        { t: "callout", kind: "warn", e: "⚠️", html: "Always open the course of <b>your</b> group, in your group’s language." },
        { t: "callout", kind: "ok", e: "🧭", html: "<b>Up next: your turn.</b> You’ll practise finding the instructions of a lesson in different courses in the new format. On the way, you’ll also see the different kinds of Teacher notes a course can have." }
      ],
      key: "Your group’s course → the lesson → <b>card 1 first</b> (and the lesson video in the notes, if there is one), then every card." },

    /* ================= 3 ================= */
    { id: "practice", t: "Practice: find a lesson in the BO", k: "10 min",
      bridge: "Your turn! No guide this time: find the material of a lesson in the BO on your own.",
      exp: [
        { t: "html", html: "<p>Here you have a copy of the BO, exactly as you’ll see it in your work. It opens in a window inside the training, with three courses in the new format. Imagine you’ve just got a new group: they study <b>Vibe Coding</b>.</p><div class=\"goal\">🎯 Your task: find the material of <b>Lesson 1 of Vibe Coding</b> (the course <b>[2328] Vibe Coding … [test]</b>) and read its Teacher notes.</div><ul><li>Use what you saw in the video of step 2. You can do it!</li><li>When you open the right material, a message tells you.</li><li>Then explore freely the other two courses, <b>Code & Game lvl 1</b> and <b>Game Studio Camp</b> (it has a Pixel Art module). Open a lesson in each and compare their Teacher notes with the ones of Vibe Coding.</li><li>Close the window with <b>✕ Close</b> and answer the module check.</li></ul>" }
      ],
      you: [
        { t: "boSim", flag: "boFound", msg: "bo-lesson-found", src: "bo-copy/index.html", e: "🗂️", badge: "The BO",
          title: "BO: find the lesson material",
          text: "A copy of the real BO. Find Lesson 1 of Vibe Coding and read its Teacher notes, then explore the other two courses: about 10 minutes.",
          doneText: "✅ You found the lesson material", todoText: "○ Find the lesson material in the BO",
          winTodo: "🎯 Find the material of Lesson 1 of Vibe Coding and read its Teacher notes. When you find it, a message appears.",
          winDone: "✅ You found it! Read the Teacher notes, explore the other two courses, then close this window with ✕ Close and answer the module check." },
        { t: "check", id: "bo", needs: "boFound", title: "Module check: finding and preparing the lesson",
          intro: "Five short questions about what you found in the BO. Answer all of them, then check. You need {pct}%.",
          fail: "❌ {right}/{total} correct. Open the BO again, look at the notes of the three courses and try once more.",
          questions: [
            { survey: true, q: "Was it easy to find the lesson material in the BO?",
              o: ["Yes, I found it right away",
                  "Yes, after one or two tries",
                  "It took me a while to find it",
                  "No, it was hard to find it"] },
            { q: "Which path takes you to the material of a lesson in the BO?",
              o: ["The Wiki → the course manual → the lesson page",
                  "Courses → the course → Assignments → the activity",
                  "The group chat → the link sent by the coordinator",
                  "My profile → Settings → Downloads → the lesson file"],
              a: 1 },
            { q: "What is the block called where you find what to do in each card of the lesson?",
              o: ["Lesson manual",
                  "Teacher notes",
                  "Study guide",
                  "Course plan"],
              a: 1 },
            { q: "Do all the courses have the same Teacher notes?",
              o: ["Yes, every course uses the same sections",
                  "No, the sections change from course to course",
                  "Only the courses for the same age group"],
              a: 1 },
            { q: "In which card do you find the plan of the whole lesson?",
              o: ["Card 1",
                  "The last card",
                  "The homework card",
                  "Any card at random"],
              a: 0 }
          ]}
      ],
      key: "If you found this lesson, you can find <b>any</b> lesson: Courses → the course → Assignments → the activity. Every course organises its notes in its own way." },

    /* ================= 4 ================= */
    { id: "notes", t: "The notes of each card", k: "5 min",
      bridge: "After card 1, every card has its own short notes. Each part answers a question you’ll have in the middle of the lesson.",
      exp: [
        { t: "html", html: "<p><b>In every course</b>, the notes of a card answer three questions. The names and the format change from course to course:</p>" },
        { t: "qa", items: [
          ["⏱ Time", "“Do I spend 5 minutes here, or 20?”"],
          ["🎯 Card objective", "“What should my students get out of this card?”"],
          ["👩‍🏫 What the teacher should do", "“What do I do on this card, step by step?”"]
        ]},
        { t: "html", html: "<p><b>Extra notes and hints depend on the course.</b> Some courses add more sections, with their own names and emojis. In Vibe Coding, for example, you find these (your course may have others, or none):</p>" },
        { t: "qa", items: [
          ["🖥 Show first", "“What do I show on my screen before my students do it?”"],
          ["❓ Check", "“What do I ask to see if they’ve got it?”"],
          ["🤝 Common problems", "“My student sees this problem: what do I do?”"],
          ["🧯 Plan B", "“The tool or the AI doesn’t answer: how does my student keep working?”"]
        ]}
      ],
      ex: [
        { t: "bocard", task: 7, mode: "tutor", hl: ["🤝"], cap: "Read the notes on top (the time, what you show first, the check) and open the sections. In your course, the extra sections may look different." }
      ],
      you: [
        { t: "check", id: "notes", title: "Module check: the notes of each card",
          intro: "Two questions from your lessons. Answer both, then check. You need {pct}%.",
          fail: "❌ {right}/{total} correct. Have another look at the explanation above and try again.",
          questions: [
            { q: "Which parts do you find in the notes of a card in every course?",
              o: ["Time, card objective and what the teacher should do",
                  "Check-in question, help for students and the result",
                  "Only the time: the rest of the notes is in the Wiki",
                  "The answers of every activity in the student’s card"],
              a: 0 },
            { q: "The notes of your course have no “🤝 Common problems” section. What does it mean?",
              o: ["The card is broken: you report it to support",
                  "Nothing is wrong: extra sections vary by course",
                  "You use the notes of a different course instead"],
              a: 1 }
          ]}
      ],
      key: "Every card: <b>time, objective and what you do</b>. Extra hints depend on the course." },

    /* ================= 5 · Two types of activity ================= */
    { id: "submit", t: "Two types of activity", k: "6 min",
      bridge: "Before we leave the cards: what your students do in them has to be saved. Here’s how it works.",
      exp: [
        { t: "html", html: "<p>The cards have <b>two types of activity</b>, and each one is saved differently:</p>" },
        { t: "ba", before: ["✅ Saved automatically", ["Tests: choices, order, match, drag and drop, checklists", "Saved and graded on its own: the result appears in the top-right corner", "<b>No Submit button</b>"]],
                   now: ["📤 Needs Submit", ["A <b>link</b> or a <b>project file</b>", "The student clicks the blue <b>Submit</b> button, right next to the field", "<b>No Submit, nothing is saved</b>, even if the work is done on screen"]] },
        { t: "html", html: "<p>The project is the heart of the lesson, so make sure <b>every</b> student hands it in. And remember: in the lessons where your students publish a project in Kodland Sparks, publishing is <b>not</b> handing it in. They paste the link in the card and click <b>Submit</b>.</p>" }
      ],
      ex: [
        { t: "html", html: "<p><b>1. The real platform.</b> This is what your students see in their cards:</p>" },
        { t: "clips", items: [
          { src: "media/result_good_EM.mp4", tag: "✅ Saved automatically", cls: "ok", cap: "Cards in the right place light up. The result appears in the top-right corner." },
          { src: "media/result_bad_EM.mp4", tag: "🔁 Checked on its own", cls: "ok", cap: "Every answer is checked on its own: the result updates by itself, no Submit." },
          { src: "media/send_bottom.mp4", tag: "📤 Needs Submit", cls: "ko", cap: "A link or a project file: only the button next to the field (<b>Submit</b> or <b>Send</b>) hands it in: “Accepted”." }
        ]},
        { t: "html", html: "<p><b>2. Now try it yourself</b>, as a student, in a card like the real one:</p>" },
        { t: "acts" }
      ],
      sub: { ex: "The real platform first, then try it" },
      you: [
        { t: "check", id: "submit", title: "Module check: two types of activity",
          intro: "Three situations from your lessons. Answer all of them, then check. You need {pct}%.",
          fail: "❌ {right}/{total} correct. Try the card above again and have another go.",
          questions: [
            { q: "All your students pasted the link of their project on screen, but the next day nobody’s project is there. Why?",
              o: ["The activity in the card was broken",
                  "Nobody clicked Submit to hand it in",
                  "The tutor closed the lesson too early"],
              a: 1 },
            { q: "Which of these needs the Submit button?",
              o: ["A test with four options",
                  "Putting steps in order",
                  "The link to a project"],
              a: 2 },
            { q: "A student published their project. Is it handed in?",
              o: ["Yes, publishing is the same as handing in",
                  "Only if the project is visible to everyone",
                  "Not yet: the link goes in the card, then Submit"],
              a: 2 }
          ]}
      ],
      key: "Tests save themselves. Before you close, always ask: <b>“Did everyone hand in their project?”</b>" },

    /* ================= 6 · In Classroom: Lead the group ================= */
    { id: "lead", t: "In Classroom: Lead the group", k: "6 min",
      bridge: "You know where the material is and how your students’ work is saved. Now let’s see what the lesson looks like in Classroom.",
      exp: [
        { t: "html", html: "<p class=\"bigq\">❓ If all the material is in the BO, what happens in Classroom? Do I still use presentations?</p><p><b>No more slides.</b> The whole lesson is in the <b>Assignments</b> tab in Classroom, with the cards, the explanations and the activities.</p><p>And so that everyone follows you, just like with a presentation, Classroom has a button in its bar: <b>Lead the group</b>. Always in this order:</p><ol class=\"do\"><li><b>First</b>, open the <b>Assignments</b> tab and open a card.</li><li><b>Then</b>, click the <b>Lead the group</b> button in the Classroom bar.</li><li>From now on, your students <b>automatically</b> see whatever you have open, and each one works in their own copy. You don’t need to ask them to open or turn on anything.</li></ol><ul><li>A student who joins late lands on the card you have open.</li><li>Next to each name you see who is following you and who is working alone.</li><li>A student can click <b>Work independently</b> and come back with <b>Return</b>.</li><li>Your students never see your Teacher notes.</li></ul>" },
        { t: "callout", kind: "warn", e: "🎨", html: "<b>Inside built-in tools, nothing is copied.</b> Lead the group moves your students to the card you open, but what you do <b>inside</b> a tool, such as the built-in Studio or Wordwall, isn’t repeated on their screens. And the other way round: if your students are drawing in the built-in Studio and you move around with Lead the group on, your actions may interfere with their drawing. While they create, stay on their card." }
      ],
      ex: [
        { t: "callout", kind: "tip", e: "🎬", html: "Look closely at the order: <b>first</b> the Assignments tab and a card, <b>then</b> the <b>Lead the group</b> button in the Classroom bar. The students move to the same activity on their own, without clicking anything, at the tutor’s pace." },
        { t: "video", src: "https://drive.google.com/file/d/1zCH9K3m9L1ccSflLVLIPPdefhj_iVx0P/preview", title: "Lead the group in action" }
      ],
      you: [
        { t: "check", id: "leadgrp", title: "Module check: Lead the group",
          intro: "Four quick questions. Answer all of them, then check. You need {pct}%.",
          fail: "❌ {right}/{total} correct. Have another look at the explanation and the video, and try once more.",
          questions: [
            { q: "You want everyone to follow you. In which order do you do it?",
              o: ["Turn on Lead the group, then ask students to open Assignments",
                  "Open Assignments and a card, then click Lead the group in the bar",
                  "Share your screen, then send everyone the link of the card"],
              a: 1 },
            { q: "Lead the group is on. Do you ask your students to open the Assignments tab?",
              o: ["Yes, or they won’t see the card you open",
                  "No, they automatically see what you have open",
                  "Only students who joined the lesson late"],
              a: 1 },
            { q: "With Lead the group on, you draw something in the built-in Studio. What do your students see?",
              o: ["Your drawing appears in their Studio too",
                  "The card, but your actions in the tool aren’t repeated",
                  "Nothing: their screen stays blank until you finish"],
              a: 1 },
            { q: "Lead the group is on and a student clicks “Work independently”. What happens?",
              o: ["They leave the lesson and must join again",
                  "They work alone and see a “Return” button",
                  "Their work stops being saved in the card"],
              a: 1 }
          ]}
      ],
      key: "No slides: open <b>Assignments</b> and a card, click <b>Lead the group</b> in the Classroom bar, and everyone sees what you open." },

    /* ================= 7 · How your students learn ================= */
    { id: "learn", t: "How your students learn", k: "10 min",
      bridge: "You know how to lead the lesson. Now the most important part: <b>how</b> you teach in this format, so your students really learn.",
      exp: [
        { t: "html", html: "<p>The platform is only half of it. In this format your students don’t copy what you do: they <b>build their own project</b>, and you guide them through a loop that repeats in every lesson:</p>" },
        { t: "cycle", cls: "loop", items: [
          ["Goal", "What will I make today?"],
          ["First version", "Something that works, even if it’s simple."],
          ["Problem", "Something breaks or doesn’t look right."],
          ["Fix", "They find out why and try a solution."],
          ["Improve", "They make it better, their own way."],
          ["Show", "They present it and get feedback."],
          ["Reflect", "What did I make? What did I learn?"]
        ]},
        { t: "qa", cols: 2, items: [
          ["🔍 Let them explore first", "Give your students the chance to experiment and find out on their own. Don’t show them how to do it right away, and don’t give them the “right” answer."],
          ["🐞 Mistakes are part of learning", "When something breaks, don’t fix it for them. Ask: <i>What do you see? Why do you think it happens? What will you try? Did it work?</i>"],
          ["🎨 Their own choices", "Every project should be different. Don’t dictate ideas: let each student choose their hero, their story, their style."],
          ["🪜 More help at the start, more freedom later", "Guide closely at the beginning of the course and of each task, then step back. Fast students get an extra task or a harder version of the project; for students who fall behind, one small hint at a time, and the backup project when the lesson has one."],
          ["💬 Feedback from three sides", "From <b>you</b> (name + what worked + one tip), from the <b>group</b> (in the showcase, and with reactions and reviews in Sparks) and from <b>the student themselves</b> (in the reflection)."],
          ["🤖 Use AI, the smart way", "Don’t leave AI out. Teach the order: <b>try first, then ask the AI, then decide</b> what to take from its answer, and why."]
        ]},
        { t: "callout", kind: "tip", e: "🌟", html: "<b>Showing and publishing matter.</b> When students show their project, get good feedback and publish their work, they see the result of their effort and how others react to it. That’s what keeps them motivated to go on learning." }
      ],
      ex: [
        { t: "video", src: "https://drive.google.com/file/d/19lmD5drfCsvbXDvtanSNWH14bH0Fd0-9/preview",
          title: "A real lesson with the material in the BO",
          note: "A <b>Sound Design</b> lesson led with the cards and Lead the group. No need to watch it all: look at the start, one card and the closing. Every course in the new format works the same way." }
      ],
      sub: { ex: "A real lesson" },
      you: [
        { t: "check", id: "learn", title: "Module check: how your students learn",
          intro: "Three situations from your lessons. Answer all of them, then check. You need {pct}%.",
          fail: "❌ {right}/{total} correct. Have another look at the explanation above and try again.",
          questions: [
            { q: "A student writes: “My project stopped working, can you fix it?” What do you do first?",
              o: ["Fix it on their screen, so they don’t fall behind",
                  "Ask what they see, why it happens, what they’ll try",
                  "Send them the ready solution of the card in chat"],
              a: 1 },
            { q: "You see that all the projects in your group look exactly like your example. What should change?",
              o: ["Nothing: the same project is easier to check",
                  "Show the example longer, so they copy it better",
                  "Let each student choose their own idea and style"],
              a: 2 },
            { q: "A student finished the task long before the others. What do you do?",
              o: ["Give them an extra task or a harder version",
                  "Let them wait quietly until the group finishes",
                  "Ask them to help by doing the others’ tasks"],
              a: 0 }
          ]}
      ],
      key: "Goal → first version → problem → fix → improve → show → reflect. <b>They try, you ask.</b>" },

    /* ================= 8 · Kodland Sparks ================= */
    { id: "sparks", t: "Kodland Sparks: where students create", k: "10 min",
      bridge: "Something new in this format: the projects your students publish go to a new hub, <b>Kodland Sparks</b>. There they don’t only publish: they can also create almost any kind of code or media project, right there. In this step you’ll learn how to move around Kodland Sparks, how a project is published and how your students share it.",
      exp: [
        { t: "html", html: "<p><b>Kodland Sparks</b> is the platform where your students <b>build</b> their projects, <b>publish</b> them and get feedback from classmates and from an AI mentor. Their portfolio for the whole course lives there too. The lesson cards tell your students <b>when</b> to go to Sparks, and the work itself happens there.</p>" },
        { t: "qa", cols: 2, items: [
          ["🧒 How your students get in", "With <b>Sign in with Kodland</b>. Their Kodland platform login and password are <b>filled in automatically</b>: they don’t have to type anything, and there’s no separate registration."],
          ["👩‍🏫 How you get in", "You use <b>your own credentials</b>, different from the BO ones. The <b>Operations or Teaching department</b> gives them to you. Until you have them, the video below shows you what’s inside."]
        ]},
        { t: "html", html: "<p><b>What your students do in Sparks</b></p><ul><li><b>📰 Feed:</b> they see and react to classmates’ projects, and read the AI mentor’s feedback.</li><li><b>📁 My projects:</b> everything they saved or published, in one place.</li><li><b>🎨 Studio:</b> where they build in class: games and web apps, Python, Scratch, pixel art, animation, music, skins.</li><li><b>🚀 Publish project:</b> they share a finished project and choose who can see it (private is fine).</li><li><b>🏆 Challenges:</b> tasks with automatic checking, and crystals as a reward.</li><li><b>🤖 AI helper:</b> tips, ideas and explanations. The AI suggests, the author decides.</li></ul><p>There are no classic likes: students leave <b>reactions</b> and short <b>reviews</b> (overall impression, strengths, what to improve). Your reviews as a tutor are highlighted.</p>" },
        { t: "callout", kind: "warn", e: "🔗", html: "<b>Publishing in Sparks is not handing in.</b> Not every lesson includes publishing: the lesson’s notes tell you when. When it does, your students publish their project, then paste the link in the lesson card and click <b>Submit</b>. Two different steps: remind them of both." }
      ],
      ex: [
        { t: "callout", kind: "tip", e: "🔄", html: "<b>Sparks is updated all the time</b>, so what you see may look a little different from the video. That’s normal: the main parts stay the same." },
        { t: "video", src: "https://drive.google.com/file/d/1isAQDb0ga-CaZnxQPCRKNqKqfP_GEh0R/preview",
          title: "How Kodland Sparks works",
          note: "A short tour of the platform your students use. Watch how they <b>create in the Studio</b>, <b>publish</b> their work and build their <b>project page</b>." }
      ],
      you: [
        { t: "boSim", flag: "sparksSent", msg: "sparks-link-sent", src: "sparks-practice/index.html", e: "🚀", badge: "Practice",
          title: "Be the student: hand in your project",
          text: "A browser like your students’ one: the game is published in Kodland Sparks, and the lesson card “Publish V1” of Vibe Coding is open in another tab. Copy the link of the project and hand it in: about 3 minutes.",
          doneText: "✅ You handed in the project", todoText: "○ Hand in the link of the project",
          winTodo: "🎯 Copy the link of the project in Sparks, paste it in the card and click Submit. When it’s handed in, a message appears here.",
          winDone: "✅ Handed in! Close this window with ✕ Close and answer the module check." },
        { t: "check", id: "sparks", title: "Module check: Kodland Sparks",
          intro: "Five quick questions. Answer all of them, then check. You need {pct}%.",
          fail: "❌ {right}/{total} correct. Have another look at the explanation above and try again.",
          questions: [
            { q: "A student clicks “Sign in with Kodland” in Sparks. What do they have to type?",
              o: ["A new e-mail and password, to register in Sparks",
                  "Nothing: their Kodland login is filled in for them",
                  "Your tutor credentials, which you send in the chat"],
              a: 1 },
            { q: "Sparks looks a little different from the video in this training. What does it mean?",
              o: ["Nothing is wrong: Sparks is updated all the time",
                  "You opened a fake site: close it and tell support",
                  "Your students must wait until it’s fixed to work"],
              a: 0 },
            { q: "How do you, the tutor, get into Kodland Sparks?",
              o: ["With the same login and password as the BO",
                  "With credentials from Operations or Teaching",
                  "With the login of one of your own students"],
              a: 1 },
            { q: "In the lesson, where do your students build their project in Sparks?",
              o: ["In the Feed, next to their classmates’ work",
                  "In the Challenges, to earn more crystals",
                  "In the Studio, then they publish it there"],
              a: 2 },
            { q: "A student published their game. Where do they copy the link to hand it in?",
              o: ["From the address bar of the project page",
                  "From the Feed, under a classmate’s project",
                  "From the chat, where you send it to them"],
              a: 0 }
          ]}
      ],
      key: "Your students: <b>Sign in with Kodland</b>, nothing to type. You: credentials from <b>Operations or Teaching</b>. When the lesson asks for it: publish → link in the card → <b>Submit</b>." },

    /* ================= 9 · Your preparation routine ================= */
    { id: "routine", t: "Your preparation routine", k: "5 min",
      bridge: "You know where everything is. Here’s what to do before, and during, every lesson in this format.",
      exp: [
        { t: "html", html: "<p>You don’t need to learn the lesson by heart. You just need to know <b>where</b> things are, and to have done the whole lesson yourself.</p>" },
        { t: "routine", items: [
          ["📅", "The day before", ["Open your group’s course in the BO, then the lesson.", "If your course has a video in the Teacher notes that explains the lesson, watch it. Not every course in the new format has one.", "Read card 1 and the Teacher notes of every card.", "Do what card 1 asks you to prepare.", "<b>Do the whole lesson yourself</b>, as a student would: every task, up to the project.", "Read the next lesson too, to make your students curious at the end."]],
          ["⏰", "Just before the lesson", ["Open the lesson in the BO, with the Teacher notes in a second window.", "Turn off the <b>automatic translation</b> of your browser: it breaks codes and commands.", "Open the finished result you’ll show at the start.", "Know where the ready solution or backup project is."]],
          ["🎥", "In the lesson", ["Start on time: open <b>Assignments</b> and a card, then click <b>Lead the group</b> in the Classroom bar.", "Mark attendance during the warm-up.", "On every card, follow its Teacher notes.", "Every student <b>hands in their project</b>: a link or a file + <b>Submit</b> (and publishes it in Sparks when the lesson asks for it).", "Last minutes: the showcase and the reflection (never cut), the homework, one sentence about next lesson."]]
        ]}
      ],
      ex: [
        { t: "bocard", task: 1, mode: "notes", hl: ["📋"], cap: "In Vibe Coding, card 1 has a “📋 Before the lesson” section with what to check the day before. In your course it may be organised differently." }
      ],
      you: [
        { t: "check", id: "prep", sort: true, title: "Your checklist before the lesson",
          intro: "Which of these are part of your preparation, and which aren’t? Sort every item, then check: you only see your score. You need {pct}%.",
          o: ["✅ Part of my preparation", "❌ Not part of it"],
          fail: "❌ {right}/{total} correct. Have another look at the routine above and try again.",
          questions: [
            { q: "Open the course of my group in the BO, then the lesson", a: 0 },
            { q: "Prepare a slide presentation to show the lesson", a: 1 },
            { q: "Read card 1: main result, short-on-time rule, tech fixes", a: 0 },
            { q: "Look for the lesson manual in the Wiki", a: 1 },
            { q: "Read the Teacher notes of every card", a: 0 },
            { q: "Learn every card by heart, word by word", a: 1 },
            { q: "Do the whole lesson myself, as a student would", a: 0 },
            { q: "Send the students the answers of the activities", a: 1 },
            { q: "Know where the backup or ready solution is", a: 0 },
            { q: "Read the next lesson, to make students curious", a: 0 },
            { q: "Watch the lesson video in the Teacher notes, if the course has one", a: 0 },
            { q: "Turn off the automatic translation of my browser", a: 0 },
            { q: "Prepare my own idea for the project, for every student to copy", a: 1 }
          ]}
      ],
      key: "Read the notes, <b>do the whole lesson yourself</b>, and know where the backup is." },

    /* ================= 10 · Classroom simulator ================= */
    { id: "sim", t: "Practise in the Classroom simulator", k: "15 min",
      bridge: "You’ve seen all the pieces. Now teach a lesson in the new format in Classroom and solve real situations. Relax: nothing you do reaches a real student.",
      exp: [
        { t: "steps", items: [
          ["Part 1 · The guide", "A step-by-step tour of a lesson in the new format in Classroom. It’s your final review of the whole training, so don’t skip it."],
          ["Part 2 · Live situations", "Sofia talks (turn up the volume 🔊) and you have 30 seconds to solve each situation with the Classroom tools. Solve both (2 of 2)."],
          ["Back to the training", "When you finish, close the window with ✕ Close and answer the final survey below."]
        ]}
      ],
      you: [
        { t: "sim", flag: "classSim", msg: "mc-classroom-done", e: "🎥", badge: "Simulator",
          title: "Classroom: the guide + 3 real situations",
          text: "A live lesson in the new format: the material is in the cards, no slides. First the guide, then you solve what happens: about 15 minutes.",
          note: "The simulator opens in a window inside the training. Start with the <b>guide</b> (Part 1), then solve the <b>live situations</b> (Part 2).",
          winTodo: "Part 1: the guide · Part 2: live situations. When you finish both, a message appears here.",
          winDone: "✅ Simulator completed! Close this window with ✕ Close and answer the final survey.",
          src: "classroom-sim/Classroom_Sim.html?course=pixel" },
        { t: "survey", id: "final", needs: "classSim", e: "🏁", title: "Final survey: how do you feel now?",
          intro: "Last step! There are no right or wrong answers: your opinion helps us make the training better.",
          lockMsg: "🔒 Finish the Classroom simulator first.",
          questions: [
            { id: "feeling_now", type: "choice", q: "How do you feel now about teaching with the new lesson format?",
              o: ["😟 Worried", "😐 Unsure", "🙂 Calm", "🤩 Excited"] },
            { id: "confidence_now", type: "scale", q: "How confident do you feel now about teaching with the new models?",
              low: "Not at all", high: "Completely" },
            { id: "change", type: "open", optional: true, q: "Is there anything you would change in this training?" },
            { id: "contribution", type: "open", optional: true, q: "Anything else you would like to add? Every idea is welcome." }
          ]}
      ],
      key: "Practise once now, and your first lesson will already feel familiar." }
  ],

  end: {
    title: "Training complete. Well done! 🎉",
    lead: "You know where the lesson lives, how to find and prepare it, and how to lead it in Classroom. Your students are lucky to have you!"
  },

  /* Step 5 · the interactive card (looks like the real platform) */
  acts: {
    crumb: "My courses",
    cardName: "07 · SAVE · Hand in your project",
    user: "student",
    title: "Hand in your project",
    bannerText: "Put the steps in order, then hand in the link of your project.",
    checkedLbl: "Checked:",
    orderChecked: "when the whole order is right. Mistakes on the way are free.",
    linkChecked: "when you press Submit.",
    result: "Result",
    orderTitle: "Task 1 · Put the steps in order",
    order: ["Finish your project in the Studio", "Click Publish", "Copy the link of your project", "Paste the link here and press Submit"],
    start: [2, 0, 3, 1],
    orderOk: "✅ Saved automatically: the result is in the top-right corner. No Submit needed.",
    linkTitle: "Task 2 · Your link",
    linkText: "Paste the link to your published project.",
    placeholder: "https://…",
    submit: "✔ Submit",
    accepted: "Accepted",
    empty: "Paste a link first.",
    sentMsg: "📤 Accepted: now the tutor can see it. Without Submit, nothing would be recorded.",
    assignments: "Assignments",
    pos: "7 of 9",
    cap: "Try both: <b>drag the steps</b> with the mouse into the right order, then paste any link and press <b>Submit</b>."
  }
};
