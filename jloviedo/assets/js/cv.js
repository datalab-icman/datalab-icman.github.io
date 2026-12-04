/* CV sheet, rendered in the active language from the same data as the website. */
document.addEventListener("DOMContentLoaded", function () {
  "use strict";
  var F = JLO.pub;
  function render() {
    var es = JLO.lang() === "es", L = function (en, sp) { return es ? sp : en; }, M = METRICS;
    var h = "";
    h += '<div class="cv-top"><div><h1>José Luis Oviedo Pro</h1><div class="pos">' +
      L("Research Scientist (Investigador Científico), Spanish National Research Council (CSIC)", "Investigador Científico de OPI, Consejo Superior de Investigaciones Científicas (CSIC)") + "<br>" +
      "Instituto de Ciencias Marinas de Andalucía (ICMAN)</div>" +
      '<div class="contact"><span>' + PROFILE.address + '</span><span><a href="mailto:' + PROFILE.email + '">' + PROFILE.email + '</a></span><span>ORCID <a href="https://orcid.org/' + PROFILE.orcid + '">' + PROFILE.orcid + "</a></span>" + (PROFILE.scholar ? '<span>Google Scholar <a href="' + PROFILE.scholar + '">' + PROFILE.scholar_id + "</a></span>" : "") + "<span>Scopus " + PROFILE.scopus + "</span><span>ResearcherID " + PROFILE.researcherid + "</span></div></div>" +
      '<img src="assets/img/portrait.jpg" alt=""></div>';
    h += '<div class="cv-strip">' +
      "<div><b>" + M.n_works + "</b><span>" + L("publications in ORCID", "publicaciones en ORCID") + "</span></div>" +
      "<div><b>" + JLO.fmt(M.cites) + "</b><span>" + L("citations (OpenAlex)", "citas (OpenAlex)") + "</span></div>" +
      "<div><b>" + M.h + "</b><span>" + L("h-index (OpenAlex)", "índice h (OpenAlex)") + "</span></div>" +
      "<div><b>" + PROJECTS.length + "</b><span>" + L("funded projects, 6 as PI", "proyectos financiados, 6 como IP") + "</span></div>" +
      "<div><b>" + M.reviews.total + "</b><span>" + L("verified reviews, " + M.reviews.journals + " journals", "revisiones verificadas, " + M.reviews.journals + " revistas") + "</span></div></div>";

    h += "<h2>" + L("Profile", "Perfil") + "</h2><p>" + L(
      "Environmental and natural resource economist. My research addresses the economic analysis and valuation of natural resources and ecosystem services, with emphasis on non-market goods and services and their valuation methods, along three lines: (i) the improvement of stated preference methods; (ii) economic valuation methods and their application to ecosystem accounting, including the simulated exchange value method; and (iii) the modelling of natural resource use and management. I have carried out this work within five European projects, a project of the U.S. National Science Foundation, two projects of the Spanish National R&D Plan and a bilateral action with the University of California, Berkeley, in collaboration with ecologists, biologists, foresters and marine scientists.",
      "Economista ambiental y de los recursos naturales. Mi investigación aborda el análisis y la valoración económica de los recursos naturales y de los servicios de los ecosistemas, con especial atención a los bienes y servicios sin mercado y a sus métodos de valoración, en tres líneas: (i) la mejora de los métodos de preferencias declaradas; (ii) los métodos de valoración económica y su aplicación a las cuentas de ecosistemas, incluido el método de los valores de cambio simulados; y (iii) la modelización del uso y la gestión de los recursos naturales. He desarrollado este trabajo en cinco proyectos europeos, un proyecto de la National Science Foundation de EE. UU., dos proyectos del Plan Nacional de I+D+i y una acción bilateral con la Universidad de California en Berkeley, en colaboración con investigadores de la ecología, la biología, las ciencias forestales y las ciencias marinas.") + "</p>";
    h += "<p>" + [L("Ecosystem accounting", "Cuentas de ecosistemas"), L("Discrete choice", "Elección discreta"), L("Experiments", "Experimentos"), L("Stated preferences", "Preferencias declaradas"), L("Environmental valuation", "Valoración ambiental"), L("Land use", "Usos del suelo")].map(function (k) { return '<span class="kw">' + k + "</span>"; }).join("") + "</p>";

    h += "<h2>" + L("Professional experience", "Trayectoria profesional") + "</h2>";
    CAREER.forEach(function (c) {
      h += '<div class="cv-row"><div class="d">' + (es ? monthES(c.start) : c.start) + (c.end ? " – " + (es ? monthES(c.end) : c.end) : L(" – present", " – actualidad")) + "</div><div><b>" + (es ? c.es.role : c.en.role) + '</b><br><span class="sub">' + (es ? c.es.org : c.en.org) + "</span></div></div>";
    });
    h += "<h2>" + L("Education", "Formación académica") + "</h2>";
    EDUCATION.forEach(function (e) { h += '<div class="cv-row"><div class="d">' + e.year + "</div><div><b>" + (es ? e.es : e.en) + '</b>, <span class="sub">' + e.org + "</span></div></div>"; });

    h += "<h2>" + L("Research projects", "Proyectos de investigación") + "</h2>";
    PROJECTS.forEach(function (p) {
      h += '<div class="cv-proj"><div class="d" style="color:#6f7873;font-size:8.8pt">' + (es ? monthES(p.dates).replace(" to ", " – ") : p.dates.replace(" to ", " – ")) + "</div><div><b>" + p.acr + "</b>. " + (es ? p.es_title : p.title) +
        '<span class="r ' + (p.role === "pi" ? "pi" : "pa") + '">' + (p.role === "pi" ? L("PI", "IP") : L("Participant", "Participante")) + '</span><br><span class="sub" style="color:#4a5550">' +
        (es ? p.es_funder : p.funder) + ", " + p.ref + ". " + L("Coordination: ", "Coordinación: ") + (es ? p.es_coord : p.coord) + ". " + (es ? p.es_total : p.total) + ((es ? p.es_local : p.local) ? "; " + (es ? p.es_local : p.local) : "") + ". " + (es ? p.es_role : p.en_role) + ".</span></div></div>";
    });

    h += "<h2>" + L("Publications", "Publicaciones") + "</h2><p style=\"font-size:8.2pt;color:#6f7873\">" +
      L("Complete list from ORCID with Crossref metadata; citations from OpenAlex on " + M.date + ". ★ marks the ten contributions selected in the 2026 CVA.",
        "Lista completa de ORCID con metadatos de Crossref; citas de OpenAlex a " + M.date.split("-").reverse().join("/") + ". ★ indica las diez aportaciones seleccionadas en el CVA de 2026.") + "</p><ol class=\"cv-pubs\">";
    PUBS.slice().sort(function (a, b) { return b.year - a.year || a.title.localeCompare(b.title); }).forEach(function (p) {
      var au = p.authors.length > 12 ? p.authors.slice(0, 3).join(", ") + ", … " + p.authors[p.pos] + ", et al. (" + p.authors.length + L(" authors)", " autores)") : p.authors.join(", ");
      au = au.replace(/(Oviedo JL|Oviedo Pro JL)/, "<b>$1</b>");
      var v = (p.kind === "chapter" && p.book ? L("In ", "En ") + "<i>" + F.esc(p.book) + "</i>. " + F.esc(p.journal) : "<i>" + F.esc(p.journal) + "</i>") + (p.volume ? " " + p.volume + (p.issue ? "(" + p.issue + ")" : "") : "") + (p.pages ? (p.volume ? ": " : ", ") + p.pages : "");
      h += '<li class="' + (p.selected ? "sel" : "") + '">' + au + " (" + p.year + '). <span class="ti">' + F.esc(p.title) + "</span>. " + v + '. <a href="https://doi.org/' + p.doi + '">doi:' + p.doi + "</a>" +
        (p.cites ? ' <span class="ci">· ' + p.cites + L(" cit.", " citas") + "</span>" : "") + "</li>";
    });
    h += "</ol>";

    h += "<h2>" + L("Congress presentations", "Ponencias en congresos") + "</h2>";
    TALKS.forEach(function (t) {
      h += '<div class="cv-row"><div class="d">' + t.year + "</div><div>" + t.authors.replace("Oviedo JL", "<b>Oviedo JL</b>") + ". <b>" + t.title + "</b>. " + (es ? t.es_event : t.event) + ", " + (es ? t.es_city : t.city) + ", " + (es ? t.es_date : t.date) + ". " +
        (t.invited ? L("Invited talk. ", "Ponencia invitada. ") : "") + (t.presenter ? L("Presenter.", "Ponente.") : L("Co-author.", "Coautor.")) + "</div></div>";
    });

    h += '<div class="cv-two"><div><h2>' + L("Knowledge transfer", "Transferencia de resultados") + "</h2>";
    SOFTWARE.forEach(function (s) { h += "<p style=\"text-align:left\"><b>" + (es ? s.es : s.en) + "</b>. " + L("Software registered with a notary, ", "Programa de ordenador registrado notarialmente, ") + s.reg + ". " + s.authors + ".</p>"; });
    h += "</div><div><h2>" + L("Mentoring", "Formación de investigadores") + "</h2><p style=\"text-align:left\">" +
      L("Supervisor of 2 doctoral theses, 3 master's theses, 2 bachelor's theses and 2 curricular internships; supervision of a Youth Guarantee contract and a technical support contract.",
        "Director de 2 tesis doctorales, 3 trabajos de fin de máster, 2 trabajos de fin de grado y 2 prácticas curriculares; supervisión de un contrato de Garantía Juvenil y de un contrato de personal técnico de apoyo.") + "</p></div></div>";

    h += "<h2>" + L("Peer review", "Revisión por pares") + "</h2><p style=\"text-align:left\">" +
      L(M.reviews.total + " reviews verified in ORCID for " + M.reviews.journals + " journals (" + M.reviews.by_year[0].year + " to " + M.reviews.by_year[M.reviews.by_year.length - 1].year + "): ",
        M.reviews.total + " revisiones verificadas en ORCID para " + M.reviews.journals + " revistas (" + M.reviews.by_year[0].year + " a " + M.reviews.by_year[M.reviews.by_year.length - 1].year + "): ") +
      M.reviews.by_journal.map(function (d) { return "<i>" + d[0] + "</i> (" + d[1] + ")"; }).join(", ") + ".</p>";

    h += '<div class="cv-foot">' + L("Updated ", "Actualizado el ") + (es ? M.date.split("-").reverse().join("/") : M.date) + ". " +
      L("Sources: CVA of 27/01/2026; ORCID, Crossref, OpenAlex and CORDIS public records.", "Fuentes: CVA de 27/01/2026; registros públicos de ORCID, Crossref, OpenAlex y CORDIS.") + "</div>";
    document.getElementById("sheet").innerHTML = h;
    document.title = es ? "Currículum | José Luis Oviedo" : "CV | José Luis Oviedo";
  }
  render(); JLO.onChange(render);
});
