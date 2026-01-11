const script = document.createElement('script');
script.src = chrome.runtime.getURL('injected.js');
script.onload = function() {
    this.remove();
};
(document.head || document.documentElement).appendChild(script);

// Forward messages from Injected Script to Extension
window.addEventListener("message", (event) => {
  if (event.source !== window || !event.data || event.data.source !== "GEOCOACH") {
    return;
  }
  chrome.runtime.sendMessage(event.data);
});

// Forward messages from Extension to Injected Script
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.target === "INJECTED") {
        window.postMessage(message, "*");
    }
});
