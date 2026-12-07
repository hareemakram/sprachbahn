/* ================= shell ================= */
const NAV = [["learn", "Learn"], ["practice", "Practice"], ["words", "Words"], ["grammar", "Grammar"], ["profile", "Profile"]];
let VIEW = "learn", VARG = null;
function navHTML() { return NAV.map(([k, t]) => `<button class="nav" data-view="${k}" ${VIEW === k ? 'aria-current="page"' : ""}>${ic(k)}<span>${t}</span></button>`).join(""); }
function statsHTML() {
  return `<span class="stat" title="Day streak">${art("fire")}${S.streak}</span>
  <span class="stat" title="Total XP">${art("star")}${S.xp}</span>
  <span class="stat" title="Hearts">${art("heart")}${S.set.relaxed ? "∞" : S.hearts}</span>`;
}
function go(v, arg) { VIEW = v; VARG = arg ?? null; const h = arg != null ? `${v}-${arg}` : v; if (location.hash.slice(1) !== h) history.replaceState(null, "", "#" + h); render(); window.scrollTo(0, 0); }
function fromHash() { const h = location.hash.slice(1); const m = h.match(/^(learn|practice|words|grammar|profile)(?:-(\d+))?$/); if (m) { VIEW = m[1]; VARG = m[2] ? +m[2] : null; } }
function render() {
  tick();
  $("#side-nav").innerHTML = navHTML(); $("#tabs").innerHTML = navHTML(); $("#topstats").innerHTML = statsHTML();
  const V = { learn: viewLearn, practice: viewPractice, words: viewWords, grammar: viewGrammar, profile: viewProfile }[VIEW] || viewLearn;
  $("#view").innerHTML = V(); bindView(); $("#rail").innerHTML = railHTML();
}
document.addEventListener("click", (e) => {
  const n = e.target.closest("[data-view]"); if (n) { go(n.dataset.view); return; }
  const s = e.target.closest("[data-say]"); if (s) { e.preventDefault(); say(s.dataset.say, s.dataset.slow === "1"); }
});
const arrow = `<span class="arr"><svg class="i" viewBox="0 0 24 24"><path d="M5 12h13 M13 6l6 6-6 6"/></svg></span>`;

/* ================= right rail ================= */
function weekHTML() {
  const t = today(); const days = Array.from({ length: 7 }, (_, i) => addDays(t, i - 6));
  const mx = Math.max(S.goal, ...days.map(d => S.hist[d] || 0));
  return `<div class="week">${days.map(d => { const v = S.hist[d] || 0; const [y, m, dd] = d.split("-").map(Number); const wd = "SMTWTFS"[new Date(y, m - 1, dd).getDay()]; return `<div><span>${v || ""}</span><i class="${v ? "" : "z"}" style="height:${Math.max(4, v / mx * 76)}px"></i>${wd}</div>`; }).join("")}</div>`;
}
function goalHTML() {
  const p = Math.min(100, Math.round(S.daily.xp / S.goal * 100));
  return `<div class="goal"><div class="ring" style="--p:${p}"><b>${p}%</b></div><div><b>${S.daily.xp} / ${S.goal} XP</b><div class="muted small">${p >= 100 ? "Goal reached. Sehr gut!" : "A lesson is about 15 XP."}</div></div></div>`;
}
function railHTML() {
  const L = level(), a = lvlXP(L), b = lvlXP(L + 1);
  const hearts = S.set.relaxed ? `<p class="muted small" style="margin:0">Relaxed mode is on: mistakes don't cost hearts.</p>` : `<div class="hearts">${Array.from({ length: 5 }, (_, i) => art("heart", i < S.hearts ? "" : "e")).join("")}</div><p class="muted small" style="margin:8px 0 0">${S.hearts >= 5 ? "Full hearts. A mistake costs one." : `Next heart in ${nextHeartMin()} min, or win one back in Practice.`}</p>`;
  const got = ACH.filter(x => S.ach[x[0]]).slice(-3);
  return `<div class="panel"><h3>${art("fire", "pi")} ${S.streak}-day streak</h3><p class="muted small" style="margin:0">${S.last === today() ? "You've practised today. See you tomorrow!" : S.streak ? "Do a lesson today to keep your streak." : "Finish a lesson to start a streak."} Best: ${S.best}</p>${weekHTML()}</div>
  <div class="panel"><h3>${art("calendar", "pi")} Daily goal</h3>${goalHTML()}</div>
  <div class="panel"><h3>${art("heart", "pi")} Hearts</h3>${hearts}</div>
  <div class="panel"><h3>${art("star", "pi")} Level ${L}</h3><div class="bar"><i style="width:${(S.xp - a) / (b - a) * 100}%"></i></div><p class="muted small" style="margin:8px 0 0">${b - S.xp} XP to level ${L + 1} · ${learnedWords()} words learned</p></div>
  <div class="panel"><h3>${art("trophy", "pi")} Badges</h3>${got.length ? got.map(([id, t, d]) => `<div class="achpop" style="margin-bottom:8px">${art(ACHIMG[id], "pi")}<div><b>${t}</b><div class="muted small">${d}</div></div></div>`).join("") : `<div class="achpop">${art("sleep", "railpic")}</div><p class="muted small" style="margin:6px 0 0">Your first badge is one lesson away.</p>`}<button class="back" data-view="profile">All badges</button></div>`;
}

