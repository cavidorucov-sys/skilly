// Bucaqlar, paralel və perpendikulyar düz xətlər — mastery game levels and the final test.
// Every generator returns a new problem with random numbers: {text, svg?, answer|choices+correct, show, solution}.
(function () {
  const { h } = Oyun;
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = a => a[rnd(0, a.length - 1)];
  const range = (a, b, s = 1) => { const r = []; for (let x = a; x <= b; x += s) r.push(x); return r; };
  const shuffle = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = rnd(0, i); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const rad = d => d * Math.PI / 180;
  const NS = "http://www.w3.org/2000/svg";
  const sv = (tag, attrs, text) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (text != null) e.textContent = text; return e; };
  const deg = { unit: "°", tol: 0.01 };
  const S = n => n < 0 ? "−" + (-n) : String(n);
  // "3x + 15", "x − 20", "2x"
  const lx = (p, q) => (p === 1 ? "" : p) + "x" + (q ? (q < 0 ? " − " + (-q) : " + " + q) : "");
  const steps = (task, list) => h("div", {}, h("p", {}, task), h("ol", { class: "oy-steps" }, ...list.map(s => h("li", {}, s))));
  const SEHV = ["1-ci addım", "2-ci addım", "3-cü addım"];
  const NOT90 = [...range(25, 80, 5), ...range(100, 155, 5)];
  const PARTH = [...range(40, 80, 5), ...range(100, 140, 5)]; // angles readable in the a ∥ b figure
  // perpendicular and oblique lines (BSİ-3 list, 5 Dec 2026): whole-number triples h² + p² = m² (h — perpendicular,
  // p — projection, m — oblique line); MAIL2: two obliques from one point (same h), projections p1 < p2
  const gcd = (a, b) => b ? gcd(b, a % b) : a;
  const TRI = [];
  for (let hh = 3; hh <= 40; hh++) for (let pp = 2; pp <= 60; pp++) { const m = Math.round(Math.hypot(hh, pp)); if (m * m === hh * hh + pp * pp) TRI.push([hh, pp, m]); }
  const MAIL2 = [];
  TRI.forEach(([h1, p1, m1]) => TRI.forEach(([h2, p2, m2]) => { if (h1 === h2 && p1 < p2 && m2 <= 70) MAIL2.push([h1, p1, m1, p2, m2]); }));
  const kk = r => r === 1 ? "k" : r + "k";
  const nC2 = n => n * (n - 1) / 2;

  // ---- figure: points in math coordinates (y up); random quarter-turn rotation and mirror
  // o: { poly?, segs:[[p,q,"ink"|"acc"|"dash"]], names:[...], place:{k:[[p,q..], ±1]}, right:[[v,p,q]], arcs:[[v,p,q,text,R,count,noArc]] }
  const INK = "#17171a", ACC = "#534ab7";
  function figure(P, o) {
    const W = 280, H = 200, pad = 30;
    const r = pick(o.rot || [0, 90, 180, 270]) * Math.PI / 180, flip = Math.random() < .5 ? -1 : 1;
    const Q = {};
    for (const k in P) { const x = P[k][0] * flip, y = P[k][1]; Q[k] = [x * Math.cos(r) - y * Math.sin(r), -(x * Math.sin(r) + y * Math.cos(r))]; }
    const xs = Object.values(Q).map(p => p[0]), ys = Object.values(Q).map(p => p[1]);
    const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    const s = Math.min((W - 2 * pad) / ((x1 - x0) || 1), (H - 2 * pad) / ((y1 - y0) || 1));
    const ox = (W - s * (x1 - x0)) / 2 - s * x0, oy = (H - s * (y1 - y0)) / 2 - s * y0;
    for (const k in Q) Q[k] = [ox + s * Q[k][0], oy + s * Q[k][1]];
    const g = sv("svg", { viewBox: `0 0 ${W} ${H}`, class: "oy-svg", role: "img", "aria-label": o.aria || "Şəkil" });
    const ctr = o.center || o.poly || o.names || Object.keys(Q);
    const cen = [0, 1].map(i => ctr.reduce((t, k) => t + Q[k][i], 0) / ctr.length);
    const unit = v => { const L = Math.hypot(...v) || 1; return [v[0] / L, v[1] / L]; };
    if (o.poly) g.append(sv("polygon", { points: o.poly.map(k => Q[k].join(",")).join(" "), fill: "#eeedfe", stroke: INK, "stroke-width": 2, "stroke-linejoin": "round" }));
    for (const [p, q, st] of o.segs || []) {
      const a = { x1: Q[p][0], y1: Q[p][1], x2: Q[q][0], y2: Q[q][1], stroke: st === "acc" ? ACC : INK, "stroke-width": st === "dash" ? 1.5 : 2, "stroke-linecap": "round" };
      if (st === "dash") a["stroke-dasharray"] = "5 4";
      g.append(sv("line", a));
    }
    for (const [v, p, q] of o.right || []) {
      const u = k => { const d = unit([Q[k][0] - Q[v][0], Q[k][1] - Q[v][1]]); return [d[0] * 9, d[1] * 9]; };
      const a = u(p), b = u(q), V = Q[v];
      g.append(sv("path", { d: `M${V[0] + a[0]} ${V[1] + a[1]}L${V[0] + a[0] + b[0]} ${V[1] + a[1] + b[1]}L${V[0] + b[0]} ${V[1] + b[1]}`, fill: "none", stroke: INK, "stroke-width": 1.3 }));
    }
    for (const [v, p, q, t, rr, cnt, noArc] of o.arcs || []) {
      const V = Q[v], R = rr || 18, ang = k => Math.atan2(Q[k][1] - V[1], Q[k][0] - V[0]);
      let t1 = ang(p), t2 = ang(q); if (Math.abs(t2 - t1) > Math.PI) t2 += t2 < t1 ? 2 * Math.PI : -2 * Math.PI;
      if (!noArc) for (let j = 0; j < (cnt || 1); j++) {
        const RR = R + 4 * j, pts = Array.from({ length: 13 }, (_, i) => { const t = t1 + (t2 - t1) * i / 12; return (V[0] + RR * Math.cos(t)).toFixed(1) + " " + (V[1] + RR * Math.sin(t)).toFixed(1); });
        g.append(sv("path", { d: "M" + pts.join("L"), fill: "none", stroke: ACC, "stroke-width": 2 }));
      }
      if (t) { const tm = (t1 + t2) / 2, d = noArc ? R : R + 4 * ((cnt || 1) - 1) + 15 + Math.max(0, 50 - Math.abs(t2 - t1) * 180 / Math.PI) * .5; g.append(sv("text", { x: V[0] + d * Math.cos(tm), y: V[1] + d * Math.sin(tm) + 4, "text-anchor": "middle", class: "oy-lbl", style: "fill:" + ACC + ";font-size:12px" + (o.halo ? ";paint-order:stroke;stroke:#fff;stroke-width:4px;stroke-linejoin:round" : "") }, t)); }
    }
    for (const k of o.names || []) {
      let d = [Q[k][0] - cen[0], Q[k][1] - cen[1]];
      const pl = (o.place || {})[k];
      if (pl) { d = [0, 0]; for (const p of pl[0]) { const u = unit([Q[p][0] - Q[k][0], Q[p][1] - Q[k][1]]); d[0] += u[0] * pl[1]; d[1] += u[1] * pl[1]; } }
      if (Math.hypot(...d) < 1e-6) d = [1, -1];
      d = unit(d);
      g.append(sv("text", { x: Q[k][0] + d[0] * 14, y: Q[k][1] + d[1] * 14 + 5, "text-anchor": "middle", class: "oy-lbl", style: "fill:#5f5e5a;font-style:italic" }, k));
    }
    return g;
  }

  // two lines AC and BD crossing at O, ∠AOB = al
  const crossP = al => ({ O: [0, 0], A: [-1, 0], C: [1, 0], B: [-Math.cos(rad(al)), Math.sin(rad(al))], D: [Math.cos(rad(al)), -Math.sin(rad(al))] });

  // ---- a ∥ b cut by c: angles 1–4 at a, 5–8 at b; ∠2 = th (between c going "up" and a going "right")
  // 1 upper-left, 2 upper-right, 3 lower-left, 4 lower-right (same at b)
  const angV = (n, th) => [2, 3, 6, 7].includes(n) ? th : 180 - th;
  function parFig(th, hl, aria) {
    const H = 1.4, c = Math.cos(rad(th)), s = Math.sin(rad(th)), k = .6, bx = -H * c / s;
    const xl = Math.min(0, bx) - 1.4, xr = Math.max(0, bx) + 1.4;
    const P = { T: [0, 0], B: [bx, -H], a0: [xl, 0], a: [xr, 0], b0: [xl, -H], b: [xr, -H], c: [1.0 * c, 1.0 * s], c0: [bx - 1.0 * c, -H - 1.0 * s],
      Tr: [k, 0], Tl: [-k, 0], Tu: [k * c, k * s], Td: [-k * c, -k * s], Br: [bx + k, -H], Bl: [bx - k, -H], Bu: [bx + k * c, -H + k * s], Bd: [bx - k * c, -H - k * s] };
    const POS = { 1: ["T", "Tl", "Tu"], 2: ["T", "Tu", "Tr"], 3: ["T", "Tl", "Td"], 4: ["T", "Td", "Tr"], 5: ["B", "Bl", "Bu"], 6: ["B", "Bu", "Br"], 7: ["B", "Bl", "Bd"], 8: ["B", "Bd", "Br"] };
    const arcs = [];
    for (let n = 1; n <= 8; n++) { arcs.push([...POS[n], String(n), 21, 1, true]); if (hl.includes(n)) arcs.push([...POS[n], "", 9]); }
    return figure(P, { segs: [["a0", "a"], ["b0", "b"], ["c0", "c"]], names: ["a", "b", "c"], center: ["T", "B"], arcs, aria: aria || "a və b paralel düz xətləri c kəsəni ilə; bucaqlar 1-dən 8-ə qədər nömrələnib" });
  }
  const PAIRS = [[1, 4, "q"], [2, 3, "q"], [5, 8, "q"], [6, 7, "q"], [1, 2, "k"], [1, 3, "k"], [2, 4, "k"], [3, 4, "k"], [5, 6, "k"], [5, 7, "k"], [6, 8, "k"], [7, 8, "k"],
    [1, 5, "u"], [2, 6, "u"], [3, 7, "u"], [4, 8, "u"], [3, 6, "dc"], [4, 5, "dc"], [1, 8, "xc"], [2, 7, "xc"], [3, 5, "db"], [4, 6, "db"], [1, 7, "xb"], [2, 8, "xb"]];
  const CROSS = PAIRS.filter(p => !["q", "k"].includes(p[2]));
  const TYPE = { q: ["qarşılıqlı", true], k: ["qonşu", false], u: ["uyğun", true], dc: ["daxili çarpaz", true], xc: ["xarici çarpaz", true], db: ["daxili birtərəfli", false], xb: ["xarici birtərəfli", false] };
  const why = (t, i, j) => { const [nm, eq] = TYPE[t], par = ["q", "k"].includes(t) ? "" : " (a ∥ b)";
    return eq ? `∠${i} və ∠${j} ${nm} bucaqlardır${par} — bərabərdir.` : `∠${i} və ∠${j} ${nm} bucaqlardır${par} — cəmi 180°.`; };

  // zigzag: a ∥ b, M between them; ∠(a, AM) = al, ∠(b, BM) = be → ∠AMB = al + be
  function zigFig(al, be, labA, labB, labM) {
    const my = (rnd(-3, 3)) / 10, t = (1 - my) / Math.sin(rad(al)), s = (my + 1) / Math.sin(rad(be));
    const A = [-t * Math.cos(rad(al)), 1], B = [-s * Math.cos(rad(be)), -1];
    const xl = Math.min(A[0], B[0]) - .7, xr = Math.max(A[0], B[0], 0) + 1.3;
    const P = { M: [0, my], A, B, A1: [A[0] + 1, 1], B1: [B[0] + 1, -1], a0: [xl, 1], a: [xr, 1], b0: [xl, -1], b: [xr, -1] };
    return figure(P, { segs: [["a0", "a"], ["b0", "b"], ["A", "M", "acc"], ["M", "B", "acc"]], names: ["A", "B", "M", "a", "b"], center: ["A", "B", "M"],
      place: { M: [["A", "B"], -1], A: [["M", "A1"], -1], B: [["M", "B1"], -1] },
      arcs: [["A", "A1", "M", labA], ["B", "B1", "M", labB], ["M", "A", "B", labM, 16]], rot: [0, 180], aria: "a ∥ b, M nöqtəsi onların arasında, AMB sınıq xətti" });
  }

  const levels = [
    { id: "qonsu", ad: "Qonşu və qarşılıqlı bucaqlar", izah: "Qonşu bucaqların cəmi 180°. Qarşılıqlı bucaqlar bərabərdir. Perpendikulyar düz xətlər arasındakı bucaq 90°-dir. Mail² = perpendikulyar² + proyeksiya².",
      gen() {
        const kind = pick(["bir", "bir", "nisbet", "ferq", "kat", "cem", "uc", "perp", "perp", "mail", "mail2", "mailber"]), big = Math.random() < .5, W = big ? "böyüyünü" : "kiçiyini";
        // perpendicular and oblique lines, projections (BSİ-3 list, 5 Dec 2026)
        if (kind === "mail") {
          const [hh, p, m] = pick(TRI), ask = pick(["m", "h", "p"]);
          if (ask === "m") return { text: `A nöqtəsindən a düz xəttinə AH perpendikulyarı və AB maili çəkilib. AH = ${hh}, HB = ${p} (AB mailinin proyeksiyası). AB mailinin uzunluğunu tap.`, answer: m, show: String(m), tol: 0.01,
            solution: `AHB üçbucağında ∠H = 90°, mail — hipotenuzdur: AB² = AH² + HB² = ${hh * hh} + ${p * p} = ${m * m} → AB = ${m}.` };
          if (ask === "h") return { text: `A nöqtəsindən a düz xəttinə AB maili çəkilib, AB = ${m}. Bu mailin proyeksiyası HB = ${p}. A nöqtəsindən a düz xəttinə qədər məsafəni tap.`, answer: hh, show: String(hh), tol: 0.01,
            solution: `Məsafə — AH perpendikulyarıdır. AH² = AB² − HB² = ${m * m} − ${p * p} = ${hh * hh} → AH = ${hh}.` };
          return { text: `A nöqtəsindən a düz xəttinə AH perpendikulyarı və AB maili çəkilib. AH = ${hh}, AB = ${m}. AB mailinin proyeksiyasını tap.`, answer: p, show: String(p), tol: 0.01,
            solution: `Proyeksiya — HB parçasıdır. HB² = AB² − AH² = ${m * m} − ${hh * hh} = ${p * p} → HB = ${p}.` };
        }
        if (kind === "mail2") {
          const [hh, p1, m1, p2, m2] = pick(MAIL2), g = gcd(p1, p2), r1 = p1 / g, r2 = p2 / g, ask = pick(["h", "p1", "p2"]);
          const sol = `Böyük mailin proyeksiyası böyükdür: proyeksiyalar ${kk(r1)} və ${kk(r2)}. AH ortaqdır: ${m1}² − (${kk(r1)})² = ${m2}² − (${kk(r2)})² → ${r2 * r2 - r1 * r1}k² = ${m2 * m2 - m1 * m1} → k² = ${g * g}, k = ${g}. Proyeksiyalar ${p1} və ${p2}.`;
          const lead = `A nöqtəsindən a düz xəttinə uzunluqları ${m1} və ${m2} olan iki mail çəkilib. Onların proyeksiyalarının nisbəti ${r1} : ${r2} kimidir.`;
          if (ask === "h") return { text: lead + ` A nöqtəsindən a düz xəttinə qədər məsafəni tap.`, answer: hh, show: String(hh), tol: 0.01, solution: sol + ` AH² = ${m1}² − ${p1}² = ${hh * hh} → AH = ${hh}.` };
          const v = ask === "p1" ? p1 : p2;
          return { text: lead + ` ${ask === "p1" ? "Kiçik" : "Böyük"} mailin proyeksiyasını tap.`, answer: v, show: String(v), tol: 0.01, solution: sol };
        }
        if (kind === "mailber") {
          const [hh, p, m] = pick(TRI), ask = pick(["m", "h"]);
          const lead = `AB və AC — A nöqtəsindən a düz xəttinə çəkilmiş bərabər maillərdir, AH — perpendikulyar; B və C nöqtələri H-ın müxtəlif tərəflərindədir. BC = ${2 * p}, `;
          const sol = `Bərabər maillərin proyeksiyaları bərabərdir: HB = HC = ${2 * p} : 2 = ${p}. `;
          if (ask === "m") return { text: lead + `AH = ${hh}. AB-nin uzunluğunu tap.`, answer: m, show: String(m), tol: 0.01, solution: sol + `AB² = AH² + HB² = ${hh * hh} + ${p * p} = ${m * m} → AB = ${m}.` };
          return { text: lead + `AB = ${m}. A nöqtəsindən a düz xəttinə qədər məsafəni tap.`, answer: hh, show: String(hh), tol: 0.01, solution: sol + `AH² = AB² − HB² = ${m * m} − ${p * p} = ${hh * hh} → AH = ${hh}.` };
        }
        if (kind === "bir") {
          const al = pick(NOT90), ask = pick(["BOC", "COD", "DOA"]), ans = ask === "COD" ? al : 180 - al;
          const arc = { BOC: ["O", "B", "C"], COD: ["O", "C", "D"], DOA: ["O", "D", "A"] }[ask];
          return { text: `AC və BD düz xətləri O nöqtəsində kəsişir, ∠AOB = ${al}°. ∠${ask} neçə dərəcədir?`,
            svg: figure(crossP(al), { segs: [["A", "C"], ["B", "D"]], names: ["A", "B", "C", "D", "O"], place: { O: [["A", "D"], 1] }, arcs: [["O", "A", "B", al + "°"], [...arc, "?", 22]] }),
            answer: ans, show: ans + "°", ...deg,
            solution: ask === "COD" ? `∠COD və ∠AOB qarşılıqlı bucaqlardır — bərabərdir: ∠COD = ${al}°.` : `∠${ask} və ∠AOB qonşu bucaqlardır — cəmi 180°: ∠${ask} = 180° − ${al}° = ${ans}°.` };
        }
        if (kind === "nisbet") {
          const [k, m] = pick([[1, 2], [1, 3], [1, 4], [1, 5], [2, 3], [4, 5], [1, 8], [2, 7], [3, 7], [5, 7], [7, 11], [4, 11], [1, 9], [3, 5], [5, 13]]), u = 180 / (k + m), ans = big ? m * u : k * u;
          return { text: `Qonşu bucaqların nisbəti ${k} : ${m} kimidir. Bu bucaqlardan ${W} tap.`, answer: ans, show: ans + "°", ...deg,
            solution: `Qonşu bucaqların cəmi 180°. Bir hissə = 180° : ${k + m} = ${u}°. Bucaqlar ${k * u}° və ${m * u}°.` };
        }
        if (kind === "ferq") {
          const d = pick(range(10, 140, 10)), sm = (180 - d) / 2, ans = big ? sm + d : sm;
          return { text: `Qonşu bucaqlardan biri digərindən ${d}° böyükdür. Bu bucaqlardan ${W} tap.`, answer: ans, show: ans + "°", ...deg,
            solution: `x + (x + ${d}°) = 180° → 2x = ${180 - d}° → x = ${sm}°. Bucaqlar ${sm}° və ${sm + d}°.` };
        }
        if (kind === "kat") {
          const k = pick([2, 3, 4, 5, 8, 9, 11, 14, 17]), u = 180 / (k + 1), ans = big ? k * u : u;
          return { text: `Qonşu bucaqlardan biri digərindən ${k} dəfə böyükdür. Bu bucaqlardan ${W} tap.`, answer: ans, show: ans + "°", ...deg,
            solution: `x + ${k}x = 180° → ${k + 1}x = 180° → x = ${u}°. Bucaqlar ${u}° və ${k * u}°.` };
        }
        if (kind === "cem") {
          const x = pick(NOT90), Sm = 2 * x, ans = big ? Math.max(x, 180 - x) : Math.min(x, 180 - x);
          return { text: `İki düz xətt kəsişəndə dörd bucaq alındı. Onlardan ikisinin cəmi ${Sm}°-dir. Bu dörd bucaqdan ${W} tap.`, answer: ans, show: ans + "°", ...deg,
            solution: `Qonşu bucaqların cəmi 180° olardı, burada ${Sm}°. Deməli, bunlar qarşılıqlı bucaqlardır və bərabərdir: hər biri ${Sm}° : 2 = ${x}°. Qalan iki bucaq 180° − ${x}° = ${180 - x}°.` };
        }
        if (kind === "uc") {
          const y = pick(NOT90), Sm = 360 - y;
          return { text: `İki düz xətt kəsişəndə alınan dörd bucaqdan üçünün cəmi ${Sm}°-dir. Dördüncü bucağı tap.`, answer: y, show: y + "°", ...deg,
            solution: `Dörd bucağın cəmi 360°-dir (iki cüt qonşu bucaq: 180° + 180°). Dördüncü bucaq = 360° − ${Sm}° = ${y}°.` };
        }
        const x = pick(range(100, 160, 5)), ask = pick(["COD", "DOB"]), ans = ask === "COD" ? x - 90 : 180 - x;
        const P = { O: [0, 0], A: [-1, 0], B: [1, 0], C: [0, 1], D: [-Math.cos(rad(x)), Math.sin(rad(x))] };
        return { text: `O nöqtəsi AB düz xəttinin üzərindədir, OC ⊥ AB. OD şüası C və B arasından keçir, ∠AOD = ${x}°. ∠${ask} neçə dərəcədir?`,
          svg: figure(P, { segs: [["A", "B"], ["O", "C"], ["O", "D", "acc"]], names: ["A", "B", "C", "D", "O"], place: { O: [["C"], -1] }, right: [["O", "A", "C"]], arcs: [ask === "COD" ? ["O", "C", "D", "?", 26] : ["O", "D", "B", "?", 26]] }),
          answer: ans, show: ans + "°", ...deg,
          solution: ask === "COD" ? `∠AOC = 90° (OC ⊥ AB). ∠AOD = ∠AOC + ∠COD → ∠COD = ${x}° − 90° = ${ans}°.` : `∠AOD və ∠DOB qonşu bucaqlardır: ∠DOB = 180° − ${x}° = ${ans}°.` };
      } },

    { id: "tenbolen", ad: "Bucağın tənböləni", izah: "Tənbölən bucağı iki bərabər hissəyə bölür. Çox vaxt qonşu bucaqla birlikdə işlənir. Aksiom: iki nöqtədən yalnız bir düz xətt keçir. Qurma: yalnız pərgar və bölgüsüz xətkeş.",
      gen() {
        const kind = pick(["uzanti", "qonsu", "qonsu", "ic", "teref", "aksiom", "qurma"]);
        // planimetry axioms and compass-and-straightedge constructions (BSİ-3 list, 5 Dec 2026)
        if (kind === "aksiom") {
          const n = rnd(4, 15), R = nC2(n), sub = pick(["xett", "kes", "geri", "parca", "sua"]);
          if (sub === "xett") return { text: `Müstəvidə ${n} nöqtə qeyd olunub, onların heç üçü bir düz xətt üzərində deyil. Hər iki nöqtədən düz xətt çəkilir. Neçə düz xətt alınar?`, answer: R, show: String(R), tol: 0.01,
            solution: `İki nöqtədən yalnız bir düz xətt keçir (aksiom). Hər nöqtə qalan ${n - 1} nöqtə ilə birləşir: ${n} · ${n - 1} = ${n * (n - 1)}. Hər düz xətt iki dəfə sayılıb: ${n * (n - 1)} : 2 = ${R}.` };
          if (sub === "kes") return { text: `Müstəvidə ${n} düz xətt çəkilib: heç ikisi paralel deyil, heç üçü bir nöqtədən keçmir. Neçə kəsişmə nöqtəsi var?`, answer: R, show: String(R), tol: 0.01,
            solution: `İki düz xətt yalnız bir nöqtədə kəsişir. Burada hər cüt kəsişir və nöqtələr üst-üstə düşmür, ona görə nöqtələr cütlər qədərdir: ${n} · ${n - 1} : 2 = ${R}.` };
          if (sub === "geri") return { text: `Müstəvidə bir neçə nöqtə qeyd olunub, onların heç üçü bir düz xətt üzərində deyil. Hər iki nöqtədən düz xətt çəkiləndə ${R} düz xətt alındı. Neçə nöqtə qeyd olunmuşdu?`, answer: n, show: String(n), tol: 0.01,
            solution: `n nöqtədən n(n − 1)/2 düz xətt keçir: n(n − 1)/2 = ${R} → n(n − 1) = ${2 * R} = ${n} · ${n - 1} → n = ${n}.` };
          if (sub === "parca") return { text: `Düz xətt üzərində ${n} nöqtə qeyd olunub. Ucları bu nöqtələrdə olan neçə parça var?`, answer: R, show: String(R), tol: 0.01,
            solution: `Hər parça iki nöqtə ilə təyin olunur. Hər nöqtə qalan ${n - 1} nöqtə ilə parça əmələ gətirir: ${n} · ${n - 1} = ${n * (n - 1)}, hər parça iki dəfə sayılıb: ${n * (n - 1)} : 2 = ${R}.` };
          return { text: `Düz xətt üzərində ${n} nöqtə qeyd olunub. Bu düz xətt üzərində yatan və başlanğıcı bu nöqtələrdən birində olan neçə şüa var?`, answer: 2 * n, show: String(2 * n), tol: 0.01,
            solution: `Düz xəttin üzərindəki nöqtə onu iki şüaya ayırır (aksiom). Hər nöqtədən iki şüa çıxır: ${n} · 2 = ${2 * n}.` };
        }
        if (kind === "qurma") {
          if (Math.random() < .5) {
            const [b, how] = pick([[60, "bərabərtərəfli üçbucağın bucağı kimi"], [90, "perpendikulyar çəkməklə"], [180, "açıq bucaq — düz xətt üzərində"]]), k = b === 180 ? rnd(2, 4) : rnd(1, 3), R = b / 2 ** k;
            const chain = Array.from({ length: k + 1 }, (_, i) => num(b / 2 ** i) + "°").join(" → ");
            return { text: `Pərgar və xətkeşlə ${b}° bucaq qurulub (${how}). Sonra tənböləni ardıcıl ${k} dəfə qururuq: hər dəfə son alınan bucağın tənbölənini. Sonda alınan bucaq neçə dərəcədir?`, answer: R, show: num(R) + "°", ...deg,
              solution: `Hər tənbölən bucağı yarıya bölür: ${chain}.` };
          }
          const want = pick([0, 0, 1, 2]); // 0 — olar, 1 — a + b < c, 2 — a + b = c
          let a, b, c; do { a = rnd(2, 12); b = rnd(a, 14); c = rnd(b, 26); } while ((a + b > c ? 0 : a + b < c ? 1 : 2) !== want);
          const ch = ["Bəli, olar", "Xeyr: kiçik iki tərəfin cəmi böyük tərəfdən kiçikdir, qövslər kəsişmir", "Xeyr: kiçik iki tərəfin cəmi böyük tərəfə bərabərdir, qövslər parçanın üzərində toxunur"];
          return { text: `Tərəfləri ${a} sm, ${b} sm və ${c} sm olan üçbucağı pərgar və xətkeşlə qurmaq olarmı?`, choices: ch, correct: want, show: ch[want],
            solution: `${c} sm-lik parçanın uclarından ${a} sm və ${b} sm radiuslu qövslər çəkilir. ${a} + ${b} = ${a + b} ${[">", "<", "="][want]} ${c}: ` + ["qövslər kəsişir, üçüncü təpə var — qurmaq olar.", "qövslər kəsişmir — olmaz.", "qövslər parçanın üzərində toxunur, üçbucaq alınmır — olmaz."][want] };
        }
        if (kind === "uzanti") {
          const al = pick(range(30, 170, 4)), ans = 180 - al / 2;
          const P = { O: [0, 0], A: [1, 0], D: [-1, 0], B: [Math.cos(rad(al)), Math.sin(rad(al))], C: [Math.cos(rad(al / 2)), Math.sin(rad(al / 2))] };
          return { text: `∠AOB = ${al}°, OC — bu bucağın tənbölənidir. OD şüası OA şüasının uzantısıdır (A, O, D bir düz xətt üzərindədir). ∠COD neçə dərəcədir?`,
            svg: figure(P, { segs: [["D", "A"], ["O", "B"], ["O", "C", "acc"]], names: ["A", "B", "C", "D", "O"], place: { O: [["B"], -1] }, arcs: [["O", "A", "C", "", 16], ["O", "C", "B", "", 16], ["O", "C", "D", "?", 30]] }),
            answer: ans, show: ans + "°", ...deg,
            solution: `Tənbölən: ∠AOC = ${al}° : 2 = ${al / 2}°. ∠AOC və ∠COD qonşu bucaqlardır: ∠COD = 180° − ${al / 2}° = ${ans}°.` };
        }
        if (kind === "qonsu") {
          const al = pick(range(20, 160, 2).filter(v => v !== 90)), ask = pick(["AOM", "COM"]), half = (180 - al) / 2, ans = ask === "AOM" ? al + half : half;
          const P = { O: [0, 0], A: [-1, 0], B: [1, 0], C: [-Math.cos(rad(al)), Math.sin(rad(al))], M: [Math.cos(rad(half)), Math.sin(rad(half))] };
          return { text: `∠AOC və ∠COB qonşu bucaqlardır, ∠AOC = ${al}°. OM — ∠COB-nin tənbölənidir. ∠${ask} neçə dərəcədir?`,
            svg: figure(P, { segs: [["A", "B"], ["O", "C"], ["O", "M", "acc"]], names: ["A", "B", "C", "M", "O"], place: { O: [["C"], -1] }, arcs: [["O", "A", "C", al + "°", 14], ask === "AOM" ? ["O", "A", "M", "?", 34] : ["O", "C", "M", "?", 26]] }),
            answer: ans, show: ans + "°", ...deg,
            solution: `∠COB = 180° − ${al}° = ${180 - al}° (qonşu bucaqlar). Tənbölən: ∠COM = ${180 - al}° : 2 = ${half}°.` + (ask === "AOM" ? ` ∠AOM = ∠AOC + ∠COM = ${al}° + ${half}° = ${ans}°.` : "") };
        }
        if (kind === "ic") {
          const al = pick(range(60, 170, 2)), be = rnd(20, al - 20), ans = al / 2;
          const P = { O: [0, 0], A: [1, 0], C: [Math.cos(rad(be)), Math.sin(rad(be))], B: [Math.cos(rad(al)), Math.sin(rad(al))], M: [.8 * Math.cos(rad(be / 2)), .8 * Math.sin(rad(be / 2))], N: [.8 * Math.cos(rad((al + be) / 2)), .8 * Math.sin(rad((al + be) / 2))] };
          return { text: `OC şüası ∠AOB-nin daxilindən keçir. ∠AOB = ${al}°, ∠AOC = ${be}°. OM — ∠AOC-nin, ON — ∠COB-nin tənbölənidir. ∠MON neçə dərəcədir?`,
            svg: figure(P, { segs: [["O", "A"], ["O", "B"], ["O", "C"], ["O", "M", "acc"], ["O", "N", "acc"]], names: ["A", "B", "C", "M", "N", "O"], place: { O: [["C"], -1] }, arcs: [["O", "M", "N", "?", 20]] }),
            answer: ans, show: ans + "°", ...deg,
            solution: `∠COB = ${al}° − ${be}° = ${al - be}°. ∠MOC = ${be}° : 2 = ${be / 2}°, ∠CON = ${al - be}° : 2 = ${(al - be) / 2}°. ∠MON = ${be / 2}° + ${(al - be) / 2}° = ${ans}° — yəni ∠AOB-nin yarısı.` };
        }
        const x = pick(range(10, 85, 5)), ans = 180 - 2 * x;
        return { text: `Bucağın tənböləni onun tərəfi ilə ${x}° bucaq əmələ gətirir. Bu bucağa qonşu olan bucağı tap.`, answer: ans, show: ans + "°", ...deg,
          solution: `Tənbölən bucağı yarıya bölür: bucaq = 2 · ${x}° = ${2 * x}°. Qonşu bucaq = 180° − ${2 * x}° = ${ans}°.` };
      } },

    { id: "paralel", ad: "Paralel düz xətlər və kəsən", izah: "a ∥ b. Uyğun, daxili çarpaz, xarici çarpaz bucaqlar bərabərdir; daxili və xarici birtərəfli bucaqların cəmi 180°.",
      gen() {
        const th = pick(PARTH);
        if (Math.random() < .3) {
          const [i, j, t] = pick(CROSS), names = Object.keys(TYPE).filter(x => x !== t);
          const opts = shuffle([TYPE[t][0], ...shuffle(names).slice(0, 3).map(x => TYPE[x][0])]);
          return { text: `a ∥ b, c — kəsəndir. ∠${i} və ∠${j} necə bucaqlardır?`, svg: parFig(th, [i, j]), choices: opts, correct: opts.indexOf(TYPE[t][0]), show: TYPE[t][0],
            solution: `∠${i} və ∠${j} ${TYPE[t][0]} bucaqlardır. ` + { u: "Hər ikisi kəsənin eyni tərəfində və öz düz xəttinə nəzərən eyni vəziyyətdədir.", dc: "Hər ikisi a və b arasındadır, kəsənin müxtəlif tərəflərindədir.", xc: "Hər ikisi a və b-dən kənardadır, kəsənin müxtəlif tərəflərindədir.", db: "Hər ikisi a və b arasındadır, kəsənin eyni tərəfindədir.", xb: "Hər ikisi a və b-dən kənardadır, kəsənin eyni tərəfindədir." }[t] };
        }
        let [i, j, t] = pick(Math.random() < .75 ? CROSS : PAIRS); if (Math.random() < .5) [i, j] = [j, i];
        const vi = angV(i, th), vj = angV(j, th);
        return { text: `a ∥ b, c — kəsəndir. ∠${i} = ${vi}°. ∠${j} neçə dərəcədir?`, svg: parFig(th, [i, j]), answer: vj, show: vj + "°", ...deg,
          solution: why(t, i, j) + (TYPE[t][1] ? ` ∠${j} = ${vj}°.` : ` ∠${j} = 180° − ${vi}° = ${vj}°.`) };
      } },

    { id: "tenlik", ad: "Paralellik və tənlik", izah: "Bucaqlar x ilə verilir. Bərabər bucaqlar → bərabərlik; birtərəfli və ya qonşu → cəmi 180°. Tənliyi qur və həll et.",
      gen() {
        const kind = pick(["alg", "alg", "elamet", "nisbet", "ferq", "cem"]);
        if (kind === "alg" || kind === "elamet") {
          let x, p, q, r, s, i, j, t, th;
          do {
            th = pick(PARTH); [i, j, t] = pick(CROSS); x = rnd(4, 30); p = rnd(1, 5); r = rnd(1, 5);
            q = angV(i, th) - p * x; s = angV(j, th) - r * x;
          } while (p === r || Math.abs(q) > 120 || Math.abs(s) > 120 || q === 0 && s === 0);
          const eq = TYPE[t][1], vi = angV(i, th), vj = angV(j, th);
          const eqn = eq ? `${lx(p, q)} = ${lx(r, s)}` : `(${lx(p, q)}) + (${lx(r, s)}) = 180`;
          const cx = c => c === 1 ? "" : c === -1 ? "−" : S(c);
  const solveX = (c, rhs, x) => (c === 1 ? "" : `${cx(c)}x = ${S(rhs)} → `) + `x = ${x}`;
          const solve = eq ? `${cx(p - r)}x = ${S(s - q)} → x = ${x}` : `${cx(p + r)}x = ${S(180 - q - s)} → x = ${x}`;
          if (kind === "elamet") return { text: `a və b düz xətlərini c kəsəni kəsir. ∠${i} = (${lx(p, q)})°, ∠${j} = (${lx(r, s)})°. x-in hansı qiymətində a ∥ b olar?`, svg: parFig(th, [i, j]), answer: x, show: String(x), tol: 0.01,
            solution: `∠${i} və ∠${j} ${TYPE[t][0]} bucaqlardır. Paralellik əlaməti: onlar ${eq ? "bərabər olmalıdır" : "180°-yə tamamlamalıdır"}. ${eqn} → ${solve}.` };
          return { text: `a ∥ b, c — kəsəndir. ∠${i} = (${lx(p, q)})°, ∠${j} = (${lx(r, s)})°. ∠${i} neçə dərəcədir?`, svg: parFig(th, [i, j]), answer: vi, show: vi + "°", ...deg,
            solution: why(t, i, j) + ` ${eqn} → ${solve}. ∠${i} = ${p === 1 ? "" : p + " · "}${x}${q ? (q < 0 ? " − " + (-q) : " + " + q) : ""} = ${vi}°.` + ` (Yoxla: ∠${j} = ${vj}°.)` };
        }
        const big = Math.random() < .5, W = big ? "böyüyünü" : "kiçiyini";
        if (kind === "nisbet") {
          const [k, m] = pick([[1, 2], [1, 3], [1, 4], [1, 5], [2, 3], [4, 5], [2, 7], [3, 7], [5, 7], [4, 11], [1, 9], [3, 5], [7, 13]]), u = 180 / (k + m), ans = big ? m * u : k * u;
          return { text: `İki paralel düz xətti kəsən kəsir. Daxili birtərəfli bucaqların nisbəti ${k} : ${m} kimidir. Bu bucaqlardan ${W} tap.`, answer: ans, show: ans + "°", ...deg,
            solution: `Daxili birtərəfli bucaqların cəmi 180°. Bir hissə = 180° : ${k + m} = ${u}°. Bucaqlar ${k * u}° və ${m * u}°.` };
        }
        if (kind === "ferq") {
          const d = pick(range(10, 140, 10)), sm = (180 - d) / 2, ans = big ? sm + d : sm;
          return { text: `İki paralel düz xətti kəsən kəsir. Xarici birtərəfli bucaqlardan biri digərindən ${d}° böyükdür. Bu bucaqlardan ${W} tap.`, answer: ans, show: ans + "°", ...deg,
            solution: `Xarici birtərəfli bucaqların cəmi 180°: x + (x + ${d}°) = 180° → x = ${sm}°. Bucaqlar ${sm}° və ${sm + d}°.` };
        }
        const x = pick(NOT90), Sm = 2 * x, ans = Math.max(x, 180 - x);
        return { text: `İki paralel düz xətti kəsən kəsir. Daxili çarpaz bucaqların cəmi ${Sm}°-dir. Alınan səkkiz bucaqdan ən böyüyünü tap.`, answer: ans, show: ans + "°", ...deg,
          solution: `Daxili çarpaz bucaqlar bərabərdir: hər biri ${Sm}° : 2 = ${x}°. Səkkiz bucağın hamısı ya ${x}°, ya da 180° − ${x}° = ${180 - x}°-dir. Ən böyüyü ${ans}°.` };
      } },

    { id: "cem", ad: "Bucaqların cəmi", izah: "Paralel xətlər arasındakı sınıq xətt: M-dən paralel xətt çək. Nöqtə ətrafındakı bucaqların cəmi 360°. Tərəfləri paralel bucaqlar ya bərabərdir, ya cəmi 180°.",
      gen() {
        const kind = pick(["zig", "zig", "zigb", "noqte", "teref", "teref"]);
        if (kind === "zig") {
          const al = pick(range(20, 75, 5)), be = pick(range(20, 75, 5)), ans = al + be;
          return { text: `a ∥ b. M nöqtəsi a və b arasındadır, A ∈ a, B ∈ b. AM ilə a düz xətti arasında bucaq ${al}°, BM ilə b arasında bucaq ${be}° (şəkildəki kimi). ∠AMB neçə dərəcədir?`,
            svg: zigFig(al, be, al + "°", be + "°", "?"), answer: ans, show: ans + "°", ...deg,
            solution: `M-dən a-ya paralel düz xətt çək — o, b-yə də paraleldir. ∠AMB onu iki hissəyə bölür: daxili çarpaz bucaqlara görə hissələr ${al}° və ${be}°. ∠AMB = ${al}° + ${be}° = ${ans}°.` };
        }
        if (kind === "zigb") {
          const al = pick(range(20, 75, 5)), be = pick(range(20, 75, 5)), m = al + be;
          return { text: `a ∥ b. M nöqtəsi a və b arasındadır, A ∈ a, B ∈ b. ∠AMB = ${m}°, AM ilə a arasında bucaq ${al}° (şəkildəki kimi). BM ilə b arasındakı bucağı tap.`,
            svg: zigFig(al, be, al + "°", "?", m + "°"), answer: be, show: be + "°", ...deg,
            solution: `M-dən a-ya paralel düz xətt çəksək, ∠AMB = (AM ilə a arasındakı bucaq) + (BM ilə b arasındakı bucaq). ${m}° − ${al}° = ${be}°.` };
        }
        if (kind === "noqte") {
          let k, m, n; do { [k, m, n] = [rnd(1, 9), rnd(1, 9), rnd(1, 9)]; } while (360 % (k + m + n) || k === m || m === n || k === n);
          const u = 360 / (k + m + n), mx = Math.max(k, m, n) * u;
          return { text: `Bir nöqtədən çıxan üç şüa müstəvini üç bucağa bölür. Bu bucaqlar ${k} : ${m} : ${n} nisbətindədir. Ən böyük bucağı tap.`, answer: mx, show: mx + "°", ...deg,
            solution: `Nöqtə ətrafındakı bucaqların cəmi 360°. Bir hissə = 360° : ${k + m + n} = ${u}°. Bucaqlar ${k * u}°, ${m * u}°, ${n * u}°. Ən böyüyü ${mx}°.` };
        }
        const par = pick(["paralel", "perpendikulyar"]), parD = par === "paralel" ? "paraleldir" : "perpendikulyardır";
        if (Math.random() < .5) {
          const al = pick(range(20, 85, 5)), ans = 180 - al;
          return { text: `∠A və ∠B-nin uyğun tərəfləri ${parD}. ∠A = ${al}°, ∠B isə kor bucaqdır. ∠B neçə dərəcədir?`, answer: ans, show: ans + "°", ...deg,
            solution: `Uyğun tərəfləri ${par} olan bucaqlar ya bərabərdir, ya da cəmi 180°-dir. ∠B kordur, iti ∠A-ya bərabər ola bilməz. ∠B = 180° − ${al}° = ${ans}°.` };
        }
        const k = pick([2, 3, 4, 5, 8, 9, 11]), u = 180 / (k + 1), big = Math.random() < .5, ans = big ? k * u : u;
        return { text: `İki bucağın uyğun tərəfləri ${parD}. Bu bucaqlardan biri o birindən ${k} dəfə böyükdür. ${big ? "Böyük" : "Kiçik"} bucağı tap.`, answer: ans, show: ans + "°", ...deg,
          solution: `Uyğun tərəfləri ${par} olan bucaqlar ya bərabərdir, ya da cəmi 180°. Bərabər deyillər, deməli x + ${k}x = 180° → x = ${u}°. Bucaqlar ${u}° və ${k * u}°.` };
      } },

    { id: "heyat", ad: "Həyatdan", izah: "Saat əqrəbləri, güzgü, yollar — hamısı bucaqlardır. Dəqiqə əqrəbi dəqiqədə 6°, saat əqrəbi dəqiqədə 0,5° dönür.",
      gen() {
        const t = pick(["saat", "saat", "saat", "guzgu", "yol", "deqiqe"]);
        if (t === "saat") {
          const hh = rnd(1, 11), mm = 2 * rnd(0, 29), mA = 6 * mm, hA = 30 * hh + mm / 2, d = Math.abs(hA - mA), ans = d > 180 ? 360 - d : d;
          return { text: `Saat ${hh}:${String(mm).padStart(2, "0")} göstərir. Saat əqrəbi ilə dəqiqə əqrəbi arasındakı kiçik bucaq neçə dərəcədir?`, answer: ans, show: ans + "°", ...deg,
            solution: `12-dən saat istiqamətində ölçürük. Dəqiqə əqrəbi: ${mm} · 6° = ${mA}°. Saat əqrəbi: ${hh} · 30° + ${mm} · 0,5° = ${hA}°. Fərq ${d}°` + (d > 180 ? `, kiçik bucaq 360° − ${d}° = ${ans}°.` : `.`) };
        }
        if (t === "guzgu") {
          const al = pick(range(10, 85, 5)), ans = 180 - 2 * al;
          return { text: `İşıq şüası müstəvi güzgünün səthi ilə ${al}° bucaq altında düşür və səthlə eyni ${al}° bucaq altında əks olunur. Düşən və əks olunan şüalar arasındakı bucaq neçə dərəcədir?`, answer: ans, show: ans + "°", ...deg,
            solution: `Güzgü düz xəttində üç bucaq yanaşı durur: ${al}°, axtarılan bucaq və yenə ${al}°. Cəmi 180°: 180° − 2 · ${al}° = ${ans}°.` };
        }
        if (t === "yol") {
          const al = pick(range(25, 85, 5)), ans = 180 - al;
          return { text: `İki paralel küçəni düz yol kəsir. Yol birinci küçə ilə ${al}° iti bucaq əmələ gətirir. Yolun ikinci küçə ilə əmələ gətirdiyi kor bucaq neçə dərəcədir?`, answer: ans, show: ans + "°", ...deg,
            solution: `Küçələr paralel, yol kəsəndir. İkinci küçədə də iti bucaq ${al}°-dir (uyğun bucaqlar). Kor bucaq ona qonşudur: 180° − ${al}° = ${ans}°.` };
        }
        const m = rnd(3, 59), hand = Math.random() < .5;
        if (hand) return { text: `Dəqiqə əqrəbi ${m} dəqiqədə neçə dərəcə dönür?`, answer: 6 * m, show: 6 * m + "°", ...deg,
          solution: `60 dəqiqədə tam dövrə — 360°, yəni dəqiqədə 6°. ${m} · 6° = ${6 * m}°.` };
        const hrs = rnd(1, 11), mm = 2 * rnd(1, 29), tot = 30 * hrs + mm / 2;
        return { text: `Saat əqrəbi ${hrs} saat ${mm} dəqiqədə neçə dərəcə dönür?`, answer: tot, show: tot + "°", ...deg,
          solution: `12 saatda 360°, yəni saatda 30°, dəqiqədə 0,5°. ${hrs} · 30° + ${mm} · 0,5° = ${30 * hrs}° + ${mm / 2}° = ${tot}°.` };
      } },

    { id: "sehv", ad: "Səhvi tap", izah: "Həll üç addımdır, birində səhv var. Hansında?",
      gen() {
        const t = pick(["par", "nisbet", "tenbolen", "zig"]), bad = rnd(0, 2);
        let task, st, wrong, whyS;
        if (t === "par") {
          const v = pick(NOT90), ans = 180 - v;
          task = `Məsələ: a ∥ b, c — kəsən. Daxili birtərəfli bucaqlardan biri ${v}°. O birini tap.`;
          st = [`Daxili birtərəfli bucaqların cəmi 180°-dir.`, `x + ${v}° = 180°.`, `x = 180° − ${v}° = ${ans}°.`];
          wrong = [`Daxili birtərəfli bucaqlar bərabərdir.`, `x = ${v}° + 180°.`, `x = 180° − ${v}° = ${ans + pick([10, -10, 20])}°.`];
          whyS = ["1-ci addımda səhv var: bərabər olan çarpaz və uyğun bucaqlardır, daxili birtərəfli bucaqların isə cəmi 180°-dir.", "2-ci addımda səhv var: bucaqlar toplanır və 180° alınır: x + " + v + "° = 180°.", `3-cü addımda hesab səhvdir: 180° − ${v}° = ${ans}°.`];
        } else if (t === "nisbet") {
          const [k, m] = pick([[2, 7], [1, 5], [1, 2], [4, 5], [3, 7], [5, 13], [1, 8]]), u = 180 / (k + m);
          task = `Məsələ: qonşu bucaqların nisbəti ${k} : ${m}. Kiçik bucağı tap.`;
          st = [`Qonşu bucaqların cəmi 180°-dir.`, `Bir hissə = 180° : ${k + m} = ${u}°.`, `Kiçik bucaq = ${k} · ${u}° = ${k * u}°.`];
          wrong = [`Qonşu bucaqların cəmi 90°-dir.`, `Bir hissə = 180° : ${m} = ${String(Math.round(180 / m * 10) / 10).replace(".", ",")}°.`, `Kiçik bucaq = ${m} · ${u}° = ${m * u}°.`];
          whyS = ["1-ci addımda səhv var: cəmi 90° olan qonşu bucaqlar deyil, qonşu bucaqların cəmi 180°-dir.", `2-ci addımda səhv var: 180° hissələrin ümumi sayına bölünür: 180° : (${k} + ${m}) = ${u}°.`, `3-cü addımda səhv var: kiçik bucaq ${k} hissədir: ${k} · ${u}° = ${k * u}°.`];
        } else if (t === "tenbolen") {
          const al = pick(range(30, 170, 4));
          task = `Məsələ: ∠AOB = ${al}°, OC — tənbölən, OD — OA şüasının uzantısı. ∠COD-ni tap.`;
          st = [`∠AOC = ${al}° : 2 = ${al / 2}°.`, `∠AOC və ∠COD qonşu bucaqlardır.`, `∠COD = 180° − ${al / 2}° = ${180 - al / 2}°.`];
          wrong = [`∠AOC = 2 · ${al}° = ${2 * al}°.`, `∠AOC və ∠COD qarşılıqlı bucaqlardır.`, `∠COD = 180° − ${al}° = ${180 - al}°.`];
          whyS = ["1-ci addımda səhv var: tənbölən bucağı yarıya bölür, ikiqat artırmır.", "2-ci addımda səhv var: ∠AOC və ∠COD ortaq OC tərəfinə malikdir, OA və OD isə bir düz xətt əmələ gətirir — onlar qonşudur.", `3-cü addımda səhv var: çıxılmalı olan ∠AOC = ${al / 2}°-dir, ∠AOB yox.`];
        } else {
          const al = pick(range(20, 75, 5)), be = pick(range(20, 75, 5));
          task = `Məsələ: a ∥ b, M onların arasındadır. AM ilə a arasında ${al}°, BM ilə b arasında ${be}°. ∠AMB-ni tap.`;
          st = [`M-dən a-ya paralel düz xətt çəkirik — o, b-yə də paraleldir.`, `Çarpaz bucaqlara görə ∠AMB-nin hissələri ${al}° və ${be}°-dir.`, `∠AMB = ${al}° + ${be}° = ${al + be}°.`];
          wrong = [`M-dən a-ya perpendikulyar düz xətt çəkirik — o, b-yə paraleldir.`, `Çarpaz bucaqlara görə ∠AMB-nin hissələri ${180 - al}° və ${180 - be}°-dir.`, `∠AMB = 180° − (${al}° + ${be}°) = ${180 - al - be}°.`];
          whyS = ["1-ci addımda səhv var: a-ya perpendikulyar düz xətt b-yə də perpendikulyardır, paralel deyil. Paralel düz xətt çəkmək lazımdır.", `2-ci addımda səhv var: çarpaz bucaqlar bərabərdir — hissələr ${al}° və ${be}°.`, `3-cü addımda səhv var: hissələr toplanır: ${al}° + ${be}° = ${al + be}°.`];
        }
        st[bad] = wrong[bad];
        return { text: steps(task, st), choices: SEHV, correct: bad, show: SEHV[bad], solution: whyS[bad] };
      } },
  ];

  // ---- exam format (father, 15 Nov 2026): DİM buraxılış — 6 closed (A–E), 3 coded, 1 written. The wrong options are
  // the answers of typical mistakes (half instead of whole, 180° − α instead of the bisector, wrong relation, ...).
  const { ae, again, num } = Oyun;
  const half = x => Number.isFinite(x) && x > 0 && Math.abs(x * 2 - Math.round(x * 2)) < 1e-9; // whole or .5
  const dg = x => num(x) + "°";
  const mc = (o, rest) => o && { ...rest, ...o, show: o.choices[o.correct] };
  const D = x => num(x);
  const cx = c => c === 1 ? "" : c === -1 ? "−" : S(c);
  const solveX = (c, rhs, x) => (c === 1 ? "" : `${cx(c)}x = ${S(rhs)} → `) + `x = ${x}`;
  // random "∠i = (px+q)°, ∠j = (rx+s)°" on the a ∥ b figure
  function algPair() {
    let x, p, q, r, s, i, j, t, th;
    do {
      th = pick(PARTH); [i, j, t] = pick(CROSS); x = rnd(4, 30); p = rnd(1, 5); r = rnd(1, 5);
      q = angV(i, th) - p * x; s = angV(j, th) - r * x;
    } while (p === r || Math.abs(q) > 120 || Math.abs(s) > 120 || (q === 0 && s === 0));
    return { x, p, q, r, s, i, j, t, th, vi: angV(i, th), eq: TYPE[t][1] };
  }
  const IMT = { fenn: "riyaziyyat", vaxt: 35, suallar: [
    // 1. adjacent angles: one is k times the other → the larger
    { tip: "qapali", gen: () => again(() => {
      const k = pick([2, 3, 4, 5, 8, 9, 11, 14, 17]), u = 180 / (k + 1), R = k * u;
      const w = [u, 90 * k / (k + 1), 180 / k, (180 + k) / 2]; if (![R, ...w].every(half)) return null;
      return mc(ae(R, w, dg), { text: `Qonşu bucaqlardan biri digərindən ${k} dəfə böyükdür. Böyük bucaq neçə dərəcədir?`,
        solution: `Qonşu bucaqların cəmi 180°: x + ${k}x = 180°, ${k + 1}x = 180°, x = ${D(u)}°. Böyük bucaq ${k} · ${D(u)}° = ${R}°. Tələlər: kiçik bucağı yazmaq (${D(u)}°); cəmi 90° saymaq (${D(90 * k / (k + 1))}°); ${k}x = 180° yazmaq (${D(180 / k)}°); “${k} dəfə” əvəzinə “${k}° çox” oxumaq (${D((180 + k) / 2)}°).` });
    }) },
    // 2. bisector + extension of a side (figure)
    { tip: "qapali", gen: () => again(() => {
      const al = pick(range(30, 86, 2)), R = 180 - al / 2;
      const P = { O: [0, 0], A: [1, 0], D: [-1, 0], B: [Math.cos(rad(al)), Math.sin(rad(al))], C: [Math.cos(rad(al / 2)), Math.sin(rad(al / 2))] };
      const w = [al / 2, 180 - al, 180 - 2 * al, 90 - al / 2]; if (![R, ...w].every(half)) return null;
      return mc(ae(R, w, dg), { text: `Şəkildə ∠AOB = ${al}°, OC — bu bucağın tənbölənidir, A, O, D nöqtələri bir düz xətt üzərindədir. ∠COD neçə dərəcədir?`,
        svg: figure(P, { segs: [["D", "A"], ["O", "B"], ["O", "C", "acc"]], names: ["A", "B", "C", "D", "O"], place: { O: [["B"], -1] }, halo: true, arcs: [["O", "A", "B", al + "°", 16], ["O", "C", "D", "?", 30]] }),
        solution: `Tənbölən: ∠AOC = ${al}° : 2 = ${al / 2}°. ∠AOC və ∠COD qonşu bucaqlardır: ∠COD = 180° − ${al / 2}° = ${R}°. Tələlər: yalnız yarısını yazmaq (${al / 2}°); tənböləni nəzərə almadan 180° − ${al}° = ${180 - al}°; yarıya bölmək əvəzinə ikiqat etmək: 180° − 2 · ${al}° = ${180 - 2 * al}°; ∠BOD bucağını yarıya bölmək (${90 - al / 2}°).` });
    }) },
    // 3. a ∥ b, expressions with x → an angle (figure)
    { tip: "qapali", gen: () => again(() => {
      const { x, p, q, r, s, i, j, t, th, vi, eq } = algPair();
      const wx = eq ? (180 - q - s) / (p + r) : (s - q) / (p - r); if (!Number.isInteger(wx) || wx <= 0) return null;
      const w = [x, 180 - vi, p * wx + q, p * x]; if (![vi, ...w].every(Number.isInteger) || !w.every(v => v > 0 && v < 360)) return null;
      const eqn = eq ? `${lx(p, q)} = ${lx(r, s)}` : `(${lx(p, q)}) + (${lx(r, s)}) = 180`;
      return mc(ae(vi, w, dg), { text: `a ∥ b, c — kəsəndir. ∠${i} = (${lx(p, q)})°, ∠${j} = (${lx(r, s)})°. ∠${i} neçə dərəcədir?`, svg: parFig(th, [i, j]),
        solution: `∠${i} və ∠${j} ${TYPE[t][0]} bucaqlardır: ${eq ? "bərabərdir" : "cəmi 180°-dir"}. ${eqn} → ${eq ? solveX(p - r, s - q, x) : solveX(p + r, 180 - q - s, x)}. ∠${i} = ${p === 1 ? "" : p + " · "}${x}${q ? (q < 0 ? " − " + (-q) : " + " + q) : ""} = ${vi}°. Tələlər: x-i cavab yazmaq (${x}); ${eq ? "bərabərlik əvəzinə cəmi 180° tənliyi" : "cəmi 180° əvəzinə bərabərlik tənliyi"} qurmaq (${p * wx + q}°); 180° − ${vi}° = ${180 - vi}°; sabit ədədi unutmaq (${p * x}°).` });
    }) },
    // 4. zigzag between parallel lines (figure)
    { tip: "qapali", gen: () => again(() => {
      const al = pick(range(20, 75, 5)), be = pick(range(20, 75, 5)); if (al === be) return null; const R = al + be;
      const w = [180 - R, Math.abs(al - be), 360 - R, 180 - Math.abs(al - be)];
      return mc(ae(R, w, dg), { text: `a ∥ b. M nöqtəsi a və b düz xətləri arasındadır, A ∈ a, B ∈ b. AM ilə a arasındakı bucaq ${al}°, BM ilə b arasındakı bucaq ${be}°-dir (şəkildəki kimi). ∠AMB neçə dərəcədir?`,
        svg: zigFig(al, be, al + "°", be + "°", "?"),
        solution: `M-dən a-ya paralel düz xətt çəkirik: daxili çarpaz bucaqlara görə ∠AMB iki hissəyə bölünür — ${al}° və ${be}°. ∠AMB = ${al}° + ${be}° = ${R}°. Tələlər: 180° − (${al}° + ${be}°) = ${180 - R}°; fərq ${Math.abs(al - be)}°; 360°-yə tamamlayan bucaq: 360° − ${R}° = ${360 - R}°; 180° − fərq = ${180 - Math.abs(al - be)}°.` });
    }) },
    // 5. clock
    { tip: "qapali", gen: () => again(() => {
      const hh = rnd(1, 11), mm = 2 * rnd(1, 29), nrm = v => { v = Math.abs(v) % 360; return v > 180 ? 360 - v : v; };
      const raw = Math.abs(30 * hh + mm / 2 - 6 * mm), R = nrm(raw), w = [nrm(30 * hh - 6 * mm), nrm(30 * hh + mm - 6 * mm), 360 - R, nrm(30 * hh + mm / 2 - 5 * mm)];
      if (R === 0 || ![R, ...w].every(half)) return null;
      return mc(ae(R, w, dg), { text: `Saat ${hh}:${String(mm).padStart(2, "0")} göstərir. Saat və dəqiqə əqrəbləri arasındakı kiçik bucaq neçə dərəcədir?`,
        solution: `12-dən ölçürük. Dəqiqə əqrəbi: ${mm} · 6° = ${6 * mm}°. Saat əqrəbi: ${hh} · 30° + ${mm} · 0,5° = ${D(30 * hh + mm / 2)}°. Fərq ${D(raw)}°${raw > 180 ? `, kiçik bucaq 360° − ${D(raw)}° = ${R}°` : ""}. Tələlər: saat əqrəbinin dəqiqələrdə də hərəkət etdiyini unutmaq (${D(w[0])}°); onun dəqiqədə 1° döndüyünü yazmaq (${D(w[1])}°); 360°-dən çıxıb böyük bucağı yazmaq (${D(360 - R)}°); dəqiqə əqrəbini dəqiqədə 5° saymaq (${D(w[3])}°).` });
    }) },
    // 6. angles with parallel / perpendicular sides, difference given
    { tip: "qapali", gen: () => again(() => {
      const d = pick(range(20, 140, 20)), par = pick(["paralel", "perpendikulyar"]), parD = par === "paralel" ? "paraleldir" : "perpendikulyardır", R = (180 - d) / 2;
      const w = [(180 + d) / 2, 180 - d, d, d / 2]; if (![R, ...w].every(half)) return null;
      return mc(ae(R, w, dg), { text: `İki bucağın uyğun tərəfləri ${parD}. Bu bucaqlar bərabər deyil, biri digərindən ${d}° böyükdür. Kiçik bucaq neçə dərəcədir?`,
        solution: `Uyğun tərəfləri ${par} olan bucaqlar ya bərabərdir, ya da cəmi 180°. Bərabər deyillər → x + (x + ${d}°) = 180°, 2x = ${180 - d}°, x = ${D(R)}°. Tələlər: böyük bucağı yazmaq (${D((180 + d) / 2)}°); 180° − ${d}° = ${180 - d}°; fərqin özünü (${d}°) və ya yarısını (${D(d / 2)}°) yazmaq.` });
    }) },
    // 7. coded: a ∥ b as a condition → x (figure)
    { tip: "kod", gen: () => again(() => {
      const { x, p, q, r, s, i, j, t, th, eq } = algPair();
      const eqn = eq ? `${lx(p, q)} = ${lx(r, s)}` : `(${lx(p, q)}) + (${lx(r, s)}) = 180`;
      return { text: `a və b düz xətlərini c kəsəni kəsir. ∠${i} = (${lx(p, q)})°, ∠${j} = (${lx(r, s)})°. x-in hansı qiymətində a ∥ b olar?`, svg: parFig(th, [i, j], "a və b düz xətlərini c kəsəni kəsir; bucaqlar 1-dən 8-ə qədər nömrələnib"),
        answer: x, show: String(x), tol: 1e-6,
        solution: `∠${i} və ∠${j} ${TYPE[t][0]} bucaqlardır. a ∥ b olması üçün ${eq ? "bu bucaqlar bərabər olmalıdır" : "bu bucaqların cəmi 180° olmalıdır"}: ${eqn} → ${eq ? solveX(p - r, s - q, x) : solveX(p + r, 180 - q - s, x)}.` };
    }) },
    // 8. coded: bisector of one of two adjacent angles (figure)
    { tip: "kod", gen: () => again(() => {
      const d = pick(range(4, 96, 4)), aoc = (180 + d) / 2, cob = (180 - d) / 2, moc = aoc / 2, R = moc + cob; if (!Number.isInteger(R)) return null;
      const m = cob + aoc / 2, P = { O: [0, 0], A: [-1, 0], B: [1, 0], C: [Math.cos(rad(cob)), Math.sin(rad(cob))], M: [Math.cos(rad(m)), Math.sin(rad(m))] };
      return { text: `∠AOC və ∠COB qonşu bucaqlardır, ∠AOC ∠COB-dən ${d}° böyükdür. OM — ∠AOC-nin tənbölənidir. ∠MOB neçə dərəcədir?`,
        svg: figure(P, { segs: [["A", "B"], ["O", "C"], ["O", "M", "acc"]], names: ["A", "B", "C", "M", "O"], place: { O: [["C"], -1] }, arcs: [["O", "M", "B", "?", 30]] }),
        answer: R, show: String(R), tol: 1e-6, unit: "°",
        solution: `∠COB = x olsun: x + (x + ${d}°) = 180° → x = ${cob}°, ∠AOC = ${aoc}°. Tənbölən: ∠MOC = ${aoc}° : 2 = ${moc}°. ∠MOB = ∠MOC + ∠COB = ${moc}° + ${cob}° = ${R}°.` };
    }) },
    // 9. coded: zigzag with expressions → x (figure)
    { tip: "kod", gen: () => again(() => {
      const x = rnd(3, 20), p = rnd(1, 3), r = rnd(1, 3), q = pick(range(0, 30, 5)), s = pick(range(0, 30, 5)), al = p * x + q, be = r * x + s;
      if (al < 20 || al > 75 || be < 20 || be > 75 || al === be) return null;
      return { text: `a ∥ b. M nöqtəsi a və b arasındadır, A ∈ a, B ∈ b. AM ilə a arasındakı bucaq α = (${lx(p, q)})°, BM ilə b arasındakı bucaq β = (${lx(r, s)})°, ∠AMB = ${al + be}° (şəkildəki kimi). x-i tapın.`,
        svg: zigFig(al, be, "α", "β", (al + be) + "°"),
        answer: x, show: String(x), tol: 1e-6,
        solution: `M-dən a-ya paralel düz xətt çəkirik: ∠AMB = (${lx(p, q)})° + (${lx(r, s)})° = ${al + be}°. ${cx(p + r)}x${q + s ? " + " + (q + s) : ""} = ${al + be} → ${cx(p + r)}x = ${al + be - q - s} → x = ${x}.` };
    }) },
    // 10. written: x from alternate interior angles, then the bisector of ∠4 with a
    { tip: "yazili", gen: () => again(() => {
      const th = pick(PARTH.filter(v => v % 2 === 0)), x = rnd(5, 25), p = rnd(1, 5), r = rnd(1, 5); if (p === r) return null;
      const q = th - p * x, s = th - r * x; if (Math.abs(q) > 60 || Math.abs(s) > 60 || (q === 0 && s === 0)) return null;
      const a4 = 180 - th, R = a4 / 2;
      return { text: `a ∥ b, c — kəsəndir. ∠3 = (${lx(p, q)})°, ∠6 = (${lx(r, s)})°. ∠4-ün tənböləni a düz xətti ilə neçə dərəcə bucaq əmələ gətirir? Həlli kağızda addım-addım yazın.`,
        svg: parFig(th, [3, 4, 6]), answer: R, show: String(R), tol: 1e-6, unit: "°",
        solution: `1) ∠3 və ∠6 daxili çarpaz bucaqlardır, a ∥ b olduğuna görə bərabərdir: ${lx(p, q)} = ${lx(r, s)}. 2) ${solveX(p - r, s - q, x)}; ∠3 = ${th}°. 3) ∠3 və ∠4 qonşu bucaqlardır: ∠4 = 180° − ${th}° = ${a4}°. 4) Tənbölən ∠4-ü yarıya bölür: ${a4}° : 2 = ${R}°. Cavab: ${R}°. Həll yazılmadan yalnız cavab yazılsa, bal verilmir: tənlik, x, ∠4 və tənbölən addımları imtahanda ayrıca qiymətləndirilir.` };
    }) },
  ] };
  // BSİ-3 list (5 Dec 2026): axioms (counting lines) join slot 1, obliques and projections join slot 6 — each slot asks
  // its old or its new question half of the time, so the exam keeps its 6 + 3 + 1 shape.
  const aksiomImt = () => again(() => {
    const n = rnd(4, 12), sub = pick(["xett", "kes", "sua"]);
    if (sub === "sua") return mc(ae(2 * n, [n, nC2(n), n * (n - 1), 2 * n - 2]), { text: `Düz xətt üzərində ${n} nöqtə qeyd olunub. Bu düz xətt üzərində yatan və başlanğıcı bu nöqtələrdən birində olan neçə şüa var?`,
      solution: `Düz xəttin üzərindəki nöqtə onu iki şüaya ayırır: hər nöqtədən iki şüa, ${n} · 2 = ${2 * n}. Tələlər: hər nöqtəyə bir şüa saymaq (${n}); parçaları saymaq (${nC2(n)}) və ya ikiyə bölməyi unutmaq (${n * (n - 1)}); kənar nöqtələri bir şüalı saymaq (${2 * n - 2}).` });
    const R = nC2(n), w = [n * (n - 1), n, n * (n + 1) / 2, n - 1];
    if (sub === "xett") return mc(ae(R, w), { text: `Müstəvidə ${n} nöqtə qeyd olunub, onların heç üçü bir düz xətt üzərində deyil. Hər iki nöqtədən düz xətt çəkilir. Neçə düz xətt alınar?`,
      solution: `İki nöqtədən yalnız bir düz xətt keçir: düz xətlər nöqtə cütləri qədərdir, ${n} · ${n - 1} : 2 = ${R}. Tələlər: 2-yə bölməyi unutmaq (${n * (n - 1)}); nöqtələrin sayını (${n}) və ya bir nöqtədən çıxan düz xətləri (${n - 1}) yazmaq; n(n + 1)/2 düsturu (${n * (n + 1) / 2}).` });
    return mc(ae(R, w), { text: `Müstəvidə ${n} düz xətt çəkilib: heç ikisi paralel deyil, heç üçü bir nöqtədən keçmir. Kəsişmə nöqtələrinin sayı neçədir?`,
      solution: `İki düz xətt yalnız bir nöqtədə kəsişir, hər cüt kəsişir və nöqtələr üst-üstə düşmür: ${n} · ${n - 1} : 2 = ${R}. Tələlər: 2-yə bölməyi unutmaq (${n * (n - 1)}); düz xətlərin sayını (${n}) və ya bir düz xəttin üzərindəki nöqtələri (${n - 1}) yazmaq; n(n + 1)/2 düsturu (${n * (n + 1) / 2}).` });
  });
  const mailImt = () => again(() => {
    const [hh, p1, m1, p2, m2] = pick(MAIL2), g = gcd(p1, p2), r1 = p1 / g, r2 = p2 / g, ask = pick(["h", "p2"]);
    const lead = `A nöqtəsindən düz xəttə uzunluqları ${m1} və ${m2} olan iki mail çəkilib. Onların proyeksiyalarının nisbəti ${r1} : ${r2} kimidir. `;
    const sol = `Proyeksiyalar ${kk(r1)} və ${kk(r2)} (böyük mailin proyeksiyası böyükdür). Perpendikulyar ortaqdır: ${m1}² − (${kk(r1)})² = ${m2}² − (${kk(r2)})² → ${r2 * r2 - r1 * r1}k² = ${m2 * m2 - m1 * m1} → k = ${g}. Proyeksiyalar ${p1} və ${p2}.`;
    if (ask === "h") return mc(ae(hh, [p1, p2, m2 - m1, p2 - p1]), { text: lead + "Nöqtədən düz xəttə qədər məsafəni tapın.",
      solution: sol + ` Məsafə: ${m1}² − ${p1}² = ${hh * hh} → ${hh}. Tələlər: proyeksiyalardan birini yazmaq (${p1}, ${p2}); maillərin fərqini (${m2 - m1}) və ya proyeksiyaların fərqini (${p2 - p1}) yazmaq.` });
    return mc(ae(p2, [p1, hh, r2, m2 - m1]), { text: lead + "Böyük mailin proyeksiyasını tapın.",
      solution: sol + ` Tələlər: kiçik mailin proyeksiyasını (${p1}) və ya perpendikulyarı (${hh}) yazmaq; nisbətin hissəsini proyeksiya sanmaq (${r2}); maillərin fərqini yazmaq (${m2 - m1}).` });
  });
  const alt = (k, g) => { const old = IMT.suallar[k].gen; IMT.suallar[k].gen = () => Math.random() < .5 ? old() : g(); };
  alt(0, aksiomImt); alt(5, mailImt);
  levels.push(Oyun.imtLevel(IMT));
  window.__imtahan = IMT;

  window.__levels = levels;
  function start() {
    const oyunEl = document.getElementById("oyun-root"), testEl = document.getElementById("sinaq-root");
    if (!oyunEl || !window.Oyun) return;
    const tabBtn = document.getElementById("tb-sinaq");
    let game = null;
    game = Oyun.mount({
      key: "bucaqlar-paralel", title: "Bucaqlar, paralel və perpendikulyar düz xətlər", fenn: "riyaziyyat", link: "dersler/bucaqlar-paralel.html",
      format: "Cavab — bucağın dərəcə ölçüsü (° yazmaq lazım deyil): 65. x soruşulursa — x-in qiyməti.",
      levels, imtahan: IMT, oyunEl, testEl, entryEl: document.getElementById("giris-root"),
      entry: { n: 8, min: 10 },
      test: { n: 10, pass: 8, from: ["qonsu", "qonsu", "tenbolen", "paralel", "paralel", "tenlik", "tenlik", "cem", "cem", "heyat"] },
      goTest: () => SkillyTab("sinaq"), goGame: () => SkillyTab("oyun"), goLesson: () => SkillyTab("d1"),
      onState: st => { if (tabBtn) { tabBtn.classList.toggle("locked", !st.boss.passed); const sm = tabBtn.querySelector("small"); if (sm) sm.textContent = st.boss.passed ? "Sınaq" : "🔒 Sınaq"; } if (game && game.drawTest) game.drawTest(); },
      onPass: () => { try { const b = JSON.parse(localStorage.getItem("skilly-bag") || "[]"); if (!b.includes("dersler/bucaqlar-paralel.html")) b.push("dersler/bucaqlar-paralel.html"); localStorage.setItem("skilly-bag", JSON.stringify(b)); } catch (e) {} },
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
