import * as THREE from "three";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { VRButton } from "three/addons/webxr/VRButton.js";

const SITE = window.SITE;
const P = SITE.profile;

/* ---------- Language ---------- */

const TEXT = {
  en: {
    loading: "Loading 3D world…", pro: "Professional", to2d: "Full 2D version",
    "s0.eyebrow": "Player 1 · Game programmer", "s0.hi": "Hi, I'm",
    "s0.lead": "I build games that live somewhere unexpected — like the strip of desktop right above your taskbar — and the web apps around them.",
    "s0.cta": "Enter the world",
    "s0.hint": "Scroll to fly through the portals. Move your mouse to look around.",
    "s1.eyebrow": "Player stats", "s1.title": "Level so far", "s1.lead": "The numbers behind the portfolio, counted up in the hologram.",
    "s2.eyebrow": "Portal 1 · Thesis project", "s2.more": "Full case study →",
    "s3.eyebrow": "How it plays", "s3.title": "A game on your taskbar",
    "s3.lead": "The heroes fight on a thin strip right above the Windows taskbar. Everything inside the dashed frame is transparent, so you keep working in the apps behind it.",
    "s3.hint": "Clicks on empty space pass straight through to your desktop.",
    "s4.eyebrow": "Game systems", "s4.title": "Four systems, one cube",
    "s4.a": "Status and hero: stats, equipment, and inventory", "s4.b": "Portal: a stage map with three difficulties",
    "s4.c": "Cube: combine six items into one of higher rarity", "s4.d": "Encyclopedia: the Batu Magis collection and the stories of heroes and acts",
    "s5.eyebrow": "Portal 2 · Loadout", "s5.title": "Skills keyboard",
    "s5.lead": "Every keycap is a technology I have shipped with. Hover or tap a key.",
    "s6.eyebrow": "Journey", "s6.title": "The road so far",
    "s7.eyebrow": "Portal 3 · Side quests", "s7.title": "Projects", "s7.lead": "Click a floating panel to open its code.",
    "s8.eyebrow": "Mini arena", "s8.title": "Your turn: click the goblins",
    "s8.lead": "Each goblin is worth 5 gold. Your gold carries over to the 2D version, where it unlocks perks and skins.",
    "s8.gold": "Gold", "s8.spend": "Spend it in the 2D version →",
    "s9.eyebrow": "Final portal · Party invite", "s9.title": "Recruit me into your party",
    "s9.lead": "Open to full-stack developer and game programmer roles.",
    keyHint: "Hover a key to see it here.", nextPerk: "Next perk: ", allPerks: "All perks unlocked"
  },
  id: {
    loading: "Memuat dunia 3D…", pro: "Profesional", to2d: "Versi 2D lengkap",
    "s0.eyebrow": "Pemain 1 · Game programmer", "s0.hi": "Halo, saya",
    "s0.lead": "Saya membuat game yang hidup di tempat tak terduga — seperti di atas taskbar desktop Anda — beserta aplikasi web di sekitarnya.",
    "s0.cta": "Masuki dunianya",
    "s0.hint": "Scroll untuk terbang melewati portal. Gerakkan mouse untuk melihat sekeliling.",
    "s1.eyebrow": "Statistik pemain", "s1.title": "Level sejauh ini", "s1.lead": "Angka di balik portofolio ini, dihitung naik di hologram.",
    "s2.eyebrow": "Portal 1 · Proyek skripsi", "s2.more": "Studi kasus lengkap →",
    "s3.eyebrow": "Cara bermain", "s3.title": "Game di atas taskbar",
    "s3.lead": "Para hero bertarung di pita tipis tepat di atas taskbar Windows. Semua yang ada di dalam bingkai putus-putus transparan, jadi Anda tetap bisa bekerja di aplikasi di belakangnya.",
    "s3.hint": "Klik di area kosong langsung diteruskan ke desktop Anda.",
    "s4.eyebrow": "Sistem game", "s4.title": "Empat sistem, satu kubus",
    "s4.a": "Status dan pahlawan: status, equipment, dan inventory", "s4.b": "Portal: peta stage dengan tiga tingkat kesulitan",
    "s4.c": "Kubus: gabungkan enam barang menjadi satu tingkat lebih tinggi", "s4.d": "Ensiklopedia: koleksi Batu Magis serta kisah para pahlawan dan babak",
    "s5.eyebrow": "Portal 2 · Perlengkapan", "s5.title": "Keyboard keahlian",
    "s5.lead": "Setiap tombol adalah teknologi yang sudah saya pakai. Arahkan kursor atau ketuk sebuah tombol.",
    "s6.eyebrow": "Perjalanan", "s6.title": "Jalan sejauh ini",
    "s7.eyebrow": "Portal 3 · Misi sampingan", "s7.title": "Proyek", "s7.lead": "Klik panel yang melayang untuk membuka kodenya.",
    "s8.eyebrow": "Arena mini", "s8.title": "Giliran Anda: klik goblinnya",
    "s8.lead": "Setiap goblin bernilai 5 gold. Gold Anda ikut terbawa ke versi 2D untuk membuka perk dan skin.",
    "s8.gold": "Gold", "s8.spend": "Pakai di versi 2D →",
    "s9.eyebrow": "Portal terakhir · Undangan party", "s9.title": "Rekrut saya ke party Anda",
    "s9.lead": "Terbuka untuk posisi full-stack developer dan game programmer.",
    keyHint: "Arahkan kursor ke sebuah tombol untuk melihatnya di sini.", nextPerk: "Perk berikutnya: ", allPerks: "Semua perk terbuka"
  }
};

let lang = "en";
try { lang = localStorage.getItem("lang") === "id" ? "id" : "en"; } catch (e) {}
const t = (v) => v == null ? "" : typeof v === "string" ? v : (v[lang] ?? v.en);

const GROUP_COLORS = [0x8b6cff, 0xf2c14e, 0x2fd4b0, 0x8a93b8];

function renderText() {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-t]").forEach((el) => { el.textContent = TEXT[lang][el.dataset.t] ?? el.textContent; });
  document.querySelector('[data-site="first"]').textContent = P.name.split(" ")[0];
  document.querySelector('[data-site="featured.text"]').textContent = t(SITE.featured.text);

  const pts = document.getElementById("featPoints");
  pts.textContent = "";
  SITE.featured.points.forEach((p) => { const li = document.createElement("li"); li.textContent = t(p); pts.append(li); });
  const tags = document.getElementById("featTags");
  tags.textContent = "";
  SITE.featured.tags.forEach((s) => { const sp = document.createElement("span"); sp.textContent = s; tags.append(sp); });

  const statList = document.getElementById("statList");
  statList.textContent = "";
  (SITE.stats || []).forEach((st) => {
    const li = document.createElement("li");
    li.textContent = st.value.toLocaleString(lang === "id" ? "id-ID" : "en-US") + " " + t(st.label);
    statList.append(li);
  });
  const tl = document.getElementById("timelineList");
  tl.textContent = "";
  (SITE.timeline || []).forEach((m) => {
    const li = document.createElement("li");
    const b = document.createElement("b");
    b.textContent = m.year;
    li.append(b, " " + t(m.text));
    tl.append(li);
  });

  const legend = document.getElementById("legend");
  legend.textContent = "";
  SITE.skills.forEach((g, i) => {
    const s = document.createElement("span");
    const dot = document.createElement("i");
    dot.style.background = "#" + GROUP_COLORS[i % GROUP_COLORS.length].toString(16).padStart(6, "0");
    s.append(dot, t(g.group));
    legend.append(s);
  });
  document.getElementById("keyReadout").textContent = TEXT[lang].keyHint;

  const plist = document.getElementById("plist");
  plist.textContent = "";
  SITE.projects.forEach((p) => {
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.href = p.link; a.target = "_blank"; a.rel = "noopener";
    const small = document.createElement("small");
    small.textContent = t(p.tag);
    a.append(t(p.title), small);
    li.append(a);
    plist.append(li);
  });

  const mail = document.getElementById("mail");
  mail.href = "mailto:" + P.email; mail.textContent = P.email;
  const socials = document.getElementById("socials");
  socials.textContent = "";
  [["LinkedIn", P.linkedin], ["GitHub", P.github], ["Instagram", P.instagram], ["itch.io", P.itch]].forEach(([name, url]) => {
    if (!url) return;
    const a = document.createElement("a");
    a.className = "btn"; a.href = url; a.target = "_blank"; a.rel = "noopener"; a.textContent = name;
    socials.append(a);
  });
}

