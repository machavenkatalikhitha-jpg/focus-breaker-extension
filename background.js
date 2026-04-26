let count = 0;
let triggerN = 3;

chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.local.set({ triggerN: 3 });
});

chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg.type === "increment") {
    count++;
    chrome.storage.local.get({ triggerN: 3 }, (res) => {
      triggerN = res.triggerN;
      if (count >= triggerN) {
        count = 0;
        if (sender.tab) {
          chrome.tabs.sendMessage(sender.tab.id, { type: "triggerBreak" });
        }
      }
    });
  } else if (msg.type === "reset") {
    count = 0;
    sendResponse({ ok: true });
  }
});
