/* Shared behaviour: language and theme switches, navigation, reveal on scroll,
   animated counters, copy-to-clipboard toast and a small SVG chart toolkit. */
(function () {
  "use strict";
  var root = document.documentElement;

  /* language: stored choice, else the browser language */
  var qs = new URLSearchParams(location.search);
  var lang = qs.get("lang") || localStorage.getItem("jlo-lang") || ((navigator.language || "en").slice(0, 2) === "es" ? "es" : "en");
  if (lang !== "es") lang = "en";
  if (qs.has("static")) root.classList.add("static");
  root.setAttribute("data-lang", lang);
  root.setAttribute("lang", lang);
  /* theme: stored choice, else the system setting */
  var theme = qs.get("theme") || localStorage.getItem("jlo-theme") || (window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  root.setAttribute("data-theme", theme);

  window.JLO = window.JLO || {};
  JLO.lang = function () { return root.getAttribute("data-lang"); };
  JLO.t = function (en, es) { return '<span data-l="en">' + en + '</span><span data-l="es">' + es + "</span>"; };
  JLO.pick = function (en, es) { return JLO.lang() === "es" ? es : en; };
  var MES = { Jan: "ene", Feb: "feb", Mar: "mar", Apr: "abr", May: "may", Jun: "jun", Jul: "jul", Aug: "ago", Sep: "sep", Oct: "oct", Nov: "nov", Dec: "dic" };
  window.monthES = function (s) { return String(s).replace(/\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\b/g, function (m) { return MES[m]; }); };
  JLO.fmt = function (n) { return Number(n).toLocaleString(JLO.lang() === "es" ? "es-ES" : "en-GB"); };
  var listeners = [];
  JLO.onChange = function (fn) { listeners.push(fn); };
  function fire() { listeners.forEach(function (fn) { try { fn(); } catch (e) { console.error(e); } }); }

  document.addEventListener("DOMContentLoaded", function () {
    var langBtn = document.getElementById("lang-btn");
    var themeBtn = document.getElementById("theme-btn");
    function paintLang() { if (langBtn) langBtn.textContent = JLO.lang() === "en" ? "ES" : "EN"; }
    paintLang();
    if (langBtn) langBtn.addEventListener("click", function () {
      var l = JLO.lang() === "en" ? "es" : "en";
      root.setAttribute("data-lang", l); root.setAttribute("lang", l);
      localStorage.setItem("jlo-lang", l); paintLang(); syncPlaceholders(); fire();
    });
    if (themeBtn) themeBtn.addEventListener("click", function () {
      var th = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", th); localStorage.setItem("jlo-theme", th); fire();
    });
    function syncPlaceholders() {
      document.querySelectorAll("[data-ph-en]").forEach(function (el) {
        el.setAttribute("placeholder", el.getAttribute("data-ph-" + JLO.lang()));
      });
    }
    syncPlaceholders();

    /* mobile menu */
    var menu = document.getElementById("menu-btn"), nav = document.getElementById("nav");
    if (menu && nav) menu.addEventListener("click", function () {
      var open = nav.classList.toggle("open"); menu.setAttribute("aria-expanded", open ? "true" : "false");
    });

    /* header state */
    var header = document.querySelector(".site-header");
    function onScroll() { if (header) header.classList.toggle("scrolled", window.scrollY > 30); }
    onScroll(); window.addEventListener("scroll", onScroll, { passive: true });

    /* reveal on scroll */
    var io = "IntersectionObserver" in window ? new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px" }) : null;
    var still = qs.has("static");
    document.querySelectorAll(".reveal").forEach(function (el) { io && !still ? io.observe(el) : el.classList.add("in"); });

    /* counters */
    var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    var co = "IntersectionObserver" in window ? new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { count(e.target); co.unobserve(e.target); } });
    }) : null;
    document.querySelectorAll("[data-count]").forEach(function (el) { co && !reduce && !still ? co.observe(el) : (el.textContent = JLO.fmt(el.getAttribute("data-count"))); });
    function count(el) {
      var target = +el.getAttribute("data-count"), t0 = performance.now(), dur = 1400;
      (function step(t) {
        var p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
        el.textContent = JLO.fmt(Math.round(target * e));
        if (p < 1) requestAnimationFrame(step);
      })(t0);
      setTimeout(function () { el.textContent = JLO.fmt(target); }, dur + 150);
    }
    JLO.onChange(function () { document.querySelectorAll("[data-count]").forEach(function (el) { el.textContent = JLO.fmt(el.getAttribute("data-count")); }); });

    /* footer year */
    var y = document.getElementById("year"); if (y) y.textContent = new Date().getFullYear();
  });

  /* toast */
  JLO.toast = function (msg) {
    var el = document.querySelector(".toast");
    if (!el) { el = document.createElement("div"); el.className = "toast"; el.setAttribute("role", "status"); document.body.appendChild(el); }
    el.textContent = msg; el.classList.add("show");
    clearTimeout(el._t); el._t = setTimeout(function () { el.classList.remove("show"); }, 1800);
  };
  JLO.copy = function (text, msg) {
    function done() { JLO.toast(msg || JLO.pick("Copied to clipboard", "Copiado al portapapeles")); }
    if (navigator.clipboard && window.isSecureContext) { navigator.clipboard.writeText(text).then(done); return; }
    var ta = document.createElement("textarea"); ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); done(); } catch (e) { } ta.remove();
  };

  /* ---- SVG chart toolkit ------------------------------------------------ */
  var NS = "http://www.w3.org/2000/svg";
  function el(tag, attrs, parent) {
    var n = document.createElementNS(NS, tag);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  }
  function niceMax(v) {
    if (v <= 0) return 1;
    var p = Math.pow(10, Math.floor(Math.log10(v))), m = v / p;
    var n = m <= 1 ? 1 : m <= 2 ? 2 : m <= 2.5 ? 2.5 : m <= 5 ? 5 : 10;
    return n * p;
  }
  function tipFor(container) {
    var tip = container.querySelector(".tip");
    if (!tip) { tip = document.createElement("div"); tip.className = "tip"; container.appendChild(tip); }
    return tip;
  }
  function showTip(container, tip, html, x, y) {
    tip.innerHTML = html; tip.style.left = x + "px"; tip.style.top = y + "px"; tip.style.opacity = 1;
  }

  /* vertical bars: data = [{x, y, label?}], opts = {color, yLabel, tipFmt, highlightLast, partialLast} */
  JLO.barChart = function (container, data, opts) {
    opts = opts || {};
    container.innerHTML = "";
    var W = 640, H = opts.height || 260, m = { t: 14, r: 10, b: 28, l: 38 };
    var svg = el("svg", { viewBox: "0 0 " + W + " " + H, role: "img", "aria-label": opts.aria || "" }, container);
    var max = niceMax(Math.max.apply(null, data.map(function (d) { return d.y; })));
    var iw = W - m.l - m.r, ih = H - m.t - m.b, bw = iw / data.length, gap = Math.max(2, bw * 0.22);
    var g = el("g", { class: "grid" }, svg);
    for (var i = 0; i <= 4; i++) {
      var yv = max * i / 4, yy = m.t + ih - ih * i / 4;
      el("line", { x1: m.l, x2: W - m.r, y1: yy, y2: yy }, g);
      var tx = el("text", { x: m.l - 8, y: yy + 4, "text-anchor": "end" }, svg); tx.textContent = JLO.fmt(yv);
    }
    var tip = tipFor(container);
    var step = Math.ceil(data.length / 14);
    data.forEach(function (d, i) {
      var h = ih * d.y / max, x = m.l + i * bw + gap / 2, w = bw - gap, y = m.t + ih - h;
      var r = Math.min(4, w / 2, h);
      var path = "M" + x + "," + (m.t + ih) + "V" + (y + r) + "Q" + x + "," + y + " " + (x + r) + "," + y + "H" + (x + w - r) + "Q" + (x + w) + "," + y + " " + (x + w) + "," + (y + r) + "V" + (m.t + ih) + "Z";
      var fill = opts.color || "var(--series-1)";
      var b = el("path", { d: h > 0 ? path : "", class: "bar", fill: fill }, svg);
      if (opts.partialLast && i === data.length - 1) { b.setAttribute("fill-opacity", "0.55"); }
      var hit = el("rect", { x: m.l + i * bw, y: m.t, width: bw, height: ih, fill: "transparent" }, svg);
      hit.addEventListener("mousemove", function (ev) {
        b.classList.add("hot");
        var rect = container.getBoundingClientRect(), sx = rect.width / W;
        showTip(container, tip, opts.tipFmt ? opts.tipFmt(d) : "<b>" + d.x + "</b>: " + JLO.fmt(d.y), (x + w / 2) * sx, y * sx);
      });
      hit.addEventListener("mouseleave", function () { b.classList.remove("hot"); tip.style.opacity = 0; });
      if (i === data.length - 1 || (i % step === 0 && data.length - 1 - i >= step)) {
        var lt = el("text", { x: x + w / 2, y: H - 8, "text-anchor": "middle" }, svg); lt.textContent = d.x;
      }
    });
    el("line", { x1: m.l, x2: W - m.r, y1: m.t + ih, y2: m.t + ih, stroke: "var(--ink-3)", "stroke-width": 1 }, svg);
  };

  /* horizontal bars: data = [{label, value}] */
  JLO.hbarChart = function (container, data, opts) {
    opts = opts || {};
    container.innerHTML = "";
    var W = 640, row = 26, m = { t: 6, r: 40, b: 6, l: 250 }, H = m.t + m.b + row * data.length;
    var svg = el("svg", { viewBox: "0 0 " + W + " " + H, role: "img", "aria-label": opts.aria || "" }, container);
    var max = Math.max.apply(null, data.map(function (d) { return d.value; }));
    var iw = W - m.l - m.r, tip = tipFor(container);
    data.forEach(function (d, i) {
      var y = m.t + i * row, w = Math.max(2, iw * d.value / max), h = row - 9;
      var lab = el("text", { x: m.l - 10, y: y + h / 2 + 4, "text-anchor": "end", style: "fill:var(--ink-2);font-size:12px" }, svg);
      lab.textContent = d.label.length > 40 ? d.label.slice(0, 38) + "…" : d.label;
      var r = Math.min(4, h / 2);
      var b = el("path", { class: "bar", fill: opts.color || "var(--series-1)", d: "M" + m.l + "," + y + "H" + (m.l + w - r) + "Q" + (m.l + w) + "," + y + " " + (m.l + w) + "," + (y + r) + "V" + (y + h - r) + "Q" + (m.l + w) + "," + (y + h) + " " + (m.l + w - r) + "," + (y + h) + "H" + m.l + "Z" }, svg);
      var v = el("text", { x: m.l + w + 6, y: y + h / 2 + 4, style: "fill:var(--ink-2);font-size:12px;font-weight:600" }, svg); v.textContent = d.value;
      var hit = el("rect", { x: 0, y: y - 2, width: W, height: row, fill: "transparent" }, svg);
      hit.addEventListener("mousemove", function () {
        b.classList.add("hot");
        var sx = container.getBoundingClientRect().width / W;
        showTip(container, tip, "<b>" + d.label + "</b><br>" + (opts.tipFmt ? opts.tipFmt(d) : d.value), (m.l + w / 2) * sx, y * sx);
      });
      hit.addEventListener("mouseleave", function () { b.classList.remove("hot"); tip.style.opacity = 0; });
    });
  };

  /* project timeline: items = [{label, start, end, cls, tip}] */
  JLO.gantt = function (container, items, opts) {
    opts = opts || {};
    container.innerHTML = "";
    var y0 = Math.floor(opts.from), y1 = Math.ceil(opts.to);
    var W = 980, row = 34, m = { t: 30, r: 16, b: opts.now ? 26 : 10, l: 120 }, H = m.t + m.b + row * items.length;
    var svg = el("svg", { viewBox: "0 0 " + W + " " + H, role: "img", "aria-label": opts.aria || "" }, container);
    var iw = W - m.l - m.r, sx = function (v) { return m.l + iw * (v - y0) / (y1 - y0); };
    var g = el("g", { class: "grid" }, svg);
    for (var y = y0; y <= y1; y++) {
      el("line", { x1: sx(y), x2: sx(y), y1: m.t - 6, y2: H - m.b }, g);
      if ((y - y0) % 2 === 0 || y1 - y0 < 12) { var t = el("text", { x: sx(y) + 3, y: m.t - 12 }, svg); t.textContent = y; }
    }
    var tip = tipFor(container);
    items.forEach(function (it, i) {
      var y = m.t + i * row + 6, h = row - 12, x = sx(it.start), w = Math.max(4, sx(it.end) - sx(it.start));
      var lab = el("text", { x: m.l - 12, y: y + h / 2 + 4, "text-anchor": "end", style: "fill:var(--ink);font-size:12.5px;font-weight:600" }, svg); lab.textContent = it.label;
      var b = el("rect", { x: x, y: y, width: w, height: h, rx: 4, class: "bar", fill: it.color }, svg);
      var hit = el("rect", { x: x, y: y - 4, width: w, height: h + 8, fill: "transparent", style: "cursor:pointer" }, svg);
      hit.addEventListener("mousemove", function () {
        b.classList.add("hot");
        var s = container.getBoundingClientRect().width / W;
        showTip(container, tip, it.tip, (x + w / 2) * s, y * s);
      });
      hit.addEventListener("mouseleave", function () { b.classList.remove("hot"); tip.style.opacity = 0; });
      if (it.href) hit.addEventListener("click", function () { location.hash = it.href; });
    });
    if (opts.now) {
      var nx = sx(opts.now);
      el("line", { x1: nx, x2: nx, y1: m.t - 6, y2: H - m.b, stroke: "var(--ink)", "stroke-width": 1.5, "stroke-dasharray": "4 3" }, svg);
      var nt = el("text", { x: nx, y: H - 8, "text-anchor": "middle", style: "fill:var(--ink);font-weight:600" }, svg); nt.textContent = opts.nowLabel || "";
    }
  };

  JLO.tableView = function (container, head, rows, summary) {
    var d = document.createElement("details"); d.className = "table-view";
    var s = document.createElement("summary"); s.innerHTML = summary; d.appendChild(s);
    var t = "<table><thead><tr>" + head.map(function (h) { return "<th>" + h + "</th>"; }).join("") + "</tr></thead><tbody>";
    rows.forEach(function (r) { t += "<tr>" + r.map(function (c) { return "<td>" + c + "</td>"; }).join("") + "</tr>"; });
    d.insertAdjacentHTML("beforeend", t + "</tbody></table>");
    container.appendChild(d);
  };
})();