document.getElementById("langToggle").addEventListener("click", () => {
  lang = lang === "en" ? "id" : "en";
  try { localStorage.setItem("lang", lang); } catch (e) {}
  renderText();
  if (world) world.relabel();
});

/* ---------- Section dots ---------- */

const stages = [...document.querySelectorAll(".stage")];
const dots = document.getElementById("dots");
stages.forEach((s, i) => {
  const a = document.createElement("a");
  a.href = "#" + s.id;
  a.setAttribute("aria-label", "Section " + (i + 1));
  dots.append(a);
});

function scrollProgress() {
  const mid = window.scrollY + window.innerHeight * 0.5;
  const tops = stages.map((s) => s.offsetTop + s.offsetHeight * 0.5);
  if (mid <= tops[0]) return 0;
  for (let i = 0; i < tops.length - 1; i++) {
    if (mid < tops[i + 1]) return i + (mid - tops[i]) / (tops[i + 1] - tops[i]);
  }
  return tops.length - 1;
}

/* ---------- Pixel sprites (same art as the 2D site) ---------- */

const PAL = {
  h: "#6b3a2a", s: "#f1c7a0", e: "#1a1a2a", r: "#d9463b", R: "#a8322b",
  p: "#343a5c", b: "#22212e", g: "#c08a3e", w: "#e8e0c8",
  G: "#5fae5a", D: "#3f7d3b", y: "#ffe066", k: "#5a3d2b", K: "#3e2a1e"
};
const HERO = [
  "...hhhhh..", "..hhhhhhh.", "..hhsssesg", "..hssssssg", "...ssss..g", "..rrrrrr.g", ".rrrrrrrsw",
  ".srRrrrr.g", "..rRrrrr.g", "..pppppp..", "..pp..pp..", "..pp..pp..", "..bb..bb..", ".bbb..bbb."
];
const GOBLIN = [
  "..GGGG..", ".GGGGGG.", ".GyGGyG.", ".GGGGGG.", "D.GGGG.D",
  ".kkkkkk.", "GkKkkKkG", ".kkkkkk.", "..kk.kk.", "..DD.DD.", ".DDD.DDD"
];

function voxels(rows, size, depth) {
  const cells = [];
  rows.forEach((row, y) => [...row].forEach((ch, x) => { if (PAL[ch]) cells.push([x, y, PAL[ch]]); }));
  const geo = new THREE.BoxGeometry(size * 0.96, size * 0.96, size * 0.96);
  const mat = new THREE.MeshStandardMaterial({ roughness: 0.55, metalness: 0.05 });
  const mesh = new THREE.InstancedMesh(geo, mat, cells.length * depth);
  const m = new THREE.Matrix4();
  const c = new THREE.Color();
  const w = rows[0].length, h = rows.length;
  let i = 0;
  cells.forEach(([x, y, col]) => {
    for (let z = 0; z < depth; z++) {
      m.makeTranslation((x - w / 2 + 0.5) * size, (h - 1 - y) * size + size / 2, (z - (depth - 1) / 2) * size);
      mesh.setMatrixAt(i, m);
      mesh.setColorAt(i, c.set(col));
      i++;
    }
  });
  mesh.castShadow = true;
  return mesh;
}

/* ---------- Canvas textures ---------- */

