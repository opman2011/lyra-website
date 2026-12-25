const SCREENS = [
  {
    src: "./screenshots/now-playing.jpg",
    title: "Now Playing",
    short: "Player",
    caption: "Artwork sheet with progress scrubber, download, share, favorite, lyrics, queue, and EQ controls.",
    barEnergy: 1.0,
    ringTilt: 0.0,
  },
  {
    src: "./screenshots/home.jpg",
    title: "Home",
    short: "Home",
    caption: "Fresh Discoveries, listening-based recommendations, Featured Playlists, and bottom navigation bar.",
    barEnergy: 0.68,
    ringTilt: 0.22,
  },
  {
    src: "./screenshots/lyrics.jpg",
    title: "Synced Lyrics",
    short: "Lyrics",
    caption: "Time-aligned scrolling lyrics with active-line highlight and manual refresh control.",
    barEnergy: 0.82,
    ringTilt: -0.2,
  },
  {
    src: "./screenshots/library.jpg",
    title: "Offline Vault",
    short: "Vault",
    caption: "Library tab filtered to Offline Vault with Play All control and locally cached tracks.",
    barEnergy: 0.56,
    ringTilt: 0.14,
  },
];

const FALLBACK_RELEASE = {
  tag_name: "v2.4.0",
  published_at: "2026-12-25T10:52:57Z",
  html_url: "https://github.com/opman2011/lyra/releases/tag/v2.4.0",
  assets: [
    {
      name: "app-arm64-v8a-release.apk",
      size: 24786775,
      digest: "sha256:1725a8fda30de475dda8ad916d5bc1e32c753c4d4a58f14b1b259bb30fd2adce",
      browser_download_url:
        "https://github.com/opman2011/lyra/releases/download/v2.4.0/app-arm64-v8a-release.apk",
    },
    {
      name: "app-universal-release.apk",
      size: 67097829,
      digest: "sha256:6ea241fe0b1b5fe53203e00714ab30920c434611c8c5a223f26f4fd8a36c905f",
      browser_download_url:
        "https://github.com/opman2011/lyra/releases/download/v2.4.0/app-universal-release.apk",
    },
    {
      name: "app-armeabi-v7a-release.apk",
      size: 22931095,
      digest: "sha256:6486ae0e8b137026e8daf85500b2963069775697ed69451bc63c65ba11af07d3",
      browser_download_url:
        "https://github.com/opman2011/lyra/releases/download/v2.4.0/app-armeabi-v7a-release.apk",
    },
    {
      name: "app-x86_64-release.apk",
      size: 26219131,
      digest: "sha256:2828f8a7fef0b7dbdc78529798e3cd4c3c1d2ca61576f3b7c39da808df36dcae",
      browser_download_url:
        "https://github.com/opman2011/lyra/releases/download/v2.4.0/app-x86_64-release.apk",
    },
  ],
};

const ASSET_DESCRIPTIONS = {
  "app-arm64-v8a-release.apk": "64-bit ARM devices (recommended)",
  "app-universal-release.apk": "All Android ABIs combined in one package",
  "app-armeabi-v7a-release.apk": "Older 32-bit ARM devices",
  "app-x86_64-release.apk": "Android emulators and x86_64 hardware",
};

const REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const sceneState = {
  activeScreen: 0,
  targetEnergy: SCREENS[0].barEnergy,
  targetTilt: SCREENS[0].ringTilt,
  pointerX: 0,
  pointerY: 0,
};

let activeIndex = 0;
let lastFocusedBeforeLightbox = null;

