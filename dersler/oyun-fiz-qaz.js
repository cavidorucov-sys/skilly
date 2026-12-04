// Fizika · Qazların təzyiqi və qaz qanunu — mastery game levels and the final test.
// Every generator returns a new problem with random numbers: {text, answer|choices+correct, show, solution, unit}.
// SI units, g = 10 m/s², ρ_su = 1000 kq/m³, p₀ = 100 kPa (760 mm Hg only when the problem is in mm Hg), R = 8,31 J/(mol·K), T = t + 273.
// Numbers are chosen so that the answers are "nice": the vessel volume is often k·8,31 L, then R cancels (p = ν·T/k kPa).
(function () {
  const { h } = Oyun;
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = a => a[rnd(0, a.length - 1)];
  const F = v => String(+(+v).toFixed(6)).replace("-", "−").replace(".", ",");          // 0.04 → "0,04"
  const nice = (v, d) => Math.abs(v * 10 ** d - Math.round(v * 10 ** d)) < 1e-7;        // v has at most d decimals
  const R = (v, unit, extra) => { v = +(+v).toFixed(6); return Object.assign({ answer: v, show: F(v), unit, tol: v === 0 ? 0.001 : Math.max(1e-6, Math.abs(v) * 0.005) }, extra); };
  const g = 10;
  // name, molar mass M (kq/mol), M in q/mol
  const GAS = [["vodorod (H₂)", 0.002, 2], ["helium (He)", 0.004, 4], ["azot (N₂)", 0.028, 28], ["oksigen (O₂)", 0.032, 32], ["hava", 0.029, 29], ["karbon qazı (CO₂)", 0.044, 44]];
  const LIQ = [["su", 1000], ["kerosin", 800], ["dəniz suyu", 1030]];
  // temperature pairs (°C) whose kelvin ratio is a short decimal
  const TP = [[27, 127], [27, 327], [7, 77], [7, 147], [-73, 27], [127, 327], [27, -73], [77, 7], [27, 177], [-23, 227], [127, 27], [327, 27], [7, 35], [27, 57], [-3, 27]];
  // temperatures (°C) for which t + 273 is a whole multiple of t (the "forgot the kelvins" trap gives a nice number too)
  const TT = [[7, 280], [21, 294], [39, 312], [91, 364]];
  const Mtxt = gs => `M = ${F(gs[1])} kq/mol`;

  const levels = [
    { id: "derin", ad: "p = p₀ + ρgh", izah: "Mayenin içində tam (mütləq) təzyiq: p = p₀ + ρgh. p₀ = 100 kPa. ρgh paskalla çıxır: toplamadan əvvəl kPa-ya çevir (1 kPa = 1000 Pa). Suda hər 10 m dərinlik təzyiqi 100 kPa artırır.",
      gen() {
        const kind = pick(["tam", "tam", "def", "h", "nisbet", "qab"]);
        if (kind === "tam") {
          const [nm, rho] = pick(LIQ), hh = pick([2, 3, 4, 5, 8, 10, 12, 15, 20, 25, 30, 40, 50]), dp = rho * g * hh / 1000;
          return R(100 + dp, "kPa", { text: `Göldə (maye: ${nm}, ρ = ${rho} kq/m³) ${hh} m dərinlikdə tam təzyiq neçə kPa-dır? (p₀ = 100 kPa, g = 10 m/s²)`,
            solution: `ρgh = ${rho}·10·${hh} = ${F(dp * 1000)} Pa = ${F(dp)} kPa. Tam təzyiq: p = p₀ + ρgh = 100 + ${F(dp)} = ${F(100 + dp)} kPa.` });
        }
        if (kind === "def") {
          const [nm, rho] = pick([["su", 1000], ["kerosin", 800]]), n = pick([2, 3, 4, 5, 6]), hh = (n - 1) * 1e5 / (rho * g);
          return R(hh, "m", { text: `Açıq hovuzda (maye: ${nm}, ρ = ${rho} kq/m³) hansı dərinlikdə tam təzyiq səthdəki atmosfer təzyiqindən ${n} dəfə çox olur? (p₀ = 100 kPa, g = 10 m/s²)`,
            solution: `p₀ + ρgh = ${n}p₀ → ρgh = ${n - 1}p₀ = ${F((n - 1) * 100)} kPa = ${F((n - 1) * 1e5)} Pa. h = ${F((n - 1) * 1e5)}/(${rho}·10) = ${F(hh)} m.` });
        }
        if (kind === "h") {
          const [nm, rho] = pick(LIQ.slice(0, 2)), hh = pick([5, 10, 15, 20, 25, 30, 35, 40, 45, 60]), p = 100 + rho * g * hh / 1000;
          return R(hh, "m", { text: `Göldə (maye: ${nm}, ρ = ${rho} kq/m³) dalğıcın manometri tam təzyiqi ${F(p)} kPa göstərir. Dalğıc neçə metr dərinlikdədir? (p₀ = 100 kPa, g = 10 m/s²)`,
            solution: `ρgh = p − p₀ = ${F(p)} − 100 = ${F(p - 100)} kPa = ${F((p - 100) * 1000)} Pa. h = ${F((p - 100) * 1000)}/(${rho}·10) = ${hh} m.` });
        }
        if (kind === "nisbet") {
          let h1, h2, k; do { h1 = pick([0, 5, 10, 15, 20, 30]); h2 = pick([10, 15, 20, 30, 40, 50, 70, 90]); k = (100 + 10 * h2) / (100 + 10 * h1); } while (h2 <= h1 || !nice(k, 2));
          return R(k, "", { text: `Dalğıc göldə ${h1 ? h1 + " m dərinlikdən" : "səthdən"} ${h2} m dərinliyə endi. Ona təsir edən tam təzyiq neçə dəfə artdı? (p₀ = 100 kPa, g = 10 m/s², ρ_su = 1000 kq/m³)`,
            solution: `${h1 ? `${h1} m-də p₁ = 100 + ${10 * h1} = ${100 + 10 * h1} kPa` : "Səthdə p₁ = p₀ = 100 kPa"}. ${h2} m-də p₂ = 100 + ${10 * h2} = ${100 + 10 * h2} kPa. p₂/p₁ = ${100 + 10 * h2}/${100 + 10 * h1} = ${F(k)}.${h1 ? ` (Dərinlik ${F(h2 / h1)} dəfə artsa da, təzyiq ${F(k)} dəfə artır: p₀ də var.)` : ""}` });
        }
        const hh = pick([3, 5, 8, 12, 15, 20, 25, 35, 45]);
        return R(100 + 10 * hh, "kPa", { text: `Gölün ${hh} m dərinliyində hava qabarcığı var. Qabarcığın içindəki havanın təzyiqi neçə kPa-dır? (Səthi gərilmə nəzərə alınmır; p₀ = 100 kPa, g = 10 m/s², ρ_su = 1000 kq/m³.)`,
          solution: `Qabarcıqdakı hava ətraf suyun təzyiqi ilə sıxılıb, onun təzyiqi həmin dərinlikdə suyun tam təzyiqinə bərabərdir: p = p₀ + ρgh = 100 + 1000·10·${hh}/1000 = ${100 + 10 * hh} kPa.` });
      } },
    { id: "hal", ad: "pV = (m/M)·R·T", izah: "Hal tənliyi: pV = (m/M)·R·T = νRT, ν = m/M (mol), R = 8,31 J/(mol·K), T = t + 273. m — qazın kütləsi, M — molyar kütlə (kq/mol!). Hamısı SI ilə: V m³-lə, p Pa-la.",
      gen() {
        const kind = pick(["mol", "p", "p", "T", "m", "rho", "nisbet"]);
        if (kind === "mol") {
          const gs = pick(GAS), nu = pick([0.5, 1, 1.5, 2, 2.5, 3, 4, 5, 10]), m = nu * gs[2];
          return R(nu, "mol", { text: `Kütləsi ${F(m)} q olan ${gs[0]} neçə moldur? (${Mtxt(gs)})`,
            solution: `m = ${F(m)} q = ${F(m / 1000)} kq. ν = m/M = ${F(m / 1000)}/${F(gs[1])} = ${F(nu)} mol.` });
        }
        if (kind === "p") {
          let gs, nu, t, T, k, p; do { gs = pick(GAS); nu = pick([0.25, 0.5, 1, 1.5, 2, 2.5, 3, 4, 5]); [t, T] = pick(TT.concat([[27, 300], [127, 400], [-23, 250], [227, 500]])); k = pick([1, 2, 4, 5, 10]); p = nu * T / k; } while (!nice(p, 2));
          const m = nu * gs[2];
          return R(p, "kPa", { text: `Həcmi ${F(8.31 * k)} L olan qapalı qabda kütləsi ${F(m)} q olan ${gs[0]} var, temperatur ${F(t)} °C-dir. Qazın təzyiqi neçə kPa-dır? (Qaz idealdır; R = 8,31 J/(mol·K), ${Mtxt(gs)})`,
            solution: `ν = m/M = ${F(m / 1000)}/${F(gs[1])} = ${F(nu)} mol. T = ${F(t)} + 273 = ${T} K. V = ${F(8.31 * k)} L = ${F(0.00831 * k)} m³. p = νRT/V = ${F(nu)}·8,31·${T}/${F(0.00831 * k)} = ${F(p * 1000)} Pa = ${F(p)} kPa.` });
        }
        if (kind === "T") {
          let nu, t, T, k, p; do { nu = pick([0.5, 1, 2, 4, 5]); [t, T] = pick([[-73, 200], [-23, 250], [27, 300], [127, 400], [227, 500], [327, 600], [7, 280], [77, 350]]); k = pick([1, 2, 4, 5, 10]); p = nu * T / k; } while (!nice(p, 2));
          return R(t, "°C", { text: `Həcmi ${F(8.31 * k)} L olan qapalı qabda ${F(nu)} mol ideal qaz var, təzyiqi ${F(p)} kPa-dır. Qazın temperaturu neçə °C-dir? (R = 8,31 J/(mol·K))`,
            solution: `T = pV/(νR) = ${F(p * 1000)}·${F(0.00831 * k)}/(${F(nu)}·8,31) = ${T} K. t = T − 273 = ${T} − 273 = ${F(t)} °C.` });
        }
        if (kind === "m") {
          let gs, nu, t, T, k, p; do { gs = pick(GAS); nu = pick([0.5, 1, 2, 2.5, 4, 5, 10, 20]); [t, T] = pick([[27, 300], [127, 400], [-23, 250], [227, 500], [7, 280], [77, 350]]); k = pick([1, 2, 5, 10, 20]); p = nu * T / k; } while (!nice(p, 2) || p > 2000);
          return R(nu * gs[2], "q", { text: `Həcmi ${F(8.31 * k)} L olan balonda ${gs[0]} var: təzyiqi ${F(p)} kPa, temperaturu ${F(t)} °C. Balondakı qazın kütləsi neçə qramdır? (Qaz idealdır; R = 8,31 J/(mol·K), ${Mtxt(gs)})`,
            solution: `pV = (m/M)RT → m = pVM/(RT). Əvvəl ν = pV/(RT) = ${F(p * 1000)}·${F(0.00831 * k)}/(8,31·${T}) = ${F(nu)} mol. m = νM = ${F(nu)}·${F(gs[1])} = ${F(nu * gs[1])} kq = ${F(nu * gs[2])} q.` });
        }
        if (kind === "rho") {
          let gs, a, t, T, c, rho; do { gs = pick(GAS); a = pick([1, 2, 3, 4, 5]); [t, T] = pick([[-73, 200], [-23, 250], [127, 400], [227, 500]]); c = a * 1e4 / T; rho = c * gs[1]; } while (!nice(rho, 3));
          return R(rho, "kq/m³", { text: `${gs[0][0].toUpperCase() + gs[0].slice(1)} ${F(t)} °C temperaturda və ${F(8.31 * a)}·10⁴ Pa təzyiqdədir. Onun sıxlığı nə qədərdir? (Qaz idealdır; R = 8,31 J/(mol·K), ${Mtxt(gs)})`,
            solution: `pV = (m/M)RT → ρ = m/V = pM/(RT). T = ${F(t)} + 273 = ${T} K. ρ = ${F(8.31 * a)}·10⁴·${F(gs[1])}/(8,31·${T}) = ${F(c)}·${F(gs[1])} = ${F(rho)} kq/m³.` });
        }
        let g1, g2; do { g1 = pick(GAS); g2 = pick(GAS); } while (g1[2] <= g2[2] || !nice(g1[2] / g2[2], 3));   // g1 is the heavier gas
        const k = g1[2] / g2[2], cap = x => x[0].toUpperCase() + x.slice(1);
        if (Math.random() < .5)
          return R(k, "", { text: `Eyni təzyiqdə və eyni temperaturda iki qaz var: ${g1[0]} və ${g2[0]}. Birincinin sıxlığı ikincinin sıxlığından neçə dəfə çoxdur? (Molyar kütlələr: ${g1[0]} ${F(g1[1])} kq/mol, ${g2[0]} ${F(g2[1])} kq/mol)`,
            solution: `ρ = pM/(RT): p və T eynidir, ona görə ρ ~ M. ρ₁/ρ₂ = M₁/M₂ = ${F(g1[1])}/${F(g2[1])} = ${F(k)}.` });
        return R(k, "", { text: `İki eyni qabda eyni temperaturda eyni kütləli qaz var: birində ${g1[0]}, o birində ${g2[0]}. ${cap(g2[0])} olan qabda təzyiq ${g1[0]} olan qabdakından neçə dəfə çoxdur? (Molyar kütlələr: ${g1[0]} ${F(g1[1])} kq/mol, ${g2[0]} ${F(g2[1])} kq/mol)`,
          solution: `p = (m/M)·RT/V: m, T, V eynidir, ona görə p ~ 1/M. Təzyiqlərin nisbəti molyar kütlələrin tərs nisbətidir: ${F(g1[1])}/${F(g2[1])} = ${F(k)}. (Molyar kütləsi kiçik olan qazın maddə miqdarı çoxdur, ona görə təzyiqi böyükdür.)` });
      } },
    { id: "qanun", ad: "Qaz qanunları", izah: "Qazın kütləsi sabitdirsə: p₁V₁/T₁ = p₂V₂/T₂. T = const: p₁V₁ = p₂V₂; p = const: V₁/T₁ = V₂/T₂; V = const: p₁/T₁ = p₂/T₂. Temperatur həmişə kelvinlə.",
      gen() {
        const kind = pick(["izoterm", "izoterm", "izobar", "izoxor", "izoxorT", "birlesik", "faiz"]);
        if (kind === "izoterm") {
          let p1, V1, V2, p2; do { p1 = pick([100, 120, 150, 200, 250, 300]); V1 = pick([2, 3, 4, 5, 6, 8, 10, 12]); V2 = pick([1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20]); p2 = p1 * V1 / V2; } while (V1 === V2 || !nice(p2, 2));
          if (Math.random() < .5)
            return R(p2, "kPa", { text: `Qaz ${V1} L həcmdə ${p1} kPa təzyiqdədir. Temperatur dəyişmədən həcmi ${V2} L etdilər. Yeni təzyiq neçə kPa-dır? (Qaz qabdan çıxmır.)`,
              solution: `İzotermik proses: p₁V₁ = p₂V₂ → p₂ = ${p1}·${V1}/${V2} = ${F(p2)} kPa. (Həcm ${V2 < V1 ? "azaldı, təzyiq artdı" : "artdı, təzyiq azaldı"}.)` });
          return R(V2, "L", { text: `Qaz ${V1} L həcmdə ${p1} kPa təzyiqdədir. Temperatur dəyişmədən təzyiqi ${F(p2)} kPa etdilər. Yeni həcm neçə litrdir? (Qaz qabdan çıxmır.)`,
            solution: `İzotermik proses: p₁V₁ = p₂V₂ → V₂ = ${p1}·${V1}/${F(p2)} = ${V2} L.` });
        }
        if (kind === "izobar") {
          let V1, t1, t2, V2; do { V1 = pick([2, 3, 4, 5, 6, 8, 10, 12, 20]); [t1, t2] = pick(TP); V2 = V1 * (t2 + 273) / (t1 + 273); } while (!nice(V2, 2));
          return R(V2, "L", { text: `Sürtünməsiz porşenli silindrdə ${V1} L qaz ${F(t1)} °C-dədir. Təzyiq sabit qalmaqla qaz ${F(t2)} °C-yə qədər ${t2 > t1 ? "qızdırıldı" : "soyuduldu"}. Qazın yeni həcmi neçə litrdir?`,
            solution: `İzobar proses: V₁/T₁ = V₂/T₂. T₁ = ${t1 + 273} K, T₂ = ${t2 + 273} K. V₂ = ${V1}·${t2 + 273}/${t1 + 273} = ${F(V2)} L.` });
        }
        if (kind === "izoxor") {
          let p1, t1, t2, p2; do { p1 = pick([100, 120, 150, 200, 240, 250, 300, 400]); [t1, t2] = pick(TP); p2 = p1 * (t2 + 273) / (t1 + 273); } while (!nice(p2, 2));
          return R(p2, "kPa", { text: `Qapalı polad balonda (həcm dəyişmir) qazın təzyiqi ${F(t1)} °C-də ${p1} kPa-dır. Balonun temperaturu ${F(t2)} °C olanda qazın təzyiqi neçə kPa olar?`,
            solution: `İzoxor proses: p₁/T₁ = p₂/T₂. T₁ = ${t1 + 273} K, T₂ = ${t2 + 273} K. p₂ = ${p1}·${t2 + 273}/${t1 + 273} = ${F(p2)} kPa.` });
        }
        if (kind === "izoxorT") {
          let p1, t1, k, T2; do { p1 = pick([100, 150, 200, 240, 300, 400]); t1 = pick([-73, -23, 7, 27, 77, 127]); k = pick([1.2, 1.25, 1.5, 2, 3, 0.5, 0.8, 0.75]); T2 = (t1 + 273) * k; } while (!nice(T2, 0) || !nice(p1 * k, 2) || T2 > 1200);
          return R(T2 - 273, "°C", { text: `Qapalı qabda (həcm sabit) qazın təzyiqi ${F(t1)} °C-də ${p1} kPa-dır. Qazın təzyiqi ${F(p1 * k)} kPa olsun deyə onu hansı temperatura (°C) gətirmək lazımdır?`,
            solution: `p₁/T₁ = p₂/T₂ → T₂ = T₁·p₂/p₁ = ${t1 + 273}·${F(p1 * k)}/${p1} = ${F(T2)} K. t₂ = ${F(T2)} − 273 = ${F(T2 - 273)} °C.` });
        }
        if (kind === "birlesik") {
          let p1, p2, V1, t1, t2, V2; do { p1 = pick([100, 120, 150, 200, 300]); p2 = pick([100, 120, 150, 200, 250, 300, 400]); V1 = pick([2, 3, 4, 5, 6, 8, 10, 12]); [t1, t2] = pick(TP); V2 = V1 * p1 / p2 * (t2 + 273) / (t1 + 273); } while (p1 === p2 || !nice(V2, 2));
          return R(V2, "L", { text: `Qaz ${p1} kPa təzyiqdə və ${F(t1)} °C temperaturda ${V1} L həcm tutur. Qaz ${p2} kPa təzyiqə və ${F(t2)} °C temperatura gətirildi (kütləsi dəyişmir). Yeni həcm neçə litrdir?`,
            solution: `p₁V₁/T₁ = p₂V₂/T₂ → V₂ = V₁·(p₁/p₂)·(T₂/T₁) = ${V1}·(${p1}/${p2})·(${t2 + 273}/${t1 + 273}) = ${F(V2)} L.` });
        }
        const [x, y] = pick([[20, 25], [50, 100], [60, 150], [75, 300], [80, 400], [90, 900]]);
        if (Math.random() < .5)
          return R(y, "%", { text: `Qazın həcmi sabit temperaturda ${x}% azaldıldı (kütlə dəyişmir). Təzyiq neçə faiz artdı?`,
            solution: `V₂ = ${F(1 - x / 100)}V₁. pV = const → p₂ = p₁/${F(1 - x / 100)} = ${F(1 / (1 - x / 100))}p₁. Artım ${F(1 / (1 - x / 100) - 1)}·100% = ${y}% (${x}% yox!).` });
        return R(x, "%", { text: `Sabit temperaturda qazın təzyiqi ${y}% artırıldı (kütlə dəyişmir). Qazın həcmi neçə faiz azaldı?`,
          solution: `p₂ = ${F(1 + y / 100)}p₁. pV = const → V₂ = V₁/${F(1 + y / 100)} = ${F(1 - x / 100)}V₁. Azalma ${x}%.` });
      } },
    { id: "olimp", ad: "Qabarcıq, civə, porşen", izah: "Əvvəl hər halda qazın təzyiqini mexanikadan tap (p₀, ρgh, civə sütunu, porşenin çəkisi), sonra qaz qanununu yaz. Civə sütunu ilə: p₀ = 760 mm Hg, h mm civə = h mm Hg.",
      gen() {
        const kind = pick(["qab", "qabT", "cive", "cive", "porsen", "porsenh", "zeng", "iki"]);
        if (kind === "qab") {
          let hh, V1, V2; do { hh = pick([5, 10, 15, 20, 25, 30, 40, 50, 60, 70, 90]); V1 = pick([0.5, 1, 1.5, 2, 3, 4, 5]); V2 = V1 * (100 + 10 * hh) / 100; } while (!nice(V2, 2));
          if (Math.random() < .5)
            return R(V2, "sm³", { text: `Gölün ${hh} m dərinliyindəki dibindən həcmi ${F(V1)} sm³ olan hava qabarcığı səthə qalxır. Suyun temperaturu hər yerdə eynidir, səthi gərilmə və su buxarı nəzərə alınmır. Səthdə qabarcığın həcmi nə qədərdir? (p₀ = 100 kPa, g = 10 m/s², ρ_su = 1000 kq/m³)`,
              solution: `Dibdə p₁ = p₀ + ρgh = 100 + ${10 * hh} = ${100 + 10 * hh} kPa, səthdə p₂ = 100 kPa. T sabitdir: p₁V₁ = p₂V₂ → V₂ = ${F(V1)}·${100 + 10 * hh}/100 = ${F(V2)} sm³.` });
          const n = pick([2, 3, 4, 5, 6, 8]);
          return R(10 * (n - 1), "m", { text: `Gölün dibindən qalxan hava qabarcığının həcmi səthə çatanda ${n} dəfə artdı. Gölün dərinliyi neçə metrdir? (Suyun temperaturu hər yerdə eynidir, səthi gərilmə nəzərə alınmır; p₀ = 100 kPa, g = 10 m/s², ρ_su = 1000 kq/m³)`,
            solution: `T sabitdir: (p₀ + ρgh)V₁ = p₀·${n}V₁ → ρgh = ${n - 1}p₀ = ${F((n - 1) * 1e5)} Pa → h = ${F((n - 1) * 1e5)}/(1000·10) = ${10 * (n - 1)} m.` });
        }
        if (kind === "qabT") {
          let hh, V1, t1, t2, V2; do { hh = pick([10, 20, 30, 40, 50, 70]); V1 = pick([1, 2, 3, 4, 5]); [t1, t2] = pick([[7, 35], [7, 21], [17, 46]]); V2 = V1 * (100 + 10 * hh) / 100 * (t2 + 273) / (t1 + 273); } while (!nice(V2, 2));
          return R(V2, "sm³", { text: `Gölün ${hh} m dərinliyində suyun temperaturu ${F(t1)} °C, səthdə isə ${F(t2)} °C-dir. Dibdən həcmi ${V1} sm³ olan hava qabarcığı qalxır; qabarcıqdakı havanın temperaturu hər yerdə ətraf suyun temperaturuna bərabərdir. Səthdə qabarcığın həcmi nə qədərdir? (Səthi gərilmə və su buxarı nəzərə alınmır; p₀ = 100 kPa, g = 10 m/s², ρ_su = 1000 kq/m³)`,
            solution: `p₁ = 100 + ${10 * hh} = ${100 + 10 * hh} kPa, T₁ = ${t1 + 273} K; p₂ = 100 kPa, T₂ = ${t2 + 273} K. p₁V₁/T₁ = p₂V₂/T₂ → V₂ = ${V1}·(${100 + 10 * hh}/100)·(${t2 + 273}/${t1 + 273}) = ${F(V2)} sm³.` });
        }
        if (kind === "cive") {
          const OR = { up: ["açıq ucu yuxarı (şaquli)", 1], hor: ["üfüqi", 0], down: ["açıq ucu aşağı (şaquli)", -1] };
          let a, b, hh, l1, l2; do { [a, b] = pick([["up", "down"], ["down", "up"], ["up", "hor"], ["hor", "up"], ["hor", "down"], ["down", "hor"]]); hh = pick([40, 60, 76, 100, 140, 152, 190, 240, 285, 380]); l1 = pick([60, 80, 90, 100, 120, 150, 180, 200, 240]); l2 = l1 * (760 + hh * OR[a][1]) / (760 + hh * OR[b][1]); } while (!nice(l2, 1));
          const pa = 760 + hh * OR[a][1], pb = 760 + hh * OR[b][1];
          return R(l2, "mm", { text: `Bir ucu bağlı, en kəsiyi sabit nazik şüşə boruda uzunluğu ${hh} mm olan civə sütunu havanı bağlayıb. Boru ${OR[a][0]} vəziyyətdə olanda hava sütununun uzunluğu ${l1} mm-dir. Boru ${OR[b][0]} vəziyyətə gətirildi (civə tökülmür, temperatur sabitdir). Hava sütununun uzunluğu neçə mm olar? (p₀ = 760 mm Hg)`,
            solution: `Havanın təzyiqi: ${OR[a][0]} — ${pa} mm Hg, ${OR[b][0]} — ${pb} mm Hg (yuxarı: p₀ + h, üfüqi: p₀, aşağı: p₀ − h). Borunun kəsiyi sabitdir, V ~ l: p₁l₁ = p₂l₂ → l₂ = ${l1}·${pa}/${pb} = ${F(l2)} mm.` });
        }
        if (kind === "porsen") {
          let mp, S, dp; do { mp = pick([2, 5, 10, 15, 20, 25, 40, 50]); S = pick([10, 20, 25, 40, 50, 100]); dp = mp * 100 / S; } while (!nice(dp, 2) || dp >= 100);
          const top = Math.random() < .6;
          return R(top ? 100 + dp : 100 - dp, "kPa", { text: top ? `Şaquli silindrdə qaz yuxarıdan kütləsi ${mp} kq, sahəsi ${S} sm² olan porşenlə bağlanıb; porşen sürtünməsiz hərəkət edir və tarazlıqdadır. Qazın təzyiqi neçə kPa-dır? (p₀ = 100 kPa, g = 10 m/s²)`
              : `Ağzı aşağı çevrilmiş şaquli silindrdə qaz aşağıdan kütləsi ${mp} kq, sahəsi ${S} sm² olan porşenlə bağlanıb (qaz porşenin üstündədir); porşen sürtünməsiz hərəkət edir və tarazlıqdadır. Qazın təzyiqi neçə kPa-dır? (p₀ = 100 kPa, g = 10 m/s²)`,
            solution: `Porşenin çəkisinin yaratdığı təzyiq: m_p·g/S = ${mp}·10/${F(S / 1e4)} = ${F(dp * 1000)} Pa = ${F(dp)} kPa. ${top ? `Porşen yuxarıdadır: qaz həm atmosferi, həm porşeni saxlayır: p = p₀ + m_p·g/S = 100 + ${F(dp)} = ${F(100 + dp)} kPa.` : `Porşen aşağıdadır: atmosfer porşeni yuxarı itələyir, qaz və porşenin çəkisi aşağı: p + m_p·g/S = p₀ → p = 100 − ${F(dp)} = ${F(100 - dp)} kPa.`}` });
        }
        if (kind === "porsenh") {
          let mp, S, mL, h1, p1, p2, h2; do { mp = pick([5, 10, 20, 25, 40, 50]); S = pick([10, 20, 25, 40, 50, 100]); mL = pick([5, 10, 15, 20, 25, 30, 40, 50, 60]); h1 = pick([20, 24, 30, 36, 40, 45, 48, 50, 60]); p1 = 100 + mp * 100 / S; p2 = p1 + mL * 100 / S; h2 = h1 * p1 / p2; } while (!nice(h2, 2) || mp * 100 / S > 100);
          return R(h2, "sm", { text: `Şaquli silindrdə qaz kütləsi ${mp} kq, sahəsi ${S} sm² olan sürtünməsiz porşenlə bağlanıb; porşenin altında qaz sütununun hündürlüyü ${h1} sm-dir. Porşenin üstünə kütləsi ${mL} kq olan yük qoydular. Temperatur sabit qalır. Qaz sütununun yeni hündürlüyü neçə sm-dir? (p₀ = 100 kPa, g = 10 m/s²)`,
            solution: `S = ${F(S / 1e4)} m². p₁ = p₀ + m_p·g/S = 100 + ${F(mp * 100 / S)} = ${F(p1)} kPa. p₂ = p₀ + (m_p + m)g/S = 100 + ${F((mp + mL) * 100 / S)} = ${F(p2)} kPa. T sabit, V ~ h: p₁h₁ = p₂h₂ → h₂ = ${h1}·${F(p1)}/${F(p2)} = ${F(h2)} sm.` });
        }
        if (kind === "zeng") {
          let L, hh, l; do { L = pick([0.5, 1, 1.2, 1.5, 2, 2.4, 3]); hh = pick([2.5, 5, 10, 15, 20, 25, 30, 40]); l = L * 100 / (100 + 10 * hh) * 100; } while (!nice(l, 1) || hh <= l / 100);
          return R(l, "sm", { text: `Hündürlüyü ${F(L)} m olan silindrik qab əvvəl atmosfer təzyiqində tamamilə hava ilə doludur. Qab ağzı aşağı tutulub şaquli vəziyyətdə gölə batırılır; içindəki hava çıxmır. Qabın içindəki suyun səthi gölün səthindən ${F(hh)} m dərinlikdə olanda qabdakı hava sütununun hündürlüyü neçə sm olar? (Temperatur sabitdir, divarların qalınlığı nəzərə alınmır; p₀ = 100 kPa, g = 10 m/s², ρ_su = 1000 kq/m³)`,
            solution: `Əvvəl hava p₀ = 100 kPa təzyiqdə ${F(L)} m hündürlük tuturdu. İçəridəki su səthində təzyiq p = p₀ + ρgh = 100 + ${F(10 * hh)} = ${F(100 + 10 * hh)} kPa. Kəsik sabitdir, V ~ ℓ: p₀L = pℓ → ℓ = ${F(L)}·100/${F(100 + 10 * hh)} = ${F(l / 100)} m = ${F(l)} sm.` });
        }
        let V1, V2, p1, p2, p; do { V1 = pick([1, 2, 3, 4, 5, 6]); V2 = pick([1, 2, 3, 4, 5, 6, 8]); p1 = pick([100, 120, 150, 200, 250, 300, 400, 500]); p2 = pick([100, 120, 150, 200, 250, 300, 400, 500, 600]); p = (p1 * V1 + p2 * V2) / (V1 + V2); } while (p1 === p2 || !nice(p, 2));
        return R(p, "kPa", { text: `Həcmi ${V1} L olan qabda ${p1} kPa təzyiqdə, həcmi ${V2} L olan qabda ${p2} kPa təzyiqdə hava var. Hər iki qabda havanın temperaturu eynidir. Qablar nazik boru ilə birləşdirilib, borudakı kran açıldı. Temperatur dəyişmir, borunun həcmi nəzərə alınmır. Qablarda yeni təzyiq neçə kPa olar?`,
          solution: `Hər qazı ayrıca bütün həcmə genişləndir (T sabit): p₁' = ${p1}·${V1}/${V1 + V2}, p₂' = ${p2}·${V2}/${V1 + V2}. Ümumi təzyiq onların cəmidir: p = (p₁V₁ + p₂V₂)/(V₁ + V₂) = (${p1 * V1} + ${p2 * V2})/${V1 + V2} = ${F(p)} kPa.` });
      } },
    { id: "sehv", ad: "Səhvi tap", izah: "Həll üç addımdır, birində səhv var. Birinci səhv addım hansıdır?",
      gen() {
        const bad = rnd(0, 2), names = ["1-ci addım", "2-ci addım", "3-cü addım"];
        let task, steps, why;
        const kind = pick(["izoxor", "qab", "mol"]);
        if (kind === "izoxor") {
          let p1, t1, t2; do { p1 = pick([100, 150, 200, 240, 300]); [t1, t2] = pick([[7, 77], [7, 147], [39, 117], [39, 195], [91, 182], [21, 168]]); } while (false);
          const T1 = t1 + 273, T2 = t2 + 273, p2 = p1 * T2 / T1;
          task = `Qapalı balonda qazın təzyiqi ${t1} °C-də ${p1} kPa-dır. Balon ${t2} °C-yə qədər qızdırıldı (həcm dəyişmir). Qazın təzyiqi neçə kPa oldu?`;
          steps = [`Həcm sabitdir, izoxor proses: p₁/T₁ = p₂/T₂.`, `Temperaturları kelvinə çeviririk: T₁ = ${t1} + 273 = ${T1} K, T₂ = ${t2} + 273 = ${T2} K.`, `p₂ = p₁·T₂/T₁ = ${p1}·${T2}/${T1} = ${F(p2)} kPa.`];
          if (bad === 0) { steps[0] = `Həcm sabitdir, izoxor proses: p₁·T₁ = p₂·T₂.`; steps[2] = `p₂ = p₁·T₁/T₂ = ${p1}·${T1}/${T2} = ${F(+(p1 * T1 / T2).toFixed(2))} kPa.`; }
          if (bad === 1) { steps[1] = `Temperaturları olduğu kimi götürürük: T₁ = ${t1}, T₂ = ${t2}.`; steps[2] = `p₂ = p₁·T₂/T₁ = ${p1}·${t2}/${t1} = ${F(p1 * t2 / t1)} kPa.`; }
          if (bad === 2) steps[2] = `p₂ = p₁·T₁/T₂ = ${p1}·${T1}/${T2} = ${F(+(p1 * T1 / T2).toFixed(2))} kPa.`;
          why = [`1-ci addım: izoxor prosesdə təzyiq temperatura düz mütənasibdir: p/T = const, hasil yox. Düz cavab: ${F(p2)} kPa.`,
            `2-ci addım: qaz qanunlarında temperatur kelvinlə yazılır: T = t + 273. Düz cavab: ${F(p2)} kPa.`,
            `3-cü addım: qızanda təzyiq artmalıdır: p₂ = p₁·T₂/T₁ = ${F(p2)} kPa.`][bad];
        } else if (kind === "qab") {
          let hh, V1, V2; do { hh = pick([10, 20, 30, 40, 50, 70]); V1 = pick([1, 2, 3, 4, 5]); V2 = V1 * (100 + 10 * hh) / 100; } while (!nice(V2, 2));
          const p1 = 100 + 10 * hh;
          task = `Gölün ${hh} m dərinliyindəki dibindən həcmi ${V1} sm³ olan hava qabarcığı qalxır (temperatur hər yerdə eynidir, p₀ = 100 kPa, g = 10 m/s²). Səthdə həcmi nə qədərdir?`;
          steps = [`Dibdə qabarcıqda təzyiq: p₁ = p₀ + ρgh = 100 kPa + 1000·10·${hh} Pa = ${p1} kPa.`, `Temperatur və havanın kütləsi dəyişmir: izotermik proses, p₁V₁ = p₂V₂, burada p₂ = p₀.`, `V₂ = V₁·p₁/p₀ = ${V1}·${p1}/100 = ${F(V2)} sm³.`];
          if (bad === 0) { steps[0] = `Dibdə qabarcıqda təzyiq: p₁ = ρgh = 1000·10·${hh} = ${10 * hh} kPa.`; steps[2] = `V₂ = V₁·p₁/p₀ = ${V1}·${10 * hh}/100 = ${F(V1 * hh / 10)} sm³.`; }
          if (bad === 1) { steps[1] = `Temperatur dəyişmir, ona görə V₁/T₁ = V₂/T₂ və həcm də dəyişmir.`; steps[2] = `V₂ = V₁ = ${V1} sm³.`; }
          if (bad === 2) steps[2] = `V₂ = V₁·p₀/p₁ = ${V1}·100/${p1} = ${F(+(V1 * 100 / p1).toFixed(3))} sm³.`;
          why = [`1-ci addım: qabarcığa suyun üstündəki atmosfer də basır: p₁ = p₀ + ρgh = ${p1} kPa. Düz cavab: ${F(V2)} sm³.`,
            `2-ci addım: T sabitdirsə, izotermik prosesdir: p₁V₁ = p₂V₂; təzyiq azalır, həcm artır. Düz cavab: ${F(V2)} sm³.`,
            `3-cü addım: yuxarıda təzyiq kiçikdir, həcm böyüməlidir: V₂ = V₁·p₁/p₀ = ${F(V2)} sm³.`][bad];
        } else {
          let gs, nu, t, T, k, p; do { gs = pick(GAS.filter(x => x[2] !== 29)); nu = pick([0.5, 1, 2, 4, 5]); [t, T] = pick(TT); k = pick([1, 2, 4, 5, 10]); p = nu * T / k; } while (!nice(p, 2));
          const m = nu * gs[2];
          task = `Həcmi ${F(8.31 * k)} L olan qabda ${F(m)} q ${gs[0]} var, temperatur ${t} °C. Təzyiq neçə kPa-dır? (R = 8,31 J/(mol·K), ${Mtxt(gs)})`;
          steps = [`ν = m/M = ${F(m / 1000)} kq / ${F(gs[1])} kq/mol = ${F(nu)} mol.`, `T = t + 273 = ${t} + 273 = ${T} K.`, `V = ${F(0.00831 * k)} m³; p = νRT/V = ${F(nu)}·8,31·${T}/${F(0.00831 * k)} = ${F(p * 1000)} Pa = ${F(p)} kPa.`];
          if (bad === 0) { steps[0] = `ν = m/M = ${F(m)} / ${F(gs[1])} = ${F(nu * 1000)} mol.`; steps[2] = `V = ${F(0.00831 * k)} m³; p = νRT/V = ${F(nu * 1000)}·8,31·${T}/${F(0.00831 * k)} = ${F(p * 1e6)} Pa = ${F(p * 1000)} kPa.`; }
          if (bad === 1) { steps[1] = `T = t = ${t} K.`; steps[2] = `V = ${F(0.00831 * k)} m³; p = νRT/V = ${F(nu)}·8,31·${t}/${F(0.00831 * k)} = ${F(nu * t * 1000 / k)} Pa = ${F(nu * t / k)} kPa.`; }
          if (bad === 2) steps[2] = `V = ${F(8.31 * k)} m³; p = νRT/V = ${F(nu)}·8,31·${T}/${F(8.31 * k)} = ${F(p)} Pa = ${F(p / 1000)} kPa.`;
          why = [`1-ci addım: kütlə kq-la olmalıdır (M kq/mol-dadır): ν = ${F(m / 1000)}/${F(gs[1])} = ${F(nu)} mol. Düz cavab: ${F(p)} kPa.`,
            `2-ci addım: hal tənliyində temperatur kelvinlədir: T = ${T} K. Düz cavab: ${F(p)} kPa.`,
            `3-cü addım: litr kub metr deyil: ${F(8.31 * k)} L = ${F(0.00831 * k)} m³. Düz cavab: ${F(p)} kPa.`][bad];
        }
        const text = h("div", {}, h("p", {}, task), h("ol", { class: "oy-steps" }, ...steps.map(st => h("li", {}, st))));
        return { text, choices: names, correct: bad, show: names[bad], solution: why };
      } },
    { id: "heyat", ad: "Həyatdan", izah: "Təkər, şpris, şar, dalğıc balonu, nasos: hamısı qaz qanunlarıdır. Hər dəfə soruş: nə sabitdir — T, p, yoxsa V? Qaz çıxırmı, girirmi?",
      gen() {
        const kind = pick(["teker", "spris", "sar", "dalgic", "nasos"]);
        if (kind === "teker") {
          let p1, t1, t2, p2; do { p1 = pick([200, 210, 220, 240, 250, 280, 300]); [t1, t2] = pick([[7, 35], [27, 57], [17, 46], [-13, 13], [7, 21], [27, 42], [-3, 27]]); p2 = p1 * (t2 + 273) / (t1 + 273); } while (!nice(p2, 2));
          return R(p2, "kPa", { text: `Səhər ${F(t1)} °C-də avtomobil təkərindəki havanın (mütləq) təzyiqi ${p1} kPa idi. Gündüz yolda təkər ${t2} °C-yə qədər qızdı. Təkərin həcmini sabit say, hava çıxmır. İndi təzyiq neçə kPa-dır?`,
            solution: `V sabit: p₁/T₁ = p₂/T₂. T₁ = ${t1 + 273} K, T₂ = ${t2 + 273} K. p₂ = ${p1}·${t2 + 273}/${t1 + 273} = ${F(p2)} kPa.` });
        }
        if (kind === "spris") {
          let V1, V2, S, p2, Fp; do { V1 = pick([10, 12, 15, 20, 30, 40, 60]); V2 = pick([4, 5, 6, 8, 10, 12, 15, 20]); S = pick([1, 2, 2.5, 4, 5]); p2 = 100 * V1 / V2; Fp = (p2 - 100) * S / 10; } while (V2 >= V1 || !nice(p2, 2) || !nice(Fp, 2));
          return R(Fp, "N", { text: `Şprisdə ${V1} mL hava var, ucu barmaqla bağlandı. Porşeni sıxıb havanın həcmini ${V2} mL etdilər (temperatur dəyişmir, p₀ = 100 kPa). Şpris üfüqi tutulub, porşenin sahəsi ${F(S)} sm²-dir. Porşeni bu vəziyyətdə saxlamaq üçün ona hansı qüvvə ilə basmaq lazımdır? (Sürtünmə nəzərə alınmır.)`,
            solution: `p₂ = p₀·V₁/V₂ = 100·${V1}/${V2} = ${F(p2)} kPa. İçəridən qaz p₂S, çöldən atmosfer p₀S basır. F = (p₂ − p₀)S = ${F((p2 - 100) * 1000)}·${F(S / 1e4)} = ${F(Fp)} N.` });
        }
        if (kind === "sar") {
          let V1, t1, t2, V2; do { V1 = pick([2, 3, 4, 5, 6, 10]); [t1, t2] = pick([[27, -3], [27, 7], [7, 35], [27, 57], [-3, 27], [27, -33]]); V2 = V1 * (t2 + 273) / (t1 + 273); } while (!nice(V2, 2));
          return R(V2, "L", { text: `${F(t1)} °C temperaturda şarın həcmi ${V1} L idi. Şarı ${t2 < t1 ? "soyuq havaya çıxardılar" : "isti yerə apardılar"}, temperaturu ${F(t2)} °C oldu. Şarın içində təzyiq dəyişmir (atmosfer təzyiqinə bərabər sayılır), hava çıxmır. Şarın həcmi neçə litr olar?`,
            solution: `p sabit: V₁/T₁ = V₂/T₂. T₁ = ${t1 + 273} K, T₂ = ${t2 + 273} K. V₂ = ${V1}·${t2 + 273}/${t1 + 273} = ${F(V2)} L.` });
        }
        if (kind === "dalgic") {
          let Vt, pt, hh, q, tm; do { Vt = pick([10, 12, 15]); pt = pick([15000, 20000]); hh = pick([10, 15, 20, 30, 40]); q = pick([20, 25, 30]); tm = Vt * (pt - 100 - 10 * hh) / (100 + 10 * hh) / q; } while (!nice(tm, 1));
          return R(tm, "dəq", { text: `Dalğıcın ${Vt} L-lik balonunda hava ${F(pt / 1000)} MPa (${pt} kPa) təzyiqdədir. Dalğıc ${hh} m dərinlikdə işləyir və hər dəqiqədə ətraf təzyiqdə ${q} L hava ilə nəfəs alır. Balondakı təzyiq ətraf təzyiqə enəndə hava daha çıxmır. Hava neçə dəqiqəyə çatar? (Havanı ideal qaz hesab et, temperatur sabitdir; p₀ = 100 kPa, g = 10 m/s², ρ_su = 1000 kq/m³)`,
            solution: `Ətraf təzyiq p = 100 + ${10 * hh} = ${100 + 10 * hh} kPa. Balonda ${Vt} L, ${pt} kPa hava var; çıxa bilən hissə p təzyiqdə V = ${Vt}·(${pt} − ${100 + 10 * hh})/${100 + 10 * hh} = ${F(Vt * (pt - 100 - 10 * hh) / (100 + 10 * hh))} L tutur (Boyl–Mariott). Vaxt: ${F(Vt * (pt - 100 - 10 * hh) / (100 + 10 * hh))}/${q} = ${F(tm)} dəq.` });
        }
        let V, V0, p, n; do { V = pick([2, 3, 4, 5, 6]); V0 = pick([0.1, 0.2, 0.25, 0.5]); p = pick([150, 160, 180, 200, 250, 300]); n = (p - 100) * V / (100 * V0); } while (!Number.isInteger(+n.toFixed(8)) || n > 100);
        return R(n, "dəfə", { text: `Həcmi ${V} L olan topda əvvəlcə ${100} kPa təzyiqdə hava var. Nasos hər vurmada topa atmosfer təzyiqində (100 kPa) ${F(V0)} L hava vurur. Topun həcmi dəyişmir, temperatur sabitdir. Topda təzyiq ${p} kPa olsun deyə neçə dəfə vurmaq lazımdır?`,
          solution: `Bütün havanı 100 kPa təzyiqə gətirsək: sonda topdakı hava 100 kPa-da ${V}·${p}/100 = ${F(V * p / 100)} L tutardı (pV = const). Əvvəl ${V} L var idi, əlavə ${F(V * p / 100 - V)} L lazımdır. n = ${F(V * p / 100 - V)}/${F(V0)} = ${F(n)} dəfə.` });
      } },
  ];

  // ---- exam format (father, 15 Nov 2026): RFO / lyceum mock — 10 A–E questions, each with a picture (lake and bubble,
  // tube with a mercury column, balloon, vessel, piston, p–V graph, two vessels, diving bell); the wrong options are the
  // answers of typical mistakes. Questions 1, 2 and 10 also use "Təzyiq" (p = p₀ + ρgh, mercury column), question 3 uses
  // "İstilik" (T = t + 273).
  const { ae, again } = Oyun;
  const ok2 = (x, d = 2) => isFinite(x) && x > 0 && nice(x, d);
  const mc = (o, rest) => o && { ...rest, ...o, show: o.choices[o.correct] };
  const U_ = u => x => F(+x.toFixed(4)) + " " + u;
  const K_ = "var(--ink,#17171a)", A_ = "var(--accent,#a32d2d)", V_ = "var(--vec,#0c447c)", M_ = "var(--muted,#6b6b73)", P_ = "var(--paper,#fff)", SO = "var(--accent-soft,#f3e3e3)";
  const HG = `fill="${M_}" fill-opacity="0.55"`;
  const r1 = n => +(+n).toFixed(1);
  const Ln = (x1, y1, x2, y2, c = K_, w = 2, ex = "") => `<line x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(x2)}" y2="${r1(y2)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"${ex}/>`;
  const Tx = (x, y, s, a = "middle", c = K_, sz = 13) => `<text x="${r1(x)}" y="${r1(y)}" text-anchor="${a}" font-size="${sz}" font-weight="700" fill="${c}" font-family="inherit">${s}</text>`;
  const Ar = (x1, y1, x2, y2, c = A_) => { const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L;
    return Ln(x1, y1, x2 - ux * 7, y2 - uy * 7, c, 2.5) + `<path d="M${r1(x2)} ${r1(y2)}L${r1(x2 - ux * 11 - uy * 5)} ${r1(y2 - uy * 11 + ux * 5)}L${r1(x2 - ux * 11 + uy * 5)} ${r1(y2 - uy * 11 - ux * 5)}z" fill="${c}"/>`; };
  const Bx = (x, y, w, hh, fill = P_, st = "") => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(hh)}" fill="${fill}" stroke="${K_}" stroke-width="1.5"${st}/>`;
  const Rf = (x, y, w, hh, attr) => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(hh)}" ${attr}/>`;
  const hatch = (x1, x2, y, up) => { let o = Ln(x1, y, x2, y); for (let x = x1; x < x2 - 3; x += 8) o += Ln(x, y, x + 6, up ? y - 7 : y + 7, M_, 1.2); return o; };
  const vdim = (x, y1, y2, s, left) => Ln(x, y1, x, y2, M_, 1) + Ln(x - 4, y1, x + 4, y1, M_, 1) + Ln(x - 4, y2, x + 4, y2, M_, 1) + Tx(left ? x - 6 : x + 6, (y1 + y2) / 2 + 4, s, left ? "end" : "start", M_, 12);
  const hdim = (x1, x2, y, s) => Ln(x1, y, x2, y, M_, 1) + Ln(x1, y - 4, x1, y + 4, M_, 1) + Ln(x2, y - 4, x2, y + 4, M_, 1) + Tx((x1 + x2) / 2, y - 5, s, "middle", M_, 12);
  // gas molecules: a fixed, even scatter of small dots inside a rectangle
  const dots = (x, y, w, hh, n = 12) => { let o = ""; for (let i = 0; i < n; i++) o += `<circle cx="${r1(x + 5 + (w - 10) * ((0.5 + i * 0.7548777) % 1))}" cy="${r1(y + 5 + (hh - 10) * ((0.5 + i * 0.5698403) % 1))}" r="1.8" fill="${M_}"/>`; return o; };   // R2 low-discrepancy scatter
  // viewBox = union of getBBox() over 300 random generations (measured in the browser) + 12 units on every side (father, 4 Dec 2026)
  const S = (vb, inner, aria) => { const d = document.createElement("div"); d.innerHTML = `<svg viewBox="${vb}" class="oy-svg" role="img" aria-label="${aria}">${inner}</svg>`; return d.firstChild; };

  // 1. lake: a small bubble at the bottom, a bigger one at the surface
  function figLake(hh, V1) {
    const o = Rf(10, 46, 280, 134, `fill="${SO}"`) + Ln(10, 46, 290, 46, V_, 1.5) + hatch(10, 290, 180, false)
      + `<circle cx="110" cy="166" r="6" fill="${P_}" stroke="${K_}" stroke-width="1.5"/><circle cx="110" cy="62" r="12" fill="${P_}" stroke="${K_}" stroke-width="1.5"/>`
      + Ln(110, 156, 110, 82, M_, 1.2, ` stroke-dasharray="4 3"`) + `<path d="M110 76L105 86L115 86z" fill="${M_}"/>`
      + Tx(122, 170, "V₁ = " + F(V1) + " sm³", "start", K_, 12) + Tx(130, 66, "V₂ = ?", "start", K_, 12)
      + vdim(240, 46, 180, "h = " + hh + " m") + Tx(150, 30, "p₀ = 100 kPa", "middle", M_, 12);
    return S("-2 7 307 192", o, "Göl: dibində həcmi V₁ olan qabarcıq, səthə qalxanda həcmi V₂; göl dərinliyi h"); }
  // 2. a tube closed at one end, the air is locked by a mercury column; orientation a → orientation b
  function tube(cx, ori, airL, hgL) {
    if (ori === "hor") { const x0 = cx - 66, y = 112;
      return Ln(x0, y - 9, x0 + 132, y - 9) + Ln(x0, y + 9, x0 + 132, y + 9) + Ln(x0, y - 9, x0, y + 9) + Rf(x0 + 1, y - 8, 62, 16, `fill="${P_}"`) + dots(x0 + 1, y - 8, 62, 16, 6)
        + Rf(x0 + 63, y - 8, 42, 16, HG) + Tx(x0 + 32, y + 28, airL, "middle", K_, 12) + Tx(x0 + 84, y - 16, hgL, "middle", K_, 12); }
    const up = ori === "up", yT = 26, yB = 196, x0 = cx - 9;
    const yAir = up ? yB - 66 : yT, yHg = up ? yB - 112 : yT + 66;
    return Ln(x0, yT, x0, yB) + Ln(x0 + 18, yT, x0 + 18, yB) + (up ? Ln(x0, yB, x0 + 18, yB) : Ln(x0, yT, x0 + 18, yT))
      + Rf(x0 + 1, yAir, 16, 66, `fill="${P_}"`) + dots(x0 + 1, yAir, 16, 66, 6) + Rf(x0 + 1, yHg, 16, 46, HG)
      + Tx(x0 - 6, yAir + 37, airL, "end", K_, 12) + Tx(x0 + 24, yHg + 27, hgL, "start", K_, 12); }
  function figTube(a, b, hh, l1) {
    const o = tube(100, a, "l₁ = " + l1 + " mm", "h") + Ar(140, 14, 182, 14, M_) + tube(225, b, "l₂ = ?", "h")
      + Tx(150, 218, "civə sütunu h = " + hh + " mm,  p₀ = 760 mm Hg", "middle", M_, 12);
    return S("9 -3 294 237", o, "Bir ucu bağlı boruda civə sütunu havanı bağlayıb; boru birinci vəziyyətdən ikinci vəziyyətə gətirilir"); }
  // 3. a steel cylinder heated, then part of the gas let out
  function balon(x, lbl1, lbl2, valve) {
    return `<rect x="${x}" y="40" width="70" height="130" rx="22" fill="${P_}" stroke="${K_}" stroke-width="2"/>` + Bx(x + 27, 26, 16, 14) + dots(x + 6, 50, 58, 112, 14)
      + (valve ? Ar(x + 43, 30, x + 68, 12, M_) : "") + Tx(x + 35, 188, lbl1, "middle", K_, 12) + Tx(x + 35, 204, lbl2, "middle", K_, 12); }
  function figHeat(p1, t1, t2, part) {
    const o = balon(25, "p₁ = " + p1 + " kPa", "t₁ = " + F(t1) + " °C", false) + Ar(110, 105, 186, 105, A_) + Tx(148, 92, "qızdırılır", "middle", A_, 11)
      + balon(205, "t₂ = " + F(t2) + " °C", "p = ?", true) + Tx(150, 228, "qazın " + part + " buraxılır", "middle", M_, 12);
    return S("13 0 274 244", o, "Qapalı balon qızdırılır, sonra qazın bir hissəsi buraxılır"); }
  // 4. a closed vessel with gas
  function figBox(lines) {
    const o = Bx(30, 30, 120, 120) + dots(31, 31, 118, 118, 16) + lines.map((s, i) => Tx(165, 58 + i * 22, s, "start", K_, 12)).join("");
    return S("18 18 253 144", o, "Qapalı qabda qaz; şərtdəki kəmiyyətlər yanında yazılıb"); }
  // 6. two states of the gas under a piston
  function cyl(x, gasH, lines) { const yB = 160, yP = yB - gasH;
    return Ln(x, 30, x, yB) + Ln(x + 60, 30, x + 60, yB) + Ln(x, yB, x + 60, yB) + Rf(x + 1, yP, 58, gasH, `fill="${P_}"`) + dots(x + 1, yP, 58, gasH, 9) + Bx(x + 1, yP - 10, 58, 10, M_)
      + lines.map((s, i) => Tx(x + 30, 182 + i * 16, s, "middle", K_, 11)).join(""); }
  function figComb(p1, V1, t1, p2, t2, h2) {
    const o = cyl(40, 80, ["p₁ = " + p1 + " kPa", "V₁ = " + V1 + " L", "t₁ = " + F(t1) + " °C"]) + Ar(118, 100, 172, 100, M_)
      + cyl(200, h2, ["p₂ = " + p2 + " kPa", "V₂ = ?", "t₂ = " + F(t2) + " °C"]);
    return S("23 18 254 212", o, "Porşenli silindrdə qazın iki halı"); }
  // 7. vertical cylinder with a piston; a load is put on it
  function figPist(h1, mp, S0, mL) {
    const one = (x, load) => { const yB = 170, yP = load ? 104 : 90;
      return Ln(x, 30, x, yB) + Ln(x + 60, 30, x + 60, yB) + Ln(x, yB, x + 60, yB) + Rf(x + 1, yP, 58, yB - yP, `fill="${P_}"`) + dots(x + 1, yP, 58, yB - yP, 9)
        + Bx(x + 1, yP - 12, 58, 12, M_) + (load ? Bx(x + 10, yP - 40, 40, 28) + Tx(x + 30, yP - 21, "m", "middle", K_, 12) : "") + (load ? vdim(x + 70, yP, yB, "h₂ = ?") : vdim(x - 10, yP, yB, "h₁ = " + h1 + " sm", true)); };
    const o = one(88, false) + one(172, true) + Tx(150, 196, "porşen: m_p = " + mp + " kq, S = " + S0 + " sm²;  yük m = " + mL + " kq", "middle", M_, 11) + Tx(150, 16, "p₀ = 100 kPa", "middle", M_, 11);
    return S("3 -7 290 219", o, "Şaquli silindrdə porşenin altında qaz; ikinci halda porşenin üstünə yük qoyulub"); }
  // 8. p–V graph: 1→2 isotherm, 2→3 isochore
  function figGraph(p1, V1, V2, p3) {
    const p2 = p1 * V1 / V2, Vm = Math.max(V1, V2) * 1.25, pm = Math.max(p1, p2, p3) * 1.2, X = v => 46 + v / Vm * 230, Y = p => 180 - p / pm * 160;
    let cur = ""; for (let i = 0; i <= 24; i++) { const v = V1 + (V2 - V1) * i / 24; cur += (i ? "L" : "M") + r1(X(v)) + " " + r1(Y(p1 * V1 / v)); }
    const pt = (v, p, s, dx) => `<circle cx="${r1(X(v))}" cy="${r1(Y(p))}" r="4" fill="${V_}"/>` + Tx(X(v) + dx, Y(p) - 6, s, "middle", K_, 13);
    const o = Ar(46, 180, 290, 180, K_) + Ar(46, 180, 46, 10, K_) + Tx(52, 16, "p, kPa", "start", K_, 12) + Tx(286, 198, "V, L", "end", K_, 12)
      + `<path d="${cur}" fill="none" stroke="${A_}" stroke-width="2.5"/>` + Ln(X(V2), Y(p2), X(V2), Y(p3), A_, 2.5)
      + Ln(46, Y(p1), X(V1), Y(p1), M_, 1, ` stroke-dasharray="4 3"`) + Ln(X(V1), Y(p1), X(V1), 180, M_, 1, ` stroke-dasharray="4 3"`) + Ln(X(V2), Y(Math.min(p2, p3)), X(V2), 180, M_, 1, ` stroke-dasharray="4 3"`)
      + Tx(40, Y(p1) + 4, String(p1), "end", K_, 11) + Tx(X(V1), 194, String(V1), "middle", K_, 11) + Tx(X(V2), 194, String(V2), "middle", K_, 11)
      + pt(V1, p1, "1", 10) + pt(V2, p2, "2", 10) + pt(V2, p3, "3", 10);
    return S("5 -7 297 221", o, "p–V qrafiki: 1→2 izoterm (hiperbola), 2→3 izoxor (şaquli xətt)"); }
  // 9. two vessels connected by a tube with a tap
  function figTwo(V1, p1, V2, p2) { const w1 = 50 + V1 * 10, w2 = 50 + V2 * 10, x2 = 300 - 15 - w2;
    const o = Bx(15, 40, w1, 90) + dots(16, 41, w1 - 2, 88, 10) + Bx(x2, 40, w2, 90) + dots(x2 + 1, 41, w2 - 2, 88, 14) + Ln(15 + w1, 85, x2, 85, K_, 2) + Ln(15 + w1, 93, x2, 93, K_, 2)
      + `<circle cx="${r1((15 + w1 + x2) / 2)}" cy="89" r="8" fill="${P_}" stroke="${K_}" stroke-width="1.5"/>` + Ln((15 + w1 + x2) / 2 - 6, 89, (15 + w1 + x2) / 2 + 6, 89, K_, 2)
      + Tx(15 + w1 / 2, 150, "V₁ = " + V1 + " L", "middle", K_, 12) + Tx(15 + w1 / 2, 166, "p₁ = " + p1 + " kPa", "middle", K_, 12)
      + Tx(x2 + w2 / 2, 150, "V₂ = " + V2 + " L", "middle", K_, 12) + Tx(x2 + w2 / 2, 166, "p₂ = " + p2 + " kPa", "middle", K_, 12) + Tx(150, 24, "kran", "middle", M_, 11);
    return S("-2 1 304 181", o, "Kranla birləşdirilmiş iki qab, hər birində qaz"); }
  // 10. diving bell: a glass turned upside down, under water
  function figBell(L, hh) {
    const yS = 40, yIn = 170, top = 110;
    const o = Rf(10, yS, 280, 160, `fill="${SO}"`) + Ln(10, yS, 290, yS, V_, 1.5)
      + Rf(111, top + 1, 58, yIn - top - 1, `fill="${P_}"`) + dots(111, top + 1, 58, yIn - top - 2, 8)
      + Ln(110, top, 110, 190) + Ln(170, top, 170, 190) + Ln(110, top, 170, top) + Ln(111, yIn, 169, yIn, V_, 1.5)
      + vdim(60, yS, yIn, "h = " + F(hh) + " m", false) + Ln(60, yIn, 110, yIn, M_, 1, ` stroke-dasharray="4 3"`)
      + vdim(184, top, 190, "L = " + F(L) + " m") + vdim(96, top, yIn, "ℓ = ?", true) + Tx(150, 26, "p₀ = 100 kPa", "middle", M_, 12);
    return S("-2 3 304 209", o, "Ağzı aşağı batırılmış silindrik qab: içində hava sütunu ℓ, altında su; içəridəki su səthi göl səthindən h dərinlikdədir"); }

  // number sets for question 7: piston mass, area (sm²), load, gas column (sm) — all five options nice and different
  const pistW = (mp, S0, mL, h1) => { const dp = mp * 100 / S0, dL = mL * 100 / S0, p1 = 100 + dp, p2 = p1 + dL; return [h1 * mp / (mp + mL), h1 * 100 / (100 + dL), h1 * p2 / p1, h1 * (2 * p1 - p2) / p1]; };
  const PIST = [];
  for (const mp of [2, 4, 5, 8, 10, 12, 15, 20, 25, 30, 40, 50]) for (const S0 of [10, 20, 25, 40, 50, 100]) for (const mL of [2, 4, 5, 6, 8, 10, 12, 15, 16, 20, 24, 25, 30, 32, 40, 48, 50, 60]) for (const h1 of [12, 15, 16, 18, 20, 24, 25, 27, 30, 32, 35, 36, 40, 42, 45, 48, 50, 54, 56, 60, 64, 72]) {
    if (mp * 100 / S0 > 100) continue;
    const p1 = 100 + mp * 100 / S0, right = h1 * p1 / (p1 + mL * 100 / S0), all = [right, ...pistW(mp, S0, mL, h1)];
    if (all.every(x => ok2(x, 2)) && new Set(all.map(x => x.toFixed(4))).size === 5) PIST.push([mp, S0, mL, h1]);
  }

  const IMT = { fenn: "fizika", vaxt: 60, suallar: [
    // 1. a bubble rises from the bottom of a lake (T = const)
    { tip: "qapali", birlesik: "fiz-tezyiq", gen: () => again(() => {
      const hh = pick([5, 10, 15, 20, 25, 30, 40, 50, 60, 70]), V1 = pick([1, 2, 3, 4, 5, 6, 8, 10]), p1 = 100 + 10 * hh, right = V1 * p1 / 100;
      const w = [V1 * hh / 10, V1 * 100 / p1, V1 * (100 + hh) / 100, V1];
      if (![right, ...w].every(x => ok2(x, 2))) return null;
      return mc(ae(right, w, U_("sm³")), { svg: figLake(hh, V1), text: `Gölün ${hh} m dərinliyindəki dibində həcmi ${V1} sm³ olan hava qabarcığı yarandı və səthə qalxdı (şəkil). Suyun temperaturu bütün dərinlikdə eynidir; səthi gərilmə və su buxarı nəzərə alınmır. Səthə çatanda qabarcığın həcmi nə qədər olar? (p₀ = 100 kPa, g = 10 m/s², ρ_su = 1000 kq/m³)`,
        solution: `Dibdə qabarcıqdakı havanın təzyiqi p₁ = p₀ + ρgh = 100 kPa + 1000·10·${hh} Pa = 100 + ${10 * hh} = ${p1} kPa. Səthdə p₂ = p₀ = 100 kPa. Temperatur və havanın kütləsi dəyişmir: p₁V₁ = p₂V₂ → V₂ = ${V1}·${p1}/100 = ${F(right)} sm³. Tələlər: p₀-ı unudub dibdə yalnız ρgh götürmək (${F(w[0])} sm³), nisbəti çevirmək (${F(w[1])} sm³), ρg-ni unutmaq: p₁ = 100 + ${hh} (${F(w[2])} sm³), həcmin dəyişmədiyini düşünmək (${V1} sm³).` });
    }) },
    // 2. air locked by a mercury column in a tube closed at one end; the tube is turned (mm Hg)
    { tip: "qapali", birlesik: "fiz-tezyiq", gen: () => again(() => {
      const OR = { up: ["açıq ucu yuxarı (şaquli)", 1], hor: ["üfüqi", 0], down: ["açıq ucu aşağı (şaquli)", -1] };
      const [a, b] = pick([["up", "down"], ["down", "up"], ["up", "hor"], ["hor", "up"], ["hor", "down"], ["down", "hor"]]);
      const hh = pick([40, 60, 76, 100, 140, 152, 190, 240, 285, 380]), l1 = pick([60, 80, 90, 100, 120, 150, 180, 200, 240]), P = 760;
      const p = s => P + hh * OR[s][1], pw = s => P - hh * OR[s][1], right = l1 * p(a) / p(b);
      const other = s => s === a ? b : a, ph = s => s === "hor" ? P - hh * OR[other(s)][1] : p(s);
      const cand = [[l1, "hava sütununun dəyişmədiyini düşünmək"], [l1 * p(b) / p(a), "nisbəti çevirmək: l₂ = l₁·p₂/p₁"],
        [l1 * pw(a) / pw(b), "civə sütununun işarəsini səhv götürmək (açıq ucu yuxarı olanda çıxmaq, aşağı olanda toplamaq)"],
        [l1 * p(a) / P, "ikinci vəziyyətdə civəni unutmaq (p₂ = p₀)"], [l1 * P / p(b), "birinci vəziyyətdə civəni unutmaq (p₁ = p₀)"]];
      if (a === "hor" || b === "hor") { const v = a === "hor" ? b : a; cand.push([l1 * ph(a) / ph(b), "üfüqi vəziyyətdə səhvən p = p₀ " + (v === "up" ? "− h" : "+ h") + " götürmək"]); }
      const w = []; for (const c of cand) if (ok2(c[0], 1) && Math.abs(c[0] - right) > 1e-6 && !w.some(x => Math.abs(x[0] - c[0]) < 1e-6)) w.push(c);
      if (!ok2(right, 1) || w.length < 4) return null; w.length = 4;
      return mc(ae(right, w.map(x => x[0]), U_("mm")), { svg: figTube(a, b, hh, l1), text: `Bir ucu bağlı, en kəsiyi sabit nazik şüşə boruda uzunluğu ${hh} mm olan civə sütunu havanı bağlayıb. Boru ${OR[a][0]} vəziyyətdə olanda hava sütununun uzunluğu ${l1} mm-dir. Boru ${OR[b][0]} vəziyyətə gətirildi (şəkil); civə tökülmür, temperatur sabitdir. Hava sütununun uzunluğu neçə mm olar? (p₀ = 760 mm Hg)`,
        solution: `Havanın təzyiqini civə sütunundan tapırıq (mm Hg ilə): açıq ucu yuxarı — p = p₀ + h, üfüqi — p = p₀, açıq ucu aşağı — p = p₀ − h. Burada p₁ = ${p(a)} mm Hg, p₂ = ${p(b)} mm Hg. Borunun kəsiyi sabitdir, V ~ l. T sabit: p₁l₁ = p₂l₂ → l₂ = ${l1}·${p(a)}/${p(b)} = ${F(right)} mm. Tələlər: ${w.map(x => x[1] + " (" + F(+x[0].toFixed(4)) + " mm)").join("; ")}.` });
    }) },
    // 3. a steel cylinder is heated, then part of the gas is let out (kelvins)
    { tip: "qapali", birlesik: "fiz-istilik", gen: () => again(() => {
      const [t1, t2] = pick([[7, 77], [7, 147], [7, 217], [21, 168], [39, 117], [39, 195], [91, 182], [7, 357]]), T1 = t1 + 273, T2 = t2 + 273, k = T2 / T1, c = t2 / t1;
      const [part, r, rs] = pick([["yarısı", 0.5, "1/2"], ["dörddə biri", 0.75, "3/4"], ["üçdə biri", 2 / 3, "2/3"], ["beşdə biri", 0.8, "4/5"], ["dörddə üçü", 0.25, "1/4"]]), p1 = pick([100, 120, 150, 160, 200, 240, 250, 300, 400, 500, 600]);
      const right = p1 * k * r, w = [p1 * k, p1 * c * r, p1 * r / k, p1 * r];
      if (right <= 100 || ![right, ...w].every(x => ok2(x, 2))) return null;
      return mc(ae(right, w, U_("kPa")), { svg: figHeat(p1, t1, t2, part), text: `Qapalı polad balonda (həcmi dəyişmir) qazın təzyiqi ${t1} °C-də ${p1} kPa-dır. Balon ${t2} °C-yə qədər qızdırıldı, sonra temperaturu ${t2} °C-də saxlamaqla klapandan qazın kütləsinin ${part} havaya buraxıldı (şəkil). Balonda qazın təzyiqi indi neçə kPa-dır? (Qaz idealdır.)`,
        solution: `Temperatur kelvinlə: T₁ = ${t1} + 273 = ${T1} K, T₂ = ${t2} + 273 = ${T2} K. Qızdırma (V, m sabit): p' = p₁·T₂/T₁ = ${p1}·${T2}/${T1} = ${F(p1 * k)} kPa. Sonra V və T sabitdir, p ~ m: qazın ${rs} hissəsi qalır → p = ${F(p1 * k)}·${rs} = ${F(right)} kPa. (Bir düsturla: pV = (m/M)RT → p ~ mT.) Tələlər: qazın buraxıldığını unutmaq (${F(w[0])} kPa), temperaturu Selsi ilə götürmək: ${t2}/${t1} (${F(w[1])} kPa), T₁/T₂ nisbətini çevirmək (${F(w[2])} kPa), qızdırmanı unutmaq (${F(w[3])} kPa).` });
    }) },
    // 4. pressure from the mass of gas: V = k·8,31 L, so p = ν·T/k kPa
    { tip: "qapali", gen: () => again(() => {
      const gs = pick(GAS), nu = pick([0.25, 0.5, 1, 1.5, 2, 2.5, 3, 4, 5]), [t, T] = pick(TT), k = pick([1, 2, 4, 5, 10]), m = nu * gs[2];
      const right = nu * T / k, w = [nu * t / k, 1000 * nu * T / k, nu * T / k / 1000, T / (nu * k)];
      if (![right, ...w].every(x => ok2(x, 3))) return null;
      return mc(ae(right, w, U_("kPa")), { svg: figBox([gs[0], "m = " + F(m) + " q", "V = " + F(8.31 * k) + " L", "t = " + t + " °C", "p = ?"]), text: `Həcmi ${F(8.31 * k)} L olan qapalı qabda kütləsi ${F(m)} q olan ${gs[0]} var, temperatur ${t} °C-dir (şəkil). Qazın təzyiqi nə qədərdir? (Qaz idealdır; R = 8,31 J/(mol·K), ${Mtxt(gs)})`,
        solution: `Hamısını SI-yə çevir: m = ${F(m / 1000)} kq, V = ${F(0.00831 * k)} m³, T = ${t} + 273 = ${T} K. ν = m/M = ${F(m / 1000)}/${F(gs[1])} = ${F(nu)} mol. p = νRT/V = ${F(nu)}·8,31·${T}/${F(0.00831 * k)} = ${F(right * 1000)} Pa = ${F(right)} kPa. Tələlər: temperaturu Selsi ilə yazmaq (${F(w[0])} kPa), kütləni qramla qoymaq (${F(w[1])} kPa), litri m³-ə çevirməmək (${F(w[2])} kPa), m/M əvəzinə M/m yazmaq (${F(w[3])} kPa).` });
    }) },
    // 5. density of a gas: ρ = pM/(RT)
    { tip: "qapali", gen: () => again(() => {
      const gs = pick(GAS), a = pick([1, 2, 3, 4, 5]), [t, T] = pick([[-73, 200], [-23, 250], [127, 400], [227, 500]]), c = a * 1e4 / T, right = c * gs[1];
      const w = [right * 1000, c, right / 1000, right * 8.31];
      if (![right, ...w].every(x => ok2(x, 4))) return null;
      const pS = F(8.31 * a) + "·10⁴ Pa";
      return mc(ae(right, w, U_("kq/m³")), { svg: figBox([gs[0], "p = " + pS, "t = " + F(t) + " °C", "ρ = ?"]), text: `Qabda ${gs[0]} ${pS} təzyiqdə və ${F(t)} °C temperaturdadır (şəkil). Qazın sıxlığı nə qədərdir? (Qaz idealdır; R = 8,31 J/(mol·K), ${Mtxt(gs)})`,
        solution: `pV = (m/M)RT → ρ = m/V = pM/(RT). T = ${F(t)} + 273 = ${T} K. ρ = ${F(8.31 * a)}·10⁴·${F(gs[1])}/(8,31·${T}) = ${F(c)}·${F(gs[1])} = ${F(right)} kq/m³. Tələlər: M-i q/mol ilə yazmaq (${F(w[0])} kq/m³), M-i unutmaq: p/(RT) mol/m³-dir, sıxlıq deyil (${F(w[1])}), təzyiqi kPa ilə yazmaq (${F(w[2])} kq/m³), R-i unutmaq (${F(+w[3].toFixed(4))} kq/m³).` });
    }) },
    // 6. the combined gas law
    { tip: "qapali", gen: () => again(() => {
      const [t1, t2] = pick([[7, 77], [7, 147], [39, 117], [39, 195], [91, 182], [21, 168], [7, 217]]), T1 = t1 + 273, T2 = t2 + 273;
      const p1 = pick([100, 120, 150, 200, 240, 300]), p2 = pick([100, 120, 150, 200, 240, 300, 400]), V1 = pick([2, 3, 4, 5, 6, 8, 10, 12]); if (p1 === p2) return null;
      const right = V1 * p1 / p2 * T2 / T1, w = [V1 * p1 / p2 * t2 / t1, V1 * p1 / p2, V1 * T2 / T1, V1 * p2 / p1 * T2 / T1];
      if (![right, ...w].every(x => ok2(x, 2))) return null;
      return mc(ae(right, w, U_("L")), { svg: figComb(p1, V1, t1, p2, t2, Math.max(30, Math.min(110, 80 * right / V1))), text: `Porşenli silindrdə qaz ${p1} kPa təzyiqdə və ${t1} °C temperaturda ${V1} L həcm tutur. Qaz ${p2} kPa təzyiqə və ${t2} °C temperatura gətirildi (şəkil); qazın kütləsi dəyişmir. Qazın yeni həcmi nə qədərdir?`,
        solution: `Kütlə sabitdir: p₁V₁/T₁ = p₂V₂/T₂. T₁ = ${T1} K, T₂ = ${T2} K. V₂ = V₁·(p₁/p₂)·(T₂/T₁) = ${V1}·(${p1}/${p2})·(${T2}/${T1}) = ${F(right)} L. Tələlər: Selsi ilə hesablamaq (${F(w[0])} L), temperaturu unutmaq (${F(w[1])} L), təzyiqi unutmaq (${F(w[2])} L), təzyiq nisbətini çevirmək (${F(w[3])} L).` });
    }) },
    // 7. vertical cylinder with a piston: a load is put on it (T = const). Few number sets give five nice options, so they are listed once.
    { tip: "qapali", gen: () => again(() => {
      const [mp, S0, mL, h1] = pick(PIST), dp = mp * 100 / S0, dL = mL * 100 / S0;
      const p1 = 100 + dp, p2 = p1 + dL, right = h1 * p1 / p2, w = pistW(mp, S0, mL, h1);
      return mc(ae(right, w, U_("sm")), { svg: figPist(h1, mp, S0, mL), text: `Şaquli silindrdə qaz kütləsi ${mp} kq, sahəsi ${S0} sm² olan sürtünməsiz porşenlə bağlanıb; porşenin altında qaz sütununun hündürlüyü ${h1} sm-dir. Porşenin üstünə kütləsi ${mL} kq olan yük qoyuldu (şəkil). Temperatur sabit qalır. Qaz sütununun yeni hündürlüyü nə qədərdir? (p₀ = 100 kPa, g = 10 m/s²)`,
        solution: `S = ${S0} sm² = ${F(S0 / 1e4)} m². p₁ = p₀ + m_p·g/S = 100 + ${F(dp)} = ${F(p1)} kPa. p₂ = p₀ + (m_p + m)g/S = 100 + ${F(dp + dL)} = ${F(p2)} kPa. T sabit, kəsik sabit: p₁h₁ = p₂h₂ → h₂ = ${h1}·${F(p1)}/${F(p2)} = ${F(right)} sm. Tələlər: atmosferi unutmaq (${F(w[0])} sm), porşenin çəkisini unutmaq (${F(w[1])} sm), nisbəti çevirmək (${F(w[2])} sm), "təzyiq neçə faiz artdısa, hündürlük o qədər azalır" demək (${F(w[3])} sm).` });
    }) },
    // 8. p–V graph: 1→2 isotherm, 2→3 isochore
    { tip: "qapali", gen: () => again(() => {
      const p1 = pick([100, 120, 150, 200, 240, 300]), V1 = pick([2, 3, 4, 6, 8, 12]), V2 = pick([1, 2, 3, 4, 6, 8, 12, 16]), T3 = pick([150, 200, 450, 600, 750, 900]); if (V1 === V2) return null;
      const k = T3 / 300, p2 = p1 * V1 / V2, right = p2 * k, w = [p1 * k, p2, p1 * V2 / V1 * k, p2 / k];
      if (![right, ...w].every(x => ok2(x, 2)) || p2 > 1000) return null;
      return mc(ae(right, w, U_("kPa")), { svg: figGraph(p1, V1, V2, right), text: `Kütləsi sabit olan ideal qaz 1→2 izotermik, sonra 2→3 izoxor prosesdən keçir (şəkil). 1-ci halda p₁ = ${p1} kPa, V₁ = ${V1} L, T₁ = 300 K; 2-ci halda V₂ = ${V2} L; 3-cü halda T₃ = ${T3} K. 3-cü halda qazın təzyiqi nə qədərdir?`,
        solution: `1→2 izoterm (T = 300 K): p₂ = p₁V₁/V₂ = ${p1}·${V1}/${V2} = ${F(p2)} kPa. 2→3 izoxor (V = ${V2} L): p₃ = p₂·T₃/T₂ = ${F(p2)}·${T3}/300 = ${F(right)} kPa. Tələlər: izotermik hissəni unutmaq (${F(w[0])} kPa), izoxor hissəni unutmaq (${F(w[1])} kPa), izotermdə həcm nisbətini çevirmək (${F(w[2])} kPa), temperatur nisbətini çevirmək (${F(w[3])} kPa).` });
    }) },
    // 9. two vessels joined by a tap (T = const)
    { tip: "qapali", gen: () => again(() => {
      const V1 = pick([1, 2, 3, 4, 5, 6]), V2 = pick([1, 2, 3, 4, 5, 6]), p1 = pick([100, 120, 150, 200, 250, 300, 400, 500, 600]), p2 = pick([100, 120, 150, 200, 250, 300, 400, 500, 600]);
      if (V1 === V2 || p1 === p2) return null;
      const right = (p1 * V1 + p2 * V2) / (V1 + V2), w = [(p1 + p2) / 2, p1 + p2, (p1 * V2 + p2 * V1) / (V1 + V2), p1 * V1 / (V1 + V2)];
      if (![right, ...w].every(x => ok2(x, 2))) return null;
      return mc(ae(right, w, U_("kPa")), { svg: figTwo(V1, p1, V2, p2), text: `Həcmi ${V1} L olan qabda ${p1} kPa təzyiqdə, həcmi ${V2} L olan qabda ${p2} kPa təzyiqdə hava var. Hər iki qabda havanın temperaturu eynidir. Qablar nazik boru ilə birləşdirilib, borudakı kran açıldı (şəkil). Temperatur dəyişmir, borunun həcmi nəzərə alınmır. Qablarda yeni təzyiq nə qədərdir?`,
        solution: `Hər qaz bütün həcmə (${V1 + V2} L) yayılır, T sabitdir: p₁' = ${p1}·${V1}/${V1 + V2} = ${F(p1 * V1 / (V1 + V2))} kPa, p₂' = ${p2}·${V2}/${V1 + V2} = ${F(p2 * V2 / (V1 + V2))} kPa. Ümumi təzyiq onların cəmidir: p = (p₁V₁ + p₂V₂)/(V₁ + V₂) = ${F(right)} kPa. Tələlər: həcmləri nəzərə almadan ortanı götürmək (${F(w[0])} kPa), təzyiqləri toplamaq (${F(w[1])} kPa), V₁ və V₂-ni bir-birinin yerinə yazmaq (${F(w[2])} kPa), yalnız birinci qazı saymaq (${F(w[3])} kPa).` });
    }) },
    // 10. diving bell: a glass upside down under water (T = const)
    { tip: "qapali", birlesik: "fiz-tezyiq", gen: () => again(() => {
      const L = pick([0.5, 1, 1.2, 1.5, 2, 2.4, 3]), hh = pick([2.5, 5, 10, 15, 20, 25, 30, 40]), p = 100 + 10 * hh, right = L * 100 / p * 100;
      const w = [L * p / 100 * 100, L * 100 / (100 + hh) * 100, L * 10 * hh / p * 100, L * 100 / (10 * hh) * 100];
      if (hh <= right / 100 || ![right, ...w].every(x => ok2(x, 1))) return null;
      return mc(ae(right, w, U_("sm")), { svg: figBell(L, hh), text: `Hündürlüyü ${F(L)} m olan silindrik qab əvvəl atmosfer təzyiqində tamamilə hava ilə doludur. Qab ağzı aşağı tutulub şaquli vəziyyətdə gölə batırılır; içindəki hava çıxmır. Qabın içindəki suyun səthi gölün səthindən ${F(hh)} m dərinlikdə olanda (şəkil) qabdakı hava sütununun hündürlüyü ℓ nə qədərdir? (Temperatur sabitdir, divarların qalınlığı nəzərə alınmır; p₀ = 100 kPa, g = 10 m/s², ρ_su = 1000 kq/m³)`,
        solution: `Əvvəl qabdakı hava p₀ = 100 kPa təzyiqdə ${F(L)} m hündürlük tuturdu. İndi havanın təzyiqi qabın içindəki su səthinin təzyiqinə bərabərdir: p = p₀ + ρgh = 100 + ${F(10 * hh)} = ${F(p)} kPa. Kəsik sabitdir, T sabit: p₀L = pℓ → ℓ = ${F(L)}·100/${F(p)} = ${F(right / 100)} m = ${F(right)} sm. Tələlər: nisbəti çevirmək (${F(w[0])} sm — qabdan uzun!), ρg-ni unutmaq: p = 100 + ${F(hh)} (${F(w[1])} sm), qaba daxil olan suyun hündürlüyünü cavab yazmaq (${F(w[2])} sm), p₀-ı unutmaq: p = ρgh (${F(w[3])} sm).` });
    }) },
  ] };
  levels.push(Oyun.imtLevel(IMT));
  window.__imtahan = IMT;

  window.__levels = levels;
  function start() {
    const oyunEl = document.getElementById("oyun-root"), testEl = document.getElementById("sinaq-root");
    if (!oyunEl || !window.Oyun) return;
    const tabBtn = document.getElementById("tb-sinaq");
    let game = null;
    game = Oyun.mount({
      key: "fiz-qaz", title: "Qazların təzyiqi və qaz qanunu", fenn: "fizika", link: "dersler/fiz-qaz.html",
      format: "Cavab ədəddir, vahid yanında yazılıb (kPa, L, sm³, mm, °C, q). Onluq kəsr vergül və ya nöqtə ilə: 0,5. g = 10 m/s², ρ_su = 1000 kq/m³, p₀ = 100 kPa, R = 8,31 J/(mol·K), T = t + 273.",
      levels, imtahan: IMT, oyunEl, testEl, entryEl: document.getElementById("giris-root"),
      entry: { n: 8, min: 10 },
      test: { n: 10, pass: 8, from: ["derin", "derin", "hal", "hal", "qanun", "qanun", "olimp", "olimp", "olimp", "heyat"] },
      goTest: () => SkillyTab("sinaq"), goGame: () => SkillyTab("oyun"), goLesson: () => SkillyTab("d1"),
      onState: st => { if (tabBtn) { tabBtn.classList.toggle("locked", !st.boss.passed); const sm = tabBtn.querySelector("small"); if (sm) sm.textContent = st.boss.passed ? "Sınaq" : "🔒 Sınaq"; } if (game && game.drawTest) game.drawTest(); },
      onPass: () => { try { const b = JSON.parse(localStorage.getItem("skilly-bag") || "[]"); if (!b.includes("dersler/fiz-qaz.html")) b.push("dersler/fiz-qaz.html"); localStorage.setItem("skilly-bag", JSON.stringify(b)); } catch (e) {} },
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
