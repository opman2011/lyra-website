const UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const SITE_URL = "https://lyra-apk.vercel.app";
const DEFAULT_OG_IMAGE = `${SITE_URL}/og-banner.jpg`;
const FALLBACK_URL_ENCODED = encodeURIComponent(SITE_URL);
const SUPABASE_URL =
  process.env.SUPABASE_URL || "https://hzfznlgartedinchhanu.supabase.co";
const SUPABASE_KEY =
  process.env.SUPABASE_PUBLISHABLE_KEY ||
  process.env.SUPABASE_ANON_KEY ||
  "sb_publishable_SRvcMZkk6NuqRgvaNd-zLA_YtapVAp3";

function escapeHtml(raw) {
  return String(raw ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function cleanText(raw, maxLen = 110) {
  const s = String(raw ?? "")
    .replace(/[\u0000-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069\ufeff]/g, "")
    .replace(/\s+/g, " ")
    .trim();
  return Array.from(s).slice(0, maxLen).join("");
}

function safeHttpsImage(raw) {
  try {
    const parsed = new URL(String(raw ?? ""));
    if (parsed.protocol === "https:") return parsed.href;
  } catch {
    // Ignore invalid URL
  }
  return null;
}

function detectPlatform(userAgent) {
  const ua = String(userAgent || "");
  if (/bot|crawler|spider|whatsapp|facebookexternalhit|twitterbot|telegrambot|slackbot|discordbot|preview|curl|wget/i.test(ua)) {
    return "bot";
  }
  if (/android/i.test(ua)) return "android";
  if (/windows/i.test(ua)) return "windows";
  return "other";
}

async function fetchPublicPlaylist(id) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 4000);
  try {
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/rpc/get_public_playlist_preview`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: SUPABASE_KEY,
          Authorization: `Bearer ${SUPABASE_KEY}`,
        },
        body: JSON.stringify({ p_playlist_id: id }),
        signal: controller.signal,
      }
    );
    if (!res.ok) return null;
    const rows = await res.json();
    if (!Array.isArray(rows) || rows.length === 0) return null;
    const row = rows[0];
    if (!row || (!row.is_featured && !row.is_collaborative)) return null;
    return {
      id,
      name: cleanText(row.name, 90) || "Lyra Playlist",
      creator: cleanText(row.creator_display_name, 60) || "Lyra",
      trackCount: Math.max(0, Number.parseInt(row.track_count, 10) || 0),
      coverUrl:
        safeHttpsImage(row.cover_url) ||
        safeHttpsImage(row.creator_avatar_url) ||
        null,
    };
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

module.exports = async function handler(req, res) {
  const rawId = Array.isArray(req.query?.id) ? req.query.id[0] : req.query?.id;
  const id = typeof rawId === "string" ? rawId.trim() : "";
  const isValidUuid = UUID_RE.test(id);
  const platform = detectPlatform(req.headers?.["user-agent"]);

  const playlist = isValidUuid ? await fetchPublicPlaylist(id) : null;
  const isPublic = Boolean(playlist);

  const shareUrl = isValidUuid
    ? `${SITE_URL}/p/${encodeURIComponent(id)}`
    : SITE_URL;

  const ogTitle = isPublic
    ? `${playlist.name} — Lyra Playlist`
    : "Lyra Playlist — Listen Free & Ad-Free";

  const trackLabel = isPublic
    ? `${playlist.trackCount} ${playlist.trackCount === 1 ? "track" : "tracks"}`
    : "";

  const ogDescription = isPublic
    ? `By ${playlist.creator} · ${trackLabel} · Listen free and ad-free on Lyra.`
    : "Open this playlist in Lyra for Android and Windows PC. Free, ad-free music with synced lyrics and offline playback.";

  const hasCustomCover = isPublic && Boolean(playlist.coverUrl);
  const ogImage = hasCustomCover ? playlist.coverUrl : DEFAULT_OG_IMAGE;

  const safeTitle = escapeHtml(ogTitle);
  const safeDesc = escapeHtml(ogDescription);
  const safeShareUrl = escapeHtml(shareUrl);
  const safeImage = escapeHtml(ogImage);
  const safeHeading = escapeHtml(isPublic ? playlist.name : "Lyra Playlist");
  const safeMetaLine = isPublic
    ? escapeHtml(`By ${playlist.creator} · ${trackLabel}`)
    : "Listen free and ad-free on Android &amp; Windows PC";
  const safeEyebrow = isPublic ? "SHARED PLAYLIST" : "LYRA MUSIC";

  // Android intent handoff is strictly scoped to Android devices — never emitted on Windows PC.
  const androidIntent =
    isValidUuid && platform === "android"
      ? `intent://open?playlist=${encodeURIComponent(id)}#Intent;scheme=com.lyra.music;package=com.lyra.music;S.browser_fallback_url=${FALLBACK_URL_ENCODED};end`
      : null;

  const safeAndroidIntent = androidIntent ? escapeHtml(androidIntent) : "";

  const actionsHtml =
    platform === "android" && androidIntent
      ? `
        <a class="btn primary" id="openAppBtn" href="${safeAndroidIntent}">Open in Lyra App</a>
        <a class="btn secondary" href="${SITE_URL}/#download">Download Lyra for Android</a>
        <p class="tip">If Lyra doesn't open automatically, tap <strong>Open in Lyra App</strong> above.</p>
      `
      : `
        <div class="copy-row">
          <code class="share-code" id="shareCode">${safeShareUrl}</code>
          <button type="button" class="copy-btn" id="copyBtn" data-url="${safeShareUrl}">Copy</button>
        </div>
        <a class="btn primary" href="${SITE_URL}/#download">${
          platform === "windows" ? "Download Lyra for Windows PC" : "Download Lyra"
        }</a>
        <a class="btn secondary" href="${SITE_URL}/">Explore Lyra</a>
      `;

  const imageDimensionsMeta = hasCustomCover
    ? ""
    : `<meta property="og:image:type" content="image/jpeg" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />`;

  const handoffAttr =
    platform === "android" && androidIntent
      ? ` data-android-intent="${safeAndroidIntent}"`
      : "";

  const html = `<!DOCTYPE html>
<html lang="en" data-accent="cobalt">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' https://hzfznlgartedinchhanu.supabase.co https: data:; connect-src 'none'; base-uri 'self'; form-action 'none'" />
  <meta name="referrer" content="strict-origin-when-cross-origin" />
  <meta name="theme-color" content="#191414" />
  <title>${safeTitle}</title>
  <meta name="description" content="${safeDesc}" />
  <meta property="og:type" content="music.playlist" />
  <meta property="og:site_name" content="Lyra" />
  <meta property="og:title" content="${safeTitle}" />
  <meta property="og:description" content="${safeDesc}" />
  <meta property="og:url" content="${safeShareUrl}" />
  <meta property="og:image" content="${safeImage}" />
  ${imageDimensionsMeta}
  <meta name="twitter:card" content="${hasCustomCover ? "summary" : "summary_large_image"}" />
  <meta name="twitter:title" content="${safeTitle}" />
  <meta name="twitter:description" content="${safeDesc}" />
  <meta name="twitter:image" content="${safeImage}" />
  <link rel="icon" type="image/png" href="${SITE_URL}/lyra_logo.png" />
  <script src="/theme-init.js"></script>
  <link rel="stylesheet" href="/share.css" />
</head>
<body${handoffAttr}>
  <main class="shell">
    <section class="card">
      <div class="cover-wrap">
        <img src="${hasCustomCover ? safeImage : "/lyra_logo.png"}" alt="${safeHeading}" class="cover-img" />
      </div>
      <span class="eyebrow">${safeEyebrow}</span>
      <h1>${safeHeading}</h1>
      <p class="subtitle">${safeMetaLine}</p>
      <div class="actions">${actionsHtml}</div>
    </section>
    <footer class="footer">
      <a href="${SITE_URL}/">Lyra</a>
      <span>/</span>
      <a href="${SITE_URL}/privacy.html">Privacy</a>
      <span>/</span>
      <a href="${SITE_URL}/content-policy.html">18+ Policy</a>
    </footer>
  </main>
  <script src="/share.js"></script>
</body>
</html>`;

  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  res.setHeader(
    "Cache-Control",
    isPublic
      ? "public, s-maxage=120, stale-while-revalidate=600"
      : "public, s-maxage=60, stale-while-revalidate=300"
  );
  res.status(200).send(html);
}