/* ── Helpers ───────────────────────────────────────────────────────────── */
function formatMB(bytes) {
  if (!Number.isFinite(bytes) || bytes <= 0) return "—";
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function formatDate(iso) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "Dec 25, 2026";
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function stripDigestPrefix(digest) {
  if (typeof digest !== "string") return "";
  return digest.replace(/^sha256:/i, "").trim();
}

function truncateHash(hash) {
  if (!hash || hash.length < 22) return hash || "unavailable";
  return `${hash.slice(0, 12)}...${hash.slice(-9)}`;
}

async function copyText(text, btn) {
  if (!text || !btn) return;
  const original = btn.textContent;
  try {
    await navigator.clipboard.writeText(text);
    btn.textContent = "Copied";
  } catch {
    const tmp = document.createElement("textarea");
    tmp.value = text;
    tmp.style.position = "fixed";
    tmp.style.opacity = "0";
    document.body.appendChild(tmp);
    tmp.select();
    try {
      document.execCommand("copy");
      btn.textContent = "Copied";
    } catch {
      btn.textContent = "Failed";
    }
    tmp.remove();
  }
  window.setTimeout(() => {
    btn.textContent = original;
  }, 1600);
}

/* ── Mobile navigation ─────────────────────────────────────────────────── */
function initMobileNav() {
  const btn = document.getElementById("mobileMenuBtn");
  const panel = document.getElementById("mobileNav");
  if (!btn || !panel) return;

  btn.addEventListener("click", () => {
    const open = btn.getAttribute("aria-expanded") === "true";
    btn.setAttribute("aria-expanded", String(!open));
    panel.hidden = open;
  });

  panel.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      btn.setAttribute("aria-expanded", "false");
      panel.hidden = true;
    });
  });
}

/* ── 3D Damped-Tilt Phone + Swipeable Tabs ─────────────────────────────── */
function setActiveScreen(index) {
  const count = SCREENS.length;
  activeIndex = ((index % count) + count) % count;

  const track = document.getElementById("screenTrack");
  const tabs = document.querySelectorAll(".screen-tab");
  const slides = document.querySelectorAll(".screen-slide");
  const caption = document.getElementById("showcaseCaption");

  if (track) {
    track.style.transform = `translate3d(-${activeIndex * 100}%, 0, 0)`;
  }

  slides.forEach((slide, i) => {
    slide.classList.toggle("is-active", i === activeIndex);
  });

  tabs.forEach((tab, i) => {
    const active = i === activeIndex;
    tab.classList.toggle("is-active", active);
    tab.setAttribute("aria-selected", String(active));
  });

  const screen = SCREENS[activeIndex];
  if (caption) {
    const idxLabel = String(activeIndex + 1).padStart(2, "0");
    caption.textContent = `${idxLabel} / 0${count} — ${screen.title}`;
  }

  sceneState.activeScreen = activeIndex;
  sceneState.targetEnergy = screen.barEnergy;
  sceneState.targetTilt = screen.ringTilt;
}

