/* Shared map logic: turns CAREER, EDUCATION, TALKS, PROJECTS and PLACES into
   Leaflet markers grouped by place, with a great-circle career path. */
(function () {
  "use strict";
  var KINDS = {
    career:  { color: "var(--k-career)", en: "Career and training", es: "Trayectoria y formación",
               icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M3 10l9-6 9 6M5 10v9h14v-9M9 19v-5h6v5"/></svg>' },
    talk:    { color: "var(--k-talk)", en: "Congress presentations", es: "Ponencias en congresos",
               icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3"/></svg>' },
    project: { color: "var(--k-project)", en: "Project coordination hubs", es: "Sedes de coordinación de proyectos",
               icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="12" cy="18" r="2.5"/><path d="M8 7.5l3 8M16 7.5l-3 8M8.5 6h7"/></svg>' },
    field:   { color: "var(--k-field)", en: "Study regions", es: "Zonas de estudio",
               icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M5 19c0-8 6-14 15-14 0 9-6 15-14 15M5 19l7-7"/></svg>' }
  };

  function T(en, es) { return JLO.t(en, es); }
  var monthES = window.monthES;

  /* events: one per CV entry, keyed by place */
  function buildEvents() {
    var ev = [];
    EDUCATION.forEach(function (e) {
      ev.push({ place: e.place, kind: "career", y0: e.year, y1: e.year, sort: e.year,
        html: '<div class="k" style="color:' + KINDS.career.color + '">' + T("Degree", "Titulación") + " · " + e.year + "</div><h4>" + T(e.en, e.es) + "</h4>" + e.org,
        line: T(e.en + ", " + e.org, e.es + ", " + e.org) });
    });
    CAREER.forEach(function (c) {
      var y1 = c.to || 2026.95;
      ev.push({ place: c.place, kind: "career", y0: Math.floor(c.from), y1: Math.floor(y1), sort: c.from,
        html: '<div class="k" style="color:' + KINDS.career.color + '">' + T("Position", "Puesto") + " · " + T(c.start + (c.end ? " to " + c.end : " to present"), monthES(c.start) + (c.end ? " a " + monthES(c.end) : " hasta hoy")) + "</div><h4>" + T(c.en.role, c.es.role) + "</h4>" + T(c.en.org, c.es.org),
        line: T(c.en.role + ", " + c.en.org, c.es.role + ", " + c.es.org) });
    });
    TALKS.forEach(function (t) {
      ev.push({ place: t.place, kind: "talk", y0: t.year, y1: t.year, sort: t.year + 0.5,
        html: '<div class="k" style="color:' + KINDS.talk.color + '">' + (t.invited ? T("Invited talk", "Ponencia invitada") : T("Congress paper", "Ponencia")) + " · " + T(t.date, t.es_date) + "</div><h4>" + t.title + "</h4>" + T(t.event, t.es_event) + '<br><span class="muted">' + T(t.city, t.es_city) + "</span>",
        line: T("Talk in " + t.city + ": " + t.event, "Ponencia en " + t.es_city + ": " + t.es_event) });
    });
    PROJECTS.forEach(function (p) {
      ev.push({ place: p.place, kind: PLACES[p.place].kind === "project" ? "project" : PLACES[p.place].kind, y0: Math.floor(p.start), y1: Math.floor(p.end - 0.01), sort: p.start, proj: true,
        html: '<div class="k" style="color:' + KINDS.project.color + '">' + T("Project", "Proyecto") + " · " + T(p.dates, monthES(p.dates).replace(" to ", " a ")) + "</div><h4>" + p.acr + "</h4>" + T(p.title, p.es_title) + '<br><span class="muted">' + T(p.en_role, p.es_role) + "</span>",
        line: T("Project ", "Proyecto ") + p.acr });
    });
    /* field regions with their own descriptions */
    var FIELD_YEARS = { sierra: [2012, 2025], andalusia: [2007, 2026], bay: [2019, 2026], nanay: [2018, 2018], pereda: [2022, 2026] };
    Object.keys(PLACES).forEach(function (k) {
      var p = PLACES[k];
      if (p.kind !== "field") return;
      ev.push({ place: k, kind: "field", y0: FIELD_YEARS[k][0], y1: FIELD_YEARS[k][1], sort: FIELD_YEARS[k][0],
        html: '<div class="k" style="color:' + KINDS.field.color + '">' + T("Study region", "Zona de estudio") + "</div><h4>" + T(p.city, p.es_city) + "</h4>" + T(p.en, p.es),
        line: T(p.en, p.es) });
    });
    return ev;
  }

  function pinIcon(kind) {
    var k = KINDS[kind];
    return L.divIcon({ className: "", iconSize: [30, 30], iconAnchor: [15, 30], popupAnchor: [0, -28],
      html: '<div class="pin" style="background:' + k.color + '">' + k.icon + "</div>" });
  }

  /* great-circle points between two lat/lng pairs */
  function arc(a, b, n) {
    var R = Math.PI / 180, out = [];
    var la1 = a[0] * R, lo1 = a[1] * R, la2 = b[0] * R, lo2 = b[1] * R;
    var d = 2 * Math.asin(Math.sqrt(Math.pow(Math.sin((la2 - la1) / 2), 2) + Math.cos(la1) * Math.cos(la2) * Math.pow(Math.sin((lo2 - lo1) / 2), 2)));
    if (d === 0) return [a, b];
    for (var i = 0; i <= n; i++) {
      var f = i / n, A = Math.sin((1 - f) * d) / Math.sin(d), B = Math.sin(f * d) / Math.sin(d);
      var x = A * Math.cos(la1) * Math.cos(lo1) + B * Math.cos(la2) * Math.cos(lo2);
      var y = A * Math.cos(la1) * Math.sin(lo1) + B * Math.cos(la2) * Math.sin(lo2);
      var z = A * Math.sin(la1) + B * Math.sin(la2);
      out.push([Math.atan2(z, Math.sqrt(x * x + y * y)) / R, Math.atan2(y, x) / R]);
    }
    return out;
  }

  function tiles(map) {
    var layer = null;
    function set() {
      var dark = document.documentElement.getAttribute("data-theme") === "dark";
      if (layer) { map.removeLayer(layer); map.removeLayer(layer.ref); }
      layer = L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_" + (dark ? "Dark" : "Light") + "_Gray_Base/MapServer/tile/{z}/{y}/{x}", {
        attribution: 'Tiles &copy; <a href="https://www.esri.com/">Esri</a>, HERE, Garmin, &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors', maxZoom: 16 }).addTo(map);
      layer.ref = L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_" + (dark ? "Dark" : "Light") + "_Gray_Reference/MapServer/tile/{z}/{y}/{x}", { maxZoom: 16, pane: "overlayPane" }).addTo(map);
    }
    set(); JLO.onChange(set);
  }

  /* career path in chronological order of first arrival */
  var PATH = ["alcala", "cadiz", "madrid", "berkeley", "madrid", "icman"];
  var PATH_YEARS = [1999, 2000, 2002, 2008, 2009, 2018];

  window.Places = {
    KINDS: KINDS, PATH: PATH, PATH_YEARS: PATH_YEARS, arc: arc,
    build: function (mapEl, opts) {
      opts = opts || {};
      var map = L.map(mapEl, { scrollWheelZoom: !!opts.wheel, worldCopyJump: true, zoomControl: false }).setView(opts.center || [38, -30], opts.zoom || 2);
      L.control.zoom({ position: opts.zoomPos || "topleft" }).addTo(map);
      tiles(map);
      var events = buildEvents();
      var byPlace = {};
      events.forEach(function (e) { (byPlace[e.place] = byPlace[e.place] || []).push(e); });
      var markers = {};
      Object.keys(byPlace).forEach(function (k) {
        var p = PLACES[k], evs = byPlace[k].sort(function (a, b) { return a.sort - b.sort; });
        var kind = p.kind;
        var html = evs.map(function (e) { return e.html; }).join('<hr style="border:0;border-top:1px solid var(--rule);margin:10px 0">');
        var mk = L.marker([p.lat, p.lng], { icon: pinIcon(kind), title: p.city, riseOnHover: true }).bindPopup('<div style="max-height:260px;overflow:auto">' + html + "</div>", { maxWidth: 320 });
        mk.addTo(map);
        markers[k] = { marker: mk, kind: kind, events: evs };
      });
      var pts = [];
      for (var i = 0; i < PATH.length - 1; i++) {
        var a = PLACES[PATH[i]], b = PLACES[PATH[i + 1]];
        pts.push(arc([a.lat, a.lng], [b.lat, b.lng], 48));
      }
      var path = L.polyline(pts, { color: "#c4862f", weight: 2.2, opacity: .85, dashArray: "6 6" }).addTo(map);
      return { map: map, markers: markers, events: events, path: path, segments: pts };
    }
  };
})();
