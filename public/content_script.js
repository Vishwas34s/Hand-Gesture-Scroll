(() => {
  const IFRAME_ID = "air-scroll-gesture-overlay";

  chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
    if (msg.action === "start") {
      createIframe();
      sendResponse({ ok: true });
    } else if (msg.action === "stop") {
      removeIframe();
      sendResponse({ ok: true });
    }
  });

  function createIframe() {
    if (document.getElementById(IFRAME_ID)) return;

    const iframe = document.createElement("iframe");
    iframe.id = IFRAME_ID;
    iframe.allow = "camera; microphone"; 
    
    // Points to the built index.html in the extension folder
    iframe.src = chrome.runtime.getURL("index.html");

    Object.assign(iframe.style, {
      position: "fixed",
      top: "20px",
      right: "20px",
      width: "340px",
      height: "260px",
      border: "none",
      borderRadius: "12px",
      zIndex: "2147483647",
      boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
      background: "transparent"
    });

    document.body.appendChild(iframe);
  }

  function removeIframe() {
    const el = document.getElementById(IFRAME_ID);
    if (el) el.remove();
  }

  window.addEventListener("message", (event) => {
    const data = event.data;
    if (!data || !data.type) return;

    if (data.type === "SCROLL_COMMAND") {
      window.scrollBy({
        top: data.amount,
        behavior: "auto"
      });
    }

    if (data.type === "CLOSE_WIDGET") {
      removeIframe();
    }
  });

})();