function initPhoneShowcase() {
  const screenEl = document.getElementById("phoneScreen");
  const track = document.getElementById("screenTrack");
  const tabs = document.querySelectorAll(".screen-tab");
  const expandBtn = document.getElementById("screenExpandBtn");
  const tiltEl = document.getElementById("phoneTilt");
  const heroEl = document.getElementById("overview");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const idx = Number(tab.dataset.tabIndex);
      if (!Number.isNaN(idx)) setActiveScreen(idx);
    });
  });

  if (expandBtn) {
    expandBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      openLightbox(activeIndex);
    });
  }

  if (screenEl && track) {
    let startX = 0;
    let deltaX = 0;
    let dragging = false;
    let moved = false;
    let activePointerId = null;

    screenEl.addEventListener("pointerdown", (e) => {
      if (e.target.closest("#screenExpandBtn")) return;
      dragging = true;
      moved = false;
      activePointerId = e.pointerId;
      startX = e.clientX;
      deltaX = 0;
      track.classList.add("is-dragging");
      try {
        screenEl.setPointerCapture(e.pointerId);
      } catch {
        // Ignore if pointer capture is unavailable
      }
    });

    screenEl.addEventListener("pointermove", (e) => {
      if (!dragging || e.pointerId !== activePointerId) return;
      deltaX = e.clientX - startX;
      if (Math.abs(deltaX) > 6) moved = true;
      const pct = (deltaX / Math.max(screenEl.clientWidth, 1)) * 100;
      track.style.transform = `translate3d(${-activeIndex * 100 + pct}%, 0, 0)`;
    });

    const endDrag = (e) => {
      if (!dragging || (activePointerId !== null && e.pointerId !== activePointerId)) return;
      dragging = false;
      track.classList.remove("is-dragging");
      const threshold = Math.max(38, screenEl.clientWidth * 0.16);
      if (deltaX <= -threshold) {
        setActiveScreen(activeIndex + 1);
      } else if (deltaX >= threshold) {
        setActiveScreen(activeIndex - 1);
      } else {
        setActiveScreen(activeIndex);
        if (!moved && e.type === "pointerup") {
          openLightbox(activeIndex);
        }
      }
      deltaX = 0;
      activePointerId = null;
    };

    screenEl.addEventListener("pointerup", endDrag);
    screenEl.addEventListener("pointercancel", endDrag);

    screenEl.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        setActiveScreen(activeIndex + 1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        setActiveScreen(activeIndex - 1);
      } else if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openLightbox(activeIndex);
      }
    });
  }

  /* Smooth damped mouse tilt for desktop & responsive fallback */
  if (tiltEl && heroEl && !REDUCED_MOTION) {
    let targetRX = 2;
    let targetRY = window.innerWidth > 1024 ? -8 : 0;
    let curRX = targetRX;
    let curRY = targetRY;
    let isHovered = false;
    let heroVisible = true;

    const restRY = () => (window.innerWidth > 1024 ? -8 : 0);

    window.addEventListener("resize", () => {
      if (!isHovered) targetRY = restRY();
    });

    heroEl.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      const rect = heroEl.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      sceneState.pointerX = Math.max(-1, Math.min(1, nx));
      sceneState.pointerY = Math.max(-1, Math.min(1, ny));
      isHovered = true;
      targetRY = restRY() + sceneState.pointerX * 9.5;
      targetRX = 1.5 - sceneState.pointerY * 6.5;
    });

    heroEl.addEventListener("pointerleave", () => {
      isHovered = false;
      sceneState.pointerX = 0;
      sceneState.pointerY = 0;
      targetRX = 2;
      targetRY = restRY();
    });

    const io = new IntersectionObserver(
      (entries) => {
        heroVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    io.observe(heroEl);

    const tickTilt = () => {
      if (heroVisible && !document.hidden) {
        curRX += (targetRX - curRX) * 0.075;
        curRY += (targetRY - curRY) * 0.075;
        tiltEl.style.transform = `rotateX(${curRX.toFixed(3)}deg) rotateY(${curRY.toFixed(3)}deg)`;
      }
      window.requestAnimationFrame(tickTilt);
    };
    window.requestAnimationFrame(tickTilt);
  }
}

/* ── Fullscreen Lightbox ───────────────────────────────────────────────── */
function updateLightboxView(index) {
  const count = SCREENS.length;
  const idx = ((index % count) + count) % count;
  setActiveScreen(idx);

  const screen = SCREENS[idx];
  const img = document.getElementById("lightboxImg");
  const counter = document.getElementById("lightboxCounter");
  const title = document.getElementById("lightboxTitle");
  const caption = document.getElementById("lightboxCaption");

  if (img) {
    img.src = screen.src;
    img.alt = `Lyra ${screen.title} screen`;
  }
  if (counter) counter.textContent = `${String(idx + 1).padStart(2, "0")} / 0${count}`;
  if (title) title.textContent = screen.title;
  if (caption) caption.textContent = screen.caption;
}

function openLightbox(index) {
  const box = document.getElementById("lightbox");
  const closeBtn = document.getElementById("lightboxCloseBtn");
  if (!box) return;

  lastFocusedBeforeLightbox = document.activeElement;
  updateLightboxView(index);
  box.hidden = false;
  document.body.style.overflow = "hidden";
  if (closeBtn) closeBtn.focus();
}

function closeLightbox() {
  const box = document.getElementById("lightbox");
  if (!box || box.hidden) return;
  box.hidden = true;
  document.body.style.overflow = "";
  if (lastFocusedBeforeLightbox && typeof lastFocusedBeforeLightbox.focus === "function") {
    lastFocusedBeforeLightbox.focus();
  }
}

