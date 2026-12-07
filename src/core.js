/* ================= utilities ================= */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const md = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const rnd = (n) => Math.floor(Math.random() * n);
const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (a, n) => shuffle(a).slice(0, n);
const uniq = (a) => [...new Set(a)];
const pad = (n) => String(n).padStart(2, "0");
const dayStr = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const addDays = (s, n) => { const [y, m, d] = s.split("-").map(Number); return dayStr(new Date(y, m - 1, d + n)); };
const today = () => dayStr();
const ICON = {
  learn: "M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3z M9 3v15 M15 6v15",
  practice: "M6 6v12 M18 6v12 M3 9.5v5 M21 9.5v5 M6 12h12",
  words: "M5 4h10a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z M5 17a3 3 0 0 1 3-3h10",
  grammar: "M2 9l10-5 10 5-10 5z M6 11v5c3.5 2.5 8.5 2.5 12 0v-5 M22 9v6",
  profile: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M4 21c1-4 4-6 8-6s7 2 8 6",
  fire: "M12 3c1 4 5 5.5 5 10.5a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-4-1-6 1-9z",
  bolt: "M13 2L4 14h7l-1 8 9-12h-7z",
  heart: "M12 20s-7-4.5-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.5-9 9-9 9z",
  spk: "M4 9v6h4l5 4V5L8 9z M16.5 9a4 4 0 0 1 0 6 M19.5 6a8 8 0 0 1 0 12",
  slow: "M3 15h13a4 4 0 0 0 0-8h-5a8 8 0 0 0-8 8z M6 15v3 M14 15v3 M20 11h2 M8 7.5l2 7.5",
  mic: "M12 3a3 3 0 0 1 3 3v6a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3z M5 11a7 7 0 0 0 14 0 M12 18v3",
  check: "M5 12.5l4.5 4.5L19 7",
  x: "M6 6l12 12 M18 6L6 18",
  lock: "M6 11h12v9H6z M8.5 11V8a3.5 3.5 0 0 1 7 0v3",
  star: "M12 3l2.8 5.8 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.3l1-6.2L3 9.7l6.2-.9z",
  crown: "M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z",
  book: "M2 5h7a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H2z M22 5h-7a3 3 0 0 0-3 3v12a2 2 0 0 1 2-2h8z",
  play: "M7 4.5l12 7.5-12 7.5z",
  ear: "M7 10a5 5 0 0 1 10 0c0 3-3 4-3 7a3 3 0 0 1-5.5 1.5 M10 10a2 2 0 0 1 4 0",
  trophy: "M8 4h8v5a4 4 0 0 1-8 0z M8 6H4.5a3 3 0 0 0 3.5 4 M16 6h3.5a3 3 0 0 1-3.5 4 M12 13v4 M8 21h8 M9.5 17h5",
  refresh: "M20 12a8 8 0 1 1-2.6-5.9 M20 4v5h-5",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M12 7v5l3 2",
  target: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M12 12h.01",
  shuffle: "M4 7h3c5 0 5 10 10 10h3 M4 17h3c2 0 3-1.5 4-3.5 M13 9.5C14 8 15 7 17 7h3 M18 4l3 3-3 3 M18 14l3 3-3 3",
  arrow: "M15 18l-6-6 6-6",
  search: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14z M20 20l-4-4",
  pen: "M4 20h4L19 9l-4-4L4 16z",
};
const art = (n, cls = "", alt = "") => `<img class="${cls}" src="assets/${n}.webp" alt="${alt}" draggable="false">`;
const ACHIMG = { words600: "flagp", reader: "castle", writer: "flower", first: "medal", perfect: "star", streak3: "fire", streak7: "calendar", streak30: "trophyb", words50: "book", words200: "bookhex", combo10: "potion", speak10: "heart", listen25: "headphones", unit1: "crownhex", review10: "target", xp1000: "gift", a1: "trophy", a2: "mounthex" };
const ic = (n, cls = "i") => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICON[n]}"/></svg>`;
const icf = (n) => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true" style="fill:currentColor;stroke:none"><path d="${ICON[n]}"/></svg>`;
const LOGO = `<img class="logo" src="assets/idle.webp" alt="">`;