function canvasTexture(w, h, draw) {
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  draw(c.getContext("2d"), w, h);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function wrap(ctx, text, x, y, maxW, lineH, maxLines) {
  const words = text.split(" ");
  let line = "", lines = 0;
  for (let i = 0; i < words.length; i++) {
    const test = line ? line + " " + words[i] : words[i];
    if (ctx.measureText(test).width > maxW && line) {
      if (lines === maxLines - 1) { ctx.fillText(line + "…", x, y); return; }
      ctx.fillText(line, x, y);
      line = words[i]; y += lineH; lines++;
    } else line = test;
  }
  ctx.fillText(line, x, y);
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

/* ---------- World ---------- */

let world = null;

function loadImage(src) {
  return new Promise((res) => { const im = new Image(); im.onload = () => res(im); im.onerror = () => res(null); im.src = src; });
}

async function build() {
  const canvas = document.getElementById("scene");
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
  } catch (e) {
    document.body.classList.add("no-webgl");
    return null;
  }
  await document.fonts.ready;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.xr.enabled = true;

  const scene = new THREE.Scene();
  const BG = 0x07060f;
  scene.background = new THREE.Color(BG);
  scene.fog = new THREE.FogExp2(BG, 0.045);

  const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 200);
  const rig = new THREE.Group();
  rig.add(camera);
  scene.add(rig);

  /* Lights */
  scene.add(new THREE.HemisphereLight(0x8f86ff, 0x120c1c, 0.55));
  const key = new THREE.DirectionalLight(0xffffff, 1.1);
  key.position.set(4, 8, 6);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  scene.add(key);
  const purple = new THREE.PointLight(0x8b6cff, 30, 18);
  purple.position.set(-3, 3, -2);
  scene.add(purple);
  const gold = new THREE.PointLight(0xf2c14e, 26, 16);
  gold.position.set(4, 2, -21);
  scene.add(gold);
  const teal = new THREE.PointLight(0x2fd4b0, 22, 16);
  teal.position.set(-2, 3, -50);
  scene.add(teal);
  [[0x5ee4ff, 3.5, 3.5, -8.5], [0x8b6cff, 0.5, 3.5, -28.5], [0xf2c14e, 5.5, 4.5, -38], [0x8b6cff, 1.5, 3.5, -64], [0xf2c14e, 3, 3.5, -90.5], [0xf2c14e, 2.5, 3.5, -99]].forEach(([c, x, y, z]) => {
    const l = new THREE.PointLight(c, 24, 16);
    l.position.set(x, y, z);
    scene.add(l);
  });

  /* Floor: dark glossy plane with a neon grid */
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(80, 170),
    new THREE.MeshStandardMaterial({ color: 0x0c0a18, roughness: 0.35, metalness: 0.6 })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.z = -50;
  floor.receiveShadow = true;
  scene.add(floor);
  const grid = new THREE.GridHelper(170, 170, 0x5b46c9, 0x241c4a);
  grid.position.set(0, 0.002, -50);
  grid.material.transparent = true;
  grid.material.opacity = 0.55;
  scene.add(grid);

  const dotTex = canvasTexture(64, 64, (ctx, w, h) => {
    const g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(0.35, "rgba(255,255,255,.55)"); g.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  });
  const dotMat = (color, size, opacity) => new THREE.PointsMaterial({ color, size, map: dotTex, transparent: true, opacity, depthWrite: false, blending: THREE.AdditiveBlending });

  /* Stars */
  const starGeo = new THREE.BufferGeometry();
  const starPos = new Float32Array(2600 * 3);
  for (let i = 0; i < 2600; i++) {
    starPos[i * 3] = (Math.random() - 0.5) * 60;
    starPos[i * 3 + 1] = Math.random() * 22 + 0.5;
    starPos[i * 3 + 2] = 10 - Math.random() * 125;
  }
  starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
  const stars = new THREE.Points(starGeo, dotMat(0xcfd0ff, 0.12, 0.9));
  scene.add(stars);

  /* Fake volumetric spotlight cone */
  function lightCone(x, z, color) {
    const cone = new THREE.Mesh(
      new THREE.ConeGeometry(1.5, 7, 40, 1, true),
      new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.028, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })
    );
    cone.position.set(x, 3.5, z);
    scene.add(cone);
    const lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.3, 0.16, 24), new THREE.MeshBasicMaterial({ color: 0xbdb6d6 }));
    lamp.position.set(x, 7, z);
    scene.add(lamp);
    return cone;
  }

  /* Portal rings */
  const portals = [];
  function portal(z, color, radius = 2.6) {
    const g = new THREE.Group();
    const ring = new THREE.Mesh(new THREE.TorusGeometry(radius, 0.07, 16, 120), new THREE.MeshBasicMaterial({ color, transparent: true }));
    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(radius * 0.86, 0.025, 8, 120), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.6 }));
    const pts = new THREE.BufferGeometry();
    const arr = new Float32Array(160 * 3);
    for (let i = 0; i < 160; i++) {
      const a = Math.random() * Math.PI * 2, r = radius * (0.2 + Math.random() * 0.75);
      arr[i * 3] = Math.cos(a) * r; arr[i * 3 + 1] = Math.sin(a) * r; arr[i * 3 + 2] = (Math.random() - 0.5) * 0.3;
    }
    pts.setAttribute("position", new THREE.BufferAttribute(arr, 3));
    const swirl = new THREE.Points(pts, dotMat(color, 0.09, 0.8));
    g.add(ring, ring2, swirl);
    g.position.set(1.2, radius + 0.2, z);
    scene.add(g);
    portals.push({ g, ring, ring2, swirl });
    return g;
  }
  portal(-15, 0xf2c14e);
  portal(-45, 0x8b6cff);
  portal(-76, 0x2fd4b0);
  portal(-101, 0xf2c14e, 3.2).position.x = 2.8;

  /* Station 0: voxel hero on a pedestal */
  const heroGroup = new THREE.Group();
  const hero = voxels(HERO, 0.16, 3);
  heroGroup.add(hero);
  const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.25, 0.25, 48), new THREE.MeshStandardMaterial({ color: 0x1a1631, roughness: 0.4, metalness: 0.5 }));
  pedestal.position.y = -0.125;
  pedestal.receiveShadow = true;
  const pedRing = new THREE.Mesh(new THREE.TorusGeometry(1.18, 0.03, 8, 80), new THREE.MeshBasicMaterial({ color: 0xf2c14e }));
  pedRing.rotation.x = Math.PI / 2;
  heroGroup.add(pedestal, pedRing);
  heroGroup.position.set(2.1, 0.25, -0.5);
  scene.add(heroGroup);
  const goblins = [];
  [[3.9, -2.2], [0.7, -2.8]].forEach(([x, z], i) => {
    const gob = voxels(GOBLIN, 0.12, 3);
    gob.position.set(x, 0, z);
    gob.rotation.y = i ? 0.5 : -0.6;
    scene.add(gob);
    goblins.push(gob);
  });
  lightCone(2.1, -0.5, 0xfff1c4);

  /* Station 1: monitor running the game strip + floating screenshots */
  const [arenaImg, ...shotImgs] = await Promise.all(
    ["../assets/mbh-arena.png", "../assets/mbh-status-flat.jpg", "../assets/mbh-portal-flat.jpg", "../assets/mbh-cube-flat.jpg"].map(loadImage)
  );
  const screenCanvas = document.createElement("canvas");
  screenCanvas.width = 1024; screenCanvas.height = 600;
  const sctx = screenCanvas.getContext("2d");
  const screenTex = new THREE.CanvasTexture(screenCanvas);
  screenTex.colorSpace = THREE.SRGBColorSpace;
  function drawScreen(time) {
    const w = 1024, h = 600;
    const grd = sctx.createLinearGradient(0, 0, w, h);
    grd.addColorStop(0, "#1d2358"); grd.addColorStop(0.6, "#2b1d45"); grd.addColorStop(1, "#3b2140");
    sctx.fillStyle = grd; sctx.fillRect(0, 0, w, h);
    sctx.fillStyle = "#c9ccdc"; roundRect(sctx, 60, 50, 430, 280, 10); sctx.fill();
    sctx.fillStyle = "#a9adc4";
    for (let i = 0; i < 5; i++) sctx.fillRect(90, 100 + i * 34, i % 2 ? 260 : 340, 10);
    sctx.fillStyle = "#1f1e2e"; roundRect(sctx, 380, 110, 420, 250, 10); sctx.fill();
    sctx.fillStyle = "#7a5bd1";
    for (let i = 0; i < 4; i++) sctx.fillRect(400, 150 + i * 28, 180 + ((i * 97) % 160), 10);
    if (arenaImg) {
      const sh = 118, sw = sh * arenaImg.width / arenaImg.height;
      const off = -((time * 40) % sw);
      for (let x = off; x < w; x += sw) sctx.drawImage(arenaImg, x, h - 36 - sh, sw, sh);
    }
    sctx.fillStyle = "rgba(20,20,30,.95)"; sctx.fillRect(0, h - 36, w, 36);
    sctx.fillStyle = "#4d8ef0"; sctx.fillRect(w / 2 - 70, h - 27, 18, 18);
    sctx.fillStyle = "#4a4b63";
    for (let i = 1; i < 5; i++) sctx.fillRect(w / 2 - 70 + i * 28, h - 27, 18, 18);
    screenTex.needsUpdate = true;
  }
  drawScreen(0);
  const monitor = new THREE.Group();
  const bezel = new THREE.Mesh(new RoundedBoxGeometry(4.5, 2.75, 0.18, 4, 0.06), new THREE.MeshStandardMaterial({ color: 0x15131f, roughness: 0.4, metalness: 0.6 }));
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(4.25, 2.5), new THREE.MeshBasicMaterial({ map: screenTex, color: 0xd6d6de, toneMapped: false }));
  screen.position.z = 0.095;
  const neck = new THREE.Mesh(new THREE.BoxGeometry(0.25, 1.1, 0.12), bezel.material);
  neck.position.set(0, -1.9, -0.12);
  const foot = new THREE.Mesh(new RoundedBoxGeometry(1.6, 0.08, 0.8, 3, 0.03), bezel.material);
  foot.position.set(0, -2.45, 0);
  monitor.add(bezel, screen, neck, foot);
  monitor.position.set(1.9, 2.5, -21.5);
  monitor.rotation.y = -0.25;
  scene.add(monitor);
  const desk = new THREE.Mesh(new RoundedBoxGeometry(6, 0.12, 2.4, 3, 0.04), new THREE.MeshStandardMaterial({ color: 0x241d3d, roughness: 0.5, metalness: 0.3 }));
  desk.position.set(1.9, 0.04, -21.4);
  scene.add(desk);

  const gallery = [];
  shotImgs.forEach((img, i) => {
    if (!img) return;
    const tex = new THREE.Texture(img);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    const plane = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.6 * img.height / img.width), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false, side: THREE.DoubleSide }));
    const frame = new THREE.Mesh(new THREE.PlaneGeometry(1.68, 1.6 * img.height / img.width + 0.08), new THREE.MeshBasicMaterial({ color: 0xf2c14e, transparent: true, opacity: 0.35 }));
    frame.position.z = -0.01;
    const g = new THREE.Group();
    g.add(frame, plane);
    g.position.set(0.25 + i * 1.78, 4.75, -22.1 - i * 0.45);
    g.rotation.y = -0.25;
    scene.add(g);
    gallery.push({ g, base: g.position.y, phase: i * 1.7 });
  });

  /* Station 2: skill keyboard */
  const keyboard = new THREE.Group();
  const kbBase = new THREE.Mesh(new RoundedBoxGeometry(6.4, 0.35, 3.1, 4, 0.12), new THREE.MeshStandardMaterial({ color: 0x16142a, roughness: 0.35, metalness: 0.6 }));
  keyboard.add(kbBase);
  const underGlow = new THREE.Mesh(new THREE.PlaneGeometry(6.8, 3.5), new THREE.MeshBasicMaterial({ color: 0x2fd4b0, transparent: true, opacity: 0.25, blending: THREE.AdditiveBlending, depthWrite: false }));
  underGlow.rotation.x = -Math.PI / 2;
  underGlow.position.y = -0.17;
  keyboard.add(underGlow);
  const keys = [];
  const skillList = [];
  SITE.skills.forEach((g, gi) => g.items.forEach((name) => skillList.push({ name, gi, group: g.group })));
  const COLS = 7, ROWS = 4;
  const keyGeo = new RoundedBoxGeometry(0.74, 0.3, 0.62, 3, 0.08);
  function keyLabelTexture(label, color) {
    return canvasTexture(256, 212, (ctx, w, h) => {
      ctx.fillStyle = "#" + color.toString(16).padStart(6, "0");
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "rgba(0,0,0,.18)";
      ctx.fillRect(0, h - 26, w, 26);
      ctx.fillStyle = "#15131f";
      let size = 64;
      ctx.font = `700 ${size}px "Space Grotesk", Inter, sans-serif`;
      while (ctx.measureText(label).width > w - 30 && size > 22) { size -= 4; ctx.font = `700 ${size}px "Space Grotesk", Inter, sans-serif`; }
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillText(label, w / 2, h / 2 - 8);
    });
  }
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const idx = r * COLS + c;
      const skill = skillList[idx];
      const color = skill ? GROUP_COLORS[skill.gi % GROUP_COLORS.length] : 0x2a2744;
      const topTex = skill ? keyLabelTexture(skill.name, color) : null;
      const side = new THREE.MeshStandardMaterial({ color, roughness: 0.45, metalness: 0.1, emissive: color, emissiveIntensity: 0.05 });
      const top = topTex ? new THREE.MeshStandardMaterial({ map: topTex, roughness: 0.5, emissive: color, emissiveIntensity: 0.05 }) : side;
      const key = new THREE.Mesh(keyGeo, [side, side, top, side, side, side]);
      key.position.set((c - (COLS - 1) / 2) * 0.84, 0.32, (r - (ROWS - 1) / 2) * 0.72);
      key.castShadow = true;
      key.userData = { skill, baseY: 0.32, press: 0, mats: [side, top] };
      keyboard.add(key);
      keys.push(key);
    }
  }
  keyboard.position.set(2.5, 0.6, -51);
  keyboard.rotation.set(0.35, -0.35, 0);
  scene.add(keyboard);
  lightCone(2.5, -51, 0xc8fff2);

  /* Station 3: project panels */
  const panels = [];
  function projectTexture(p) {
    return canvasTexture(1024, 640, (ctx, w, h) => {
      const grd = ctx.createLinearGradient(0, 0, w, h);
      grd.addColorStop(0, "rgba(40,32,80,.95)"); grd.addColorStop(1, "rgba(14,12,30,.95)");
      ctx.fillStyle = grd; roundRect(ctx, 0, 0, w, h, 36); ctx.fill();
      ctx.lineWidth = 6; ctx.strokeStyle = "rgba(139,108,255,.8)"; roundRect(ctx, 3, 3, w - 6, h - 6, 34); ctx.stroke();
      ctx.fillStyle = "#f2c14e"; ctx.font = '600 34px Inter, sans-serif';
      ctx.fillText(t(p.tag).toUpperCase(), 60, 96);
      ctx.fillStyle = "#ffffff";
      let fs = 72;
      ctx.font = `700 ${fs}px "Space Grotesk", Inter, sans-serif`;
      while (ctx.measureText(t(p.title)).width > w - 120 && fs > 40) { fs -= 4; ctx.font = `700 ${fs}px "Space Grotesk", Inter, sans-serif`; }
      ctx.fillText(t(p.title), 60, 180);
      ctx.fillStyle = "#b9b6d8"; ctx.font = '400 34px Inter, sans-serif';
      wrap(ctx, t(p.text), 60, 250, w - 120, 46, 5);
      let x = 60;
      ctx.font = '500 28px Inter, sans-serif';
      p.tags.forEach((tag) => {
        const tw = ctx.measureText(tag).width + 36;
        ctx.strokeStyle = "rgba(255,255,255,.35)"; ctx.lineWidth = 2; roundRect(ctx, x, h - 110, tw, 52, 26); ctx.stroke();
        ctx.fillStyle = "#e6e3ff"; ctx.fillText(tag, x + 18, h - 74);
        x += tw + 14;
      });
    });
  }
  function buildPanels() {
    panels.forEach((p) => { scene.remove(p.mesh); p.mesh.material.map.dispose(); });
    panels.length = 0;
    // The wall holds four panels; the full list stays in the side panel (#plist).
    SITE.projects.slice(0, 4).forEach((p, i) => {
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 1.625), new THREE.MeshBasicMaterial({ map: projectTexture(p), transparent: true, toneMapped: false, side: THREE.DoubleSide }));
      // 2x2 wall of panels inside the same area the camera frames for this station.
      const spot = [[3.6, 3.45, -83.5], [6.5, 3.45, -82.8], [3.6, 1.5, -83.5], [6.5, 1.5, -82.8]][i % 4];
      mesh.position.set(spot[0], spot[1], spot[2]);
      mesh.rotation.y = -0.18;
      mesh.userData = { link: p.link, baseY: mesh.position.y, phase: i * 2.1, hover: 0 };
      scene.add(mesh);
      panels.push({ mesh });
    });
  }

  /* Station 4: final gate with the party */
  const party = new THREE.Group();
  const h2 = voxels(HERO, 0.17, 3);
  h2.position.set(-1.1, 0, 0);
  const g2 = voxels(GOBLIN, 0.14, 3);
  g2.position.set(1.2, 0, 0.2);
  g2.rotation.y = -0.4;
  party.add(h2, g2);
  party.position.set(3.0, 0, -103.5);
  scene.add(party);

  /* Camera stations: [camera position, look target] per section */
  /* Station: player stats (holographic counters) */
  const statsGroup = new THREE.Group();
  statsGroup.position.set(3.5, 0, -10.6);
  statsGroup.rotation.y = -0.22;
  scene.add(statsGroup);
  const holoCanvases = [];
  (SITE.stats || []).slice(0, 4).forEach((s, i) => {
    const c = document.createElement("canvas");
    c.width = 512; c.height = 300;
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2.5, 1.46), new THREE.MeshBasicMaterial({ map: tex, transparent: true, toneMapped: false, side: THREE.DoubleSide, depthWrite: false }));
    mesh.position.set((i % 2 ? 1.35 : -1.35), i < 2 ? 3.35 : 1.6, (i % 2) * 0.3);
    statsGroup.add(mesh);
    holoCanvases.push({ c, tex, s, mesh, base: mesh.position.y });
  });
  function drawHolo(h, f) {
    const ctx = h.c.getContext("2d"), w = h.c.width, hh = h.c.height;
    ctx.clearRect(0, 0, w, hh);
    ctx.fillStyle = "rgba(20,60,90,.35)"; roundRect(ctx, 4, 4, w - 8, hh - 8, 26); ctx.fill();
    ctx.lineWidth = 4; ctx.strokeStyle = "rgba(94,228,255,.85)"; roundRect(ctx, 4, 4, w - 8, hh - 8, 26); ctx.stroke();
    const v = Math.round(h.s.value * f);
    ctx.fillStyle = "#e8fdff"; ctx.font = '700 118px "Space Grotesk", Inter, sans-serif';
    ctx.fillText(v.toLocaleString(lang === "id" ? "id-ID" : "en-US") + (h.s.suffix || ""), 36, 150);
    ctx.fillStyle = "#8ee9ff"; ctx.font = '500 32px Inter, sans-serif';
    wrap(ctx, t(h.s.label), 38, 214, w - 76, 40, 2);
    h.tex.needsUpdate = true;
  }
  let statsF = reduced ? 1 : 0;
  function redrawStats() { holoCanvases.forEach((h) => drawHolo(h, statsF)); }
  redrawStats();
  const projector = new THREE.Mesh(new THREE.CylinderGeometry(1.9, 2.1, 0.12, 48), new THREE.MeshStandardMaterial({ color: 0x13202e, roughness: 0.4, metalness: 0.6 }));
  projector.position.set(3.5, 0.06, -10.4);
  scene.add(projector);
  const projRing = new THREE.Mesh(new THREE.TorusGeometry(2.0, 0.03, 8, 80), new THREE.MeshBasicMaterial({ color: 0x5ee4ff }));
  projRing.rotation.x = Math.PI / 2;
  projRing.position.set(3.5, 0.14, -10.4);
  scene.add(projRing);
  const beam = new THREE.Mesh(
    new THREE.CylinderGeometry(1.2, 1.9, 1.6, 40, 1, true),
    new THREE.MeshBasicMaterial({ color: 0x5ee4ff, transparent: true, opacity: 0.035, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })
  );
  beam.position.set(3.5, 0.9, -10.4);
  scene.add(beam);

  /* Station: the overlay demo — heroes fighting on a giant taskbar */
  const demo = new THREE.Group();
  demo.position.set(2.6, 0, -31);
  demo.rotation.y = -0.18;
  scene.add(demo);
  const wallTex = canvasTexture(1024, 520, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, "#1d2358"); g.addColorStop(0.6, "#2b1d45"); g.addColorStop(1, "#3b2140");
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#c9ccdc"; roundRect(ctx, 70, 50, 380, 250, 12); ctx.fill();
    ctx.fillStyle = "#1f1e2e"; roundRect(ctx, 520, 90, 400, 230, 12); ctx.fill();
    ctx.fillStyle = "#7a5bd1";
    for (let i = 0; i < 4; i++) ctx.fillRect(545, 130 + i * 30, 160 + i * 40, 10);
  });
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(9.4, 4.8), new THREE.MeshBasicMaterial({ map: wallTex, color: 0x8a8aa0, toneMapped: false }));
  wall.position.set(0, 3.0, -0.6);
  demo.add(wall);
  const taskbar = new THREE.Mesh(new RoundedBoxGeometry(9.4, 0.5, 0.7, 3, 0.08), new THREE.MeshStandardMaterial({ color: 0x1b1d2b, roughness: 0.5, metalness: 0.4 }));
  taskbar.position.set(0, 0.35, 0);
  demo.add(taskbar);
  for (let i = 0; i < 6; i++) {
    const icon = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.26, 0.05), new THREE.MeshBasicMaterial({ color: i === 0 ? 0x4d8ef0 : 0x4a4b63 }));
    icon.position.set(-0.9 + i * 0.4, 0.35, 0.36);
    demo.add(icon);
  }
  const stripFloor = new THREE.Mesh(new THREE.BoxGeometry(9.4, 0.08, 0.6), new THREE.MeshStandardMaterial({ color: 0xe0a13a, emissive: 0x6b4410, emissiveIntensity: 0.4 }));
  stripFloor.position.set(0, 0.64, 0);
  demo.add(stripFloor);
  const frameGeo = new THREE.BufferGeometry().setFromPoints([
    new THREE.Vector3(-4.7, 0.68, 0.32), new THREE.Vector3(4.7, 0.68, 0.32), new THREE.Vector3(4.7, 3.2, 0.32),
    new THREE.Vector3(-4.7, 3.2, 0.32), new THREE.Vector3(-4.7, 0.68, 0.32)
  ]);
  const frameLine = new THREE.Line(frameGeo, new THREE.LineDashedMaterial({ color: 0x5ee4ff, dashSize: 0.18, gapSize: 0.12 }));
  frameLine.computeLineDistances();
  demo.add(frameLine);
  const demoHeroes = [-3.7, -2.9, -2.1].map((x) => {
    const m = voxels(HERO, 0.068, 2);
    m.position.set(x, 0.68, 0);
    m.rotation.y = Math.PI / 2;
    demo.add(m);
    return m;
  });
  const demoGobs = [0, 1, 2].map((i) => {
    const m = voxels(GOBLIN, 0.062, 2);
    m.rotation.y = -Math.PI / 2;
    m.position.set(reduced ? 0.2 + i * 1.3 : 4.4 + i * 1.6, 0.68, 0);
    demo.add(m);
    return { m, hp: 2, dying: 0, wait: reduced ? 0 : i * 1.2 };
  });
  const demoArrows = [];
  const arrowGeo = new THREE.BoxGeometry(0.18, 0.025, 0.025);
  const arrowMat = new THREE.MeshBasicMaterial({ color: 0xfff1c4 });
  let demoCd = 0.4;
  function updateDemo(dt) {
    demoHeroes.forEach((h, i) => { h.position.y = 0.68 + Math.abs(Math.sin(clock.elapsedTime * 6 + i)) * 0.04; });
    demoGobs.forEach((g) => {
      if (g.wait > 0) { g.wait -= dt; g.m.visible = false; return; }
      g.m.visible = true;
      if (g.dying) {
        g.dying += dt;
        g.m.scale.setScalar(Math.max(0.001, 1 - g.dying * 3));
        if (g.dying > 0.35) { g.dying = 0; g.hp = 2; g.m.scale.setScalar(1); g.m.position.x = 4.4; g.wait = 0.6 + Math.random(); }
        return;
      }
      if (g.m.position.x > -1.6) g.m.position.x -= dt * 0.7;
      g.m.position.y = 0.68 + Math.abs(Math.sin(clock.elapsedTime * 7 + g.m.position.x)) * 0.03;
    });
    demoCd -= dt;
    if (demoCd <= 0) {
      demoCd = 0.45;
      const target = demoGobs.filter((g) => g.wait <= 0 && !g.dying && g.m.position.x < 3.6).sort((a, b) => a.m.position.x - b.m.position.x)[0];
      if (target) {
        const a = new THREE.Mesh(arrowGeo, arrowMat);
        a.position.set(-1.9, 1.15, 0);
        demo.add(a);
        demoArrows.push({ a, target });
      }
    }
    for (let i = demoArrows.length - 1; i >= 0; i--) {
      const d = demoArrows[i];
      d.a.position.x += dt * 7;
      if (d.a.position.x >= d.target.m.position.x - 0.1 || d.target.dying || d.target.wait > 0) {
        if (!d.target.dying && d.target.wait <= 0 && --d.target.hp <= 0) d.target.dying = 0.001;
        demo.remove(d.a);
        demoArrows.splice(i, 1);
      }
    }
  }

  /* Station: the systems cube */
  const cubeMats = [];
  const sideImgs = shotImgs.concat([await loadImage("../assets/mbh-ensiklopedia-flat.jpg")]);
  const crop = [0.18, 0.18, 0.18, 0.18];
  sideImgs.forEach((img, i) => {
    if (!img) { cubeMats.push(new THREE.MeshStandardMaterial({ color: 0x1a1631 })); return; }
    const tx = new THREE.Texture(img);
    tx.colorSpace = THREE.SRGBColorSpace;
    tx.repeat.set(780 / 1220, 1);
    tx.offset.set(crop[i], 0);
    tx.needsUpdate = true;
    cubeMats.push(new THREE.MeshBasicMaterial({ map: tx, toneMapped: false }));
  });
  const capMat = new THREE.MeshStandardMaterial({ color: 0x1a1631, roughness: 0.4, metalness: 0.6 });
  const sysCube = new THREE.Mesh(new THREE.BoxGeometry(2.7, 2.7, 2.7), [cubeMats[0], cubeMats[1], capMat, capMat, cubeMats[2], cubeMats[3]]);
  const cubeEdges = new THREE.LineSegments(new THREE.EdgesGeometry(sysCube.geometry), new THREE.LineBasicMaterial({ color: 0xf2c14e }));
  sysCube.add(cubeEdges);
  sysCube.position.set(3.2, 2.7, -40);
  scene.add(sysCube);
  const cubeGlow = new THREE.Mesh(new THREE.CircleGeometry(2.2, 48), new THREE.MeshBasicMaterial({ color: 0xf2c14e, transparent: true, opacity: 0.12, blending: THREE.AdditiveBlending, depthWrite: false }));
  cubeGlow.rotation.x = -Math.PI / 2;
  cubeGlow.position.set(3.2, 0.02, -40);
  scene.add(cubeGlow);

  /* Station: the journey road */
  const roadTex = canvasTexture(128, 1024, (ctx, w, h) => {
    ctx.fillStyle = "#0e0c1c"; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#8b6cff"; ctx.fillRect(4, 0, 6, h); ctx.fillRect(w - 10, 0, 6, h);
    ctx.fillStyle = "#f2c14e";
    for (let y = 0; y < h; y += 64) ctx.fillRect(w / 2 - 3, y, 6, 36);
  });
  const road = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 18), new THREE.MeshBasicMaterial({ map: roadTex, toneMapped: false }));
  road.rotation.x = -Math.PI / 2;
  road.position.set(2.8, 0.015, -65);
  scene.add(road);
  const milestones = [];
  function milestoneTexture(m) {
    return canvasTexture(512, 256, (ctx, w, h) => {
      ctx.fillStyle = "rgba(18,14,40,.92)"; roundRect(ctx, 4, 4, w - 8, h - 8, 26); ctx.fill();
      ctx.lineWidth = 4; ctx.strokeStyle = "rgba(242,193,78,.9)"; roundRect(ctx, 4, 4, w - 8, h - 8, 26); ctx.stroke();
      ctx.fillStyle = "#f2c14e"; ctx.font = '700 76px "Space Grotesk", Inter, sans-serif';
      ctx.fillText(m.year, 34, 100);
      ctx.fillStyle = "#e6e3ff"; ctx.font = '500 32px Inter, sans-serif';
      wrap(ctx, t(m.text), 36, 160, w - 72, 40, 2);
    });
  }
  const MILE_SPOTS = [[4.0, 3.35, -64.2], [6.5, 3.35, -64.5], [9.0, 3.35, -64.8], [5.25, 1.9, -64.0], [7.75, 1.9, -64.3]];
  const railGeo = new THREE.CylinderGeometry(0.035, 0.035, 7.6, 10);
  const rail = new THREE.Mesh(railGeo, new THREE.MeshBasicMaterial({ color: 0xf2c14e }));
  rail.rotation.z = Math.PI / 2;
  rail.position.set(6.5, 2.62, -64.8);
  scene.add(rail);
  function buildMilestones() {
    milestones.forEach((m) => { scene.remove(m.card); m.card.material.map.dispose(); });
    milestones.length = 0;
    (SITE.timeline || []).slice(0, MILE_SPOTS.length).forEach((m, i) => {
      const [x, y, z] = MILE_SPOTS[i];
      const card = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 1.15), new THREE.MeshBasicMaterial({ map: milestoneTexture(m), transparent: true, toneMapped: false, side: THREE.DoubleSide }));
      card.position.set(x, y, z);
      card.rotation.y = -0.12;
      scene.add(card);
      milestones.push({ card, base: y, phase: i });
    });
  }
  buildMilestones();
  const flowGeo = new THREE.BufferGeometry();
  const flowPos = new Float32Array(60 * 3);
  for (let i = 0; i < 60; i++) { flowPos[i * 3] = 2.8 + (Math.random() - 0.5) * 1.6; flowPos[i * 3 + 1] = 0.08; flowPos[i * 3 + 2] = -56 - Math.random() * 18; }
  flowGeo.setAttribute("position", new THREE.BufferAttribute(flowPos, 3));
  const flow = new THREE.Points(flowGeo, dotMat(0xf2c14e, 0.14, 0.9));
  scene.add(flow);

  /* Station: the mini arena (click goblins for gold shared with the 2D site) */
  const arena = new THREE.Group();
  arena.position.set(3.0, 0, -93);
  scene.add(arena);
  const plate = new THREE.Mesh(new THREE.CylinderGeometry(3.3, 3.5, 0.3, 64), new THREE.MeshStandardMaterial({ color: 0x1a1631, roughness: 0.4, metalness: 0.5 }));
  plate.position.y = 0.15;
  plate.receiveShadow = true;
  arena.add(plate);
  const plateRing = new THREE.Mesh(new THREE.TorusGeometry(3.35, 0.04, 8, 100), new THREE.MeshBasicMaterial({ color: 0xf2c14e }));
  plateRing.rotation.x = Math.PI / 2;
  plateRing.position.y = 0.31;
  arena.add(plateRing);
  const champ = voxels(HERO, 0.1, 3);
  champ.position.set(0, 0.3, 0);
  arena.add(champ);
  const arenaGobs = [];
  let arenaSpawn = 0.5;
  const goldEl = document.getElementById("arenaGold");
  const nextEl = document.getElementById("arenaNext");
  const perksSorted = (SITE.perks || []).slice().sort((a, b) => a.gold - b.gold);
  function readGold() { try { return parseInt(localStorage.getItem("gold") || "0", 10) || 0; } catch (e) { return 0; } }
  function showGold() {
    const g = readGold();
    goldEl.textContent = g;
    const next = perksSorted.find((p) => p.gold > g);
    nextEl.textContent = next ? (TEXT[lang].nextPerk + t(next.name) + " · " + g + "/" + next.gold) : TEXT[lang].allPerks;
  }
  showGold();
  window.addEventListener("storage", (e) => { if (e.key === "gold") showGold(); });
  const popTex = canvasTexture(128, 64, (ctx, w, h) => {
    ctx.fillStyle = "#f2c14e"; ctx.font = '700 48px "Space Grotesk", Inter, sans-serif';
    ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("+5", w / 2, h / 2);
  });
  const pops = [];
  function whack(g) {
    if (g.dying) return;
    g.dying = 0.001;
    try { localStorage.setItem("gold", String(readGold() + 5)); } catch (e) {}
    showGold();
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: popTex, transparent: true, depthWrite: false }));
    sp.scale.set(0.9, 0.45, 1);
    sp.position.copy(g.m.position).add(new THREE.Vector3(0, 1.4, 0));
    arena.add(sp);
    pops.push({ sp, t: 0 });
  }
  function updateArena(dt, active) {
    champ.rotation.y += dt * 0.6;
    arenaSpawn -= dt;
    if (active && arenaSpawn <= 0 && arenaGobs.length < 5) {
      arenaSpawn = 0.9 + Math.random() * 0.8;
      const m = voxels(GOBLIN, 0.075, 3);
      const ang = Math.random() * Math.PI * 2;
      m.position.set(Math.cos(ang) * 3, 0.3, Math.sin(ang) * 3);
      m.lookAt(0, 0.3, 0);
      arena.add(m);
      arenaGobs.push({ m, ang, r: 3, dying: 0 });
    }
    for (let i = arenaGobs.length - 1; i >= 0; i--) {
      const g = arenaGobs[i];
      if (g.dying) {
        g.dying += dt;
        g.m.scale.setScalar(Math.max(0.001, 1 - g.dying * 4));
        g.m.rotation.y += dt * 12;
        if (g.dying > 0.25) { arena.remove(g.m); g.m.geometry.dispose(); g.m.material.dispose(); arenaGobs.splice(i, 1); }
        continue;
      }
      g.r = Math.max(0.9, g.r - dt * 0.35);
      if (g.r <= 0.9) g.r = 3;
      g.m.position.set(Math.cos(g.ang) * g.r, 0.3 + Math.abs(Math.sin(clock.elapsedTime * 7 + i)) * 0.06, Math.sin(g.ang) * g.r);
    }
    for (let i = pops.length - 1; i >= 0; i--) {
      const p = pops[i];
      p.t += dt;
      p.sp.position.y += dt * 1.2;
      p.sp.material.opacity = 1 - p.t;
      if (p.t >= 1) { arena.remove(p.sp); p.sp.material.dispose(); pops.splice(i, 1); }
    }
  }

  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  /* [camera position, look target, object focus used on narrow screens] */
  const STATIONS = [
    [V(0.2, 1.7, 6.5), V(1.4, 1.5, -0.5), V(2.1, 1.3, -0.5)],
    [V(1.0, 2.6, -3.6), V(1.2, 2.4, -10.6), V(3.5, 2.4, -10.6)],
    [V(-1.2, 3.0, -12.9), V(-0.9, 3.0, -21.5), V(1.9, 3.0, -21.5)],
    [V(0.4, 2.2, -24.2), V(0.6, 1.7, -31), V(2.4, 1.6, -31)],
    [V(1.0, 2.9, -33.6), V(1.0, 2.7, -40), V(3.2, 2.7, -40)],
    [V(-0.4, 4.2, -45.5), V(0.2, 0.6, -51), V(2.5, 0.6, -51)],
    [V(2.8, 2.9, -54.5), V(4.5, 2.6, -64), V(6.5, 2.6, -64)],
    [V(1.9, 2.6, -76.5), V(2.7, 2.5, -83.5), V(5.05, 2.5, -83.1)],
    [V(0.8, 4.6, -85.8), V(1.2, 0.6, -93), V(3.0, 0.6, -93)],
    [V(0.6, 2.2, -96), V(0.6, 2.0, -103.5), V(3.0, 1.4, -103.5)]
  ];

  /* Post-processing glow */
  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new THREE.Vector2(1, 1), 0.55, 0.5, 0.72);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());

  function resize() {
    const w = window.innerWidth, h = window.innerHeight;
    renderer.setSize(w, h, false);
    composer.setSize(w, h);
    bloom.resolution.set(w / 2, h / 2);
    camera.aspect = w / h;
    camera.fov = w / h < 0.9 ? 68 : 50;
    camera.updateProjectionMatrix();
  }
  window.addEventListener("resize", resize);
  resize();

  /* Pointer */
  const pointer = new THREE.Vector2(0, 0);
  const ndc = new THREE.Vector2(9, 9);
  const raycaster = new THREE.Raycaster();
  let hoverKey = null, hoverPanel = null, hoverGob = null;
  window.addEventListener("pointermove", (e) => {
    pointer.set(e.clientX / window.innerWidth * 2 - 1, -(e.clientY / window.innerHeight) * 2 + 1);
    ndc.copy(pointer);
  });
  const readout = document.getElementById("keyReadout");
  function showKey(key) {
    const s = key && key.userData.skill;
    if (!s) return;
    readout.textContent = s.name + " · " + t(s.group);
  }
  canvas.addEventListener("click", () => {
    if (hoverGob) { whack(hoverGob); hoverGob = null; return; }
    if (hoverPanel) window.open(hoverPanel.userData.link, "_blank", "noopener");
  });
  window.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "mouse") { ndc.set(e.clientX / window.innerWidth * 2 - 1, -(e.clientY / window.innerHeight) * 2 + 1); }
  });

  /* VR entry, shown only on devices that support immersive VR */
  if (navigator.xr && navigator.xr.isSessionSupported) {
    navigator.xr.isSessionSupported("immersive-vr").then((ok) => { if (ok) document.body.append(VRButton.createButton(renderer)); }).catch(() => {});
  }
  renderer.xr.addEventListener("sessionstart", () => { rig.position.set(0, 0, 4); camera.position.set(0, 0, 0); });
  renderer.xr.addEventListener("sessionend", () => { rig.position.set(0, 0, 0); });

  /* Loop */
  const camPos = STATIONS[0][0].clone();
  const camLook = STATIONS[0][1].clone();
  const tmpPos = new THREE.Vector3(), tmpLook = new THREE.Vector3();
  const clock = new THREE.Clock();
  let typingIn = 1.5, frame = 0, lastDot = -1;

  function stationAt(p, out, which) {
    const i = Math.min(STATIONS.length - 2, Math.floor(p));
    let f = Math.min(1, Math.max(0, p - i));
    f = f * f * (3 - 2 * f);
    out.lerpVectors(STATIONS[i][which], STATIONS[i + 1][which], f);
    return out;
  }

  function tick() {
    const dt = Math.min(clock.getDelta(), 0.05);
    const time = clock.elapsedTime;
    frame++;
    const p = scrollProgress();

    const dotIdx = Math.round(p);
    if (dotIdx !== lastDot) {
      [...dots.children].forEach((d, i) => d.classList.toggle("on", i === dotIdx));
      lastDot = dotIdx;
    }

    if (!renderer.xr.isPresenting) {
      stationAt(p, tmpPos, 0);
      if (camera.aspect < 0.9) {
        stationAt(p, tmpLook, 2);
        tmpPos.x = tmpLook.x;
        tmpPos.sub(tmpLook).multiplyScalar(1.35).add(tmpLook);
        tmpLook.y -= 1.1;
      } else {
        stationAt(p, tmpLook, 1);
      }
      tmpPos.x += pointer.x * 0.45;
      tmpPos.y += pointer.y * 0.25;
      const k = reduced ? 1 : 1 - Math.exp(-dt * 4);
      camPos.lerp(tmpPos, k);
      camLook.lerp(tmpLook, k);
      camera.position.copy(camPos);
      camera.lookAt(camLook);
    }

    if (!reduced) {
      heroGroup.rotation.y = Math.sin(time * 0.6) * 0.35 + pointer.x * 0.4 - 0.3;
      hero.position.y = Math.sin(time * 2) * 0.05;
      goblins.forEach((g, i) => { g.position.y = Math.abs(Math.sin(time * 3 + i)) * 0.08; });
      portals.forEach((pt, i) => {
        pt.ring2.rotation.z = time * (i % 2 ? -0.4 : 0.4);
        pt.swirl.rotation.z = time * (i % 2 ? 0.25 : -0.25);
      });
      stars.rotation.y = time * 0.004;
      gallery.forEach((g) => { g.g.position.y = g.base + Math.sin(time * 1.1 + g.phase) * 0.12; });
      h2.position.y = Math.abs(Math.sin(time * 2.4)) * 0.12;
      g2.position.y = Math.abs(Math.sin(time * 2.4 + 1.3)) * 0.1;
    }
    portals.forEach((pt) => {
      const d = camera.position.distanceTo(pt.g.position);
      const a = THREE.MathUtils.clamp(1.5 - d / 9, 0.12, 1) * THREE.MathUtils.clamp((d - 1.5) / 3, 0.15, 1);
      pt.ring.material.opacity = a;
      pt.ring2.material.opacity = a * 0.6;
      pt.swirl.material.opacity = a * 0.8;
    });
    if (frame % 2 === 0) drawScreen(reduced ? 0 : time);

    if (Math.abs(p - 1) < 0.6 && statsF < 1) { statsF = Math.min(1, statsF + dt / 1.6); redrawStats(); }
    else if (Math.abs(p - 1) > 1.4 && statsF > 0 && !reduced) { statsF = 0; redrawStats(); }
    const holoA = THREE.MathUtils.clamp(1.7 - camera.position.distanceTo(statsGroup.position) / 7, 0.08, 1);
    holoCanvases.forEach((h, i) => {
      h.mesh.position.y = h.base + (reduced ? 0 : Math.sin(time * 1.3 + i) * 0.06);
      h.mesh.material.opacity = holoA;
    });
    if (!reduced && Math.abs(p - 3) < 1.5) updateDemo(dt);
    if (!reduced) {
      sysCube.rotation.y += dt * 0.45;
      sysCube.rotation.x = Math.sin(time * 0.5) * 0.18;
      milestones.forEach((m) => { m.card.position.y = m.base + Math.sin(time * 1.2 + m.phase) * 0.08; });
      const fp = flow.geometry.attributes.position;
      for (let i = 0; i < fp.count; i++) {
        let z = fp.getZ(i) - dt * 3;
        if (z < -74) z = -56;
        fp.setZ(i, z);
      }
      fp.needsUpdate = true;
    }
    updateArena(dt, Math.abs(p - 8) < 0.8);

    /* Hover detection */
    raycaster.setFromCamera(ndc, camera);
    const gobMeshes = arenaGobs.filter((g) => !g.dying).map((g) => g.m);
    const hits = raycaster.intersectObjects([...keys, ...panels.map((x) => x.mesh), ...gobMeshes], false);
    const hit = hits.length ? hits[0].object : null;
    hoverGob = hit ? arenaGobs.find((g) => g.m === hit) || null : null;
    const newKey = hit && keys.includes(hit) ? hit : null;
    const newPanel = hit && !newKey && !hoverGob ? hit : null;
    if (newKey !== hoverKey) { hoverKey = newKey; if (hoverKey) showKey(hoverKey); }
    hoverPanel = newPanel;
    document.body.classList.toggle("pointer-hit", !!(hoverPanel || hoverGob || (hoverKey && hoverKey.userData.skill)));

    /* Idle typing on the keyboard */
    if (!reduced) {
      typingIn -= dt;
      if (typingIn <= 0) {
        typingIn = 0.18 + Math.random() * 0.5;
        const k = keys[Math.floor(Math.random() * keys.length)];
        k.userData.press = 1;
      }
    }
    keys.forEach((k) => {
      const d = k.userData;
      const target = k === hoverKey ? 1 : 0;
      d.press = Math.max(target, d.press - dt * 4);
      k.position.y = d.baseY - d.press * 0.14;
      const glow = 0.05 + d.press * 0.9;
      d.mats[0].emissiveIntensity = glow;
      d.mats[1].emissiveIntensity = glow * 0.5;
    });

    panels.forEach(({ mesh }) => {
      const d = mesh.userData;
      d.hover += ((mesh === hoverPanel ? 1 : 0) - d.hover) * Math.min(1, dt * 8);
      mesh.position.y = d.baseY + (reduced ? 0 : Math.sin(time * 0.9 + d.phase) * 0.1) + d.hover * 0.15;
      mesh.scale.setScalar(1 + d.hover * 0.06);
    });

    composer.render();
  }

  buildPanels();
  renderer.setAnimationLoop(tick);

  return {
    relabel() { buildPanels(); buildMilestones(); redrawStats(); showGold(); readout.textContent = TEXT[lang].keyHint; }
  };
}

renderText();
build().then((w) => {
  world = w;
  document.getElementById("loader").classList.add("done");
}).catch((e) => {
  console.error(e);
  document.body.classList.add("no-webgl");
  document.getElementById("loader").classList.add("done");
});
