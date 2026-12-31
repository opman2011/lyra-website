const SCREENS = [
  {
    key: "player",
    short: "Player",
    title: "Now Playing",
    desktopSrc: "./screenshots/desktop-player.webp",
    desktopTitle: "Now Playing Overlay",
    desktopAlt:
      "Lyra v2.5.0 Windows Desktop Now Playing overlay with full-bleed square cover art, Smart Glass synced lyrics panel, and bottom playback bar",
    desktopCaption:
      "Full Windows Desktop Now Playing overlay with full-bleed square cover art, Smart Glass synced lyrics panel, and full-width playback bar.",
    mobileSrc: "./screenshots/now-playing.jpg",
    mobileTitle: "Now Playing",
    mobileCaption:
      "Artwork sheet with progress scrubber, download, share, favorite, lyrics, queue, and equalizer controls.",
    barEnergy: 1.0,
    ringTilt: 0.0,
  },
  {
    key: "home",
    short: "Home",
    title: "Home",
    desktopSrc: "./screenshots/desktop-home.webp",
    desktopTitle: "Home & Sidebar",
    desktopAlt:
      "Lyra v2.5.0 Windows Desktop Home screen with sidebar navigation, Quick Picks, Daily Mixes, Made For You, and playback bar",
    desktopCaption:
      "Windows Desktop shell featuring left sidebar playlists, Quick Picks, auto 2x2 Daily Mix collages, Made For You, and full playback controls.",
    mobileSrc: "./screenshots/home.jpg",
    mobileTitle: "Home",
    mobileCaption:
      "Fresh Discoveries, listening-based recommendations, Featured Playlists, and bottom navigation bar.",
    barEnergy: 0.72,
    ringTilt: 0.22,
  },
  {
    key: "lyrics",
    short: "Lyrics",
    title: "Synced Lyrics",
    desktopSrc: "./screenshots/desktop-lyrics.webp",
    desktopTitle: "Side Lyrics Panel",
    desktopAlt:
      "Lyra v2.5.0 Windows Desktop Home view with slide-over synced lyrics panel open",
    desktopCaption:
      "Real-time .lrc synced lyrics docked in the right Smart Glass panel beside your browsing view, toggled with L.",
    mobileSrc: "./screenshots/lyrics.jpg",
    mobileTitle: "Synced Lyrics",
    mobileCaption:
      "Time-aligned scrolling lyrics with active-line highlight and manual refresh control.",
    barEnergy: 0.85,
    ringTilt: -0.2,
  },
  {
    key: "vault",
    short: "Vault",
    title: "Offline Vault",
    desktopSrc: "./screenshots/desktop-vault.webp",
    desktopTitle: "Offline Vault & Queue",
    desktopAlt:
      "Lyra v2.5.0 Windows Desktop Library Offline Vault tab alongside the 3-tier Queue panel with Smart Autoplay",
    desktopCaption:
      "Offline Vault track list with 1-tap Play All paired beside the 3-tier Queue (Now Playing, User Queue, Context, Autoplay).",
    mobileSrc: "./screenshots/library.jpg",
    mobileTitle: "Offline Vault",
    mobileCaption:
      "Library tab filtered to Offline Vault with Play All control and locally cached tracks.",
    barEnergy: 0.6,
    ringTilt: 0.14,
  },
];

const ACCENT_PRESETS = {
  cobalt: { name: "Cobalt", hex: 0x3b82f6, emissive: 0x1e4ea8, css: "#3b82f6", bg: "#191414" },
  emerald: { name: "Emerald", hex: 0x10b981, emissive: 0x065f46, css: "#10b981", bg: "#101715" },
  crimson: { name: "Crimson", hex: 0xef4444, emissive: 0x991b1b, css: "#ef4444", bg: "#171113" },
  violet: { name: "Violet", hex: 0xa855f7, emissive: 0x6b21a8, css: "#a855f7", bg: "#13111c" },
  amber: { name: "Amber Vinyl", hex: 0xf59e0b, emissive: 0x92400e, css: "#f59e0b", bg: "#181411" },
  cyan: { name: "Arctic Cyan", hex: 0x06b6d4, emissive: 0x155e75, css: "#06b6d4", bg: "#0f171e" },
  sakura: { name: "Sakura Dusk", hex: 0xf472b6, emissive: 0x9d174d, css: "#f472b6", bg: "#1a1318" },
  copper: { name: "Copper Sunset", hex: 0xf97316, emissive: 0x9a3412, css: "#f97316", bg: "#1a1512" },
  monochrome: { name: "Monochrome Studio", hex: 0xe5e7eb, emissive: 0x4b5563, css: "#e5e7eb", bg: "#121212" },
  sapphire: { name: "Midnight Sapphire", hex: 0x38bdf8, emissive: 0x075985, css: "#38bdf8", bg: "#0c1322" },
};

