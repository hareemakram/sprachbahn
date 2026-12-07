/* ================= exercise builders ================= */
const strip = (s) => s.replace(/\s*\([^)]*\)/g, "").trim();
function others(field, it, n, pool) {
  const base = norm(strip(it[field]));
  const cand = uniq(shuffle(pool).map(x => strip(x[field])).filter(x => norm(x) !== base));
  const more = uniq(shuffle(VOCAB.filter(x => x.lvl === it.lvl)).map(x => strip(x[field])).filter(x => norm(x) !== base && !cand.includes(x)));
  return [...cand, ...more].slice(0, n);
}
const toks = (s) => strip(s).replace(/[.,!?;:]/g, "").split(/\s+/).filter(Boolean);
function ex(t, o) { return Object.assign({ t }, o); }
function vEx(t, v, pool) {
  pool = pool || unitOf(v.u).V;
  if (t === "mc_en") return ex(t, { v, opts: shuffle([strip(v.en), ...others("en", v, 3, pool)]), ans: strip(v.en), key: v.key });
  if (t === "mc_de" || t === "listen_pick") return ex(t, { v, opts: shuffle([v.de, ...others("de", v, 3, pool)]), ans: v.de, key: v.key });
  return ex(t, { v, key: v.key });
}
function sEx(t, s, nDis) {
  if (t === "build" || t === "build_en") {
    const de = t === "build"; const target = toks(de ? s.de : s.en);
    const pool = SENTS.filter(x => x !== s && (de ? true : true)).flatMap(x => toks(de ? x.de : x.en));
    const low = new Set(target.map(w => w.toLowerCase()));
    const dis = uniq(shuffle(pool).filter(w => !low.has(w.toLowerCase()))).slice(0, nDis ?? 3);
    return ex(t, { s, target, tiles: shuffle([...target, ...dis]), key: s.key });
  }
  return ex(t, { s, key: s.key });
}
function cEx(t, c) { return ex(t, { c, opts: shuffle([c.a, ...c.o]), key: c.key }); }
const vbEx = (name) => ex("conj", { name, forms: VERBS[name].split(",") });
const cyc = (arr, n) => { const out = []; let p = shuffle(arr); while (out.length < n && arr.length) { if (!p.length) p = shuffle(arr); out.push(p.pop()); } return out; };

