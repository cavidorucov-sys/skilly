// Fizika · Təzyiq, hidrostatik təzyiq, Paskal qanunu — mastery game levels and the final test.
// Every generator returns a new problem with random numbers: {text, answer|choices+correct, show, solution, unit}. SI units, g = 10 m/s², p₀ = 100 kPa.
(function () {
  const { h } = Oyun;
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = a => a[rnd(0, a.length - 1)];
  const F = v => String(+(+v).toFixed(6)).replace("-", "−").replace(".", ",");          // 0.04 → "0,04"
  const nice = (v, d) => Math.abs(v * 10 ** d - Math.round(v * 10 ** d)) < 1e-7;        // v has at most d decimals
  const R = (v, unit, extra) => { v = +(+v).toFixed(6); return Object.assign({ answer: v, show: F(v), unit, tol: v === 0 ? 0.001 : Math.max(1e-6, Math.abs(v) * 0.005) }, extra); };
  const g = 10;
  const LIQ = [["su", 1000], ["kerosin", 800], ["bitki yağı", 900], ["benzin", 700], ["civə", 13600]];
  const lenTxt = cm => cm >= 100 ? `${F(cm / 100)} m` : `${cm} sm`;

  const levels = [
    { id: "pres", ad: "p = F/S", izah: "Təzyiq = qüvvə / sahə. Sahəni həmişə m²-ə çevir: 1 sm² = 0,0001 m², 1 mm² = 0,000001 m². 1 kPa = 1000 Pa.",
      gen() {
        const kind = pick(["pF", "pF", "Fp", "kirpic", "adam", "bicaq", "S"]);
        if (kind === "pF") {
          let Fv, S, p; do { S = pick([5, 10, 20, 25, 40, 50, 100, 200, 250, 400, 500, 800, 1000]); Fv = pick([10, 20, 40, 50, 60, 80, 100, 120, 150, 200, 250, 300, 400, 500, 800, 1000]); p = Fv * 10 / S; } while (!nice(p, 3) || p > 5000);
          return R(p, "kPa", { text: `${Fv} N qüvvə ${S} sm² sahəyə perpendikulyar və bərabər paylanmış təsir edir. Təzyiq nə qədərdir? Cavabı kPa ilə yaz.`,
            solution: `S = ${S} sm² = ${F(S / 1e4)} m². p = F/S = ${Fv}/${F(S / 1e4)} = ${F(p * 1000)} Pa = ${F(p)} kPa.` });
        }
        if (kind === "Fp") {
          let p, S, Fv; do { p = pick([100, 150, 200, 250, 300, 400, 500, 800]); S = pick([10, 20, 25, 40, 50, 80, 100, 200, 400]); Fv = p * S / 10; } while (!nice(Fv, 2));
          return R(Fv, "N", { text: `Porşenin sahəsi ${S} sm²-dir, onu altındakı qaz ${p} kPa təzyiqlə itələyir. Qazın porşenə təsir qüvvəsi nə qədərdir?`,
            solution: `S = ${S} sm² = ${F(S / 1e4)} m², p = ${p} kPa = ${F(p * 1000)} Pa. F = pS = ${F(p * 1000)}·${F(S / 1e4)} = ${F(Fv)} N.` });
        }
        if (kind === "kirpic") {
          const dims = [5, 10, 20], m = pick([2, 3, 4, 5, 6]), small = Math.random() < .5;
          const S = small ? 5 * 10 : 10 * 20, p = m * 100 / S;
          return R(p, "kPa", { text: `Kərpicin kütləsi ${m} kq, ölçüləri 20 sm × 10 sm × 5 sm-dir. Onu ən ${small ? "kiçik" : "böyük"} sahəli üzü üstə stola qoyublar. Stola təzyiq nə qədərdir? Cavabı kPa ilə yaz.`,
            solution: `Ən ${small ? "kiçik" : "böyük"} üz: ${small ? "10 × 5" : "20 × 10"} = ${S} sm² = ${F(S / 1e4)} m². Ağırlıq mg = ${m}·10 = ${m * 10} N. p = ${m * 10}/${F(S / 1e4)} = ${F(p * 1000)} Pa = ${F(p)} kPa.` });
        }
        if (kind === "adam") {
          let m, S, n, p; do { m = pick([40, 45, 50, 60, 64, 70, 80]); S = pick([100, 125, 150, 200, 250, 300, 400]); n = rnd(1, 2); p = m * g / (n * S / 1e4) / 1000; } while (!nice(p, 3));
          return R(p, "kPa", { text: `Kütləsi ${m} kq olan adam ${n === 2 ? "hər birinin tabanının sahəsi " + S + " sm² olan iki ayaq üstündə" : "tabanının sahəsi " + S + " sm² olan bir ayaq üstündə"} durur. Yerə təzyiq nə qədərdir? Cavabı kPa ilə yaz.`,
            solution: `Ağırlıq mg = ${m * g} N. Ümumi sahə = ${n}·${S} = ${n * S} sm² = ${F(n * S / 1e4)} m². p = ${m * g}/${F(n * S / 1e4)} = ${F(p * 1000)} Pa = ${F(p)} kPa.` });
        }
        if (kind === "bicaq") {
          let Fv, S, p; do { Fv = pick([10, 20, 40, 50, 100]); S = pick([1, 2, 4, 5, 10, 20, 25, 50]); p = Fv * 1000 / S; } while (!nice(p, 3));
          return R(p, "kPa", { text: `Bıçağı ${Fv} N qüvvə ilə basırsan. Bıçağın kəsən hissəsinin toxunma sahəsi ${S} mm²-dir. Təzyiq nə qədərdir? Cavabı kPa ilə yaz.`,
            solution: `${S} mm² = ${S} · 10⁻⁶ m² = ${F(S / 1e6)} m². p = ${Fv}/${F(S / 1e6)} = ${F(p * 1000)} Pa = ${F(p)} kPa. (Sahə kiçikdir, ona görə təzyiq çox böyükdür.)` });
        }
        let Fv, p, S; do { Fv = pick([200, 400, 600, 800, 1000, 1200, 2000, 3000]); p = pick([50, 100, 200, 250, 400, 500, 800]); S = 10 * Fv / p; } while (!nice(S, 2));
        return R(S, "sm²", { text: `Çimərlikdə qum ${p} kPa-dan çox təzyiqə tab gətirmir. Ağırlığı ${Fv} N olan yük qumun üstündə batmasın deyə dayağın sahəsi ən azı neçə sm² olmalıdır?`,
          solution: `S = F/p = ${Fv}/${F(p * 1000)} = ${F(Fv / (p * 1000))} m² = ${F(S)} sm².` });
      } },
    { id: "hidro", ad: "p = ρgh", izah: "Maye sütununun təzyiqi p = ρgh. Dərinlik şaquli ölçülür və qabın formasından asılı deyil. Atmosfer təzyiqi ayrıca əlavə olunur: p = p₀ + ρgh.",
      gen() {
        const kind = pick(["p", "p", "h", "rho", "tam", "tam", "F", "iki"]);
        if (kind === "p") {
          const [nm, rho] = pick(LIQ), cm = nm === "civə" ? pick([5, 10, 20, 25, 50, 76]) : pick([10, 20, 25, 30, 40, 50, 60, 80, 100, 150, 200, 300, 500, 1000]);
          const p = rho * g * cm / 100, big = p >= 20000, v = big ? p / 1000 : p;
          return R(v, big ? "kPa" : "Pa", { text: `Qabda ${nm} (ρ = ${rho} kq/m³) ${lenTxt(cm)} hündürlüyündədir. Qabın dibində hidrostatik təzyiq nə qədərdir? Cavabı ${big ? "kPa" : "Pa"} ilə yaz.`,
            solution: `h = ${F(cm / 100)} m. p = ρgh = ${rho}·10·${F(cm / 100)} = ${F(p)} Pa${big ? " = " + F(p / 1000) + " kPa" : ""}.` });
        }
        if (kind === "h") {
          const [nm, rho] = pick(LIQ.slice(0, 4)), hh = pick([0.2, 0.25, 0.4, 0.5, 1, 2, 5, 10, 12.5, 20, 25, 30, 40]), p = rho * g * hh;
          return R(hh, "m", { text: `Maye: ${nm}, ρ = ${rho} kq/m³. Müəyyən dərinlikdə hidrostatik təzyiq ${F(p / 1000)} kPa ölçülüb (atmosfer nəzərə alınmır). Bu dərinlik neçə metrdir?`,
            solution: `h = p/(ρg) = ${F(p)}/(${rho}·10) = ${F(hh)} m.` });
        }
        if (kind === "rho") {
          const rho = pick([600, 700, 800, 900, 1000, 1200, 1500]), cm = pick([20, 25, 40, 50, 60, 80, 100]), p = rho * g * cm / 100;
          return R(rho, "kq/m³", { text: `Qabda ${lenTxt(cm)} hündürlüyündə maye var, onun dibinə hidrostatik təzyiq ${F(p)} Pa-dır. Mayenin sıxlığı nə qədərdir?`,
            solution: `ρ = p/(gh) = ${F(p)}/(10·${F(cm / 100)}) = ${rho} kq/m³.` });
        }
        if (kind === "tam") {
          const [nm, rho] = pick([["su", 1000], ["su", 1000], ["kerosin", 800], ["bitki yağı", 900]]), hh = pick([2, 5, 8, 10, 15, 20, 25, 30, 40]), pl = rho * g * hh / 1000, p = 100 + pl;
          return R(p, "kPa", { text: `Açıq çəndə ${nm} (ρ = ${rho} kq/m³) var. Atmosfer təzyiqi 100 kPa-dır. Səthdən ${hh} m dərinlikdə ümumi təzyiq nə qədərdir? Cavabı kPa ilə yaz.`,
            solution: `Maye sütununun təzyiqi ρgh = ${rho}·10·${hh} = ${F(pl * 1000)} Pa = ${F(pl)} kPa. Ümumi: p = p₀ + ρgh = 100 + ${F(pl)} = ${F(p)} kPa.` });
        }
        if (kind === "F") {
          let rho, hc, S, Fv; do { rho = pick([700, 800, 900, 1000, 1200]); hc = pick([10, 20, 25, 30, 40, 50]); S = pick([50, 100, 200, 250, 400, 500]); Fv = rho * hc * S / 1e5; } while (!nice(Fv, 3));
          return R(Fv, "N", { text: `Silindr formalı qabın dibinin sahəsi ${S} sm²-dir. Qaba sıxlığı ${rho} kq/m³ olan maye ${hc} sm hündürlüyündə tökülüb. Mayenin dibə təsir qüvvəsi nə qədərdir?`,
            solution: `p = ρgh = ${rho}·10·${F(hc / 100)} = ${F(rho * g * hc / 100)} Pa. S = ${F(S / 1e4)} m². F = pS = ${F(rho * g * hc / 100)}·${F(S / 1e4)} = ${F(Fv)} N.` });
        }
        const [n1, r1] = pick([["bitki yağı", 900], ["kerosin", 800], ["benzin", 700]]), h1 = pick([10, 20, 30, 40, 50]), h2 = pick([10, 20, 30, 40, 50, 60]), p = (r1 * h1 + 1000 * h2) * g / 100;
        return R(p, "Pa", { text: `Silindr formalı qabda iki qarışmayan maye var: altda ${lenTxt(h2)} hündürlüyündə su, üstdə ${lenTxt(h1)} hündürlüyündə ${n1} (ρ = ${r1} kq/m³). Atmosfer nəzərə alınmasa, dibə təzyiq nə qədərdir? Cavabı Pa ilə yaz.`,
          solution: `Təzyiqlər toplanır: p = ρ₁gh₁ + ρ₂gh₂ = ${r1}·10·${F(h1 / 100)} + 1000·10·${F(h2 / 100)} = ${F(r1 * g * h1 / 100)} + ${F(1000 * g * h2 / 100)} = ${F(p)} Pa.` });
      } },
    { id: "atm", ad: "Atmosfer təzyiqi", izah: "Torriçelli: civə sütunu atmosferi tarazlayır. 1 mm Hg = ρ_civə·g·0,001 = 13600·10·0,001 = 136 Pa (g = 10 ilə). Normal atmosfer p₀ ≈ 100 kPa.",
      gen() {
        const kind = pick(["mm", "mm", "kpa", "magd", "sutun", "dalgic", "boru"]);
        if (kind === "mm") {
          const hh = pick([700, 710, 720, 730, 740, 750, 760, 770, 780]), p = 0.136 * hh;
          return R(p, "kPa", { text: `Barometr ${hh} mm Hg göstərir. Bu, neçə kPa-dır? (ρ_civə = 13600 kq/m³, g = 10 m/s²)`,
            solution: `p = ρgh = 13600·10·${F(hh / 1000)} = ${F(p * 1000)} Pa = ${F(p)} kPa.` });
        }
        if (kind === "kpa") {
          const hh = pick([600, 650, 700, 720, 740, 750, 760, 780]), p = 0.136 * hh;
          return R(hh, "mm Hg", { text: `Dağda təzyiq ${F(p)} kPa-dır. Bu, civə barometrində neçə mm Hg-dir? (ρ_civə = 13600 kq/m³, g = 10 m/s²)`,
            solution: `h = p/(ρg) = ${F(p * 1000)}/(13600·10) = ${F(hh / 1000)} m = ${hh} mm.` });
        }
        if (kind === "magd") {
          const S = pick([50, 100, 200, 300, 400, 500, 1000]), Fv = 10 * S;
          return R(Fv, "N", { text: `Magdeburq yarımkürələrindən havanı tam sordular (daxildə təzyiq 0). Yarımkürələrin birləşdiyi dairənin sahəsi ${S} sm²-dir, atmosfer təzyiqi 100 kPa. Onları ayırmaq üçün hər tərəfdən nə qədər qüvvə lazımdır?`,
            solution: `Bayırdan atmosfer sıxır, içəridən heç nə: F = p₀S = ${F(1e5)}·${F(S / 1e4)} = ${F(Fv)} N.` });
        }
        if (kind === "sutun") {
          const rho = pick([500, 800, 1000, 1250, 2000]), hh = 1e5 / (rho * g);
          return R(hh, "m", { text: `Civə əvəzinə sıxlığı ${rho} kq/m³ olan maye ilə barometr düzəldiblər. Atmosfer təzyiqi 100 kPa olanda mayenin sütunu neçə metr olar?`,
            solution: `h = p₀/(ρg) = ${F(1e5)}/(${rho}·10) = ${F(hh)} m.` });
        }
        if (kind === "dalgic") {
          const n = pick([2, 3, 4, 5]), hh = (n - 1) * 10;
          return R(hh, "m", { text: `Gölün səthində atmosfer təzyiqi 100 kPa-dır. Suyun içində hansı dərinlikdə ümumi təzyiq ${n * 100} kPa olur? (ρ_su = 1000 kq/m³)`,
            solution: `p = p₀ + ρgh → ρgh = ${n * 100} − 100 = ${(n - 1) * 100} kPa. h = ${F((n - 1) * 1e5)}/(1000·10) = ${hh} m.` });
        }
        const hh = pick([20, 40, 60, 80, 100, 120, 150]), p0 = pick([740, 750, 760]), up = Math.random() < .5, p = up ? p0 + hh : p0 - hh;
        return R(p, "mm Hg", { text: `Bir ucu bağlı şüşə borunun içində ${hh} mm uzunluğunda civə sütunu hava sıxıb saxlayır. Boru ${up ? "açıq ucu yuxarı" : "açıq ucu aşağı"} şaquli durur, atmosfer təzyiqi ${p0} mm Hg-dir. Bağlı ucdakı havanın təzyiqi neçə mm Hg-dir?`,
          solution: up ? `Açıq ucu yuxarı: havanı atmosfer və civə sütunu sıxır. p = ${p0} + ${hh} = ${p} mm Hg.` : `Açıq ucu aşağı: atmosfer civəni yuxarı itələyir, civənin çəkisi isə aşağı. Hava təzyiqi atmosferdən civə sütunu qədər azdır: p = ${p0} − ${hh} = ${p} mm Hg.` });
      } },
    { id: "rabite", ad: "Rabitəli qablar", izah: "Bir mayeli rabitəli qablarda səviyyələr eynidir. İki mayedə ayrılma sərhəddindən ρ₁h₁ = ρ₂h₂ (sərhəd səviyyəsində təzyiqlər bərabərdir).",
      gen() {
        const kind = pick(["iki", "iki", "cive", "ro", "yag"]);
        if (kind === "iki") {
          const [n1, r1] = pick([["kerosin", 800], ["bitki yağı", 900], ["benzin", 700]]), h1 = pick([10, 20, 30, 40, 45, 50, 60]), h2 = r1 * h1 / 1000;
          if (!nice(h2, 2)) return levels[3].gen();
          return R(h2, "sm", { text: `U-şəkilli boruda su və ${n1} (ρ = ${r1} kq/m³) var. Bir qolda ${n1} su ilə sərhədləşir, digər qolda yalnız su var. Sərhəddən yuxarı ${n1} sütununun hündürlüyü ${h1} sm-dir. Digər qolda suyun üst səthi sərhəd səviyyəsindən neçə sm yuxarıdadır?`,
            solution: `Sərhəd səviyyəsində təzyiqlər bərabərdir: ρ_su·g·h_su = ρ·g·h → h_su = ${r1}·${h1}/1000 = ${F(h2)} sm.` });
        }
        if (kind === "cive") {
          const d = rnd(1, 8), hw = 13.6 * d;
          return R(d, "sm", { text: `U-şəkilli borunun hər iki qolunda civə var. Qollardan birinə hündürlüyü ${F(hw)} sm olan su sütunu tökdülər. Qollarda civənin səviyyələri arasındakı fərq neçə sm olar? (ρ_civə = 13600 kq/m³)`,
            solution: `Civənin aşağı səviyyəsində təzyiqlər bərabərdir: ρ_su·h_su = ρ_civə·Δh → Δh = 1000·${F(hw)}/13600 = ${d} sm.` });
        }
        if (kind === "ro") {
          let hw, hx, rho; do { hw = pick([10, 15, 20, 24, 30, 36, 40, 50]); hx = pick([8, 10, 12, 16, 20, 25, 30, 32, 40]); rho = 1000 * hw / hx; } while (hx === hw || rho % 10 !== 0 || rho > 3000);
          return R(rho, "kq/m³", { text: `Rabitəli qabların bir qolunda ayrılma sərhəddindən ${hw} sm hündürlüyündə su, digər qolunda ${hx} sm hündürlüyündə naməlum maye durur. Mayenin sıxlığı nə qədərdir?`,
            solution: `ρ_su·h_su = ρ·h → ρ = 1000·${hw}/${hx} = ${F(rho)} kq/m³.` });
        }
        const [n1, r1] = pick([["bitki yağı", 900], ["kerosin", 800], ["benzin", 700]]);
        let ho, hw, d; do { ho = pick([10, 20, 30, 40, 50, 60]); hw = r1 * ho / 1000; d = ho - hw; } while (!nice(hw, 2));
        return R(d, "sm", { text: `U-şəkilli boruda su var. Qollardan birinə ${ho} sm hündürlüyündə ${n1} (ρ = ${r1} kq/m³) tökdülər. Tökülən mayenin üst səthi digər qolda suyun üst səthindən neçə sm yuxarıdadır?`,
          solution: `Yağın altındakı suyun səviyyəsində təzyiqlər bərabərdir. Digər qolda həmin səviyyədən yuxarı suyun hündürlüyü: h_su = ${r1}·${ho}/1000 = ${F(hw)} sm. Fərq: ${ho} − ${F(hw)} = ${F(d)} sm.` });
      } },
    { id: "press", ad: "Paskal, hidravlik press", izah: "Paskal: qapalı mayedə təzyiq hər istiqamətdə eyni ötürülür. Press: F₁/S₁ = F₂/S₂. Qüvvədə nə qədər qazanırsansa, yolda o qədər itirirsən: S₁l₁ = S₂l₂.",
      gen() {
        const kind = pick(["F2", "F2", "yuk", "yol", "nasos", "d", "lever"]);
        const S1s = [5, 10, 20, 25, 50];
        if (kind === "F2") {
          let S1, S2, F1, F2; do { S1 = pick(S1s); S2 = pick([100, 200, 250, 400, 500, 1000, 2000]); F1 = pick([20, 40, 50, 80, 100, 150, 200, 250]); F2 = F1 * S2 / S1; } while (S2 <= S1 || !nice(F2, 2) || F2 > 100000);
          return R(F2, "N", { text: `Hidravlik pressin kiçik porşeninin sahəsi ${S1} sm², böyüyünün sahəsi ${S2} sm²-dir. Kiçik porşenə ${F1} N qüvvə təsir edir. Böyük porşendə qüvvə nə qədərdir?`,
            solution: `Təzyiq eynidir: F₁/S₁ = F₂/S₂ → F₂ = ${F1}·${S2}/${S1} = ${F(F2)} N.` });
        }
        if (kind === "yuk") {
          let S1, k, m, F1; do { S1 = pick(S1s); k = pick([20, 40, 50, 100, 200, 250, 400]); m = pick([500, 800, 1000, 1200, 1500, 2000, 2500]); F1 = m * g / k; } while (!nice(F1, 2) || F1 > 2000);
          return R(F1, "N", { text: `Avtomobil qaldırıcısında böyük porşenin sahəsi kiçiyinkindən ${k} dəfə çoxdur. ${m} kq kütləli avtomobili qaldırmaq üçün kiçik porşenə ən azı nə qədər qüvvə təsir etməlidir? (Porşenlərin çəkisi nəzərə alınmır.)`,
            solution: `Böyük porşendə lazım olan qüvvə F₂ = mg = ${m * g} N. Qüvvə sahəyə mütənasibdir: F₁ = F₂/${k} = ${F(F1)} N.` });
        }
        if (kind === "yol") {
          let S1, S2, l1, l2; do { S1 = pick(S1s); S2 = pick([100, 200, 250, 500, 1000]); l1 = pick([10, 20, 25, 30, 40, 50]); l2 = l1 * S1 / S2; } while (S2 <= S1 || !nice(l2, 2));
          return R(l2, "sm", { text: `Hidravlik pressin porşenlərinin sahələri ${S1} sm² və ${S2} sm²-dir. Kiçik porşen ${l1} sm aşağı düşəndə böyük porşen neçə sm qalxar?`,
            solution: `Mayenin həcmi saxlanır: S₁l₁ = S₂l₂ → l₂ = ${S1}·${l1}/${S2} = ${F(l2)} sm.` });
        }
        if (kind === "nasos") {
          let S1, S2, l1, n, H; do { S1 = pick(S1s); S2 = pick([100, 200, 250, 500, 1000]); l1 = pick([10, 20, 25, 40, 50]); n = rnd(5, 40); H = n * l1 * S1 / S2; } while (S2 <= S1 || !nice(H, 2) || H > 60);
          return R(n, "dəfə", { text: `Hidravlik qaldırıcının porşenlərinin sahələri ${S1} sm² və ${S2} sm²-dir. Kiçik porşeni hər dəfə ${l1} sm aşağı basırlar (yolda mayenin itkisi yoxdur). Yükü ${F(H)} sm qaldırmaq üçün porşeni neçə dəfə basmaq lazımdır?`,
            solution: `Bir basışda böyük porşen l₂ = l₁S₁/S₂ = ${l1}·${S1}/${S2} = ${F(l1 * S1 / S2)} sm qalxır. Lazım olan basış: ${F(H)}/${F(l1 * S1 / S2)} = ${n}.` });
        }
        if (kind === "d") {
          let d1, k, F1; do { d1 = pick([2, 3, 4, 5]); k = pick([2, 3, 4, 5, 6, 8, 10]); F1 = pick([20, 30, 40, 50, 60, 100]); } while (false);
          const F2 = F1 * k * k;
          return R(F2, "N", { text: `Hidravlik pressin silindrlərinin diametrləri ${d1} sm və ${d1 * k} sm-dir. Kiçik porşenə ${F1} N qüvvə təsir edir. Böyük porşendə qüvvə nə qədərdir?`,
            solution: `Sahə diametrin kvadratı ilə mütənasibdir: S₂/S₁ = (${d1 * k}/${d1})² = ${k * k}. F₂ = ${F1}·${k * k} = ${F(F2)} N.` });
        }
        let a, b, S1, S2, Fh, F2, F1; do { a = pick([1, 2, 3]); b = pick([6, 8, 10, 12]); Fh = pick([20, 30, 40, 50, 60, 100]); S1 = pick(S1s); S2 = pick([100, 200, 250, 500, 1000]); F1 = Fh * b / a; F2 = F1 * S2 / S1; } while (S2 <= S1 || !nice(F2, 2) || F2 > 200000);
        return R(F2, "N", { text: `Qolu olan əl pressində əl qolun uzun ucuna ${Fh} N qüvvə ilə basır; qolun dayaq nöqtəsindən əlin basdığı nöqtəyə qədər məsafə ${b} sm, kiçik porşenin bərkidildiyi nöqtəyə qədər məsafə ${a} sm-dir. Porşenlərin sahələri ${S1} sm² və ${S2} sm²-dir. Böyük porşendə qüvvə nə qədərdir?`,
          solution: `Qolun momentləri: F₁·${a} = ${Fh}·${b} → F₁ = ${F(F1)} N (kiçik porşenə). Press: F₂ = F₁·S₂/S₁ = ${F(F1)}·${S2}/${S1} = ${F(F2)} N.` });
      } },
    // FRİTL, 4 Dec 2026: manometers on a gas container, several liquids in a U-tube
    { id: "mano", ad: "Manometr", izah: "Açıq manometr: qazın təzyiqi = atmosfer ± səviyyələr fərqinin təzyiqi (qaz tərəfdə maye aşağıdadırsa +, yuxarıdadırsa −). Ucu bağlı (vakuumlu) manometr qazın tam təzyiqini birbaşa göstərir. Çox mayeli U-boruda ən aşağı sərhəd səviyyəsində iki qolun təzyiqi bərabərdir: hər qolda o səviyyədən yuxarıdakı sütunların ρh-larını topla.",
      gen() {
        const kind = pick(["acig", "acig", "su", "iki", "iki", "kpa", "uc"]);
        if (kind === "acig") {
          const hh = pick([20, 40, 50, 60, 80, 100, 120, 150, 200]), up = Math.random() < .5, p = 760 + (up ? hh : -hh);
          return R(p, "mm Hg", { text: `Qaz balonuna açıq civə manometri qoşulub. Manometrin açıq qolunda civə balon tərəfdəki qoldan ${hh} mm ${up ? "yuxarıdadır" : "aşağıdadır"}. Atmosfer təzyiqi 760 mm Hg-dir. Balondakı qazın təzyiqi neçə mm Hg-dir?`,
            solution: up ? `Açıq qolda civə yuxarıdadır: qaz civəni atmosferdən güclü itələyir. p = p₀ + h = 760 + ${hh} = ${p} mm Hg.` : `Açıq qolda civə aşağıdadır: qazın təzyiqi atmosferdən azdır. p = p₀ − h = 760 − ${hh} = ${p} mm Hg.` });
        }
        if (kind === "su") {
          const d = pick([5, 10, 15, 20, 25, 30, 40, 50, 60, 80]), up = Math.random() < .5, p = 100 + (up ? 1 : -1) * d / 10;
          return R(p, "kPa", { text: `Qaz borusuna su ilə doldurulmuş açıq U-şəkilli manometr qoşulub. Açıq qolda su boru tərəfdəki qoldan ${d} sm ${up ? "yuxarıdadır" : "aşağıdadır"}. Atmosfer təzyiqi 100 kPa-dır. Borudakı qazın təzyiqi neçə kPa-dır? (ρ_su = 1000 kq/m³, g = 10 m/s²)`,
            solution: `Səviyyələr fərqinin təzyiqi: ρgΔh = 1000·10·${F(d / 100)} = ${F(100 * d)} Pa = ${F(d / 10)} kPa. ${up ? "Açıq qolda su yuxarıdadır, qazın təzyiqi atmosferdən böyükdür" : "Açıq qolda su aşağıdadır, qazın təzyiqi atmosferdən kiçikdir"}: p = 100 ${up ? "+" : "−"} ${F(d / 10)} = ${F(p)} kPa.` });
        }
        if (kind === "iki") {
          const h1 = pick([4, 5, 6, 8, 10, 12, 14, 16, 20]), up = Math.random() < .5, p0 = pick([72, 73, 74, 75, 76]), h2 = p0 + (up ? h1 : -h1);
          if (Math.random() < .5) return R(h2, "sm", { text: `Qaz balonuna iki civə manometri qoşulub. Birincisi açıqdır: onun açıq qolunda civə balon tərəfdəki qoldan ${h1} sm ${up ? "yuxarıdadır" : "aşağıdadır"}. İkincisinin uzaq qolu yuxarıdan bağlıdır, civənin üstündə vakuum var. Atmosfer təzyiqi ${p0} sm Hg-dir. İkinci manometrin bağlı qolunda civə balon tərəfdəki qoldan neçə sm yuxarıdadır?`,
            solution: `Açıq manometrdən: p_qaz = p₀ ${up ? "+" : "−"} h₁ = ${p0} ${up ? "+" : "−"} ${h1} = ${h2} sm Hg. Vakuumlu qolda civənin üstündə təzyiq yoxdur, ona görə səviyyələr fərqi qazın tam təzyiqinə bərabərdir: h₂ = ${h2} sm.` });
          return R(p0, "sm Hg", { text: `Qaz balonuna iki civə manometri qoşulub. Birincisi açıqdır: onun açıq qolunda civə balon tərəfdəki qoldan ${h1} sm ${up ? "yuxarıdadır" : "aşağıdadır"}. İkincisinin uzaq qolu yuxarıdan bağlıdır, civənin üstündə vakuum var; bu qolda civə balon tərəfdəkindən ${h2} sm yuxarıdadır. Atmosfer təzyiqi neçə sm Hg-dir?`,
            solution: `Vakuumlu manometr qazın tam təzyiqini göstərir: p_qaz = ${h2} sm Hg. Açıq manometrdə ${up ? "qaz tərəfdə civə aşağıdadır: p_qaz = p₀ + h₁ → p₀ = " + h2 + " − " + h1 : "qaz tərəfdə civə yuxarıdadır: p_qaz = p₀ − h₁ → p₀ = " + h2 + " + " + h1} = ${p0} sm Hg.` });
        }
        if (kind === "kpa") {
          const hh = pick([100, 200, 250, 300, 500, 600, 750, 800, 900, 1000, 1500]), p = 0.136 * hh;
          return R(p, "kPa", { text: `Ucu bağlı (bağlı qolunda vakuum olan) civə manometri qabdakı qazın təzyiqini ölçür: civə səviyyələrinin fərqi ${hh} mm-dir. Qazın təzyiqi neçə kPa-dır? (ρ_civə = 13600 kq/m³, g = 10 m/s²)`,
            solution: `Vakuumlu manometr tam təzyiqi göstərir: p = ρgh = 13600·10·${F(hh / 1000)} = ${F(p * 1000)} Pa = ${F(p)} kPa.` });
        }
        let a, b; do { a = rnd(1, 4); b = rnd(1, 3); } while (false);
        const h2 = 13.6 * a, h3 = 17 * b;
        return R(a + b, "sm", { text: `U-şəkilli boruda civə (ρ = 13600 kq/m³) var. Sol qola ${F(h2)} sm hündürlüyündə su, suyun üstünə isə ${h3} sm hündürlüyündə kerosin (ρ = 800 kq/m³) töküldü; sağ qolda yalnız civədir. Sağ qolda civənin səviyyəsi sol qoldakı civə səviyyəsindən neçə sm yuxarıdadır?`,
          solution: `Sol qolda civə–su sərhədi səviyyəsində təzyiqlər bərabərdir. Solda bu səviyyədən yuxarı su və kerosin, sağda yalnız civə sütunu Δh var: ρ_su·h_su + ρ_k·h_k = ρ_civə·Δh → Δh = (1000·${F(h2)} + 800·${h3})/13600 = ${a} + ${b} = ${a + b} sm.` });
      } },
    { id: "sehv", ad: "Səhvi tap", izah: "Həll üç addımdır, birində səhv var. Birinci səhv addım hansıdır?",
      gen() {
        const bad = rnd(0, 2), names = ["1-ci addım", "2-ci addım", "3-cü addım"];
        let task, steps, why;
        if (Math.random() < .5) {
          const hh = pick([5, 8, 10, 15, 20, 30]);
          task = `Göldə ${hh} m dərinlikdə dalğıca təsir edən ümumi təzyiq neçə kPa-dır? Atmosfer təzyiqi 100 kPa, ρ_su = 1000 kq/m³.`;
          steps = [`Suyun təzyiqi: p_su = ρgh = 1000·10·${hh} = ${F(10000 * hh)} Pa.`,
            `Ümumi təzyiq atmosferi də əhatə edir: p = p₀ + p_su = 100000 + ${F(10000 * hh)} = ${F(100000 + 10000 * hh)} Pa.`,
            `kPa-la: p = ${F(100 + 10 * hh)} kPa.`];
          if (bad === 0) steps = [`Suyun təzyiqi: p_su = ρh = 1000·${hh} = ${F(1000 * hh)} Pa.`, `Ümumi təzyiq atmosferi də əhatə edir: p = p₀ + p_su = 100000 + ${F(1000 * hh)} = ${F(100000 + 1000 * hh)} Pa.`, `kPa-la: p = ${F(100 + hh)} kPa.`];
          if (bad === 1) steps = [steps[0], `Ümumi təzyiq suyun təzyiqinə bərabərdir: p = ${F(10000 * hh)} Pa.`, `kPa-la: p = ${F(10 * hh)} kPa.`];
          if (bad === 2) steps[2] = `kPa-la: p = ${F(100 * (100 + 10 * hh))} kPa.`;
          why = [`1-ci addım: p = ρgh, g = 10 m/s² unudulub. Düzü: ${F(10000 * hh)} Pa və cavab ${F(100 + 10 * hh)} kPa.`,
            `2-ci addım: suyun içində atmosfer təzyiqi də qalır: p = p₀ + ρgh. Düz cavab: ${F(100 + 10 * hh)} kPa.`,
            `3-cü addım: 1 kPa = 1000 Pa, yəni 1000-ə bölürük. ${F(100000 + 10000 * hh)} Pa = ${F(100 + 10 * hh)} kPa.`][bad];
        } else {
          let F1, S1, S2, F2; do { F1 = pick([20, 30, 40, 50, 100, 150]); S1 = pick([5, 10, 20, 25]); S2 = pick([1, 2, 4, 5, 10]); F2 = F1 * 100 * S2 / S1; } while (!nice(F2, 2) || 100 * S2 <= S1);
          task = `Hidravlik pressin kiçik porşeninin sahəsi ${S1} sm², böyüyünün sahəsi ${S2} dm²-dir. Kiçik porşenə ${F1} N qüvvə təsir edir. Böyük porşendə qüvvə nə qədərdir?`;
          steps = [`Paskal qanunu: mayedə təzyiq hər yerdə eynidir, p₁ = p₂.`,
            `F₁/S₁ = F₂/S₂ → F₂ = F₁·S₂/S₁. Sahələri eyni vahidə gətirək: ${S2} dm² = ${100 * S2} sm².`,
            `F₂ = ${F1}·${100 * S2}/${S1} = ${F(F2)} N.`];
          if (bad === 0) steps = [`Paskal qanunu: mayedə qüvvə eyni ötürülür, F₁ = F₂.`, `Deməli böyük porşendə də ${F1} N qüvvə var.`, `F₂ = ${F1} N.`];
          if (bad === 1) steps = [steps[0], `F₁/S₁ = F₂/S₂ → F₂ = F₁·S₁/S₂. Sahələri eyni vahidə gətirək: ${S2} dm² = ${100 * S2} sm².`, `F₂ = ${F1}·${S1}/${100 * S2} = ${F(+(F1 * S1 / (100 * S2)).toFixed(5))} N.`];
          if (bad === 2) steps = [steps[0], `F₁/S₁ = F₂/S₂ → F₂ = F₁·S₂/S₁.`, `F₂ = ${F1}·${S2}/${S1} = ${F(+(F1 * S2 / S1).toFixed(5))} N.`];
          why = [`1-ci addım: bərabər olan qüvvə yox, təzyiqdir. Düzü: F₂ = ${F(F2)} N.`,
            `2-ci addım: böyük porşenin sahəsi böyükdür, qüvvə də çox olmalıdır: F₂ = F₁·S₂/S₁. Düz cavab: ${F(F2)} N.`,
            `3-cü addım: dm² və sm² qarışdırılıb; 1 dm² = 100 sm². Düz cavab: ${F(F2)} N.`][bad];
        }
        const text = h("div", {}, h("p", {}, task), h("ol", { class: "oy-steps" }, ...steps.map(st => h("li", {}, st))));
        return { text, choices: names, correct: bad, show: names[bad], solution: why };
      } },
    { id: "heyat", ad: "Həyatdan", izah: "Daban, fil, bənd, sualtı gəmi, kokteyl borusu — hamısı təzyiqdir.",
      gen() {
        const kind = pick(["daban", "fil", "bend", "lyuk", "qule", "boru", "qan"]);
        if (kind === "daban") {
          let m, S, p; do { m = pick([48, 50, 55, 60]); S = pick([1, 2, 4, 5]); p = m * g / (S / 1e4) / 1000; } while (!nice(p, 3));
          return R(p, "kPa", { text: `Çəkisi ${m * g} N olan qız yüksək dabanlı ayaqqabıda bir ayaq üstündə dayanıb. Dabanın yerlə toxunma sahəsi ${S} sm²-dir (ağırlığın hamısı dabana düşür). Yerə təzyiq nə qədərdir? Cavabı kPa ilə yaz.`,
            solution: `S = ${S} sm² = ${F(S / 1e4)} m². p = F/S = ${m * g}/${F(S / 1e4)} = ${F(p * 1000)} Pa = ${F(p)} kPa. Bu, filin təzyiqindən dəfələrlə böyükdür!` });
        }
        if (kind === "fil") {
          let m, S, p; do { m = pick([4000, 4800, 5000, 6000, 6400]); S = pick([200, 250, 300, 400, 500]); p = m * g / (4 * S / 1e4) / 1000; } while (!nice(p, 3));
          return R(p, "kPa", { text: `Fil dörd ayaq üstündə durur, kütləsi ${m} kq, hər ayağın sahəsi ${S} sm²-dir. Yerə təzyiq nə qədərdir? Cavabı kPa ilə yaz.`,
            solution: `Ümumi sahə: 4·${S} = ${4 * S} sm² = ${F(4 * S / 1e4)} m². p = mg/S = ${m * g}/${F(4 * S / 1e4)} = ${F(p * 1000)} Pa = ${F(p)} kPa.` });
        }
        if (kind === "bend") {
          const hh = pick([10, 20, 25, 30, 40, 50, 60, 80]), p = hh * 10;
          return R(p, "kPa", { text: `Bəndin arxasındakı su ${hh} m dərinlikdədir. Bəndin dibində suyun təzyiqi (atmosfersiz) nə qədərdir? Cavabı kPa ilə yaz.`,
            solution: `p = ρgh = 1000·10·${hh} = ${F(p * 1000)} Pa = ${F(p)} kPa. Bənd divarının dibi yuxarısından qat-qat qalın olur.` });
        }
        if (kind === "lyuk") {
          let hh, S, Fv; do { hh = pick([20, 30, 40, 50, 80, 100, 150, 200]); S = pick([200, 300, 400, 500, 600, 800, 1000]); Fv = 1000 * g * hh * S / 1e4; } while (!nice(Fv, 2));
          return R(Fv, "N", { text: `Sualtı qayığın lyukunun sahəsi ${S} sm²-dir, o, ${hh} m dərinlikdədir (lyukun ölçüsü dərinliyə nisbətən kiçikdir). Qayığın içində təzyiq atmosfer təzyiqinə bərabərdir. Suyun lyuka təsir edən xalis qüvvəsi nə qədərdir?`,
            solution: `Atmosfer təzyiqi hər iki tərəfdə var və sönür. Xalis təzyiq ρgh = 1000·10·${hh} = ${F(10000 * hh)} Pa. F = pS = ${F(10000 * hh)}·${F(S / 1e4)} = ${F(Fv)} N.` });
        }
        if (kind === "qule") {
          const hh = pick([10, 15, 20, 25, 30, 40]), z = pick([2, 3, 5]), p = (hh + z) * 10;
          return R(p, "kPa", { text: `Su qülləsində suyun səviyyəsi yer səthindən ${hh} m yuxarıdadır. Binanın zirzəmisindəki kran yer səthindən ${z} m aşağıdadır. Kranda su təzyiqi (atmosfersiz) nə qədərdir? Cavabı kPa ilə yaz.`,
            solution: `Kranla qüllədəki su səviyyəsi arasındakı şaquli məsafə: ${hh} + ${z} = ${hh + z} m. p = ρgh = 1000·10·${hh + z} = ${F(p * 1000)} Pa = ${F(p)} kPa.` });
        }
        if (kind === "boru") {
          const hh = pick([0.2, 0.25, 0.3, 0.4, 0.5]), dp = 1000 * g * hh / 1000;
          return R(dp, "kPa", { text: `Kokteyl borusu ilə suyu ${F(hh * 100)} sm hündürlüyə qaldırmaq üçün ağızda təzyiq atmosfer təzyiqindən neçə kPa az olmalıdır? (ρ_su = 1000 kq/m³)`,
            solution: `Atmosfer suyu borunun içində itələyir; təzyiq fərqi ρgh-a bərabər olmalıdır: Δp = 1000·10·${F(hh)} = ${F(dp * 1000)} Pa = ${F(dp)} kPa.` });
        }
        const hh = pick([80, 100, 110, 120, 130, 140]), p = 0.136 * hh;
        return R(p, "kPa", { text: `Həkim qan təzyiqini ölçür: yuxarı (sistolik) təzyiq ${hh} mm Hg-dir. Bu, neçə kPa-dır? (ρ_civə = 13600 kq/m³, g = 10 m/s²)`,
          solution: `p = ρgh = 13600·10·${F(hh / 1000)} = ${F(p * 1000)} Pa = ${F(p)} kPa.` });
      } },
  ];

  // ---- exam format (father, 15 Nov 2026): RFO / lyceum mock — 10 A–E questions, every one with a figure, several steps;
  // the wrong options are the answers of typical mistakes. Questions 2, 3 and 10 also use "Nyuton qanunları" (force balance, weight),
  // question 7 uses "Moment" (lever), question 8 uses "İş və güc".
  const { ae, again } = Oyun;
  const svgEl = s => { const d = document.createElement("div"); d.innerHTML = s; return d.firstChild; };
  const ok1 = (x, d = 2) => isFinite(x) && x > 0 && nice(x, d);
  const mc = (o, rest) => o && { ...rest, ...o, show: o.choices[o.correct] };
  const U_ = u => x => F(+x.toFixed(4)) + " " + u;
  // ==figs-begin==
  const INK = "var(--ink,#1c2433)", ACC = "var(--accent,#2c4a8a)", MUT = "var(--muted,#5b6578)", PAP = "var(--sheet,#fff)", VEC = "var(--vec,#b4561b)", WAT = "var(--accent-soft,#e6ecf7)", GRD = "var(--grid,#e3e7ee)";
  const fx = n => +(+n).toFixed(1);
  const Ln = (x1, y1, x2, y2, c = INK, w = 2, ex = "") => `<line x1="${fx(x1)}" y1="${fx(y1)}" x2="${fx(x2)}" y2="${fx(y2)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"${ex}/>`;
  const Tx = (x, y, s, a = "middle", c = INK, sz = 13) => `<text x="${fx(x)}" y="${fx(y)}" text-anchor="${a}" font-size="${sz}" font-weight="700" fill="${c}" font-family="inherit">${s}</text>`;
  const Pa = (d, fill = "none", c = INK, w = 2, ex = "") => `<path d="${d}" fill="${fill}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${ex}/>`;
  const Rc = (x, y, w, h, fill = PAP, c = INK, sw = 2, ex = "") => `<rect x="${fx(x)}" y="${fx(y)}" width="${fx(w)}" height="${fx(h)}" fill="${fill}" stroke="${c}" stroke-width="${sw}"${ex}/>`;
  const Ar = (x1, y1, x2, y2, c = VEC, w = 2.5) => Ln(x1, y1, x2, y2, c, w, ` marker-end="url(#tzq-ar)"`);
  const Dm = (x1, y1, x2, y2) => Ln(x1, y1, x2, y2, MUT, 1.5, ` marker-start="url(#tzq-ar)" marker-end="url(#tzq-ar)"`);
  const Ds = (x1, y1, x2, y2) => Ln(x1, y1, x2, y2, MUT, 1.2, ` stroke-dasharray="4 3"`);
  const Fl = (d, a) => `<path d="${d}" ${a} stroke="none"/>`;                       // liquid fill without outline
  const LQ = { su: `fill="${WAT}"`, yağ: `fill="${VEC}" fill-opacity=".3"`, civə: `fill="${MUT}" fill-opacity=".55"` };
  const Sv = (w, hh, inner, aria) => `<svg viewBox="0 0 ${w} ${hh}" class="oy-svg" role="img" aria-label="${aria}"><defs><marker id="tzq-ar" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="9" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="context-stroke"/></marker></defs>${inner}</svg>`;
  // 1. U-tube: oil poured into the left arm, water level in the right arm rises by x
  function figU(nm) { const yO = 40, yI = 108, yR = 54, y0 = 81;
    return Sv(300, 185, Fl(`M101 ${yI} H139 V138 Q139 147 150 147 H170 Q181 147 181 138 V${yR} H219 V156 Q219 171 204 171 H116 Q101 171 101 156 Z`, LQ.su) + Fl(`M101 ${yO} H139 V${yI} H101 Z`, LQ.yağ)
      + Pa("M100 20 V156 Q100 172 116 172 H204 Q220 172 220 156 V20") + Pa("M140 20 V138 Q140 148 150 148 H170 Q180 148 180 138 V20")
      + Ds(6, y0, 245, y0) + Tx(6, y0 + 14, "ilkin səviyyə", "start", MUT, 11)
      + Dm(88, yO, 88, yI) + Ds(88, yO, 100, yO) + Ds(88, yI, 100, yI) + Tx(82, 66, "h", "end")
      + Dm(160, y0, 160, yI) + Ds(140, yI, 165, yI) + Tx(167, 99, "x", "start")
      + Dm(235, yR, 235, y0) + Ds(220, yR, 242, yR) + Tx(243, 73, "x", "start")
      + Tx(120, 62, nm === "bitki yağı" ? "yağ" : nm, "middle", INK, 10) + Tx(200, 120, "su"), `U-şəkilli boru: sol qolda ${nm} sütunu, sağ qolda su; ilkin səviyyə qırıq xətlə göstərilib`); }
  // 2. hydraulic press, the small piston is h higher than the big one
  function figPress2() {
    return Sv(270, 175, Fl("M41 50 H79 V134 H141 V100 H249 V159 H41 Z", LQ.su) + Pa("M40 30 V160 H250 V80") + Pa("M80 30 V135 H140 V80")
      + Rc(41, 44, 38, 6) + Rc(141, 94, 108, 6) + Rc(46, 22, 28, 22) + Tx(60, 38, "m₁", "middle", INK, 12) + Rc(165, 60, 60, 34) + Tx(195, 82, "m₂ = ?", "middle", INK, 12)
      + Ds(80, 50, 124, 50) + Ds(112, 100, 141, 100) + Dm(118, 50, 118, 100) + Tx(112, 80, "h", "end")
      + Tx(60, 95, "S₁") + Tx(195, 130, "S₂"), "Hidravlik press: kiçik porşen böyük porşenə nisbətən h hündürlükdə yuxarıdadır; kiçik porşenin üstündə m₁, böyüyünün üstündə m₂ yükü"); }
  // 3. vertical cylinder: piston of mass m on water, atmosphere on top
  function figCyl(nm) {
    return Sv(260, 200, Fl("M91 72 H179 V181 H91 Z", LQ.su) + Pa("M90 30 V182 H180 V30") + Rc(91, 58, 88, 14) + Tx(135, 69, "m", "middle", INK, 12)
      + Ar(105, 8, 105, 52) + Ar(135, 8, 135, 52) + Ar(165, 8, 165, 52) + Tx(190, 26, "p₀", "start") + Tx(135, 135, nm)
      + Ds(180, 72, 210, 72) + Ds(180, 182, 210, 182) + Dm(205, 72, 205, 182) + Tx(213, 132, "h", "start"), `Şaquli silindr: üstdə kütləsi m olan porşen, altında ${nm}, porşenin üstündə atmosfer təzyiqi p₀`); }
  // 4. graph p(h): straight line from 100 kPa, one grid point marked
  function figGraph(s, h1) { const p1 = 100 + s * h1, X = h => 50 + h * 20, Y = p => 200 - p * 0.85; let g = "";
    for (let h = 0; h <= 10; h += 2) g += Ln(X(h), 200, X(h), Y(200), GRD, 1) + Tx(X(h), 214, h, "middle", MUT, 10);
    for (let p = 0; p <= 200; p += 20) g += Ln(50, Y(p), 250, Y(p), GRD, 1) + Tx(44, Y(p) + 3.5, p, "end", MUT, 10);
    return Sv(300, 235, g + Ln(50, 200, 262, 200) + Ln(50, 200, 50, 22) + Tx(56, 16, "p, kPa", "start") + Tx(266, 204, "h, m", "start")
      + Ln(X(0), Y(100), X(10), Y(100 + 10 * s), ACC, 2.5) + Ds(X(h1), Y(p1), X(h1), 200) + Ds(50, Y(p1), X(h1), Y(p1)) + `<circle cx="${X(h1)}" cy="${fx(Y(p1))}" r="4" fill="${VEC}"/>`,
      "Açıq mayedə təzyiqin dərinlikdən asılılıq qrafiki: düz xətt, başlanğıcda 100 kPa; bir nöqtə işarələnib"); }
  // 5. manometer: sealed left arm with gas, open right arm; levels shifted by x from the initial level
  function figMano(gasLow, liq) { const y0 = 95, d = 20, yL = gasLow ? y0 + d : y0 - d, yR = gasLow ? y0 - d : y0 + d; let dots = "";
    [[100, 44], [116, 40], [110, 58], [122, 52], [102, 70], [120, 72]].forEach(([x, y]) => { if (y < yL - 6) dots += `<circle cx="${x}" cy="${y}" r="1.8" fill="${MUT}"/>`; });
    return Sv(300, 195, Fl(`M91 ${yL} H129 V140 Q129 149 140 149 H160 Q171 149 171 140 V${yR} H209 V152 Q209 169 192 169 H108 Q91 169 91 152 Z`, LQ[liq]) + dots
      + Pa("M90 30 V152 Q90 170 108 170 H192 Q210 170 210 152 V30") + Pa("M130 30 V140 Q130 150 140 150 H160 Q170 150 170 140 V30") + Ln(90, 30, 130, 30, INK, 3)
      + Tx(82, 60, "qaz", "end") + Ar(190, 8, 190, 28) + Tx(198, 18, "p₀", "start")
      + Ds(60, y0, 242, y0) + Tx(244, y0 - 2, "ilkin", "start", MUT, 11) + Tx(244, y0 + 11, "səviyyə", "start", MUT, 11)
      + Dm(70, y0, 70, yL) + Ds(70, yL, 90, yL) + Tx(63, (y0 + yL) / 2 + 4, "x", "end") + Dm(222, y0, 222, yR) + Ds(210, yR, 228, yR) + Tx(229, (y0 + yR) / 2 + 4, "x", "start"),
      "U-şəkilli manometr: sol qol yuxarıdan bağlıdır və qaz var, sağ qol açıqdır; hər qolda maye ilkin səviyyədən x qədər sürüşüb"); }
  // 6. mercury U-tube: water in the left arm, oil in the right arm
  function figThree() { const yL = 130, yR = 108;
    return Sv(280, 215, Fl(`M81 ${yL} H119 V152 Q119 161 130 161 H150 Q161 161 161 152 V${yR} H199 V168 Q199 185 182 185 H98 Q81 185 81 168 Z`, LQ.civə) + Fl(`M81 30 H119 V${yL} H81 Z`, LQ.su) + Fl(`M161 48 H199 V${yR} H161 Z`, LQ.yağ)
      + Pa("M80 20 V168 Q80 186 98 186 H182 Q200 186 200 168 V20") + Pa("M120 20 V152 Q120 162 130 162 H150 Q160 162 160 152 V20")
      + Tx(100, 82, "su") + Tx(180, 84, "kerosin", "middle", INK, 10) + Tx(140, 178, "civə", "middle", INK, 12)
      + Dm(58, 30, 58, yL) + Ds(58, 30, 81, 30) + Ds(58, yL, 81, yL) + Tx(52, 84, "h₁", "end")
      + Dm(222, 48, 222, yR) + Ds(200, 48, 228, 48) + Ds(200, yR, 228, yR) + Tx(230, 82, "h₂", "start")
      + Dm(140, yR, 140, yL) + Ds(119, yL, 140, yL) + Ds(140, yR, 161, yR) + Tx(140, 102, "Δh"), "U-şəkilli boruda civə: sol qolda su sütunu h₁, sağ qolda kerosin sütunu h₂; civənin səviyyələri arasındakı fərq Δh"); }
  // 7. hand lever (pivot at the left wall) pushes the small piston; l₂/l₁ = k
  function figLever(k) { const xf = 25, xh = 270, xa = xf + (xh - xf) / k;
    return Sv(300, 175, Fl(`M${fx(xa - 14)} 100 H${fx(xa + 14)} V149 H196 V100 H284 V164 H${fx(xa - 14)} Z`, LQ.su) + Pa(`M${fx(xa - 15)} 85 V165 H285 V85`) + Pa(`M${fx(xa + 15)} 85 V150 H195 V85`)
      + Rc(xa - 14, 94, 28, 6) + Rc(196, 94, 88, 6) + Rc(215, 66, 50, 28) + Tx(240, 85, "m = ?", "middle", INK, 12)
      + Ln(17, 8, 17, 70, INK, 4) + Ln(xf, 26, xh + 8, 26, INK, 5) + `<circle cx="${xf}" cy="26" r="4" fill="${PAP}" stroke="${INK}" stroke-width="2"/>` + Ln(xa, 28, xa, 94, INK, 3)
      + Ar(xh, 2, xh, 22) + Tx(xh + 8, 14, "F", "start")
      + Dm(xf, 40, xa, 40) + Tx((xf + xa) / 2, 54, "l₁") + Ds(xh, 29, xh, 66) + Dm(xf, 62, xh, 62) + Tx(62, 76, "l₂")
      + Tx(xa, 130, "S₁") + Tx(240, 130, "S₂"), "Hidravlik press: əl qolun ucuna F qüvvəsi ilə basır, qol porşenin çubuğunu itələyir; l₁ və l₂ dayaqdan olan məsafələr; böyük porşenin üstündə yük"); }
  // 8. press: force F₁ on the small piston, the load m is raised by H
  function figPress8() {
    return Sv(280, 175, Fl("M51 70 H89 V139 H151 V70 H249 V154 H51 Z", LQ.su) + Pa("M50 50 V155 H250 V50") + Pa("M90 50 V140 H150 V50")
      + Rc(51, 64, 38, 6) + Rc(151, 64, 98, 6) + Rc(175, 34, 50, 30) + Tx(200, 54, "m", "middle", INK, 12)
      + Ar(70, 22, 70, 60) + Tx(78, 36, "F₁", "start") + Ar(264, 64, 264, 30) + Tx(270, 52, "H", "start") + Tx(70, 110, "S₁") + Tx(200, 125, "S₂"),
      "Hidravlik qaldırıcı: kiçik porşenə F₁ qüvvəsi təsir edir, böyük porşenin üstündəki yük H hündürlüyə qalxır"); }
  // 9. vertical wall holding water: pressure grows linearly with depth
  function figWall() {
    let a = ""; [.25, .5, .75, 1].forEach(f => { a += Ar(60 + 70 * f, 40 + 130 * f, 63, 40 + 130 * f, VEC, 2); });
    return Sv(280, 195, Fl("M60 40 H230 V170 H60 Z", LQ.su) + Ln(60, 40, 230, 40, ACC, 2) + Rc(40, 20, 20, 150, PAP, INK, 2) + Ln(36, 170, 240, 170, INK, 3) + a + Ds(60, 40, 130, 170)
      + Tx(190, 110, "su") + Tx(50, 12, "divar", "middle", INK, 11) + Ds(232, 40, 256, 40) + Ds(232, 170, 256, 170) + Dm(250, 40, 250, 170) + Tx(258, 110, "H", "start")
      + Tx(140, 188, "divarın eni b şəklə perpendikulyardır", "middle", MUT, 11), "Şaquli divar və onun arxasındakı su: dərinlik H; divara təsir edən təzyiq dərinliyə görə düz xətlə artır"); }
  // 10. vessel widening upwards (frustum): bottom width 40, top width 40·√r
  function figFlare(r) { const cx = 140, bw = 40, tw = 40 * Math.sqrt(r), tl = cx - tw / 2, tr = cx + tw / 2, bl = cx - bw / 2, br = cx + bw / 2;
    return Sv(280, 200, Fl(`M${fx(tl)} 45 L${bl} 165 H${br} L${fx(tr)} 45 Z`, LQ.su) + Pa(`M${fx(tl)} 45 L${bl} 165 H${br} L${fx(tr)} 45`) + Ln(tl, 45, tr, 45, ACC, 2)
      + Tx(cx, 68, "S₂") + Tx(cx, 112, "su") + Tx(cx, 156, "S₁") + Ds(tr, 45, 258, 45) + Ds(br, 165, 258, 165) + Dm(252, 45, 252, 165) + Tx(260, 110, "h", "start"),
      "Yuxarıya doğru genişlənən qab: dibinin sahəsi S₁, suyun səthinin sahəsi S₂, su qatının hündürlüyü h"); }
  // the new figures get a viewBox fitted to their content with the same 12-unit margin on every side
  const SvB = (vb, inner, aria) => Sv(0, 0, inner, aria).replace('viewBox="0 0 0 0"', `viewBox="${vb}"`);
  // 11. gas container with two mercury manometers: an open one (left) and one with vacuum above the mercury (right)
  function figTwoMano(up) { const yIn = 128, d = 22, yOut = up ? yIn - d : yIn + d, yIn2 = 140, yOut2 = 58, Hg = MUT;
    const U = (x1, x2, top1, top2) => Pa(`M${x1} ${top1} V160 Q${x1} 176 ${x1 + 16} 176 H${x2 - 16} Q${x2} 176 ${x2} 160 V${top2}`, "none", INK, 12) + Pa(`M${x1} ${top1} V160 Q${x1} 176 ${x1 + 16} 176 H${x2 - 16} Q${x2} 176 ${x2} 160 V${top2}`, "none", PAP, 8);
    const M = (x1, x2, y1, y2) => Pa(`M${x1} ${y1} V160 Q${x1} 176 ${x1 + 16} 176 H${x2 - 16} Q${x2} 176 ${x2} 160 V${y2}`, "none", Hg, 8);
    return SvB("14 -9 313 220", U(40, 90, 26, 64) + Pa("M90 64 V60 H126", "none", INK, 12) + Pa("M90 66 V60 H128", "none", PAP, 8) + M(40, 90, yOut, yIn)
      + U(230, 280, 64, 30) + Pa("M230 64 V60 H194", "none", INK, 12) + Pa("M230 66 V60 H192", "none", PAP, 8) + M(230, 280, yIn2, yOut2) + Ln(272, 30, 288, 30, INK, 3)
      + `<circle cx="160" cy="64" r="36" fill="${WAT}" stroke="${INK}" stroke-width="2"/>` + Tx(160, 69, "qaz")
      + Ar(40, 4, 40, 22) + Tx(48, 14, "p₀", "start") + Tx(280, 20, "vakuum", "middle", MUT, 11)
      + Ds(40, yOut, 108, yOut) + Ds(60, yIn, 108, yIn) + Dm(104, Math.min(yIn, yOut), 104, Math.max(yIn, yOut)) + Tx(110, (yIn + yOut) / 2 + 4, "h₁", "start")
      + Ds(212, yIn2, 300, yIn2) + Ds(280, yOut2, 300, yOut2) + Dm(296, yOut2, 296, yIn2) + Tx(304, (yIn2 + yOut2) / 2 + 4, "h₂", "start")
      + Tx(65, 196, "açıq manometr", "middle", MUT, 11) + Tx(255, 196, "bağlı manometr", "middle", MUT, 11),
      "Qaz balonuna iki civə manometri qoşulub: soldakı açıqdır (səviyyələr fərqi h₁), sağdakının uzaq qolu bağlıdır və civənin üstündə vakuum var (səviyyələr fərqi h₂)"); }
  // 12. mercury U-tube: water and kerosene on top of each other in the left arm, mercury only in the right arm
  function figStackU() { const yL = 150, yR = 124, yW = 88, yK = 44;
    return SvB("29 8 228 191", Fl(`M81 ${yL} H119 V152 Q119 161 130 161 H150 Q161 161 161 152 V${yR} H199 V168 Q199 185 182 185 H98 Q81 185 81 168 Z`, LQ.civə) + Fl(`M81 ${yW} H119 V${yL} H81 Z`, LQ.su) + Fl(`M81 ${yK} H119 V${yW} H81 Z`, LQ.yağ)
      + Pa("M80 20 V168 Q80 186 98 186 H182 Q200 186 200 168 V20") + Pa("M120 20 V152 Q120 162 130 162 H150 Q160 162 160 152 V20")
      + Tx(100, 124, "su") + Tx(100, 70, "kerosin", "middle", INK, 10) + Tx(140, 178, "civə", "middle", INK, 12)
      + Dm(58, yW, 58, yL) + Ds(58, yW, 81, yW) + Ds(58, yL, 81, yL) + Tx(52, 124, "h₁", "end") + Dm(58, yK, 58, yW) + Ds(58, yK, 81, yK) + Tx(52, 70, "h₂", "end")
      + Dm(222, yR, 222, yL) + Ds(200, yR, 228, yR) + Ds(119, yL, 228, yL) + Tx(230, 141, "Δh", "start"),
      "U-şəkilli boruda civə: sol qolda civənin üstündə su sütunu h₁, onun üstündə kerosin sütunu h₂; sağ qolda yalnız civə; civənin səviyyələri arasındakı fərq Δh"); }
  // ==figs-end==
  // FRİTL, 4 Dec 2026: two manometers on one gas container
  const qTwoMano = () => again(() => {
    const h1 = pick([4, 5, 6, 8, 10, 12, 14, 16, 18, 20]), up = Math.random() < .5, s = up ? 1 : -1;
    if (Math.random() < .5) {
      const p0 = 76, h2 = p0 + s * h1, w = [p0 - s * h1, p0, h1, 760 + s * h1]; if (![h2, ...w].every(v => ok1(v, 1))) return null;
      return mc(ae(h2, w, U_("sm")), { svg: svgEl(figTwoMano(up)), text: `Qaz balonuna iki civə manometri qoşulub (şəkil). Soldakı açıqdır: onun açıq qolunda civə balon tərəfdəki qoldan h₁ = ${h1} sm ${up ? "yuxarıdadır" : "aşağıdadır"}. Sağdakının uzaq qolu yuxarıdan bağlıdır və orada civənin üstündə vakuum var. Atmosfer təzyiqi 76 sm Hg-dir. Sağ manometrdə civə səviyyələrinin fərqi h₂ neçə sm-dir?`,
        solution: `Açıq manometr: ${up ? "açıq qolda civə yuxarıdadır, qazın təzyiqi atmosferdən böyükdür" : "açıq qolda civə aşağıdadır, qazın təzyiqi atmosferdən kiçikdir"}: p_qaz = p₀ ${up ? "+" : "−"} h₁ = 76 ${up ? "+" : "−"} ${h1} = ${h2} sm Hg. Bağlı manometrdə civənin üstündə təzyiq yoxdur (vakuum), ona görə səviyyələr fərqi qazın tam təzyiqini göstərir: h₂ = ${h2} sm. Tələlər: işarəni səhv seçmək (${F(w[0])} sm), bağlı manometrin atmosferi göstərdiyini düşünmək (76 sm), hər iki manometrin eyni fərqi göstərdiyini düşünmək (${h1} sm), p₀-ı 760 götürüb sm ilə mm-i qarışdırmaq (${F(w[3])} sm).` });
    }
    const p0 = pick([70, 72, 73, 74, 75, 77, 78]), h2 = p0 + s * h1, w = [h2 + s * h1, h2, h1, h2 - 2 * s * h1];
    if (![p0, ...w].every(v => ok1(v, 1))) return null;
    return mc(ae(p0, w, U_("sm Hg")), { svg: svgEl(figTwoMano(up)), text: `Qaz balonuna iki civə manometri qoşulub (şəkil). Soldakı açıqdır: onun açıq qolunda civə balon tərəfdəki qoldan h₁ = ${h1} sm ${up ? "yuxarıdadır" : "aşağıdadır"}. Sağdakının uzaq qolu yuxarıdan bağlıdır və orada civənin üstündə vakuum var; bu manometrdə civə səviyyələrinin fərqi h₂ = ${h2} sm-dir. Atmosfer təzyiqi neçə sm Hg-dir?`,
      solution: `Bağlı (vakuumlu) manometr qazın tam təzyiqini göstərir: p_qaz = h₂ = ${h2} sm Hg. Açıq manometrdə ${up ? "açıq qolda civə yuxarıdadır: p_qaz = p₀ + h₁ → p₀ = h₂ − h₁" : "açıq qolda civə aşağıdadır: p_qaz = p₀ − h₁ → p₀ = h₂ + h₁"} = ${h2} ${up ? "−" : "+"} ${h1} = ${p0} sm Hg. Tələlər: işarəni səhv seçmək (${F(w[0])} sm Hg), bağlı manometrin atmosferi göstərdiyini düşünmək (${h2} sm Hg), açıq manometrin fərqini atmosfer saymaq (${h1} sm Hg), h₁-i iki dəfə ${up ? "çıxmaq" : "əlavə etmək"} (${F(w[3])} sm Hg).` });
  });
  // FRİTL, 4 Dec 2026: two liquids on top of each other in one arm (FRİTL slip: the columns written into the wrong arms)
  const qStackU = () => again(() => {
    const a = pick([2, 3, 4, 5]), b = pick([1, 2, 3, 4]); if (b >= a) return null;
    const h1 = 13.6 * a, h2 = 17 * b, d = a + b, w = [a, b, a + 1.25 * b, a - b]; if (![d, ...w].every(v => ok1(v, 2))) return null;
    return mc(ae(d, w, U_("sm")), { svg: svgEl(figStackU()), text: `U-şəkilli boruda civə (ρ = 13600 kq/m³) var. Sol qola h₁ = ${F(h1)} sm hündürlüyündə su (ρ = 1000 kq/m³), suyun üstünə h₂ = ${h2} sm hündürlüyündə kerosin (ρ = 800 kq/m³) töküldü; sağ qolda yalnız civədir (şəkil). Sağ qolda civənin səviyyəsi sol qoldakı civə səviyyəsindən neçə sm yuxarıdadır?`,
      solution: `Ən aşağı sərhəd — sol qolda civə ilə suyun sərhədidir; bu səviyyədə iki qolun təzyiqləri bərabərdir. Solda ondan yuxarı su və kerosin, sağda civə sütunu Δh durur: ρ_su·h₁ + ρ_k·h₂ = ρ_civə·Δh. Δh = (1000·${F(h1)} + 800·${h2})/13600 = (${F(1000 * h1)} + ${F(800 * h2)})/13600 = ${a} + ${b} = ${d} sm. Tələlər: kerosini unutmaq (${a} sm), suyu unutmaq (${b} sm), kerosini su saymaq (${F(a + 1.25 * b)} sm), sütunları səhv qollara yazmaq — ρ_civə·Δh + ρ_k·h₂ = ρ_su·h₁ (${a - b} sm).` });
  });
  const IMT0 = [
    // 1. U-tube, oil poured into one arm: how far the water rises in the other arm
    { tip: "qapali", gen: () => again(() => {
      const [nm, rho] = pick([["kerosin", 800], ["bitki yağı", 900], ["benzin", 700]]), ho = pick([10, 15, 20, 25, 30, 35, 40, 50, 60]), hw = rho * ho / 1000, x = hw / 2;
      const w = [hw, ho - hw, ho / 2, (ho - hw) / 2]; if (![x, ...w].every(v => ok1(v, 1))) return null;
      return mc(ae(x, w, U_("sm")), { svg: svgEl(figU(nm)), text: `U-şəkilli borunun qollarının en kəsiyi eynidir, boruda su var. Sol qola ${ho} sm hündürlüyündə ${nm} (ρ = ${rho} kq/m³) tökdülər (maye qarışmır, borudan daşmır). Sağ qolda suyun səviyyəsi ilkin səviyyədən neçə sm yuxarı qalxır?`,
        solution: `Maye–su sərhədi səviyyəsində təzyiqlər bərabərdir: ρ_su·h_su = ρ·h, h_su = ${rho}·${ho}/1000 = ${F(hw)} sm. Bu, sağ qolda suyun səthinin sərhəddən yuxarı olma hündürlüyüdür. Sərhəd ilkin səviyyədən x aşağı düşüb, sağ səth x qalxıb (qolların kəsiyi eynidir): 2x = ${F(hw)}, x = ${F(x)} sm. Tələlər: 2-yə bölməyi unutmaq (${F(hw)} sm), sərbəst səthlər arasındakı fərqi suyun qalxması ilə qarışdırmaq (${ho} − ${F(hw)} = ${F(ho - hw)} sm), «yağ sütununun yarısı» — sıxlıqları nəzərə almamaq (${ho}/2 = ${F(ho / 2)} sm), həmin fərqi də yarıya bölmək (${F((ho - hw) / 2)} sm).` });
    }) },
    // 2. two pistons at different levels in equilibrium
    { tip: "qapali", birlesik: "fiz-nyuton", gen: () => again(() => {
      const S1 = pick([10, 20, 25, 50]), k = pick([4, 5, 10]), S2 = S1 * k, m1 = pick([1, 2, 3, 4, 5, 6, 10]), hh = pick([0.2, 0.25, 0.4, 0.5, 1]), rho = pick([800, 900, 1000]);
      const dm = rho * hh * S2 / 1e4, m2 = k * m1 + dm, w = [k * m1, k * m1 - dm, m1 + dm, k * m1 + rho * hh * S1 / 1e4];
      if (![m2, ...w].every(v => ok1(v, 2))) return null;
      return mc(ae(m2, w, U_("kq")), { svg: svgEl(figPress2()), text: `Hidravlik pressin kiçik porşeninin sahəsi ${S1} sm², böyüyünün sahəsi ${S2} sm²-dir. Kiçik porşen böyük porşenə nisbətən h = ${F(hh)} m yuxarıdadır, qabda ρ = ${rho} kq/m³ olan maye var. Kiçik porşenin üstünə ${m1} kq yük qoyulub. Porşenlərin tarazlıqda qalması üçün böyük porşenin üstünə neçə kq yük qoymaq lazımdır? (Porşenlərin kütləsi nəzərə alınmır, g = 10 m/s².)`,
        solution: `Böyük porşenin səviyyəsində mayenin izafi təzyiqi (atmosfer hər iki porşenin üstündə eynidir, sönür): p_izafi = F₁/S₁ + ρgh (kiçik porşen yuxarıdadır, onun altından h qədər maye sütunu əlavə olunur). F₂ = p_izafi·S₂ = m₂g. m₂ = S₂(m₁/S₁ + ρh) = ${F(S2 / 1e4)}·(${m1}/${F(S1 / 1e4)} + ${rho}·${F(hh)}) = ${F(k * m1)} + ${F(dm)} = ${F(m2)} kq. Tələlər: hündürlük fərqini unutmaq (${F(k * m1)} kq), onu çıxmaq (${F(k * m1 - dm)} kq), sahələrin nisbətini yalnız maye hissəsinə tətbiq etmək (${F(m1 + dm)} kq), maye sütununun hissəsini S₂ əvəzinə kiçik porşenin sahəsi ilə hesablamaq (${F(k * m1 + rho * hh * S1 / 1e4)} kq).` });
    }) },
    // 3. pressure at the bottom under a heavy piston, atmosphere on top
    { tip: "qapali", birlesik: "fiz-nyuton", gen: () => again(() => {
      const S = pick([50, 100, 200, 250, 500]), m = pick([2, 4, 5, 10, 20, 25]), hh = pick([0.2, 0.3, 0.5, 1, 2]), [nm, rho] = pick([["su", 1000], ["su", 1000], ["bitki yağı", 900]]);
      const pp = 100 * m / S, pl = rho * g * hh / 1000, p = 100 + pp + pl, w = [pp + pl, 100 + pl, 100 + pp, 100 - pp + pl];
      if (![p, ...w].every(v => ok1(v, 2))) return null;
      return mc(ae(p, w, U_("kPa")), { svg: svgEl(figCyl(nm)), text: `Şaquli silindrdə ${nm} (ρ = ${rho} kq/m³) var, onun üstündə sərbəst hərəkət edən porşen dayanıb. Porşenin kütləsi ${m} kq, sahəsi ${S} sm², maye qatının hündürlüyü ${F(hh)} m-dir. Atmosfer təzyiqi 100 kPa, g = 10 m/s². Silindrin dibində təzyiq neçə kPa-dır?`,
        solution: `Porşen tarazlıqdadır: altındakı mayenin üst təzyiqi p₁ = p₀ + mg/S = 100 kPa + ${m}·10/${F(S / 1e4)} Pa = 100 + ${F(pp)} = ${F(100 + pp)} kPa. Dibə qədər maye sütunu əlavə olunur: ρgh = ${rho}·10·${F(hh)} = ${F(pl * 1000)} Pa = ${F(pl)} kPa. p = ${F(100 + pp)} + ${F(pl)} = ${F(p)} kPa. Tələlər: atmosferi unutmaq (${F(pp + pl)} kPa), porşenin çəkisini unutmaq (${F(100 + pl)} kPa), mayenin təzyiqini unutmaq (${F(100 + pp)} kPa), porşenin çəkisini artırmaq əvəzinə çıxmaq (${F(100 - pp + pl)} kPa).` });
    }) },
    // 4. read p(h) off a graph with an intercept, then extend
    { tip: "qapali", minVariety: 10, gen: () => again(() => {
      const s = pick([4, 5, 8, 10]), h1 = pick([2, 4, 5, 6, 8, 10]); if ((s * h1) % 20 !== 0 || s * h1 > 100) return null;
      const p1 = 100 + s * h1, H = pick([12, 15, 20, 25, 30, 40]), p = 100 + s * H, w = [p1 / h1 * H, s * H, p1 + s * H, 100 + s * (H - h1)];
      return mc(ae(p, w, U_("kPa")), { svg: svgEl(figGraph(s, h1)), text: `Qrafikdə açıq mayedə (bircins) təzyiqin dərinlikdən asılılığı verilib. Eyni mayedə ${H} m dərinlikdə təzyiq neçə kPa olar?`,
        solution: `Qrafikdən: h = 0-da p = 100 kPa (atmosfer). Nöqtə: h = ${h1} m, p = ${p1} kPa. ${h1} m-ə təzyiq artımı ${p1} − 100 = ${s * h1} kPa, yəni hər metrə ${s} kPa. ${H} m-də: p = 100 + ${s}·${H} = ${p} kPa. Tələlər: xətti başlanğıcdan keçən saymaq (${F(p1 / h1 * H)} kPa), atmosferi unutmaq (${s * H} kPa), başlanğıc nöqtəni təkrar saymaq (${F(p1 + s * H)} kPa), artımı atmosferdən yox, işarələnmiş nöqtədən sonrakı hissədən hesablamaq (${F(100 + s * (H - h1))} kPa).` });
    }) },
    // 5. manometer with a sealed arm: both levels shifted by x
    { tip: "qapali", gen: () => again(() => {
      const [nm, rho, key] = pick([["su", 1000, "su"], ["kerosin", 800, "yağ"], ["civə", 13600, "civə"]]), x = pick([2, 3, 4, 5, 6, 8, 10, 15, 20, 25]), low = Math.random() < .5, s = low ? 1 : -1;
      const e = rho * g * x / 100 / 1000, d = 2 * e, p = 100 + s * d, w = [100 + s * e, 100 - s * d, d, 100 - s * e];
      if (![p, ...w].every(v => ok1(v, 2))) return null;
      return mc(ae(p, w, U_("kPa")), { svg: svgEl(figMano(low, key)), text: `U-şəkilli manometrin sol qolu yuxarıdan bağlıdır və orada qaz var, sağ qolu açıqdır; qolların en kəsiyi eynidir. Manometrdə ${nm} (ρ = ${rho} kq/m³) var. Sol qolda maye ilkin səviyyədən ${x} sm ${low ? "aşağı düşüb, sağ qolda eyni qədər qalxıb" : "yuxarı qalxıb, sağ qolda eyni qədər düşüb"}. Atmosfer təzyiqi 100 kPa-dır. Qazın təzyiqi neçə kPa-dır?`,
        solution: `Səviyyələr arasındakı fərq iki dəfə çoxdur: Δh = 2x = ${2 * x} sm = ${F(2 * x / 100)} m. Hidrostatik fərq: ρgΔh = ${rho}·10·${F(2 * x / 100)} = ${F(d * 1000)} Pa = ${F(d)} kPa. ${low ? "Qaz tərəfdə maye aşağıdadır, deməli qazın təzyiqi atmosferdən böyükdür" : "Qaz tərəfdə maye yuxarıdadır, deməli qazın təzyiqi atmosferdən kiçikdir"}: p = 100 ${low ? "+" : "−"} ${F(d)} = ${F(p)} kPa. Tələlər: Δh əvəzinə x götürmək (${F(100 + s * e)} kPa), işarəni səhv seçmək (${F(100 - s * d)} kPa), izafi təzyiqin modulunu mütləq təzyiq saymaq (${F(d)} kPa), həm x götürmək, həm işarəni səhv seçmək (${F(100 - s * e)} kPa).` });
    }) },
    // 6. three liquids in a U-tube: water, kerosene, mercury
    { tip: "qapali", minVariety: 10, gen: () => again(() => {
      const hw = pick([20, 24, 25, 30, 32, 36, 40, 44, 48, 50, 60]), dl = pick([1, 2, 3]), ho = 1.25 * hw - 17 * dl, w = [1.25 * hw, hw - dl, 1.25 * hw + 17 * dl, hw - 17 * dl];
      if (![ho, ...w].every(v => ok1(v, 2))) return null;
      return mc(ae(ho, w, U_("sm")), { svg: svgEl(figThree()), text: `U-şəkilli boruda civə (ρ = 13600 kq/m³) var. Sol qola ${hw} sm hündürlüyündə su, sağ qola kerosin (ρ = 800 kq/m³) tökülüb; sol qolda civənin səviyyəsi sağdakından ${dl} sm aşağıdır. Kerosin sütununun hündürlüyü neçə sm-dir?`,
        solution: `Sol qolda civənin səviyyəsində (ən aşağı sərhəd) təzyiqlər bərabərdir: ρ_su·g·h₁ = ρ_k·g·h₂ + ρ_civə·g·Δh. h₂ = (1000·${hw} − 13600·${dl})/800 = ${F(1.25 * hw)} − ${17 * dl} = ${F(ho)} sm. Tələlər: civəni nəzərə almamaq (${F(1.25 * hw)} sm), civənin işarəsini səhv seçmək (${F(1.25 * hw + 17 * dl)} sm), su sütununun hündürlüyünü sıxlıqlar nisbətinə (1000/800) vurmağı unutmaq (${hw} − ${17 * dl} = ${hw - 17 * dl} sm), sıxlıqları ümumiyyətlə nəzərə almamaq (${hw} − ${dl} = ${hw - dl} sm).` });
    }) },
    // 7. hand lever + hydraulic press: load in equilibrium
    { tip: "qapali", birlesik: "fiz-moment", gen: () => again(() => {
      const k = pick([2, 3, 4, 5]), Fh = pick([10, 20, 25, 30, 40, 50]), S1 = pick([10, 20, 25]), S2 = pick([100, 200, 250, 500]), n = S2 / S1;
      const m = Fh * k * n / g, w = [Fh * n / g, Fh * n / k / g, Fh * k / g, Fh * k / n / g];
      if (![m, ...w].every(v => ok1(v, 2))) return null;
      return mc(ae(m, w, U_("kq")), { svg: svgEl(figLever(k)), text: `Əl qolun ucuna F = ${Fh} N qüvvə ilə basır. Qol dayaqdan l₂ məsafədə basılır, porşenin çubuğu dayaqdan l₁ məsafədədir, l₂ = ${k}·l₁. Porşenlərin sahələri S₁ = ${S1} sm² və S₂ = ${S2} sm²-dir. Sistem tarazlıqdadır. Böyük porşenin üstündəki yükün kütləsi neçə kq-dır? (Qolun və porşenlərin kütləsi nəzərə alınmır, g = 10 m/s².)`,
        solution: `Qolun momentləri dayağa nisbətən: F·l₂ = F₁·l₁ → F₁ = F·${k} = ${F(Fh * k)} N (porşenə). Press: F₂ = F₁·S₂/S₁ = ${F(Fh * k)}·${F(n)} = ${F(Fh * k * n)} N. m = F₂/g = ${F(m)} kq. Tələlər: qolu unutmaq (${F(Fh * n / g)} kq), qolun nisbətini tərsinə yazmaq (${F(Fh * n / k / g)} kq), pressi unutmaq (${F(Fh * k / g)} kq), sahələrin nisbətini tərsinə yazmaq (${F(Fh * k / n / g)} kq).` });
    }) },
    // 8. energy conservation in a hydraulic lift: force on the small piston AND the work (answer pairs; needs the area ratio)
    { tip: "qapali", birlesik: "fiz-is-guc", gen: () => again(() => {
      const k = pick([4, 5, 10, 20, 25]), m = pick([10, 20, 25, 40, 50, 100]), H = pick([0.1, 0.2, 0.25, 0.5]), W = m * g, F1 = W / k, A = W * H, l1 = k * H;
      const w = [[F1, A / k], [W, A], [F1, A * k], [W * k, W * k * H]];
      const pr = ([f, a]) => `F₁ = ${F(f)} N, A = ${F(a)} J`;
      if (![F1, A, ...w.flat()].every(v => ok1(v, 2))) return null;
      return mc(ae([F1, A], w, pr), { svg: svgEl(figPress8()), text: `Hidravlik qaldırıcıda böyük porşenin sahəsi kiçik porşeninkindən ${k} dəfə böyükdür. Böyük porşenin üstündəki ${m} kq kütləli yük çox yavaş (kinetik enerji yoxdur) ${F(H)} m hündürlüyə qaldırılır; kiçik porşenə təsir edən F₁ qüvvəsi bütün hərəkət boyu sabitdir. Sürtünmə və itkilər yoxdur, porşenlərin kütləsi nəzərə alınmır, mayenin potensial enerjisi dəyişmir, g = 10 m/s². F₁ qüvvəsi neçə N-dur və o, bu hərəkətdə neçə J iş görür?`,
        solution: `Paskal qanunu: F₁ = F₂/${k} = mg/${k} = ${F(W)}/${k} = ${F(F1)} N. Maye sıxılmır: S₁l₁ = S₂H, kiçik porşenin yolu l₁ = ${k}·H = ${F(l1)} m. A = F₁·l₁ = ${F(F1)}·${F(l1)} = ${F(A)} J. (Yoxlama: itkisiz, yavaş qaldırmada iş yükün potensial enerjisinin artımına bərabərdir: mgH = ${F(W)}·${F(H)} = ${F(A)} J — qüvvə ${k} dəfə kiçikdir, yol ${k} dəfə böyükdür, işdə qazanc yoxdur.) Tələlər: qüvvəni sahələr nisbətinə bölməyi unutmaq, F₁ = mg (${F(W)} N, ${F(A)} J), kiçik porşenin yolunu H götürmək (${F(F1)} N, ${F(F1 * H)} J), işi də sahə nisbətinə vurmaq (${F(F1)} N, ${F(A * k)} J), qüvvəni nisbətə bölmək əvəzinə vurmaq və kiçik porşenin yolunu da H götürmək (${F(W * k)} N, ${F(W * k * H)} J).` });
    }) },
    // 9. force of water on a vertical wall: average pressure ρgH/2
    { tip: "qapali", minVariety: 8, gen: () => again(() => {
      const b = pick([1, 2, 3, 4, 5]), H = pick([2, 3, 4, 5, 6]), Fk = 5 * H * H * b, w = [10 * H * H * b, 10 * H * b, 5 * H * b, (100 + 5 * H) * H * b];
      return mc(ae(Fk, w, U_("kN")), { svg: svgEl(figWall()), text: `Çəndə suyun dərinliyi H = ${H} m-dir. Düzbucaqlı şaquli divarın eni (şəklə perpendikulyar) b = ${b} m-dir; divarın bir tərəfində su, o biri tərəfində hava var; suyun üstündə də, divarın arxasında da atmosfer təzyiqi 100 kPa-dır. Su və havanın divara göstərdiyi təzyiq qüvvələrinin əvəzləyicisi (xalis qüvvə) neçə kN-dur? (Divarın üzərinə yalnız bu iki təzyiq təsir edir.) (ρ = 1000 kq/m³, g = 10 m/s².)`,
        solution: `Atmosfer iki tərəfdən sönür. Su təzyiqi dərinliklə sıfırdan ρgH-a qədər xətti artır, orta təzyiq ρgH/2 = 1000·10·${H}/2 = ${F(5 * H)} kPa. Divarın sahəsi H·b = ${H * b} m². F = (ρgH/2)·Hb = ${F(5 * H)}·${H * b} = ${F(Fk)} kN. Tələlər: dibdəki təzyiqi orta təzyiq saymaq (${F(10 * H * H * b)} kN), orta təzyiqi H·b sahəsinə yox, yalnız b-yə vurmaq (${F(5 * H * b)} kN), dibdəki təzyiqi yalnız b-yə vurmaq (${F(10 * H * b)} kN), su tərəfdəki atmosfer təzyiqini nəzərə alıb divarın arxasındakını unutmaq (${F((100 + 5 * H) * H * b)} kN).` });
    }) },
    // 10. vessel widening upwards: force on the bottom is less than the weight of the water
    { tip: "qapali", birlesik: "fiz-nyuton", gen: () => again(() => {
      const r = pick([4, 9, 16]), S1 = pick([20, 25, 40, 50]), S2 = S1 * r, hh = pick([0.2, 0.3, 0.4, 0.5, 0.6]), V = hh * S1 / 1e4 * (1 + r + Math.sqrt(r)) / 3, m = 1000 * V;
      if (!nice(m, 1) || m <= 0) return null;
      const Fb = 1000 * g * hh * S1 / 1e4, W = m * g, w = [W, 1000 * g * hh * S2 / 1e4, 1000 * g * hh * (S1 + S2) / 2 / 1e4, W - Fb];
      if (![Fb, ...w].every(v => ok1(v, 2))) return null;
      return mc(ae(Fb, w, U_("N")), { svg: svgEl(figFlare(r)), text: `Yuxarıya doğru genişlənən qabda ${F(m)} kq su var. Dibinin sahəsi S₁ = ${S1} sm², suyun səthinin sahəsi S₂ = ${S2} sm², su qatının hündürlüyü h = ${F(hh)} m-dir (ρ = 1000 kq/m³, g = 10 m/s², atmosfer nəzərə alınmır). Suyun qabın dibinə təzyiq qüvvəsi neçə N-dur?`,
        solution: `Dibdə təzyiq yalnız ρgh-dan asılıdır: p = 1000·10·${F(hh)} = ${F(1000 * g * hh)} Pa. F = pS₁ = ${F(1000 * g * hh)}·${F(S1 / 1e4)} = ${F(Fb)} N. Bu, suyun çəkisindən (${F(W)} N) kiçikdir: çəkinin bir hissəsini maili divarlar tutur. Tələlər: çəkini cavab yazmaq (${F(W)} N), səthin sahəsini götürmək (${F(1000 * g * hh * S2 / 1e4)} N), sahələrin ortasını götürmək (${F(1000 * g * hh * (S1 + S2) / 2 / 1e4)} N), çəki ilə dib qüvvəsinin fərqini (${F(W - Fb)} N) cavab yazmaq.` });
    }) },
  ];
  // 10 exam questions; since 4 Dec 2026 slots 5 and 6 draw from a pool (old problem + FRİTL manometer / stacked-liquid problem)
  const one = (...fs) => () => pick(fs)();
  const IMT = { fenn: "fizika", vaxt: 60, suallar: IMT0.map((q, i) => i === 4 ? { tip: "qapali", gen: one(q.gen, qTwoMano) } : i === 5 ? { tip: "qapali", minVariety: 10, gen: one(q.gen, qStackU) } : q) };
  // ==anlama-begin==
  // ---- "anlama" questions (father, 25 Dec 2026; ideas of the TYT question book used at FRİTL, own texts and figures)
  const ANLAMA = (() => {
    const { FC, fig, deyis, sira, siraYaz, besh, hokm, bendli, mixed } = Oyun.anl;
    const q = (o, rest) => ({ ...rest, choices: o.choices, correct: o.correct, show: o.choices[o.correct] });
    const masa = (f, a, b, y) => f.line(a, y, b, y, FC.ink, 3);
    const SH = { duz: [30, 30], gen: [30, 54], dar: [30, 14] }; // half-widths: bottom, top (height 90)
    const yar = (sh, t) => SH[sh][0] + (SH[sh][1] - SH[sh][0]) * t; // half-width at relative height t
    const qab = (f, cx, y, sh, lv) => { // open vessel, water up to relative height lv
      const [b, u] = SH[sh], H = 90;
      if (lv) f.poly([[cx - b, y], [cx + b, y], [cx + yar(sh, lv), y - H * lv], [cx - yar(sh, lv), y - H * lv]], { fill: FC.wat, w: 0, close: true }).line(cx - yar(sh, lv), y - H * lv, cx + yar(sh, lv), y - H * lv, FC.acc);
      f.poly([[cx - u, y - H], [cx - b, y], [cx + b, y], [cx + u, y - H]]);
    };
    const AD = { duz: "düz (silindrik)", gen: "yuxarıya doğru genişlənən", dar: "yuxarıya doğru daralan" };

    // 1. solid frustum turned over
    const ters = () => { const enli = Math.random() < .5, f = fig("Kəsik konus şəkilli cisim masanın üstündə, əvvəl və çevriləndən sonra"), P = (cx, b, u) => f.poly([[cx - b, 100], [cx + b, 100], [cx + u, 40], [cx - u, 40]], { fill: FC.wat, close: true });
      const [b, u] = enli ? [46, 22] : [22, 46]; P(60, b, u); P(210, u, b); masa(f, 0, 270, 101.5); f.arrow(118, 70, 150, 70, FC.mut).text(60, 122, "əvvəl", "middle", FC.mut, 12).text(210, 122, "sonra", "middle", FC.mut, 12);
      return q(deyis(["p", "F"], [enli ? "artır" : "azalır", "dəyişmir"]), { svg: f.svg(), text: `Bərk cisim masanın üstündə ${enli ? "enli" : "ensiz"} oturacağı ilə durur. Onu çevirib ${enli ? "ensiz" : "enli"} oturacağı üstünə qoyurlar. Cismin masaya göstərdiyi təzyiq p və təzyiq qüvvəsi F necə dəyişir?`,
        solution: `Təzyiq qüvvəsi cismin çəkisinə bərabərdir, çevirəndə çəki dəyişmir: F dəyişmir. p = F/S: oturacaq ${enli ? "kiçilir, təzyiq artır" : "böyüyür, təzyiq azalır"}. Tələ: təzyiqlə təzyiq qüvvəsini eyni şey saymaq.` }); };

    // 2. closed vessel with water turned over
    const tersQab = () => { const enli = Math.random() < .5, f = fig("İçində bir az su olan bağlı qab, əvvəl və çevriləndən sonra");
      const Q = (cx, b, u, lv) => { const m = b + (u - b) * lv; f.poly([[cx - b, 110], [cx + b, 110], [cx + m, 110 - 80 * lv], [cx - m, 110 - 80 * lv]], { fill: FC.wat, w: 0, close: true }).line(cx - m, 110 - 80 * lv, cx + m, 110 - 80 * lv, FC.acc).poly([[cx - b, 110], [cx + b, 110], [cx + u, 30], [cx - u, 30]], { close: true }); };
      const [b, u] = enli ? [48, 20] : [20, 48], V = (b, u, t) => { const m = b + (u - b) * t; return t * (b * b + b * m + m * m); }, lv = .45; let t2 = 0; while (V(u, b, t2) < V(b, u, lv)) t2 += .002;
      Q(60, b, u, lv); Q(215, u, b, t2); masa(f, 0, 275, 111.5); f.arrow(122, 70, 152, 70, FC.mut).text(60, 132, "əvvəl", "middle", FC.mut, 12).text(215, 132, "sonra", "middle", FC.mut, 12);
      return q(deyis(["p", "F"], [enli ? "artır" : "azalır", "dəyişmir"]), { svg: f.svg(), text: `Bağlı qabda bir az su var. Qabı çevirib o biri oturacağı üstünə qoyurlar (şəkil). Suyun qabın aşağı oturacağına hidrostatik təzyiqi p və qabın masaya təzyiq qüvvəsi F necə dəyişir?`,
        solution: `Suyun miqdarı eynidir, aşağıda qab ${enli ? "ensizləşir, ona görə su sütunu hündürləşir" : "enliləşir, ona görə su sütunu alçalır"}: p = ρgh ${enli ? "artır" : "azalır"}. Masaya təsir edən qüvvə qabın və suyun birgə çəkisidir, çəki dəyişmir. Tələ: maye təzyiqini çəkiyə görə müəyyən etmək. Maye təzyiqi yalnız ρ, g və h-dan asılıdır.` }); };

    // 3–4. three vessels with equal bottoms: the same level, or the same mass of water
    const ucQab = () => { const sh = mixed(["duz", "gen", "dar"]), kut = Math.random() < .5, tez = Math.random() < .5, f = fig("Dibinin sahəsi eyni olan üç qab: " + sh.map(s => AD[s]).join(", "));
      sh.forEach((s, i) => { const cx = 55 + i * 125; qab(f, cx, 110, s, kut ? 0 : .7); f.text(cx, 132, String(i + 1)); }); masa(f, -5, 365, 111.5);
      const say = v => v === "gen" ? 1 : v === "duz" ? 2 : 3;
      if (kut) return q(sira("p", sh.map(say)), { svg: f.svg(), text: "Üç qabın dibinin sahəsi eynidir. Onlara eyni kütlədə su tökürlər, su heç birindən daşmır. Suyun qabların dibinə təzyiqlərini müqayisə et.",
        solution: `Eyni miqdarda su genişlənən qabda ən alçaq, daralan qabda ən hündür səviyyəyə qalxır. p = ρgh olduğu üçün təzyiq daralan qabda ən böyük, genişlənən qabda ən kiçikdir: ${siraYaz("p", sh.map(say))}. Tələ: suyun kütləsi eynidirsə, təzyiqi də eyni saymaq.` });
      if (tez) return q(sira("F", [1, 1, 1]), { svg: f.svg(), text: "Üç qabın dibinin sahəsi eynidir, suyun səviyyəsi də eynidir. Suyun qabların dibinə təzyiq qüvvələrini müqayisə et.",
        solution: "Dibdə p = ρgh hər üç qabda eynidir. F = pS, sahələr də eynidir: F₁ = F₂ = F₃. Qabın forması və suyun miqdarı bu qüvvəyə təsir etmir. Tələ: çox su olan qabda dibə daha böyük qüvvə düşdüyünü düşünmək (hidrostatik paradoks)." });
      const c = sh.map(s => 4 - say(s));
      return q(sira("F", c), { svg: f.svg(), text: "Üç qabın dibinin sahəsi eynidir, suyun səviyyəsi də eynidir. Qabların öz kütləsi nəzərə alınmır. Qabların masaya təzyiq qüvvələrini müqayisə et.",
        solution: `Masaya təsir edən qüvvə qabdakı suyun çəkisidir. Səviyyə eyni olanda genişlənən qabda su ən çox, daralan qabda ən azdır: ${siraYaz("F", c)}. Tələ: bunu suyun qabın dibinə təzyiq qüvvəsi ilə qarışdırmaq (o, üç qabda eynidir).` }); };

    // 5. tap between two arms of different width
    const kran = () => { const [a, b] = pick([[1, 2], [2, 1], [1, 3], [3, 1], [1, 1]]), sol = Math.random() < .5, w = k => 26 + 18 * k, A = w(a), B = w(b), f = fig("Kranla birləşmiş iki qab, suyun səviyyələri fərqlidir"), yL = sol ? 45 : 95, yR = sol ? 95 : 45, x2 = A + 60;
      f.poly([[0, yL], [A, yL], [A, 130], [0, 130]], { fill: FC.wat, w: 0, close: true }).poly([[x2, yR], [x2 + B, yR], [x2 + B, 130], [x2, 130]], { fill: FC.wat, w: 0, close: true }).poly([[A, 118], [x2, 118], [x2, 130], [A, 130]], { fill: FC.wat, w: 0, close: true });
      f.line(0, yL, A, yL, FC.acc).line(x2, yR, x2 + B, yR, FC.acc).poly([[0, 20], [0, 130], [x2 + B, 130], [x2 + B, 20]]).poly([[A, 20], [A, 118], [x2, 118], [x2, 20]]).line(A + 30, 108, A + 30, 134, FC.vec, 4).text(A + 30, 102, "K", "middle", FC.vec).text(A / 2, 148, "sol").text(x2 + B / 2, 148, "sağ");
      const o = (d, m) => `${d ? "solda düşür, sağda qalxır" : "solda qalxır, sağda düşür"}; ${m === 0 ? "dəyişmələr bərabərdir" : m > 0 ? "sol qabda dəyişmə böyükdür" : "sağ qabda dəyişmə böyükdür"}`;
      const all = [true, false].flatMap(d => [-1, 0, 1].map(m => o(d, m))), m = Math.sign(b - a);
      return q(besh(o(sol, m), all), { svg: f.svg(), text: `Silindrik iki qab K kranı olan nazik boru ilə birləşib, kran bağlıdır. ${a === b ? "Qabların en kəsiyi eynidir." : a < b ? `Sağ qabın en kəsiyinin sahəsi sol qabınkından ${b / a} dəfə böyükdür.` : `Sol qabın en kəsiyinin sahəsi sağ qabınkından ${a / b} dəfə böyükdür.`} Kranı açırlar. Tarazlıq yaranana qədər suyun səviyyələri necə dəyişir? (Borunun həcmi nəzərə alınmır.)`,
        solution: `Su səviyyəsi hündür olan qabdan alçaq olana axır və səviyyələr bərabərləşir: ${sol ? "solda düşür, sağda qalxır" : "solda qalxır, sağda düşür"}. Bir qabdan çıxan həcm o birinə girən həcmə bərabərdir: S₁·Δh₁ = S₂·Δh₂. ${m ? "Ona görə ensiz qabda səviyyə daha çox dəyişir." : "Sahələr eynidir, ona görə dəyişmələr də bərabərdir."}` }); };

    // 6. gas closed in one arm, water added to / taken from the open arm
    const qazQol = () => { const acHund = Math.random() < .5, tok = Math.random() < .5, f = fig("Sol qolu bağlı, içində qaz olan U-şəkilli qab, sağ qolu açıqdır"), yL = acHund ? 100 : 65, yR = acHund ? 60 : 100;
      f.poly([[0, yL], [50, yL], [50, 128], [110, 128], [110, yR], [160, yR], [160, 145], [0, 145]], { fill: FC.wat, w: 0, close: true }).line(0, yL, 50, yL, FC.acc).line(110, yR, 160, yR, FC.acc).poly([[160, 20], [160, 145], [0, 145], [0, 20], [50, 20], [50, 128], [110, 128], [110, 20]])
        .text(25, 45, "qaz").dash(50, yL, 190, yL).dash(160, yR, 190, yR).dim(182, Math.min(yL, yR), 182, Math.max(yL, yR)).text(190, (yL + yR) / 2 + 4, "h", "start").arrow(135, tok ? 0 : 50, 135, tok ? 30 : 18);
      const p = tok ? "artır" : "azalır", dh = acHund === tok ? "artır" : "azalır";
      return q(deyis(["p", "h"], [p, dh]), { svg: f.svg(), text: `Qabın sol qolu bağlıdır və orada qaz var, sağ qolu açıqdır. ${acHund ? "Açıq qolda" : "Qaz olan qolda"} suyun səviyyəsi o biri qoldakından h qədər yuxarıdır. ${tok ? "Açıq qola bir az su əlavə edirlər" : "Açıq qoldan bir az su götürürlər, amma qolların hansında suyun hündür olması dəyişmir"}${tok && !acHund ? "; qaz olan qolda su yenə hündür qalır" : ""}. Temperatur sabitdir. Qazın təzyiqi p və səviyyələr fərqi h necə dəyişir?`,
        solution: `${tok ? "Su əlavə olunanda qaz sıxılır: həcmi azalır, təzyiqi artır" : "Su götürüləndə qaz genişlənir: həcmi artır, təzyiqi azalır"}. ${acHund ? "Açıq qolda su hündürdürsə, p = p₀ + ρgh, yəni h = (p − p₀)/ρg" : "Qaz tərəfdə su hündürdürsə, p = p₀ − ρgh, yəni h = (p₀ − p)/ρg"}: p ${p}sa, h ${dh}. Tələ: h-in həmişə p ilə eyni istiqamətdə dəyişdiyini düşünmək.` }); };

    // 7. Torricelli tube: which actions change the height of the mercury column
    const torr = () => { const f = fig("Torriçelli borusu: civə qabına salınmış boru, civə sütununun hündürlüyü h, yuxarıda vakuum");
      f.poly([[20, 125], [160, 125], [160, 150], [20, 150]], { fill: FC.mut, w: 0, close: true, op: .5 }).poly([[82, 45], [98, 45], [98, 138], [82, 138]], { fill: FC.mut, w: 0, close: true, op: .5 }).poly([[20, 108], [20, 150], [160, 150], [160, 108]]).poly([[82, 138], [82, 10], [98, 10], [98, 138]]).line(82, 45, 98, 45, FC.mut)
        .dash(98, 45, 135, 45).dim(128, 45, 128, 125).text(136, 90, "h", "start").text(106, 24, "vakuum", "start", FC.mut, 11).text(45, 142, "civə", "middle", FC.ink, 12);
      const o = hokm([["borunu şaquldan bir az əymək", false, "şaquli hündürlük eyni qalır, yalnız borudakı civənin uzunluğu artır."], ["daha enli boru götürmək", false, "hündürlük borunun en kəsiyindən asılı deyil."], ["cihazı hündür dağa qaldırmaq", true, "atmosfer təzyiqi azalır, h kiçilir."], ["cihazı dərin şaxtaya endirmək", true, "atmosfer təzyiqi artır, h böyüyür."],
        ["borunun yuxarısına bir az hava buraxmaq", true, "hava civəni aşağı itələyir, h kiçilir."], ["qaba bir az civə əlavə etmək", false, "h qabdakı civənin səthindən ölçülür və yalnız atmosfer təzyiqi ilə müəyyən olunur."], ["civənin yerinə sıxlığı kiçik maye götürmək (boru kifayət qədər uzundur)", true, "h = p₀/ρg: sıxlıq kiçikdirsə, sütun hündürdür."]]);
      return q(o, { svg: f.svg(), text: bendli("Torriçelli təcrübəsində boruda civə sütununun qabdakı civənin səthindən hündürlüyü h-dır, yuxarıda vakuum var. Hər dəfə yalnız bir şey dəyişdirilir:", o.bend, "Bunlardan hansılar h hündürlüyünü dəyişir?"), solution: "p₀ = ρgh, yəni h yalnız atmosfer təzyiqindən və mayenin sıxlığından asılıdır (yuxarıda vakuum qalanda). " + o.niye.replace(/doğrudur/g, "dəyişir").replace(/yanlışdır/g, "dəyişmir") }); };

    // 8. two layers mixed in vessels of different shape
    const qarisiq = () => { const s = pick(["duz", "gen", "dar"]), f = fig("Qabda iki qat maye: üstdə sıxlığı ρ, altda 2ρ; X nöqtəsi sərhəddə, Y nöqtəsi dibdə"), cx = 60, y = 110, a = .4, b = .8, X = t => yar(s, t);
      f.poly([[cx - X(0), y], [cx + X(0), y], [cx + X(a), y - 90 * a], [cx - X(a), y - 90 * a]], { fill: FC.acc, w: 0, close: true, op: .35 }).poly([[cx - X(a), y - 90 * a], [cx + X(a), y - 90 * a], [cx + X(b), y - 90 * b], [cx - X(b), y - 90 * b]], { fill: FC.wat, w: 0, close: true })
        .line(cx - X(a), y - 90 * a, cx + X(a), y - 90 * a, FC.acc, 1.5).line(cx - X(b), y - 90 * b, cx + X(b), y - 90 * b, FC.acc); qab(f, cx, y, s, 0);
      f.text(cx, y - 48, "ρ").text(cx, y - 12, "2ρ").circle(cx + X(a), y - 90 * a, 3.5, FC.vec, FC.vec, 0).circle(cx + X(0) - 8, y - 3, 3.5, FC.vec, FC.vec, 0).text(cx + X(a) + 9, y - 90 * a + 4, "X", "start", FC.vec).text(cx + X(0) + 9, y + 2, "Y", "start", FC.vec);
      const Y = { duz: "dəyişmir", gen: "azalır", dar: "artır" }[s];
      return q(deyis(["X-də", "Y-də"], ["artır", Y]), { svg: f.svg(), text: `${AD[s][0].toUpperCase() + AD[s].slice(1)} qabda bir-birinin üstündə iki maye qatı var: üstdə sıxlığı ρ, altda sıxlığı 2ρ olan maye. Qatların hündürlüyü eynidir. Mayelər qarışdırılıb bircins edilir, ümumi həcm dəyişmir. Mayenin X (sərhəddə) və Y (dibdə) nöqtələrindəki təzyiqi necə dəyişir?`,
        solution: `Qarışığın sıxlığı ρ ilə 2ρ arasındadır. X-in üstündə əvvəl ρ sıxlıqlı maye vardı, indi daha sıx qarışıqdır: X-də təzyiq artır. Dibdə əvvəl təzyiq ρgh + 2ρgh = 3ρgh idi. ${s === "duz" ? "Düz qabda mayelərin həcmləri eynidir, qarışığın sıxlığı 1,5ρ olur: 1,5ρ·g·2h = 3ρgh, dəyişmir." : s === "gen" ? "Genişlənən qabda yüngül mayenin həcmi böyükdür, qarışığın sıxlığı 1,5ρ-dan kiçikdir: dibdə təzyiq azalır." : "Daralan qabda ağır mayenin həcmi böyükdür, qarışığın sıxlığı 1,5ρ-dan böyükdür: dibdə təzyiq artır."} Tələ: kütlə dəyişmir deyə dibdəki təzyiqin həmişə eyni qaldığını düşünmək.` }); };

    // 9. pressure at the bottom while a vessel is filled at a constant rate: find the vessel
    const qrafik = () => { const FO = { "silindr": () => 1, "yuxarıya doğru rəvan genişlənən qab": t => (0.5 + 1.1 * t) ** 2, "yuxarıya doğru rəvan daralan qab": t => (1.6 - 1.2 * t) ** 2, "iki pilləli qab: aşağısı enli, yuxarısı ensiz": t => t < .5 ? 2.2 : .6, "iki pilləli qab: aşağısı ensiz, yuxarısı enli": t => t < .5 ? .6 : 2.2 };
      const ad = pick(Object.keys(FO)), S = FO[ad], f = fig("Suyun qabın dibinə təzyiqinin zamandan asılılıq qrafiki"), N = 60, v = [0]; for (let i = 0; i < N; i++) v.push(v[i] + S((i + .5) / N));
      f.line(0, 110, 165, 110).line(0, 110, 0, 0).arrow(150, 110, 172, 110, FC.ink).arrow(0, 12, 0, -8, FC.ink).text(10, 0, "p", "start").text(172, 126, "t").text(-10, 124, "0").poly(v.map((x, i) => [x / v[N] * 145, 110 - i / N * 95]), { col: FC.vec, w: 2.5 });
      return q(besh(ad, Object.keys(FO)), { svg: f.svg(), text: "Boş qaba su tökürlər, hər saniyədə eyni həcmdə su əlavə olunur. Qrafikdə suyun qabın dibinə təzyiqinin zamandan asılılığı göstərilib. Qabın forması hansıdır?",
        solution: `p = ρgh, ona görə qrafik suyun səviyyəsinin necə qalxdığını göstərir. Qab ensiz olan yerdə səviyyə tez qalxır (qrafik dik), enli olan yerdə yavaş qalxır (qrafik yatıq). Əyri xətt formanın rəvan, sınıq xətt isə birdən dəyişdiyini göstərir. Burada düzgün cavab: ${ad}.` }); };

    // 10. bodies built of equal cubes
    const kublar = () => { const POOL = [[1], [1, 1], [2], [2, 1], [1, 2, 1], [3], [2, 2], [3, 1], [1, 1, 1], [2, 1, 1], [3, 2, 1], [2, 2, 2], [1, 3], [2, 1, 3]], t = Math.random() < .6;
      let c, v; do { c = mixed(POOL).slice(0, 3); v = c.map(a => a.reduce((x, y) => x + y, 0) / (t ? a.length : 1)); } while (new Set(v.map(x => x.toFixed(6))).size === 1 && Math.random() < .8);
      const f = fig("Eyni kublardan yığılmış üç cisim"), a = 22; let x = 0; c.forEach((k, i) => { k.forEach((n, j) => { for (let r = 0; r < n; r++) f.poly([[x + j * a, 90 - r * a], [x + (j + 1) * a, 90 - r * a], [x + (j + 1) * a, 90 - (r + 1) * a], [x + j * a, 90 - (r + 1) * a]], { fill: FC.wat, close: true }); }); f.text(x + k.length * a / 2, 112, String(i + 1)); x += k.length * a + 38; }); masa(f, -12, x - 26, 91.5);
      const S = t ? "p" : "F";
      return q(sira(S, v), { svg: f.svg(), text: `Eyni bircins kublardan üç cisim yığılıb (şəkildə bütün kublar görünür, hər sütun masaya söykənir). Cisimlərin masaya ${t ? "orta təzyiqlərini" : "təzyiq qüvvələrini"} müqayisə et.`,
        solution: `${t ? "p = F/S: kubların sayını aşağı sıradakı kubların sayına böl" : "Təzyiq qüvvəsi çəkiyə bərabərdir: kubların sayını müqayisə et"}. ${c.map((k, i) => { const n = k.reduce((x, y) => x + y, 0); return `${i + 1}-ci cisim: ${n} kub` + (t ? `, oturacaqda ${k.length}` : ""); }).join("; ")}. ${siraYaz(S, v)}. Tələ: ${t ? "yalnız kubların sayına baxmaq" : "oturacağın sahəsini də hesaba qatmaq"}.` }); };

    // 11. a prism cut into two pieces
    const kesmek = () => { const saq = Math.random() < .5, bir = Math.random() < .5, f = fig(saq ? "Düzbucaqlı prizma şaquli müstəvi ilə iki hissəyə kəsilib" : "Düzbucaqlı prizma üfüqi müstəvi ilə iki hissəyə kəsilib"), R = (x, y, w, hh, t) => f.poly([[x, y], [x + w, y], [x + w, y - hh], [x, y - hh]], { fill: FC.wat, close: true }).text(x + w / 2, y - hh / 2 + 5, t);
      if (saq) { const w = bir ? 60 : 30; R(0, 90, 90, 60, ""); f.dash(w, 26, w, 94); f.arrow(104, 60, 134, 60, FC.mut); R(150, 90, w, 60, "1"); R(150 + w + 22, 90, 90 - w, 60, "2"); masa(f, -8, 270, 91.5); }
      else { const t = bir ? 54 : 26; R(0, 90, 60, 80, ""); f.dash(-6, 90 - t, 66, 90 - t); f.arrow(80, 55, 110, 55, FC.mut); R(126, 90, 60, t, "1"); R(208, 90, 60, 80 - t, "2"); masa(f, -8, 276, 91.5); }
      const al = (s, k) => `${s}₁ ${k === 0 ? "=" : k > 0 ? ">" : "<"} ${s}₂`, all = [-1, 0, 1].flatMap(a => [-1, 0, 1].map(b => al("p", a) + ", " + al("F", b))), k = bir ? 1 : -1;
      return q(besh(al("p", saq ? 0 : k) + ", " + al("F", k), all), { svg: f.svg(), text: `Bircins düzbucaqlı prizmanı ${saq ? "şaquli" : "üfüqi"} müstəvi ilə iki hissəyə kəsib, yan-yana masaya qoyurlar (şəkil). Hissələrin masaya təzyiqlərini (p) və təzyiq qüvvələrini (F) müqayisə et.`,
        solution: `Bircins prizmanın təzyiqi p = ρgh, yalnız hündürlükdən asılıdır. ${saq ? "Hündürlüklər eynidir, ona görə təzyiqlər bərabərdir; böyük hissə daha ağırdır, onun təzyiq qüvvəsi böyükdür." : "Oturacaqlar eynidir, hündür hissənin həm çəkisi, həm də təzyiqi böyükdür."} Tələ: ${saq ? "ağır hissənin təzyiqini də böyük saymaq" : "eyni oturacağa görə təzyiqləri bərabər saymaq"}.` }); };

    // 12. hydraulic press: true statements
    const press = () => { const f = fig("Hidravlik pres: ensiz sol porşen, enli sağ porşen, porşenlər eyni səviyyədədir");
      f.poly([[0, 60], [34, 60], [34, 118], [84, 118], [84, 60], [184, 60], [184, 140], [0, 140]], { fill: FC.wat, w: 0, close: true }).poly([[0, 35], [0, 140], [184, 140], [184, 35]]).poly([[34, 35], [34, 118], [84, 118], [84, 35]]).poly([[1, 52], [33, 52], [33, 60], [1, 60]], { fill: FC.pap, close: true }).poly([[85, 52], [183, 52], [183, 60], [85, 60]], { fill: FC.pap, close: true }).poly([[112, 22], [156, 22], [156, 52], [112, 52]], { fill: FC.pap, close: true })
        .text(134, 42, "yük", "middle", FC.ink, 12).arrow(17, 12, 17, 48).text(26, 24, "F", "start", FC.vec);
      const o = hokm([["Porşenlərin altında mayenin təzyiqi eynidir.", true, "Paskal qanununa görə təzyiq hər tərəfə eyni ötürülür."], ["Mayenin böyük porşenə təsir qüvvəsi kiçik porşenə təsir qüvvəsindən böyükdür.", true, "təzyiq eynidir, sahə böyükdür."], ["Kiçik porşen böyük porşendən çox yol gedir.", true, "maye sıxılmır: S₁l₁ = S₂l₂."], ["F qüvvəsinin işi yükü qaldıran qüvvənin işinə bərabərdir.", true, "qüvvədə nə qədər qazanılırsa, yolda o qədər itirilir."],
        ["Pres işdə qazanc verir.", false, "yalnız qüvvədə qazanc var, işdə yoxdur."], ["Böyük porşenin altında mayenin təzyiqi daha böyükdür.", false, "təzyiqlər eynidir."], ["Böyük porşen kiçik porşendən çox yol gedir.", false, "böyük porşen daha az yol gedir."], ["Kiçik porşenin sahəsini kiçiltsək, eyni yükü saxlamaq üçün daha böyük F lazımdır.", false, "F = P·S₁/S₂: S₁ kiçiləndə F də kiçilir."]]);
      return q(o, { svg: f.svg(), text: bendli("Hidravlik presdə kiçik porşenə F qüvvəsi ilə basıb böyük porşenin üstündəki yükü yavaş-yavaş qaldırırlar. Sürtünmə, porşenlərin kütləsi və maye sütununun çəkisi nəzərə alınmır.", o.bend, "Bu fikirlərdən hansılar doğrudur?"), solution: o.niye }); };

    // 13. light pistons at different levels
    const porsen = () => { const solA = Math.random() < .5, enliA = Math.random() < .5, f = fig("Birləşmiş qablarda müxtəlif səviyyədə duran iki yüngül porşen, üstlərində yüklər"), wA = enliA ? 90 : 44, wH = enliA ? 44 : 90, w1 = solA ? wA : wH, w2 = solA ? wH : wA, y1 = solA ? 90 : 55, y2 = solA ? 55 : 90, x2 = w1 + 56, X = x2 + w2;
      f.poly([[0, y1], [w1, y1], [w1, 128], [x2, 128], [x2, y2], [X, y2], [X, 148], [0, 148]], { fill: FC.wat, w: 0, close: true }).poly([[0, 10], [0, 148], [X, 148], [X, 10]]).poly([[w1, 10], [w1, 128], [x2, 128], [x2, 10]]);
      [[0, w1, y1, "1"], [x2, w2, y2, "2"]].forEach(([x, w, y, t]) => f.poly([[x + 1, y - 7], [x + w - 1, y - 7], [x + w - 1, y], [x + 1, y]], { fill: FC.pap, close: true }).poly([[x + w / 2 - 13, y - 31], [x + w / 2 + 13, y - 31], [x + w / 2 + 13, y - 7], [x + w / 2 - 13, y - 7]], { fill: FC.pap, close: true }).text(x + w / 2, y - 14.5, t));
      f.dash(solA ? w1 : 0, solA ? 90 : 90, X + 30, 90).dash(solA ? X : w1, 55, X + 30, 55).dim(X + 22, 55, X + 22, 90).text(X + 31, 77, "h", "start");
      const a = solA ? "1-ci" : "2-ci", b = solA ? "2-ci" : "1-ci";
      const o = hokm([[`Mayenin ${a} porşenin altındakı təzyiqi ${b} porşenin altındakından böyükdür.`, true, `${a} porşen h qədər aşağıdadır, fərq ρgh-dır.`], ["Porşenlərin altında mayenin təzyiqi eynidir.", false, "porşenlər eyni səviyyədə deyil."], ["Hər iki yük götürülsə, yeni tarazlıqda porşenlər eyni səviyyədə olar.", true, "porşenlərin çəkisi yoxdur, birləşmiş qablarda səviyyələr bərabərləşir."], [`${a} porşenin üstünə bir az da yük qoysaq, h artar.`, true, `${a} porşen aşağı düşər, ${b} qalxar.`], [`${b} porşenin üstünə bir az yük qoysaq, h artar.`, false, `${b} porşen aşağı düşər, fərq azalar.`],
        enliA ? [`${a} yük daha ağırdır.`, true, "onun porşeninin həm altındakı təzyiq, həm də sahəsi böyükdür: G = pS."] : [`${a} yük daha ağırdır.`, false, "orada təzyiq böyük, amma porşenin sahəsi kiçikdir: G = pS-ə görə bunu mütləq demək olmur."]]);
      return q(o, { svg: f.svg(), text: bendli(`Birləşmiş qablarda maye çəkisiz və sürtünməsiz iki porşenlə bağlanıb, üstlərində 1 və 2 yükləri var. ${solA === enliA ? "1-ci" : "2-ci"} porşenin sahəsi daha böyükdür. Sistem şəkildəki kimi tarazlıqdadır.`, o.bend, "Bu fikirlərdən hansılar mütləq doğrudur?"), solution: o.niye }); };

    // 14. gas in upside-down tubes that are pushed down or pulled up
    const borular = () => { const asa = Math.random() < .5, k = pick(["iki", "X", "Y"]), f = fig("Suya ağzı aşağı salınmış, içində qaz olan borular"), W = k === "iki" ? 210 : 130; f.poly([[0, 70], [W, 70], [W, 165], [0, 165]], { fill: FC.wat, w: 0, close: true }).line(0, 70, W, 70, FC.acc);
      const boru = (x, t, yi, n) => { f.poly([[x, t], [x + 26, t], [x + 26, 145], [x, 145]], { fill: "var(--paper,#fff)", w: 0, close: true }).poly([[x, yi], [x + 26, yi], [x + 26, 145], [x, 145]], { fill: FC.wat, w: 0, close: true }).line(x, yi, x + 26, yi, FC.acc).poly([[x, 145], [x, t], [x + 26, t], [x + 26, 145]]).text(x + 13, t - 8, n).dash(x + 26, yi, x + 48, yi).dim(x + 41, Math.min(70, yi), x + 41, Math.max(70, yi)); return f.text(x + 49, (70 + yi) / 2 + 4.5, k === "iki" ? (n === "X" ? "h₁" : "h₂") : "h", "start", FC.ink, 12); };
      if (k !== "Y") boru(k === "iki" ? 25 : 40, 5, 38, "X"); if (k !== "X") boru(k === "iki" ? 125 : 40, 20, 105, "Y"); f.poly([[0, 45], [0, 165], [W, 165], [W, 45]]);
      const hX = asa ? "azalır" : "artır", hY = asa ? "artır" : "azalır", p = asa ? "artır" : "azalır", həl = asa ? "Boru aşağı basılanda qaz sıxılır, təzyiqi artır" : "Boru yuxarı qaldırılanda qaz genişlənir, təzyiqi azalır";
      const sX = `X-də su içəridə yuxarıdadır: p = p₀ − ρgh, təzyiq ${p}sa, h ${hX}`, sY = `Y-də su içəridə aşağıdadır: p = p₀ + ρgh, təzyiq ${p}sa, h ${hY}`;
      return q(k === "iki" ? deyis(["h₁", "h₂"], [hX, hY]) : deyis(["p", "h"], [p, k === "X" ? hX : hY]), { svg: f.svg(), text: `Yuxarı ucu bağlı ${k === "iki" ? "X və Y boruları" : k + " borusu"} ağzı aşağı suya salınıb və saxlanır, ${k === "iki" ? "içlərində" : "içində"} qaz var. ${k === "iki" ? "X-də su çöldəki səviyyədən h₁ qədər yuxarıda, Y-də h₂ qədər aşağıdadır" : `Boruda su çöldəki səviyyədən h qədər ${k === "X" ? "yuxarıdadır" : "aşağıdadır"}`}. ${k === "iki" ? "Boruları" : "Borunu"} bir az ${asa ? "aşağı basırlar" : "yuxarı qaldırırlar"}: ağzı suda qalır, daxili səviyyə çöldəki səviyyənin yenə həmin tərəfində qalır. Temperatur sabitdir, qabdakı səviyyə dəyişmir. ${k === "iki" ? "h₁ və h₂" : "Qazın təzyiqi p və h"} necə dəyişir?`,
        solution: `${həl}. ${k === "iki" ? sX + "; " + sY : k === "X" ? sX : sY}. Tələ: ${k === "iki" ? "hər iki boruda h-in eyni istiqamətdə dəyişdiyini" : "h-in dəyişmədiyini"} düşünmək.` }); };

    return [ters, tersQab, ucQab, ucQab, kran, qazQol, torr, qarisiq, qrafik, kublar, kesmek, press, porsen, borular];
  })();
  IMT.anlama = ANLAMA;
  // ==anlama-end==
  levels.push(Oyun.imtLevel(IMT));
  window.__imtahan = IMT;

  window.__levels = levels;
  function start() {
    const oyunEl = document.getElementById("oyun-root"), testEl = document.getElementById("sinaq-root");
    if (!oyunEl || !window.Oyun) return;
    const tabBtn = document.getElementById("tb-sinaq");
    let game = null;
    game = Oyun.mount({
      key: "fiz-tezyiq", title: "Təzyiq, hidrostatik təzyiq, Paskal qanunu", fenn: "fizika", link: "dersler/fiz-tezyiq.html",
      format: "Cavab ədəddir, vahid yanında yazılıb (SI: Pa, kPa, N, m, kq/m³). Onluq kəsr vergül və ya nöqtə ilə: 0,5. g = 10 m/s², atmosfer təzyiqi 100 kPa.",
      levels, imtahan: IMT, oyunEl, testEl, entryEl: document.getElementById("giris-root"),
      entry: { n: 8, min: 10 },
      test: { n: 10, pass: 8, from: ["pres", "pres", "hidro", "hidro", "atm", "rabite", "rabite", "press", "press", "heyat"] },
      goTest: () => SkillyTab("sinaq"), goGame: () => SkillyTab("oyun"), goLesson: () => SkillyTab("d1"),
      onState: st => { if (tabBtn) { tabBtn.classList.toggle("locked", !st.boss.passed); const sm = tabBtn.querySelector("small"); if (sm) sm.textContent = st.boss.passed ? "Sınaq" : "🔒 Sınaq"; } if (game && game.drawTest) game.drawTest(); },
      onPass: () => { try { const b = JSON.parse(localStorage.getItem("skilly-bag") || "[]"); if (!b.includes("dersler/fiz-tezyiq.html")) b.push("dersler/fiz-tezyiq.html"); localStorage.setItem("skilly-bag", JSON.stringify(b)); } catch (e) {} },
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