const FALLBACK_RELEASE = {
  tag_name: "v2.6.0",
  published_at: "2026-12-31T00:00:00Z",
  html_url: "https://github.com/opman2011/lyra/releases/tag/v2.6.0",
  body: [
    "## What's New in Lyra v2.6.0",
    "- **Multi-Account Switcher & Account Deletion:** Save up to 5 accounts per device, switch in 2 taps, or delete your account directly from Profile & Settings.",
    "- **12 Customizable Themes & Wave Reveal:** 6 new themes (Amber Vinyl, Arctic Cyan, Sakura Dusk, Copper Sunset, Monochrome Studio, Midnight Sapphire) with a silent circular wave transition.",
    "- **Rolling Odometer Stats & Smooth Scrolling:** Animated Listening Time & Total Plays, 90Hz/120Hz Android display support, and fluid spring scrolling.",
    "- **Sleep Timer Fade-Out, Offline Likes & Auto-Offline:** 60-second ease-out sleep fade, instant offline likes that sync on reconnect, Smart Auto-Offline mode, and permanent All-Time Top 5 with Repeat-One counting.",
    "### Which File to Download",
    "- **Windows PC:** `Lyra-v2.6.0-Windows-Setup.exe` (recommended installer; if Windows SmartScreen appears, click **More info -> Run anyway**), or `Lyra-v2.6.0-Windows-Portable.zip` for portable use.",
    "- **Android:** `app-arm64-v8a-release.apk` (recommended for most modern phones), `app-universal-release.apk` if unsure, or `app-armeabi-v7a-release.apk` for older 32-bit phones.",
  ].join("\n"),
  assets: [
    {
      name: "Lyra-v2.6.0-Windows-Setup.exe",
      size: 19856259,
      browser_download_url:
        "https://github.com/opman2011/lyra/releases/download/v2.6.0/Lyra-v2.6.0-Windows-Setup.exe",
    },
    {
      name: "Lyra-v2.6.0-Windows-Portable.zip",
      size: 24748490,
      browser_download_url:
        "https://github.com/opman2011/lyra/releases/download/v2.6.0/Lyra-v2.6.0-Windows-Portable.zip",
    },
    {
      name: "app-arm64-v8a-release.apk",
      size: 29605614,
      browser_download_url:
        "https://github.com/opman2011/lyra/releases/download/v2.6.0/app-arm64-v8a-release.apk",
    },
    {
      name: "app-universal-release.apk",
      size: 80583368,
      browser_download_url:
        "https://github.com/opman2011/lyra/releases/download/v2.6.0/app-universal-release.apk",
    },
    {
      name: "app-armeabi-v7a-release.apk",
      size: 27235438,
      browser_download_url:
        "https://github.com/opman2011/lyra/releases/download/v2.6.0/app-armeabi-v7a-release.apk",
    },
    {
      name: "app-x86_64-release.apk",
      size: 30824244,
      browser_download_url:
        "https://github.com/opman2011/lyra/releases/download/v2.6.0/app-x86_64-release.apk",
    },
  ],
};

const ANDROID_DESCRIPTIONS = {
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
  paused: REDUCED_MOTION,
  accentKey: "cobalt",
  onAccentChange: null,
};

let activeIndex = 0;
let activePlatform = "windows";
let detectedOS = null;
let lightboxPlatform = "desktop";
let lightboxIndex = 0;
let currentReleaseAssets = {
  windowsSetup: FALLBACK_RELEASE.assets[0],
  windowsPortable: FALLBACK_RELEASE.assets[1],
  androidPrimary: FALLBACK_RELEASE.assets[2],
};
let lastFocusedBeforeLightbox = null;

/* Helpers */
function formatMB(bytes) {
  if (!Number.isFinite(bytes) || bytes <= 0) return "--";
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function formatDate(iso) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "Dec 27, 2026";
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
  return `${hash.slice(0, 12)}...${hash.slice(-10)}`;
}

function safeReleaseUrl(url) {
  try {
    const parsed = new URL(String(url));
    if (parsed.protocol === "https:" && parsed.hostname === "github.com") {
      return parsed.href;
    }
  } catch {
    // Fallback below
  }
  return FALLBACK_RELEASE.html_url;
}

function runWithViewTransition(updateFn) {
  if (REDUCED_MOTION || typeof document.startViewTransition !== "function") {
    updateFn();
    return;
  }
  const vt = document.startViewTransition(() => {
    updateFn();
  });
  vt.ready.catch(() => {});
}

