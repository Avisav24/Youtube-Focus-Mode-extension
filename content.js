function toggleFocus() {
  let overlay = document.getElementById("yt-focus-overlay");
  if (overlay) {
    overlay.remove();
    return;
  }

  overlay = document.createElement("div");
  overlay.id = "yt-focus-overlay";
  overlay.style.cssText = `
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.85);
    z-index: 9999;
    pointer-events: none;
    mix-blend-mode: multiply;
  `;
  document.body.appendChild(overlay);

  // Bring video above the overlay
  const video = document.querySelector("#movie_player");
  if (video) {
    video.style.position = "relative";
    video.style.zIndex = "10000";
  }
}

chrome.runtime.onMessage.addListener((msg) => {
  if (msg.action === "toggle") toggleFocus();
});
