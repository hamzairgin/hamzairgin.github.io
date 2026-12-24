(function () {
  "use strict";
  var S = window.SITE, P = S.profile;
  var TABS = [["hakkimda", "Hakkımda"], ["oyunlar", "Oyunlar"], ["projeler", "Projeler"], ["notlar", "Notlar"], ["iletisim", "İletişim"]];
  var app = document.getElementById("app"), nav = document.getElementById("nav");

  function el(tag, attrs, kids) {
    var e = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === "text") e.textContent = attrs[k];
      else if (k === "class") e.className = attrs[k];
      else if (k.slice(0, 2) === "on") e.addEventListener(k.slice(2), attrs[k]);
      else if (attrs[k] !== null && attrs[k] !== undefined) e.setAttribute(k, attrs[k]);
    });
    (kids || []).forEach(function (c) { if (c) e.appendChild(c); });
    return e;
  }
  function chips(list) { return el("ul", { class: "chips" }, (list || []).map(function (t) { return el("li", { class: "chip", text: t }); })); }

  var views = {
    hakkimda: function () {
      var f = document.createDocumentFragment();
      f.appendChild(el("h1", { text: P.tagline }));
      f.appendChild(el("p", { class: "lead", text: P.bio }));
      f.appendChild(chips(P.focus));
      f.appendChild(el("h2", { text: "Öne Çıkanlar" }));
      f.appendChild(el("div", { class: "grid" }, P.highlights.map(function (h) {
        return el("a", { class: "card", href: "#" + h.tab }, [el("h3", { text: h.title }), el("p", { text: h.text })]);
      })));
      return f;
    },
    oyunlar: function () {
      var f = document.createDocumentFragment();
      f.appendChild(el("h1", { text: "Oyunlar" }));
      f.appendChild(el("div", { class: "grid" }, S.games.map(function (g) {
        var live = g.status === "live";
        var actions = el("div", { class: "actions" });
        var card = el("article", { class: "card" + (g.featured ? " featured" : "") }, [
          el("span", { class: "badge" + (live ? "" : " dev"), text: live ? "Yayında" : "Geliştiriliyor" }),
          el("h3", { text: g.title }), el("p", { text: g.description }), chips(g.tags), actions
        ]);
        if (g.url) actions.appendChild(el("a", { class: "btn primary", href: g.url, target: "_blank", rel: "noopener", text: "Oyunu Aç" }));
        if (g.url && g.embed) {
          var frame = null;
          var btn = el("button", { class: "btn", type: "button", "aria-expanded": "false", text: "Sayfa İçinde Önizle" });
          btn.addEventListener("click", function () {
            if (frame) { frame.remove(); frame = null; btn.textContent = "Sayfa İçinde Önizle"; btn.setAttribute("aria-expanded", "false"); return; }
            frame = el("iframe", { class: "embed", src: g.url, title: g.title, loading: "lazy", allow: "fullscreen; autoplay; gamepad" });
            card.appendChild(frame); btn.textContent = "Önizlemeyi Kapat"; btn.setAttribute("aria-expanded", "true");
          });
          actions.appendChild(btn);
        }
        return card;
      })));
      return f;
    },
    projeler: function () {
      var f = document.createDocumentFragment(), cur = "Tümü";
      f.appendChild(el("h1", { text: "Projeler" }));
      var cats = ["Tümü"]; S.projects.forEach(function (p) { if (cats.indexOf(p.category) < 0) cats.push(p.category); });
      var grid = el("div", { class: "grid" }), bar = el("div", { class: "filters", role: "group", "aria-label": "Filtre" });
      function draw() {
        grid.textContent = "";
        bar.querySelectorAll("button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.textContent === cur)); });
        S.projects.filter(function (p) { return cur === "Tümü" || p.category === cur; }).forEach(function (p) {
          var kids = [el("span", { class: "badge dev", text: p.sample ? "Örnek • " + p.category : p.category }), el("h3", { text: p.title }), el("p", { text: p.description }), chips(p.tags)];
          grid.appendChild(p.url ? el("a", { class: "card", href: p.url, target: "_blank", rel: "noopener" }, kids) : el("article", { class: "card" }, kids));
        });
      }
      cats.forEach(function (c) { bar.appendChild(el("button", { class: "btn", type: "button", text: c, onclick: function () { cur = c; draw(); } })); });
      f.appendChild(bar); f.appendChild(grid); draw();
      return f;
    },
    notlar: function () {
      var f = document.createDocumentFragment();
      f.appendChild(el("h1", { text: "Notlar" }));
      if (!S.notes.length) f.appendChild(el("p", { class: "empty", text: "Henüz not yok." }));
      S.notes.slice().sort(function (a, b) { return a.date < b.date ? 1 : -1; }).forEach(function (n) {
        f.appendChild(el("article", { class: "note" }, [
          el("time", { datetime: n.date, text: n.date + (n.tag ? " · " + n.tag : "") }), el("h3", { text: n.title })
        ].concat(n.body.map(function (p) { return el("p", { text: p }); }))));
      });
      return f;
    },
    iletisim: function () {
      var f = document.createDocumentFragment();
      f.appendChild(el("h1", { text: "İletişim" }));
      f.appendChild(el("div", { class: "grid" }, S.contact.map(function (c) {
        return el("a", { class: "card", href: c.url, target: c.url.indexOf("http") === 0 ? "_blank" : null, rel: "noopener" }, [el("h3", { text: c.label }), el("p", { text: c.value })]);
      })));
      return f;
    }
  };

  TABS.forEach(function (t) { nav.appendChild(el("a", { href: "#" + t[0], "data-tab": t[0], text: t[1] })); });

  function route() {
    var id = location.hash.slice(1); if (!views[id]) id = "hakkimda";
    app.textContent = ""; app.appendChild(views[id]());
    nav.querySelectorAll("a").forEach(function (a) { if (a.dataset.tab === id) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
    document.title = "RGN — " + TABS.filter(function (t) { return t[0] === id; })[0][1];
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", route); route();

  document.getElementById("year").textContent = new Date().getFullYear();
  document.getElementById("theme").addEventListener("click", function () {
    var d = document.documentElement, n = d.dataset.theme === "dark" ? "light" : "dark";
    d.dataset.theme = n; try { localStorage.setItem("rgn-theme", n); } catch (e) {}
  });
})();