function detectVisitorOS() {
  const ua = navigator.userAgent || "";
  const platform =
    navigator.userAgentData && typeof navigator.userAgentData.platform === "string"
      ? navigator.userAgentData.platform
      : navigator.platform || "";
  if (/android/i.test(ua) || /android/i.test(platform)) return "android";
  if (/win/i.test(platform) || /windows/i.test(ua)) return "windows";
  return null;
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

/* Mobile Navigation */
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

/* Theme Accent Swatch Control + Silent 700ms Spam-Proof Circular Wave Engine */
const THEME_WAVE_DURATION_MS = 700;
const THEME_WAVE_MAX_LAYERS = 4;
const activeThemeWaves = [];

function spawnThemeWave(preset, clientX, clientY) {
  if (REDUCED_MOTION) return;
  const layer = document.getElementById("themeWaveLayer");
  if (!layer || typeof Element.prototype.animate !== "function") return;

  const vw = window.innerWidth || document.documentElement.clientWidth || 1280;
  const vh = window.innerHeight || document.documentElement.clientHeight || 720;
  const x = Number.isFinite(clientX) ? clientX : vw / 2;
  const y = Number.isFinite(clientY) ? clientY : vh / 2;
  const maxR = Math.hypot(Math.max(x, vw - x), Math.max(y, vh - y)) + 16;

  // Cap overlapping waves at 4 so rapid spam stays silky with zero DOM leaks.
  while (activeThemeWaves.length >= THEME_WAVE_MAX_LAYERS) {
    const oldest = activeThemeWaves.shift();
    oldest.cleanup();
  }

  const wrap = document.createElement("div");
  const fill = document.createElement("div");
  fill.className = "theme-wave-fill";
  fill.style.background = `radial-gradient(circle at ${x}px ${y}px, transparent 0%, ${preset.css}26 62%, ${preset.bg}e8 92%, ${preset.css}99 100%)`;

  const ring = document.createElement("div");
  ring.className = "theme-wave-ring";
  ring.style.left = `${x - 1}px`;
  ring.style.top = `${y - 1}px`;
  ring.style.borderColor = preset.css;
  ring.style.boxShadow = `0 0 0 1px ${preset.css}55`;

  wrap.appendChild(fill);
  wrap.appendChild(ring);
  layer.appendChild(wrap);

  const fillAnim = fill.animate(
    [
      { clipPath: `circle(0px at ${x}px ${y}px)`, opacity: 0.92 },
      { clipPath: `circle(${maxR * 0.65}px at ${x}px ${y}px)`, opacity: 0.5, offset: 0.62 },
      { clipPath: `circle(${maxR}px at ${x}px ${y}px)`, opacity: 0 },
    ],
    {
      duration: THEME_WAVE_DURATION_MS,
      easing: "cubic-bezier(0.22, 1, 0.36, 1)",
      fill: "forwards",
    }
  );

  const ringAnim = ring.animate(
    [
      { transform: "scale(1)", opacity: 0.85 },
      { transform: `scale(${maxR})`, opacity: 0 },
    ],
    {
      duration: THEME_WAVE_DURATION_MS,
      easing: "cubic-bezier(0.22, 1, 0.36, 1)",
      fill: "forwards",
    }
  );

  let cleaned = false;
  let fallbackTimer = 0;
  const entry = {
    cleanup() {
      if (cleaned) return;
      cleaned = true;
      if (fallbackTimer) window.clearTimeout(fallbackTimer);
      try { fillAnim.cancel(); } catch {}
      try { ringAnim.cancel(); } catch {}
      wrap.remove();
      const idx = activeThemeWaves.indexOf(entry);
      if (idx !== -1) activeThemeWaves.splice(idx, 1);
    },
  };

  activeThemeWaves.push(entry);
  fillAnim.onfinish = () => entry.cleanup();
  fillAnim.oncancel = () => entry.cleanup();
  fallbackTimer = window.setTimeout(() => entry.cleanup(), THEME_WAVE_DURATION_MS + 120);
}

function initAccentSwatches() {
  const buttons = document.querySelectorAll("[data-accent-choice]");
  const initialAttr = document.documentElement.getAttribute("data-accent");
  const initialKey = ACCENT_PRESETS[initialAttr] ? initialAttr : "cobalt";

  const syncButtons = (key) => {
    buttons.forEach((b) => {
      const active = b.dataset.accentChoice === key;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-pressed", String(active));
    });
  };

  sceneState.accentKey = initialKey;
  syncButtons(initialKey);

  const applyAccent = (key, event, sourceBtn) => {
    const preset = ACCENT_PRESETS[key];
    if (!preset || sceneState.accentKey === key) return;

    let originX = window.innerWidth / 2;
    let originY = window.innerHeight / 2;
    if (event && event.clientX > 0 && event.clientY > 0) {
      originX = event.clientX;
      originY = event.clientY;
    } else if (sourceBtn) {
      const rect = sourceBtn.getBoundingClientRect();
      originX = rect.left + rect.width / 2;
      originY = rect.top + rect.height / 2;
    }

    sceneState.accentKey = key;
    document.documentElement.setAttribute("data-accent", key);
    try {
      window.localStorage.setItem("lyra-accent", key);
    } catch {
      // Ignore storage failures in private browsing.
    }
    syncButtons(key);
    if (typeof sceneState.onAccentChange === "function") {
      sceneState.onAccentChange(preset);
    }
    spawnThemeWave(preset, originX, originY);
  };

  buttons.forEach((btn) => {
    btn.addEventListener("click", (e) =>
      applyAccent(btn.dataset.accentChoice, e, btn)
    );
  });
}

/* Platform Selection (Hero, Download Hub, Install Guide) */
function syncHeroPrimaryCta() {
  const cta = document.getElementById("heroPrimaryCta");
  const label = document.getElementById("heroPrimaryLabel");
  const size = document.getElementById("heroPrimarySize");
  const detectedEl = document.getElementById("osDetectedNote");

  if (!cta || !label || !size) return;

  if (activePlatform === "android") {
    const asset = currentReleaseAssets.androidPrimary;
    cta.href = safeReleaseUrl(asset.browser_download_url);
    label.textContent = "Download APK";
    size.textContent = formatMB(asset.size);
  } else {
    const asset = currentReleaseAssets.windowsSetup;
    cta.href = safeReleaseUrl(asset.browser_download_url);
    label.textContent = "Download for Windows";
    size.textContent = formatMB(asset.size);
  }

  if (detectedEl) {
    if (detectedOS === activePlatform) {
      detectedEl.textContent = "Detected for this device";
    } else if (detectedOS === "android") {
      detectedEl.textContent = "Android detected";
    } else if (detectedOS === "windows") {
      detectedEl.textContent = "Windows detected";
    } else {
      detectedEl.textContent = "";
    }
  }
}

function setSelectedPlatform(platform) {
  activePlatform = platform === "android" ? "android" : "windows";

  document.querySelectorAll("[data-platform-switch]").forEach((btn) => {
    const active = btn.dataset.platformSwitch === activePlatform;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", String(active));
  });

  document.querySelectorAll("[data-hub-platform]").forEach((btn) => {
    const active = btn.dataset.hubPlatform === activePlatform;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-selected", String(active));
  });

  const winHub = document.getElementById("hubPanelWindows");
  const andHub = document.getElementById("hubPanelAndroid");
  if (winHub) winHub.hidden = activePlatform !== "windows";
  if (andHub) andHub.hidden = activePlatform !== "android";

  document.querySelectorAll("[data-install-platform]").forEach((btn) => {
    const active = btn.dataset.installPlatform === activePlatform;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", String(active));
  });

  const winInstall = document.getElementById("installWindowsPanel");
  const andInstall = document.getElementById("installAndroidPanel");
  if (winInstall) winInstall.hidden = activePlatform !== "windows";
  if (andInstall) andInstall.hidden = activePlatform !== "android";

  syncHeroPrimaryCta();
}

function initPlatformSwitching() {
  detectedOS = detectVisitorOS();
  setSelectedPlatform(detectedOS === "android" ? "android" : "windows");

  document.querySelectorAll("[data-platform-switch]").forEach((btn) => {
    btn.addEventListener("click", () => setSelectedPlatform(btn.dataset.platformSwitch));
  });
  document.querySelectorAll("[data-hub-platform]").forEach((btn) => {
    btn.addEventListener("click", () => setSelectedPlatform(btn.dataset.hubPlatform));
  });
  document.querySelectorAll("[data-install-platform]").forEach((btn) => {
    btn.addEventListener("click", () => setSelectedPlatform(btn.dataset.installPlatform));
  });
}

/* Synchronized 3D Hardware Showcase */
function setActiveScreen(index, useVT = true) {
  const count = SCREENS.length;
  const nextIdx = ((index % count) + count) % count;
  const changed = nextIdx !== activeIndex;
  activeIndex = nextIdx;

  const update = () => {
    const laptopImg = document.getElementById("laptopScreenImg");
    const track = document.getElementById("screenTrack");
    const tabs = document.querySelectorAll(".screen-tab");
    const slides = document.querySelectorAll(".screen-slide");
    const caption = document.getElementById("showcaseCaption");
    const screen = SCREENS[activeIndex];

    if (laptopImg) {
      laptopImg.src = screen.desktopSrc;
      laptopImg.alt = screen.desktopAlt;
    }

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

    if (caption) {
      const idxLabel = String(activeIndex + 1).padStart(2, "0");
      caption.textContent = `${idxLabel} / 0${count} \u00B7 ${screen.title}`;
    }

    sceneState.activeScreen = activeIndex;
    sceneState.targetEnergy = screen.barEnergy;
    sceneState.targetTilt = screen.ringTilt;
  };

  if (useVT && changed) {
    const laptopImg = document.getElementById("laptopScreenImg");
    if (laptopImg) laptopImg.style.viewTransitionName = "laptop-screen";
    const phoneEl = document.getElementById("phoneScreen");
    if (phoneEl) phoneEl.style.viewTransitionName = "phone-screen";

    if (!REDUCED_MOTION && typeof document.startViewTransition === "function") {
      const vt = document.startViewTransition(() => update());
      vt.ready.catch(() => {});
      vt.finished.finally(() => {
        if (laptopImg) laptopImg.style.viewTransitionName = "";
        if (phoneEl) phoneEl.style.viewTransitionName = "";
      });
    } else {
      update();
      if (laptopImg) laptopImg.style.viewTransitionName = "";
      if (phoneEl) phoneEl.style.viewTransitionName = "";
    }
  } else {
    update();
  }
}

function initHardwareShowcase() {
  const stage = document.getElementById("hardwareStage");
  const parallaxEl = document.getElementById("hardwareParallax");
  const laptopBtn = document.getElementById("laptopScreenBtn");
  const screenEl = document.getElementById("phoneScreen");
  const track = document.getElementById("screenTrack");
  const tabs = document.querySelectorAll(".screen-tab");
  const expandBtn = document.getElementById("screenExpandBtn");
  const heroEl = document.getElementById("overview");
  const modeBtns = document.querySelectorAll("[data-device-mode]");
  const motionBtn = document.getElementById("motionToggleBtn");
  const motionLabel = document.getElementById("motionToggleLabel");

  /* All | Windows PC | Android view toggle */
  modeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.dataset.deviceMode;
      if (!stage || !mode) return;
      runWithViewTransition(() => {
        stage.setAttribute("data-device-mode", mode);
        modeBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", String(active));
        });
      });
    });
  });

  /* Accessible Pause/Play control for the spinning 3D precision disc */
  if (motionBtn && motionLabel) {
    const syncMotionBtn = () => {
      motionLabel.textContent = sceneState.paused ? "Play" : "Pause";
      motionBtn.setAttribute(
        "aria-label",
        sceneState.paused ? "Resume spinning background disc" : "Pause spinning background disc"
      );
      const svgPath = motionBtn.querySelector("path");
      if (svgPath) {
        svgPath.setAttribute(
          "d",
          sceneState.paused ? "M3.25 2l6.5 4-6.5 4V2z" : "M3.25 2.25v7.5M8.75 2.25v7.5"
        );
      }
    };
    syncMotionBtn();
    motionBtn.addEventListener("click", () => {
      sceneState.paused = !sceneState.paused;
      syncMotionBtn();
    });
  }

  /* 01 / 04 screen switcher tabs */
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const idx = Number(tab.dataset.tabIndex);
      if (!Number.isNaN(idx)) setActiveScreen(idx, true);
    });
  });

  if (laptopBtn) {
    laptopBtn.addEventListener("click", () => openLightbox("desktop", activeIndex));
  }

  if (expandBtn) {
    expandBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      openLightbox("mobile", activeIndex);
    });
  }

  /* Touch swipe + keyboard controls on foreground 3D phone screen */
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
        // Ignore if unavailable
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
      const threshold = Math.max(32, screenEl.clientWidth * 0.16);
      if (deltaX <= -threshold) {
        setActiveScreen(activeIndex + 1, false);
      } else if (deltaX >= threshold) {
        setActiveScreen(activeIndex - 1, false);
      } else {
        setActiveScreen(activeIndex, false);
        if (!moved && e.type === "pointerup") {
          openLightbox("mobile", activeIndex);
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
        setActiveScreen(activeIndex + 1, true);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        setActiveScreen(activeIndex - 1, true);
      } else if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openLightbox("mobile", activeIndex);
      }
    });
  }

  /* Tightly clamped damped 3D depth parallax for desktop pointer */
  if (parallaxEl && heroEl && !REDUCED_MOTION) {
    const restRY = () => (window.innerWidth > 1080 ? -6.5 : 0);
    const restRX = () => (window.innerWidth > 1080 ? 2.8 : 0);
    let targetRX = restRX();
    let targetRY = restRY();
    let curRX = targetRX;
    let curRY = targetRY;
    let curPX = 0;
    let curPY = 0;
    let heroVisible = true;
    let hovering = false;

    window.addEventListener("resize", () => {
      if (!hovering) {
        targetRX = restRX();
        targetRY = restRY();
      }
    });

    heroEl.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse" || window.innerWidth <= 760) return;
      const rect = heroEl.getBoundingClientRect();
      const nx = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width - 0.5) * 2));
      const ny = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height - 0.5) * 2));
      sceneState.pointerX = nx;
      sceneState.pointerY = ny;
      hovering = true;
      targetRY = restRY() + nx * 6.5;
      targetRX = restRX() - ny * 4.5;
    });

    heroEl.addEventListener("pointerleave", () => {
      hovering = false;
      sceneState.pointerX = 0;
      sceneState.pointerY = 0;
      targetRX = restRX();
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
        curRX += (targetRX - curRX) * 0.08;
        curRY += (targetRY - curRY) * 0.08;
        curPX += (sceneState.pointerX * 9 - curPX) * 0.08;
        curPY += (sceneState.pointerY * 6 - curPY) * 0.08;

        parallaxEl.style.setProperty("--tilt-rx", `${curRX.toFixed(3)}deg`);
        parallaxEl.style.setProperty("--tilt-ry", `${curRY.toFixed(3)}deg`);
        parallaxEl.style.setProperty("--par-x", `${curPX.toFixed(2)}px`);
        parallaxEl.style.setProperty("--par-y", `${curPY.toFixed(2)}px`);
      }
      window.requestAnimationFrame(tickTilt);
    };
    window.requestAnimationFrame(tickTilt);
  }
}

