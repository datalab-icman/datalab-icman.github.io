/* Publications page: metrics, charts, filters, search, citation copy and BibTeX export. */
document.addEventListener("DOMContentLoaded", function () {
  "use strict";
  var T = JLO.t, M = METRICS, F = JLO.pub;
  var TOPICS = {
    accounting: ["Ecosystem accounting", "Cuentas de ecosistemas"],
    valuation: ["Non-market valuation", "Valoración sin mercado"],
    landowners: ["Landowners and rangelands", "Propietarios y pastizales"],
    biodiversity: ["Biodiversity", "Biodiversidad"],
    coastal: ["Coastal and marine systems", "Sistemas costeros y marinos"],
    energy: ["Energy and carbon", "Energía y carbono"],
    innovation: ["Innovation policy", "Política de innovación"]
  };
  var state = { q: "", sort: "year", first: false, sel: false, oa: false, topic: null };

  function header() {
    document.getElementById("pub-lede").innerHTML = T(M.n_works + " works published between " + M.pubs_by_year[0].year + " and " + M.pubs_by_year[M.pubs_by_year.length - 1].year + ", " + M.n_first + " of them as first author.",
      M.n_works + " trabajos publicados entre " + M.pubs_by_year[0].year + " y " + M.pubs_by_year[M.pubs_by_year.length - 1].year + ", " + M.n_first + " de ellos como primer autor.");
    document.getElementById("pub-kpis").innerHTML =
      '<div class="kpi"><b>' + M.n_works + "</b>" + T("works in ORCID (" + M.n_articles + " articles)", "trabajos en ORCID (" + M.n_articles + " artículos)") + "</div>" +
      '<div class="kpi"><b>' + JLO.fmt(M.cites) + "</b>" + T("citations to these works", "citas a estos trabajos") + "</div>" +
      '<div class="kpi"><b>' + M.h + "</b>" + T("h-index over these works", "índice h de estos trabajos") + "</div>" +
      '<div class="kpi"><b>' + M.i10 + "</b>" + T("works with 10 or more citations", "trabajos con 10 o más citas") + "</div>";
  }

  function charts() {
    var c = M.cites_by_year.map(function (d) { return { x: d.year, y: d.cites }; });
    JLO.barChart(document.getElementById("ch-cites"), c, { color: "var(--series-1)", partialLast: true, aria: "Citations per year",
      tipFmt: function (d) { return "<b>" + d.x + "</b>: " + JLO.fmt(d.y) + JLO.pick(" citations", " citas"); } });
    var by = {}, ys = [];
    PUBS.forEach(function (p) { by[p.year] = (by[p.year] || 0) + 1; });
    for (var y = M.pubs_by_year[0].year; y <= M.pubs_by_year[M.pubs_by_year.length - 1].year; y++) ys.push({ x: y, y: by[y] || 0 });
    JLO.barChart(document.getElementById("ch-pubs"), ys, { color: "var(--series-3)", aria: "Publications per year",
      tipFmt: function (d) { return "<b>" + d.x + "</b>: " + d.y + JLO.pick(d.y === 1 ? " work" : " works", d.y === 1 ? " trabajo" : " trabajos"); } });
  }
  var tvDone = false;
  function tableViews() {
    if (tvDone) return; tvDone = true;
    JLO.tableView(document.getElementById("ch-cites").parentNode, [T("Year", "Año"), T("Citations", "Citas")], M.cites_by_year.map(function (d) { return [d.year, d.cites]; }), T("Table view", "Ver como tabla"));
    JLO.tableView(document.getElementById("ch-pubs").parentNode, [T("Year", "Año"), T("Works", "Trabajos")], M.pubs_by_year.map(function (d) { return [d.year, d.n]; }), T("Table view", "Ver como tabla"));
  }

  function sortOptions() {
    var s = document.getElementById("sort");
    s.innerHTML = '<option value="year">' + JLO.pick("Newest first", "Más recientes") + '</option><option value="cites">' + JLO.pick("Most cited", "Más citados") + "</option>";
    s.value = state.sort;
  }

  function topics() {
    var box = document.getElementById("topics"), counts = {};
    PUBS.forEach(function (p) { p.tags.forEach(function (t) { counts[t] = (counts[t] || 0) + 1; }); });
    box.innerHTML = '<button class="chip" type="button" data-t="" aria-pressed="' + (state.topic === null) + '">' + T("All topics", "Todos los temas") + "</button>" +
      Object.keys(TOPICS).filter(function (k) { return counts[k]; }).map(function (k) {
        return '<button class="chip" type="button" data-t="' + k + '" aria-pressed="' + (state.topic === k) + '">' + T(TOPICS[k][0], TOPICS[k][1]) + ' <span class="muted">' + counts[k] + "</span></button>";
      }).join("");
    box.querySelectorAll(".chip").forEach(function (b) {
      b.addEventListener("click", function () { state.topic = b.getAttribute("data-t") || null; topics(); render(); });
    });
  }

  function norm(s) { return String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase(); }
  function filtered() {
    var q = norm(state.q);
    var r = PUBS.filter(function (p) {
      if (state.first && p.pos !== 0) return false;
      if (state.sel && !p.selected) return false;
      if (state.oa && !p.oa) return false;
      if (state.topic && p.tags.indexOf(state.topic) < 0) return false;
      if (q && norm(p.title + " " + p.authors.join(" ") + " " + p.journal + " " + p.year).indexOf(q) < 0) return false;
      return true;
    });
    r.sort(state.sort === "cites" ? function (a, b) { return (b.cites || 0) - (a.cites || 0) || b.year - a.year; } : function (a, b) { return b.year - a.year || (b.cites || 0) - (a.cites || 0); });
    return r;
  }

  function render() {
    var r = filtered(), list = document.getElementById("list"), html = "", lastY = null;
    document.getElementById("count").innerHTML = T(r.length + " of " + PUBS.length + " works shown", r.length + " de " + PUBS.length + " trabajos");
    r.forEach(function (p) {
      if (state.sort === "year" && p.year !== lastY) { html += '<div class="pub-year">' + p.year + "</div>"; lastY = p.year; }
      var pills = "";
      if (p.selected) pills += '<span class="pill ochre">' + T("Selected", "Seleccionado") + "</span>";
      if (p.pos === 0) pills += '<span class="pill oak">' + T("First author", "Primer autor") + "</span>";
      if (p.oa) pills += '<span class="pill sea">' + T("Open access", "Acceso abierto") + "</span>";
      if (p.kind === "chapter") pills += '<span class="pill">' + T("Book chapter", "Capítulo de libro") + "</span>";
      var i = PUBS.indexOf(p);
      html += '<article class="pub' + (p.selected ? " star" : "") + '"><div>' +
        '<div class="t"><a href="https://doi.org/' + p.doi + '" rel="noopener">' + F.esc(p.title) + "</a></div>" +
        '<div class="a">' + F.authorsHTML(p) + "</div>" +
        '<div class="v">' + F.venueHTML(p) + " · " + p.year + "</div>" +
        '<div class="meta">' + pills +
        '<a class="mini-btn" href="https://doi.org/' + p.doi + '" rel="noopener">DOI</a>' +
        (p.oa_url ? '<a class="mini-btn" href="' + p.oa_url + '" rel="noopener">' + T("Free full text", "Texto completo libre") + "</a>" : "") +
        '<button class="mini-btn" type="button" data-cite="' + i + '">' + T("Copy citation", "Copiar cita") + "</button>" +
        '<button class="mini-btn" type="button" data-bib="' + i + '">BibTeX</button></div></div>' +
        '<div class="side"><div class="cites">' + (p.cites == null ? "–" : JLO.fmt(p.cites)) + '</div><div class="cites-lab">' + T("citations", "citas") + "</div></div></article>";
    });
    list.innerHTML = html || '<div class="empty">' + T("No works match these filters.", "Ningún trabajo cumple estos filtros.") + "</div>";
  }

  document.getElementById("list").addEventListener("click", function (e) {
    var c = e.target.closest("[data-cite]"), b = e.target.closest("[data-bib]");
    if (c) JLO.copy(F.citeText(PUBS[+c.getAttribute("data-cite")]), JLO.pick("Citation copied", "Cita copiada"));
    if (b) JLO.copy(F.bibtex(PUBS[+b.getAttribute("data-bib")]), JLO.pick("BibTeX entry copied", "Entrada BibTeX copiada"));
  });
  document.getElementById("q").addEventListener("input", function (e) { state.q = e.target.value; render(); });
  document.getElementById("sort").addEventListener("change", function (e) { state.sort = e.target.value; render(); });
  [["f-first", "first"], ["f-sel", "sel"], ["f-oa", "oa"]].forEach(function (x) {
    document.getElementById(x[0]).addEventListener("change", function (e) { state[x[1]] = e.target.checked; render(); });
  });
  document.getElementById("bib-all").addEventListener("click", function () {
    var txt = filtered().map(F.bibtex).join("\n\n") + "\n";
    var a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([txt], { type: "application/x-bibtex" }));
    a.download = "Oviedo_publications.bib"; document.body.appendChild(a); a.click(); a.remove();
  });

  function all() { header(); charts(); sortOptions(); topics(); render(); }
  all(); tableViews();
  JLO.onChange(all);
});