function initLightbox() {
  const box = document.getElementById("lightbox");
  const prevBtn = document.getElementById("lightboxPrevBtn");
  const nextBtn = document.getElementById("lightboxNextBtn");
  const frame = document.getElementById("lightboxFrame");

  document.querySelectorAll("[data-lightbox-open]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.lightboxOpen);
      if (!Number.isNaN(idx)) openLightbox(idx);
    });
  });

  document.querySelectorAll("[data-lightbox-close]").forEach((el) => {
    el.addEventListener("click", closeLightbox);
  });

  if (prevBtn) prevBtn.addEventListener("click", () => updateLightboxView(activeIndex - 1));
  if (nextBtn) nextBtn.addEventListener("click", () => updateLightboxView(activeIndex + 1));

  if (frame) {
    let startX = 0;
    frame.addEventListener("pointerdown", (e) => {
      startX = e.clientX;
    });
    frame.addEventListener("pointerup", (e) => {
      const dx = e.clientX - startX;
      if (dx <= -42) updateLightboxView(activeIndex + 1);
      else if (dx >= 42) updateLightboxView(activeIndex - 1);
    });
  }

  document.addEventListener("keydown", (e) => {
    if (!box || box.hidden) return;
    if (e.key === "Escape") closeLightbox();
    else if (e.key === "ArrowLeft") updateLightboxView(activeIndex - 1);
    else if (e.key === "ArrowRight") updateLightboxView(activeIndex + 1);
  });
}

/* ── Live GitHub Releases Hub ──────────────────────────────────────────── */
function renderRelease(release, sourceLabel) {
  const tag = release.tag_name || FALLBACK_RELEASE.tag_name;
  const dateStr = formatDate(release.published_at || FALLBACK_RELEASE.published_at);
  const assets = Array.isArray(release.assets) ? release.assets : FALLBACK_RELEASE.assets;

  const findAsset = (name) =>
    assets.find((a) => a.name === name) ||
    FALLBACK_RELEASE.assets.find((a) => a.name === name);

  const primary =
    findAsset("app-arm64-v8a-release.apk") ||
    assets.find((a) => a.name && a.name.endsWith(".apk")) ||
    FALLBACK_RELEASE.assets[0];

  document.querySelectorAll("[data-release-version]").forEach((el) => {
    el.textContent = tag;
  });
  document.querySelectorAll("[data-release-date]").forEach((el) => {
    el.textContent = dateStr;
  });
  document.querySelectorAll("[data-primary-download]").forEach((el) => {
    el.href = primary.browser_download_url;
  });
  document.querySelectorAll("[data-primary-size]").forEach((el) => {
    el.textContent = formatMB(primary.size);
  });

  const primarySizeDisplay = document.getElementById("primarySizeDisplay");
  const primaryFilename = document.getElementById("primaryFilename");
  const primaryChecksum = document.getElementById("primaryChecksum");
  const primaryCopyBtn = document.getElementById("primaryCopyBtn");
  const releaseNotesLink = document.getElementById("releaseNotesLink");
  const statusEl = document.getElementById("releaseStatus");

  if (primarySizeDisplay) primarySizeDisplay.textContent = formatMB(primary.size);
  if (primaryFilename) primaryFilename.textContent = primary.name;
  if (releaseNotesLink && release.html_url) releaseNotesLink.href = release.html_url;
  if (statusEl) statusEl.textContent = sourceLabel;

  const primaryHash = stripDigestPrefix(primary.digest);
  if (primaryChecksum) primaryChecksum.textContent = truncateHash(primaryHash);
  if (primaryCopyBtn) {
    primaryCopyBtn.dataset.copyDigest = primaryHash;
    primaryCopyBtn.hidden = !primaryHash;
  }

  /* Secondary drawer variants: always prioritize universal & armeabi-v7a, plus x86_64 if present */
  const variantOrder = [
    "app-universal-release.apk",
    "app-armeabi-v7a-release.apk",
    "app-x86_64-release.apk",
  ];
  const variants = variantOrder
    .map((name) => findAsset(name))
    .filter((asset) => asset && asset.name !== primary.name);

  const list = document.getElementById("variantList");
  if (!list) return;
  list.replaceChildren();

  variants.forEach((asset) => {
    const row = document.createElement("div");
    row.className = "variant-row";

    const info = document.createElement("div");
    const nameEl = document.createElement("div");
    nameEl.className = "mono variant-name";
    nameEl.textContent = asset.name;

    const noteEl = document.createElement("p");
    noteEl.className = "variant-note";
    noteEl.textContent = ASSET_DESCRIPTIONS[asset.name] || "Android release APK";

    info.appendChild(nameEl);
    info.appendChild(noteEl);

    const hash = stripDigestPrefix(asset.digest);
    if (hash) {
      const digestWrap = document.createElement("div");
      digestWrap.className = "variant-digest mono";

      const digestCode = document.createElement("span");
      digestCode.textContent = `SHA-256 ${truncateHash(hash)}`;

      const copyBtn = document.createElement("button");
      copyBtn.type = "button";
      copyBtn.className = "mono copy-btn";
      copyBtn.dataset.copyDigest = hash;
      copyBtn.textContent = "Copy";

      digestWrap.appendChild(digestCode);
      digestWrap.appendChild(copyBtn);
      info.appendChild(digestWrap);
    }

    const sizeEl = document.createElement("span");
    sizeEl.className = "mono variant-size";
    sizeEl.textContent = formatMB(asset.size);

    const dlBtn = document.createElement("a");
    dlBtn.href = asset.browser_download_url;
    dlBtn.className = "btn btn-ghost variant-dl";
    dlBtn.textContent = "Download";

    row.appendChild(info);
    row.appendChild(sizeEl);
    row.appendChild(dlBtn);
    list.appendChild(row);
  });
}

