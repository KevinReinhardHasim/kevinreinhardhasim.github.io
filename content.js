/*
  ============================================================
   ISI WEBSITE — ubah data Anda di file ini saja
  ============================================================
  Semua teks, angka, dan tautan di website profesional (dan data diri
  di website game dev) diambil dari file ini.
  kalau mau jalankan click ctrl+shift+b yah.
  Cara mengubah:
    1. Ganti teks di antara tanda kutip "...". Jangan hapus tanda kutip
       atau koma di akhir baris.
    2. Teks yang punya { en: "...", id: "..." } punya dua versi:
       en = bahasa Inggris, id = bahasa Indonesia. Ubah keduanya.
    3. Simpan, lalu buka ulang website untuk melihat hasilnya.

  Contoh: IPK naik menjadi 3.45  ->  gpa: "3.45",
  Contoh: sembunyikan tombol CV   ->  cv: "",
  Contoh: tampilkan inisial saja  ->  photo: "",
*/

window.SITE = {

  // ---------- Data diri ----------
  profile: {
    name: "Kevin Reinhard Hasim",
    initials: "KH",
    photo: "assets/profile.jpg",
    cv: "cv/Kevin_Reinhard_Hasim_CV.pdf",
    email: "kevinhasim123@gmail.com",
    github: "https://github.com/KevinReinhardHasim",
    linkedin: "https://www.linkedin.com/in/kevinreinhardmhasim/",
    itch: "https://kevinreinhardhasim.itch.io",
    instagram: "https://www.instagram.com/kevinreinhard16/",
    headline: {
      en: "Full-Stack Developer · Game Programmer",
      id: "Full-Stack Developer · Game Programmer"
    },
    summary: {
      en: "Informatics Engineering student at Universitas Tarumanagara with a six-month full-stack internship behind me. I build web applications end to end, from databases and REST APIs to the interface, and I program games in Unity and C#.",
      id: "Mahasiswa Teknik Informatika Universitas Tarumanagara dengan pengalaman magang full-stack selama enam bulan. Saya membangun aplikasi web dari ujung ke ujung, mulai dari database dan REST API hingga antarmuka, serta memprogram game dengan Unity dan C#."
    },
    // Dipakai di lembar karakter website game dev
    studentLine: { en: "Final-year Informatics Engineering student", id: "Mahasiswa Teknik Informatika tingkat akhir" },
    university: "Universitas Tarumanagara",
    status: { en: "Open to work", id: "Siap bekerja" }
  },

  // ---------- Pengalaman kerja ----------
  experience: [
    {
      period: { en: "Jan 2026 – Jun 2026", id: "Jan 2026 – Jun 2026" },
      role: { en: "Full-Stack Developer Intern", id: "Full-Stack Developer Intern" },
      org: "PT Tiga Daya Digital",
      points: [
        { en: "Built sub-menu features for the PROHACE enterprise application across web and mobile.",
          id: "Membangun fitur sub-menu untuk aplikasi enterprise PROHACE di web dan mobile." },
        { en: "Implemented the Team Monitor modules (attendance, leave, sick permits, business visits) with ReactJS and Java Quarkus.",
          id: "Mengimplementasikan modul Team Monitor (absensi, cuti, izin sakit, kunjungan bisnis) dengan ReactJS dan Java Quarkus." },
        { en: "Designed PostgreSQL schemas and integrated REST APIs, tested with Postman and DBeaver.",
          id: "Merancang skema PostgreSQL dan mengintegrasikan REST API, diuji dengan Postman dan DBeaver." }
      ],
      tags: ["React", "Java Quarkus", "PostgreSQL", "REST API", "Postman"]
    }
  ],

  // ---------- Organisasi ----------
  organizations: [
    {
      period: { en: "2024 – present", id: "2024 – sekarang" },
      role: { en: "Member / Coordinator / Core", id: "Anggota / Koordinator / Inti" },
      org: "Tarumanagara English Club (TEC)",
      points: [
        { en: "Managed inventory, membership databases, and technical support.",
          id: "Mengelola inventaris, database keanggotaan, dan dukungan teknis." },
        { en: "Coordinated logistics and documentation for the Gathering Camp, Social Act, and National English Competition.",
          id: "Mengoordinasikan logistik dan dokumentasi Gathering Camp, Social Act, dan National English Competition." }
      ]
    },
    {
      period: { en: "2024 – 2026", id: "2024 – 2026" },
      role: { en: "Member / Coordinator / Core", id: "Anggota / Koordinator / Inti" },
      org: "Student Representative Council (DPM)",
      points: [
        { en: "Led fundraising for Social Act programs such as Aksagi with transparent financial management.",
          id: "Memimpin penggalangan dana program Social Act seperti Aksagi dengan pengelolaan keuangan yang transparan." },
        { en: "Served as secretary for the FTI Open House.",
          id: "Menjadi sekretaris FTI Open House." }
      ]
    }
  ],

  // ---------- Proyek unggulan (Mini Bar Heroes) ----------
  featured: {
    image: "assets/mbh-portal-flat.jpg",
    imageAlt: "Mini Bar Heroes: hero and portal windows open above the arena strip",
    tag: { en: "Thesis · Game", id: "Skripsi · Game" },
    title: "Mini Bar Heroes",
    text: {
      en: "An idle auto-battler set in colonial Batavia that runs as a transparent, always-on-top strip above the Windows taskbar. Sultan Agung, Sultan Ageng, and Kapitan Jonker keep fighting through three acts while you work.",
      id: "Game idle auto-battler berlatar Batavia masa kolonial yang berjalan sebagai pita transparan dan selalu di atas, tepat di atas taskbar Windows. Sultan Agung, Sultan Ageng, dan Kapitan Jonker terus bertarung melewati tiga babak selagi Anda bekerja."
    },
    points: [
      { en: "Per-pixel transparency and click-through using the Win32 and DWM APIs; the arena sky is fully transparent, so the desktop shows through",
        id: "Transparansi dan klik tembus per piksel menggunakan Win32 API dan DWM; langit arena tembus sepenuhnya sehingga desktop tetap terlihat" },
      { en: "Three acts of ten stages, five rarity tiers, Batu Magis gems, Treasure Chests, and a Cube for combining gear, with every balance constant traced to a table in the thesis",
        id: "Tiga babak berisi sepuluh tahap, lima tingkat kelangkaan, Batu Magis, Peti Harta, dan Kubus untuk menggabungkan perlengkapan; setiap konstanta balance merujuk ke tabel di skripsi" },
      { en: "An in-game Encyclopedia of gems, heroes, and acts, and a game opacity setting from 20 to 100 percent",
        id: "Ensiklopedia dalam game untuk Batu Magis, pahlawan, dan babak, serta pengaturan ketebalan game dari 20 sampai 100 persen" },
      { en: "About 19,900 lines of C# in five layers, checked by a headless validator",
        id: "Sekitar 19.900 baris C# dalam lima lapisan, diperiksa validator tanpa membuka editor" }
    ],
    tags: ["C#", "Unity 6", "Win32 API", "Game design"],
    link: "gamedev/#featured",
    linkText: { en: "Watch the trailer and case study →", id: "Tonton trailer dan studi kasus →" },
    note: { en: "Thesis defended · game art by Kevin Tanudjaja", id: "Skripsi sudah disidangkan · aset visual oleh Kevin Tanudjaja" }
  },

  // ---------- Proyek lain ----------
  projects: [
    {
      tag: { en: "Game · Browser", id: "Game · Browser" },
      title: "Tetr1s",
      text: {
        en: "Block-stacking game with three modes: the board flips upside down every 7 pieces, a 30-floor Dungeon where line clears fight ten 3D monsters across three tiers, and two-player Versus on one keyboard. Boards, monsters, and rooms are drawn in 3D with Three.js, with a 2D fallback. Plays in the browser on laptops and phones.",
        id: "Game susun balok dengan tiga mode: papan terbalik setiap 7 balok, Dungeon 30 lantai tempat menghapus baris berarti menyerang sepuluh monster 3D dalam tiga tingkat, dan Versus dua pemain di satu keyboard. Papan, monster, dan ruangannya digambar 3D dengan Three.js, dengan cadangan 2D. Bisa dimainkan di browser laptop maupun HP."
      },
      tags: ["JavaScript", "Three.js", "Canvas", "Web Audio"],
      link: "https://github.com/KevinReinhardHasim/tetr1s",
      play: "https://kevinreinhardhasim.github.io/tetr1s/"
    },
    {
      tag: { en: "Game · Browser 3D", id: "Game · Browser 3D" },
      title: "Catur Kolosal",
      text: {
        en: "3D chess in the browser where the pieces are giant stone warrior statues that really fight when they capture, with cinematic cameras and pieces that shatter. Local two-player, a bot with five levels on a hand-written alpha-beta engine, 24 mate puzzles, a 10-lesson tutorial, game history, and an Elo rating against the bot. Every model, texture, and sound is generated in code.",
        id: "Game catur 3D di browser dengan bidak berupa patung prajurit batu raksasa yang benar-benar bertarung saat memakan lawan, lengkap dengan kamera sinematik dan bidak yang hancur berkeping-keping. Ada mode dua pemain, bot 5 level dengan mesin alpha-beta buatan sendiri, 24 teka-teki skakmat, tutorial 10 pelajaran, riwayat partai, dan rating Elo melawan bot. Semua model, tekstur, dan suara dibuat oleh kode."
      },
      tags: ["JavaScript", "Three.js", "Web Workers", "Web Audio"],
      link: "https://github.com/KevinReinhardHasim/catur-kolosal",
      play: "https://kevinreinhardhasim.github.io/catur-kolosal/"
    },
    {
      tag: { en: "Full-stack", id: "Full-stack" },
      title: "ChefTrack",
      text: {
        en: "Restaurant management system with menu and order handling, a waiting-order queue, and an admin dashboard with sales data. Image uploads go to Cloudinary; the stack ships as a Docker image deployable to Render.",
        id: "Sistem manajemen restoran dengan pengelolaan menu dan pesanan, antrean pesanan, serta dashboard admin berisi data penjualan. Gambar diunggah ke Cloudinary, dan seluruh stack dikemas sebagai image Docker yang bisa di-deploy ke Render."
      },
      tags: ["PHP", "PostgreSQL", "JavaScript", "Docker"],
      link: "https://github.com/KevinReinhardHasim/ChefTrack"
    },
    {
      tag: { en: "Backend", id: "Backend" },
      title: "Express + MongoDB REST API",
      text: {
        en: "REST API with authentication and transactions, structured as route, controller, service, repository, and validator layers, with migrations, ESLint, and Prettier.",
        id: "REST API dengan autentikasi dan transaksi, disusun berlapis: route, controller, service, repository, dan validator, lengkap dengan migrasi, ESLint, dan Prettier."
      },
      tags: ["Node.js", "Express", "MongoDB"],
      link: "https://github.com/KevinReinhardHasim/node-express-mongodb-example"
    },
    {
      tag: { en: "Mobile", id: "Mobile" },
      title: { en: "Quiz app", id: "Aplikasi kuis" },
      text: {
        en: "Cross-platform quiz application built with Flutter for Android and desktop from a single Dart codebase.",
        id: "Aplikasi kuis lintas platform yang dibuat dengan Flutter untuk Android dan desktop dari satu basis kode Dart."
      },
      tags: ["Flutter", "Dart"],
      link: "https://github.com/KevinReinhardHasim/quizmoprog"
    }
  ],

  // ---------- Keahlian ----------
  skills: [
    { group: { en: "Languages", id: "Bahasa pemrograman" },
      items: ["C#", "Java", "JavaScript", "Python", "PHP", "Dart", "C++", "SQL", "HTML / CSS"] },
    { group: { en: "Frameworks and engines", id: "Framework dan engine" },
      items: ["React", "Java Quarkus", "Unity 6", "Three.js", "Node.js", "Express", "Flutter"] },
    { group: { en: "Data and DevOps", id: "Data dan DevOps" },
      items: ["PostgreSQL", "MySQL", "MongoDB", "Docker", "Render"] },
    { group: { en: "Tools", id: "Perangkat" },
      items: ["Git", "GitHub", "Postman", "DBeaver", "VS Code"] }
  ],

  // ---------- Bahasa yang dikuasai ----------
  languages: [
    // bar = panjang bar di website game dev 2D (0 sampai 100)
    { name: { en: "Indonesian", id: "Indonesia" }, level: { en: "Native", id: "Bahasa ibu" }, bar: 100 },
    { name: { en: "English", id: "Inggris" }, level: { en: "Intermediate", id: "Menengah" }, bar: 60 },
    { name: { en: "German", id: "Jerman" }, level: { en: "Intermediate (B1)", id: "Menengah (B1)" }, bar: 55 }
  ],

  // ---------- Pendidikan ----------
  education: [
    {
      period: { en: "2023 – 2027 (expected)", id: "2023 – 2027 (perkiraan lulus)" },
      school: "Universitas Tarumanagara",
      degree: { en: "Bachelor of Informatics Engineering (S1 Teknik Informatika)", id: "S1 Teknik Informatika" },
      gpa: "3.3",
      gpaNote: { en: "current, not final", id: "sementara, belum final" },
      note: {
        en: "Thesis (defended): Mini Bar Heroes, an idle game that runs as a desktop overlay, built in Unity.",
        id: "Skripsi (sudah disidangkan): Mini Bar Heroes, game idle yang berjalan sebagai overlay desktop, dibuat dengan Unity."
      }
    }
  ],

  // ---------- Statistik (stasiun "Statistik pemain" di dunia 3D) ----------
  stats: [
    { value: 19900, suffix: "", label: { en: "lines of C# in Mini Bar Heroes", id: "baris C# di Mini Bar Heroes" } },
    { value: 6, suffix: "", label: { en: "months of full-stack internship", id: "bulan magang full-stack" } },
    { value: 6, suffix: "", label: { en: "shipped projects", id: "proyek selesai" } },
    { value: 3, suffix: "", label: { en: "spoken languages", id: "bahasa dikuasai" } }
  ],

  // ---------- Jalan waktu (stasiun "Perjalanan" di dunia 3D) ----------
  timeline: [
    { year: "2023", text: { en: "Started Informatics Engineering at UNTAR", id: "Mulai kuliah Teknik Informatika di UNTAR" } },
    { year: "2024", text: { en: "Joined TEC and DPM", id: "Bergabung dengan TEC dan DPM" } },
    { year: "2026", text: { en: "Full-stack internship at PT Tiga Daya Digital", id: "Magang full-stack di PT Tiga Daya Digital" } },
    { year: "2026", text: { en: "Thesis defended: Mini Bar Heroes", id: "Sidang skripsi: Mini Bar Heroes" } },
    { year: "2027", text: { en: "Graduation (expected)", id: "Lulus (perkiraan)" } }
  ],

  // ---------- Perks di website game dev 2D ----------
  // gold = jumlah gold yang dibutuhkan. type: hat, double, pet, skin, secret.
  perks: [
    { id: "hat", gold: 50, type: "hat", name: { en: "Adventurer's hat", id: "Topi Petualang" }, text: { en: "Your hero wears a hat. Toggle it any time.", id: "Hero memakai topi. Bisa dilepas kapan saja." } },
    { id: "double", gold: 150, type: "double", name: { en: "Double shot", id: "Panah Ganda" }, text: { en: "Two arrows per shot, so goblins fall faster.", id: "Dua panah sekali tembak, goblin kalah lebih cepat." } },
    { id: "knight", gold: 250, type: "skin", name: { en: "Knight skin", id: "Skin Kesatria" }, text: { en: "Armour and a shield, like the Kesatria class.", id: "Zirah dan perisai, seperti kelas Kesatria." } },
    { id: "pet", gold: 300, type: "pet", name: { en: "Slime pet", id: "Pet Slime" }, text: { en: "A small friend that follows you and bites goblins.", id: "Teman kecil yang mengikuti hero dan menggigit goblin." } },
    { id: "mage", gold: 450, type: "skin", name: { en: "Sorcerer skin", id: "Skin Penyihir" }, text: { en: "Robe and pointed hat, like the Penyihir class.", id: "Jubah dan topi runcing, seperti kelas Penyihir." } },
    { id: "gold", gold: 600, type: "skin", name: { en: "Golden armour", id: "Zirah Emas" }, text: { en: "A golden skin that leaves a sparkle trail.", id: "Skin emas yang meninggalkan jejak kilau." } },
    { id: "secret", gold: 1000, type: "secret", name: { en: "Secret notes", id: "Catatan Rahasia" }, text: { en: "Unlocks a hidden section: behind the scenes of Mini Bar Heroes.", id: "Membuka bagian tersembunyi: cerita di balik layar Mini Bar Heroes." } }
  ],
  explorerChest: 20,   // gold dari Peti Penjelajah per bagian yang pertama kali dibuka

  // ---------- Catatan Rahasia (terbuka di 1000 gold) ----------
  secretNotes: [
    { title: { en: "The window that stayed black", id: "Jendela yang tetap hitam" },
      text: { en: "For weeks the \"transparent\" window was solid black. Direct3D 12 ignores the alpha channel, and HDR cameras drop it too. Switching to Direct3D 11 and turning HDR off finally let the desktop show through.",
              id: "Berminggu-minggu jendela \"transparan\" tetap hitam pekat. Direct3D 12 mengabaikan kanal alfa, dan kamera HDR juga membuangnya. Setelah beralih ke Direct3D 11 dan mematikan HDR, desktop akhirnya terlihat tembus." } },
    { title: { en: "Clicks decided one pixel at a time", id: "Klik diputuskan per piksel" },
      text: { en: "Every other frame the game reads the single pixel under the cursor. If it is almost transparent, the click goes straight through to the app behind.",
              id: "Setiap dua frame, game membaca satu piksel di bawah kursor. Jika hampir transparan, klik langsung diteruskan ke aplikasi di belakangnya." } },
    { title: { en: "The 125% trap", id: "Jebakan skala 125%" },
      text: { en: "At 125% display scaling every window coordinate was off. Test scripts now declare themselves DPI-aware before measuring anything.",
              id: "Pada skala tampilan 125%, semua koordinat jendela meleset. Sekarang skrip pengujian menyatakan dirinya DPI-aware sebelum mengukur apa pun." } },
    { title: { en: "Zero English words", id: "Nol kata bahasa Inggris" },
      text: { en: "A validator scans the whole interface and fails the build if a single English word appears on screen.",
              id: "Sebuah validator memeriksa seluruh antarmuka dan menggagalkan build jika ada satu saja kata bahasa Inggris di layar." } },
    { title: { en: "The secret boss", id: "Bos rahasia" },
      text: { en: "On the hardest difficulty of the third act, a rare seal stone can drop. It opens a hidden portal to Mr Rius, a boss made as a tribute to my thesis advisor. Beat him once and the whole interface unlocks a green GameDev theme.",
              id: "Di tingkat kesulitan tersulit pada babak ketiga, sebuah batu segel langka bisa jatuh. Batu itu membuka portal tersembunyi menuju Mr Rius, bos yang dibuat sebagai penghormatan untuk dosen pembimbing skripsi saya. Kalahkan dia sekali, dan seluruh tampilan mendapat tema hijau GameDev." } },
    { title: { en: "The blue sky that was never painted", id: "Langit biru yang tidak pernah digambar" },
      text: { en: "Players saw a faint blue band above the arena. It was the camera's leftover clear colour: Windows adds the colour of fully transparent pixels to whatever is behind the window. Clearing to transparent black made the sky disappear.",
              id: "Pemain melihat pita biru samar di atas arena. Ternyata itu sisa warna latar kamera: Windows menambahkan warna piksel yang tembus penuh ke apa pun di belakang jendela. Setelah kamera dikosongkan dengan hitam transparan, langitnya hilang." } }
  ],

  // ---------- Label dan judul bagian ----------
  labels: {
    nav: {
      experience: { en: "Experience", id: "Pengalaman" },
      projects: { en: "Projects", id: "Proyek" },
      skills: { en: "Skills", id: "Keahlian" },
      education: { en: "Education", id: "Pendidikan" },
      contact: { en: "Contact", id: "Kontak" },
      pro: { en: "Professional", id: "Profesional" },
      gamedevShort: { en: "Game Dev", id: "Game Dev" }
    },
    contactMe: { en: "Contact me", id: "Hubungi saya" },
    downloadCv: { en: "Download CV", id: "Unduh CV" },
    viewProjects: { en: "View projects", id: "Lihat proyek" },
    experienceTitle: { en: "Experience", id: "Pengalaman" },
    workTitle: { en: "Work", id: "Pekerjaan" },
    orgTitle: { en: "Organizations", id: "Organisasi" },
    projectsTitle: { en: "Selected projects", id: "Proyek pilihan" },
    projectsSub: { en: "Web, backend, mobile, and game projects from coursework and my thesis.", id: "Proyek web, backend, mobile, dan game dari perkuliahan dan skripsi saya." },
    viewCode: { en: "View code →", id: "Lihat kode →" },
    play: { en: "Play in browser →", id: "Mainkan di browser →" },
    skillsTitle: { en: "Skills", id: "Keahlian" },
    skillsSub: { en: "Technologies I have used in real projects and at work.", id: "Teknologi yang sudah saya pakai di proyek nyata dan di tempat kerja." },
    languagesTitle: { en: "Spoken languages", id: "Bahasa" },
    educationTitle: { en: "Education", id: "Pendidikan" },
    gpa: { en: "GPA", id: "IPK" },
    bannerTitle: { en: "Looking for my game development work?", id: "Ingin melihat karya game development saya?" },
    bannerText: { en: "A separate, more playful portfolio with the full Mini Bar Heroes case study, engineering notes, and screenshots.", id: "Portofolio terpisah yang lebih santai, berisi studi kasus lengkap Mini Bar Heroes, catatan teknis, dan screenshot." },
    bannerCta: { en: "Open game dev portfolio ↗", id: "Buka portofolio game dev ↗" },
    contactTitle: { en: "Let's work together", id: "Mari bekerja sama" },
    contactSub: { en: "Open to full-stack developer and game programmer roles.", id: "Terbuka untuk posisi full-stack developer dan game programmer." },
    emailMe: { en: "Email me", id: "Kirim email" },
    footerGamedev: { en: "Game dev portfolio", id: "Portofolio game dev" },
    skip: { en: "Skip to projects", id: "Lewati ke proyek" },
    themeToDark: { en: "Switch to dark theme", id: "Ganti ke tema gelap" },
    themeToLight: { en: "Switch to light theme", id: "Ganti ke tema terang" }
  }
};