/* Native <dialog> Fullscreen Lightbox */
function updateLightboxView(platform, index) {
  lightboxPlatform = platform === "mobile" ? "mobile" : "desktop";
  const count = SCREENS.length;
  lightboxIndex = ((index % count) + count) % count;
  const screen = SCREENS[lightboxIndex];

  const img = document.getElementById("lightboxImg");
  const frame = document.getElementById("lightboxFrame");
  const platBadge = document.getElementById("lightboxPlatform");
  const counter = document.getElementById("lightboxCounter");
  const title = document.getElementById("lightboxTitle");
  const caption = document.getElementById("lightboxCaption");

  const isDesktop = lightboxPlatform === "desktop";

  if (frame) {
    frame.classList.toggle("is-desktop", isDesktop);
    frame.classList.toggle("is-mobile", !isDesktop);
  }

  if (img) {
    img.src = isDesktop ? screen.desktopSrc : screen.mobileSrc;
    img.alt = isDesktop ? screen.desktopAlt : `Lyra Android ${screen.mobileTitle} screen`;
    img.width = isDesktop ? 2880 : 461;
    img.height = isDesktop ? 1800 : 1024;
  }

  if (platBadge) platBadge.textContent = isDesktop ? "WINDOWS PC" : "ANDROID";
  if (counter) counter.textContent = `${String(lightboxIndex + 1).padStart(2, "0")} / 0${count}`;
  if (title) title.textContent = isDesktop ? screen.desktopTitle : screen.mobileTitle;
  if (caption) caption.textContent = isDesktop ? screen.desktopCaption : screen.mobileCaption;

  document.querySelectorAll("[data-lightbox-plat]").forEach((btn) => {
    const active = btn.dataset.lightboxPlat === lightboxPlatform;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", String(active));
  });

  setActiveScreen(lightboxIndex, false);
}

