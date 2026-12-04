/* Talks page: venue map and chronological list. */
document.addEventListener("DOMContentLoaded", function () {
  "use strict";
  var T = JLO.t;
  var map = L.map("talk-map", { scrollWheelZoom: false, worldCopyJump: true });
  var layer = null;
  function tiles() {
    var dark = document.documentElement.getAttribute("data-theme") === "dark";
    if (layer) { map.removeLayer(layer); map.removeLayer(layer.ref); }
    layer = L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_" + (dark ? "Dark" : "Light") + "_Gray_Base/MapServer/tile/{z}/{y}/{x}", {
        attribution: 'Tiles &copy; <a href="https://www.esri.com/">Esri</a>, HERE, Garmin, &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors', maxZoom: 16 }).addTo(map);
      layer.ref = L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_" + (dark ? "Dark" : "Light") + "_Gray_Reference/MapServer/tile/{z}/{y}/{x}", { maxZoom: 16, pane: "overlayPane" }).addTo(map);
  }
  tiles();
  var markers = [];
  TALKS.forEach(function (t, i) {
    var p = PLACES[t.place];
    var icon = L.divIcon({ className: "", iconSize: [34, 34], iconAnchor: [17, 17],
      html: '<div style="width:34px;height:34px;border-radius:50%;background:' + (t.invited ? "var(--k-project)" : "var(--k-talk)") + ';color:#fff;display:grid;place-items:center;font:700 11px Inter,sans-serif;border:2px solid #fff;box-shadow:0 3px 10px rgba(0,0,0,.3)">' + String(t.year).slice(2) + "</div>" });
    var m = L.marker([p.lat, p.lng], { icon: icon, title: t.city, zIndexOffset: t.invited ? 1000 : 0 }).addTo(map);
    markers.push(m);
  });
  map.fitBounds(L.latLngBounds(markers.map(function (m) { return m.getLatLng(); })), { padding: [40, 40] });

  function render() {
    var inv = TALKS.filter(function (t) { return t.invited; }).length;
    var nCity = TALKS.map(function (t) { return t.place; }).filter(function (v, i, a) { return a.indexOf(v) === i; }).length;
    document.getElementById("talk-lede").innerHTML = T(TALKS.length + " contributions to international congresses between " + TALKS[TALKS.length - 1].year + " and " + TALKS[0].year + ", " + inv + " of them invited, in " + nCity + " cities on three continents.",
      TALKS.length + " contribuciones a congresos internacionales entre " + TALKS[TALKS.length - 1].year + " y " + TALKS[0].year + ", " + inv + " de ellas invitadas, en " + nCity + " ciudades de tres continentes.");
    document.getElementById("talk-list").innerHTML = TALKS.map(function (t, i) {
      return '<div class="talk reveal in" id="talk-' + i + '"><div class="yr">' + t.year + '</div><div><h3>' + t.title + '</h3><div class="ev">' + T(t.event, t.es_event) +
        '</div><div class="small muted">' + t.authors + '</div><div class="loc">' + T(t.city, t.es_city) + " · " + T(t.date, t.es_date) + '</div></div><div style="display:flex;flex-direction:column;gap:6px;align-items:flex-end">' +
        (t.invited ? '<span class="pill ochre">' + T("Invited", "Invitada") + "</span>" : "") +
        (t.presenter ? '<span class="pill sea">' + T("Presenter", "Ponente") + "</span>" : '<span class="pill">' + T("Co-author", "Coautor") + "</span>") +
        '<button class="mini-btn" type="button" data-i="' + i + '">' + T("Show on map", "Ver en el mapa") + "</button></div></div>";
    }).join("");
    document.querySelectorAll("#talk-list [data-i]").forEach(function (b) {
      b.addEventListener("click", function () {
        var t = TALKS[+b.getAttribute("data-i")], p = PLACES[t.place];
        document.getElementById("talk-map").scrollIntoView({ behavior: "smooth", block: "center" });
        map.flyTo([p.lat, p.lng], 6, { duration: 1.2 });
        markers[+b.getAttribute("data-i")].bindPopup("<h4>" + JLO.pick(t.city, t.es_city) + "</h4>" + t.year + " · " + JLO.pick(t.event, t.es_event)).openPopup();
      });
    });
  }
  render();
  JLO.onChange(function () { tiles(); render(); });
});
