(() => {
  const IFRAME_ID = "air-scroll-gesture-overlay";

  // 1. Listen for messages from the popup or background script
  chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
    if (msg.action === "start") {
      createIframe();
      sendResponse({ ok: true });
    } else if (msg.action === "stop") {
      removeIframe();
      sendResponse({ ok: true });
    }
  });

  // 2. Create the overlay iframe (The React App)
  function createIframe() {
    if (document.getElementById(IFRAME_ID)) return;

    const iframe = document.createElement("iframe");
    iframe.id = IFRAME_ID;
    iframe.allow = "camera; microphone"; // Crucial for MediaPipe
    
    // Use the built React app entry point
    iframe.src = chrome.runtime.getURL("index.html");

    Object.assign(iframe.style, {
      position: "fixed",
      top: "20px",
      right: "20px",
      width: "340px",
      height: "260px",
      border: "none",
      borderRadius: "12px",
      zIndex: "2147483647", // Max z-index
      boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
      background: "transparent"
    });

    document.body.appendChild(iframe);
  }

  function removeIframe() {
    const el = document.getElementById(IFRAME_ID);
    if (el) el.remove();
  }

  // 3. Listen for scroll commands coming FROM the React App (iframe)
  window.addEventListener("message", (event) => {
    // Verify origin if possible, or check structure
    const data = event.data;
    if (!data || !data.type) return;

    if (data.type === "SCROLL_COMMAND") {
      // Perform the actual scroll on the host page
      window.scrollBy({
        top: data.amount,
        behavior: "auto" // 'auto' is more responsive than 'smooth' for gestures
      });
    }

    if (data.type === "CLOSE_WIDGET") {
      removeIframe();
    }
  });

})();