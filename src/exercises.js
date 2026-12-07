/* ================= exercise renderers ================= */
const kick = (t, cls = "") => `<p class="kicker ${cls}">${t}</p>`;
const sayRow = (de, sub, big = true) => `<div class="say"><button class="spk ${big ? "big" : ""}" data-say="${esc(de)}" aria-label="Play audio">${ic("spk")}</button><button class="spk slow" data-say="${esc(de)}" data-slow="1" aria-label="Play slowly">${ic("slow")}</button>${sub !== null ? `<div class="txt">${sub}</div>` : ""}</div>`;
const deHTML = (v) => v.art ? `<span class="art-${v.art}">${v.art}</span> ${esc(v.noun)}` : esc(v.de);
const filled = (c, a) => c.q.replace("___", a).replace(/^[^ ]+ = /, "").replace(/\s*\([^)]*\)/g, "").replace(/\s+–\s+.*$/, (m) => m);
const umlauts = `<div class="uml" aria-label="Special letters">${["ä", "ö", "ü", "ß", "Ä", "Ö", "Ü"].map(c => `<button type="button" data-ch="${c}">${c}</button>`).join("")}</div>`;
function bindUml(el, inp) { el.querySelectorAll("[data-ch]").forEach(b => { b.onmousedown = (e) => e.preventDefault(); b.onclick = () => { const s = inp.selectionStart ?? inp.value.length, en = inp.selectionEnd ?? s; inp.value = inp.value.slice(0, s) + b.dataset.ch + inp.value.slice(en); inp.focus(); inp.setSelectionRange(s + 1, s + 1); inp.dispatchEvent(new Event("input")); }; }); }
function optsUI(el, opts, api, onPick, cls = "") {
  const box = document.createElement("div"); box.className = "opts " + cls;
  box.innerHTML = opts.map((o, i) => `<button class="opt ${cls === "g3" ? "big3" : ""}" aria-pressed="false" data-i="${i}">${cls === "g3" ? "" : `<span class="k">${i + 1}</span>`}<span>${esc(o)}</span></button>`).join("");
  el.appendChild(box); let sel = null;
  box.querySelectorAll(".opt").forEach(b => b.onclick = () => { if ($("#cont")) return; box.querySelectorAll(".opt").forEach(x => x.setAttribute("aria-pressed", "false")); b.setAttribute("aria-pressed", "true"); sel = opts[+b.dataset.i]; sfx("tap"); onPick && onPick(sel); api.setReady(true); });
  return { get: () => sel, mark(ans) { box.querySelectorAll(".opt").forEach(b => { const o = opts[+b.dataset.i]; if (o === ans) b.classList.add("right"); else if (o === sel) b.classList.add("wrong"); }); } };
}
function inputUI(el, api, ph) {
  const w = document.createElement("div"); w.innerHTML = `<label class="sr" for="ans">Your answer</label><input id="ans" class="inp" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${ph || "Type in German"}">${umlauts}`;
  el.appendChild(w); const inp = $("#ans", w); bindUml(w, inp);
  inp.oninput = () => api.setReady(inp.value.trim().length > 0);
  setTimeout(() => inp.focus(), 60); return inp;
}
function tilesUI(el, tiles, api, speakTiles) {
  const w = document.createElement("div"); w.innerHTML = `<div class="answer" id="aline" aria-label="Your answer"></div><div class="bank" id="bank"></div>`; el.appendChild(w);
  const chosen = [];
  const draw = () => {
    $("#aline", w).innerHTML = chosen.map((ti, p) => `<button class="tile2" data-p="${p}">${esc(tiles[ti])}</button>`).join("");
    $("#bank", w).innerHTML = tiles.map((t, i) => `<button class="tile2 ${chosen.includes(i) ? "used" : ""}" data-i="${i}" ${chosen.includes(i) ? 'tabindex="-1" aria-hidden="true"' : ""}>${esc(t)}</button>`).join("");
    api.setReady(chosen.length > 0);
  };
  w.onclick = (e) => { if ($("#cont")) return; const b = e.target.closest(".tile2"); if (!b) return; if (b.dataset.i != null) { chosen.push(+b.dataset.i); if (speakTiles) say(tiles[+b.dataset.i]); else sfx("tap"); } else chosen.splice(+b.dataset.p, 1); draw(); };
  draw(); return () => chosen.map(i => tiles[i]);
}
const sameToks = (a, b) => a.map(x => x.toLowerCase()).join(" ") === b.map(x => x.toLowerCase()).join(" ");