/* ================= course data ================= */
const LV = { A1: { c: "var(--a1)", hex: "#8b6cf0", hex2: "#a990ff", name: "Line A1", desc: "Beginner · survive everyday situations" }, A2: { c: "var(--a2)", hex: "#f07fad", hex2: "#ffb0cf", name: "Line A2", desc: "Elementary · talk about your life, past and plans" } };
const VOCAB = [], SENTS = [], CLOZE = [];
const lines = (s) => (s || "").split("\n").map(x => x.trim()).filter(Boolean);
/* merge the extra content and put stations in teaching order */
for (const u of UNITS) { const m = (typeof MORE !== "undefined" && MORE[u.id]) || {}; if (m.v) u.v += "\n" + m.v; if (m.gx) u.g += "\n" + m.gx; if (m.cx) u.c += "\n" + m.cx; u.r = u.r || m.r; u.w = u.w || m.w; }
const ORDER = [1, 2, 3, 4, 5, 6, 7, 8, 9, 23, 10, 24, 11, 25, 12, 13, 14, 26, 15, 16, 17, 27, 18, 19, 28, 20, 21, 22];
UNITS.sort((x, y) => ORDER.indexOf(x.id) - ORDER.indexOf(y.id));
UNITS.forEach((u, i) => u.n = i + 1);
const PLURAL_ONLY = /^die (Schweiz|Türkei|USA|Haare|Augen|Eltern|Geschwister|Großeltern|Schmerzen|Berge|Leute|Nebenkosten|Unterlagen|Öffnungszeiten|Einwohner|Nachrichten|Nudeln)$/;
const SEEN_DE = new Set();
for (const u of UNITS) {
  u.V = lines(u.v).map(l => { const [de, en] = l.split("|"); if (SEEN_DE.has(de)) return null; SEEN_DE.add(de); const o = { de, en, u: u.id, lvl: u.lvl, key: "v:" + de }; const m = de.match(/^(der|die|das) (.+)$/); if (m && !PLURAL_ONLY.test(de)) { o.art = m[1]; o.noun = m[2]; } VOCAB.push(o); return o; }).filter(Boolean);
  u.X = lines(u.x).map(l => { const [de, en] = l.split("|"); const o = { de, en, u: u.id, lvl: u.lvl, key: "s:" + de }; SENTS.push(o); return o; });
  u.C = lines(u.c).map(l => { const [q, a, o] = l.split("|"); const it = { q, a, o: o.split(","), u: u.id, key: "c:" + q }; CLOZE.push(it); return it; });
  const dl = lines(u.d);
  u.D = { lines: dl.filter(l => /^[AB]:/.test(l)).map(l => ({ s: l[0], t: l.slice(2).trim() })), qs: dl.filter(l => l.startsWith("Q:")).map(l => { const [t, a] = l.slice(2).trim().split("|"); return { t, a: a === "T" }; }) };
  u.VB = u.vb ? u.vb.split(",").filter(v => VERBS[v]) : [];
  if (u.r) { const rl = lines(u.r); u.R = { title: rl[0], text: rl.slice(1).filter(l => !l.startsWith("Q:")).join(" "), qs: rl.filter(l => l.startsWith("Q:")).map(l => { const [q, a, ...w] = l.slice(2).trim().split("|"); return { q, a, opts: [a, ...w] }; }), u: u.id }; }
  if (u.w) { const wl = lines(u.w); u.W = { prompt: wl[0], min: +((wl.find(l => l.startsWith("min:")) || "min: 20").slice(4)), points: wl.filter(l => l.startsWith("- ")).map(l => { const i = l.indexOf(":"); return { label: l.slice(2, i).trim(), kws: l.slice(i + 1).split("/").map(s => s.replace(/^\s+/, "")).filter(Boolean) }; }), model: (wl.find(l => l.startsWith("model:")) || "").slice(6).trim(), u: u.id }; u.W.min = Math.min(u.W.min, u.W.model.split(/\s+/).length - 2); }
}
const ITEM = {}; [...VOCAB, ...SENTS, ...CLOZE].forEach(it => ITEM[it.key] = it);
const LESSON_KINDS = [
  { k: "w1", t: "New words", s: "Meet the first words of this station" },
  { k: "w2", t: "Words & sentences", s: "More words, first sentences" },
  { k: "gr", t: "Grammar", s: "Read the guide, then drill it" },
  { k: "hs", t: "Listen & speak", s: "Dictation, speaking, a dialogue" },
  { k: "rw", t: "Read & write", s: "A real text, then your own writing" },
  { k: "boss", t: "Unit test", s: "Pass with 80% to open the next station" },
];
const NK = LESSON_KINDS.length;
const SEQ = [];
UNITS.forEach((u, idx) => {
  LESSON_KINDS.forEach((L, i) => SEQ.push({ id: u.id + "-" + (L.k === "boss" ? "b" : i + 1), u: u.id, lvl: u.lvl, ...L }));
  const nx = UNITS[idx + 1];
  if (u.lvl === "A1" && (!nx || nx.lvl !== "A1")) SEQ.push({ id: "A1x", lvl: "A1", k: "exam", t: "A1 final exam", s: "30 questions from all of Line A1" });
  if (u.lvl === "A2" && !nx) SEQ.push({ id: "A2x", lvl: "A2", k: "exam", t: "A2 final exam", s: "30 questions from all of Line A2" });
});
const SEQI = Object.fromEntries(SEQ.map((l, i) => [l.id, i]));
const unitOf = (id) => UNITS.find(u => u.id === id);
const FIRST_A2 = UNITS.find(u => u.lvl === "A2").id;