function initReleaseHub() {
  /* Bind copy button delegation once */
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-copy-digest]");
    if (!btn) return;
    copyText(btn.dataset.copyDigest, btn);
  });

  /* Drawer toggle */
  const toggle = document.getElementById("abiDrawerToggle");
  const panel = document.getElementById("abiDrawerPanel");
  const actionText = document.getElementById("drawerActionText");

  if (toggle && panel) {
    toggle.addEventListener("click", () => {
      const expanded = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!expanded));
      panel.hidden = expanded;
      if (actionText) actionText.textContent = expanded ? "Show" : "Hide";
    });
  }

  /* Render fallback immediately so CTAs are always ready */
  renderRelease(FALLBACK_RELEASE, `Release metadata · ${FALLBACK_RELEASE.tag_name}`);

  /* Fetch latest live release from GitHub API */
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 6500);

  fetch("https://api.github.com/repos/opman2011/lyra/releases/latest", {
    headers: { Accept: "application/vnd.github+json" },
    signal: controller.signal,
  })
    .then((res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.json();
    })
    .then((data) => {
      if (data && data.tag_name && Array.isArray(data.assets) && data.assets.length > 0) {
        renderRelease(data, `Live · GitHub Releases`);
      }
    })
    .catch(() => {
      renderRelease(FALLBACK_RELEASE, `Fallback · ${FALLBACK_RELEASE.tag_name}`);
    })
    .finally(() => {
      window.clearTimeout(timeout);
    });
}

