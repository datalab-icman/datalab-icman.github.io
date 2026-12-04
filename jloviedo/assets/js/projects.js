/* Projects page: role-coloured timeline and one card per project. */
document.addEventListener("DOMContentLoaded", function () {
  "use strict";
  var T = JLO.t;
  var COL = { pi: "var(--series-2)", participant: "var(--series-1)" };
  function draw() {
    document.getElementById("g-legend").innerHTML = '<span><i style="background:' + COL.pi + '"></i>' + T("Principal investigator (overall or at the institute)", "Investigador principal (del proyecto o en el instituto)") + '</span><span><i style="background:' + COL.participant + '"></i>' + T("Participating researcher", "Investigador participante") + "</span>";
    var items = PROJECTS.slice().sort(function (a, b) { return a.start - b.start; }).map(function (p) {
      return { label: p.acr, start: p.start, end: p.end, color: COL[p.role], href: "p-" + p.id,
        tip: "<b>" + p.acr + "</b><br>" + JLO.pick(p.dates, monthES(p.dates).replace(" to ", " a ")) + "<br>" + JLO.pick(p.en_role, p.es_role) };
    });
    var now = new Date(), nowY = now.getFullYear() + now.getMonth() / 12;
    JLO.gantt(document.getElementById("gantt"), items, { from: 2011, to: 2029, now: nowY, nowLabel: JLO.pick("Today", "Hoy"), aria: "Project timeline" });
    var list = document.getElementById("proj-list");
    list.innerHTML = PROJECTS.map(function (p) {
      return '<article class="proj reveal in" id="p-' + p.id + '"><div class="ph" style="background-image:url(\'assets/img/photos/' + p.img + '-sm.jpg\')"><span class="acr">' + p.acr + '</span></div><div class="pb">' +
        '<span class="pill ' + (p.role === "pi" ? "ochre" : "sea") + '">' + T(p.en_role, p.es_role) + "</span>" +
        '<h3 style="margin-top:12px">' + T(p.title, p.es_title) + "</h3><dl>" +
        "<dt>" + T("Funder", "Financiador") + "</dt><dd>" + T(p.funder, p.es_funder) + "</dd>" +
        "<dt>" + T("Reference", "Referencia") + "</dt><dd>" + p.ref + "</dd>" +
        "<dt>" + T("Period", "Periodo") + "</dt><dd>" + T(p.dates, monthES(p.dates).replace(" to ", " a ")) + "</dd>" +
        "<dt>" + T("Coordination", "Coordinación") + "</dt><dd>" + T(p.coord, p.es_coord) + "</dd>" +
        "<dt>" + T("Grant", "Subvención") + "</dt><dd>" + T(p.total, p.es_total) + "</dd>" +
        (p.local ? "<dt>" + T("Institute share", "Para el instituto") + "</dt><dd>" + T(p.local, p.es_local) + "</dd>" : "") +
        "</dl>" + (p.cordis ? '<p style="margin:16px 0 0"><a class="mini-btn" href="' + p.cordis + '" rel="noopener">CORDIS</a></p>' : "") + "</div></article>";
    }).join("");
  }
  draw(); JLO.onChange(draw);
});
