/* ================= shell ================= */
const NAV = [["learn", "Learn"], ["practice", "Practice"], ["words", "Words"], ["grammar", "Grammar"], ["profile", "Profile"]];
let VIEW = "learn", VARG = null;
function navHTML() { return NAV.map(([k, t]) => `<button class="nav" data-view="${k}" ${VIEW === k ? 'aria-current="page"' : ""}>${ic(k)}<span>${t}</span></button>`).join(""); }
function statsHTML() {
  return `<span class="stat fire" title="Day streak">${icf("fire")}${S.streak}</span>
  <span class="stat xp" title="Total XP">${icf("bolt")}${S.xp}</span>
  <span class="stat heart" title="Hearts">${icf("heart")}${S.set.relaxed ? "∞" : S.hearts}</span>`;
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

/* ================= right rail ================= */
function weekHTML() {
  const t = today(); const days = Array.from({ length: 7 }, (_, i) => addDays(t, i - 6));
  const mx = Math.max(S.goal, ...days.map(d => S.hist[d] || 0));
  return `<div class="week">${days.map(d => { const v = S.hist[d] || 0; const [y, m, dd] = d.split("-").map(Number); const wd = "SMTWTFS"[new Date(y, m - 1, dd).getDay()]; return `<div><span>${v || ""}</span><i class="${v ? "" : "z"}" style="height:${Math.max(4, v / mx * 76)}px"></i>${wd}</div>`; }).join("")}</div>`;
}
function goalHTML() {
  const p = Math.min(100, Math.round(S.daily.xp / S.goal * 100));
  return `<div class="goal"><div class="ring" style="--p:${p}"><b>${p}%</b></div><div><b>${S.daily.xp} / ${S.goal} XP</b><div class="muted small">${p >= 100 ? "Goal reached. Sehr gut!" : "Daily goal. A lesson is about 15 XP."}</div></div></div>`;
}
function railHTML() {
  const L = level(), a = lvlXP(L), b = lvlXP(L + 1);
  const hearts = S.set.relaxed ? `<p class="muted small" style="margin:0">Relaxed mode is on: mistakes don't cost hearts.</p>` : `<div class="hearts">${Array.from({ length: 5 }, (_, i) => `<span class="${i < S.hearts ? "" : "e"}">${icf("heart")}</span>`).join("")}</div><p class="muted small" style="margin:8px 0 0">${S.hearts >= 5 ? "Full hearts. A mistake costs one." : `Next heart in ${nextHeartMin()} min, or win one back in Practice.`}</p>`;
  const got = ACH.filter(x => S.ach[x[0]]).slice(-3);
  return `<div class="panel"><h3 style="display:flex;align-items:center;gap:8px;color:var(--a1)">${icf("fire")} ${S.streak}-day streak</h3><p class="muted small" style="margin:0">${S.last === today() ? "You've practised today. See you tomorrow!" : S.streak ? "Do a lesson today to keep your streak." : "Finish a lesson to start a streak."} Best: ${S.best}</p>${weekHTML()}</div>
  <div class="panel"><h3>Daily goal</h3>${goalHTML()}</div>
  <div class="panel"><h3>Hearts</h3>${hearts}</div>
  <div class="panel"><h3>Level ${L}</h3><div class="bar"><i style="width:${(S.xp - a) / (b - a) * 100}%;background:var(--yel)"></i></div><p class="muted small" style="margin:8px 0 0">${b - S.xp} XP to level ${L + 1} · ${learnedWords()} words learned</p></div>
  <div class="panel"><h3>Badges</h3>${got.length ? got.map(([id, t, d, c, i]) => `<div class="achpop" style="margin-bottom:8px"><span class="medal" style="width:38px;height:38px;background:${c}">${ic(i)}</span><div><b>${t}</b><div class="muted small">${d}</div></div></div>`).join("") : `<p class="muted small" style="margin:0">Your first badge is one lesson away.</p>`}<button class="back" data-view="profile">All badges</button></div>`;
}

/* ================= learn: the line map ================= */
function illus(word) {
  const K = "#151515", L = "#f9d2ae", S = "#f6c49b";
  return `<svg class="ill" viewBox="0 0 360 215" aria-hidden="true" fill="none" stroke="${K}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
  <path d="M8 204h344" stroke-opacity=".5"/>
  <path d="M28 46c10-14 26-16 36-8" stroke-dasharray="2 7"/><path d="M106 22l4 8m6-10l-2 9m10-3l-7 6"/>
  <circle cx="52" cy="66" r="17" fill="${L}"/><text x="52" y="72" font-size="17" font-weight="700" text-anchor="middle" fill="${K}" stroke="none" font-family="Poppins,sans-serif">ä</text>
  <circle cx="96" cy="88" r="12" fill="${L}"/><text x="96" y="93" font-size="13" font-weight="700" text-anchor="middle" fill="${K}" stroke="none" font-family="Poppins,sans-serif">ß</text>
  <path d="M214 134l-16 66m16-66l16 66"/>
  <rect x="132" y="22" width="166" height="112" rx="10" fill="${L}"/>
  <g fill="${K}" stroke="none"><rect x="148" y="46" width="64" height="6" rx="3"/><rect x="148" y="60" width="98" height="6" rx="3"/><rect x="148" y="74" width="80" height="6" rx="3"/><rect x="148" y="88" width="112" height="6" rx="3"/><rect x="148" y="102" width="54" height="6" rx="3"/><rect x="148" y="116" width="86" height="6" rx="3"/></g>
  <rect x="226" y="34" width="62" height="26" rx="13" fill="#f4a261"/><path d="M242 60l-4 8 10-8" fill="#f4a261"/>
  <text x="257" y="52" font-size="12.5" font-weight="700" text-anchor="middle" fill="${K}" stroke="none" font-family="Poppins,sans-serif">${esc(word)}</text>
  <path d="M302 134h24l3 62h-10l-5-48-4 48h-10z" fill="${L}"/><ellipse cx="301" cy="199" rx="9" ry="4" fill="#fff"/><ellipse cx="325" cy="199" rx="9" ry="4" fill="#fff"/>
  <path d="M296 90c12-8 26-8 34 0l-4 46h-26z" fill="${K}"/>
  <path d="M299 96l-26-14-12 4"/><circle cx="259" cy="86" r="4" fill="${S}"/>
  <path d="M328 96c8 16 6 28-2 38"/>
  <circle cx="313" cy="70" r="13" fill="${S}"/><path d="M300 68c0-14 10-18 18-16 8 2 10 10 8 16-6-6-14-6-20-2z" fill="${K}"/>
  <path d="M22 202c-8-38 22-50 44-50 30 0 52 18 50 50z" fill="#e8704f"/>
  <path d="M56 200c22 4 52 4 76-2l2-10c-24 4-50 4-74 0z" fill="${K}"/>
  <path d="M50 186c2-20 10-36 30-38 16-2 22 10 24 22l2 18z" fill="${L}"/>
  <path d="M84 162c12 4 20 2 28-6"/>
  <path d="M104 148l26-10 7 19-26 10z" fill="#fff"/><path d="M117 143l7 19"/>
  <circle cx="80" cy="124" r="15" fill="${S}"/><path d="M64 122c-2-16 10-24 22-20 10 4 12 12 10 18-10-8-20-6-26 6z" fill="${K}"/><circle cx="68" cy="104" r="7" fill="${K}"/>
  </svg>`;
}
function ringSVG(p, color, icon, label) {
  const C = 2 * Math.PI * 42, v = Math.max(0, Math.min(100, p));
  return `<div class="rg"><div class="dial"><svg class="arc" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="42" fill="none" stroke="#262626" stroke-width="8"/><circle cx="50" cy="50" r="42" fill="none" stroke="${color}" stroke-width="8" stroke-linecap="round" stroke-dasharray="${(v / 100 * C).toFixed(1)} ${C.toFixed(1)}"/></svg><div class="in" style="color:${color}">${ic(icon)}<b style="color:var(--ink)">${Math.round(v)}%</b></div></div><span style="color:${color}">${label}</span></div>`;
}
const lvlPct = (k) => { const ls = SEQ.filter(l => l.lvl === k); return ls.filter(l => isDone(l.id)).length / ls.length * 100; };
function viewLearn() {
  const c = current(), u = c.u ? unitOf(c.u) : null;
  const goalP = Math.min(100, S.daily.xp / S.goal * 100);
  const nu = u ? unitOf(u.id + 1) : null;
  const hr = new Date().getHours(), greet = hr < 11 ? "Guten Morgen" : hr < 18 ? "Hallo" : "Guten Abend";
  const mood = S.last === today() ? `${S.streak}-day streak, nice work today` : S.streak ? `Keep your ${S.streak}-day streak alive today` : "Ready for a few minutes of German?";
  let h = `<section class="greet"><div><p class="hi">${greet}, <b>${esc(S.name || "Learner")}</b></p><p class="sub">${mood}</p></div><div class="rb"><button class="rbtn" data-view="words" aria-label="Search words">${ic("search")}</button><button class="rbtn" data-view="profile" aria-label="Profile and settings">${ic("profile")}</button></div></section>
  <section class="rings" aria-label="Your progress">${ringSVG(lvlPct("A1"), "var(--yel)", "book", "Line A1")}${ringSVG(lvlPct("A2"), "var(--a1)", "grammar", "Line A2")}${ringSVG(goalP, "var(--a2)", "fire", "Today")}</section>
  <h2 class="h2">${S.xp ? "Continue learning" : "Start here"} <small>${u ? `Station ${u.id} of ${UNITS.length}` : c.lvl}</small></h2>
  <div class="stack">${nu ? `<div class="peek"><span>Up next · ${esc(nu.t)}</span><span class="rbtn" aria-hidden="true">${ic("lock")}</span></div>` : `<div class="peek"><span>Practice · keep it fresh</span><span class="rbtn" aria-hidden="true">${ic("refresh")}</span></div>`}
  <article class="feature"><div class="top"><div><h3>${u ? esc(u.t) : esc(c.t)}</h3><p>${u ? `${esc(c.t)} · ${esc(u.s)}` : esc(c.s)}</p></div>${u ? `<button class="rbtn" data-guide="${u.id}" aria-label="Open the grammar guide">${ic("book")}</button>` : ""}</div>
  ${illus(c.lvl === "A1" ? (u && u.id < 4 ? "Hallo!" : "Genau!") : "Super!")}
  <button class="startbar" data-start="${c.id}"><span>${S.done[c.id] ? "Practise<br>again" : S.xp ? "Continue<br>learning" : "Start<br>learning"}</span><span class="pl"><svg viewBox="0 0 24 24"><path d="M8 5.5v13l10.5-6.5z"/></svg></span></button></article></div>
  ${u ? `<div class="metas"><span class="chip">${ic("words")}${u.V.length} words</span><span class="chip">${ic("clock")}~10 min</span><span class="chip">${ic("star")}${unitProgress(u)}/5 done</span><button class="rbtn" data-view="practice" aria-label="Practice">${ic("practice")}</button></div>` : ""}
  <h2 class="h2" style="margin-top:34px">Your route</h2>`;
  for (const lvKey of ["A1", "A2"]) {
    const L = LV[lvKey], us = UNITS.filter(x => x.lvl === lvKey), doneU = us.filter(x => isDone(x.id + "-b")).length;
    h += `<div class="lhead"><span class="lbadge" style="background:${L.c}">${lvKey}</span><div class="grow"><h2>${L.name}</h2><p>${L.desc} · ${doneU}/${us.length} stations</p></div><div class="bar"><i style="width:${lvlPct(lvKey)}%;background:${L.c}"></i></div></div>`;
    if (lvKey === "A2" && !isDone("A1x")) h += `<p class="skip muted">Already know A1? <button data-start="A1x">Take the A1 exam</button> to open Line A2 straight away.</p>`;
    for (const x of us) {
      const firstId = x.id + "-1", open = unlocked(firstId), prog = unitProgress(x);
      h += `<section class="unit" style="--lc:${L.c}"><div class="sign ${open ? "" : "locked"}"><span class="num" style="background:${L.c}">${x.id}</span><div><h3>${esc(x.t)}</h3><p>${esc(x.s)} · ${prog}/5</p></div><button class="gbtn" data-guide="${x.id}" aria-label="Grammar guide for ${esc(x.t)}">${ic("book")}<span>Guide</span></button></div><div class="stops">`;
      LESSON_KINDS.forEach((K, i) => {
        const id = x.id + "-" + (K.k === "boss" ? "b" : i + 1), dn = isDone(id), op = unlocked(id), cur = c.id === id;
        const cls = ["node", K.k === "boss" ? "boss" : "", dn ? "done" : "", cur ? "cur" : "", op ? "" : "lock"].join(" ");
        const icon = dn ? (K.k === "boss" ? "crown" : "check") : !op ? "lock" : K.k === "boss" ? "crown" : K.k === "hs" ? "mic" : K.k === "gr" ? "book" : "star";
        const side = i % 2 ? "l" : "r"; const sc = S.done[id] && S.done[id].best != null ? ` · best ${S.done[id].best}%` : "";
        h += `<div class="stop ${op ? "" : "off"}"><button class="${cls}" data-node="${id}" aria-label="${esc(K.t)}${op ? "" : " (locked)"}">${cur ? `<span class="here">${S.xp ? "NEXT" : "START"}</span>` : ""}${ic(icon)}</button><div class="lbl ${side}">${esc(K.t)}<small>${esc(K.s)}${sc}</small></div></div>`;
      });
      h += `</div></section>`;
    }
    const ex = lvKey + "x", exDone = isDone(ex);
    h += `<section class="exam" style="--lc:${L.c}"><span class="badge" style="background:${exDone ? "var(--yel)" : L.c}">${ic("trophy")}</span><div><h3>${lvKey} final exam${exDone ? " · passed" : ""}</h3><p>25 mixed questions across all of ${L.name}. Score 75% to earn your ${lvKey} badge${lvKey === "A1" ? " and open Line A2" : ""}.${S.done[ex] ? ` Best: ${S.done[ex].best}%` : ""}</p><button class="btn ${exDone ? "ghost" : ""}" data-start="${ex}">${exDone ? "Retake exam" : "Take the exam"}</button></div></section>`;
  }
  h += `<p class="note">Sprachbahn covers the core grammar, vocabulary and situations of CEFR levels A1 and A2. Pair it with real German (podcasts, shows, conversations) to go further.</p>`;
  return h;
}
function lessonSheet(id) {
  const L = SEQ[SEQI[id]];
  if (!unlocked(id)) { sfx("bad"); toast("Locked. Finish the stop before this one first."); return; }
  const u = L.u ? unitOf(L.u) : null; const d = S.done[id];
  const info = { w1: "About 12 exercises: word cards, picking, matching and listening.", w2: "About 12 exercises: new words, typing and your first sentences.", gr: "Short drills on this unit's grammar. Read the guide first if it's new.", hs: "Dictation, speaking aloud and a short dialogue.", boss: "15 harder questions. No hints. Score 80% to pass.", exam: "25 questions across the whole level. Score 75% to pass." }[L.k];
  modal(`<p class="kicker" style="color:${LV[L.lvl].hex}">${u ? `Station ${u.id} · ${esc(u.t)}` : LV[L.lvl].name}</p><h2>${esc(L.t)}</h2><p class="muted">${info}</p>${d ? `<p class="small">Completed ${d.n}× · best ${d.best}%</p>` : ""}
  ${!S.set.relaxed && S.hearts === 0 ? `<p class="small" style="color:var(--bad)">You're out of hearts. Practise to win one back, or wait ${nextHeartMin()} min.</p>` : ""}
  <div class="acts">${u ? `<button class="btn ghost" data-guide="${u.id}">${ic("book")} Guide</button>` : ""}<button class="btn" data-start="${id}">${ic("play")} ${d ? "Practise again" : "Start"}</button></div>`);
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
    ["review", "Smart review", "Words and sentences you're about to forget, picked by spaced repetition.", "#1665d8", "refresh", P.due ? `${P.due} due today` : "Nothing due: you'll get a mix"],
    ["mistakes", "Fix my mistakes", "Only the items you got wrong before, until they stick.", "#e5484d", "target", P.weak ? `${P.weak} to fix` : "No mistakes saved yet"],
    ["listen", "Listening drill", "Hear it, then write it or pick it. Trains your ear for real speed.", "#0891b2", "ear", `${P.sents.length} sentences`],
    ["speak", "Speaking drill", "Read sentences aloud and get instant feedback on each word.", "#e2001a", "mic", micOK() ? `${P.sents.length} sentences` : "Not available in this browser"],
    ["verbs", "Verb trainer", "Fill in full conjugation tables. The fastest way to stop mixing up endings.", "#7c3aed", "pen", `${uniq(P.us.flatMap(u => u.VB)).length || 1} verbs unlocked`],
    ["gender", "der · die · das", "Rapid-fire noun genders. Colour-coded so they stick.", "#14a05a", "shuffle", `${P.vocab.filter(v => v.art).length} nouns`],
    ["grammar", "Grammar drill", "Fill-in-the-gap questions from every station you've reached.", "#ca8a04", "book", `${P.cloze.length} questions`],
    ["blitz", "60-second blitz", "As many quick answers as you can in one minute. Beat your record.", "#f27a00", "clock", `Record: ${S.st.blitz || 0}`],
  ];
  return `<h1 class="ptitle">Practice</h1><p class="psub">Keep what you've learned. Each finished session earns XP${S.set.relaxed ? "" : " and wins back a heart"}. Practice uses only stations you've reached.</p>
  <div class="grid2">${cards.map(([k, t, d, c, i, n], j) => `<button class="pcard ${j === 0 ? "hot" : ""}" data-practice="${k}" ${k === "speak" && !micOK() ? "disabled style='opacity:.55'" : ""}><span class="ic" style="background:${["#f2c14e", "#f4a261", "#e8704f", "#f6c49b"][j % 4]}">${ic(i)}</span><h3>${t}</h3><p>${d}</p><span class="cnt">${n}</span></button>`).join("")}</div>`;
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
    return `<div class="wrow"><button class="spk" data-say="${esc(v.de)}" aria-label="Play ${esc(v.de)}">${ic("spk")}</button><div class="de">${de}</div><div class="en">${esc(v.en)}</div><div class="meta"><span class="tag">${v.lvl} · Station ${v.u}</span> <span class="dots" title="Strength ${s}/5">${[1, 2, 3, 4, 5].map(i => `<i class="${s >= i ? "on" : ""}"></i>`).join("")}</span></div></div>`; }).join("");
  return (html ? `<div class="wlist">${html}</div>` : `<div class="panel"><b>No words match.</b><p class="muted small" style="margin:4px 0 0">${WF.f === "learned" ? "Finish a lesson and the words you've practised appear here." : WF.f === "weak" ? "No weak words. Nice work!" : "Try another search."}</p></div>`) +
    (rows.length > WF.n ? `<button class="btn ghost wide" style="margin-top:14px" data-more>Show more (${rows.length - WF.n} left)</button>` : "");
}
function viewWords() {
  return `<h1 class="ptitle">Words</h1><p class="psub">All ${VOCAB.length} words of the course, with audio. Articles are colour-coded: <b class="art-der">der</b>, <b class="art-die">die</b>, <b class="art-das">das</b>.</p>
  <label class="search">${ic("words")}<span class="sr">Search words</span><input id="wq" placeholder="Search German or English" value="${esc(WF.q)}" autocomplete="off"></label>
  <div class="chips">${[["all", "All"], ["A1", "A1"], ["A2", "A2"], ["learned", "Learned"], ["weak", "Needs work"]].map(([k, t]) => `<button class="chip" data-wf="${k}" aria-pressed="${WF.f === k}">${t}</button>`).join("")}</div><div id="wl">${wordList()}</div>`;
}

/* ================= grammar ================= */
function guideHTML(u) {
  const out = []; let tbl = null;
  const flush = () => { if (tbl) { out.push(`<div class="tw"><table>${tbl.map((r, i) => `<tr>${r.map(c => r.hd ? `<th>${md(c)}</th>` : `<td>${md(c)}</td>`).join("")}</tr>`).join("")}</table></div>`); tbl = null; } };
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
    return `<button class="back" data-view="grammar">${ic("arrow")} All guides</button><p class="kicker" style="color:${LV[u.lvl].hex};margin-top:14px">${u.lvl} · Station ${u.id}</p><h1 class="ptitle" style="margin-top:0">${esc(u.t)}</h1><p class="psub">${esc(u.s)}. Tap the speaker on any example to hear it.</p>
    <article class="guide">${guideHTML(u)}</article>
    <h3 class="sec">Words in this station</h3><div class="wlist">${u.V.map(v => `<div class="wrow"><button class="spk" data-say="${esc(v.de)}" aria-label="Play">${ic("spk")}</button><div class="de">${v.art ? `<span class="art-${v.art}">${v.art}</span> ${esc(v.noun)}` : esc(v.de)}</div><div class="en">${esc(v.en)}</div><div></div></div>`).join("")}</div>
    <div style="display:flex;gap:12px;margin-top:22px;flex-wrap:wrap"><button class="btn" data-node="${nxt.id}">${ic("play")} Practise this grammar</button>${u.id > 1 ? `<button class="btn ghost" data-guide="${u.id - 1}">Previous</button>` : ""}${u.id < UNITS.length ? `<button class="btn ghost" data-guide="${u.id + 1}">Next guide</button>` : ""}</div>`;
  }
  return `<h1 class="ptitle">Grammar guides</h1><p class="psub">Short, example-first explanations for every station. Read one before its grammar lesson, and come back whenever something feels shaky.</p>
  ${["A1", "A2"].map(k => `<h3 class="sec">${LV[k].name}</h3><div class="glist">${UNITS.filter(u => u.lvl === k).map(u => `<button class="gitem" data-guide="${u.id}"><span class="n" style="background:${LV[k].c}">${u.id}</span><div><b>${esc(u.t)}</b><span>${esc(u.s)}</span></div></button>`).join("")}</div>`).join("")}`;
}

/* ================= profile ================= */
function viewProfile() {
  const L = level(); const acc = S.st.answered ? Math.round(S.st.correct / S.st.answered * 100) : 0;
  const tiles = [["fire", "#f4a261", S.best, "Best streak"], ["bolt", "#f2c14e", S.xp, "Total XP"], ["words", "#e8704f", learnedWords(), "Words learned"], ["target", "#f6c49b", acc + "%", "Accuracy"]];
  const sw = (k, t, d) => `<div class="set"><div><b>${t}</b><span>${d}</span></div><button class="sw" role="switch" aria-checked="${!!S.set[k]}" data-sw="${k}" aria-label="${t}"></button></div>`;
  const seg = (k, opts, t, d) => `<div class="set"><div><b>${t}</b><span>${d}</span></div><div class="seg">${opts.map(([v, l]) => `<button data-seg="${k}" data-v="${v}" aria-pressed="${String(S.set[k] ?? S[k]) === String(v)}">${l}</button>`).join("")}</div></div>`;
  const voiceOpts = [["auto", "Auto"], ["device", "Device"]].concat(VOICE.tts ? [["claude", "Claude"]] : []);
  return `<div class="phead"><span class="avatar">${esc((S.name || "?")[0].toUpperCase())}</span><div style="flex:1"><label class="sr" for="pname">Your name</label><input id="pname" value="${esc(S.name)}" placeholder="Your name" maxlength="30"><div class="muted">Level ${L} · ${isDone("A2x") ? "A2 certified" : isDone("A1x") ? "A1 certified · on Line A2" : "on Line A1"}</div></div></div>
  <div class="tiles">${tiles.map(([i, c, v, t]) => `<div class="tile"><span style="color:${c}">${icf(i)}</span><div><b>${v}</b><span>${t}</span></div></div>`).join("")}</div>
  <div class="panel"><h3>Last 7 days</h3>${weekHTML()}</div>
  <h3 class="sec">Badges · ${Object.keys(S.ach).length}/${ACH.length}</h3>
  <div class="achs">${ACH.map(([id, t, d, c, i]) => `<div class="ach ${S.ach[id] ? "" : "no"}"><span class="med" style="background:${c}">${ic(i)}</span><b>${t}</b><span>${d}</span></div>`).join("")}</div>
  <h3 class="sec">Settings</h3>
  ${seg("goal", [[10, "10"], [30, "30"], [50, "50"], [100, "100"]], "Daily goal (XP)", "10 is casual, 100 is intense.")}
  ${sw("sfx", "Sound effects", "Chimes for right and wrong answers.")}
  ${sw("speak", "Speaking exercises", micOK() || !MIC.kind ? (MIC.kind ? "Read sentences aloud and get checked." : "This browser can't listen here. Chrome or Edge works best.") : "Read sentences aloud and get checked.")}
  ${sw("relaxed", "Relaxed mode", "No hearts: learn at your own pace without penalties.")}
  ${seg("voice", voiceOpts, "German voice", VOICE.browser ? `Device voice: ${esc(VOICE.browser.name)}` : VOICE.tts ? "No German voice on this device, so Claude's voice is used." : "No German voice found. Install one in your system's speech settings.")}
  ${seg("rate", [[0.8, "Slow"], [0.95, "Normal"], [1.1, "Fast"]], "Speaking speed", "The turtle button always plays extra slow.")}
  <div class="set"><div><b>Test the audio</b><span>You should hear a German sentence.</span></div><button class="btn ghost" data-say="Hallo! Ich bin deine Deutschlehrerin.">${ic("spk")} Play</button></div>
  <div class="set"><div><b>Your progress</b><span>${cloud ? "Saved to your Claude account and this browser." : "Saved in this browser."}</span></div><button class="btn ghost" id="reset" style="color:var(--bad)">Reset</button></div>`;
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
  const r = $("#reset"); if (r) r.onclick = () => modal(`<h2>Reset all progress?</h2><p class="muted">XP, streak, badges and word strength will be deleted. This can't be undone.</p><div class="acts"><button class="btn ghost" data-close>Keep my progress</button><button class="btn bad" id="doreset">Reset</button></div>`, (m) => $("#doreset", m).onclick = () => { const set = S.set; S = fresh(); S.set = set; save(); closeModal(); go("learn"); toast("Progress reset. Viel Erfolg!"); });
}
document.addEventListener("click", (e) => {
  const g = e.target.closest("[data-guide]"); if (g) { closeModal(); go("grammar", +g.dataset.guide); return; }
  const s = e.target.closest("[data-start]"); if (s) { closeModal(); startLesson(s.dataset.start); return; }
  if (e.target.closest("[data-more]")) { WF.n += 120; $("#wl").innerHTML = wordList(); }
});
window.addEventListener("hashchange", () => { fromHash(); render(); });