/* ================= state ================= */
const KEY = "sprachbahn.v1";
const fresh = () => ({ v: 1, ts: 0, name: "", xp: 0, goal: 30, daily: { d: "", xp: 0 }, streak: 0, best: 0, last: "", hearts: 5, hts: 0, done: {}, srs: {}, hist: {}, ach: {},
  st: { lessons: 0, correct: 0, answered: 0, spoken: 0, listened: 0, perfect: 0, reviews: 0, comboMax: 0, reads: 0, writes: 0 },
  set: { voice: "auto", speak: true, sfx: true, relaxed: false, rate: 0.95, theme: "" }, seenGuide: {} });
let S = fresh();
try { const raw = localStorage.getItem(KEY); if (raw) S = Object.assign(fresh(), JSON.parse(raw)); } catch (e) {}
S.set = Object.assign(fresh().set, S.set); S.st = Object.assign(fresh().st, S.st);
let cloud = null, syncT = 0;
function save() {
  S.ts = Date.now();
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
  if (cloud) { clearTimeout(syncT); syncT = setTimeout(() => cloud.set({ json: JSON.stringify(S), ts: S.ts }).catch(() => {}), 1500); }
}
function tick() {
  const t = today(), y = addDays(t, -1);
  if (S.last && S.last !== t && S.last !== y) S.streak = 0;
  if (S.daily.d !== t) S.daily = { d: t, xp: 0 };
  const P = 30 * 60e3;
  if (S.hearts < 5 && S.hts) { const n = Math.floor((Date.now() - S.hts) / P); if (n > 0) { S.hearts = Math.min(5, S.hearts + n); S.hts = S.hearts >= 5 ? 0 : S.hts + n * P; } }
}
tick();
const lvlXP = (L) => 50 * L * (L - 1);
const level = () => { let L = 1; while (S.xp >= lvlXP(L + 1)) L++; return L; };
function addXP(n) {
  tick(); const t = today();
  S.xp += n; S.daily.xp += n; S.hist[t] = (S.hist[t] || 0) + n;
  if (S.last !== t) { S.streak = S.last === addDays(t, -1) ? S.streak + 1 : 1; S.last = t; S.best = Math.max(S.best, S.streak); }
}
function loseHeart() { if (S.set.relaxed) return; if (S.hearts === 5) S.hts = Date.now(); S.hearts = Math.max(0, S.hearts - 1); }
function nextHeartMin() { if (S.hearts >= 5 || !S.hts) return 0; return Math.max(1, Math.ceil((S.hts + 30 * 60e3 - Date.now()) / 60e3)); }