/* ── Three.js 0.188.0 Sculptural Acoustic Rings & Bars ─────────────────── */
async function initAcousticScene() {
  const canvas = document.getElementById("acousticCanvas");
  const heroEl = document.getElementById("overview");
  if (!canvas || !heroEl) return;

  try {
    const THREE = await import("https://cdn.jsdelivr.net/npm/three@0.188.0/build/three.module.min.js");

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });

    const isMobile = () => window.innerWidth <= 760;
    const capDPR = () => Math.min(window.devicePixelRatio || 1, isMobile() ? 1.5 : 2);
    renderer.setPixelRatio(capDPR());
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 45);
    camera.position.set(0, 0.35, 8.8);

    /* Procedural dark-studio environment map for crisp metallic reflections */
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color(0x161212);

    const addPanel = (color, intensity, w, h, pos, rot) => {
      const m = new THREE.Mesh(
        new THREE.PlaneGeometry(w, h),
        new THREE.MeshBasicMaterial({
          color: new THREE.Color(color).multiplyScalar(intensity),
          side: THREE.DoubleSide,
        })
      );
      m.position.set(...pos);
      m.rotation.set(...rot);
      envScene.add(m);
    };

    addPanel(0xdcd9d4, 2.2, 8, 2.4, [0, 6.2, 3.5], [Math.PI / 2.2, 0, 0]);
    addPanel(0x3b82f6, 2.6, 5.2, 6.0, [6.5, 1.5, 2.0], [0, -Math.PI / 2.1, 0]);
    addPanel(0x9a9590, 1.15, 7, 5, [-6.5, -1.0, 2.5], [0, Math.PI / 2.3, 0]);
    addPanel(0x2a2525, 0.9, 10, 4, [0, -5.8, 1.0], [-Math.PI / 2, 0, 0]);

    const envRT = pmrem.fromScene(envScene, 0.04);
    scene.environment = envRT.texture;
    pmrem.dispose();

    /* Subtle physical lights */
    const keyLight = new THREE.DirectionalLight(0xeae6e1, 1.7);
    keyLight.position.set(-4.2, 5.4, 6.0);
    scene.add(keyLight);

    const cobaltRim = new THREE.DirectionalLight(0x3b82f6, 2.1);
    cobaltRim.position.set(5.5, 1.8, -2.5);
    scene.add(cobaltRim);

    const fillLight = new THREE.AmbientLight(0x282323, 1.1);
    scene.add(fillLight);

    const sculpture = new THREE.Group();
    scene.add(sculpture);

    /* Shared materials */
    const brushedMetalMat = new THREE.MeshStandardMaterial({
      color: 0x3b3736,
      metalness: 0.92,
      roughness: 0.27,
    });

    const smokedGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0x1c1919,
      metalness: 0.48,
      roughness: 0.14,
      transparent: true,
      opacity: 0.48,
      clearcoat: 1.0,
      clearcoatRoughness: 0.12,
    });

    const cobaltRingMat = new THREE.MeshStandardMaterial({
      color: 0x3b82f6,
      emissive: 0x1e4ea8,
      emissiveIntensity: 0.48,
      metalness: 0.72,
      roughness: 0.22,
    });

    /* Concentric sculptural acoustic rings */
    const outerRing = new THREE.Mesh(new THREE.TorusGeometry(2.95, 0.075, 22, 128), brushedMetalMat);
    outerRing.rotation.set(0.42, -0.35, 0);
    sculpture.add(outerRing);

    const outerBevel = new THREE.Mesh(new THREE.TorusGeometry(2.74, 0.018, 12, 128), brushedMetalMat);
    outerRing.add(outerBevel);

    const glassRing = new THREE.Mesh(new THREE.TorusGeometry(2.38, 0.115, 24, 120), smokedGlassMat);
    glassRing.rotation.set(-0.28, 0.48, 0.12);
    sculpture.add(glassRing);

    const rimHairline = new THREE.Mesh(new THREE.TorusGeometry(2.05, 0.016, 12, 128), cobaltRingMat);
    rimHairline.rotation.set(0.18, -0.15, 0);
    sculpture.add(rimHairline);

    /* Radial precision audio bars (single InstancedMesh draw call) */
    const barCount = 72;
    const barRadius = 1.98;
    const barGeo = new THREE.BoxGeometry(0.028, 1, 0.048);
    const barMat = new THREE.MeshStandardMaterial({
      color: 0x5c5754,
      metalness: 0.85,
      roughness: 0.28,
    });
    const barsMesh = new THREE.InstancedMesh(barGeo, barMat, barCount);
    const barGroup = new THREE.Group();
    barGroup.rotation.set(0.18, -0.15, 0);
    barGroup.add(barsMesh);
    sculpture.add(barGroup);

    const barAccentColor = new THREE.Color(0x3b82f6);
    const barBaseColor = new THREE.Color(0x524e4c);
    const tmpColor = new THREE.Color();
    for (let i = 0; i < barCount; i++) {
      const t = Math.pow(0.5 + 0.5 * Math.sin((i / barCount) * Math.PI * 2 - 0.6), 4);
      tmpColor.lerpColors(barBaseColor, barAccentColor, t * 0.72);
      barsMesh.setColorAt(i, tmpColor);
    }
    if (barsMesh.instanceColor) barsMesh.instanceColor.needsUpdate = true;

    /* Precision dial ticks on outer ring (single InstancedMesh draw call) */
    const tickCount = 60;
    const tickGeo = new THREE.BoxGeometry(0.014, 0.08, 0.02);
    const tickMesh = new THREE.InstancedMesh(tickGeo, brushedMetalMat, tickCount);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < tickCount; i++) {
      const a = (i / tickCount) * Math.PI * 2;
      const major = i % 5 === 0 ? 1.55 : 0.72;
      dummy.position.set(Math.cos(a) * 3.12, Math.sin(a) * 3.12, 0);
      dummy.rotation.set(0, 0, a - Math.PI / 2);
      dummy.scale.set(1, major, 1);
      dummy.updateMatrix();
      tickMesh.setMatrixAt(i, dummy.matrix);
    }
    tickMesh.instanceMatrix.needsUpdate = true;
    outerRing.add(tickMesh);

    const placeSculpture = () => {
      const width = heroEl.clientWidth;
      const height = heroEl.clientHeight;
      if (width === 0 || height === 0) return;

      renderer.setPixelRatio(capDPR());
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();

      if (width > 1024) {
        sculpture.position.set(2.22, 0.08, -0.35);
        sculpture.scale.setScalar(1.0);
      } else if (width > 760) {
        sculpture.position.set(0.0, -0.95, -0.8);
        sculpture.scale.setScalar(0.92);
      } else {
        sculpture.position.set(0.0, -1.22, -1.25);
        sculpture.scale.setScalar(0.76);
      }
    };

    placeSculpture();
    window.addEventListener("resize", placeSculpture);

    let heroVisible = true;
    const io = new IntersectionObserver(
      (entries) => {
        heroVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 }
    );
    io.observe(heroEl);

    let curEnergy = sceneState.targetEnergy;
    let curTilt = sceneState.targetTilt;
    let smoothPX = 0;
    let smoothPY = 0;

    const renderFrame = (timeMs) => {
      const t = timeMs * 0.001;
      curEnergy += (sceneState.targetEnergy - curEnergy) * 0.045;
      curTilt += (sceneState.targetTilt - curTilt) * 0.045;
      smoothPX += (sceneState.pointerX - smoothPX) * 0.05;
      smoothPY += (sceneState.pointerY - smoothPY) * 0.05;

      outerRing.rotation.z = t * 0.08 + curTilt * 0.4;
      outerRing.rotation.y = -0.35 + smoothPX * 0.16;
      outerRing.rotation.x = 0.42 + smoothPY * 0.1;

      glassRing.rotation.z = -t * 0.12 - curTilt * 0.6;
      glassRing.rotation.x = -0.28 + Math.sin(t * 0.35) * 0.05 + smoothPY * 0.14;
      glassRing.rotation.y = 0.48 + smoothPX * 0.18;

      rimHairline.rotation.z = t * 0.05;
      barGroup.rotation.z = t * 0.05;
      barGroup.rotation.y = -0.15 + smoothPX * 0.12;
      rimHairline.rotation.y = barGroup.rotation.y;

      for (let i = 0; i < barCount; i++) {
        const angle = (i / barCount) * Math.PI * 2;
        const waveA = Math.sin(angle * 3.0 + t * 1.45);
        const waveB = Math.sin(angle * 7.0 - t * 2.1);
        const waveC = Math.cos(angle * 2.0 + t * 0.6);
        const mag = Math.max(0.12, (0.32 + 0.24 * waveA + 0.14 * waveB + 0.1 * waveC) * curEnergy);
        const r = barRadius + mag * 0.22;

        dummy.position.set(Math.cos(angle) * r, Math.sin(angle) * r, 0);
        dummy.rotation.set(0, 0, angle - Math.PI / 2);
        dummy.scale.set(1, mag, 1);
        dummy.updateMatrix();
        barsMesh.setMatrixAt(i, dummy.matrix);
      }
      barsMesh.instanceMatrix.needsUpdate = true;

      renderer.render(scene, camera);
    };

    if (REDUCED_MOTION) {
      renderFrame(1200);
      return;
    }

    const animate = (timeMs) => {
      if (heroVisible && !document.hidden) {
        renderFrame(timeMs);
      }
      window.requestAnimationFrame(animate);
    };
    window.requestAnimationFrame(animate);
  } catch {
    heroEl.classList.add("no-webgl");
  }
}

/* ── Boot ──────────────────────────────────────────────────────────────── */
initMobileNav();
initPhoneShowcase();
initLightbox();
initReleaseHub();
initAcousticScene();