const RENDER = {
  intro(el, E, api) {
    const v = E.v;
    el.innerHTML = kick("NEW WORD", "new") + `<div class="wordcard">${art(pick(["wave", "cheer", "happy", "love", "excited"], 1)[0], "pic")}<button class="spk big" data-say="${esc(v.de)}" aria-label="Play">${ic("spk")}</button><div class="w">${deHTML(v)}</div><div class="e">${esc(v.en)}</div>${v.art ? `<p class="tip">${{ der: "Masculine: der words are blue", die: "Feminine: die words are pink", das: "Neuter: das words are green" }[v.art]}. Learn the article with the noun.</p>` : ""}</div>`;
    say(v.de); api.setReady(true); api.check = () => ({ ok: true });
  },
  mc_en(el, E, api) {
    el.innerHTML = kick("WHAT DOES THIS MEAN?") + sayRow(E.v.de, deHTML(E.v)); say(E.v.de);
    const o = optsUI(el, E.opts, api); api.check = () => { o.mark(E.ans); return { ok: o.get() === E.ans, sol: E.ans, audio: E.v.de }; };
  },
  mc_de(el, E, api) {
    el.innerHTML = kick("SELECT THE GERMAN") + `<h2 class="q">“${esc(strip(E.v.en))}”</h2>`;
    const o = optsUI(el, E.opts, api, (s) => say(s)); api.check = () => { o.mark(E.ans); return { ok: o.get() === E.ans, sol: E.ans, audio: E.v.de }; };
  },
  listen_pick(el, E, api) {
    el.innerHTML = kick("WHAT DO YOU HEAR?") + sayRow(E.v.de, `<span class="muted" style="font-weight:500;font-size:17px">Tap to listen again</span>`); say(E.v.de);
    const o = optsUI(el, E.opts, api); api.check = () => { o.mark(E.ans); return { ok: o.get() === E.ans, sol: E.ans, extra: E.v.en }; };
  },
  gender(el, E, api) {
    el.innerHTML = kick("DER, DIE OR DAS?") + `<h2 class="q">___ ${esc(E.v.noun)} <span class="muted" style="font-weight:500;font-size:.7em">(${esc(E.v.en)})</span></h2>`;
    const o = optsUI(el, ["der", "die", "das"], api, null, "g3");
    api.check = () => { o.mark(E.v.art); return { ok: o.get() === E.v.art, sol: E.v.de, audio: E.v.de }; };
  },
  type_de(el, E, api) {
    el.innerHTML = kick("WRITE THIS IN GERMAN") + `<h2 class="q">“${esc(strip(E.v.en))}”</h2>`;
    const inp = inputUI(el, api, E.v.art ? "Include der, die or das" : "Type in German");
    api.check = () => { inp.disabled = true; let r = judgeText(inp.value, [E.v.de]); if (!r.ok && E.v.art && judgeText(inp.value, [E.v.noun]).ok) r = { ok: true, note: "Remember the article: " + E.v.de }; return Object.assign(r, { sol: E.v.de, audio: E.v.de }); };
  },
  match(el, E, api) {
    el.innerHTML = kick("TAP THE MATCHING PAIRS") + `<div class="match" id="mt"></div>`;
    const L = shuffle(E.items), R = shuffle(E.items); let a = null, b = null, left = E.items.length; const bad = new Set();
    $("#mt", el).innerHTML = L.map((v, i) => `<button class="opt" data-side="l" data-k="${esc(v.key)}" style="grid-column:1;grid-row:${i + 1}">${deHTML(v)}</button>`).join("") + R.map((v, i) => `<button class="opt" data-side="r" data-k="${esc(v.key)}" style="grid-column:2;grid-row:${i + 1}">${esc(strip(v.en))}</button>`).join("");
    $("#mt", el).onclick = (e) => {
      const t = e.target.closest(".opt"); if (!t || t.classList.contains("gone")) return;
      if (t.dataset.side === "l") { a && a.setAttribute("aria-pressed", "false"); a = t; say(ITEM[t.dataset.k].de); } else { b && b.setAttribute("aria-pressed", "false"); b = t; sfx("tap"); }
      t.setAttribute("aria-pressed", "true");
      if (a && b) {
        if (a.dataset.k === b.dataset.k) { [a, b].forEach(x => { x.classList.add("gone"); x.setAttribute("aria-pressed", "false"); }); left--; sfx("ok"); }
        else { bad.add(a.dataset.k); bad.add(b.dataset.k); const p = [a, b]; p.forEach(x => { x.classList.add("flash"); x.setAttribute("aria-pressed", "false"); }); setTimeout(() => p.forEach(x => x.classList.remove("flash")), 450); sfx("bad"); }
        a = b = null;
        if (!left) { api.check = () => ({ ok: !bad.size, noPenalty: true, badKeys: [...bad], extra: bad.size ? "Some pairs took a second try. They'll come back in review." : "" }); E.keys = E.items.map(v => v.key); api.ready = true; setTimeout(() => doCheck(), 250); }
      }
    };
  },
  build(el, E, api) {
    el.innerHTML = kick("TRANSLATE THIS SENTENCE") + `<h2 class="q">“${esc(strip(E.s.en))}”</h2>`;
    const get = tilesUI(el, E.tiles, api, true);
    api.check = () => ({ ok: sameToks(get(), E.target), sol: E.s.de, audio: E.s.de });
  },
  build_en(el, E, api) {
    el.innerHTML = kick("TRANSLATE INTO ENGLISH") + sayRow(E.s.de, esc(E.s.de)); say(E.s.de);
    const get = tilesUI(el, E.tiles, api, false);
    api.check = () => ({ ok: sameToks(get(), E.target), sol: strip(E.s.en) });
  },
  listen_type(el, E, api) {
    el.innerHTML = kick("TYPE WHAT YOU HEAR") + sayRow(E.s.de, `<span class="muted" style="font-weight:500;font-size:17px">Listen, then write it in German</span>`); say(E.s.de);
    const inp = inputUI(el, api, "Type in German");
    api.check = () => { inp.disabled = true; return Object.assign(judgeText(inp.value, [E.s.de]), { sol: E.s.de, extra: "“" + E.s.en + "”" }); };
  },
  cloze_mc(el, E, api) {
    const parts = esc(E.c.q).split("___");
    el.innerHTML = kick("FILL THE GAP") + `<p class="cloze">${parts[0]}<span class="gap" id="gap">&nbsp;</span>${parts[1] || ""}</p>`;
    const o = optsUI(el, E.opts, api, (s) => $("#gap").textContent = s);
    api.check = () => { o.mark(E.c.a); return { ok: o.get() === E.c.a, sol: E.c.q.replace("___", E.c.a), audio: filled(E.c, E.c.a) }; };
  },
  cloze_type(el, E, api) {
    const parts = esc(E.c.q).split("___");
    el.innerHTML = kick("TYPE THE MISSING PART") + `<p class="cloze">${parts[0]}<span class="gap" id="gap">&nbsp;</span>${parts[1] || ""}</p>`;
    const inp = inputUI(el, api, "Missing word"); const g = $("#gap");
    inp.addEventListener("input", () => g.textContent = inp.value || " ");
    api.check = () => { inp.disabled = true; return Object.assign(judgeText(inp.value, [E.c.a]), { sol: E.c.q.replace("___", E.c.a), audio: filled(E.c, E.c.a) }); };
  },
  conj(el, E, api) {
    const P = ["ich", "du", "er/sie/es", "wir", "ihr", "sie/Sie"]; const [base, tag] = E.name.split(" (");
    el.innerHTML = kick("CONJUGATE THE VERB") + `<h2 class="q">${esc(base)}${tag ? ` <span class="muted" style="font-size:.6em">${tag.startsWith("Prät") ? "past tense (Präteritum)" : ""}</span>` : E.name === "würden" ? ` <span class="muted" style="font-size:.6em">would (Konjunktiv II)</span>` : ` <span class="muted" style="font-size:.6em">present tense</span>`}</h2>
    <div class="conj">${P.map((p, i) => `<label for="cj${i}">${p}</label><input id="cj${i}" class="inp" autocomplete="off" autocapitalize="off" spellcheck="false">`).join("")}</div>${umlauts}`;
    const ins = P.map((_, i) => $("#cj" + i, el)); let last = ins[0];
    ins.forEach((x, i) => { x.onfocus = () => last = x; x.oninput = () => api.setReady(ins.every(y => y.value.trim())); x.onkeydown = (e) => { if (e.key === "Enter" && i < 5 && !ins.every(y => y.value.trim())) { e.preventDefault(); e.stopPropagation(); ins[i + 1].focus(); } }; });
    el.querySelectorAll("[data-ch]").forEach(b => { b.onmousedown = (e) => e.preventDefault(); b.onclick = () => { const s = last.selectionStart ?? last.value.length; last.value = last.value.slice(0, s) + b.dataset.ch + last.value.slice(s); last.focus(); last.dispatchEvent(new Event("input")); }; });
    setTimeout(() => ins[0].focus(), 60);
    api.check = () => { let all = true; ins.forEach((x, i) => { const r = judgeText(x.value, [E.forms[i]]); x.disabled = true; x.classList.add(r.ok ? "right" : "wrong"); if (!r.ok) { all = false; x.value = x.value + "  →  " + E.forms[i]; } }); return { ok: all, sol: all ? "" : P.map((p, i) => `${p.split("/")[0]} ${E.forms[i]}`).join(", "), audio: P.map((p, i) => `${p.split("/")[0]} ${E.forms[i]}`).join(", ") }; };
  },
  dlg(el, E, api) {
    const D = E.u.D; const ans = {};
    el.innerHTML = kick("READ AND LISTEN") + `<div style="margin-bottom:12px"><button class="btn ghost" data-say="${esc(D.lines.map(l => l.t).join(" "))}">${ic("play")} Play the whole dialogue</button></div>
    <div class="dlg">${D.lines.map(l => `<div class="bub ${l.s}"><span class="who" style="background:${l.s === "A" ? "var(--a2)" : "var(--a1)"}">${l.s}</span><div class="txt">${esc(l.t)}<button data-say="${esc(l.t)}" aria-label="Play line">${ic("spk")}</button></div></div>`).join("")}</div>
    <p class="kicker">TRUE OR FALSE?</p>${D.qs.map((q, i) => `<div class="tfq"><span>${esc(q.t)}</span><div class="seg" data-q="${i}"><button data-v="1" aria-pressed="false">Richtig</button><button data-v="0" aria-pressed="false">Falsch</button></div></div>`).join("")}`;
    el.querySelectorAll(".seg[data-q]").forEach(g => g.onclick = (e) => { const b = e.target.closest("button"); if (!b || $("#cont")) return; g.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", "false")); b.setAttribute("aria-pressed", "true"); ans[g.dataset.q] = b.dataset.v === "1"; sfx("tap"); api.setReady(Object.keys(ans).length === D.qs.length); });
    api.check = () => { const ok = D.qs.every((q, i) => ans[i] === q.a); return { ok, sol: ok ? "" : D.qs.map(q => `${q.t} → ${q.a ? "Richtig" : "Falsch"}`).join(" · ") }; };
  },
  speak(el, E, api) {
    let tries = 0, heard = "", busy = false, evald = false, stopT = 0;
    el.innerHTML = kick("SPEAK THIS SENTENCE") + sayRow(E.s.de, `${esc(E.s.de)}<span class="sub">${esc(E.s.en)}</span>`) +
      `<button class="mic" id="mic" aria-label="Start speaking">${ic("mic")}</button><p class="live" id="live">Tap the microphone, then read the sentence aloud.</p><div class="heard" id="heard"></div>`;
    say(E.s.de);
    const mic = $("#mic", el), live = $("#live", el), out = $("#heard", el);
    const evaluate = () => {
      if (evald) return; evald = true; busy = false; mic.classList.remove("on"); clearTimeout(stopT);
      if (!heard.trim()) { live.textContent = "I didn't catch anything. Tap the mic and speak a bit louder."; evald = false; return; }
      const r = judgeSpeech(heard, E.s.de); tries++;
      out.innerHTML = r.res.map(x => `<span class="${x.hit ? "g" : "b"}">${esc(x.w)}</span>`).join(" ");
      live.textContent = `We heard: “${heard.trim()}”`;
      if (r.ok) setTimeout(() => doCheck({ ok: true, extra: `Pronunciation match: ${Math.round(r.score * 100)}%` }), 500);
      else if (tries >= 2) setTimeout(() => doCheck({ ok: false, noPenalty: true, sol: E.s.de, extra: "The red words weren't recognised. Listen with the turtle button and copy the rhythm." }), 700);
      else { live.textContent += " · Red words need work. Listen again and have another go."; evald = false; }
    };
    MIC.onPartial = (t) => { live.textContent = (heard + " " + t).trim(); };
    MIC.onFinal = (t) => { heard = (heard + " " + t).trim(); live.textContent = heard; };
    MIC.onEnd = (why) => { if (busy) evaluate(); if (why === "not-allowed") { toast("Microphone blocked. Allow it in your browser to use speaking."); } };
    mic.onclick = () => {
      if ($("#cont")) return;
      if (busy) { micStop().then(() => setTimeout(evaluate, 300)); return; }
      heard = ""; evald = false; busy = true; out.innerHTML = ""; live.textContent = "Listening… tap again when you're done."; mic.classList.add("on");
      try { speechSynthesis.cancel(); } catch (e) {}
      micStart().catch((e) => { busy = false; mic.classList.remove("on"); const c = (e && (e.code || e.message)) || ""; if (/not_granted/.test(c)) { S.set.speak = false; save(); toast("Microphone permission declined. Speaking exercises are now off (turn them on in Profile)."); LS.skipSpeak = true; LS.i++; LS.done++; showEx(); } else live.textContent = "Couldn't start the microphone. Tap to try again."; });
      stopT = setTimeout(() => { if (busy) micStop().then(() => setTimeout(evaluate, 300)); }, 9000);
    };
  },
};

/* ---- reading and writing ---- */
const foldW = (s) => " " + s.toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss").replace(/\s+/g, " ");
function judgeWrite(text, W) {
  const f = foldW(text); const words = text.trim().split(/\s+/).filter(w => /[a-zäöüß]/i.test(w)).length;
  const res = W.points.map(p => ({ label: p.label, ok: p.kws.some(k => f.includes(foldW(k).slice(1))) }));
  const miss = res.filter(r => !r.ok).length;
  return { words, res, ok: words >= W.min && miss <= (W.points.length > 3 ? 1 : 0) };
}
RENDER.read = function (el, E, api) {
  const R = E.R; const ans = {};
  E.order = E.order || R.qs.map(q => shuffle(q.opts));
  el.innerHTML = kick("READ THE TEXT") + `<article class="rtext"><div class="rhead"><h2>${esc(R.title)}</h2><button class="spk" data-say="${esc(R.text)}" aria-label="Listen to the text">${ic("spk")}</button></div><p>${esc(R.text)}</p></article>` +
    R.qs.map((q, i) => `<div class="rq"><p><b>${i + 1}.</b> ${esc(q.q)}</p><div class="ropts" data-q="${i}">${E.order[i].map(o => `<button class="opt" aria-pressed="false" data-v="${esc(o)}">${esc(o)}</button>`).join("")}</div></div>`).join("");
  el.querySelectorAll(".ropts").forEach(g => g.onclick = (ev) => { const b = ev.target.closest(".opt"); if (!b || $("#cont")) return; g.querySelectorAll(".opt").forEach(x => x.setAttribute("aria-pressed", "false")); b.setAttribute("aria-pressed", "true"); ans[g.dataset.q] = b.dataset.v; sfx("tap"); api.setReady(Object.keys(ans).length === R.qs.length); });
  api.check = () => {
    let good = 0;
    el.querySelectorAll(".ropts").forEach(g => { const q = R.qs[+g.dataset.q]; g.querySelectorAll(".opt").forEach(b => { if (b.dataset.v === q.a) b.classList.add("right"); else if (b.dataset.v === ans[g.dataset.q]) b.classList.add("wrong"); }); if (ans[g.dataset.q] === q.a) good++; });
    return { ok: good === R.qs.length, sol: good === R.qs.length ? "" : `${good} of ${R.qs.length} right. The correct answers are marked in green.` };
  };
};
RENDER.write = function (el, E, api) {
  const W = E.W;
  el.innerHTML = kick("WRITE IN GERMAN") + `<div class="wprompt"><p>${esc(W.prompt)}</p><ul class="wpts">${W.points.map(p => `<li>${esc(p.label)}</li>`).join("")}</ul></div>
  <label class="sr" for="wtxt">Your text</label><textarea id="wtxt" class="inp wta" rows="7" placeholder="Schreib hier… (at least ${W.min} words)" spellcheck="false"></textarea>
  <div class="wbar"><span id="wcount">0 / ${W.min} words</span>${umlauts}</div><div id="wres"></div>`;
  const ta = $("#wtxt", el), cnt = $("#wcount", el);
  bindUml(el, ta);
  ta.oninput = () => { const n = ta.value.trim().split(/\s+/).filter(w => /[a-zäöüß]/i.test(w)).length; cnt.textContent = `${n} / ${W.min} words`; cnt.classList.toggle("okc", n >= W.min); api.setReady(n >= Math.min(8, W.min)); };
  setTimeout(() => ta.focus(), 60);
  api.check = () => {
    const r = judgeWrite(ta.value, W); ta.disabled = true;
    $("#wres", el).innerHTML = `<div class="wcheck">${r.res.map(x => `<div class="${x.ok ? "g" : "b"}">${ic(x.ok ? "check" : "x")} ${esc(x.label)}</div>`).join("")}<div class="${r.words >= W.min ? "g" : "b"}">${ic(r.words >= W.min ? "check" : "x")} At least ${W.min} words (you wrote ${r.words})</div></div>
    <details class="model" open><summary>Model answer</summary><p>${esc(W.model)}</p><button class="spk" data-say="${esc(W.model)}" aria-label="Listen to the model answer">${ic("spk")}</button></details>`;
    return { ok: r.ok, noPenalty: true, extra: r.ok ? "Your text covers the task. Compare it with the model answer below." : "Check the red points below and compare with the model answer.", sol: "" };
  };
};
