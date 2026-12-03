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
    "nav.quests": "Catatan misi",
    "nav.academy": "Akademi",
    "to3d": "Dunia 3D",
    "cv": "Unduh CV",
    "quests.tag": "Catatan misi",
    "quests.title": "Pengalaman",
    "quests.lead": "Misi utama adalah pekerjaan berbayar; misi guild adalah organisasi yang saya bantu jalankan.",
    "quests.main": "Misi utama",
    "quests.guild": "Misi guild",
    "academy.tag": "Akademi",
    "academy.title": "Pendidikan dan bahasa",
    "academy.langs": "Bahasa yang dikuasai",
    "secret.tag": "Terbuka di 1000 gold",
    "secret.title": "Catatan rahasia",
    "secret.lead": "Di balik layar Mini Bar Heroes: masalah yang paling lama dipecahkan.",
    "quick": "Mode cepat",
    "home.eyebrow": "Full-stack & game programmer",
    "home.lead": "Saya membangun aplikasi web dari ujung ke ujung dan game yang hidup di tempat tak terduga, seperti di atas taskbar desktop Anda.",
    "home.cta1": "Lihat proyek utama",
    "home.cta2": "Hubungi saya",
    "home.hint": "gerakkan hero di bawah untuk menjelajahi halaman, atau klik sebuah portal.",
    "card.title": "Lembar karakter",
    "card.class": "Kelas",
    "card.classv": "Full-stack · Game programmer",
    "card.guild": "Guild",
    "card.quest": "Misi utama",
    "card.questv": "Mini Bar Heroes (skripsi)",
    "card.status": "Status",
    "feat.tag": "Proyek utama · Skripsi",
    "feat.lead": "Game idle auto-battler berlatar Batavia masa kolonial yang berjalan sebagai pita transparan, selalu di atas, tepat di atas taskbar Windows. Sultan Agung, Sultan Ageng, dan Kapitan Jonker terus bertarung selagi Anda bekerja.",
    "feat.callout": "game-nya di sini",
    "feat.trailer": "Trailer (1:53). Gameplay direkam dari game; musik dan efek suara dari Pixabay.",
    "feat.f1": "baris kode C#",
    "feat.f2": "URP 2D · Input System",
    "feat.f3": "lapisan kode: Core, Battle, Presentation, Platform, UI",
    "feat.f4": "babak berisi sepuluh tahap; arena 690 × 174 px di skala 1x, bisa diperbesar sampai 2x",
    "feat.acts": "Tiga babak",
    "act1": "Babak 1 · Benteng Holandia",
    "act2": "Babak 2 · Teluk Banten",
    "act3": "Babak 3 · Pejongkoran",
    "feat.credit": "Aset visual dan desain grafis game: Kevin Tanudjaja.",
    "feat.challenges": "Tantangan teknis",
    "c1.t": "Jendela yang tembus pandang",
    "c1.b": "Transparansi per-piksel lewat komposisi DWM, sehingga tepi sprite yang setengah transparan pun menyatu dengan desktop dan langit arena tetap tembus sepenuhnya. Butuh D3D11, kamera tanpa HDR, warna latar hitam transparan, dan handle jendela berbasis proses.",
    "c2.t": "Klik yang tembus",
    "c2.b": "Jendela membaca piksel di bawah kursor. Di bagian yang transparan, WS_EX_TRANSPARENT dipasang agar klik diteruskan ke aplikasi di belakangnya; di atas pita atau menu, tombol berfungsi seperti biasa.",
    "c3.t": "Balance yang bisa diaudit",
    "c3.b": "Setiap konstanta balance di kode mencantumkan tabel skripsi sumbernya: tiga kelas pahlawan, tiga babak berisi sepuluh tahap dengan tiga tingkat kesulitan, lima slot perlengkapan dengan lima tingkat kelangkaan, enam jenis Batu Magis, Peti Harta, dan Kubus.",
    "c4.t": "Diuji tanpa membuka editor",
    "c4.b": "Menu editor menulis seluruh pohon objek ke scene, lalu validator batchmode dan harness screenshot memeriksa game secara headless, termasuk memastikan UI sepenuhnya berbahasa Indonesia.",
    "g1": "Jendela Status dan Pahlawan: status, equipment, dan inventory",
    "g2": "Portal: setiap babak adalah peta sepuluh tahap, dengan bos di tahap 10",
    "g3": "Kubus: gabungkan enam barang setingkat menjadi satu barang satu tingkat lebih tinggi",
    "g4": "Ensiklopedia: koleksi Batu Magis, serta kisah para pahlawan dan babak",
    "sw.pro": "Profesional",
    "feat.private": "Skripsi sudah disidangkan. Kode sumber tetap privat; walkthrough tersedia bila diminta.",
    "proj.tag": "Misi sampingan",
    "proj.title": "Proyek game, web, dan aplikasi",
    "p0.kind": "Game · Browser",
    "p0.b": "Game susun balok dengan tiga mode: papan terbalik setiap 7 balok, Dungeon 30 lantai tempat menghapus baris berarti menyerang sepuluh monster 3D dalam tiga tingkat, dan Versus dua pemain di satu keyboard. Papan, monster, dan ruangannya digambar 3D dengan Three.js, dengan cadangan 2D. Bisa dimainkan di browser laptop maupun HP.",
    "p5.kind": "Game · Browser 3D",
    "p5.b": "Game catur 3D di browser dengan bidak berupa patung prajurit batu raksasa yang benar-benar bertarung saat memakan lawan, lengkap dengan kamera sinematik dan bidak yang hancur berkeping-keping. Ada mode dua pemain, bot 5 level dengan mesin alpha-beta buatan sendiri, 24 teka-teki skakmat, tutorial 10 pelajaran, riwayat partai, dan rating Elo melawan bot. Semua model, tekstur, dan suara dibuat oleh kode.",
    "play": "Mainkan di browser",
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
    en: { home: "Home", featured: "Mini Bar Heroes", projects: "Projects", quests: "Quest log", skills: "Loadout", academy: "Academy", secret: "Secret notes", contact: "Contact" },
    id: { home: "Beranda", featured: "Mini Bar Heroes", projects: "Proyek", quests: "Catatan misi", skills: "Perlengkapan", academy: "Akademi", secret: "Catatan rahasia", contact: "Kontak" }
  };
  var UI = {
    en: {
      used: "Used in: ", toDark: "Switch to dark theme", toLight: "Switch to light theme",
      next: "Next: ", all: "All perks unlocked", unlocked: "Perk unlocked", chest: "Explorer chest",
      sub: "{n} of {m} unlocked · {g} gold", more: "{n} more", on: "Unlocked", use: "Use", inUse: "In use",
      hatOn: "Hat: on", hatOff: "Hat: off", skins: "Skins", adventurer: "Adventurer",
      note: "Gold from the mini arena in the 3D world counts here too. Progress is saved in this browser.",
      reset: "Reset progress", resetConfirm: "Reset your gold and perks?", read: "Read now", close: "Close"
    },
    id: {
      used: "Dipakai di: ", toDark: "Ganti ke tema gelap", toLight: "Ganti ke tema terang",
      next: "Berikutnya: ", all: "Semua perk terbuka", unlocked: "Perk terbuka", chest: "Peti penjelajah",
      sub: "{n} dari {m} terbuka · {g} gold", more: "{n} lagi", on: "Terbuka", use: "Pakai", inUse: "Dipakai",
      hatOn: "Topi: dipakai", hatOff: "Topi: dilepas", skins: "Skin", adventurer: "Petualang",
      note: "Gold dari arena mini di dunia 3D juga dihitung di sini. Progres tersimpan di browser ini.",
      reset: "Atur ulang progres", resetConfirm: "Atur ulang gold dan perk Anda?", read: "Baca sekarang", close: "Tutup"
    }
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
    applySite();
    renderData();
    themeLabel();
    store.set("lang", lang);
    stageIdx = -1;
    renderPortals();
  }
  function applySite() {
    var S = window.SITE && window.SITE.profile;
    if (!S) return;
    document.querySelectorAll("[data-site]").forEach(function (el) {
      var v = S[el.dataset.site];
      if (v != null) el.textContent = typeof v === "string" ? v : (v[lang] || v.en);
    });
    document.querySelectorAll("[data-site-href]").forEach(function (el) {
      var v = S[el.dataset.siteHref];
      if (v) el.href = v;
    });
    document.querySelectorAll("[data-site-mail]").forEach(function (el) {
      el.href = "mailto:" + S.email;
      if (el.dataset.siteMail === "text") el.textContent = S.email;
    });
  }

  var themeBtn = document.getElementById("themeToggle");
  function themeLabel() {
    var label = window.Theme.get() === "light" ? UI[lang].toDark : UI[lang].toLight;
    themeBtn.setAttribute("aria-label", label);
    themeBtn.title = label;
  }
  themeBtn.addEventListener("click", function () { window.Theme.toggle(); });
  window.Theme.onChange(themeLabel);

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

  /* ---------- Characters (smooth vector art, 100 units tall, feet at 0,0, facing right) ---------- */

  var OUTLINE = "rgba(22,18,40,.9)";
  var SKINS = {
    adventurer: { tunic: "#d9463b", trim: "#a8322b", pants: "#343a5c", boots: "#2a2433", head: "hair", weapon: "bow" },
    knight: { tunic: "#aab3c5", trim: "#6f7890", pants: "#4a5068", boots: "#2a2433", head: "helmet", helm: "#b9c1d1", weapon: "sword", shield: true, cape: "#d9463b" },
    mage: { tunic: "#6d4bd1", trim: "#4a2fa8", pants: "#4a2fa8", boots: "#2a2433", head: "wizard", weapon: "staff", robe: true },
    gold: { tunic: "#f2c14e", trim: "#b8862a", pants: "#8a5a12", boots: "#5a3d12", head: "helmet", helm: "#f7d774", weapon: "sword", sparkle: true }
  };

  function rr(c, x, y, w, h, r) {
    c.beginPath();
    c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r);
    c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r);
    c.arcTo(x, y, x + w, y, r);
    c.closePath();
  }
  function paint(c, fill) { c.fillStyle = fill; c.fill(); c.stroke(); }
  function ink(c) { c.strokeStyle = OUTLINE; c.lineWidth = 3.2; c.lineJoin = "round"; c.lineCap = "round"; }

  function drawHero(c, o) {
    var S = SKINS[o.skin] || SKINS.adventurer;
    var sw = Math.sin(o.walk || 0) * 8;
    var a = o.attack || 0;
    ink(c);
    c.fillStyle = "rgba(0,0,0,.22)";
    c.beginPath(); c.ellipse(0, 1, 22, 4, 0, 0, Math.PI * 2); c.fill();

    if (S.cape) {
      c.beginPath(); c.moveTo(-10, -62); c.quadraticCurveTo(-32, -36, -24 - sw * 0.4, -12); c.lineTo(-6, -30); c.closePath();
      paint(c, S.cape);
    }
    if (S.shield) {
      rr(c, -27, -62, 17, 25, 7); paint(c, "#3b5bdb");
      c.fillStyle = "#f2c14e"; c.beginPath(); c.arc(-18.5, -49.5, 4, 0, Math.PI * 2); c.fill();
    }
    [-11 + sw, 1 - sw].forEach(function (lx) {
      rr(c, lx, -32, 11, 26, 5); paint(c, S.pants);
      rr(c, lx - 2, -9, 16, 9, 4); paint(c, S.boots);
    });
    if (S.robe) {
      c.beginPath(); c.moveTo(-15, -64); c.lineTo(15, -64); c.lineTo(21, -8); c.quadraticCurveTo(0, -3, -21, -8); c.closePath();
      paint(c, S.tunic);
    } else {
      rr(c, -16, -64, 32, 36, 10); paint(c, S.tunic);
    }
    c.fillStyle = S.trim; rr(c, -15, -38, 30, 6, 3); c.fill();

    c.beginPath(); c.arc(0, -79, 16, 0, Math.PI * 2); paint(c, "#f1c7a0");
    if (S.head === "hair") {
      c.beginPath(); c.arc(0, -81, 17, Math.PI * 0.95, Math.PI * 2.02);
      c.quadraticCurveTo(6, -86, -8, -80); c.quadraticCurveTo(-14, -74, -17, -70); c.closePath();
      paint(c, "#6b3a2a");
    } else if (S.head === "helmet") {
      c.beginPath(); c.arc(0, -81, 18, Math.PI, Math.PI * 2); c.lineTo(18, -75); c.lineTo(-18, -75); c.closePath();
      paint(c, S.helm);
      c.fillStyle = S.trim; rr(c, -3, -100, 6, 9, 3); c.fill();
    }
    c.fillStyle = "#1a1a2a"; c.beginPath(); c.arc(7, -77, 2.7, 0, Math.PI * 2); c.fill();
    c.fillStyle = "rgba(230,110,110,.45)"; c.beginPath(); c.arc(9, -71, 3, 0, Math.PI * 2); c.fill();

    if (S.head === "wizard") {
      c.beginPath(); c.moveTo(-21, -88); c.quadraticCurveTo(0, -95, 21, -88); c.lineTo(5, -128); c.quadraticCurveTo(-5, -110, -21, -88); c.closePath();
      paint(c, S.trim);
      c.fillStyle = "#ffe066"; c.beginPath(); c.arc(3, -103, 3.2, 0, Math.PI * 2); c.fill();
    } else if (o.hat && S.head === "hair") {
      c.beginPath(); c.ellipse(0, -91, 25, 5, 0, 0, Math.PI * 2); paint(c, "#8a5a12");
      rr(c, -13, -110, 26, 19, 7); paint(c, "#b8862a");
      c.strokeStyle = "#d9463b"; c.lineWidth = 3.5;
      c.beginPath(); c.moveTo(-10, -106); c.quadraticCurveTo(-24, -120, -28, -112); c.stroke();
      ink(c);
    }

    rr(c, 3, -62, 11, 26, 5.5); paint(c, S.tunic);
    c.beginPath(); c.arc(9, -35, 5, 0, Math.PI * 2); paint(c, "#f1c7a0");

    if (S.weapon === "bow") {
      var bx = 16 - a * 3;
      c.strokeStyle = "#8a5a2a"; c.lineWidth = 4.5;
      c.beginPath(); c.arc(bx, -44, 22, -1.2, 1.2); c.stroke();
      c.strokeStyle = "#e8e0c8"; c.lineWidth = 1.6;
      c.beginPath();
      c.moveTo(bx + 22 * Math.cos(-1.2), -44 + 22 * Math.sin(-1.2));
      c.lineTo(bx - a * 8, -44);
      c.lineTo(bx + 22 * Math.cos(1.2), -44 + 22 * Math.sin(1.2));
      c.stroke();
      ink(c);
    } else if (S.weapon === "sword") {
      c.save(); c.translate(10, -36); c.rotate(-0.35 + a * 1.3);
      rr(c, -3, -38, 6, 36, 2.5); paint(c, "#e6ecf5");
      rr(c, -9, -4, 18, 5, 2); paint(c, S.trim);
      c.restore();
    } else if (S.weapon === "staff") {
      c.strokeStyle = "#7a4f2a"; c.lineWidth = 5;
      c.beginPath(); c.moveTo(15, -6); c.lineTo(15, -94); c.stroke();
      ink(c);
      c.save(); c.shadowColor = "#5ee4ff"; c.shadowBlur = 14 + a * 16;
      c.beginPath(); c.arc(15, -99, 7, 0, Math.PI * 2); paint(c, "#5ee4ff");
      c.restore();
    }
  }

  function drawGoblin(c, o) {
    var b = Math.sin(o.walk || 0) * 3;
    ink(c);
    c.fillStyle = "rgba(0,0,0,.2)";
    c.beginPath(); c.ellipse(0, 1, 22, 4, 0, 0, Math.PI * 2); c.fill();
    rr(c, -15, -20, 11, 20, 5); paint(c, "#3f7d3b");
    rr(c, 4, -20, 11, 20, 5); paint(c, "#3f7d3b");
    c.beginPath(); c.moveTo(-20, -62 + b); c.lineTo(-44, -74 + b); c.lineTo(-22, -48 + b); c.closePath(); paint(c, "#5fae5a");
    c.beginPath(); c.moveTo(20, -62 + b); c.lineTo(44, -74 + b); c.lineTo(22, -48 + b); c.closePath(); paint(c, "#5fae5a");
    c.beginPath(); c.ellipse(0, -46 + b, 27, 29, 0, 0, Math.PI * 2); paint(c, "#5fae5a");
    c.fillStyle = "#8fd08a"; c.beginPath(); c.ellipse(4, -37 + b, 14, 13, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = "#fffbe6";
    c.beginPath(); c.ellipse(-7, -56 + b, 6, 7, 0, 0, Math.PI * 2); c.ellipse(10, -56 + b, 6, 7, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = "#1a1a2a";
    c.beginPath(); c.arc(-5, -55 + b, 3, 0, Math.PI * 2); c.arc(12, -55 + b, 3, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.arc(3, -44 + b, 7, 0.2, Math.PI - 0.2); c.stroke();
    rr(c, -18, -25 + b, 36, 9, 3); paint(c, "#7a4f2a");
    c.save(); c.translate(24, -38 + b); c.rotate(-0.5 + (o.attack || 0));
    rr(c, -3, -26, 6, 26, 3); paint(c, "#8a5a2a");
    c.beginPath(); c.arc(0, -29, 7, 0, Math.PI * 2); paint(c, "#6b4420");
    c.restore();
  }

  function drawSlime(c, o) {
    var sq = 1 + Math.sin((o.t || 0) * 7) * 0.07;
    ink(c);
    c.save(); c.scale(1 / sq, sq);
    c.fillStyle = "rgba(0,0,0,.18)"; c.beginPath(); c.ellipse(0, 1, 26, 4, 0, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.moveTo(-30, 0); c.quadraticCurveTo(-33, -42, 0, -46); c.quadraticCurveTo(33, -42, 30, 0); c.closePath();
    paint(c, "rgba(108,196,255,.95)");
    c.fillStyle = "rgba(255,255,255,.7)"; c.beginPath(); c.ellipse(-11, -32, 7, 4, -0.4, 0, Math.PI * 2); c.fill();
    c.fillStyle = "#1a1a2a"; c.beginPath(); c.arc(6, -22, 3.2, 0, Math.PI * 2); c.arc(17, -22, 3.2, 0, Math.PI * 2); c.fill();
    c.restore();
  }

  /* ---------- Perks ---------- */

  var SITE = window.SITE || {};
  var PERKS = (SITE.perks || []).slice().sort(function (x, y) { return x.gold - y.gold; });
  var CHEST = SITE.explorerChest || 0;
  var gold = parseInt(store.get("gold") || "0", 10) || 0;
  var perkState = { hat: true, skin: "adventurer" };
  try {
    var savedPerks = JSON.parse(store.get("perkState") || "null");
    if (savedPerks) { perkState.hat = savedPerks.hat !== false; perkState.skin = savedPerks.skin || "adventurer"; }
  } catch (e) {}
  var visited = [];
  try { visited = JSON.parse(store.get("visited") || "[]") || []; } catch (e) {}

  function tt(v) { return v == null ? "" : typeof v === "string" ? v : (v[lang] != null ? v[lang] : v.en); }
  function fmt(s, map) { return s.replace(/\{(\w+)\}/g, function (m, k) { return map[k]; }); }
  function perk(id) { for (var i = 0; i < PERKS.length; i++) if (PERKS[i].id === id) return PERKS[i]; return null; }
  function unlocked(id) { var p = perk(id); return !!p && gold >= p.gold; }
  function currentSkin() { var s = perkState.skin; return s !== "adventurer" && !unlocked(s) ? "adventurer" : s; }
  function hatOn() { return unlocked("hat") && perkState.hat; }
  function savePerks() { store.set("perkState", JSON.stringify(perkState)); }

  var portrait = document.getElementById("portrait");
  function drawPortrait() {
    var pc = portrait.getContext("2d");
    pc.setTransform(1, 0, 0, 1, 0, 0);
    pc.clearRect(0, 0, portrait.width, portrait.height);
    pc.translate(portrait.width / 2 - 4, portrait.height - 6);
    pc.scale(1.5, 1.5);
    drawHero(pc, { skin: currentSkin(), hat: hatOn() });
  }

  var toastsEl = document.getElementById("toasts");
  function toast(title, body, action) {
    var el = document.createElement("div");
    el.className = "toast";
    var b = document.createElement("strong");
    b.textContent = title;
    var s = document.createElement("span");
    s.textContent = body;
    el.append(b, s);
    if (action) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = action.label;
      btn.addEventListener("click", action.run);
      el.append(btn);
    }
    toastsEl.append(el);
    setTimeout(function () { el.classList.add("out"); }, 4600);
    setTimeout(function () { el.remove(); }, 5200);
  }

  var nextLabel = document.getElementById("nextLabel");
  var nextNum = document.getElementById("nextNum");
  var nextFill = document.getElementById("nextFill");
  function renderNext() {
    var next = null, prev = 0;
    PERKS.forEach(function (p) { if (gold >= p.gold) prev = p.gold; else if (!next) next = p; });
    if (!next) {
      nextLabel.textContent = UI[lang].all;
      nextNum.textContent = "";
      nextFill.style.width = "100%";
    } else {
      nextLabel.textContent = UI[lang].next + tt(next.name);
      nextNum.textContent = gold + "/" + next.gold;
      nextFill.style.width = Math.round(100 * (gold - prev) / Math.max(1, next.gold - prev)) + "%";
    }
  }

  var secretEl = document.getElementById("secret");
  function applySecret() {
    var on = unlocked("secret");
    if (secretEl.hidden === !on) return;
    secretEl.hidden = !on;
    layout();
  }

  function onUnlock(p) {
    if (p.type === "skin") { perkState.skin = p.id; savePerks(); }
    var action = null;
    if (p.type === "secret") action = { label: UI[lang].read, run: function () { secretEl.scrollIntoView({ behavior: "smooth" }); } };
    toast(UI[lang].unlocked + " · " + tt(p.name), tt(p.text), action);
  }

  function setGold(v, silent) {
    var prev = gold;
    gold = Math.max(0, v);
    store.set("gold", String(gold));
    goldEl.textContent = gold;
    if (!silent) PERKS.forEach(function (p) { if (prev < p.gold && gold >= p.gold) onUnlock(p); });
    renderNext();
    applySecret();
    drawPortrait();
    if (dialog.open) renderPerks();
  }

  window.addEventListener("storage", function (e) {
    if (e.key === "gold") setGold(parseInt(e.newValue || "0", 10) || 0);
  });

  /* Perks dialog */
  var dialog = document.getElementById("perksDialog");
  function skinPreview(skin) {
    var cv = document.createElement("canvas");
    cv.width = 90; cv.height = 110;
    var c = cv.getContext("2d");
    c.translate(45, 104); c.scale(0.72, 0.72);
    drawHero(c, { skin: skin, hat: skin === "adventurer" && hatOn() });
    return cv;
  }
  function renderPerks() {
    var n = PERKS.filter(function (p) { return gold >= p.gold; }).length;
    document.getElementById("perksSub").textContent = fmt(UI[lang].sub, { n: n, m: PERKS.length, g: gold });
    document.getElementById("skinsTitle").textContent = UI[lang].skins;
    document.getElementById("perksNote").textContent = UI[lang].note;
    document.getElementById("perksReset").textContent = UI[lang].reset;
    document.getElementById("perksClose").setAttribute("aria-label", UI[lang].close);

    var list = document.getElementById("perksList");
    list.textContent = "";
    PERKS.forEach(function (p) {
      var on = gold >= p.gold;
      var row = document.createElement("div");
      row.className = "perk-row" + (on ? " on" : "");
      var g = document.createElement("span");
      g.className = "perk-gold"; g.textContent = p.gold;
      var mid = document.createElement("div");
      var b = document.createElement("b"); b.textContent = tt(p.name);
      var s = document.createElement("small"); s.textContent = tt(p.text);
      mid.append(b, s);
      var st = document.createElement("span");
      st.className = "perk-state";
      st.textContent = on ? UI[lang].on : fmt(UI[lang].more, { n: p.gold - gold });
      row.append(g, mid, st);
      if (on && p.type === "hat") {
        var hb = document.createElement("button");
        hb.type = "button"; hb.className = "perk-mini";
        hb.textContent = perkState.hat ? UI[lang].hatOn : UI[lang].hatOff;
        hb.addEventListener("click", function () { perkState.hat = !perkState.hat; savePerks(); drawPortrait(); renderPerks(); });
        st.replaceWith(hb);
      }
      list.append(row);
    });
    if (CHEST) {
      var chest = document.createElement("div");
      chest.className = "perk-row on";
      chest.innerHTML = '<span class="perk-gold">+' + CHEST + '</span><div><b></b><small></small></div><span class="perk-state"></span>';
      chest.querySelector("b").textContent = UI[lang].chest;
      chest.querySelector("small").textContent = lang === "id"
        ? "+" + CHEST + " gold saat pertama kali membuka tiap bagian halaman."
        : "+" + CHEST + " gold the first time you reach each section of the page.";
      chest.querySelector(".perk-state").textContent = visited.length + "/" + visibleSections().length;
      list.prepend(chest);
    }

    var skins = document.getElementById("skinsList");
    skins.textContent = "";
    [{ id: "adventurer", name: UI[lang].adventurer, gold: 0 }].concat(PERKS.filter(function (p) { return p.type === "skin"; }))
      .forEach(function (p) {
        var free = p.id === "adventurer";
        var on = free || gold >= p.gold;
        var card = document.createElement("div");
        card.className = "skin" + (on ? "" : " locked") + (currentSkin() === p.id ? " active" : "");
        card.append(skinPreview(p.id));
        var nm = document.createElement("b");
        nm.textContent = free ? p.name : tt(p.name);
        card.append(nm);
        var btn = document.createElement("button");
        btn.type = "button";
        if (!on) { btn.disabled = true; btn.textContent = p.gold + " gold"; }
        else if (currentSkin() === p.id) { btn.disabled = true; btn.textContent = UI[lang].inUse; }
        else {
          btn.textContent = UI[lang].use;
          btn.addEventListener("click", function () { perkState.skin = p.id; savePerks(); drawPortrait(); renderPerks(); });
        }
        card.append(btn);
        skins.append(card);
      });
  }
  document.getElementById("perksOpen").addEventListener("click", function () {
    renderPerks();
    if (dialog.showModal) dialog.showModal(); else dialog.setAttribute("open", "");
  });
  document.getElementById("perksClose").addEventListener("click", function () { dialog.close(); });
  dialog.addEventListener("click", function (e) { if (e.target === dialog) dialog.close(); });
  document.getElementById("perksReset").addEventListener("click", function () {
    if (!window.confirm(UI[lang].resetConfirm)) return;
    visited = [];
    store.set("visited", "[]");
    perkState = { hat: true, skin: "adventurer" };
    savePerks();
    setGold(0, true);
    renderPerks();
  });

  /* ---------- Data sections (from content.js) ---------- */

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function barRow(label, pct, value) {
    var r = el("div", "bar-row");
    var track = el("span", "bar");
    var fill = el("i");
    fill.style.width = Math.max(0, Math.min(100, pct)) + "%";
    track.append(fill);
    r.append(el("span", null, label), track, el("b", null, value));
    return r;
  }
  function questCard(q) {
    var card = el("article", "quest");
    card.append(el("p", "quest-kind", tt(q.period)), el("h3", null, tt(q.role || q.school)));
    if (q.org) card.append(el("p", "quest-org", tt(q.org)));
    if (q.degree) card.append(el("p", "quest-org", tt(q.degree)));
    if (q.gpa) {
      var g = parseFloat(q.gpa);
      card.append(barRow(tt((SITE.labels || {}).gpa) || "GPA", g / 4 * 100, q.gpa + " / 4"));
      if (q.gpaNote) card.append(el("p", "muted small-note", tt(q.gpaNote)));
    }
    if (q.note) card.append(el("p", "muted small-note", tt(q.note)));
    if (q.points && q.points.length) {
      var ul = el("ul");
      q.points.forEach(function (p) { ul.append(el("li", null, tt(p))); });
      card.append(ul);
    }
    if (q.tags && q.tags.length) {
      var tags = el("div", "tags");
      q.tags.forEach(function (s) { tags.append(el("span", null, s)); });
      card.append(tags);
    }
    return card;
  }
  function fillBox(id, nodes) {
    var box = document.getElementById(id);
    if (!box) return;
    box.textContent = "";
    nodes.forEach(function (n) { box.append(n); });
  }
  function renderData() {
    fillBox("questWork", (SITE.experience || []).map(questCard));
    fillBox("questGuild", (SITE.organizations || []).map(questCard));
    fillBox("eduList", (SITE.education || []).map(questCard));
    fillBox("langBars", (SITE.languages || []).map(function (l) { return barRow(tt(l.name), l.bar || 50, tt(l.level)); }));
    fillBox("secretNotes", (SITE.secretNotes || []).map(function (n, i) {
      var a = el("article", "challenge");
      a.append(el("p", "pixel small gold", "0" + (i + 1)), el("h4", null, tt(n.title)), el("p", null, tt(n.text)));
      return a;
    }));
    var cv = document.getElementById("cvBtn");
    var cvPath = SITE.profile && SITE.profile.cv;
    cv.hidden = !cvPath;
    if (cvPath) cv.href = "../" + cvPath;
    if (dialog && dialog.open) renderPerks();
    if (nextLabel) renderNext();
  }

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
  var allSections = Array.prototype.slice.call(document.querySelectorAll("[data-stage]"));
  function visibleSections() { return allSections.filter(function (s) { return !s.hidden; }); }

  var SCENES = {
    dark: {
      sky: "#1c1b3a", star: "#cfd0ff", backRow: "#1a1935", frontRow: "#24234a", lit: "rgba(242,193,78,.35)",
      portal: "#5a4f8a", portalFill: "#7b5bd6", arrow: "#e8e0c8", gold: "#f2c14e"
    },
    light: {
      sky: "#8ecbf0", cloud: "#ffffff", backRow: "#7896c0", frontRow: "#b4cde6", lit: "rgba(255,255,255,.7)",
      portal: "#6b5bb0", portalFill: "#9b86f0", arrow: "#5a3d2b", gold: "#8a5a12"
    }
  };
  function scene() { return SCENES[document.documentElement.dataset.theme === "light" ? "light" : "dark"]; }

  var W = 0, H = 0, P = 3, MARGIN = 70, groundY = 0;
  var skyline = [], stars = [], clouds = [], portals = [];
  goldEl.textContent = gold;

  var hero = { x: 70, t: 0, face: 1, cd: 0, atk: 0, moving: false };
  var pet = { x: 40, t: 0, hop: 0, cd: 1 };
  var sparks = [], sparkT = 0;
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
    ctx.imageSmoothingEnabled = true;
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
    clouds = [];
    for (var c = 0; c < Math.max(3, W / 220); c++) clouds.push({ x: rnd() * W, y: 6 + rnd() * (groundY - 70), w: 3 + Math.floor(rnd() * 4), v: 4 + rnd() * 6 });

    var ms = maxScroll();
    portals = visibleSections().map(function (el) {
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
    floaters.push({ x: x, y: y, t: 0, text: "+" + n });
    setGold(gold + n);
  }

  function hurt(en, dmg) {
    if (en.dead) return;
    en.hp -= dmg;
    en.flash = 0.12;
    if (en.hp <= 0) { en.dead = 0.001; addGold(5, en.x, groundY - 46); }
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
      hero.t += dt * (speed > 300 ? 14 : 9);
    }
    hero.atk = Math.max(0, hero.atk - dt * 4);

    var idx = 0;
    var pr = progress();
    portals.forEach(function (pt, i) { if (pr + 0.002 >= pt.p) idx = i; });
    if (idx !== stageIdx) {
      stageIdx = idx;
      stageLabel.textContent = "1-" + (idx + 1);
      stageName.textContent = portals[idx] ? STAGES[lang][portals[idx].id] : "";
      renderPortals();
      var id = portals[idx] && portals[idx].id;
      if (CHEST && id && visited.indexOf(id) < 0) {
        visited.push(id);
        store.set("visited", JSON.stringify(visited));
        addGold(CHEST, hero.x, groundY - 64);
        toast(UI[lang].chest + " +" + CHEST, STAGES[lang][id] || "");
      }
    }

    var skin = SKINS[currentSkin()];
    if (skin.sparkle && !reduced) {
      sparkT -= dt;
      if (sparkT <= 0) {
        sparkT = hero.moving ? 0.03 : 0.12;
        sparks.push({ x: hero.x + (Math.random() - 0.5) * 20, y: groundY - Math.random() * hh(), t: 0 });
      }
    }
    sparks.forEach(function (s) { s.t += dt; s.y -= dt * 14; });
    sparks = sparks.filter(function (s) { return s.t < 0.8; });

    if (unlocked("pet")) {
      var px = hero.x - hero.face * 30;
      pet.x += (px - pet.x) * Math.min(1, dt * 5);
      pet.t += dt;
      pet.hop = Math.max(0, pet.hop - dt * 3);
      pet.cd -= dt;
      if (pet.cd <= 0 && !reduced) {
        for (var k = 0; k < enemies.length; k++) {
          if (!enemies[k].dead && Math.abs(enemies[k].x - pet.x) < 42) {
            hurt(enemies[k], 1);
            pet.hop = 1;
            pet.cd = 1.1;
            break;
          }
        }
      }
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
      if (Math.abs(d) > 26) { en.x += Math.sign(d) * 22 * dt; en.t += dt * 6; }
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
        hero.atk = 1;
        hero.face = best.x > hero.x ? 1 : -1;
        var shot = { x: hero.x + hero.face * 12, v: hero.face * 420, target: best, dy: 0, kind: skin.weapon };
        arrows.push(shot);
        if (unlocked("double")) arrows.push({ x: shot.x - hero.face * 18, v: shot.v, target: best, dy: -7, kind: skin.weapon });
      }
    }

    arrows.forEach(function (a) {
      a.x += a.v * dt;
      var en = a.target;
      if (!en.dead && Math.abs(a.x - en.x) < 10) { a.hit = true; hurt(en, 1); }
      if (a.x < 0 || a.x > W || en.dead) a.hit = true;
    });
    arrows = arrows.filter(function (a) { return !a.hit; });

    floaters.forEach(function (f) { f.t += dt; });
    floaters = floaters.filter(function (f) { return f.t < 1; });
  }

  function hh() { return P * 14; }

  var clock = 0;
  function draw() {
    ctx.clearRect(0, 0, W, H);
    var C = scene();
    ctx.fillStyle = C.sky; ctx.fillRect(0, 0, W, H);

    if (C.star) {
      stars.forEach(function (s) {
        ctx.globalAlpha = 0.25 + 0.35 * Math.abs(Math.sin(clock * 0.6 + s.a * 6));
        ctx.fillStyle = C.star;
        ctx.beginPath(); ctx.arc(s.x, s.y, 0.9, 0, Math.PI * 2); ctx.fill();
      });
      ctx.globalAlpha = 1;
    } else {
      ctx.fillStyle = C.cloud;
      ctx.globalAlpha = 0.85;
      clouds.forEach(function (c) {
        var cw = c.w * 8, x = ((c.x + clock * c.v) % (W + cw)) - cw;
        ctx.beginPath();
        ctx.ellipse(x + cw * 0.5, c.y + 6, cw * 0.5, 5, 0, 0, Math.PI * 2);
        ctx.ellipse(x + cw * 0.38, c.y + 1, cw * 0.24, 6, 0, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1;
    }

    skyline.forEach(function (b) {
      ctx.fillStyle = b.layer ? C.backRow : C.frontRow;
      ctx.fillRect(b.x, groundY - b.h, b.w, b.h);
      if (!b.layer && b.lit > 0.55) {
        ctx.fillStyle = C.lit;
        for (var wy = groundY - b.h + 6; wy < groundY - 6; wy += 9) ctx.fillRect(b.x + 4, wy, 2, 3);
      }
    });

    ctx.fillStyle = "#e0a13a"; ctx.fillRect(0, groundY, W, H - groundY);
    ctx.fillStyle = "#f2c14e"; ctx.fillRect(0, groundY, W, 2);
    ctx.fillStyle = "#c9812c";
    for (var gx = (clock * 6) % 24 - 24; gx < W; gx += 24) ctx.fillRect(gx, groundY + 7, 10, 2);

    portals.forEach(function (pt, i) {
      var x = pt.x, h = 11 * P, w = 7 * P;
      var here = i === stageIdx;
      ctx.lineWidth = P;
      ctx.strokeStyle = here ? "#f2c14e" : C.portal;
      ctx.globalAlpha = 0.45 + 0.25 * Math.sin(clock * 3 + i);
      ctx.fillStyle = here ? "#f7d774" : C.portalFill;
      ctx.beginPath();
      ctx.moveTo(x - w / 2, groundY);
      ctx.lineTo(x - w / 2, groundY - h + w / 2);
      ctx.arc(x, groundY - h + w / 2, w / 2, Math.PI, 0);
      ctx.lineTo(x + w / 2, groundY);
      ctx.fill();
      ctx.globalAlpha = 1;
      ctx.stroke();
    });

    var gk = (P * 11) / 100;
    enemies.forEach(function (en) {
      ctx.save();
      ctx.globalAlpha = en.dead ? Math.max(0, 1 - en.dead * 2) : 1;
      ctx.translate(en.x, groundY + (en.dead ? en.dead * 20 : 0));
      ctx.scale((hero.x > en.x ? 1 : -1) * gk, gk);
      drawGoblin(ctx, { walk: en.t, attack: 0 });
      if (en.flash > 0) {
        ctx.fillStyle = "rgba(255,255,255,.65)";
        ctx.beginPath(); ctx.ellipse(0, -46, 30, 32, 0, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
      if (!en.dead) {
        var top = groundY - 88 * gk - 6;
        ctx.fillStyle = "rgba(20,10,20,.7)"; ctx.fillRect(en.x - 12, top, 24, 4);
        ctx.fillStyle = "#e0663a"; ctx.fillRect(en.x - 12, top, 8 * en.hp, 4);
      }
    });

    if (unlocked("pet")) {
      var pk = (P * 5.5) / 46;
      ctx.save();
      ctx.translate(pet.x, groundY - pet.hop * 10);
      ctx.scale(hero.face * pk, pk);
      drawSlime(ctx, { t: pet.t });
      ctx.restore();
    }

    sparks.forEach(function (s) {
      var r = 2.6 * (1 - s.t);
      ctx.globalAlpha = 1 - s.t;
      ctx.fillStyle = "#ffe8a3";
      ctx.beginPath();
      ctx.moveTo(s.x, s.y - r * 2); ctx.lineTo(s.x + r * 0.5, s.y - r * 0.5); ctx.lineTo(s.x + r * 2, s.y);
      ctx.lineTo(s.x + r * 0.5, s.y + r * 0.5); ctx.lineTo(s.x, s.y + r * 2); ctx.lineTo(s.x - r * 0.5, s.y + r * 0.5);
      ctx.lineTo(s.x - r * 2, s.y); ctx.lineTo(s.x - r * 0.5, s.y - r * 0.5);
      ctx.closePath(); ctx.fill();
    });
    ctx.globalAlpha = 1;

    var k = hh() / 100;
    var bob = hero.moving ? 0 : Math.sin(clock * 2.5) * 0.8;
    ctx.save();
    ctx.translate(hero.x, groundY + bob);
    ctx.scale(hero.face * k, k);
    drawHero(ctx, { skin: currentSkin(), hat: hatOn(), walk: hero.moving ? hero.t : 0, attack: hero.atk });
    ctx.restore();

    arrows.forEach(function (a) {
      var y = groundY - hh() * 0.45 + a.dy;
      var dir = a.v > 0 ? 1 : -1;
      if (a.kind === "staff") {
        ctx.fillStyle = "#5ee4ff";
        ctx.beginPath(); ctx.arc(a.x, y, 3.2, 0, Math.PI * 2); ctx.fill();
      } else if (a.kind === "sword") {
        ctx.strokeStyle = "#e6ecf5"; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(a.x - dir * 6, y, 7, -1, 1); ctx.stroke();
      } else {
        ctx.strokeStyle = C.arrow; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(a.x - dir * 9, y); ctx.lineTo(a.x + dir * 6, y); ctx.stroke();
        ctx.fillStyle = C.arrow;
        ctx.beginPath(); ctx.moveTo(a.x + dir * 9, y); ctx.lineTo(a.x + dir * 4, y - 3); ctx.lineTo(a.x + dir * 4, y + 3); ctx.closePath(); ctx.fill();
      }
    });

    ctx.font = "700 13px 'Space Grotesk', Inter, sans-serif";
    ctx.textAlign = "center";
    floaters.forEach(function (f) {
      ctx.globalAlpha = 1 - f.t;
      ctx.fillStyle = C.gold;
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
  renderNext();
  drawPortrait();
  applySecret();
  hero.x = toX(progress());
  requestAnimationFrame(loop);
})();
