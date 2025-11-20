chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  // Forwarding logic if needed, but basic popup-to-content communication 
  // is handled directly in popup.js usually.
  return true;
});