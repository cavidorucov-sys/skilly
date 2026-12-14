// Past RFO physics papers 2014–2017 (9th grade), with the book's solutions (father, 14 Dec 2026). The book is a
// private author's work, so every set is an encrypted file (data/rfo-arxiv-<id>.enc.json) that opens only for the
// two accounts (Skilly.gizli). Test sets: the questions are pictures from the book, answered A–E against the clock;
// right +5, wrong −1,25, blank 0 (this year's rules); after "Bitir" each answer is marked and the book's solution
// opens. Final sets: written problems, photos of the solution into Skilly (Skilly.sekil), then the solutions.
// State per set in localStorage "oyun:rfoa-<id>" (synced like games).
(function () {
  const { h } = Oyun;
  const id = new URLSearchParams(location.search).get("s") || "";
  const KEY = "oyun:rfoa-" + id;
  const get = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } };
  const put = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} if (window.Skilly && Skilly.hal) Skilly.hal(k); };
  const root = document.getElementById("rz-root");
  const L = "ABCDE";
  const viewer = () => window.Skilly && Skilly.viewer && Skilly.viewer();
  const fmt = ms => { const s = Math.max(0, Math.ceil(ms / 1000)); return Math.floor(s / 3600) + ":" + String(Math.floor(s / 60) % 60).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0"); };
  const fmtBal = x => String(Math.round(x * 100) / 100).replace(".", ",");
  let S, st, tick = null, cur = 0;
  const save = () => put(KEY, st);

  function photoBox(ref) {
    const box = h("div", { class: "rz-photos" }), msg = h("p", { class: "rz-stat", "aria-live": "polite" }), grid = h("div", { class: "rz-thumbs" });
    let list = [], busy = false;
    const draw = () => {
      grid.replaceChildren(...list.map((p, i) => h("figure", { class: "rz-thumb" },
        h("a", { href: p.data, target: "_blank", rel: "noopener", title: "Böyüt" }, h("img", { src: p.data, alt: "Səhifə " + (i + 1) })),
        h("figcaption", {}, "Səhifə " + (i + 1), viewer() ? null : h("button", { type: "button", class: "rz-del", "aria-label": "Səhifə " + (i + 1) + " şəklini sil",
          on: { click: async () => { if (!confirm("Səhifə " + (i + 1) + " şəkli silinsin?")) return; await Skilly.sekil.del(p.id); list.splice(i, 1); draw(); } } }, "Sil")))));
      if (!busy) msg.textContent = list.length ? list.length + " şəkil Skilly-də saxlanıb." : "Hələ şəkil yoxdur.";
    };
    const input = h("input", { type: "file", accept: "image/*", multiple: "", hidden: "" });
    input.addEventListener("change", async () => {
      const files = [...input.files]; input.value = ""; busy = true;
      for (let i = 0; i < files.length; i++) {
        msg.textContent = "Yüklənir: " + (i + 1) + " / " + files.length + "...";
        try { list.push(await Skilly.sekil.add(ref, files[i])); } catch (e) { busy = false; draw(); msg.textContent = "Alınmadı: " + (e.message || e); return; }
        draw();
      }
      busy = false; draw();
    });
    const addBtn = h("button", { type: "button", class: "btn", on: { click: () => input.click() } }, "📷 Həllin şəklini əlavə et");
    box.append(viewer() ? "" : h("div", { class: "rz-nav" }, addBtn), input, msg, grid);
    msg.textContent = "Yüklənir...";
    Skilly.sekil.list(ref).then(r => { if (r === null) { addBtn.disabled = true; msg.textContent = "Şəkil üçün öz hesabınla daxil ol."; return; } list = r; draw(); })
      .catch(() => { msg.textContent = "Şəkillər yüklənmədi (internet?)."; });
    return box;
  }

  const img = (src, alt) => h("img", { src, alt, style: "max-width:100%;height:auto;display:block;background:#fff;border-radius:8px" });

  function intro() {
    const test = S.nov === "test";
    const last = st.done ? h("p", { class: "rz-stat" }, "Son cəhd: " + st.done.qeyd) : null;
    root.replaceChildren(h("div", { class: "rfo-gate" },
      h("h2", {}, S.ad),
      test ? h("p", {}, S.suallar.length + " sual, hər birində 5 variant (A–E), " + S.deqiqe + " dəqiqə. Bal bu ilin qaydası ilə: düz +5, səhv −1,25, boş 0. Sınaq bitəndən sonra hər sualın cavabı və kitabdakı həlli açılır.")
        : h("p", {}, S.suallar.length + " yazılı məsələ, " + S.deqiqe + " dəqiqə. Həlli kağızda tam yaz, sonra hər məsələnin həllinin şəklini Skilly-yə yüklə. Bitirəndən sonra kitabdakı həllər açılır."),
      last,
      viewer() ? (st.done ? h("button", { type: "button", class: "btn", on: { click: results } }, "Nəticəyə bax →") : h("p", { class: "rz-stat" }, "Baxış rejimi: sınağı Fikrət öz hesabından edir."))
        : h("div", { class: "rz-nav" },
          h("button", { type: "button", class: "btn", on: { click: start } }, st.start && !st.done ? "Davam et →" : st.done ? "Yenidən başla →" : "Başla →"),
          st.done ? h("button", { type: "button", class: "btn ghost", on: { click: results } }, "Son nəticə") : null)));
  }

  function start() {
    if (!st.start || st.done) { st = { start: Date.now(), ans: {}, done: null }; save(); }
    cur = 0; run();
  }
  const left = () => st.start + S.deqiqe * 60000 - Date.now();

  function run() {
    const clock = h("span", { class: "rz-clock" }), stat = h("span", { class: "rz-stat" });
    const finishBtn = h("button", { type: "button", class: "btn", on: { click: () => { if (confirm("Sınağı bitirək? Bundan sonra cavab dəyişmək olmur.")) finish(false); } } }, "Bitir");
    const top = h("div", { class: "rz-top" }, clock, stat, finishBtn);
    const pal = h("div", { class: "rz-pal" }), qBox = h("div");
    root.replaceChildren(top, pal, qBox);
    const drawPal = () => pal.replaceChildren(...S.suallar.map((q, i) => h("button", { type: "button", class: (st.ans[q.n] ? "an" : "") + (i === cur ? " cur" : ""), on: { click: () => { cur = i; draw(); } } }, String(q.n))));
    const draw = () => {
      const q = S.suallar[cur];
      if (S.nov === "test") {
        const opts = h("div", { class: "rz-opts", role: "radiogroup" }, ...L.split("").map(c => h("button", { type: "button", role: "radio", "aria-checked": String(st.ans[q.n] === c),
          on: { click: () => { st.ans[q.n] = st.ans[q.n] === c ? undefined : c; if (!st.ans[q.n]) delete st.ans[q.n]; save(); draw(); } } }, h("b", {}, c), "Variant " + c)));
        qBox.replaceChildren(h("div", { class: "rz-q" }, h("div", { class: "oy-label" }, h("span", {}, "Sual " + q.n + " / " + S.suallar.length), h("span", {}, "Yenidən bas — cavabı sil")), img(q.q, "Sual " + q.n), opts,
          h("div", { class: "rz-nav" }, cur > 0 ? h("button", { type: "button", class: "btn ghost", on: { click: () => { cur--; draw(); } } }, "← Əvvəlki") : null,
            cur < S.suallar.length - 1 ? h("button", { type: "button", class: "btn", on: { click: () => { cur++; draw(); } } }, "Növbəti →") : null)));
      } else {
        qBox.replaceChildren(h("div", { class: "rz-q" }, h("div", { class: "oy-label" }, h("span", {}, "Məsələ " + q.n + " / " + S.suallar.length)), img(q.q, "Məsələ " + q.n),
          photoBox("rfoa-" + id + "@" + st.start + "#" + q.n),
          h("div", { class: "rz-nav" }, cur > 0 ? h("button", { type: "button", class: "btn ghost", on: { click: () => { cur--; draw(); } } }, "← Əvvəlki") : null,
            cur < S.suallar.length - 1 ? h("button", { type: "button", class: "btn", on: { click: () => { cur++; draw(); } } }, "Növbəti →") : null)));
      }
      drawPal();
      stat.textContent = S.nov === "test" ? Object.keys(st.ans).length + " / " + S.suallar.length + " cavablanıb" : "";
    };
    clearInterval(tick);
    const t = () => { const ms = left(); clock.textContent = fmt(ms); clock.classList.toggle("low", ms < 10 * 60000); if (ms <= 0) finish(true); };
    tick = setInterval(t, 1000); t(); draw();
  }

  function finish(timeUp) {
    clearInterval(tick);
    const sec = Math.round((Math.min(Date.now(), st.start + S.deqiqe * 60000) - st.start) / 1000);
    let r;
    if (S.nov === "test") {
      let d = 0, s = 0, b = 0;
      S.suallar.forEach(q => { const a = st.ans[q.n]; if (!a) b++; else if (a === q.key) d++; else s++; });
      const bal = d * 5 - s * 1.25, max = S.suallar.length * 5;
      r = { bal: Math.round(bal * 100) / 100, max, qeyd: d + " düz, " + s + " səhv, " + b + " boş · " + fmtBal(bal) + " / " + max + " bal · vaxt " + fmt(sec * 1000) + (timeUp ? " (vaxt bitdi)" : "") };
    } else {
      r = { bal: 0, max: 0, qeyd: "yazılı həll, şəkillər Skilly-də (rfoa-" + id + "@" + st.start + ") · vaxt " + fmt(sec * 1000) + (timeUp ? " (vaxt bitdi)" : ""), sekil: "rfoa-" + id + "@" + st.start };
    }
    st.done = { at: Date.now(), ...r }; save();
    if (window.Skilly && !viewer()) Skilly.netice({ id: "rfoa-" + id + "@" + st.done.at, ders: "RFO fizika " + S.ad, fenn: "fizika", ...r });
    results();
  }

  function results() {
    clearInterval(tick);
    const rows = S.suallar.map(q => {
      const a = st.ans && st.ans[q.n], ok = a && a === q.key;
      const sol = h("div", { hidden: "" }, q.s ? img(q.s, "Həll " + q.n) : h("p", {}, "Bu məsələnin həlli kitabda yoxdur."));
      const btn = h("button", { type: "button", class: "btn ghost", on: { click: () => { sol.hidden = !sol.hidden; btn.textContent = sol.hidden ? "Həlli göstər" : "Həlli gizlət"; } } }, "Həlli göstər");
      const head = S.nov === "test"
        ? h("span", {}, (a ? (ok ? "✓ " : "✗ ") : "— ") + "Sual " + q.n + ": " + (a ? "sənin cavabın " + a : "boş") + (ok ? "" : " · düzgün: " + q.key))
        : h("span", {}, "Məsələ " + q.n);
      return h("div", { class: "rz-q" }, h("div", { class: "oy-label" }, head, btn), img(q.q, "Sual " + q.n), sol);
    });
    root.replaceChildren(h("div", { class: "rfo-gate" }, h("h2", {}, "Nəticə"), h("p", {}, st.done ? st.done.qeyd : "Hələ bitirilməyib."),
      h("button", { type: "button", class: "btn ghost", on: { click: intro } }, "← Sınağın səhifəsi")), ...rows);
  }

  (async () => {
    document.getElementById("ra-src").textContent = "";
    if (!window.Skilly) { root.replaceChildren(h("p", {}, "Skilly yüklənmədi.")); return; }
    await Skilly.ready;
    S = await Skilly.gizli("rfo-arxiv-" + id).catch(() => null);
    if (!S) { root.replaceChildren(h("div", { class: "rfo-gate" }, h("h2", {}, "🔒 Bu sınaq yalnız hesabla açılır"), h("p", {}, "Sol paneldə Google ilə daxil ol (Fikrətin və ya atanın hesabı)."))); return; }
    document.getElementById("ra-title").textContent = S.ad;
    document.title = "RFO " + S.ad + " · Skilly";
    document.getElementById("ra-src").textContent = "Mənbə: " + S.menbe + ". Bu material yalnız Skilly-nin iki hesabı üçündür.";
    st = get(KEY, { start: 0, ans: {}, done: null });
    if (st.start && !st.done && left() <= 0) finish(true);
    else if (st.start && !st.done && !viewer()) run();
    else intro();
  })();
})();
