/* About page: career and education timelines, peer-review charts, software and profiles. */
document.addEventListener("DOMContentLoaded", function () {
  "use strict";
  var T = JLO.t;

  var car = document.getElementById("career");
  CAREER.forEach(function (c, i) {
    var li = document.createElement("li"); if (!c.end) li.className = "now";
    li.innerHTML = '<div class="when">' + (c.end && c.end.slice(-4) === c.start.slice(-4) ? c.start.slice(-4) : c.start.slice(-4) + "–" + (c.end ? c.end.slice(-4) : T("now", "hoy"))) + '</div><div class="what"><h4>' + T(c.en.role, c.es.role) + "</h4><p>" + T(c.en.org, c.es.org) + '</p><p class="small muted">' + T(c.start + (c.end ? " to " + c.end : " to present"), monthES(c.start) + (c.end ? " a " + monthES(c.end) : " hasta hoy")) + "</p></div>";
    car.appendChild(li);
  });
  var ed = document.getElementById("education");
  EDUCATION.forEach(function (e) {
    var li = document.createElement("li");
    li.innerHTML = '<div class="when">' + e.year + '</div><div class="what"><h4>' + T(e.en, e.es) + "</h4><p>" + e.org + "</p></div>";
    ed.appendChild(li);
  });

  /* peer review charts */
  var R = METRICS.reviews;
  document.getElementById("rev-sub").innerHTML = T(R.total + " reviews for " + R.journals + " journals, " + R.by_year[0].year + " to " + R.by_year[R.by_year.length - 1].year,
    R.total + " revisiones para " + R.journals + " revistas, " + R.by_year[0].year + " a " + R.by_year[R.by_year.length - 1].year);
  function drawReviews() {
    var top = R.by_journal.slice(0, 11).map(function (d) { return { label: d[0], value: d[1] }; });
    var rest = R.by_journal.slice(11), restN = rest.reduce(function (s, d) { return s + d[1]; }, 0);
    top.push({ label: JLO.pick(rest.length + " other journals", "Otras " + rest.length + " revistas"), value: restN, others: rest });
    JLO.hbarChart(document.getElementById("rev-journals"), top, { color: "var(--series-1)", aria: "Verified reviews by journal",
      tipFmt: function (d) { return d.others ? d.others.map(function (o) { return o[0] + ": " + o[1]; }).join("<br>") : d.value + JLO.pick(" reviews", " revisiones"); } });
    var years = [], byY = {};
    R.by_year.forEach(function (d) { byY[d.year] = d.n; });
    for (var y = R.by_year[0].year; y <= R.by_year[R.by_year.length - 1].year; y++) years.push({ x: y, y: byY[y] || 0 });
    JLO.barChart(document.getElementById("rev-years"), years, { color: "var(--series-1)", aria: "Verified reviews by year",
      tipFmt: function (d) { return "<b>" + d.x + "</b>: " + d.y + JLO.pick(" reviews", " revisiones"); } });
  }
  drawReviews(); JLO.onChange(drawReviews);
  JLO.tableView(document.getElementById("rev-journals").parentNode, [T("Journal", "Revista"), T("Reviews", "Revisiones")],
    R.by_journal.map(function (d) { return [d[0], d[1]]; }), T("Table view", "Ver como tabla"));

  /* software */
  var sw = document.getElementById("software");
  SOFTWARE.forEach(function (s) {
    sw.insertAdjacentHTML("beforeend", '<div class="card" style="margin-bottom:16px"><div class="body"><span class="pill ochre">' + T("Software registered with a notary", "Programa registrado notarialmente") + " · " + s.year +
      '</span><h3 style="margin-top:10px">' + T(s.en, s.es) + '</h3><p class="small">' + s.authors + '</p><p class="small muted" style="margin:0">' + T("Registration ", "Registro ") + s.reg + "</p></div></div>");
  });

  /* profiles */
  var P = PROFILE, pr = document.getElementById("profiles");
  var items = [
    ["https://orcid.org/" + P.orcid, "iD", "#5f8a1c", "ORCID", P.orcid],
    ["https://www.scopus.com/authid/detail.uri?authorId=" + P.scopus, "Sc", "#e9711c", "Scopus", P.scopus],
    ["https://www.webofscience.com/wos/author/record/" + P.researcherid, "WoS", "#5e33bf", "Web of Science ResearcherID", P.researcherid],
    ["https://ideas.repec.org/e/" + P.repec + ".html", "RePEc", "#1d5f7d", "RePEc / IDEAS", P.repec],
    ["https://openalex.org/" + P.openalex, "OA", "#b5762a", "OpenAlex", P.openalex],
    ["https://www.icman.csic.es/", "CSIC", "#c8102e", "ICMAN-CSIC", T("Institute website", "Web del instituto")]
  ];
  if (P.scholar) items.splice(1, 0, [P.scholar, "GS", "#4285f4", "Google Scholar", P.scholar_id]);
  items.forEach(function (it) {
    pr.insertAdjacentHTML("beforeend", '<a class="idlink" href="' + it[0] + '" rel="noopener"><span class="ic" style="background:' + it[2] + ';font-size:' + (it[1].length > 3 ? ".62rem" : ".8rem") + '">' + it[1] + "</span><span>" + it[3] + "<small>" + it[4] + "</small></span></a>");
  });
  var m = METRICS.openalex_author;
  var g = P.scholar_stats, gd = g ? g.date.split("-") : null, MON = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
    MES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
  document.getElementById("scholar-note").innerHTML = T("OpenAlex attributes " + m.works + " records and " + JLO.fmt(m.cites) + " citations to my author profile (h-index " + m.h + ")" +
      (g ? "; my Google Scholar profile counts " + JLO.fmt(g.cites) + " citations, an h-index of " + g.h + " and an i10-index of " + g.i10 + " (" + (+gd[2]) + " " + MON[+gd[1] - 1] + " " + gd[0] + ")" : "") +
      ". The figures elsewhere on this site are computed over the " + METRICS.n_works + " works listed in ORCID.",
    "OpenAlex atribuye a mi perfil " + m.works + " registros y " + JLO.fmt(m.cites) + " citas (índice h " + m.h + ")" +
      (g ? "; mi perfil de Google Scholar recoge " + JLO.fmt(g.cites) + " citas, un índice h de " + g.h + " y un índice i10 de " + g.i10 + " (" + (+gd[2]) + " de " + MES[+gd[1] - 1] + " de " + gd[0] + ")" : "") +
      ". Las cifras del resto del sitio se calculan sobre los " + METRICS.n_works + " trabajos registrados en ORCID.");
});
