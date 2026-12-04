/* Credits page: one row per photograph with author, licence and source. */
document.addEventListener("DOMContentLoaded", function () {
  "use strict";
  var T = JLO.t;
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }
  document.getElementById("credits").innerHTML = "<thead><tr><th>" + T("Image", "Imagen") + "</th><th>" + T("File", "Archivo") + "</th><th>" + T("Author", "Autor") + "</th><th>" + T("Licence", "Licencia") + "</th></tr></thead><tbody>" +
    CREDITS.map(function (c) {
      return '<tr><td><img src="assets/img/photos/' + c.name + '-sm.jpg" alt="" loading="lazy"></td><td><a href="' + c.source + '" rel="noopener">' + esc(c.file) + "</a></td><td>" + esc(c.author) + "</td><td>" +
        (c.license_url ? '<a href="' + c.license_url + '" rel="noopener">' + esc(c.license) + "</a>" : esc(c.license)) + "</td></tr>";
    }).join("") + "</tbody>";
});