/* spaced repetition: strength 0..5, due date */
const GAP = [0, 1, 2, 4, 8, 16];
function srsMark(key, ok) {
  if (!key) return; const r = S.srs[key] || { s: 0, d: today(), w: 0 };
  if (ok) { r.s = Math.min(5, r.s + 1); r.d = addDays(today(), GAP[r.s]); }
  else { r.s = Math.max(0, r.s - 2); r.w = (r.w || 0) + 1; r.d = today(); }
  S.srs[key] = r;
}
const learnedWords = () => VOCAB.filter(v => (S.srs[v.key] || {}).s >= 1).length;
const isDone = (id) => !!S.done[id];
function unlocked(id) {
  const i = SEQI[id]; if (i === 0) return true;
  const L = SEQ[i];
  if (L.lvl === "A1" && isDone("A1x")) return true;
  if (L.k === "exam") return true; // exams can be attempted any time to test out
  return isDone(SEQ[i - 1].id);
}
const current = () => {
  const from = isDone("A1x") ? SEQI[FIRST_A2 + "-1"] : 0;
  return SEQ.find((l, i) => i >= from && !isDone(l.id) && (i === 0 || isDone(SEQ[i - 1].id))) || SEQ.slice(from).find(l => !isDone(l.id)) || SEQ[SEQ.length - 1];
};
const unitProgress = (u) => LESSON_KINDS.filter((L, i) => isDone(u.id + "-" + (L.k === "boss" ? "b" : i + 1))).length;
const reachedUnits = () => { const c = current(); const lim = c.u ? unitOf(c.u).n : (c.id === "A1x" ? UNITS.filter(u => u.lvl === "A1").length : UNITS.length); return UNITS.filter(u => u.n <= lim || isDone("A1x") && u.lvl === "A1"); };

/* ================= achievements ================= */
const ACH = [
  ["first", "First ride", "Finish your first lesson", "#f4a261", "play", () => S.st.lessons >= 1],
  ["perfect", "Flawless", "Finish a lesson with no mistakes", "#e8704f", "star", () => S.st.perfect >= 1],
  ["streak3", "On track", "3-day streak", "#f6c49b", "fire", () => S.best >= 3],
  ["streak7", "Week pass", "7-day streak", "#f2c14e", "fire", () => S.best >= 7],
  ["streak30", "Monthly ticket", "30-day streak", "#f4a261", "fire", () => S.best >= 30],
  ["words50", "Word collector", "Learn 50 words", "#e8704f", "words", () => learnedWords() >= 50],
  ["words200", "Walking dictionary", "Learn 200 words", "#f6c49b", "words", () => learnedWords() >= 200],
  ["combo10", "In the zone", "10 correct answers in a row", "#f2c14e", "bolt", () => S.st.comboMax >= 10],
  ["speak10", "Big talker", "10 sentences spoken correctly", "#f4a261", "mic", () => S.st.spoken >= 10],
  ["listen25", "Sharp ears", "25 listening exercises right", "#e8704f", "ear", () => S.st.listened >= 25],
  ["unit1", "First station", "Pass your first unit test", "#f6c49b", "crown", () => UNITS.some(u => isDone(u.id + "-b"))],
  ["review10", "Keeps it fresh", "Complete 10 practice sessions", "#f2c14e", "refresh", () => S.st.reviews >= 10],
  ["xp1000", "Power commuter", "Earn 1,000 XP", "#f4a261", "bolt", () => S.xp >= 1000],
  ["words600", "Word wizard", "Learn 600 words", "#f2c14e", "words", () => learnedWords() >= 600],
  ["reader", "Bookworm", "Answer 10 reading texts correctly", "#f4a261", "book", () => S.st.reads >= 10],
  ["writer", "Pen pal", "Complete 5 writing tasks", "#e8704f", "pen", () => S.st.writes >= 5],
  ["a1", "A1 certified", "Pass the A1 final exam", "#e8704f", "trophy", () => isDone("A1x")],
  ["a2", "A2 certified", "Pass the A2 final exam", "#f6c49b", "trophy", () => isDone("A2x")],
];
function checkAch() {
  const got = [];
  for (const [id, t, , c, i, f] of ACH) if (!S.ach[id] && f()) { S.ach[id] = today(); got.push({ id, t, c, i }); }
  return got;
}

