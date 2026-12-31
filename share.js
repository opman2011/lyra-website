(() => {
  "use strict";

  const copyBtn = document.getElementById("copyBtn");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const url = copyBtn.getAttribute("data-url") || window.location.href;
      try {
        await navigator.clipboard.writeText(url);
        copyBtn.textContent = "Copied";
      } catch {
        const tmp = document.createElement("textarea");
        tmp.value = url;
        tmp.style.position = "fixed";
        tmp.style.opacity = "0";
        document.body.appendChild(tmp);
        tmp.select();
        try {
          document.execCommand("copy");
          copyBtn.textContent = "Copied";
        } catch {
          copyBtn.textContent = "Failed";
        }
        tmp.remove();
      }
      window.setTimeout(() => {
        copyBtn.textContent = "Copy";
      }, 1800);
    });
  }

  // Android-only gentle app handoff; never executed on Windows PC or crawlers.
  const intentUrl = document.body.getAttribute("data-android-intent");
  if (!intentUrl || !/android/i.test(navigator.userAgent || "")) return;

  let timerId = 0;
  let cancelled = false;
  const cancel = () => {
    cancelled = true;
    if (timerId) {
      window.clearTimeout(timerId);
      timerId = 0;
    }
  };
  window.addEventListener("pagehide", cancel, { once: true });
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState !== "visible") cancel();
  });

  if (document.visibilityState === "visible") {
    timerId = window.setTimeout(() => {
      if (!cancelled && document.visibilityState === "visible") {
        window.location.assign(intentUrl);
      }
    }, 180);
  }
})();
