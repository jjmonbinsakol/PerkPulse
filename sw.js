let swReg;
navigator.serviceWorker.register("/sw.js").then(reg => {
  swReg = reg;
  reg.addEventListener("updatefound", () => {
    const sw = reg.installing;
    sw && sw.addEventListener("statechange", () => {
      if (sw.state === "installed" && navigator.serviceWorker.controller) {
        // show a small banner: "New version ready — Reload"
        if (confirm("May bagong version ng PerkPulse. I-reload ngayon?")) {
          sw.postMessage({ type: "SKIP_WAITING" });
          navigator.serviceWorker.addEventListener("controllerchange", () => location.reload(), { once: true });
        }
      }
    });
  });
});

// Force refresh caches (e.g. from Settings → "Clear cache")
async function clearPerkPulseCaches(){
  if (!swReg) return;
  const target = swReg.active || swReg.waiting;
  target && target.postMessage({ type: "CLEAR_CACHES" });
}
