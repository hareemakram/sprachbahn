/* ================= boot ================= */
fromHash(); render();
setInterval(() => { if (!LS) { const h = S.hearts; tick(); if (S.hearts !== h) render(); } }, 60e3);
(function connect() {
  if (typeof claude === "undefined" || !claude || !claude.use) return;
  claude.use("tts").then(t => { if (t) { VOICE.tts = t; if (VIEW === "profile") render(); } }).catch(() => {});
  claude.use("dictation").then(d => {
    if (!d) return; MIC.d = d; MIC.kind = "dictation";
    try { d.onPartial(({ text }) => MIC.onPartial && MIC.onPartial(text)); d.onFinal(({ text }) => MIC.onFinal && MIC.onFinal(text)); d.onState(({ state, reason }) => { if (state === "idle" && MIC.onEnd) MIC.onEnd(reason); }); } catch (e) {}
    if (!LS) render();
  }).catch(() => {});
  Promise.all([claude.use("db"), claude.use("user")]).then(async ([db, user]) => {
    if (!db || !user) return;
    const id = await user.id(); if (!id) return;
    const doc = db.doc(`data/users/${id}/progress`);
    let val = null;
    try { const snap = await doc.get(); val = snap && (typeof snap.data === "function" ? snap.data() : (snap.data !== undefined ? snap.data : snap)); } catch (e) {}
    cloud = { set: (o) => doc.set(o) };
    if (val && val.json && (val.ts || 0) > (S.ts || 0)) {
      try { const R = JSON.parse(val.json); const set = Object.assign(fresh().set, R.set), st = Object.assign(fresh().st, R.st); S = Object.assign(fresh(), R, { set, st }); localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
      if (!LS) render(); toast("Progress loaded from your Claude account.");
    } else if (S.ts) { cloud.set({ json: JSON.stringify(S), ts: S.ts }).catch(() => {}); }
    if (VIEW === "profile" && !LS) render();
  }).catch(() => {});
})();
