/* SPDX-License-Identifier: GPL-3.0-or-later
   Copyright (C) 2026 Pablo Almaraz, Robust Ecologies Lab
   RElabSkins: the parts of each skin that CSS cannot draw. The skin name and the
   page data come from <meta id="relab-skin">, written by templates/in-header.html. */
(function () {
  "use strict";

  var meta = document.getElementById("relab-skin");
  var html = document.documentElement;
  var skin = html.getAttribute("data-relab-skin") || "indigo";
  var root = meta ? meta.getAttribute("data-root") || "" : "";
  var pkgName = meta ? meta.getAttribute("data-package") || "" : "";
  var logoSrc = meta ? meta.getAttribute("data-logo") || "" : "";
  var neighbours = meta ? (meta.getAttribute("data-neighbours") || "").trim().split(/\s+/).filter(Boolean) : [];
  // template.params.packages_menu: false removes the menu of RElab packages
  var showPackages = !/^(false|no|off|0)$/i.test(meta ? (meta.getAttribute("data-packages-menu") || "").trim() : "");
  var isHome = !!document.querySelector(".template-home");
  var hues = ["#EE6A24", "#A52C60", "#2a1766", "#FB9E07", "#5b3fb0", "#c24d10", "#7a1f48"];

  function el(tag, cls, inner) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (inner != null) e.innerHTML = inner;
    return e;
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function clean(p) { return p.endsWith("index.html") ? p.slice(0, -10) : p; }
  function abs(href) { return new URL(href, location.href); }

  // ============================ //
  // Shared ####
  // ============================ //

  // A trailing capital R in the package name is set in the accent colour.
  function wordmark(name) {
    var m = name.match(/^(.*?)(R)([a-z]*)$/);
    return m ? esc(m[1]) + "<b>" + m[2] + "</b>" + esc(m[3]) : esc(name);
  }
  document.querySelectorAll(".relab-wordmark").forEach(function (w) { w.innerHTML = wordmark(w.textContent.trim()); });

  // One navbar link is marked active: the link to the current page when the
  // navbar has one (Get started, API, Changelog), otherwise the section that
  // pkgdown marked with li.nav-item.active. pkgdown marks the item and the
  // skins draw the marker on the link, so both are kept in step here.
  (function markActive() {
    var here = clean(location.pathname);
    var top = Array.prototype.filter.call(document.querySelectorAll(".navbar .nav-item > .nav-link[href]"), function (a) {
      return !a.classList.contains("dropdown-toggle") && a.getAttribute("href") !== "#";
    });
    var exact = top.filter(function (a) { return clean(abs(a.getAttribute("href")).pathname) === here; });
    if (exact.length) {
      document.querySelectorAll(".navbar .nav-item.active").forEach(function (li) { li.classList.remove("active"); });
      exact.forEach(function (a) { a.classList.add("active"); a.parentNode.classList.add("active"); });
      return;
    }
    var li = document.querySelector(".navbar .nav-item.active");
    if (li) {
      Array.prototype.forEach.call(li.children, function (a) {
        if (a.classList.contains("nav-link") && !a.classList.contains("dropdown-toggle")) a.classList.add("active");
      });
      return;
    }
    // a page that pkgdown leaves unmarked takes the link to its section index
    top.forEach(function (a) {
      var p = clean(abs(a.getAttribute("href")).pathname);
      var sect = p.slice(0, p.lastIndexOf("/") + 1);
      var isSection = ["/reference/", "/articles/", "/news/", "/tutorials/"].some(function (x) { return sect.endsWith(x); });
      if (isSection && /\/$/.test(p) && here.indexOf(sect) === 0) { a.classList.add("active"); a.parentNode.classList.add("active"); }
    });
  })();

  // The light switch shows the night icon when a skin opens at night by default.
  if (html.hasAttribute("data-relab-night-default")) {
    window.addEventListener("load", function () {
      document.querySelectorAll("[data-bs-theme-value]").forEach(function (b) {
        var on = b.getAttribute("data-bs-theme-value") === "dark";
        b.classList.toggle("active", on);
        b.setAttribute("aria-pressed", on);
        if (on) {
          var sw = document.querySelector("#dropdown-lightswitch span");
          var icon = b.querySelector("span");
          if (sw && icon) sw.className = icon.className;
        }
      });
    });
  }

  // Article families from the Articles menu of the navbar: headers open a family.
  function articleFamilies() {
    var menu = null;
    document.querySelectorAll(".navbar .dropdown-menu").forEach(function (m) {
      if (!menu && m.querySelector('a[href*="articles/"]')) menu = m;
    });
    if (!menu) return [];
    var fams = [], cur = null;
    menu.querySelectorAll(".dropdown-header, .dropdown-item[href]").forEach(function (n) {
      if (n.classList.contains("dropdown-header")) { cur = { title: n.textContent.trim(), items: [] }; fams.push(cur); return; }
      var href = n.getAttribute("href");
      if (/articles\/index\.html$/.test(href)) return;
      if (!cur) { cur = { title: "Articles", items: [] }; fams.push(cur); }
      cur.items.push({ title: n.textContent.trim(), href: abs(href).href });
    });
    return fams.filter(function (f) { return f.items.length; });
  }

  // Reference groups of a parsed reference/index.html, with topic links
  // resolved against base. pkgdown writes a group as two sibling sections:
  // the heading, then the topics with no heading; the topics belong to the
  // last heading seen.
  function parseReferenceGroups(doc, base) {
    var groups = [], cur = null;
    doc.querySelectorAll("main .section.level2").forEach(function (s) {
      var h = s.querySelector("h2");
      if (h || !cur) { cur = { title: h ? h.textContent.trim() : "Reference", topics: [] }; groups.push(cur); }
      s.querySelectorAll("dt").forEach(function (dt) {
        var a = dt.querySelector("code a");
        if (a) cur.topics.push({ name: a.textContent.trim().replace(/\(\)$/, ""), href: new URL(a.getAttribute("href"), base).href });
      });
    });
    return groups.filter(function (g) { return g.topics.length; });
  }

  // Groups received from a frame, kept only when every field is a string and
  // every link stays on the protocol of this page.
  function validGroups(data) {
    if (!Array.isArray(data)) return [];
    return data.filter(function (g) {
      return g && typeof g.title === "string" && Array.isArray(g.topics) && g.topics.every(function (t) {
        if (!t || typeof t.name !== "string" || typeof t.href !== "string") return false;
        try { return new URL(t.href, location.href).protocol === location.protocol; } catch (err) { return false; }
      });
    });
  }

  // Reference groups of the site, read once per page. Over HTTP the index is
  // fetched. A browser refuses fetch() on a site opened from the file system,
  // so there the index is loaded in a hidden frame marked by FRAME_HASH; this
  // script, running in that frame, posts the groups to the page and stops
  // (see the frame mode below). Resolves to [] when neither route answers.
  var FRAME_HASH = "#relab-reference-frame";
  var referencePromise = null;
  function referenceGroups() {
    if (referencePromise) return referencePromise;
    var url = abs(root + "reference/index.html");
    if (location.protocol !== "file:") {
      referencePromise = fetch(url.href).then(function (r) { return r.ok ? r.text() : ""; }).then(function (txt) {
        return txt ? parseReferenceGroups(new DOMParser().parseFromString(txt, "text/html"), url) : [];
      }).catch(function () { return []; });
      return referencePromise;
    }
    referencePromise = new Promise(function (resolve) {
      var frame = document.createElement("iframe");
      var timer = null;
      function finish(groups) {
        window.removeEventListener("message", onMessage);
        clearTimeout(timer);
        if (frame.parentNode) frame.parentNode.removeChild(frame);
        resolve(groups);
      }
      function onMessage(e) {
        if (e.source !== frame.contentWindow || !e.data || e.data.type !== "relab-reference-groups") return;
        finish(validGroups(e.data.groups));
      }
      window.addEventListener("message", onMessage);
      frame.hidden = true;
      frame.tabIndex = -1;
      frame.setAttribute("aria-hidden", "true");
      frame.style.cssText = "position:absolute;width:0;height:0;border:0";
      frame.addEventListener("error", function () { finish([]); });
      // 15 s covers a slow first load of the index and its scripts.
      timer = setTimeout(function () { finish([]); }, 15000);
      frame.src = url.href + FRAME_HASH;
      document.body.appendChild(frame);
    });
    return referencePromise;
  }

  // Frame mode: the reference index loaded by referenceGroups() in a hidden
  // frame posts its groups to the page that framed it and builds no skin.
  if (window.parent !== window && location.hash === FRAME_HASH) {
    if (document.querySelector(".template-reference-index")) {
      window.parent.postMessage({ type: "relab-reference-groups", groups: parseReferenceGroups(document, location.href) }, "*");
    }
    return;
  }

  // Package profile in the home sidebar. The README wraps the badges written
  // by relab_badges(which = "profile") in <div id="relab-profile">; they are
  // moved here into a section placed after the developers, titled "Package
  // profile" or template.params.badges_title. pkgdown's own "Dev status"
  // section is retitled the same way where a site shows one. Without this
  // script the badges stay under the title of the README.
  (function profileSidebar() {
    var title = (meta ? (meta.getAttribute("data-badges-title") || "").trim() : "") || "Package profile";
    var dev = document.querySelector("aside .dev-status > h2");
    if (dev) dev.textContent = title;
    var box = document.getElementById("relab-profile");
    var aside = document.querySelector(".template-home aside");
    if (!box || !aside) return;
    var links = box.querySelectorAll("a");
    if (!links.length) return;
    var sec = el("div", "relab-profile", '<h2 data-toc-skip>' + esc(title) + '</h2><ul class="list-unstyled"></ul>');
    var ul = sec.querySelector("ul");
    Array.prototype.forEach.call(links, function (a) { var li = document.createElement("li"); li.appendChild(a); ul.appendChild(li); });
    var after = aside.querySelector(".developers");
    if (after) aside.insertBefore(sec, after.nextSibling); else aside.appendChild(sec);
    box.parentNode.removeChild(box);
  })();

  // ============================ //
  // Figures ####
  // ============================ //

  // Lorenz system (sigma = 10, rho = 28, beta = 8/3): a faint long orbit draws
  // the attractor, and an ensemble of orbits with fading tails moves over it.
  function lorenz(canvas, opt) {
    opt = Object.assign({ n: 14, colors: ["#FB9E07", "#EE6A24", "#A52C60"], ghost: "rgba(199,194,220,0.12)", scale: 1, speed: 1, still: false, tail: 140, cx: 0.5 }, opt || {});
    var ctx = canvas.getContext("2d"), dpr = Math.min(window.devicePixelRatio || 1, 2);
    var W = 0, H = 0, s = 10, r = 28, b = 8 / 3, dt = 0.004, ang = 0, phase = 0;
    function step(p) {
      var dx = s * (p.y - p.x), dy = p.x * (r - p.z) - p.y, dz = p.x * p.y - b * p.z;
      p.x += dx * dt; p.y += dy * dt; p.z += dz * dt;
    }
    function proj(p) {
      var c = Math.cos(ang), sn = Math.sin(ang), k = Math.min(W / 52, H / 54) * opt.scale;
      return [W * opt.cx + (p.x * c - p.y * sn) * k, H / 2 + (25 - p.z) * k];
    }
    var g = { x: 1, y: 1, z: 20 }, ghost = [], w;
    for (w = 0; w < 2000; w++) step(g);
    for (w = 0; w < 9000; w++) { step(g); ghost.push({ x: g.x, y: g.y, z: g.z }); }
    var P = [];
    for (var i = 0; i < opt.n; i++) {
      var q = ghost[Math.floor(i * ghost.length / opt.n)];
      P.push({ x: q.x, y: q.y, z: q.z, tail: [], c: opt.colors[i % opt.colors.length] });
    }
    function size() {
      W = canvas.clientWidth; H = canvas.clientHeight;
      canvas.width = Math.max(1, W * dpr); canvas.height = Math.max(1, H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function color(c) { return typeof c === "function" ? c() : c; }
    function draw() {
      ctx.clearRect(0, 0, W, H);
      ctx.lineWidth = 0.7; ctx.strokeStyle = color(opt.ghost); ctx.beginPath();
      ghost.forEach(function (p, j) { var q = proj(p); if (j) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); });
      ctx.stroke();
      ctx.lineWidth = 1.6; ctx.lineCap = "round";
      P.forEach(function (p) {
        var t = p.tail, m = t.length, c = color(p.c);
        for (var j = 1; j < m; j++) {
          var a = proj(t[j - 1]), e = proj(t[j]);
          ctx.globalAlpha = Math.pow(j / m, 1.6); ctx.strokeStyle = c;
          ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(e[0], e[1]); ctx.stroke();
        }
        if (m) { var h = proj(t[m - 1]); ctx.globalAlpha = 1; ctx.fillStyle = c; ctx.beginPath(); ctx.arc(h[0], h[1], 2.2, 0, 6.2832); ctx.fill(); }
      });
      ctx.globalAlpha = 1;
    }
    function advance(n) {
      P.forEach(function (p) {
        for (var k = 0; k < n; k++) { step(p); if (k % 2 === 0) { p.tail.push({ x: p.x, y: p.y, z: p.z }); if (p.tail.length > opt.tail) p.tail.shift(); } }
      });
    }
    size(); window.addEventListener("resize", function () { size(); draw(); });
    advance(2 * opt.tail);
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (opt.still || reduce) { draw(); return; }
    (function frame() {
      phase += 0.004 * opt.speed; ang = 0.45 * Math.sin(phase);
      advance(Math.max(1, Math.round(4 * opt.speed)));
      draw();
      requestAnimationFrame(frame);
    })();
  }

  // Henon map (a = 1.4, b = 0.3), static.
  function henon(canvas, color) {
    var ctx = canvas.getContext("2d"), W = canvas.width = canvas.clientWidth * 2, H = canvas.height = canvas.clientHeight * 2;
    ctx.fillStyle = color || "#EE6A24"; ctx.globalAlpha = 0.5;
    var x = 0.1, y = 0.1;
    for (var k = 0; k < 20000; k++) {
      var xn = 1 - 1.4 * x * x + y; y = 0.3 * x; x = xn;
      if (k > 100) ctx.fillRect((x + 1.5) / 3 * W, (0.45 - y) / 0.9 * H, 1.3, 1.3);
    }
  }

  // Logistic map x -> r x (1 - x) over 2.8 <= r <= 4, static.
  function bifurcation(canvas, color) {
    var ctx = canvas.getContext("2d"), W = canvas.width = canvas.clientWidth * 2, H = canvas.height = canvas.clientHeight * 2;
    ctx.fillStyle = color || "#FB9E07"; ctx.globalAlpha = 0.35;
    for (var i = 0; i < W; i++) {
      var rr = 2.8 + 1.2 * i / W, x = 0.4, k;
      for (k = 0; k < 200; k++) x = rr * x * (1 - x);
      for (k = 0; k < 120; k++) { x = rr * x * (1 - x); ctx.fillRect(i, H - x * H, 1.2, 1.2); }
    }
  }

  // ============================ //
  // Studio shell ####
  // ============================ //

  function studio() {
    var lib = el("aside", null);
    lib.id = "relab-library";
    lib.setAttribute("aria-label", "Site map");
    var input = el("input");
    input.type = "search"; input.placeholder = "Filter articles and topics"; input.setAttribute("aria-label", "Filter articles and topics");
    lib.appendChild(input);
    var list = el("div");
    lib.appendChild(list);
    document.body.appendChild(lib);
    var here = clean(location.pathname);
    var entries = [];

    function item(title, href, code) {
      var on = clean(abs(href).pathname) === here;
      return '<a class="rs-item' + (on ? " active" : "") + '" href="' + esc(href) + '" data-q="' + esc(title.toLowerCase()) + '">' + (code ? "<code>" + esc(title) + "</code>" : esc(title)) + "</a>";
    }
    function group(title, items, open) {
      return '<details class="rs-grp"' + (open ? " open" : "") + "><summary>" + esc(title) + '<span class="rs-count">' + items.length + "</span></summary>" + items.join("") + "</details>";
    }

    var fams = articleFamilies(), h = "";
    if (fams.length) {
      h += '<div class="rs-sep">Articles</div>';
      fams.forEach(function (f) {
        var open = f.items.some(function (a) { return clean(abs(a.href).pathname) === here; }) || fams.length <= 3;
        h += group(f.title, f.items.map(function (a) { entries.push({ t: a.title, k: "Article", href: a.href }); return item(a.title, a.href); }), open);
      });
    }
    list.innerHTML = h;
    referenceGroups().then(function (groups) {
      if (!groups.length) return;
      var r = '<div class="rs-sep">Reference</div>';
      groups.forEach(function (g) {
        var open = g.topics.some(function (t) { return clean(abs(t.href).pathname) === here; });
        r += group(g.title, g.topics.map(function (t) { entries.push({ t: t.name + "()", k: "Topic", href: t.href }); return item(t.name, t.href, true); }), open);
      });
      list.insertAdjacentHTML("beforeend", r);
      var act = list.querySelector(".rs-item.active");
      if (act) act.scrollIntoView({ block: "center" });
    });
    input.addEventListener("input", function () {
      var q = input.value.trim().toLowerCase();
      list.querySelectorAll(".rs-item").forEach(function (it) { it.style.display = !q || it.getAttribute("data-q").indexOf(q) >= 0 ? "" : "none"; });
      list.querySelectorAll(".rs-grp").forEach(function (g) { if (q) g.open = true; });
    });

    // command palette, opened with the slash key
    document.querySelectorAll("main h2[id], main .section.level2[id] > h2").forEach(function (hd) {
      var id = hd.id || hd.parentNode.id;
      entries.push({ t: hd.textContent.trim(), k: "Section", href: "#" + id });
    });
    var pal = el("div", null, '<div class="rs-box"><input placeholder="Jump to a section, an article or a topic" aria-label="Jump to"><ul></ul></div>');
    pal.id = "relab-palette";
    document.body.appendChild(pal);
    var pin = pal.querySelector("input"), pul = pal.querySelector("ul"), shown = [], sel = 0;
    function drawPal() {
      var q = pin.value.trim().toLowerCase();
      shown = entries.filter(function (e) { return !q || e.t.toLowerCase().indexOf(q) >= 0; }).slice(0, 40);
      sel = Math.min(sel, Math.max(shown.length - 1, 0));
      pul.innerHTML = shown.map(function (e, i) { return '<li class="' + (i === sel ? "sel" : "") + '" data-i="' + i + '">' + esc(e.t) + "<small>" + e.k + "</small></li>"; }).join("");
    }
    function go(e) { pal.classList.remove("on"); location.href = e.href; }
    document.addEventListener("keydown", function (e) {
      var typing = /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName);
      if (e.key === "/" && !typing) { e.preventDefault(); pal.classList.add("on"); pin.value = ""; sel = 0; drawPal(); pin.focus(); }
      else if (!pal.classList.contains("on")) return;
      else if (e.key === "Escape") pal.classList.remove("on");
      else if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); sel = Math.max(0, Math.min(shown.length - 1, sel + (e.key === "ArrowDown" ? 1 : -1))); drawPal(); }
      else if (e.key === "Enter" && shown[sel]) go(shown[sel]);
    });
    pin.addEventListener("input", function () { sel = 0; drawPal(); });
    pul.addEventListener("click", function (e) { var li = e.target.closest("li"); if (li) go(shown[+li.getAttribute("data-i")]); });
    pal.addEventListener("click", function (e) { if (e.target === pal) pal.classList.remove("on"); });
  }

  // ============================ //
  // Blackboard ####
  // ============================ //

  function blackboard() {
    if (!isHome) return;
    var head = document.querySelector(".template-home main .page-header") || document.querySelector(".template-home main");
    if (!head) return;
    var c = el("canvas", "relab-chalk");
    c.setAttribute("aria-hidden", "true");
    head.appendChild(c);
    var night = function () { return html.getAttribute("data-bs-theme") === "dark"; };
    lorenz(c, {
      n: 6, scale: 1, speed: 0.6,
      colors: [function () { return night() ? "#ffd166" : "#b07d00"; }, function () { return night() ? "#5ec5ff" : "#0072b2"; }, function () { return night() ? "#ff6ec7" : "#c2338a"; }],
      ghost: function () { return night() ? "rgba(235,235,235,0.22)" : "rgba(27,27,27,0.16)"; }
    });
  }

  // ============================ //
  // Monograph ####
  // ============================ //

  // Each numbered reference ([n] with anchor #refn) is copied into the margin
  // beside the first paragraph that cites it.
  function monograph() {
    var main = document.querySelector("main");
    if (!main) return;
    var refs = {};
    main.querySelectorAll("a[id]").forEach(function (a) {
      if (!/^ref\d+$/.test(a.id)) return;
      var p = a.closest("p");
      if (p) refs[a.id] = p.innerHTML.replace(/<a id="ref\d+"><\/a>/, "");
    });
    var used = {}, n = 0;
    main.querySelectorAll('p a[href^="#ref"]').forEach(function (a) {
      var id = a.getAttribute("href").slice(1), p = a.closest("p");
      if (!refs[id] || used[id] || p.querySelector("a[id^='ref']")) return;
      used[id] = true; n++;
      var sn = el("span", "relab-sn", refs[id]);
      p.parentNode.insertBefore(sn, p);
    });
    if (n) main.classList.add("relab-has-sidenotes");
  }

  // ============================ //
  // Phase portrait ####
  // ============================ //

  function phase() {
    if (!isHome) return;
    document.body.classList.add("relab-hero-page");
    var titleText = document.title.split(" • ")[0];
    var lead = titleText.indexOf(" - ") > 0 ? titleText.slice(titleText.indexOf(" - ") + 3) : "";
    if (!lead) {
      var d = document.querySelector('meta[name="description"]');
      lead = d ? d.content.split(/\.\s/)[0] : "";
    }
    var gh = document.querySelector('.navbar a[href*="github.com/"]');
    var repo = gh ? gh.getAttribute("href").replace(/^https?:\/\/github\.com\//, "").replace(/\/+$/, "") : "";
    var install = repo ? 'remotes::install_github("' + repo + '")' : 'install.packages("' + pkgName + '")';
    var fams = articleFamilies();
    var nArt = fams.reduce(function (a, f) { return a + f.items.length; }, 0);

    var hero = el("section", null,
      '<canvas aria-hidden="true"></canvas><div class="rs-copy">' +
      (logoSrc ? '<img src="' + esc(logoSrc) + '" alt="">' : "") +
      '<span class="rs-kicker">Robust Ecologies Lab · R package</span>' +
      '<h1 class="rs-title">' + wordmark(pkgName) + "</h1>" +
      (lead ? '<p class="rs-lead">' + esc(lead) + "</p>" : "") +
      '<div class="rs-install"><span>' + esc(install) + '</span><button type="button">Copy</button></div>' +
      '<div class="rs-stats"><div><b class="rs-ntopics">–</b><span>Topics</span></div>' +
      (nArt ? "<div><b>" + nArt + "</b><span>Articles</span></div><div><b>" + fams.length + "</b><span>Families</span></div>" : "") +
      "</div></div>");
    hero.id = "relab-hero";
    var container = document.querySelector("body > .container");
    document.body.insertBefore(hero, container);
    hero.querySelector("button").addEventListener("click", function () {
      var b = this;
      try { navigator.clipboard.writeText(install).then(function () { b.textContent = "Copied"; }); } catch (e) { b.textContent = "Select and copy"; }
    });
    lorenz(hero.querySelector("canvas"), { n: 18, scale: 0.92, tail: 220, cx: window.innerWidth < 760 ? 0.5 : 0.7 });
    referenceGroups().then(function (gs) {
      var n = gs.reduce(function (a, g) { return a + g.topics.length; }, 0);
      var b = hero.querySelector(".rs-ntopics");
      if (n) b.textContent = n; else b.parentNode.remove();
    });

    if (fams.length) {
      var grid = el("div");
      grid.id = "relab-families";
      var drawers = [
        function (c) { lorenz(c, { n: 4, scale: 0.95, still: true, ghost: "rgba(199,194,220,0.25)" }); },
        function (c) { henon(c); },
        function (c) { bifurcation(c); },
        function (c) { lorenz(c, { n: 4, colors: ["#A52C60", "#FB9E07"], scale: 0.95, still: true, ghost: "rgba(199,194,220,0.25)" }); }
      ];
      fams.forEach(function (f, i) {
        var a = el("a", "rs-fam", '<canvas aria-hidden="true"></canvas><div><h3>' + esc(f.title) + "</h3><p>" + f.items.length + (f.items.length === 1 ? " article" : " articles") + "</p></div>");
        a.href = f.items[0].href;
        grid.appendChild(a);
        requestAnimationFrame(function () { drawers[i % drawers.length](a.querySelector("canvas")); });
      });
      document.body.insertBefore(grid, container);
    }
    function onScroll() { document.body.classList.toggle("relab-scrolled", window.scrollY > 40); }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // ============================ //
  // Package menu ####
  // ============================ //

  // A badge for a package: its logo when the theme ships one, else two letters.
  function mono(name, i) {
    var p = (window.RELAB_ECOSYSTEM || []).filter(function (q) { return q.name === name; })[0];
    if (p && p.logo) return '<img class="rs-mono rs-logo" src="' + esc(root) + "relab/logos/" + esc(name) + '.png" alt="">';
    return '<span class="rs-mono" style="background:' + hues[i % hues.length] + '">' + esc(name.replace(/[^A-Za-z]/g, "").slice(0, 2)) + "</span>";
  }

  // A button that opens the list of all RElab packages, each linked to its site.
  function packageMenu() {
    var eco = window.RELAB_ECOSYSTEM || [];
    if (!eco.length || !showPackages) return null;
    var sw = el("div", "rs-switch",
      '<button type="button" aria-haspopup="true" aria-expanded="false">Packages <span class="rs-n">' + eco.length + '</span> \u25be</button>' +
      '<div class="rs-panel" role="menu">' + eco.map(function (p, i) {
        return '<a class="rs-pk' + (p.name === pkgName ? " cur" : "") + '" role="menuitem" href="' + esc(p.url) + '">' + mono(p.name, i) + "<span><b>" + esc(p.name) + "</b><small>" + esc(p.title) + "</small></span></a>";
      }).join("") + "</div>");
    var btn = sw.querySelector("button");
    function close() { sw.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); }
    btn.addEventListener("click", function (e) { e.stopPropagation(); var o = sw.classList.toggle("open"); btn.setAttribute("aria-expanded", o); });
    sw.querySelector(".rs-panel").addEventListener("click", function (e) { e.stopPropagation(); });
    document.addEventListener("click", close);
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
    return sw;
  }

  // Every skin except the dock puts the menu in the navbar, after the version.
  if (skin !== "dock") {
    var menuEl = packageMenu(), bar = document.querySelector(".navbar > .container");
    if (menuEl && bar) {
      var after = bar.querySelector(".nav-text") || bar.querySelector(".navbar-brand");
      bar.insertBefore(menuEl, after ? after.nextSibling : bar.firstChild);
      if (after && after.classList.contains("me-auto")) { after.classList.remove("me-auto"); menuEl.classList.add("me-auto"); }
    }
  }

  // ============================ //
  // Code folding ####
  // ============================ //

  // template.params.code_folding ("show" or "hide") folds the R code of the
  // articles; template.params.code_folding_show names the articles that open
  // with their code shown. A block that holds code and printed output, as
  // knitr writes it under collapse = TRUE, is split into runs, so that only
  // the code folds and the output stays in view.
  (function codeFolding() {
    var mode = meta ? (meta.getAttribute("data-code-folding") || "").trim() : "";
    if ((mode !== "show" && mode !== "hide") || !document.querySelector(".template-article")) return;
    var page = location.pathname.split("/").pop().replace(/\.html$/, "");
    var exempt = (meta.getAttribute("data-code-folding-show") || "").trim().split(/\s+/);
    var open = mode === "show" || exempt.indexOf(page) >= 0;
    var main = document.querySelector("main") || document.body;
    var folds = [];

    function label(w) {
      var shut = w.classList.contains("rs-folded");
      var b = w.querySelector(".rs-fold-btn");
      b.textContent = shut ? "Show code" : "Hide code";
      b.setAttribute("aria-expanded", shut ? "false" : "true");
    }
    function foldable(block) {
      var w = el("div", "rs-fold" + (open ? "" : " rs-folded"));
      var b = el("button", "rs-fold-btn");
      b.type = "button";
      w.appendChild(b);
      w.appendChild(block);
      b.addEventListener("click", function () { w.classList.toggle("rs-folded"); label(w); allLabel(); });
      label(w);
      folds.push(w);
      return w;
    }
    function isOutput(line) {
      var f = line.firstElementChild;
      return !!f && f.classList.contains("co") && /^#>/.test(f.textContent);
    }

    main.querySelectorAll("div.sourceCode").forEach(function (div) {
      var pre = div.querySelector("pre.r");
      var code = pre && pre.querySelector("code");
      if (!code) return;
      var lines = Array.prototype.filter.call(code.children, function (c) { return c.tagName === "SPAN"; });
      if (!lines.length) return;
      var runs = [], cur = null;
      lines.forEach(function (ln) {
        var type = isOutput(ln) ? "out" : "in";
        if (!cur || cur.type !== type) { cur = { type: type, lines: [] }; runs.push(cur); }
        cur.lines.push(ln);
      });
      if (!runs.some(function (r) { return r.type === "in"; })) return;
      var frag = document.createDocumentFragment();
      runs.forEach(function (r, i) {
        var d = div.cloneNode(false), p = pre.cloneNode(false), c = code.cloneNode(false);
        if (i) d.removeAttribute("id");
        r.lines.forEach(function (ln, j) {
          if (j) c.appendChild(document.createTextNode("\n"));
          c.appendChild(ln);
        });
        p.appendChild(c);
        d.appendChild(p);
        if (r.type === "in") {
          frag.appendChild(foldable(d));
        } else {
          d.classList.add("rs-output");
          frag.appendChild(d);
        }
      });
      div.parentNode.replaceChild(frag, div);
    });
    if (!folds.length) return;

    // one control at the head of the article shows or hides every block
    var all = el("button", "rs-fold-all");
    all.type = "button";
    function allLabel() {
      var anyShut = folds.some(function (w) { return w.classList.contains("rs-folded"); });
      all.textContent = anyShut ? "Show all code" : "Hide all code";
    }
    all.addEventListener("click", function () {
      var shut = folds.some(function (w) { return w.classList.contains("rs-folded"); });
      folds.forEach(function (w) { w.classList.toggle("rs-folded", !shut); label(w); });
      allLabel();
    });
    allLabel();
    var header = main.querySelector(".page-header");
    if (header) header.parentNode.insertBefore(all, header.nextSibling); else main.insertBefore(all, main.firstChild);
  })();

  // ============================ //
  // Ecosystem dock ####
  // ============================ //

  function dock() {
    var eco = window.RELAB_ECOSYSTEM || [];
    var d = document.getElementById("relab-dock");
    if (d) {
      d.setAttribute("aria-label", "Robust Ecologies Lab packages");
      d.innerHTML = '<div class="rs-dwrap"><a class="rs-lab-logo" href="https://robustecologies.github.io" title="Robust Ecologies Lab"><img src="' + esc(root) + 'relab/relab-logo.png" alt="Robust Ecologies Lab"></a>' +
        '<a class="rs-lab" href="https://robustecologies.github.io">RE<b>lab</b></a><span class="rs-sep"></span>' +
        '<span class="rs-dspacer"></span><a class="rs-dock-link" href="https://github.com/robustecologies">GitHub</a></div>';
      var m = packageMenu();
      if (m) d.querySelector(".rs-dwrap").insertBefore(m, d.querySelector(".rs-dspacer"));
    }

    // neighbours named in template.params.neighbours, on the home sidebar
    var aside = document.querySelector(".template-home aside");
    if (aside && neighbours.length) {
      var known = {};
      eco.forEach(function (p, i) { known[p.name] = { p: p, i: i }; });
      var links = neighbours.filter(function (n) { return known[n]; }).map(function (n) {
        var o = known[n];
        return '<a href="' + esc(o.p.url) + '">' + mono(o.p.name, o.i) + "<span>" + esc(o.p.name) + "</span></a>";
      }).join("");
      if (links) {
        var box = el("div", "rs-neigh", "<h2 data-toc-skip>Neighbours in the ecosystem</h2>" + links);
        aside.insertBefore(box, aside.firstChild);
      }
    }

    // reference index: one card per family, a filter over topic names and titles
    var ri = document.querySelector(".template-reference-index main");
    if (ri) {
      // merge each heading-less topics section into the section of its heading
      var last = null;
      Array.prototype.slice.call(ri.querySelectorAll(":scope > .section.level2")).forEach(function (sec) {
        if (sec.querySelector(":scope > h2")) { last = sec; return; }
        if (!last) return;
        var dl = last.querySelector(":scope > dl");
        var src = sec.querySelector(":scope > dl");
        if (dl && src) { while (src.firstChild) dl.appendChild(src.firstChild); } else { while (sec.firstChild) last.appendChild(sec.firstChild); }
        sec.remove();
      });
      ri.querySelectorAll(":scope > .section.level2").forEach(function (s, i) { s.style.setProperty("--rs-fam", hues[i % hues.length]); });
      var f = el("input", "rs-filter");
      f.type = "search"; f.placeholder = "Filter topics by name or title"; f.setAttribute("aria-label", "Filter topics");
      var head = ri.querySelector(":scope > .page-header");
      ri.insertBefore(f, head ? head.nextSibling : ri.firstChild);
      f.addEventListener("input", function () {
        var q = f.value.trim().toLowerCase();
        ri.querySelectorAll(":scope > .section.level2").forEach(function (s) {
          var any = false;
          s.querySelectorAll("dt").forEach(function (dt) {
            var dd = dt.nextElementSibling;
            var hit = !q || (dt.textContent + " " + (dd ? dd.textContent : "")).toLowerCase().indexOf(q) >= 0;
            dt.style.display = hit ? "" : "none";
            if (dd && dd.tagName === "DD") dd.style.display = hit ? "" : "none";
            any = any || hit;
          });
          s.style.display = any ? "" : "none";
        });
      });
    }
  }

  var init = { studio: studio, blackboard: blackboard, monograph: monograph, phase: phase, dock: dock };
  if (init[skin]) init[skin]();
})();