function openLightbox(platform, index) {
  const dialog = document.getElementById("lightbox");
  const closeBtn = document.getElementById("lightboxCloseBtn");
  if (!dialog) return;

  lastFocusedBeforeLightbox = document.activeElement;
  updateLightboxView(platform, index);

  if (typeof dialog.showModal === "function") {
    if (!dialog.open) dialog.showModal();
  } else {
    dialog.setAttribute("open", "");
  }
  if (closeBtn) closeBtn.focus();
}

function initLightbox() {
  const dialog = document.getElementById("lightbox");
  const prevBtn = document.getElementById("lightboxPrevBtn");
  const nextBtn = document.getElementById("lightboxNextBtn");
  const frame = document.getElementById("lightboxFrame");
  if (!dialog) return;

  document.querySelectorAll("[data-lightbox-platform][data-lightbox-index]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const plat = btn.dataset.lightboxPlatform;
      const idx = Number(btn.dataset.lightboxIndex);
      if (!Number.isNaN(idx)) openLightbox(plat, idx);
    });
  });

  document.querySelectorAll("[data-lightbox-plat]").forEach((btn) => {
    btn.addEventListener("click", () => {
      updateLightboxView(btn.dataset.lightboxPlat, lightboxIndex);
    });
  });

  if (prevBtn) prevBtn.addEventListener("click", () => updateLightboxView(lightboxPlatform, lightboxIndex - 1));
  if (nextBtn) nextBtn.addEventListener("click", () => updateLightboxView(lightboxPlatform, lightboxIndex + 1));

  /* Backdrop click fallback where closedby="any" is unsupported */
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog && typeof dialog.close === "function") {
      dialog.close();
    }
  });

  dialog.addEventListener("close", () => {
    if (lastFocusedBeforeLightbox && typeof lastFocusedBeforeLightbox.focus === "function") {
      lastFocusedBeforeLightbox.focus();
    }
  });

  if (frame) {
    let startX = 0;
    frame.addEventListener("pointerdown", (e) => {
      startX = e.clientX;
    });
    frame.addEventListener("pointerup", (e) => {
      const dx = e.clientX - startX;
      if (dx <= -42) updateLightboxView(lightboxPlatform, lightboxIndex + 1);
      else if (dx >= 42) updateLightboxView(lightboxPlatform, lightboxIndex - 1);
    });
  }

  document.addEventListener("keydown", (e) => {
    if (!dialog.open) return;
    if (e.key === "ArrowLeft") updateLightboxView(lightboxPlatform, lightboxIndex - 1);
    else if (e.key === "ArrowRight") updateLightboxView(lightboxPlatform, lightboxIndex + 1);
  });
}

