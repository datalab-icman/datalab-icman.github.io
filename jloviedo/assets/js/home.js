/* Home page: live metrics in the stat strip and the overview map. */
document.addEventListener("DOMContentLoaded", function () {
  "use strict";
  var M = window.METRICS;
  if (M) {
    var set = function (id, v) { var e = document.getElementById(id); if (e) { e.setAttribute("data-count", v); e.textContent = JLO.fmt(v); } };
    set("st-works", M.n_works); set("st-cites", M.cites); set("st-h", M.h); set("st-rev", M.reviews.total);
  }
  var el = document.getElementById("home-map");
  if (el && window.L) {
    var P = Places.build(el, { center: [36, -40], zoom: 2 });
    var b = L.latLngBounds(Object.keys(PLACES).map(function (k) { return [PLACES[k].lat, PLACES[k].lng]; }));
    P.map.fitBounds(b, { padding: [30, 30] });
  }
});