function buildLesson(L) {
  const u = L.u ? unitOf(L.u) : null; const q = [];
  const sp = micOK();
  if (L.k === "w1" || L.k === "w2") {
    const t = Math.ceil(u.V.length / 3); const A = L.k === "w1" ? u.V.slice(0, t) : u.V.slice(t, 2 * t); const all = u.V;
    const intro = A.slice(0, L.k === "w1" ? 5 : 4);
    intro.forEach(v => { q.push(vEx("intro", v)); q.push(vEx(L.k === "w1" ? "mc_en" : "mc_de", v)); });
    const rest = [];
    cyc(A.slice(intro.length), 3).forEach(v => rest.push(vEx("mc_en", v)));
    cyc(A, 2).forEach(v => rest.push(vEx("listen_pick", v)));
    cyc(A, 2).forEach(v => rest.push(vEx(L.k === "w1" ? "mc_de" : "type_de", v)));
    const nouns = A.filter(v => v.art); cyc(nouns, Math.min(2, nouns.length)).forEach(v => rest.push(vEx("gender", v)));
    rest.push(ex("match", { items: pick(A.length >= 5 ? A : all, 5) }));
    if (L.k === "w1") cyc(A, 1).forEach(v => rest.push(vEx("type_de", v)));
    else { u.X.slice(0, 3).forEach(s => rest.push(sEx("build", s, 1))); rest.push(sEx("build_en", u.X[3], 2)); }
    q.push(...shuffle(rest));
  } else if (L.k === "rw") {
    const t = Math.ceil(u.V.length / 3); const C = u.V.slice(2 * t);
    C.slice(0, 3).forEach(v => { q.push(vEx("intro", v)); q.push(vEx("mc_en", v)); });
    const rest = [];
    cyc(C, 2).forEach(v => rest.push(vEx("listen_pick", v)));
    cyc(C, 2).forEach(v => rest.push(vEx("type_de", v)));
    if (C.length >= 5) rest.push(ex("match", { items: pick(C, 5) }));
    q.push(...shuffle(rest));
    if (u.R) q.push(ex("read", { R: u.R }));
    if (u.W) q.push(ex("write", { W: u.W }));
    return q;
  } else if (L.k === "gr") {
    const cs = shuffle(u.C);
    cs.slice(0, 6).forEach(c => q.push(cEx("cloze_mc", c)));
    cs.slice(6, 8).forEach(c => q.push(cEx("cloze_type", c)));
    u.VB.slice(0, 2).forEach(n => q.push(vbEx(n)));
    if (!u.VB.length) cs.slice(8, 10).forEach(c => q.push(cEx("cloze_mc", c)));
    u.X.slice(5, 7).forEach(s => q.push(sEx("build", s, 3)));
    return [...q.slice(0, 3), ...shuffle(q.slice(3))];
  } else if (L.k === "hs") {
    const xs = shuffle(u.X);
    xs.slice(0, 3).forEach(s => q.push(sEx("listen_type", s)));
    if (sp) xs.slice(3, 6).forEach(s => q.push(sEx("speak", s)));
    else xs.slice(3, 5).forEach(s => q.push(sEx("build", s, 2)));
    xs.slice(6, 8).forEach(s => q.push(sEx("build_en", s, 3)));
    cyc(u.V, 2).forEach(v => q.push(vEx("listen_pick", v)));
    const sh = shuffle(q); sh.push(ex("dlg", { u })); return sh;
  } else if (L.k === "boss") {
    cyc(u.V, 3).forEach(v => q.push(vEx("type_de", v)));
    const cs = shuffle(u.C); cs.slice(0, 3).forEach(c => q.push(cEx("cloze_type", c))); cs.slice(3, 5).forEach(c => q.push(cEx("cloze_mc", c)));
    shuffle(u.X).slice(0, 3).forEach(s => q.push(sEx("build", s, 4)));
    shuffle(u.X).slice(0, 2).forEach(s => q.push(sEx("listen_type", s)));
    const nouns = u.V.filter(v => v.art); if (nouns.length) q.push(vEx("gender", pick(nouns, 1)[0])); else q.push(vEx("mc_de", pick(u.V, 1)[0]));
    if (u.VB.length) q.push(vbEx(pick(u.VB, 1)[0])); else q.push(vEx("mc_en", pick(u.V, 1)[0]));
    const sh = shuffle(q); if (u.R) sh.push(ex("read", { R: u.R })); return sh;
  } else if (L.k === "exam") {
    const us = UNITS.filter(x => x.lvl === L.lvl);
    const C = us.flatMap(x => x.C), X = us.flatMap(x => x.X), V = us.flatMap(x => x.V);
    pick(C, 11).forEach((c, i) => q.push(cEx(i < 6 ? "cloze_type" : "cloze_mc", c)));
    pick(X, 8).forEach((s, i) => q.push(sEx(i < 5 ? "build" : "listen_type", s, 3)));
    pick(V, 6).forEach((v, i) => q.push(vEx(i < 4 ? "type_de" : "mc_en", v, V)));
    us.filter(x => x.R).sort(() => Math.random() - .5).slice(0, 3).forEach(x => q.push(ex("read", { R: x.R })));
    us.filter(x => x.VB.length).sort(() => Math.random() - .5).slice(0, 2).forEach(x => q.push(vbEx(pick(x.VB, 1)[0])));
    return shuffle(q);
  }
  return q;
}
function buildPractice(mode) {
  const P = practicePools(); const q = [];
  const mixFor = (it) => it.key.startsWith("v:") ? vEx(pick(["mc_de", "type_de", "listen_pick", "mc_en"], 1)[0], it, P.vocab) : it.key.startsWith("s:") ? sEx(pick(["build", "listen_type", "build_en"], 1)[0], it, 3) : cEx(pick(["cloze_type", "cloze_mc"], 1)[0], it);
  if (mode === "review" || mode === "mistakes") {
    let ks = Object.entries(S.srs).filter(([k, r]) => ITEM[k] && (mode === "review" ? r.d <= today() : r.w && r.s < 3)).sort((a, b) => a[1].s - b[1].s).map(([k]) => k);
    if (mode === "review" && ks.length < 10) ks = uniq([...ks, ...Object.entries(S.srs).filter(([k]) => ITEM[k]).sort((a, b) => a[1].s - b[1].s).map(([k]) => k)]);
    if (!ks.length) ks = [...P.vocab.slice(0, 8), ...P.sents.slice(0, 4)].map(x => x.key);
    shuffle(ks.slice(0, 14)).slice(0, 12).forEach(k => q.push(mixFor(ITEM[k])));
    if (mode === "review" && q.length < 10) { const have = new Set(ks); shuffle([...P.vocab, ...P.sents, ...P.cloze]).filter(it => !have.has(it.key)).slice(0, 10 - q.length).forEach(it => q.push(mixFor(it))); }
  } else if (mode === "listen") { cyc(P.sents, 6).forEach(s => q.push(sEx("listen_type", s))); cyc(P.vocab, 4).forEach(v => q.push(vEx("listen_pick", v, P.vocab))); }
  else if (mode === "speak") cyc(P.sents, 8).forEach(s => q.push(sEx("speak", s)));
  else if (mode === "words") {
    const fresh = P.vocab.filter(v => !S.srs[v.key]).slice(0, 6), weak = P.vocab.filter(v => S.srs[v.key]).sort((a, b) => S.srs[a.key].s - S.srs[b.key].s).slice(0, 6);
    fresh.forEach(v => { q.push(vEx("intro", v)); q.push(vEx("mc_en", v, P.vocab)); });
    weak.forEach(v => q.push(vEx(pick(["mc_de", "type_de", "listen_pick"], 1)[0], v, P.vocab)));
    if (fresh.length >= 5) q.push(ex("match", { items: fresh.slice(0, 5) }));
    return q;
  }
  else if (mode === "read") P.us.filter(u => u.R).sort(() => Math.random() - .5).slice(0, 3).forEach(u => q.push(ex("read", { R: u.R })));
  else if (mode === "write") { const us = P.us.filter(u => u.W); q.push(ex("write", { W: pick(us, 1)[0].W })); }
  else if (mode === "verbs") { const vb = uniq(P.us.flatMap(u => u.VB)); cyc(vb.length ? vb : ["sein", "haben"], 4).forEach(n => q.push(vbEx(n))); }
  else if (mode === "gender") cyc(P.vocab.filter(v => v.art), 12).forEach(v => q.push(vEx("gender", v)));
  else if (mode === "grammar") cyc(P.cloze, 10).forEach((c, i) => q.push(cEx(i % 3 ? "cloze_mc" : "cloze_type", c)));
  else if (mode === "blitz") { for (let i = 0; i < 60; i++) { const r = rnd(4); const v = pick(P.vocab, 1)[0]; q.push(r === 0 && v.art ? vEx("gender", v) : r === 1 ? cEx("cloze_mc", pick(P.cloze, 1)[0]) : vEx(r === 2 ? "mc_de" : "mc_en", v, P.vocab)); } }
  return shuffle(q);
}