/* Safe Markdown-subset renderer for GitHub Release Notes (safe DOM nodes only) */
function appendInlineFormatted(parent, rawText) {
  const tokenRegex = /(\*\*[^*]+\*\*|`[^`]+`)/g;
  let lastIdx = 0;
  let match;
  while ((match = tokenRegex.exec(rawText)) !== null) {
    if (match.index > lastIdx) {
      parent.appendChild(document.createTextNode(rawText.slice(lastIdx, match.index)));
    }
    const token = match[0];
    if (token.startsWith("**") && token.endsWith("**")) {
      const strong = document.createElement("strong");
      strong.className = "rn-strong";
      strong.textContent = token.slice(2, -2);
      parent.appendChild(strong);
    } else if (token.startsWith("`") && token.endsWith("`")) {
      const code = document.createElement("code");
      code.className = "rn-code";
      code.textContent = token.slice(1, -1);
      parent.appendChild(code);
    }
    lastIdx = tokenRegex.lastIndex;
  }
  if (lastIdx < rawText.length) {
    parent.appendChild(document.createTextNode(rawText.slice(lastIdx)));
  }
}

function renderSafeReleaseNotes(bodyText, container) {
  if (!container) return;
  container.replaceChildren();
  const lines = String(bodyText || FALLBACK_RELEASE.body).split(/\r?\n/);
  let currentList = null;

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) {
      currentList = null;
      continue;
    }

    if (line.startsWith("### ") || line.startsWith("## ") || line.startsWith("# ")) {
      currentList = null;
      const heading = document.createElement("p");
      heading.className = "rn-heading";
      heading.textContent = line.replace(/^#{1,3}\s+/, "");
      container.appendChild(heading);
    } else if (line.startsWith("- ") || line.startsWith("* ")) {
      if (!currentList) {
        currentList = document.createElement("ul");
        currentList.className = "rn-list";
        container.appendChild(currentList);
      }
      const li = document.createElement("li");
      appendInlineFormatted(li, line.slice(2));
      currentList.appendChild(li);
    } else {
      currentList = null;
      const p = document.createElement("p");
      appendInlineFormatted(p, line);
      container.appendChild(p);
    }
  }
}

/* Live GitHub Releases Hub */
function renderRelease(release, sourceLabel) {
  const tag = release.tag_name || FALLBACK_RELEASE.tag_name;
  const upperTag = tag.toUpperCase();
  const dateStr = formatDate(release.published_at || FALLBACK_RELEASE.published_at);
  const assets = Array.isArray(release.assets) ? release.assets : FALLBACK_RELEASE.assets;

  const findWinSetup = () =>
    assets.find((a) => a.name && /^Lyra-v.*-Windows-Setup\.exe$/i.test(a.name)) ||
    FALLBACK_RELEASE.assets[0];
  const findWinPortable = () =>
    assets.find((a) => a.name && /^Lyra-v.*-Windows-Portable\.zip$/i.test(a.name)) ||
    FALLBACK_RELEASE.assets[1];
  const findByName = (name) =>
    assets.find((a) => a.name === name) ||
    FALLBACK_RELEASE.assets.find((a) => a.name === name);

  const winSetup = findWinSetup();
  const winPortable = findWinPortable();
  const androidPrimary =
    findByName("app-arm64-v8a-release.apk") ||
    assets.find((a) => a.name && a.name.endsWith(".apk")) ||
    FALLBACK_RELEASE.assets[2];

  currentReleaseAssets = { windowsSetup: winSetup, windowsPortable: winPortable, androidPrimary };

  /* Update global version labels & eyebrow */
  document.querySelectorAll("[data-release-version]").forEach((el) => {
    el.textContent = tag;
  });
  document.querySelectorAll("[data-release-date]").forEach((el) => {
    el.textContent = dateStr;
  });
  const eyebrow = document.getElementById("heroEyebrow");
  if (eyebrow) eyebrow.textContent = `LYRA FOR WINDOWS & ANDROID // ${upperTag}`;

  const notesSummary = document.getElementById("releaseNotesSummary");
  if (notesSummary) notesSummary.textContent = `Release notes for ${tag}`;

  const notesLink = document.getElementById("releaseNotesLink");
  if (notesLink) notesLink.href = safeReleaseUrl(release.html_url || FALLBACK_RELEASE.html_url);

  const statusEl = document.getElementById("releaseStatus");
  if (statusEl) statusEl.textContent = sourceLabel;

  /* Windows Setup card */
  const wsName = document.getElementById("winSetupFilename");
  const wsSize = document.getElementById("winSetupSize");
  const wsDl = document.getElementById("winSetupDownloadBtn");
  const wsHashEl = document.getElementById("winSetupChecksum");
  const wsCopy = document.getElementById("winSetupCopyBtn");
  const wsRow = document.getElementById("winSetupChecksumRow");
  if (wsName) wsName.textContent = winSetup.name;
  if (wsSize) wsSize.textContent = formatMB(winSetup.size);
  if (wsDl) wsDl.href = safeReleaseUrl(winSetup.browser_download_url);
  const wsDigest = stripDigestPrefix(winSetup.digest);
  if (wsRow) wsRow.hidden = !wsDigest;
  if (wsHashEl && wsDigest) wsHashEl.textContent = truncateHash(wsDigest);
  if (wsCopy) wsCopy.dataset.copyDigest = wsDigest;

  /* Windows Portable card */
  const wpName = document.getElementById("winPortableFilename");
  const wpSize = document.getElementById("winPortableSize");
  const wpDl = document.getElementById("winPortableDownloadBtn");
  const wpHashEl = document.getElementById("winPortableChecksum");
  const wpCopy = document.getElementById("winPortableCopyBtn");
  const wpRow = document.getElementById("winPortableChecksumRow");
  if (wpName) wpName.textContent = winPortable.name;
  if (wpSize) wpSize.textContent = formatMB(winPortable.size);
  if (wpDl) wpDl.href = safeReleaseUrl(winPortable.browser_download_url);
  const wpDigest = stripDigestPrefix(winPortable.digest);
  if (wpRow) wpRow.hidden = !wpDigest;
  if (wpHashEl && wpDigest) wpHashEl.textContent = `SHA-256 ${truncateHash(wpDigest)}`;
  if (wpCopy) wpCopy.dataset.copyDigest = wpDigest;

  /* Android Primary card */
  const apName = document.getElementById("androidPrimaryFilename");
  const apSize = document.getElementById("androidPrimarySize");
  const apDl = document.getElementById("androidPrimaryDownloadBtn");
  const apHashEl = document.getElementById("androidPrimaryChecksum");
  const apCopy = document.getElementById("androidPrimaryCopyBtn");
  const apRow = document.getElementById("androidPrimaryChecksumRow");
  if (apName) apName.textContent = androidPrimary.name;
  if (apSize) apSize.textContent = formatMB(androidPrimary.size);
  if (apDl) apDl.href = safeReleaseUrl(androidPrimary.browser_download_url);
  const apDigest = stripDigestPrefix(androidPrimary.digest);
  if (apRow) apRow.hidden = !apDigest;
  if (apHashEl && apDigest) apHashEl.textContent = truncateHash(apDigest);
  if (apCopy) apCopy.dataset.copyDigest = apDigest;

  /* Android Secondary builds drawer */
  const variantOrder = [
    "app-universal-release.apk",
    "app-armeabi-v7a-release.apk",
    "app-x86_64-release.apk",
  ];
  const variants = variantOrder
    .map((name) => findByName(name))
    .filter((asset) => asset && asset.name !== androidPrimary.name);

  const list = document.getElementById("variantList");
  if (list) {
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
      noteEl.textContent = ANDROID_DESCRIPTIONS[asset.name] || "Android release APK";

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
      dlBtn.href = safeReleaseUrl(asset.browser_download_url);
      dlBtn.className = "btn btn-ghost variant-dl";
      dlBtn.textContent = "Download";

      row.appendChild(info);
      row.appendChild(sizeEl);
      row.appendChild(dlBtn);
      list.appendChild(row);
    });
  }

  /* Safe DOM release notes */
  renderSafeReleaseNotes(release.body, document.getElementById("releaseNotesContent"));

  syncHeroPrimaryCta();
}

