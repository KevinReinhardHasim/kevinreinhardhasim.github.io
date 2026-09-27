(function () {
  "use strict";

  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };

  var ID = {
    "skip": "Lewati ke proyek",
    "nav.projects": "Proyek",
    "nav.skills": "Keahlian",
    "nav.education": "Pendidikan",
    "nav.contact": "Kontak",
    "nav.gamedev": "Portofolio game dev ↗",
    "hero.kicker": "Full-Stack Developer · Game Programmer",
    "hero.summary": "Mahasiswa Teknik Informatika Universitas Tarumanagara. Saya membangun aplikasi web dari ujung ke ujung, mulai dari database dan REST API hingga antarmuka, serta memprogram game dengan Unity dan C#.",
    "hero.contact": "Hubungi saya",
    "hero.cv": "Unduh CV",
    "hero.projects": "Lihat proyek",
    "proj.title": "Proyek pilihan",
    "proj.sub": "Proyek web, backend, mobile, dan game dari perkuliahan dan skripsi saya.",
    "p0.tag": "Skripsi · Game",
    "p0.b1": "Game idle auto-battler yang berjalan sebagai pita transparan dan selalu di atas, tepat di atas taskbar Windows, sehingga para hero terus bertarung selagi Anda bekerja.",
    "p0.l1": "Transparansi dan klik tembus per piksel menggunakan Win32 API dan DWM",
    "p0.l2": "Balance berbasis data: setiap konstanta merujuk ke tabel di dokumen skripsi",
    "p0.l3": "Sekitar 13.500 baris C# dalam lima lapisan, diperiksa validator tanpa membuka editor",
    "p0.case": "Baca studi kasus →",
    "p0.private": "Kode sumber privat sampai sidang skripsi",
    "p1.tag": "Full-stack",
    "p1.b": "Sistem manajemen restoran dengan pengelolaan menu dan pesanan, antrean pesanan, serta dashboard admin berisi data penjualan. Gambar diunggah ke Cloudinary, dan seluruh stack dikemas sebagai image Docker yang bisa di-deploy ke Render.",
    "p2.tag": "Backend",
    "p2.b": "REST API dengan autentikasi dan transaksi, disusun berlapis: route, controller, service, repository, dan validator, lengkap dengan migrasi, ESLint, dan Prettier.",
    "p3.tag": "Mobile",
    "p3.t": "Aplikasi kuis",
    "p3.b": "Aplikasi kuis lintas platform yang dibuat dengan Flutter untuk Android dan desktop dari satu basis kode Dart.",
    "code": "Lihat kode →",
    "skills.title": "Keahlian",
    "skills.sub": "Teknologi yang sudah saya pakai di proyek nyata.",
    "skills.lang": "Bahasa pemrograman",
    "skills.fw": "Framework dan engine",
    "skills.data": "Data dan DevOps",
    "skills.tools": "Perangkat",
    "edu.title": "Pendidikan",
    "edu.years": "2023 – 2027 (perkiraan lulus)",
    "edu.degree": "S1 Teknik Informatika",
    "edu.thesis": "Skripsi: Mini Bar Heroes, game idle yang berjalan sebagai overlay desktop, dibuat dengan Unity.",
    "banner.title": "Ingin melihat karya game development saya?",
    "banner.b": "Portofolio terpisah yang lebih santai, berisi studi kasus lengkap Mini Bar Heroes, catatan teknis, dan screenshot.",
    "banner.cta": "Buka portofolio game dev ↗",
    "contact.title": "Mari bekerja sama",
    "contact.sub": "Terbuka untuk posisi full-stack developer dan game programmer.",
    "contact.email": "Kirim email",
    "foot.gd": "Portofolio game dev"
  };

  var EN = {};
  document.querySelectorAll("[data-i18n]").forEach(function (el) { EN[el.dataset.i18n] = el.textContent; });

  function applyLang(lang) {
    document.documentElement.lang = lang;
    var dict = lang === "id" ? ID : EN;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var v = dict[el.dataset.i18n];
      if (v != null) el.textContent = v;
    });
    store.set("lang", lang);
  }

  document.getElementById("langToggle").addEventListener("click", function () {
    applyLang(document.documentElement.lang === "id" ? "en" : "id");
  });

  applyLang(store.get("lang") === "id" ? "id" : "en");
})();