/* ================= session engine ================= */
let LS = null;
function startLesson(id) {
  const L = SEQ[SEQI[id]]; if (!L) return;
  if (!unlocked(id)) { toast("Locked. Finish the stop before this one first."); return; }
  const graded = L.k === "boss" || L.k === "exam";
  if (!graded && !S.set.relaxed && S.hearts <= 0) return outOfHearts();
  if (L.k === "gr" && L.u && !S.seenGuide[L.u] && !isDone(id)) {
    return modal(`${art("read", "mpic")}<p class="kicker">Before you start</p><h2>Read the guide first?</h2><p class="muted">This lesson drills the grammar of “${esc(unitOf(L.u).t)}”. The guide takes about 3 minutes and makes the drills much easier.</p><div class="acts"><button class="btn ghost" id="skipg">Start anyway</button><button class="btn" data-guide="${L.u}">${ic("book")} Read guide</button></div>`, (m) => $("#skipg", m).onclick = () => { S.seenGuide[L.u] = 1; closeModal(); startLesson(id); });
  }
  run({ id, L, mode: graded ? L.k : "lesson", q: buildLesson(L), title: L.t });
}
function startPractice(mode) {
  if (mode === "speak" && !micOK()) return toast("Speaking isn't available in this browser. Try Chrome or Edge.");
  if (mode === "mistakes" && !practicePools().weak) { toast("No saved mistakes yet, so here's a smart review instead."); mode = "review"; }
  run({ id: null, mode: mode === "blitz" ? "blitz" : "practice", pmode: mode, q: buildPractice(mode), title: "Practice" });
}
function outOfHearts() {
  modal(`${art("sleep", "mpic")}<h2>Out of hearts</h2><p class="muted">Mistakes are how you learn, but you've used all 5 hearts. A new heart arrives in ${nextHeartMin()} min, or win one back now with a quick review.</p><div class="acts"><button class="btn ghost" data-close>Later</button><button class="btn" id="earn">${ic("refresh")} Practise to earn a heart</button></div><p class="note">Prefer no hearts at all? Turn on Relaxed mode in Profile.</p>`, (m) => $("#earn", m).onclick = () => { closeModal(); startPractice("review"); });
}
function run(o) {
  LS = Object.assign({ i: 0, done: 0, total: o.q.length, correct: 0, wrong: 0, combo: 0, comboMax: 0, t0: Date.now(), miss: [], skipSpeak: false, skipListen: false, retried: new Set() }, o);
  if (LS.mode === "blitz") { LS.total = 60; LS.end = Date.now() + 60e3; }
  const el = $("#lesson"); el.hidden = false; document.body.style.overflow = "hidden";
  el.innerHTML = `<div class="lhd"><button class="xbtn" id="lx" aria-label="Quit lesson">${ic("x")}</button><div class="bar" role="progressbar" aria-label="Lesson progress"><i id="lprog" style="width:0%"></i></div><span class="combo" id="lcombo"></span><span class="stat heart" id="lhearts"></span></div><div class="lbody" id="lbody"></div><div class="lft" id="lft"></div>`;
  $("#lx").onclick = quitAsk;
  if (LS.mode === "blitz") LS.timer = setInterval(() => { const s = Math.max(0, Math.ceil((LS.end - Date.now()) / 1000)); $("#lcombo").textContent = `${s}s · ${LS.correct} right`; $("#lprog").style.width = (100 - s / 60 * 100) + "%"; if (s <= 0) { clearInterval(LS.timer); finish(); } }, 250);
  showEx();
}
function quitAsk() {
  if (!LS || LS.finished) return closeLesson();
  modal(`${art("sad", "mpic")}<h2>Quit this ${LS.mode === "lesson" ? "lesson" : "session"}?</h2><p class="muted">Your progress in it will be lost${LS.mode === "lesson" ? ", but hearts you've lost stay lost" : ""}.</p><div class="acts"><button class="btn" data-close>Keep learning</button><button class="btn ghost" id="q2" style="color:var(--bad)">Quit</button></div>`, (m) => $("#q2", m).onclick = () => { closeModal(); closeLesson(); });
}
function closeLesson() { if (LS && LS.timer) clearInterval(LS.timer); micStop(); try { speechSynthesis.cancel(); } catch (e) {} LS = null; $("#lesson").hidden = true; $("#lesson").innerHTML = ""; document.body.style.overflow = ""; render(); }
function hud() {
  if (LS.mode !== "blitz") { $("#lprog").style.width = (LS.done / LS.total * 100) + "%"; $("#lcombo").textContent = LS.combo >= 3 ? `${LS.combo} in a row!` : ""; }
  $("#lhearts").innerHTML = LS.mode === "lesson" && !S.set.relaxed ? `${art("heart")}${S.hearts}` : "";
}
let API = null;
function showEx() {
  hud();
  while (LS.q[LS.i] && ((LS.skipSpeak && LS.q[LS.i].t === "speak") || (LS.skipListen && /listen/.test(LS.q[LS.i].t)))) { LS.i++; LS.done++; }
  const E = LS.q[LS.i]; if (!E) return finish();
  const body = $("#lbody"); body.innerHTML = `<div class="ex-in" id="exin"></div>`; body.scrollTop = 0;
  API = { E, ready: false, check: null, setReady(r) { this.ready = r; const b = $("#chk"); if (b) b.disabled = !r; } };
  const foot = $("#lft"); foot.className = "lft";
  const skip = E.t === "speak" ? `<button class="btn ghost" id="skp">Can't speak now</button>` : /listen/.test(E.t) ? `<button class="btn ghost" id="skp">Can't listen now</button>` : E.t === "intro" ? "" : `<span></span>`;
  foot.innerHTML = `${skip}<button class="btn" id="chk" disabled>${E.t === "intro" ? "Got it" : "Check"}</button>`;
  const sk = $("#skp"); if (sk) sk.onclick = () => { if (E.t === "speak") LS.skipSpeak = true; else LS.skipListen = true; toast(E.t === "speak" ? "Speaking exercises skipped for this session." : "Listening exercises skipped for this session."); LS.i++; LS.done++; showEx(); };
  $("#chk").onclick = () => doCheck();
  RENDER[E.t]($("#exin"), E, API);
  if (E.t === "speak") $("#chk").style.display = "none";
}
function doCheck(forced) {
  if (!API || (!API.ready && !forced)) return;
  const E = API.E; const r = forced || API.check(); API.check = null; API.ready = false;
  if (E.t === "intro") { LS.i++; LS.done++; srsMark(E.key, true); return showEx(); }
  LS.answered = true; S.st.answered++;
  const foot = $("#lft");
  if (r.ok) {
    LS.correct++; LS.combo++; LS.comboMax = Math.max(LS.comboMax, LS.combo); S.st.correct++; sfx("ok");
    if (/listen/.test(E.t)) S.st.listened++; if (E.t === "speak") S.st.spoken++; if (E.t === "read") S.st.reads++; if (E.t === "write") S.st.writes++;
    (E.keys || [E.key]).forEach(k => srsMark(k, true)); LS.done++;
  } else {
    LS.wrong++; LS.combo = 0; sfx("bad");
    (r.badKeys || [E.key]).forEach(k => { srsMark(k, false); LS.miss.push(k); });
    if (LS.mode === "lesson" && !r.noPenalty) loseHeart();
    if ((LS.mode === "lesson" || LS.mode === "practice") && !LS.retried.has(LS.i) && E.t !== "write" && E.t !== "read") { LS.retried.add(LS.q.length); LS.q.push(rebuild(E)); }
    else LS.done++;
  }
  S.st.comboMax = Math.max(S.st.comboMax, LS.comboMax); hud();
  const good = ["Richtig!", "Super!", "Sehr gut!", "Genau!", "Perfekt!", "Klasse!"];
  foot.className = "lft " + (r.ok ? "ok" : "bad");
  const buddy = r.ok ? pick(["happy", "cheer", "love", "excited", "wave"], 1)[0] : pick(["sad", "confused", "think"], 1)[0];
  foot.innerHTML = `<div class="fb">${art(buddy, "buddy")}<div class="bubble"><b>${r.ok ? (r.note ? "Fast richtig!" : pick(good, 1)[0]) + " " + art("star") : "Nicht ganz…"}</b>${r.ok && r.note ? `<div class="sol">${esc(r.note)}</div>` : ""}${!r.ok && r.sol ? `<div class="sol">Correct answer: <b>${esc(r.sol)}</b></div>` : ""}${r.extra ? `<div class="sol muted">${esc(r.extra)}</div>` : ""}</div></div>
  ${r.audio ? `<button class="spk" data-say="${esc(r.audio)}" aria-label="Play again">${ic("spk")}</button>` : ""}<button class="btn ${r.ok ? "ok" : "bad"}" id="cont">Weiter ${arrow}</button>`;
  if (r.audio && E.t !== "speak") say(r.audio);
  $("#cont").onclick = next; $("#cont").focus();
  save();
}
function rebuild(E) { const n = Object.assign({}, E); if (E.opts) n.opts = shuffle(E.opts); if (E.tiles) n.tiles = shuffle(E.tiles); return n; }
function next() {
  if (!LS) return;
  LS.i++;
  if (LS.mode === "lesson" && !S.set.relaxed && S.hearts <= 0) { closeLesson(); outOfHearts(); return; }
  if (LS.mode === "blitz" && Date.now() >= LS.end) return finish();
  showEx();
}
document.addEventListener("keydown", (e) => {
  if (!LS || $("#lesson").hidden || !$("#modal").hidden) return;
  if (e.key === "Enter" && e.target.tagName === "TEXTAREA") return;
  if (e.key === "Enter") { const c = $("#cont"); if (c) { e.preventDefault(); c.click(); return; } const k = $("#chk"); if (k && !k.disabled && k.style.display !== "none" && !e.target.closest(".tile2,.opt")) { e.preventDefault(); k.click(); } }
  if (/^[1-4]$/.test(e.key) && e.target.tagName !== "INPUT") { const o = $$("#exin .opts .opt")[+e.key - 1]; if (o && !$("#cont")) o.click(); }
});

