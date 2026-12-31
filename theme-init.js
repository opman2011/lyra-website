/* Synchronous zero-flash theme restoration (same-origin, CSP-safe) */
(() => {
  const VALID_ACCENTS = new Set([
    "cobalt",
    "emerald",
    "crimson",
    "violet",
    "amber",
    "cyan",
    "sakura",
    "copper",
    "monochrome",
    "sapphire",
  ]);
  try {
    const saved = window.localStorage.getItem("lyra-accent");
    if (saved && VALID_ACCENTS.has(saved)) {
      document.documentElement.setAttribute("data-accent", saved);
    }
  } catch {
    // Storage unavailable; keep default cobalt theme.
  }
})();
