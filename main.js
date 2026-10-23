(function () {
  "use strict";

  var SITE = window.SITE;
  var P = SITE.profile;
  var lang = "en";

  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };

  function t(v) {
    if (v == null) return "";
    if (typeof v === "string") return v;
    return v[lang] != null ? v[lang] : v.en;
  }

  function get(obj, path) {
    return path.split(".").reduce(function (o, k) { return o ? o[k] : undefined; }, obj);
  }

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  function link(href, text, cls, external) {
    var a = el("a", cls, text);
    a.href = href;
    if (external) { a.target = "_blank"; a.rel = "noopener"; }
    return a;
  }

  function chips(list) {
    var box = el("div", "chips");
    (list || []).forEach(function (s) { box.append(el("span", null, s)); });
    return box;
  }

  function points(list, cls) {
    var ul = el("ul", cls || "points");
    (list || []).forEach(function (p) { ul.append(el("li", null, t(p))); });
    return ul;
  }

  function fill(id, nodes) {
    var box = document.getElementById(id);
    box.textContent = "";
    nodes.forEach(function (n) { box.append(n); });
  }

  function timelineItem(item) {
    var row = el("div", "entry");
    row.append(el("p", "years", t(item.period)));
    var body = el("div");
    body.append(el("h3", null, t(item.role || item.school)));
    if (item.org) body.append(el("p", "org", t(item.org)));
    if (item.degree) body.append(el("p", "org", t(item.degree)));
    if (item.gpa) {
      var g = el("p", "gpa");
      g.append(el("strong", null, t(SITE.labels.gpa) + " " + item.gpa));
      if (item.gpaNote) g.append(el("span", "muted", " (" + t(item.gpaNote) + ")"));
      body.append(g);
    }
    if (item.note) body.append(el("p", "muted", t(item.note)));
    if (item.points && item.points.length) body.append(points(item.points));
    if (item.tags && item.tags.length) body.append(chips(item.tags));
    row.append(body);
    return row;
  }

  function render() {
    document.documentElement.lang = lang;

    document.querySelectorAll("[data-label]").forEach(function (e) {
      e.textContent = t(get(SITE.labels, e.dataset.label));
    });
    document.querySelectorAll("[data-profile]").forEach(function (e) {
      e.textContent = t(P[e.dataset.profile]);
    });
    document.querySelectorAll("[data-mail]").forEach(function (e) {
      e.href = "mailto:" + P.email;
    });

    var cv = document.getElementById("cvBtn");
    cv.hidden = !P.cv;
    if (P.cv) cv.href = P.cv;

    var avatar = document.getElementById("avatar");
    avatar.textContent = "";
    if (P.photo) {
      var img = el("img");
      img.src = P.photo;
      img.alt = P.name;
      img.width = 480; img.height = 480;
      avatar.append(img);
      avatar.removeAttribute("aria-hidden");
    } else {
      avatar.textContent = P.initials;
      avatar.setAttribute("aria-hidden", "true");
    }

    var socials = [];
    if (P.github) socials.push(link(P.github, "GitHub", null, true));
    if (P.linkedin) socials.push(link(P.linkedin, "LinkedIn", null, true));
    if (P.instagram) socials.push(link(P.instagram, "Instagram", null, true));
    if (P.email) socials.push(link("mailto:" + P.email, P.email));
    fill("social", socials.map(function (a) { var li = el("li"); li.append(a); return li; }));

    fill("work", (SITE.experience || []).map(timelineItem));
    fill("orgs", (SITE.organizations || []).map(timelineItem));

    var f = SITE.featured;
    var feat = document.getElementById("featured");
    feat.textContent = "";
    var fimg = el("img");
    fimg.src = f.image; fimg.alt = t(f.imageAlt); fimg.width = 1220; fimg.height = 780;
    var fb = el("div", "featured-body");
    fb.append(el("p", "tag", t(f.tag)), el("h3", null, t(f.title)), el("p", null, t(f.text)), points(f.points), chips(f.tags));
    var fl = el("div", "card-links");
    if (f.link) fl.append(link(f.link, t(f.linkText)));
    if (f.note) fl.append(el("span", "muted", t(f.note)));
    fb.append(fl);
    feat.append(fimg, fb);

    fill("cards", (SITE.projects || []).map(function (p) {
      var c = el("article", "card");
      c.append(el("p", "tag", t(p.tag)), el("h3", null, t(p.title)), el("p", null, t(p.text)), chips(p.tags));
      if (p.play) c.append(link(p.play, t(SITE.labels.play), "more", true));
      if (p.link) c.append(link(p.link, t(SITE.labels.viewCode), "more", true));
      return c;
    }));

    fill("skillGroups", (SITE.skills || []).map(function (s) {
      var d = el("div", "skill");
      d.append(el("h3", null, t(s.group)), chips(s.items));
      return d;
    }));

    fill("langs", (SITE.languages || []).map(function (l) {
      var li = el("li");
      li.append(el("strong", null, t(l.name)), el("span", "muted", " · " + t(l.level)));
      return li;
    }));

    fill("edu", (SITE.education || []).map(timelineItem));

    var cb = document.getElementById("contactBtns");
    cb.querySelectorAll("[data-extra]").forEach(function (n) { n.remove(); });
    [["LinkedIn", P.linkedin], ["GitHub", P.github], ["Instagram", P.instagram]].forEach(function (pair) {
      if (!pair[1]) return;
      var a = link(pair[1], pair[0], "btn", true);
      a.dataset.extra = "1";
      cb.append(a);
    });

    themeLabel();
    store.set("lang", lang);
  }

  function themeLabel() {
    var b = document.getElementById("themeToggle");
    var label = t(window.Theme.get() === "dark" ? SITE.labels.themeToLight : SITE.labels.themeToDark);
    b.setAttribute("aria-label", label);
    b.title = label;
  }

  document.getElementById("themeToggle").addEventListener("click", function () { window.Theme.toggle(); });
  window.Theme.onChange(themeLabel);

  document.getElementById("langToggle").addEventListener("click", function () {
    lang = lang === "id" ? "en" : "id";
    render();
  });

  lang = store.get("lang") === "id" ? "id" : "en";
  render();
})();
