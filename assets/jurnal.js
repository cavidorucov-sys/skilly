// Səhv jurnalı: lesson pages log wrong answers here automatically. Local-first (localStorage), then synced
// to Firebase (Firestore, project in data/config.json) once Fikrət or his father signs in with Google on this
// device. Only those two accounts may read or write (Firestore rules); anyone else stays local-only.
(function () {
  const BASE = new URL("..", document.currentScript.src).href;
  const LS = "skilly-sehv", QUEUE = "skilly-queue", ACAR = "skilly-acar";
  const DAY = 864e5;
  // numbers as the games accept them: integers, decimals (comma or dot), fractions 3/5, roots 5√3, √3/2, −√2/2
  function num(raw) {
    let s = String(raw).trim().replace(/[−–—]/g, "-").replace(/,/g, ".").replace(/\s+/g, "").replace(/°$/, "");
    if (!s) return NaN;
    s = s.replace(/sqrt/gi, "√").replace(/(\d*\.?\d*)√\(?(\d+(?:\.\d+)?)\)?/g, (m, k, n) => "(" + (k || "1") + "*Math.sqrt(" + n + "))");
    if (!/^[-+*/().\d]*(?:Math\.sqrt\(\d+(?:\.\d+)?\)[-+*/().\d]*)*$/.test(s)) return NaN;
    try { const v = Function('"use strict";return (' + s + ")")(); return typeof v === "number" && isFinite(v) ? v : NaN; } catch (e) { return NaN; }
  }
  // the same "simplest form" rule as assets/oyun.js (simpler) — keep the two copies the same
  const gcd = (a, b) => b ? gcd(b, a % b) : a;
  function simpler(raw) {
    const t = String(raw).replace(/\s+/g, "").replace(/sqrt/gi, "√").replace(/[−–—]/g, "-").replace(/,/g, ".").replace(/°$/, "").replace(/^[-+]/, "");
    const parts = t.split(/(?<=.)[-+]/);
    for (const p of parts) {
      if (/(^|[^\d.])0\d/.test(p) || /\.(?!\d)/.test(p)) return "lazımsız sıfırları sil.";
      const m = p.match(/^(?:(\d*)(√))?(\d+(?:\.\d+)?)(?:\/(\d+))?$/);
      if (!m) continue;
      const [, k = "", root, n, d] = m;
      if (root) {
        if (k === "1") return "kökün qarşısında 1 yazılmır.";
        if (/^\d+$/.test(n)) {
          const N = +n; let s = 1; for (let i = 2; i * i <= N; i++) if (N % (i * i) === 0) s = i;
          if (N <= 1 || Number.isInteger(Math.sqrt(N))) return "kökü çıxar — kökaltı tam kvadratdır.";
          if (s > 1 && parts.length === 1) return "vuruğu kök altından çıxar.";
        }
        if (d != null && (+d === 1 || gcd(+(k || 1), +d) > 1)) return "kəsri ixtisar et.";
      } else if (d != null) {
        if (!/^\d+$/.test(n)) return "kəsrin surətini və məxrəcini tam ədəd kimi yaz.";
        if (+d === 1 || (+n) % (+d) === 0) return "bu kəsr tam ədədə bərabərdir — tam ədəd kimi yaz.";
        if (gcd(+n, +d) > 1) return "kəsri ixtisar et.";
      }
    }
    return "";
  }
  const OK = ["orujov.fikret@gmail.com", "cavid.orucov@gmail.com"];
  const get = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } };
  const put = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const today = () => { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
  const plus = (iso, days) => { const d = new Date(iso + "T12:00:00"); d.setTime(d.getTime() + days * DAY); return d.toISOString().slice(0, 10); };

  // Firebase is loaded on first use; resolves once this device's sign-in state is known (null when offline)
  const FB = "https://www.gstatic.com/firebasejs/10.12.2/";
  let fbP = null;
  function fb() {
    if (!fbP) fbP = (async () => {
      const c = await fetch(BASE + "data/config.json", { cache: "no-cache" }).then(r => r.json());
      const [A, U, S] = await Promise.all(["firebase-app.js", "firebase-auth.js", "firebase-firestore.js"].map(f => import(FB + f)));
      const app = A.initializeApp(c.firebase), auth = U.getAuth(app), db = S.getFirestore(app);
      await new Promise(r => { const off = U.onAuthStateChanged(auth, () => { off(); r(); }); });
      return { U, S, auth, db, gid: c.googleClientId || "" };
    })().catch(() => null);
    return fbP;
  }
  // iPhone/iPad: Firebase's own sign-in page (firebaseapp.com) loses its state between opening Google and coming back
  // ("missing initial state"), so there the token comes straight from Google's sign-in script and goes to Firebase.
  // The site's address must be an allowed JavaScript origin of the OAuth client (Google Cloud → Credentials).
  const IOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  let gisP = null;
  const gis = () => gisP = gisP || new Promise(r => {
    const s = document.createElement("script"); s.src = "https://accounts.google.com/gsi/client"; s.async = true;
    s.onload = () => r(true); s.onerror = () => { gisP = null; r(false); }; document.head.append(s);
  });
  const googleToken = gid => new Promise((res, rej) => window.google.accounts.oauth2.initTokenClient({
    client_id: gid, scope: "openid email profile", prompt: "select_account",
    callback: t => t.access_token ? res(t.access_token) : rej(new Error("Giriş alınmadı: " + (t.error || ""))),
    error_callback: e => rej(new Error(e.type === "popup_failed_to_open" ? "Brauzer giriş pəncərəsini açmadı" : "Giriş pəncərəsi bağlandı")),
  }).requestAccessToken());
  async function api() {
    const f = await fb(), email = f && f.auth.currentUser && OK.includes(f.auth.currentUser.email) ? f.auth.currentUser.email : "";
    if (f) put("skilly-user", email); // remembered for the synchronous viewer check below
    return email ? f : null;
  }
  // father's account = view mode: he sees everything, but his answers are not recorded as Fikrət's (20 Oct 2026)
  const viewer = () => get("skilly-user", "") === OK[1];
  const docId = id => String(id).replace(/\//g, "_");

  // The journal was reset on 10 Nov 2026 (father): entries written before then are ignored on every device and in the cloud copy.
  const SIFIR = 1794339173499;
  const fresh = x => (x.upd || 0) >= SIFIR;
  const all = () => get(LS, []).filter(fresh);
  function save(list) { put(LS, list); }
  function enqueue(item) { const q = get(QUEUE, []).filter(x => x.id !== item.id); q.push(item); put(QUEUE, q); flush(); }
  const RES = "skilly-netice";
  // Fikrət's progress kept in this browser and mirrored to the cloud ("hal"): game levels, lesson step.
  // HAL_UPD = when each key was last changed here; the newest change wins on every device.
  const HAL_UPD = "skilly-hal";
  const isHal = k => /^(oyun:|step:)/.test(k);
  const FIKRET = OK[0];

  let flushing = false;
  async function flush() {
    if (flushing) return; const a = await api(); if (!a) return;
    flushing = true;
    try {
      const me = a.auth.currentUser.email;
      // first sign-in on this device: what was recorded here before goes up too (progress only from Fikrət's account,
      // and only for keys the cloud does not have yet — the pull before this has filled HAL_UPD with those)
      if (!get("skilly-fb", 0)) {
        await pullHal(a);
        const q = get(QUEUE, []), ids = new Set(q.map(x => x.id)), upd = get(HAL_UPD, {});
        [...get(RES, []), ...all()].forEach(x => { if (!ids.has(x.id)) q.push(x); });
        if (me === FIKRET) for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (isHal(k) && !upd[k]) q.push({ id: "hal:" + k, _t: "hal", key: k, upd: 1 }); }
        put(QUEUE, q); put("skilly-fb", 1);
      }
      for (const x of get(QUEUE, [])) {
        const col = x._t === "netice" ? "netice" : x._t === "hal" ? "hal" : "sehv";
        if (col === "hal" && me !== FIKRET) { put(QUEUE, get(QUEUE, []).filter(y => y.id !== x.id)); continue; } // father's clicks don't move Fikrət's progress
        const json = col === "hal" ? localStorage.getItem(x.key) : JSON.stringify(x);
        if (json != null) try {
          await a.S.setDoc(a.S.doc(a.db, col, docId(x.id)), { id: String(x.id), key: x.key || null, upd: x.upd || 0, t: a.S.serverTimestamp(), json });
        } catch (e) { if (!(col === "netice" && e.code === "permission-denied")) throw e; } // a result is stored once; a repeat is refused
        put(QUEUE, get(QUEUE, []).filter(y => !(y.id === x.id && y.upd === x.upd)));
      }
      if (get(QUEUE, []).length) setTimeout(flush, 1000); // added while this run was sending
    } catch (e) { /* offline: stays queued */ } finally { flushing = false; }
  }

  // only what changed in the cloud since the last pull on this device (server time "t")
  async function pullCol(a, col) {
    const k = "skilly-t:" + col, since = get(k, 0);
    const ref = a.S.collection(a.db, col);
    const snap = await a.S.getDocs(since ? a.S.query(ref, a.S.where("t", ">", a.S.Timestamp.fromMillis(since))) : ref);
    let max = since; const docs = [];
    snap.forEach(d => { const v = d.data(); if (v.t && v.t.toMillis() > max) max = v.t.toMillis(); docs.push(v); });
    return { docs, done: () => put(k, max) };
  }
  // progress from other devices: written straight into this browser when newer than the copy here
  async function pullHal(a) {
    const { docs, done } = await pullCol(a, "hal"); const upd = get(HAL_UPD, {}); let changed = false;
    docs.forEach(v => { if (v.key && v.json != null && (v.upd || 0) > (upd[v.key] || 0)) { try { localStorage.setItem(v.key, v.json); } catch (e) {} upd[v.key] = v.upd; changed = true; } });
    put(HAL_UPD, upd); done(); return changed;
  }
  async function pullNetice(a) {
    const { docs, done } = await pullCol(a, "netice"); const list = get(RES, []), ids = new Set(list.map(x => String(x.id)));
    docs.forEach(v => { try { const x = JSON.parse(v.json); if (!ids.has(String(x.id))) { list.push(x); ids.add(String(x.id)); } } catch (e) {} });
    put(RES, list); done();
  }
  // Closed topics from all results (this device's list now includes the cloud's), in time order: a passed final
  // test closes a topic; a failed memory check does not reopen it (father, 30 Dec 2026). Rewrites "skilly-bag"; returns true when it changed.
  // "skilly-tam": topics whose exam-format test ("imtahan") was passed too. A topic closed by the old final test only is
  // "partly closed" until then (father, 15 Nov 2026); fully closed = in both lists.
  function deriveBag() {
    const state = {}, tam = new Set();
    get(RES, []).map(x => [String(x.id).match(/^(.+)-(test|acildi|baglandi|imtahan)@(\d+)$/), x]).filter(([m]) => m)
      .sort((p, q) => p[0][3] - q[0][3])
      .forEach(([m, x]) => {
        const link = "dersler/" + m[1] + ".html", ok = /^keçdi/.test(x.qeyd || "");
        if (m[2] === "test" && ok) state[link] = true;
        if (m[2] === "acildi") state[link] = false; // a level left open: the topic waits for it
        if (m[2] === "baglandi") state[link] = true;
        if (m[2] === "imtahan" && ok) tam.add(link);
      });
    const same = (a, b) => a.length === b.length && a.every(x => b.includes(x));
    const before = get("skilly-bag", []), bag = new Set(before);
    for (const l in state) state[l] ? bag.add(l) : bag.delete(l);
    const after = [...bag]; put("skilly-bag", after);
    const tBefore = get("skilly-tam", []), tAfter = [...new Set([...tBefore, ...tam])]; put("skilly-tam", tAfter);
    return !same(after, before) || !same(tAfter, tBefore);
  }

  function upsert(item) {
    item.upd = Date.now();
    const list = all(); const i = list.findIndex(x => x.id === item.id);
    if (i >= 0) list[i] = item; else list.push(item);
    save(list); enqueue(item); return item;
  }

  window.Skilly = {
    today, plus, all, flush,
    // Error journal (father, 10 Nov 2026): a wrong answer is offered again at once, to be solved until it is right;
    // no analysis is asked and the right answer is never shown. false hides the journal everywhere.
    sehvOn: true,
    // New mistake. Same id twice (same question) is ignored, so a page can call this freely.
    sehv(e) {
      if (!window.Skilly.sehvOn || viewer()) return null;
      if (all().some(x => x.id === e.id)) return null;
      return upsert({ tarix: today(), menbe: "", movzu: "", sual: "", cavab: "", duz: "", status: "aciq", novbeti: today(), tekrar: 0, ...e });
    },
    // Finished lesson/test: score, time and per-question detail; one record per attempt (same id = no duplicate).
    netice(r) {
      if (viewer()) return null;
      const list = get(RES, []); if (list.some(x => x.id === r.id)) return null;
      const item = { tarix: today(), ...r, _t: "netice", upd: Date.now() };
      list.push(item); put(RES, list); enqueue(item); return item;
    },
    // Memory checks ("yaddaş yoxlaması", father, 30 Dec 2026): one per topic that was ever closed, 3 questions, no date.
    // The state comes from the results alone (they are synced): the last check of the topic decides, older ones count too.
    // → { "dersler/x.html": { key, ok, last: { tarix, bal, max } | null } }
    checks() {
      const out = {}, add = l => out[l] = out[l] || { key: l.replace(/^dersler\/|\.html$/g, ""), ok: false, last: null, at: 0 };
      get("skilly-bag", []).forEach(add);
      const rows = get(RES, []).map(x => [String(x.id).match(/^(.+)-(test|yoxla|baglandi)@(\d+)$/), x]).filter(([m]) => m);
      rows.forEach(([m, x]) => { if (m[2] === "baglandi" || (m[2] === "test" && /^keçdi/.test(x.qeyd || ""))) add("dersler/" + m[1] + ".html"); });
      rows.forEach(([m, x]) => { const c = out["dersler/" + m[1] + ".html"];
        if (m[2] === "yoxla" && c && +m[3] > c.at) Object.assign(c, { at: +m[3], ok: /^keçdi/.test(x.qeyd || ""), last: { tarix: x.tarix, bal: x.bal, max: x.max } }); });
      return out;
    },
    update(id, fields) { const x = all().find(x => x.id === id); return x ? upsert({ ...x, ...fields }) : null; },
    // Redo: solved right closes the mistake; a wrong try only counts (the question stays open).
    tekrar(id, ok) {
      const x = all().find(x => x.id === id); if (!x) return null;
      return upsert({ ...x, tekrar: (x.tekrar || 0) + 1, status: ok ? "baglandi" : "aciq", novbeti: ok ? "" : x.novbeti });
    },
    // Redo answers are checked as in the games: a choice by its index, a number with the same tolerance.
    // not simplified (4/2, √12, 05 …) → the hint text; the redo is not counted then
    sadele(v) { const s = simpler(v); return s ? "Cavabı sadələşdir: " + s : ""; },
    yoxla(q2, v) {
      if (q2.choices) return v === q2.correct;
      // Azerbaijani-language kinds: the tapped words (sorted indices) / the group of every word must all be right
      if (q2.sec) { const d = q2.sec.duz.slice().sort((a, b) => a - b); return Array.isArray(v) && v.length === d.length && v.every((x, i) => x === d[i]); }
      if (q2.bol) return Array.isArray(v) && v.length === q2.bol.duz.length && v.every((x, i) => x === q2.bol.duz[i]);
      const x = num(v); if (isNaN(x) || q2.answer == null) return false;
      return Math.abs(x - q2.answer) <= (q2.tol ?? Math.max(0.005, Math.abs(q2.answer) * 0.005));
    },
    // A progress key was just written here (game state, lesson step, reviews): send it to the cloud.
    viewer,
    hal(key) { if (!isHal(key) || viewer()) return; const upd = get(HAL_UPD, {}); upd[key] = Date.now(); put(HAL_UPD, upd); enqueue({ id: "hal:" + key, _t: "hal", key, upd: upd[key] }); },
    // Pull the cloud copy of the error journal (other devices, father's edits); newer "upd" wins.
    async pull() {
      const a = await api(); if (!a) return { synced: false };
      try {
        const { docs, done } = await pullCol(a, "sehv");
        const byId = new Map(all().map(x => [x.id, x]));
        docs.forEach(v => { let s; try { s = JSON.parse(v.json); } catch (e) { return; } if (!fresh(s)) return; const l = byId.get(s.id); if (!l || (s.upd || 0) > (l.upd || 0)) byId.set(s.id, s); });
        save([...byId.values()]); done(); await flush(); return { synced: true };
      } catch (e) { return { synced: false }; }
    },
    // Everything from the other devices: results (→ closed topics) and progress. changed = the page must redraw.
    async sync() {
      const a = await api(); let changed = false;
      if (a) try { await pullNetice(a); changed = await pullHal(a); await window.Skilly.pull(); } catch (e) {}
      return { synced: !!a, changed: deriveBag() || changed };
    },
    configured: async () => !!(await api()),
    // Google sign-in: only Fikrət's and his father's accounts are kept signed in
    async user() {
      const a = await api(); if (a) return a.auth.currentUser.email;
      if (IOS) { const f = await fb(); if (f && f.gid) await gis(); } // ready before the tap: the window must open inside it
      return null;
    },
    // Private data (week plan, work from before the portal) is published encrypted (tools/sifrele.js). The key is in
    // Firestore gizli/acar, readable only by the two accounts, and cached on their devices for offline use.
    async gizli(name) {
      const open = async k => {
        const e = await fetch(BASE + "data/" + name + ".enc.json", { cache: "no-cache" }).then(r => r.json());
        const b = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
        const key = await crypto.subtle.importKey("raw", b(k), "AES-GCM", false, ["decrypt"]);
        return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: "AES-GCM", iv: b(e.iv) }, key, b(e.ct))));
      };
      try {
        let k = get(ACAR, "");
        // with the key cached on this device the page opens at once; sign-in is checked in the background and a
        // device that is no longer signed in drops the key (the next load shows nothing private)
        if (k) { fb().then(async f => { if (f && !(await api())) put(ACAR, ""); }).catch(() => {}); return await open(k); }
        const f = await fb(); if (!f) return null;
        const a = await api(); if (!a) return null;
        const d = await a.S.getDoc(a.S.doc(a.db, "gizli", "acar")); k = d.exists() ? d.data().k : ""; put(ACAR, k);
        return k ? await open(k) : null;
      } catch (e) { put(ACAR, ""); return null; } // a stale cached key is fetched again on the next load
    },
    // Photos of written work (RFO final mock, home experiments; father, 11 Nov 2026). Kept in Firestore itself
    // (collection "sekil", one page per document) because file storage needs a paid plan: the phone shrinks each
    // photo to a JPEG under ~900 KB (a document holds up to 1 MiB). Only Fikrət's account adds or removes photos;
    // both accounts see them. Needs the network: a photo is too big to wait in this browser's queue.
    sekil: {
      async add(ref, file) {
        const a = await api();
        if (!a) throw new Error("Əvvəl Google ilə daxil ol (Fikrətin hesabı).");
        if (viewer()) throw new Error("Baxış rejimində şəkil əlavə olunmur.");
        const img = await createImageBitmap(file, { imageOrientation: "from-image" });
        let side = 1800, q = 0.8, data = "", w = 0, h = 0;
        for (let i = 0; i < 8; i++) {
          const k = Math.min(1, side / Math.max(img.width, img.height)); w = Math.round(img.width * k); h = Math.round(img.height * k);
          const c = document.createElement("canvas"); c.width = w; c.height = h;
          const g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, w, h); g.drawImage(img, 0, 0, w, h);
          data = c.toDataURL("image/jpeg", q);
          if (data.length < 900000) break;
          if (q > 0.55) q -= 0.1; else side = Math.round(side * 0.8);
        }
        if (data.length >= 900000) throw new Error("Şəkil çox böyükdür.");
        const at = Date.now(), id = docId(ref) + "@" + at;
        await a.S.setDoc(a.S.doc(a.db, "sekil", id), { id, ref: String(ref), at, w, h, data, t: a.S.serverTimestamp() });
        return { id, ref, at, w, h, data };
      },
      async list(ref) {
        const a = await api(); if (!a) return null;
        const snap = await a.S.getDocs(a.S.query(a.S.collection(a.db, "sekil"), a.S.where("ref", "==", String(ref))));
        const out = []; snap.forEach(d => out.push(d.data())); return out.sort((x, y) => x.at - y.at);
      },
      async del(id) {
        const a = await api(); if (!a || viewer()) return false;
        await a.S.deleteDoc(a.S.doc(a.db, "sekil", id)); return true;
      },
    },
    async signIn() {
      const f = await fb(); if (!f) throw new Error("İnternet yoxdur");
      const r = IOS && f.gid && window.google?.accounts?.oauth2
        ? await f.U.signInWithCredential(f.auth, f.U.GoogleAuthProvider.credential(null, await googleToken(f.gid)))
        : await f.U.signInWithPopup(f.auth, new f.U.GoogleAuthProvider());
      if (!OK.includes(r.user.email)) { await f.U.signOut(f.auth); throw new Error("Bu hesaba icazə yoxdur: " + r.user.email); }
      await flush(); return r.user.email;
    },
    async signOut() { const f = await fb(); if (f) await f.U.signOut(f.auth); put("skilly-user", ""); put(ACAR, ""); },
    // Answer checking shared with the lesson pages (same normalisation and hash recipe).
    norm(v, mode) {
      let s = String(v).trim().replace(/[−–—]/g, "-").replace(/,/g, ".").replace(/\s+/g, "");
      s = mode === "p1" ? s.toUpperCase().replace(/^\+/, "") : s.replace(/^[a-zA-Zkbcx₀y]+=/, "").replace(/^\+/, "");
      const f = Number(s); if (s !== "" && isFinite(f)) return Number.isInteger(f) ? String(f) : String(+f.toFixed(6)); return s;
    },
    async hash(prefix, n, s) {
      const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(prefix + "|" + n + "|" + s));
      return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join("").slice(0, 16);
    },
  };
  // One-time import of work done before the portal existed (encrypted data/kecmis.enc.json, signed-in accounts only):
  // lesson answers go into the lessons' own storage if this device has none, past mistakes into the journal with their original dates.
  window.Skilly.ready = (async () => {
    const past = await window.Skilly.gizli("kecmis"); if (!past) return;
    (past.neticeler || []).forEach(r => window.Skilly.netice(r)); // by id, so repeating is harmless
    if (get("skilly-kecmis", 0) >= past.versiya) return;
    for (const k in past.lessons) { try { if (!localStorage.getItem(k)) localStorage.setItem(k, JSON.stringify(past.lessons[k])); } catch (e) {} }
    // past mistakes are not imported: the journal starts empty (reset, 10 Nov 2026)
    put("skilly-kecmis", past.versiya);
  })();
  window.addEventListener("online", flush);
  // every page picks up the other devices' work once on load; a page drawn from older data redraws once
  window.Skilly.synced = window.Skilly.sync().then(r => { if (r.changed) location.reload(); return r; });
})();
