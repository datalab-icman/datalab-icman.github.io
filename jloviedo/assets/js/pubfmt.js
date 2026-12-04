/* Formatting of publication records: author lists, venue strings, plain-text and BibTeX citations. */
(function () {
  "use strict";
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function authorsHTML(p) {
    var a = p.authors || [], pos = p.pos;
    var mark = function (x, i) { return i === pos ? "<b>" + esc(x) + "</b>" : esc(x); };
    if (a.length <= 10) return a.map(mark).join(", ");
    var head = a.slice(0, 3).map(mark).join(", ");
    var me = pos != null && pos > 2 ? ", … <b>" + esc(a[pos]) + "</b>" : "";
    return head + me + ", et al. (" + a.length + JLO.t(" authors", " autores") + ")";
  }
  function authorsText(p) {
    var a = p.authors || [];
    return a.length <= 10 ? a.join(", ") : a.slice(0, 3).join(", ") + " et al.";
  }
  function venueHTML(p) {
    var s = "<i>" + esc(p.journal) + "</i>";
    if (p.kind === "chapter" && p.book) s = JLO.t("In ", "En ") + "<i>" + esc(p.book) + "</i>. " + esc(p.journal);
    if (p.volume) s += " " + esc(p.volume) + (p.issue ? "(" + esc(p.issue) + ")" : "");
    if (p.pages) s += (p.volume ? ": " : ", ") + esc(p.pages);
    return s;
  }
  function citeText(p) {
    var v = p.kind === "chapter" && p.book ? "In " + p.book + ". " + p.journal : p.journal;
    if (p.volume) v += " " + p.volume + (p.issue ? "(" + p.issue + ")" : "");
    if (p.pages) v += (p.volume ? ": " : ", ") + p.pages;
    return authorsText(p) + " (" + p.year + "). " + p.title + ". " + v + ". https://doi.org/" + p.doi;
  }
  function bibtex(p) {
    var first = (p.authors[0] || "anon").split(" ")[0].normalize("NFD").replace(/[^A-Za-z]/g, "").toLowerCase();
    var key = first + p.year + (p.title.split(/\s+/).find(function (w) { return w.length > 3; }) || "").normalize("NFD").replace(/[^A-Za-z]/g, "").toLowerCase();
    var au = p.authors.map(function (a) { var parts = a.split(" "), ini = parts.pop(); return parts.join(" ") + ", " + ini.split("").join(". ") + "."; }).join(" and ");
    var f = p.kind === "chapter" ? "@incollection{" + key + ",\n  booktitle = {" + (p.book || "") + "},\n  series = {" + p.journal + "}," : "@article{" + key + ",\n  journal = {" + p.journal + "},";
    return f + "\n  author = {" + au + "},\n  title = {{" + p.title + "}},\n  year = {" + p.year + "}," +
      (p.volume ? "\n  volume = {" + p.volume + "}," : "") + (p.issue ? "\n  number = {" + p.issue + "}," : "") +
      (p.pages ? "\n  pages = {" + String(p.pages).replace("-", "--") + "}," : "") + "\n  doi = {" + p.doi + "}\n}";
  }
  function compact(p) {
    return '<div style="padding:10px 0;border-top:1px solid var(--rule)"><a href="https://doi.org/' + p.doi + '" rel="noopener" style="font-family:var(--serif);font-weight:520;color:var(--ink);text-decoration:none">' + esc(p.title) +
      '</a><div class="small muted">' + authorsHTML(p) + " (" + p.year + "). " + venueHTML(p) + "</div></div>";
  }
  JLO.pub = { esc: esc, authorsHTML: authorsHTML, venueHTML: venueHTML, citeText: citeText, bibtex: bibtex, compact: compact };
})();