/* ================= sound effects ================= */
let actx = null;
function sfx(kind) {
  if (!S.set.sfx) return;
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    const notes = { ok: [[660, 0], [990, .09]], bad: [[220, 0], [180, .12]], done: [[523, 0], [659, .1], [784, .2], [1046, .3]], tap: [[880, 0]] }[kind];
    for (const [f, t] of notes) {
      const o = actx.createOscillator(), g = actx.createGain(); const t0 = actx.currentTime + t;
      o.type = kind === "bad" ? "square" : "sine"; o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(kind === "bad" ? 0.05 : 0.14, t0 + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t0 + (kind === "tap" ? 0.06 : 0.22));
      o.connect(g).connect(actx.destination); o.start(t0); o.stop(t0 + 0.25);
    }
  } catch (e) {}
}

/* ================= audio: text to speech ================= */
const VOICE = { browser: null, tts: null, ready: false };
function pickVoice() {
  try {
    const vs = speechSynthesis.getVoices().filter(v => /^de(-|_|$)/i.test(v.lang));
    const pref = ["Google Deutsch", "Anna", "Petra", "Helena", "Katja", "Marlene", "Vicki", "Natural", "Hedda", "Yannick", "Markus"];
    vs.sort((a, b) => { const sa = pref.findIndex(p => a.name.includes(p)), sb = pref.findIndex(p => b.name.includes(p)); return (sa < 0 ? 99 : sa) - (sb < 0 ? 99 : sb) || (b.lang === "de-DE") - (a.lang === "de-DE"); });
    VOICE.browser = vs[0] || null;
  } catch (e) { VOICE.browser = null; }
}
if ("speechSynthesis" in window) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
async function say(text, slow) {
  const rate = (slow ? 0.62 : 1) * S.set.rate;
  const clean = text.replace(/___/g, "…").replace(/\s*\((formal|informal|they|she|he|him|into|you, informal)\)/g, "");
  const useTTS = VOICE.tts && (S.set.voice === "claude" || (S.set.voice === "auto" && !VOICE.browser));
  if (useTTS) { try { await VOICE.tts.speak(clean, { language: "de", rate: Math.max(0.7, rate) }); return; } catch (e) { if (!VOICE.browser) { toast("Audio isn't available right now."); return; } } }
  if (VOICE.browser || "speechSynthesis" in window) {
    try {
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(clean); u.lang = "de-DE"; if (VOICE.browser) u.voice = VOICE.browser; u.rate = rate;
      speechSynthesis.speak(u); return;
    } catch (e) {}
  }
  toast("No German voice found on this device. See Profile → Audio.");
}

