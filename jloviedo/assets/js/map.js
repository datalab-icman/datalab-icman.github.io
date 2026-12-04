/* Interactive map page: layer toggles, a year slider that replays the career
   cumulatively, and the great-circle path between successive institutions. */
document.addEventListener("DOMContentLoaded", function () {
  "use strict";
  var P = Places.build(document.getElementById("atlas-map"), { center: [36, -30], zoom: 3, wheel: true, zoomPos: "topright" });
  var map = P.map, K = Places.KINDS;
  var bounds = L.latLngBounds(Object.keys(PLACES).map(function (k) { return [PLACES[k].lat, PLACES[k].lng]; }));
  map.fitBounds(bounds, { padding: [40, 40], paddingTopLeft: window.innerWidth > 760 ? [380, 40] : [20, 20] });

  var on = { career: true, talk: true, project: true, field: true };
  var year = null; /* null = all years */
  var Y0 = 1999, Y1 = 2026;

  /* layer toggles */
  var box = document.getElementById("layers");
  Object.keys(K).forEach(function (k) {
    var n = Object.keys(P.markers).filter(function (m) { return P.markers[m].kind === k; }).length;
    var lab = document.createElement("label"); lab.className = "layer-toggle";
    lab.innerHTML = '<input type="checkbox" checked><span class="sym" style="background:' + K[k].color + '">' + K[k].icon + "</span>" + JLO.t(K[k].en, K[k].es) + '<span class="cnt">' + n + "</span>";
    lab.querySelector("input").addEventListener("change", function (e) { on[k] = e.target.checked; lab.classList.toggle("off", !on[k]); paint(); });
    box.appendChild(lab);
  });

  var slider = document.getElementById("yr"), yrLab = document.getElementById("yr-lab"), evBox = document.getElementById("yr-events");
  var play = document.getElementById("play"), all = document.getElementById("all-years");
  slider.min = Y0; slider.max = Y1; slider.value = Y1;

  function paint() {
    Object.keys(P.markers).forEach(function (k) {
      var m = P.markers[k], vis = on[m.kind];
      if (vis && year !== null) vis = m.events.some(function (e) { return e.y0 <= year; });
      if (vis) { if (!map.hasLayer(m.marker)) m.marker.addTo(map); } else if (map.hasLayer(m.marker)) map.removeLayer(m.marker);
      var el = m.marker.getElement && m.marker.getElement();
      if (el) {
        var pin = el.querySelector(".pin");
        var active = year === null || m.events.some(function (e) { return e.y0 <= year && e.y1 >= year; });
        pin.classList.toggle("dim", !active);
        pin.classList.remove("pulse");
        if (year !== null && m.events.some(function (e) { return e.y0 === year; })) { void pin.offsetWidth; pin.classList.add("pulse"); }
      }
    });
    /* career path up to the chosen year */
    var segs = P.segments.filter(function (s, i) { return year === null || Places.PATH_YEARS[i + 1] <= year; });
    P.path.setLatLngs(segs);
    if (!on.career) { if (map.hasLayer(P.path)) map.removeLayer(P.path); } else if (!map.hasLayer(P.path)) P.path.addTo(map);
    yrLab.textContent = year === null ? JLO.pick("1999 to 2026", "1999 a 2026") : year;
    if (year === null) { evBox.innerHTML = JLO.t("All years shown. Move the slider or press play to replay my career year by year.", "Se muestran todos los años. Mueva el control o pulse reproducir para recorrer mi trayectoria año a año."); return; }
    var evs = P.events.filter(function (e) { return e.y0 === year && on[PLACES[e.place].kind]; });
    evBox.innerHTML = evs.length ? evs.map(function (e) { return "• " + e.line; }).join("<br>") : JLO.t("No new entries this year.", "Sin novedades este año.");
  }
  slider.addEventListener("input", function () { year = +slider.value; stop(); paint(); });
  all.addEventListener("click", function () { year = null; slider.value = Y1; stop(); paint(); });
  var timer = null;
  function stop() { if (timer) { clearInterval(timer); timer = null; play.innerHTML = JLO.t("▶ Play", "▶ Reproducir"); } }
  play.addEventListener("click", function () {
    if (timer) { stop(); return; }
    year = (year === null || year >= Y1) ? Y0 : year; slider.value = year; paint();
    play.innerHTML = JLO.t("❚❚ Pause", "❚❚ Pausa");
    timer = setInterval(function () { if (year >= Y1) { stop(); return; } year++; slider.value = year; paint(); }, 900);
  });
  JLO.onChange(paint);
  map.on("zoomend moveend", function () { setTimeout(paint, 0); });
  paint();

  /* deep links such as map.html#helsinki */
  var h = location.hash.slice(1);
  if (h && P.markers[h]) { map.setView(P.markers[h].marker.getLatLng(), 6); P.markers[h].marker.openPopup(); }
});