/* ================= learn: the path ================= */
function ringSVG(p, color, img, label) {
  const C = 2 * Math.PI * 42, v = Math.max(0, Math.min(100, p));
  return `<div class="rg"><div class="dial"><svg class="arc" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="42" fill="none" stroke="#efe9ff" stroke-width="9"/><circle cx="50" cy="50" r="42" fill="none" stroke="${color}" stroke-width="9" stroke-linecap="round" stroke-dasharray="${(v / 100 * C).toFixed(1)} ${C.toFixed(1)}"/></svg><div class="in">${art(img)}<b>${Math.round(v)}%</b></div></div><span>${label}</span></div>`;
}
const lvlPct = (k) => { const ls = SEQ.filter(l => l.lvl === k); return ls.filter(l => isDone(l.id)).length / ls.length * 100; };
const starsFor = (best) => best >= 100 ? 3 : best >= 85 ? 2 : 1;
function viewLearn() {
  const c = current(), u = c.u ? unitOf(c.u) : null;
  const goalP = Math.min(100, S.daily.xp / S.goal * 100);
  const nu = u ? UNITS[u.n] : null;
  const hr = new Date().getHours(), greet = hr < 11 ? "Guten Morgen" : hr < 18 ? "Hallo" : "Guten Abend";
  const L = level(), a = lvlXP(L), b = lvlXP(L + 1);
  const mood = S.last === today() ? `${S.streak}-day streak. Toll gemacht! Keep going?` : S.streak ? `Keep your ${S.streak}-day streak alive today!` : "Ready for a new German lesson?";
  let h = `<div class="topline"><div class="lvpill">${art("idle")}<div><b>Lv. ${L}</b><div class="bar"><i style="width:${(S.xp - a) / (b - a) * 100}%"></i></div><small>${S.xp - a} / ${b - a} XP</small></div></div><div class="rb"><button class="rbtn" data-view="words" aria-label="Search words">${ic("search")}</button><button class="rbtn" data-view="profile" aria-label="Profile and settings">${ic("profile")}</button></div></div>
  <section class="hello"><div><h1>${greet}${S.name ? `, <span>${esc(S.name)}</span>` : ""}!</h1><p>${mood}</p></div>${art("castle", "castle")}${art("star", "spark", "")}${art("flag", "mascot")}</section>
  <section class="rings" aria-label="Your progress">${ringSVG(lvlPct("A1"), "#8b6cf0", "book", "Line A1")}${ringSVG(lvlPct("A2"), "#ffc53d", "star", "Line A2")}${ringSVG(goalP, "#f58fb7", "fire", "Today")}</section>
  <h2 class="h2">${S.xp ? "Weiterlernen" : "Start here"} <small>${u ? `Station ${u.n} of ${UNITS.length}` : c.lvl}</small></h2>
  <div class="stack">${nu ? `<div class="peek"><span>Up next · ${esc(nu.t)}</span>${art("gift")}</div>` : `<div class="peek"><span>Practice · keep it fresh</span>${art("gift")}</div>`}
  <article class="feature"><div><div class="kick">${u ? `Station ${u.n} · ${u.lvl}` : c.lvl}</div><h3>${u ? esc(u.t) : esc(c.t)}</h3><p>${u ? `${esc(c.t)} · ${esc(u.s)}` : esc(c.s)}</p>
  ${u ? `<div class="prog"><div class="bar"><i style="width:${unitProgress(u) / NK * 100}%"></i></div>${unitProgress(u)} / ${NK}</div>` : ""}</div>
  ${art(c.k === "gr" || c.k === "rw" ? "read" : c.k === "hs" ? "love" : c.k === "boss" || c.k === "exam" ? "sport" : "cheer", "mascot")}
  <button class="btn wide" data-start="${c.id}">${S.done[c.id] ? "Practise again" : S.xp ? "Weiterlernen" : "Start learning"} ${arrow}</button></article></div>
  ${u ? `<div class="metas"><span class="chip">${art("book")}${u.V.length} words</span><span class="chip">${art("calendar")}~10 min</span>${u ? `<button class="chip" data-guide="${u.id}">${art("bookhex")}Guide</button>` : ""}<button class="rbtn" data-view="practice" aria-label="Practice">${ic("practice")}</button></div>` : ""}
  <h2 class="h2" style="margin-top:34px">Dein Lernpfad</h2>`;
  for (const lvKey of ["A1", "A2"]) {
    const LL = LV[lvKey], us = UNITS.filter(x => x.lvl === lvKey), doneU = us.filter(x => isDone(x.id + "-b")).length;
    h += `<div class="lhead"><span class="lbadge" style="background:linear-gradient(180deg,${LL.hex2},${LL.hex})">${lvKey}</span><div class="grow"><h2>${LL.name}</h2><p>${LL.desc} · ${doneU}/${us.length} stations</p></div><div class="bar"><i style="width:${lvlPct(lvKey)}%"></i></div></div>`;
    if (lvKey === "A2" && !isDone("A1x")) h += `<p class="skip muted">Already know A1? <button data-start="A1x">Take the A1 exam</button> to open Line A2 straight away.</p>`;
    for (const x of us) {
      const firstId = x.id + "-1", open = unlocked(firstId), prog = unitProgress(x);
      h += `<section class="unit" style="--lc:${LL.hex}"><div class="sign ${open ? "" : "locked"}"><span class="num" style="background:linear-gradient(180deg,${LL.hex2},${LL.hex})">${x.n}</span><div><h3>${esc(x.t)}</h3><p>${esc(x.s)} · ${prog}/${NK}</p></div><button class="gbtn" data-guide="${x.id}" aria-label="Grammar guide for ${esc(x.t)}">${art("book")}<span>Guide</span></button></div><div class="stops">`;
      LESSON_KINDS.forEach((K, i) => {
        const id = x.id + "-" + (K.k === "boss" ? "b" : i + 1), dn = isDone(id), op = unlocked(id), cur = c.id === id;
        const cls = ["node", K.k === "boss" ? "boss" : "", dn ? "done" : "", cur ? "cur" : "", op ? "" : "lock"].join(" ");
        const inner = K.k === "boss" ? art(dn ? "trophyb" : "medal") : dn ? ic("check") : !op ? ic("lock") : ic(K.k === "hs" ? "mic" : K.k === "gr" ? "book" : K.k === "rw" ? "pen" : "star");
        const side = i % 2 ? "l" : "r"; const best = S.done[id] && S.done[id].best;
        const stars = dn && K.k !== "boss" ? `<span class="stars">${[1, 2, 3].map(n => art("star", n <= starsFor(best) ? "" : "no")).join("")}</span>` : "";
        h += `<div class="stop ${op ? "" : "off"}"><button class="${cls}" data-node="${id}" aria-label="${esc(K.t)}${op ? "" : " (locked)"}">${cur ? `<span class="here">${S.xp ? "WEITER" : "START"}</span>` : ""}${inner}${stars}</button><div class="lbl ${side}">${esc(K.t)}<small>${esc(K.s)}${best != null && dn ? ` · best ${best}%` : ""}</small></div>${cur ? art(i % 2 ? "wave" : "excited", "buddy " + (i % 2 ? "r" : "l")) : ""}</div>`;
      });
      h += `</div></section>`;
    }
    const ex = lvKey + "x", exDone = isDone(ex);
    h += `<section class="exam" style="--lc:${LL.hex}"><span class="badge ${exDone ? "" : "no"}">${art(lvKey === "A1" ? "trophy" : "crownhex")}</span><div><h3>${lvKey} final exam${exDone ? " · passed" : ""}</h3><p>30 mixed questions across all of ${LL.name}, including reading. Score 75% to earn your ${lvKey} badge${lvKey === "A1" ? " and open Line A2" : ""}.${S.done[ex] ? ` Best: ${S.done[ex].best}%` : ""}</p><button class="btn ${exDone ? "ghost" : ""}" data-start="${ex}">${exDone ? "Retake exam" : "Take the exam"} ${arrow}</button></div></section>`;
  }
  h += `<p class="note">Sprachbahn covers the core grammar, vocabulary and situations of CEFR levels A1 and A2. Pair it with real German (podcasts, shows, conversations) to go further.</p>`;
  return h;
}
function lessonSheet(id) {
  const L = SEQ[SEQI[id]];
  if (!unlocked(id)) { sfx("bad"); toast("Locked. Finish the stop before this one first."); return; }
  const u = L.u ? unitOf(L.u) : null; const d = S.done[id];
  const info = { rw: "New words, a real German text with questions, and a short writing task with instant feedback.", w1: "About 12 exercises: word cards, picking, matching and listening.", w2: "About 12 exercises: new words, typing and your first sentences.", gr: "Short drills on this unit's grammar. Read the guide first if it's new.", hs: "Dictation, speaking aloud and a short dialogue.", boss: "15 harder questions. No hints. Score 80% to pass.", exam: "30 questions across the whole level, including reading texts. Score 75% to pass." }[L.k];
  const pic = { rw: "read", w1: "cheer", w2: "wave", gr: "read", hs: "love", boss: "sport", exam: "sport" }[L.k];
  modal(`${art(pic, "mpic")}<p class="kicker">${u ? `Station ${u.n} · ${esc(u.t)}` : LV[L.lvl].name}</p><h2>${esc(L.t)}</h2><p class="muted">${info}</p>${d ? `<p class="small">Completed ${d.n}× · best ${d.best}%</p>` : ""}
  ${!S.set.relaxed && S.hearts === 0 ? `<p class="small" style="color:var(--bad)">You're out of hearts. Practise to win one back, or wait ${nextHeartMin()} min.</p>` : ""}
  <div class="acts">${u ? `<button class="btn ghost" data-guide="${u.id}">${ic("book")} Guide</button>` : ""}<button class="btn" data-start="${id}">${d ? "Practise again" : "Start"} ${arrow}</button></div>`);
}

/* ================= practice ================= */
function practicePools() {
  const us = reachedUnits(); const ids = new Set(us.map(u => u.id));
  const seen = (it) => S.srs[it.key];
  return { us, vocab: VOCAB.filter(v => ids.has(v.u)), sents: SENTS.filter(v => ids.has(v.u)), cloze: CLOZE.filter(v => ids.has(v.u)),
    due: Object.entries(S.srs).filter(([k, r]) => r.d <= today() && ITEM[k]).length, weak: Object.entries(S.srs).filter(([k, r]) => r.w && r.s < 3 && ITEM[k]).length, seen };
}
function viewPractice() {
  const P = practicePools();
  const cards = [
    ["review", "Smart review", "Words and sentences you're about to forget, picked by spaced repetition.", "potion", P.due ? `${P.due} due today` : "Nothing due: you'll get a mix"],
    ["words", "Word trainer", "Learn the words you haven't met yet, then strengthen the weak ones.", "book", `${P.vocab.filter(v => !S.srs[v.key]).length} new words waiting`],
    ["mistakes", "Fix my mistakes", "Only the items you got wrong before, until they stick.", "target", P.weak ? `${P.weak} to fix` : "No mistakes saved yet"],
    ["listen", "Listening drill", "Hear it, then write it or pick it. Trains your ear for real speed.", "headphones", `${P.sents.length} sentences`],
    ["speak", "Speaking drill", "Read sentences aloud and get instant feedback on each word.", "heart", micOK() ? `${P.sents.length} sentences` : "Not available in this browser"],
    ["verbs", "Verb trainer", "Fill in full conjugation tables. The fastest way to stop mixing up endings.", "book", `${uniq(P.us.flatMap(u => u.VB)).length || 1} verbs unlocked`],
    ["gender", "der · die · das", "Rapid-fire noun genders. Colour-coded so they stick.", "flower", `${P.vocab.filter(v => v.art).length} nouns`],
    ["grammar", "Grammar drill", "Fill-in-the-gap questions from every station you've reached.", "bookhex", `${P.cloze.length} questions`],
    ["read", "Reading", "Short real-life texts (ads, emails, notices) with questions.", "castle", `${P.us.filter(u => u.R).length} texts`],
    ["write", "Writing", "Write emails and messages. Get instant feedback and a model answer.", "flower", `${P.us.filter(u => u.W).length} tasks`],
    ["blitz", "60-second blitz", "As many quick answers as you can in one minute. Beat your record.", "fire", `Record: ${S.st.blitz || 0}`],
  ];
  return `<div class="pagehead"><div><h1 class="ptitle">Practice</h1><p class="psub">Keep what you've learned. Each finished session earns XP${S.set.relaxed ? "" : " and wins back a heart"}. Practice uses only stations you've reached.</p></div>${art("sport")}</div>
  <div class="grid2">${cards.map(([k, t, d, im, n], j) => `<button class="pcard ${j === 0 ? "hot" : ""}" data-practice="${k}" ${k === "speak" && !micOK() ? "disabled style='opacity:.55'" : ""}><span class="ic">${art(im)}</span><h3>${t}</h3><p>${d}</p><span class="cnt">${n}</span></button>`).join("")}</div>`;
}

/* ================= words ================= */
let WF = { q: "", f: "all", n: 80 };
function wordRows() {
  const q = norm(WF.q);
  return VOCAB.filter(v => (WF.f === "all" || v.lvl === WF.f || (WF.f === "learned" && (S.srs[v.key] || {}).s >= 1) || (WF.f === "weak" && (S.srs[v.key] || {}).w)) && (!q || norm(v.de).includes(q) || norm(v.en).includes(q)));
}
function wordList() {
  const rows = wordRows();
  const html = rows.slice(0, WF.n).map(v => { const s = (S.srs[v.key] || {}).s || 0; const de = v.art ? `<span class="art-${v.art}">${v.art}</span> ${esc(v.noun)}` : esc(v.de);
    return `<div class="wrow"><button class="spk" data-say="${esc(v.de)}" aria-label="Play ${esc(v.de)}">${ic("spk")}</button><div class="de">${de}</div><div class="en">${esc(v.en)}</div><div class="meta"><span class="tag">${v.lvl} · Station ${unitOf(v.u).n}</span> <span class="dots" title="Strength ${s}/5">${[1, 2, 3, 4, 5].map(i => art("star", s >= i ? "" : "no")).join("")}</span></div></div>`; }).join("");
  return (html ? `<div class="wlist">${html}</div>` : `<div class="panel" style="text-align:center">${art("sleep", "railpic")}<b>No words here yet.</b><p class="muted small" style="margin:4px 0 0">${WF.f === "learned" ? "Finish a lesson and the words you've practised appear here." : WF.f === "weak" ? "No weak words. Nice work!" : "Try another search."}</p></div>`) +
    (rows.length > WF.n ? `<button class="btn ghost wide" style="margin-top:14px" data-more>Show more (${rows.length - WF.n} left)</button>` : "");
}
function viewWords() {
  return `<div class="pagehead"><div><h1 class="ptitle">Words</h1><p class="psub">All ${VOCAB.length} words of the course, with audio. Articles are colour-coded: <b class="art-der">der</b>, <b class="art-die">die</b>, <b class="art-das">das</b>.</p></div>${art("think")}</div>
  <label class="search">${ic("search")}<span class="sr">Search words</span><input id="wq" placeholder="Search German or English" value="${esc(WF.q)}" autocomplete="off"></label>
  <div class="chips">${[["all", "All"], ["A1", "A1"], ["A2", "A2"], ["learned", "Learned"], ["weak", "Needs work"]].map(([k, t]) => `<button class="chip" data-wf="${k}" aria-pressed="${WF.f === k}">${t}</button>`).join("")}</div><div id="wl">${wordList()}</div>`;
}

/* ================= grammar ================= */
function guideHTML(u) {
  const out = []; let tbl = null;
  const flush = () => { if (tbl) { out.push(`<div class="tw"><table>${tbl.map((r) => `<tr>${r.map(c => r.hd ? `<th>${md(c)}</th>` : `<td>${md(c)}</td>`).join("")}</tr>`).join("")}</table></div>`); tbl = null; } };
  for (const l of lines(u.g)) {
    if (l.startsWith("|")) { const hd = l.startsWith("|#"); const cells = l.replace(/^\|#?|\|$/g, "").split("|").map(s => s.trim()); cells.hd = hd; (tbl = tbl || []).push(cells); continue; }
    flush();
    if (l.startsWith("## ")) out.push(`<h3>${md(l.slice(3))}</h3>`);
    else if (l.startsWith("* ")) { const [de, en] = l.slice(2).split(" = "); out.push(`<div class="ex"><button class="spk" data-say="${esc(de)}" aria-label="Play">${ic("spk")}</button><div class="t"><b>${md(de)}</b><span>${md(en || "")}</span></div></div>`); }
    else if (l.startsWith("> ")) out.push(`<div class="tip">${md(l.slice(2))}</div>`);
    else if (l.startsWith("- ")) out.push(`<ul><li>${md(l.slice(2))}</li></ul>`);
    else out.push(`<p>${md(l)}</p>`);
  }
  flush(); return out.join("");
}
function viewGrammar() {
  if (VARG) {
    const u = unitOf(VARG); if (!u) return "";
    S.seenGuide[u.id] = 1; save();
    const nxt = SEQ.find(l => l.u === u.id && l.k === "gr");
    return `<button class="back" data-view="grammar">${ic("arrow")} All guides</button>
    <div class="pagehead"><div><p class="kicker" style="margin-top:14px">${u.lvl} · Station ${u.n}</p><h1 class="ptitle" style="margin-top:0">${esc(u.t)}</h1><p class="psub">${esc(u.s)}. Tap the speaker on any example to hear it.</p></div>${art("read")}</div>
    <article class="guide">${guideHTML(u)}</article>
    <h3 class="sec">Words in this station</h3><div class="wlist">${u.V.map(v => `<div class="wrow"><button class="spk" data-say="${esc(v.de)}" aria-label="Play">${ic("spk")}</button><div class="de">${v.art ? `<span class="art-${v.art}">${v.art}</span> ${esc(v.noun)}` : esc(v.de)}</div><div class="en">${esc(v.en)}</div><div></div></div>`).join("")}</div>
    <div style="display:flex;gap:12px;margin-top:22px;flex-wrap:wrap"><button class="btn" data-node="${nxt.id}">Practise this grammar ${arrow}</button>${u.n > 1 ? `<button class="btn ghost" data-guide="${UNITS[u.n - 2].id}">Previous</button>` : ""}${u.n < UNITS.length ? `<button class="btn ghost" data-guide="${UNITS[u.n].id}">Next guide</button>` : ""}</div>`;
  }
  return `<div class="pagehead"><div><h1 class="ptitle">Grammar guides</h1><p class="psub">Short, example-first explanations for every station. Read one before its grammar lesson, and come back whenever something feels shaky.</p></div>${art("read")}</div>
  ${["A1", "A2"].map(k => `<h3 class="sec">${LV[k].name}</h3><div class="glist">${UNITS.filter(u => u.lvl === k).map(u => `<button class="gitem" data-guide="${u.id}"><span class="n" style="background:linear-gradient(180deg,${LV[k].hex2},${LV[k].hex})">${u.n}</span><div><b>${esc(u.t)}</b><span>${esc(u.s)}</span></div></button>`).join("")}</div>`).join("")}`;
}

/* ================= profile ================= */
function viewProfile() {
  const L = level(); const acc = S.st.answered ? Math.round(S.st.correct / S.st.answered * 100) : 0;
  const tiles = [["fire", S.streak, "Day streak"], ["star", S.xp, "Total XP"], ["book", learnedWords(), "Words learned"], ["target", acc + "%", "Accuracy"]];
  const sw = (k, t, d) => `<div class="set"><div><b>${t}</b><span>${d}</span></div><button class="sw" role="switch" aria-checked="${!!S.set[k]}" data-sw="${k}" aria-label="${t}"></button></div>`;
  const seg = (k, opts, t, d) => `<div class="set"><div><b>${t}</b><span>${d}</span></div><div class="seg">${opts.map(([v, l]) => `<button data-seg="${k}" data-v="${v}" aria-pressed="${String(S.set[k] ?? S[k]) === String(v)}">${l}</button>`).join("")}</div></div>`;
  const voiceOpts = [["auto", "Auto"], ["device", "Device"]].concat(VOICE.tts ? [["claude", "Claude"]] : []);
  return `<div class="phead"><span class="avatar">${art("love")}</span><label class="sr" for="pname">Your name</label><input id="pname" value="${esc(S.name)}" placeholder="Your name" maxlength="30"><div class="muted">${isDone("A2x") ? "A2 certified" : isDone("A1x") ? "A1 certified · on Line A2" : "Deutsch-Lernende · Line A1"}</div><span class="lvchip">${art("star")}Lv. ${L}</span></div>
  <div class="tiles">${tiles.map(([i, v, t]) => `<div class="tile">${art(i)}<b>${v}</b><span>${t}</span></div>`).join("")}</div>
  <div class="panel"><h3>${art("calendar", "pi")} Last 7 days · best streak ${S.best}</h3>${weekHTML()}</div>
  <h3 class="sec">Meine Erfolge · ${Object.keys(S.ach).length}/${ACH.length}</h3>
  <div class="achs">${ACH.map(([id, t, d]) => `<div class="ach ${S.ach[id] ? "" : "no"}">${art(ACHIMG[id], "med")}<b>${t}</b><span>${d}</span></div>`).join("")}</div>
  <h3 class="sec">Einstellungen</h3>
  <div class="setbox">
  ${seg("goal", [[10, "10"], [30, "30"], [50, "50"], [100, "100"]], "Daily goal (XP)", "10 is casual, 100 is intense.")}
  ${sw("sfx", "Sound effects", "Chimes for right and wrong answers.")}
  ${sw("speak", "Speaking exercises", MIC.kind ? "Read sentences aloud and get checked." : "This browser can't listen here. Chrome or Edge works best.")}
  ${sw("relaxed", "Relaxed mode", "No hearts: learn at your own pace without penalties.")}
  ${seg("voice", voiceOpts, "German voice", VOICE.browser ? `Device voice: ${esc(VOICE.browser.name)}` : VOICE.tts ? "No German voice on this device, so Claude's voice is used." : "No German voice found. Install one in your system's speech settings.")}
  ${seg("rate", [[0.8, "Slow"], [0.95, "Normal"], [1.1, "Fast"]], "Speaking speed", "The turtle button always plays extra slow.")}
  <div class="set"><div><b>Test the audio</b><span>You should hear a German sentence.</span></div><button class="btn ghost" data-say="Hallo! Ich bin deine Deutschlehrerin.">${ic("spk")} Play</button></div>
  <div class="set"><div><b>Your progress</b><span>${cloud ? "Saved to your Claude account and this browser." : "Saved in this browser."}</span></div><button class="btn ghost" id="reset" style="color:var(--bad)">Reset</button></div></div>`;
}

/* ================= bindings ================= */
function bindView() {
  const v = $("#view");
  v.querySelectorAll("[data-node]").forEach(b => b.onclick = () => lessonSheet(b.dataset.node));
  v.querySelectorAll("[data-practice]").forEach(b => b.onclick = () => startPractice(b.dataset.practice));
  const wq = $("#wq"); if (wq) wq.oninput = () => { WF.q = wq.value; WF.n = 80; $("#wl").innerHTML = wordList(); };
  v.querySelectorAll("[data-wf]").forEach(b => b.onclick = () => { WF.f = b.dataset.wf; WF.n = 80; render(); });
  const pn = $("#pname"); if (pn) pn.onchange = () => { S.name = pn.value.trim(); save(); render(); };
  v.querySelectorAll("[data-sw]").forEach(b => b.onclick = () => { S.set[b.dataset.sw] = !S.set[b.dataset.sw]; save(); render(); });
  v.querySelectorAll("[data-seg]").forEach(b => b.onclick = () => { const k = b.dataset.seg, val = isNaN(+b.dataset.v) ? b.dataset.v : +b.dataset.v; if (k === "goal") S.goal = val; else S.set[k] = val; save(); render(); });
  const r = $("#reset"); if (r) r.onclick = () => modal(`${art("sad", "mpic")}<h2>Reset all progress?</h2><p class="muted">XP, streak, badges and word strength will be deleted. This can't be undone.</p><div class="acts"><button class="btn ghost" data-close>Keep my progress</button><button class="btn bad" id="doreset">Reset</button></div>`, (m) => $("#doreset", m).onclick = () => { const set = S.set; S = fresh(); S.set = set; save(); closeModal(); go("learn"); toast("Progress reset. Viel Erfolg!"); });
}
document.addEventListener("click", (e) => {
  const g = e.target.closest("[data-guide]"); if (g) { closeModal(); go("grammar", +g.dataset.guide); return; }
  const s = e.target.closest("[data-start]"); if (s) { closeModal(); startLesson(s.dataset.start); return; }
  if (e.target.closest("[data-more]")) { WF.n += 120; $("#wl").innerHTML = wordList(); }
});
window.addEventListener("hashchange", () => { fromHash(); render(); });