/* ================= speech recognition ================= */
const MIC = { kind: null, d: null, rec: null, onPartial: null, onFinal: null, onEnd: null };
(function nativeRec() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  let framed = true; try { framed = window.top !== window.self; } catch (e) {}
  if (SR && !framed) MIC.kind = "native";
})();
const micOK = () => !!MIC.kind && S.set.speak;
async function micStart() {
  if (MIC.kind === "dictation") {
    await MIC.d.start();
  } else if (MIC.kind === "native") {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    const r = new SR(); r.lang = "de-DE"; r.interimResults = true; r.maxAlternatives = 3; MIC.rec = r;
    r.onresult = (e) => { let fin = "", part = ""; for (const res of e.results) (res.isFinal ? (fin += res[0].transcript + " ") : (part += res[0].transcript)); if (part && MIC.onPartial) MIC.onPartial(part); if (fin && MIC.onFinal) MIC.onFinal(fin.trim()); };
    r.onend = () => MIC.onEnd && MIC.onEnd(); r.onerror = (e) => { if (MIC.onEnd) MIC.onEnd(e.error); };
    r.start();
  }
}
async function micStop() { try { if (MIC.kind === "dictation") await MIC.d.stop(); else if (MIC.rec) MIC.rec.stop(); } catch (e) {} }

/* answer normalising and fuzzy matching */
const NUMW = ["null","eins","zwei","drei","vier","fünf","sechs","sieben","acht","neun","zehn","elf","zwölf","dreizehn","vierzehn","fünfzehn","sechzehn","siebzehn","achtzehn","neunzehn","zwanzig"];
function norm(s, loose) {
  s = s.toLowerCase().replace(/[’']/g, "").replace(/[.,!?;:"“”„«»()–—-]/g, " ").replace(/\s+/g, " ").trim();
  if (loose) s = s.replace(/\b(\d{1,2})\b/g, (m, d) => NUMW[+d] || m).replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss");
  return s;
}
const fold = (s) => norm(s).replace(/ae/g, "ä").replace(/oe/g, "ö").replace(/ue/g, "ü").replace(/ss/g, "ß");
function lev(a, b) {
  const m = a.length, n = b.length; if (!m) return n; if (!n) return m;
  let p = Array.from({ length: n + 1 }, (_, i) => i);
  for (let i = 1; i <= m; i++) { const c = [i]; for (let j = 1; j <= n; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = c; }
  return p[n];
}
/* typed answer: exact → ok; umlaut-folded/1 typo → ok with note */
function judgeText(input, targets) {
  const a = norm(input); if (!a) return { ok: false };
  for (const t of targets) { const b = norm(t); if (a === b) return { ok: true }; }
  for (const t of targets) {
    const b = norm(t);
    if (fold(input) === fold(t) || norm(input, true) === norm(t, true)) return { ok: true, note: "Watch the spelling: " + t };
    const d = lev(a, b); if (b.length >= 6 && d <= Math.max(1, Math.floor(b.length / 12))) return { ok: true, note: "Small typo. Correct: " + t };
  }
  return { ok: false };
}
/* spoken answer: word alignment with tolerance */
function judgeSpeech(heard, target) {
  const T = norm(target).split(" "), H = norm(heard, true).split(" ").filter(Boolean);
  let j = 0; const res = T.map(w => {
    const wn = norm(w, true); let hit = false;
    for (let k = j; k < Math.min(H.length, j + 3); k++) {
      const d = lev(wn, H[k]); const tol = wn.length <= 3 ? (wn.length <= 2 ? 0 : 1) : Math.ceil(wn.length * 0.3);
      if (d <= tol) { hit = true; j = k + 1; break; }
    }
    return { w, hit };
  });
  const score = res.filter(r => r.hit).length / res.length;
  return { score, res, ok: score >= 0.7 };
}

/* ================= toast / modal ================= */
let toastT = 0;
function toast(msg) { const t = $("#toast"); t.textContent = msg; t.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => t.hidden = true, 3200); }
function modal(html, onMount) {
  const m = $("#modal"); m.innerHTML = `<div class="mbox" role="dialog" aria-modal="true">${html}</div>`; m.hidden = false;
  m.onclick = (e) => { if (e.target === m || e.target.closest("[data-close]")) closeModal(); };
  onMount && onMount(m); const f = m.querySelector(".btn"); f && f.focus();
}
function closeModal() { $("#modal").hidden = true; $("#modal").innerHTML = ""; }
