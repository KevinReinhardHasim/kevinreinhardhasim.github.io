(function () {
  "use strict";

  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };

  /* ---------- Language ---------- */

  var ID = {
    "skip": "Lewati ke proyek",
    "nav.featured": "Mini Bar Heroes",
    "nav.projects": "Proyek",
    "nav.skills": "Perlengkapan",
    "nav.contact": "Kontak",
    "quick": "Mode cepat",
    "home.eyebrow": "Full-stack & game programmer",
    "home.lead": "Saya membangun aplikasi web dari ujung ke ujung dan game yang hidup di tempat tak terduga, seperti di atas taskbar desktop Anda.",
    "home.cta1": "Lihat proyek utama",
    "home.cta2": "Hubungi saya",
    "home.hint": "gerakkan hero di bawah untuk menjelajahi halaman, atau klik sebuah portal.",
    "card.title": "Lembar karakter",
    "card.level": "Mahasiswa Informatika tingkat akhir",
    "card.class": "Kelas",
    "card.classv": "Full-stack · Game programmer",
    "card.guild": "Guild",
    "card.quest": "Misi utama",
    "card.questv": "Mini Bar Heroes (skripsi)",
    "card.status": "Status",
    "card.statusv": "Siap bekerja",
    "feat.tag": "Proyek utama · Skripsi",
    "feat.lead": "Game idle auto-battler yang berjalan sebagai pita transparan, selalu di atas, tepat di atas taskbar Windows. Hero Anda terus bertarung selagi Anda bekerja.",
    "feat.callout": "game-nya di sini",
    "feat.f1": "baris kode C#",
    "feat.f2": "URP 2D · Input System",
    "feat.f3": "lapisan kode: Core, Battle, Presentation, Platform, UI",
    "feat.f4": "pita 1220 × 180 px, klik tembus di luar area",
    "feat.challenges": "Tantangan teknis",
    "c1.t": "Jendela yang tembus pandang",
    "c1.b": "Transparansi per-piksel lewat komposisi DWM, sehingga tepi sprite yang setengah transparan pun menyatu dengan desktop. Butuh D3D11, kamera tanpa HDR, dan handle jendela berbasis proses.",
    "c2.t": "Klik yang tembus",
    "c2.b": "Jendela membaca piksel di bawah kursor. Di bagian yang transparan, WS_EX_TRANSPARENT dipasang agar klik diteruskan ke aplikasi di belakangnya; di atas pita atau menu, tombol berfungsi seperti biasa.",
    "c3.t": "Balance yang bisa diaudit",
    "c3.b": "Setiap konstanta balance di kode mencantumkan tabel skripsi sumbernya: tiga kelas hero, stage Portal dengan tiga tingkat kesulitan, 7 slot equipment, 6 soket gem, Cube, dan pet.",
    "c4.t": "Diuji tanpa membuka editor",
    "c4.b": "Menu editor menulis seluruh pohon objek ke scene, lalu validator batchmode dan harness screenshot memeriksa game secara headless, termasuk memastikan UI sepenuhnya berbahasa Indonesia.",
    "g1": "Jendela Status dan Pahlawan: status, equipment, dan inventory",
    "g2": "Portal: peta stage dengan tiga tingkat kesulitan",
    "g3": "Kubus: gabungkan enam barang menjadi satu tingkat lebih tinggi",
    "g4": "Pengaturan: jalan saat Windows menyala, skala tampilan, selalu di atas",
    "pro": "Profil profesional",
    "feat.private": "Kode sumber bersifat privat sampai sidang skripsi. Walkthrough tersedia bila diminta.",
    "proj.tag": "Misi sampingan",
    "proj.title": "Proyek web dan aplikasi",
    "p1.kind": "Full-stack · Proyek akhir mata kuliah",
    "p1.b": "Sistem manajemen restoran: pengelolaan menu dan pesanan, antrean pesanan, serta dashboard admin dengan data penjualan. Gambar diunggah ke Cloudinary, dan seluruh stack dikemas sebagai image Docker yang bisa di-deploy ke Render.",
    "p2.kind": "Backend · REST API",
    "p2.b": "REST API dengan autentikasi dan transaksi, disusun berlapis: route, controller, service, repository, dan validator, lengkap dengan migrasi, ESLint, dan Prettier.",
    "p3.kind": "Mobile · Lintas platform",
    "p3.t": "Aplikasi kuis",
    "p3.b": "Aplikasi kuis yang dibuat dengan Flutter untuk Android dan desktop dari satu basis kode Dart.",
    "p4.kind": "Frontend · Situs multi-halaman",
    "p4.t": "Website langganan",
    "p4.b": "Website multi-halaman dengan halaman tentang, kontak, dan tingkat langganan, ditulis dengan HTML dan CSS murni.",
    "code": "Lihat kode",
    "skills.tag": "Equipment",
    "skills.title": "Perlengkapan",
    "skills.lead": "Teknologi yang sudah saya pakai di proyek nyata. Arahkan kursor ke slot untuk melihat proyeknya.",
    "skills.weapons": "Senjata · bahasa",
    "skills.armor": "Armor · engine dan framework",
    "skills.gems": "Gem · data dan ops",
    "contact.tag": "Undangan party",
    "contact.title": "Rekrut saya ke party Anda",
    "contact.lead": "Saya mencari posisi full-stack atau game programmer. Hubungi saya lewat email atau LinkedIn.",
    "foot": "Dibuat dengan HTML, CSS, dan canvas. Tanpa framework."
  };
  var STAGES = {
    en: { home: "Home", featured: "Mini Bar Heroes", projects: "Projects", skills: "Loadout", contact: "Contact" },
    id: { home: "Beranda", featured: "Mini Bar Heroes", projects: "Proyek", skills: "Perlengkapan", contact: "Kontak" }
  };
  var UI = {
    en: { used: "Used in: " },
    id: { used: "Dipakai di: " }
  };

  var EN = {};
  document.querySelectorAll("[data-i18n]").forEach(function (el) { EN[el.dataset.i18n] = el.textContent; });

  var lang = store.get("lang") || "en";
  function applyLang(next) {
    lang = next;
    document.documentElement.lang = lang;
    var dict = lang === "id" ? ID : EN;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var v = dict[el.dataset.i18n];
      if (v != null) el.textContent = v;
    });
    store.set("lang", lang);
    stageIdx = -1;
    renderPortals();
  }
  document.getElementById("langToggle").addEventListener("click", function () {
    applyLang(lang === "en" ? "id" : "en");
  });

  /* ---------- Quick mode ---------- */

  var quickBtn = document.getElementById("quickToggle");
  function applyQuick(on) {
    document.documentElement.classList.toggle("quick", on);
    quickBtn.setAttribute("aria-pressed", on ? "true" : "false");
    store.set("quick", on ? "1" : "0");
    layout();
  }
  quickBtn.addEventListener("click", function () {
    applyQuick(!document.documentElement.classList.contains("quick"));
  });

  /* ---------- Pixel sprites ---------- */

  var PAL = {
    h: "#6b3a2a", s: "#f1c7a0", e: "#1a1a2a", r: "#d9463b", R: "#a8322b",
    p: "#343a5c", b: "#22212e", g: "#c08a3e", w: "#e8e0c8",
    G: "#5fae5a", D: "#3f7d3b", y: "#ffe066", k: "#5a3d2b", K: "#3e2a1e"
  };
  var HERO_TOP = [
    "...hhhhh..",
    "..hhhhhhh.",
    "..hhsssesg",
    "..hssssssg",
    "...ssss..g",
    "..rrrrrr.g",
    ".rrrrrrrsw",
    ".srRrrrr.g",
    "..rRrrrr.g",
    "..pppppp.."
  ];
  var HERO_A = HERO_TOP.concat(["..pp..pp..", "..pp..pp..", "..bb..bb..", ".bbb..bbb."]);
  var HERO_B = HERO_TOP.concat([".ppp..pp..", ".pp....pp.", ".bb....bb.", "bbb....bbb"]);
  var GOB_A = [
    "..GGGG..", ".GGGGGG.", ".GyGGyG.", ".GGGGGG.", "D.GGGG.D",
    ".kkkkkk.", "GkKkkKkG", ".kkkkkk.", "..kk.kk.", "..DD.DD.", ".DDD.DDD"
  ];
  var GOB_B = GOB_A.slice(0, 8).concat([".kk...kk", ".DD...DD", "DDD...DD"]);

  function sprite(rows) {
    var c = document.createElement("canvas");
    c.width = rows[0].length; c.height = rows.length;
    var x = c.getContext("2d");
    rows.forEach(function (row, j) {
      for (var i = 0; i < row.length; i++) {
        var col = PAL[row[i]];
        if (col) { x.fillStyle = col; x.fillRect(i, j, 1, 1); }
      }
    });
    return c;
  }
  var SPR = { heroA: sprite(HERO_A), heroB: sprite(HERO_B), gobA: sprite(GOB_A), gobB: sprite(GOB_B) };

  var portrait = document.getElementById("portrait");
  portrait.getContext("2d").drawImage(SPR.heroA, 0, 0);

  /* ---------- Loadout readout ---------- */

  var readout = document.getElementById("slotReadout");
  document.querySelectorAll(".slots li").forEach(function (li) {
    function show() { readout.textContent = li.textContent + " · " + UI[lang].used + li.dataset.used; }
    li.addEventListener("mouseenter", show);
    li.addEventListener("focus", show);
  });

  /* ---------- The game bar ---------- */

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var canvas = document.getElementById("world");
  var ctx = canvas.getContext("2d");
  var portalsEl = document.getElementById("portals");
  var goldEl = document.getElementById("gold");
  var stageLabel = document.getElementById("stageLabel");
  var stageName = document.getElementById("stageName");
  var sections = Array.prototype.slice.call(document.querySelectorAll("[data-stage]"));

  var W = 0, H = 0, P = 3, MARGIN = 70, groundY = 0;
  var skyline = [], stars = [], portals = [];
  var gold = parseInt(store.get("gold") || "0", 10) || 0;
  goldEl.textContent = gold;

  var hero = { x: 70, frame: 0, t: 0, face: 1, cd: 0, moving: false };
  var enemies = [], arrows = [], floaters = [];
  var spawnIn = 2.5, held = 0, stageIdx = -1;

  function maxScroll() { return Math.max(1, document.documentElement.scrollHeight - window.innerHeight); }
  function progress() { return Math.min(1, Math.max(0, window.scrollY / maxScroll())); }
  function toX(p) { return MARGIN + p * (W - MARGIN * 2); }

  function rand(seed) { return function () { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }; }

  function layout() {
    var r = canvas.getBoundingClientRect();
    if (!r.width) return;
    var dpr = window.devicePixelRatio || 1;
    W = r.width; H = r.height;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.imageSmoothingEnabled = false;
    P = W < 600 ? 2 : 3;
    MARGIN = W < 600 ? 40 : 70;
    groundY = H - (W < 600 ? 18 : 24);

    var rnd = rand(7);
    skyline = [];
    for (var layer = 0; layer < 2; layer++) {
      var x = -10;
      while (x < W + 10) {
        var bw = 14 + Math.floor(rnd() * 34), bh = (layer ? 16 : 30) + Math.floor(rnd() * (layer ? 30 : 46));
        skyline.push({ layer: layer, x: x, w: bw, h: bh, lit: rnd() });
        x += bw + Math.floor(rnd() * 8);
      }
    }
    stars = [];
    for (var i = 0; i < W / 18; i++) stars.push({ x: rnd() * W, y: rnd() * (groundY - 50), a: rnd() });

    var ms = maxScroll();
    portals = sections.map(function (el) {
      var top = el.getBoundingClientRect().top + window.scrollY - 64;
      return { id: el.dataset.stage, el: el, p: Math.min(1, Math.max(0, top / ms)) };
    });
    portals.forEach(function (pt) { pt.x = toX(pt.p); });
    hero.x = Math.min(Math.max(hero.x, MARGIN), W - MARGIN) || toX(progress());
    renderPortals();
  }

  function compactLabels() {
    for (var i = 1; i < portals.length; i++) if (portals[i].x - portals[i - 1].x < 110) return true;
    return false;
  }

  function renderPortals() {
    if (!portalsEl) return;
    portalsEl.textContent = "";
    portals.forEach(function (pt, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "portal-label" + (i === stageIdx ? " here" : "");
      b.style.left = pt.x + "px";
      b.style.top = (W < 600 ? 34 : 40) + "px";
      b.textContent = compactLabels() ? String(i + 1) : STAGES[lang][pt.id];
      b.setAttribute("aria-label", STAGES[lang][pt.id]);
      b.addEventListener("click", function () { pt.el.scrollIntoView({ behavior: reduced ? "auto" : "smooth" }); });
      portalsEl.append(b);
    });
  }

  canvas.addEventListener("click", function (e) {
    var r = canvas.getBoundingClientRect();
    var p = Math.min(1, Math.max(0, (e.clientX - r.left - MARGIN) / (W - MARGIN * 2)));
    window.scrollTo({ top: p * maxScroll(), behavior: reduced ? "auto" : "smooth" });
  });

  window.addEventListener("keydown", function (e) {
    if (document.documentElement.classList.contains("quick")) return;
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    var tag = (e.target.tagName || "").toLowerCase();
    if (tag === "input" || tag === "textarea" || e.target.isContentEditable) return;
    var dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    if (!e.repeat) window.scrollBy(0, dir * 140);
    held = dir;
  });
  window.addEventListener("keyup", function (e) {
    if ((e.key === "ArrowRight" && held === 1) || (e.key === "ArrowLeft" && held === -1)) held = 0;
  });
  window.addEventListener("blur", function () { held = 0; });

  function addGold(n, x, y) {
    gold += n;
    goldEl.textContent = gold;
    store.set("gold", String(gold));
    floaters.push({ x: x, y: y, t: 0, text: "+" + n });
  }

  function update(dt) {
    if (held) window.scrollBy({ top: held * Math.max(600, maxScroll() * 0.35) * dt, behavior: "instant" });

    var target = toX(progress());
    var dx = target - hero.x;
    var speed = Math.max(160, Math.abs(dx) * 4);
    hero.moving = Math.abs(dx) > 1;
    if (hero.moving) {
      hero.face = dx > 0 ? 1 : -1;
      hero.x += Math.sign(dx) * Math.min(Math.abs(dx), speed * dt);
      hero.t += dt * (speed > 300 ? 14 : 8);
    }
    hero.frame = hero.moving ? Math.floor(hero.t) % 2 : 0;

    var idx = 0;
    var pr = progress();
    portals.forEach(function (pt, i) { if (pr + 0.002 >= pt.p) idx = i; });
    if (idx !== stageIdx) {
      stageIdx = idx;
      stageLabel.textContent = "1-" + (idx + 1);
      stageName.textContent = portals[idx] ? STAGES[lang][portals[idx].id] : "";
      renderPortals();
    }

    if (reduced) return;

    spawnIn -= dt;
    if (spawnIn <= 0 && enemies.length < 3) {
      spawnIn = 3 + Math.random() * 3;
      var ex, tries = 0;
      do { ex = MARGIN + Math.random() * (W - MARGIN * 2); } while (Math.abs(ex - hero.x) < 180 && ++tries < 10);
      if (tries < 10) enemies.push({ x: ex, hp: 3, flash: 0, t: Math.random() * 2, dead: 0 });
    }

    enemies.forEach(function (en) {
      en.flash = Math.max(0, en.flash - dt);
      if (en.dead) { en.dead += dt; return; }
      var d = hero.x - en.x;
      if (Math.abs(d) > 26) { en.x += Math.sign(d) * 22 * dt; en.t += dt * 5; }
      else en.x -= Math.sign(d) * 30;
    });
    enemies = enemies.filter(function (en) { return en.dead < 0.5; });

    hero.cd -= dt;
    if (hero.cd <= 0) {
      var best = null;
      enemies.forEach(function (en) {
        if (en.dead) return;
        var d = Math.abs(en.x - hero.x);
        if (d < 240 && (!best || d < Math.abs(best.x - hero.x))) best = en;
      });
      if (best) {
        hero.cd = 0.6;
        hero.face = best.x > hero.x ? 1 : -1;
        arrows.push({ x: hero.x + hero.face * 12, v: hero.face * 420, target: best });
      }
    }

    arrows.forEach(function (a) {
      a.x += a.v * dt;
      var en = a.target;
      if (!en.dead && Math.abs(a.x - en.x) < 10) {
        a.hit = true;
        en.hp--; en.flash = 0.12;
        if (en.hp <= 0) { en.dead = 0.001; addGold(5, en.x, groundY - 44); }
      }
      if (a.x < 0 || a.x > W || en.dead) a.hit = a.hit || en.dead > 0;
    });
    arrows = arrows.filter(function (a) { return !a.hit; });

    floaters.forEach(function (f) { f.t += dt; });
    floaters = floaters.filter(function (f) { return f.t < 1; });
  }

  var clock = 0;
  function draw() {
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = "#1c1b3a"; ctx.fillRect(0, 0, W, H);

    stars.forEach(function (s) {
      ctx.globalAlpha = 0.25 + 0.35 * Math.abs(Math.sin(clock * 0.6 + s.a * 6));
      ctx.fillStyle = "#cfd0ff"; ctx.fillRect(Math.round(s.x), Math.round(s.y), 1, 1);
    });
    ctx.globalAlpha = 1;

    skyline.forEach(function (b) {
      ctx.fillStyle = b.layer ? "#1a1935" : "#24234a";
      ctx.fillRect(b.x, groundY - b.h, b.w, b.h);
      if (!b.layer && b.lit > 0.55) {
        ctx.fillStyle = "rgba(242,193,78,.35)";
        for (var wy = groundY - b.h + 6; wy < groundY - 6; wy += 9) ctx.fillRect(b.x + 4, wy, 2, 3);
      }
    });

    ctx.fillStyle = "#e0a13a"; ctx.fillRect(0, groundY, W, H - groundY);
    ctx.fillStyle = "#f2c14e"; ctx.fillRect(0, groundY, W, 2);
    ctx.fillStyle = "#c9812c";
    for (var gx = (clock * 6) % 24 - 24; gx < W; gx += 24) ctx.fillRect(Math.round(gx), groundY + 7, 10, 2);

    portals.forEach(function (pt, i) {
      var x = Math.round(pt.x), h = 11 * P, w = 7 * P;
      ctx.fillStyle = i === stageIdx ? "#f2c14e" : "#5a4f8a";
      ctx.fillRect(x - w / 2 - P, groundY - h - P, w + 2 * P, P);
      ctx.fillRect(x - w / 2 - P, groundY - h, P, h);
      ctx.fillRect(x + w / 2, groundY - h, P, h);
      ctx.globalAlpha = 0.45 + 0.25 * Math.sin(clock * 3 + i);
      ctx.fillStyle = i === stageIdx ? "#f7d774" : "#7b5bd6";
      ctx.fillRect(x - w / 2, groundY - h, w, h);
      ctx.globalAlpha = 1;
    });

    enemies.forEach(function (en) {
      var s = Math.floor(en.t) % 2 ? SPR.gobB : SPR.gobA;
      var sw = s.width * P, sh = s.height * P;
      ctx.save();
      ctx.globalAlpha = en.dead ? Math.max(0, 1 - en.dead * 2) : 1;
      ctx.translate(Math.round(en.x), groundY - sh + (en.dead ? en.dead * 20 : 0));
      if (hero.x > en.x) ctx.scale(-1, 1);
      ctx.drawImage(s, -sw / 2, 0, sw, sh);
      if (en.flash > 0) { ctx.globalCompositeOperation = "source-atop"; ctx.fillStyle = "#fff"; ctx.fillRect(-sw / 2, 0, sw, sh); }
      ctx.restore();
      if (!en.dead) {
        ctx.fillStyle = "#3a1f1f"; ctx.fillRect(Math.round(en.x) - 12, groundY - sh - 7, 24, 3);
        ctx.fillStyle = "#e0663a"; ctx.fillRect(Math.round(en.x) - 12, groundY - sh - 7, 8 * en.hp, 3);
      }
    });

    var hs = hero.frame ? SPR.heroB : SPR.heroA;
    var hw = hs.width * P, hh = hs.height * P;
    var bobY = hero.moving ? 0 : Math.round(Math.sin(clock * 2.5)) * (P > 2 ? 1 : 0);
    ctx.save();
    ctx.translate(Math.round(hero.x), groundY - hh + bobY);
    if (hero.face < 0) ctx.scale(-1, 1);
    ctx.drawImage(hs, -hw / 2, 0, hw, hh);
    ctx.restore();

    ctx.fillStyle = "#e8e0c8";
    arrows.forEach(function (a) { ctx.fillRect(Math.round(a.x) - 6, groundY - hh * 0.55, 12, 2); });

    ctx.font = "10px 'Press Start 2P', monospace";
    ctx.textAlign = "center";
    floaters.forEach(function (f) {
      ctx.globalAlpha = 1 - f.t;
      ctx.fillStyle = "#f2c14e";
      ctx.fillText(f.text, f.x, f.y - f.t * 24);
    });
    ctx.globalAlpha = 1;
  }

  var last = performance.now();
  function loop(now) {
    var dt = Math.min(0.05, (now - last) / 1000);
    last = now; clock += dt;
    if (!document.documentElement.classList.contains("quick") && W) { update(dt); draw(); }
    requestAnimationFrame(loop);
  }

  window.addEventListener("resize", layout);
  window.addEventListener("load", layout);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);

  applyQuick(store.get("quick") === "1");
  applyLang(lang);
  hero.x = toX(progress());
  requestAnimationFrame(loop);
})();
