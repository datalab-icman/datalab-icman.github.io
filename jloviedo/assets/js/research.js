/* Research page: key-paper lists and the two interactive explainers.
   Choice experiment: conditional logit, P_j = exp(V_j) / sum_k exp(V_k), V_j = beta' x_j,
   marginal WTP_k = -beta_k / beta_cost.
   Simulated exchange value: logit demand s(p) = 1 / (1 + exp(-(alpha - beta p))); the revenue
   maximising price solves 1 = p beta (1 - s(p)); consumer surplus at price 0 is ln(1 + e^alpha) / beta. */
(function () {
  "use strict";
  var T = function (en, es) { return JLO.t(en, es); };

  /* ---------- key papers ---------- */
  function keyPubs() {
    var byDoi = {};
    PUBS.forEach(function (p) { byDoi[p.doi] = p; });
    document.querySelectorAll(".keypubs").forEach(function (box) {
      box.innerHTML = box.getAttribute("data-dois").split(",").map(function (d) { return byDoi[d] ? JLO.pub.compact(byDoi[d]) : ""; }).join("");
    });
  }

  /* ---------- choice experiment ---------- */
  var B = { asc: -0.5, jobs: 0.02, co2: 0.08, pipe: -0.30, bill: -0.25 };
  var ALTS = [
    { id: "A", jobs: 20, co2: 10, pipe: 1, bill: 3 },
    { id: "B", jobs: 40, co2: 15, pipe: 0, bill: 6 }
  ];
  function V(a) { return B.asc + B.jobs * a.jobs + B.co2 * a.co2 + B.pipe * a.pipe + B.bill * a.bill; }
  function ceBuild() {
    var box = document.getElementById("ce-alts");
    if (!box) return;
    box.innerHTML = "";
    ALTS.forEach(function (a, i) {
      var d = document.createElement("div"); d.className = "alt"; d.id = "alt-" + a.id;
      d.innerHTML = "<h4>" + T("Project ", "Proyecto ") + a.id + "</h4>" +
        slider(i, "jobs", T("New permanent jobs in the area", "Empleos permanentes nuevos en la zona"), 0, 60, 5, "") +
        slider(i, "co2", T("CO<sub>2</sub> captured (thousand t per year)", "CO<sub>2</sub> capturado (miles de t al año)"), 0, 20, 1, "") +
        slider(i, "bill", T("Increase in the monthly electricity bill", "Aumento de la factura eléctrica mensual"), 0, 10, 0.5, " €") +
        '<label class="toggle" style="margin-top:10px"><input type="checkbox" data-i="' + i + '" data-k="pipe"' + (a.pipe ? " checked" : "") + ">" + T("CO<sub>2</sub> transported by pipeline (otherwise by truck)", "CO<sub>2</sub> transportado por tubería (si no, por camión)") + "</label>" +
        '<div class="prob"><i></i></div><div class="pv"></div>';
      box.appendChild(d);
    });
    var sq = document.createElement("div"); sq.className = "alt sq"; sq.id = "alt-SQ";
    sq.innerHTML = "<h4>" + T("No project (status quo)", "Ningún proyecto (situación actual)") + "</h4><p class=\"small muted\">" +
      T("No capture plant, no new jobs and no change in the bill. Its utility is normalised to zero.", "Sin planta de captura, sin empleos nuevos y sin cambios en la factura. Su utilidad se normaliza a cero.") +
      '</p><div class="prob"><i></i></div><div class="pv"></div>';
    box.appendChild(sq);
    box.querySelectorAll("input").forEach(function (inp) {
      inp.addEventListener("input", function () {
        var a = ALTS[+inp.getAttribute("data-i")], k = inp.getAttribute("data-k");
        a[k] = inp.type === "checkbox" ? (inp.checked ? 1 : 0) : +inp.value;
        ceUpdate();
      });
    });
    ceUpdate();
  }
  function slider(i, k, label, min, max, step, unit) {
    return "<label>" + label + ' <span class="val" id="v-' + i + "-" + k + '"></span><input type="range" data-i="' + i + '" data-k="' + k + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + ALTS[i][k] + '" data-unit="' + unit + '"></label>';
  }
  function ceUpdate() {
    var v = ALTS.map(V).concat([0]);
    var mx = Math.max.apply(null, v), ex = v.map(function (x) { return Math.exp(x - mx); });
    var S = ex.reduce(function (s, x) { return s + x; }, 0), P = ex.map(function (x) { return x / S; });
    var best = P.indexOf(Math.max.apply(null, P));
    ["A", "B", "SQ"].forEach(function (id, j) {
      var d = document.getElementById("alt-" + id);
      d.querySelector(".prob i").style.width = (100 * P[j]).toFixed(1) + "%";
      d.querySelector(".pv").innerHTML = (100 * P[j]).toFixed(1).replace(".", JLO.lang() === "es" ? "," : ".") + " %" + '<span class="small muted" style="font-family:var(--sans);font-size:.8rem;margin-left:8px">V = ' + v[j].toFixed(2) + "</span>";
      d.classList.toggle("best", j === best);
    });
    ALTS.forEach(function (a, i) {
      ["jobs", "co2", "bill"].forEach(function (k) {
        var e = document.getElementById("v-" + i + "-" + k);
        if (e) e.textContent = (k === "bill" ? a[k].toFixed(1) + " €" : a[k]);
      });
    });
    document.getElementById("ce-formula").innerHTML =
      "V<sub>j</sub> = " + B.asc.toFixed(2) + " + " + B.jobs.toFixed(2) + "·" + T("jobs", "empleos") + " + " + B.co2.toFixed(2) + "·CO<sub>2</sub> − " + Math.abs(B.pipe).toFixed(2) + "·" + T("pipeline", "tubería") + " − " + Math.abs(B.bill).toFixed(2) + "·" + T("bill", "factura") +
      "&nbsp;&nbsp;&nbsp; P<sub>j</sub> = e<sup>V<sub>j</sub></sup> / Σ<sub>k</sub> e<sup>V<sub>k</sub></sup>";
    var w = function (b) { return -b / B.bill; };
    var eur = function (x) { var s = (x < 0 ? "−" : "") + Math.abs(x).toFixed(2); return JLO.lang() === "es" ? s.replace(".", ",") + " €" : "€" + s; };
    document.getElementById("ce-wtp").innerHTML =
      '<div class="wtp"><b>' + eur(w(B.jobs)) + "</b><span>" + T("per new job, per month", "por empleo nuevo, al mes") + "</span></div>" +
      '<div class="wtp"><b>' + eur(w(B.co2)) + "</b><span>" + T("per thousand t of CO<sub>2</sub> captured, per month", "por mil t de CO<sub>2</sub> capturado, al mes") + "</span></div>" +
      '<div class="wtp"><b>' + eur(w(B.pipe)) + "</b><span>" + T("for pipeline instead of truck transport, per month", "por transporte en tubería en lugar de camión, al mes") + "</span></div>" +
      '<div class="wtp"><b>' + eur(w(B.asc)) + "</b><span>" + T("for a plant in the area, other attributes held at zero", "por una planta en la zona, con el resto de atributos en cero") + "</span></div>";
  }

  /* ---------- simulated exchange value ---------- */
  function share(p, a, b) { return 1 / (1 + Math.exp(-(a - b * p))); }
  function pStar(a, b) {
    var lo = 0, hi = (Math.abs(a) + 40) / b;
    for (var i = 0; i < 200; i++) { var mid = (lo + hi) / 2; if (1 - mid * b * (1 - share(mid, a, b)) > 0) lo = mid; else hi = mid; }
    return (lo + hi) / 2;
  }
  function softplus(x) { return x > 30 ? x : Math.log1p(Math.exp(x)); }
  window.SEV = { share: share, pStar: pStar, cs: function (p, a, b) { return softplus(a - b * p) / b; } };

  function sevDraw() {
    var a = +document.getElementById("sev-a").value, b = +document.getElementById("sev-b").value, N = +document.getElementById("sev-n").value;
    var dec = function (x, d) { var s = x.toFixed(d); return JLO.lang() === "es" ? s.replace(".", ",") : s; };
    document.getElementById("a-val").textContent = dec(a, 1);
    document.getElementById("b-val").textContent = dec(b, 2);
    document.getElementById("n-val").textContent = JLO.fmt(N);
    var ps = pStar(a, b), ss = share(ps, a, b), R = ps * ss, CS0 = SEV.cs(0, a, b), CSr = SEV.cs(ps, a, b), DWL = CS0 - R - CSr;
    var eur = function (x) { return JLO.lang() === "es" ? JLO.fmt(Math.round(x)) + " €" : "€" + JLO.fmt(Math.round(x)); };
    var eur2 = function (x) { return JLO.lang() === "es" ? dec(x, 2) + " €" : "€" + dec(x, 2); };
    document.getElementById("sev-out").innerHTML =
      '<div class="wtp"><b>' + eur2(ps) + "</b><span>" + T("simulated price per visit", "precio simulado por visita") + "</span></div>" +
      '<div class="wtp"><b>' + dec(100 * ss, 1) + " %</b><span>" + T("of potential visits made at that price", "de las visitas potenciales realizadas a ese precio") + "</span></div>" +
      '<div class="wtp" style="border-left:4px solid var(--series-2)"><b>' + eur(N * R) + "</b><span>" + T("simulated exchange value per year", "valor de cambio simulado al año") + "</span></div>" +
      '<div class="wtp" style="border-left:4px solid var(--series-1)"><b>' + eur(N * CSr) + "</b><span>" + T("consumer surplus retained by visitors", "excedente que conservan los visitantes") + "</span></div>" +
      '<div class="wtp" style="border-left:4px solid var(--ink-3)"><b>' + eur(N * DWL) + "</b><span>" + T("surplus of visits excluded by the price", "excedente de las visitas excluidas por el precio") + "</span></div>" +
      '<div class="wtp"><b>' + eur(N * CS0) + "</b><span>" + T("total consumer surplus of the free service; the exchange value is ", "excedente total del servicio gratuito; el valor de cambio es el ") + dec(100 * R / CS0, 0) + " %</span></div>";

    var box = document.getElementById("sev-chart"); box.innerHTML = "";
    var NS = "http://www.w3.org/2000/svg", W = 520, H = 340, m = { t: 12, r: 14, b: 40, l: 50 };
    var svg = document.createElementNS(NS, "svg"); svg.setAttribute("viewBox", "0 0 " + W + " " + H); svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", JLO.pick("Demand curve with simulated exchange value", "Curva de demanda con el valor de cambio simulado"));
    box.appendChild(svg);
    var pRaw = Math.max(ps * 2.2, (a + Math.log(99)) / b), e10 = Math.pow(10, Math.floor(Math.log10(pRaw / 4))), mm = pRaw / 4 / e10;
    var pTop = 4 * e10 * (mm <= 1 ? 1 : mm <= 2 ? 2 : mm <= 2.5 ? 2.5 : mm <= 5 ? 5 : 10), iw = W - m.l - m.r, ih = H - m.t - m.b;
    var X = function (s) { return m.l + iw * s; }, Y = function (p) { return m.t + ih - ih * Math.min(p, pTop) / pTop; };
    function add(tag, at) { var n = document.createElementNS(NS, tag); for (var k in at) n.setAttribute(k, at[k]); svg.appendChild(n); return n; }
    var defs = add("defs", {});
    defs.innerHTML = '<pattern id="hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" fill="var(--paper)"/><line x1="0" y1="0" x2="0" y2="6" stroke="var(--ink-3)" stroke-width="1.6" opacity=".55"/></pattern>';
    for (var g = 0; g <= 4; g++) {
      add("line", { x1: m.l, x2: W - m.r, y1: Y(pTop * g / 4), y2: Y(pTop * g / 4), stroke: "var(--chart-grid)" });
      var tl = add("text", { x: m.l - 6, y: Y(pTop * g / 4) + 4, "text-anchor": "end" }); tl.textContent = dec(pTop * g / 4, (pTop / 4) % 1 ? 1 : 0);
      var tx = add("text", { x: X(g / 4), y: H - m.b + 16, "text-anchor": "middle" }); tx.textContent = (g * 25) + "%";
    }
    var n = 160, curve = [], i, p;
    for (i = 0; i <= n; i++) { p = pTop * i / n; curve.push([share(p, a, b), p]); }
    /* deadweight: s between s* and s(p), p < p* */
    var dw = "M" + X(ss) + "," + Y(0);
    for (i = 0; i <= n; i++) { p = ps * i / n; dw += "L" + X(share(p, a, b)) + "," + Y(p); }
    dw += "L" + X(ss) + "," + Y(ps) + "Z";
    add("path", { d: dw, fill: "url(#hatch)" });
    /* consumer surplus retained: p > p*, s < s(p) */
    var cs = "M" + X(0) + "," + Y(ps) + "L" + X(ss) + "," + Y(ps);
    for (i = 0; i <= n; i++) { p = ps + (pTop - ps) * i / n; cs += "L" + X(share(p, a, b)) + "," + Y(p); }
    cs += "L" + X(0) + "," + Y(pTop) + "Z";
    add("path", { d: cs, fill: "var(--series-1)", "fill-opacity": .32 });
    add("rect", { x: X(0), y: Y(ps), width: X(ss) - X(0), height: Y(0) - Y(ps), fill: "var(--series-2)", "fill-opacity": .78 });
    add("path", { d: "M" + curve.map(function (c) { return X(c[0]) + "," + Y(c[1]); }).join("L"), fill: "none", stroke: "var(--ink)", "stroke-width": 2 });
    add("circle", { cx: X(ss), cy: Y(ps), r: 5, fill: "var(--paper)", stroke: "var(--ink)", "stroke-width": 2 });
    add("line", { x1: m.l, x2: W - m.r, y1: Y(0), y2: Y(0), stroke: "var(--ink-3)" });
    var xl = add("text", { x: m.l + iw / 2, y: H - 6, "text-anchor": "middle", style: "fill:var(--ink-2);font-size:12px" }); xl.textContent = JLO.pick("Share of potential visits", "Proporción de visitas potenciales");
    var yl = add("text", { x: 14, y: m.t + ih / 2, "text-anchor": "middle", transform: "rotate(-90 14 " + (m.t + ih / 2) + ")", style: "fill:var(--ink-2);font-size:12px" }); yl.textContent = JLO.pick("Price per visit (€)", "Precio por visita (€)");
    document.getElementById("sev-legend").innerHTML =
      '<span><i style="background:var(--series-2);opacity:.78"></i>' + T("Simulated exchange value", "Valor de cambio simulado") + "</span>" +
      '<span><i style="background:var(--series-1);opacity:.32"></i>' + T("Consumer surplus retained", "Excedente conservado") + "</span>" +
      '<span><i style="background-color:var(--paper);background-image:repeating-linear-gradient(45deg,var(--ink-3) 0 1.5px,transparent 1.5px 5px);border:1px solid var(--rule)"></i>' + T("Surplus of excluded visits", "Excedente de visitas excluidas") + "</span>";
  }
  function sevInit() {
    if (!document.getElementById("sev-a")) return;
    if (!sevInit.done) ["sev-a", "sev-b", "sev-n"].forEach(function (id) { document.getElementById(id).addEventListener("input", sevDraw); });
    sevInit.done = true;
    sevDraw();
  }

  document.addEventListener("DOMContentLoaded", function () {
    keyPubs(); ceBuild(); sevInit();
    JLO.onChange(function () { ceBuild(); sevInit(); keyPubs(); });
  });
})();