function initReleaseHub() {
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-copy-digest]");
    if (!btn) return;
    copyText(btn.dataset.copyDigest, btn);
  });

  renderRelease(FALLBACK_RELEASE, `Release metadata \u00B7 ${FALLBACK_RELEASE.tag_name}`);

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
        renderRelease(data, "Live \u00B7 GitHub Releases");
      }
    })
    .catch(() => {
      renderRelease(FALLBACK_RELEASE, `Fallback \u00B7 ${FALLBACK_RELEASE.tag_name}`);
    })
    .finally(() => {
      window.clearTimeout(timeout);
    });
}

/* Three.js 0.188.0 Concentric Precision Disc & Orbital Arcs */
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
    renderer.toneMappingExposure = 1.06;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 45);
    camera.position.set(0, 0.25, 9.6);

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

    addPanel(0xdcd9d4, 2.0, 9, 2.4, [0, 6.4, 3.6], [Math.PI / 2.2, 0, 0]);
    const accentPanelMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(ACCENT_PRESETS.cobalt.hex).multiplyScalar(2.4),
      side: THREE.DoubleSide,
    });
    const accentPanel = new THREE.Mesh(new THREE.PlaneGeometry(5.5, 6.0), accentPanelMat);
    accentPanel.position.set(6.8, 1.4, 2.2);
    accentPanel.rotation.set(0, -Math.PI / 2.1, 0);
    envScene.add(accentPanel);
    addPanel(0x8e8984, 1.05, 7, 5, [-6.8, -1.0, 2.5], [0, Math.PI / 2.3, 0]);
    addPanel(0x282323, 0.85, 10, 4, [0, -5.8, 1.0], [-Math.PI / 2, 0, 0]);

    const envRT = pmrem.fromScene(envScene, 0.04);
    scene.environment = envRT.texture;
    pmrem.dispose();

    const keyLight = new THREE.DirectionalLight(0xeae6e1, 1.6);
    keyLight.position.set(-4.2, 5.4, 6.2);
    scene.add(keyLight);

    const accentRim = new THREE.DirectionalLight(ACCENT_PRESETS.cobalt.hex, 2.15);
    accentRim.position.set(5.8, 1.8, -2.5);
    scene.add(accentRim);

    const fillLight = new THREE.AmbientLight(0x262121, 1.05);
    scene.add(fillLight);

    const sculpture = new THREE.Group();
    scene.add(sculpture);

    const brushedMetalMat = new THREE.MeshStandardMaterial({
      color: 0x3b3736,
      metalness: 0.9,
      roughness: 0.28,
    });

    const grooveMat = new THREE.MeshStandardMaterial({
      color: 0x262222,
      metalness: 0.72,
      roughness: 0.44,
    });

    const smokedGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0x1b1818,
      metalness: 0.44,
      roughness: 0.16,
      transparent: true,
      opacity: 0.46,
      clearcoat: 1.0,
      clearcoatRoughness: 0.12,
    });

    const accentMat = new THREE.MeshStandardMaterial({
      color: ACCENT_PRESETS.cobalt.hex,
      emissive: ACCENT_PRESETS.cobalt.emissive,
      emissiveIntensity: 0.52,
      metalness: 0.7,
      roughness: 0.22,
    });

    /* Outer precision ring + micro-grooves */
    const outerGroup = new THREE.Group();
    outerGroup.rotation.set(0.38, -0.32, 0);
    sculpture.add(outerGroup);

    const outerRing = new THREE.Mesh(new THREE.TorusGeometry(3.55, 0.068, 20, 144), brushedMetalMat);
    outerGroup.add(outerRing);

    [3.38, 3.24, 3.12, 2.98, 2.86].forEach((radius, idx) => {
      const groove = new THREE.Mesh(
        new THREE.TorusGeometry(radius, idx % 2 === 0 ? 0.009 : 0.0055, 8, 144),
        grooveMat
      );
      outerGroup.add(groove);
    });

    /* Dashed orbital ring (single InstancedMesh) */
    const dashCount = 48;
    const dashGeo = new THREE.BoxGeometry(0.16, 0.012, 0.016);
    const dashMesh = new THREE.InstancedMesh(dashGeo, brushedMetalMat, dashCount);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < dashCount; i++) {
      const a = (i / dashCount) * Math.PI * 2;
      dummy.position.set(Math.cos(a) * 3.84, Math.sin(a) * 3.84, 0);
      dummy.rotation.set(0, 0, a + Math.PI / 2);
      dummy.scale.set(i % 4 === 0 ? 1.45 : 0.9, 1, 1);
      dummy.updateMatrix();
      dashMesh.setMatrixAt(i, dummy.matrix);
    }
    dashMesh.instanceMatrix.needsUpdate = true;
    outerGroup.add(dashMesh);

    /* Radial degree ticks on outer ring */
    const tickCount = 72;
    const tickGeo = new THREE.BoxGeometry(0.014, 0.088, 0.02);
    const tickMesh = new THREE.InstancedMesh(tickGeo, brushedMetalMat, tickCount);
    for (let i = 0; i < tickCount; i++) {
      const a = (i / tickCount) * Math.PI * 2;
      const major = i % 6 === 0 ? 1.7 : i % 3 === 0 ? 1.15 : 0.65;
      dummy.position.set(Math.cos(a) * 3.68, Math.sin(a) * 3.68, 0);
      dummy.rotation.set(0, 0, a - Math.PI / 2);
      dummy.scale.set(1, major, 1);
      dummy.updateMatrix();
      tickMesh.setMatrixAt(i, dummy.matrix);
    }
    tickMesh.instanceMatrix.needsUpdate = true;
    outerGroup.add(tickMesh);

    /* Mid smoked-glass acoustic ring */
    const glassRing = new THREE.Mesh(new THREE.TorusGeometry(2.68, 0.105, 22, 128), smokedGlassMat);
    glassRing.rotation.set(-0.24, 0.42, 0.12);
    sculpture.add(glassRing);

    /* Surgical accent arc highlights rotating counter-phase */
    const accentArcGroup = new THREE.Group();
    accentArcGroup.rotation.set(0.18, -0.14, 0);
    sculpture.add(accentArcGroup);

    const arcA = new THREE.Mesh(
      new THREE.TorusGeometry(3.42, 0.024, 12, 64, Math.PI * 0.46),
      accentMat
    );
    accentArcGroup.add(arcA);

    const arcB = new THREE.Mesh(
      new THREE.TorusGeometry(2.34, 0.022, 12, 64, Math.PI * 0.34),
      accentMat
    );
    arcB.rotation.z = Math.PI * 1.12;
    accentArcGroup.add(arcB);

    const rimHairline = new THREE.Mesh(new THREE.TorusGeometry(2.26, 0.011, 10, 128), accentMat);
    accentArcGroup.add(rimHairline);

    /* Live radial acoustic bars (single InstancedMesh draw call) */
    const barCount = 72;
    const barRadius = 2.18;
    const barGeo = new THREE.BoxGeometry(0.024, 1, 0.042);
    const barMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      metalness: 0.85,
      roughness: 0.28,
    });
    const barsMesh = new THREE.InstancedMesh(barGeo, barMat, barCount);
    accentArcGroup.add(barsMesh);

    const barAccentColor = new THREE.Color(ACCENT_PRESETS.cobalt.hex);
    const barBaseColor = new THREE.Color(0x524e4c);
    const tmpColor = new THREE.Color();

    const paintBars = () => {
      for (let i = 0; i < barCount; i++) {
        const t = Math.pow(0.5 + 0.5 * Math.sin((i / barCount) * Math.PI * 2 - 0.6), 3.6);
        tmpColor.lerpColors(barBaseColor, barAccentColor, t * 0.78);
        barsMesh.setColorAt(i, tmpColor);
      }
      if (barsMesh.instanceColor) barsMesh.instanceColor.needsUpdate = true;
    };
    paintBars();

    /* Hook live theme accent updates directly into the 3D scene */
    sceneState.onAccentChange = (preset) => {
      accentMat.color.setHex(preset.hex);
      accentMat.emissive.setHex(preset.emissive);
      accentRim.color.setHex(preset.hex);
      barAccentColor.setHex(preset.hex);
      accentPanelMat.color.setHex(preset.hex).multiplyScalar(2.2);
      paintBars();
      renderer.render(scene, camera);
    };
    if (ACCENT_PRESETS[sceneState.accentKey]) {
      sceneState.onAccentChange(ACCENT_PRESETS[sceneState.accentKey]);
    }

    const placeSculpture = () => {
      const width = heroEl.clientWidth;
      const height = heroEl.clientHeight;
      if (width === 0 || height === 0) return;

      renderer.setPixelRatio(capDPR());
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();

      if (width > 1080) {
        sculpture.position.set(1.92, 0.04, -0.6);
        sculpture.scale.setScalar(0.96);
      } else if (width > 760) {
        sculpture.position.set(0.0, -0.95, -0.9);
        sculpture.scale.setScalar(0.86);
      } else {
        sculpture.position.set(0.0, -1.25, -1.3);
        sculpture.scale.setScalar(0.68);
      }
      renderer.render(scene, camera);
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
    let elapsedSec = 1.8;
    let lastMs = performance.now();

    const renderFrame = (dtSec) => {
      if (!sceneState.paused) {
        elapsedSec += Math.min(dtSec, 0.08);
      }
      const t = elapsedSec;
      curEnergy += (sceneState.targetEnergy - curEnergy) * 0.05;
      curTilt += (sceneState.targetTilt - curTilt) * 0.05;
      smoothPX += (sceneState.pointerX - smoothPX) * 0.06;
      smoothPY += (sceneState.pointerY - smoothPY) * 0.06;

      outerGroup.rotation.z = t * 0.06 + curTilt * 0.35;
      outerGroup.rotation.y = -0.32 + smoothPX * 0.14;
      outerGroup.rotation.x = 0.38 + smoothPY * 0.09;

      glassRing.rotation.z = -t * 0.095 - curTilt * 0.5;
      glassRing.rotation.x = -0.24 + Math.sin(t * 0.32) * 0.04 + smoothPY * 0.12;
      glassRing.rotation.y = 0.42 + smoothPX * 0.16;

      accentArcGroup.rotation.z = t * 0.042;
      accentArcGroup.rotation.y = -0.14 + smoothPX * 0.12;

      for (let i = 0; i < barCount; i++) {
        const angle = (i / barCount) * Math.PI * 2;
        const waveA = Math.sin(angle * 3.0 + t * 1.3);
        const waveB = Math.sin(angle * 7.0 - t * 1.9);
        const waveC = Math.cos(angle * 2.0 + t * 0.55);
        const mag = Math.max(0.1, (0.28 + 0.2 * waveA + 0.12 * waveB + 0.08 * waveC) * curEnergy);
        const r = barRadius + mag * 0.18;

        dummy.position.set(Math.cos(angle) * r, Math.sin(angle) * r, 0);
        dummy.rotation.set(0, 0, angle - Math.PI / 2);
        dummy.scale.set(1, mag, 1);
        dummy.updateMatrix();
        barsMesh.setMatrixAt(i, dummy.matrix);
      }
      barsMesh.instanceMatrix.needsUpdate = true;

      renderer.render(scene, camera);
    };

    renderFrame(0);

    const animate = (nowMs) => {
      const dtSec = (nowMs - lastMs) * 0.001;
      lastMs = nowMs;
      if (heroVisible && !document.hidden) {
        renderFrame(dtSec);
      }
      window.requestAnimationFrame(animate);
    };
    window.requestAnimationFrame(animate);
  } catch {
    heroEl.classList.add("no-webgl");
  }
}

/* Boot */
initMobileNav();
initAccentSwatches();
initPlatformSwitching();
initHardwareShowcase();
initLightbox();
initReleaseHub();
initAcousticScene();