/* ================= finishing ================= */
function finish() {
  if (!LS || LS.finished) return; LS.finished = true; if (LS.timer) clearInterval(LS.timer);
  const n = LS.correct + LS.wrong; const acc = n ? Math.round(LS.correct / n * 100) : 100;
  const graded = LS.mode === "boss" || LS.mode === "exam";
  const firstTry = graded ? acc : Math.round((LS.total - Math.min(LS.total, LS.wrong)) / LS.total * 100);
  const need = LS.mode === "exam" ? 75 : 80; const pass = !graded || acc >= need;
  let xp = LS.mode === "blitz" ? LS.correct : LS.mode === "practice" ? 8 + Math.round(LS.correct / 2) : LS.mode === "exam" ? (pass ? 50 : 10) : LS.mode === "boss" ? (pass ? 25 : 8) : 10 + Math.round(LS.correct / 2);
  const perfect = LS.wrong === 0 && n > 3; if (perfect && LS.mode !== "blitz") xp += 5;
  const wasDone = LS.id && isDone(LS.id);
  if (LS.id && pass) { const d = S.done[LS.id] || { n: 0, best: 0 }; d.n++; d.best = Math.max(d.best, firstTry); S.done[LS.id] = d; }
  if (LS.id && !pass) { const d = S.done[LS.id]; if (d) { d.n++; } }
  if (LS.id && wasDone) xp = Math.ceil(xp * 0.6);
  addXP(xp); S.st.lessons += LS.mode === "lesson" || graded ? 1 : 0; if (perfect) S.st.perfect++;
  let heartBack = false;
  if (LS.mode === "practice" || LS.mode === "blitz") { S.st.reviews++; if (S.hearts < 5) { S.hearts++; heartBack = true; if (S.hearts >= 5) S.hts = 0; } }
  if (LS.mode === "blitz") S.st.blitz = Math.max(S.st.blitz || 0, LS.correct);
  const got = checkAch(); save();
  const secs = Math.round((Date.now() - LS.t0) / 1000);
  const title = LS.mode === "blitz" ? `${LS.correct} in 60 seconds!` : !pass ? "So close!" : graded ? (LS.mode === "exam" ? `${LS.L.lvl} exam passed!` : "Station complete!") : perfect ? "Perfect lesson!" : "Lesson complete!";
  const sub = !pass ? `You scored ${acc}%. You need ${need}% to pass. Review the guide and your mistakes, then try again.` : LS.mode === "exam" ? `Herzlichen Glückwunsch! You've earned the ${LS.L.lvl} badge${LS.L.lvl === "A1" ? " and opened Line A2" : ". You've completed the course!"}.` : LS.mode === "boss" ? "The next station is now open." : LS.mode === "practice" || LS.mode === "blitz" ? (heartBack ? "You won back a heart." : "Strong memory comes from exactly this.") : "Weiter so! Keep the momentum going.";
  $("#lprog").style.width = "100%"; $("#lcombo").textContent = "";
  const ribbon = LS.mode === "blitz" ? "Blitz!" : !pass ? "Fast!" : graded ? "Excellent!" : perfect ? "Perfekt!" : pick(["Super!", "Toll!", "Klasse!"], 1)[0];
  const goalP = Math.min(100, S.daily.xp / S.goal * 100);
  $("#lbody").innerHTML = `<div class="res"><div class="burst">${art(pass ? (graded ? "great" : "super") : "sad")}</div><div class="ribbon">${esc(ribbon)}</div><h1 class="sr">${esc(title)}</h1><p class="sub"><b>${esc(title)}</b> ${sub}</p>
  <div class="rt"><div>${art("star")}<b>+${xp}</b><span>XP</span></div><div>${art("target")}<b>${acc}%</b><span>Accuracy</span></div><div>${art("calendar")}<b>${Math.floor(secs / 60)}:${pad(secs % 60)}</b><span>Time</span></div></div>
  <div class="card">${art("fire")}<div style="flex:1"><b>Daily goal · ${S.daily.xp} / ${S.goal} XP</b><div class="bar"><i style="width:${goalP}%;background:linear-gradient(90deg,#ffd666,#ffb020)"></i></div></div><b style="color:#e0a100;white-space:nowrap">${S.streak}-day streak</b></div>
  ${got.map(g => `<div class="card">${art(ACHIMG[g.id])}<div><b>New badge: ${esc(g.t)}</b><div class="muted small">See it in your profile</div></div></div>`).join("")}</div>`;
  const foot = $("#lft"); foot.className = "lft";
  foot.innerHTML = `${LS.miss.length && (LS.mode === "lesson" || graded) ? `<button class="btn ghost" id="rvw">Review mistakes</button>` : `<span></span>`}<button class="btn ${pass ? "" : "ghost"}" id="cont2">${pass ? "Weiter" : "Back to the path"} ${arrow}</button>`;
  $("#cont2").onclick = closeLesson; $("#cont2").focus();
  const rv = $("#rvw"); if (rv) rv.onclick = () => { closeLesson(); startPractice("mistakes"); };
  sfx(pass ? "done" : "bad"); if (pass) confetti();
}
function confetti() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const c = document.createElement("canvas"); c.className = "conf"; document.body.appendChild(c);
  const W = c.width = innerWidth, H = c.height = innerHeight, x = c.getContext("2d");
  const cols = ["#f2c14e", "#f4a261", "#e8704f", "#f6c49b", "#fff4e8"];
  const P = Array.from({ length: 140 }, () => ({ x: W / 2 + (Math.random() - .5) * 120, y: H * .35, vx: (Math.random() - .5) * 14, vy: -Math.random() * 14 - 4, r: Math.random() * 6 + 4, c: cols[rnd(5)], a: Math.random() * 6 }));
  let f = 0; (function loop() { x.clearRect(0, 0, W, H); for (const p of P) { p.vy += .42; p.x += p.vx; p.y += p.vy; p.a += .2; x.save(); x.translate(p.x, p.y); x.rotate(p.a); x.fillStyle = p.c; x.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2); x.restore(); } if (++f < 140) requestAnimationFrame(loop); else c.remove(); })();
}
