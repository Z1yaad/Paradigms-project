chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "translateDarija",
    title: "Translate to Darija",
    contexts: ["selection"]
  });
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === "translateDarija") {
    chrome.sidePanel.open({ tabId: tab.id });
    chrome.storage.local.set({ selectedText: info.selectionText });
  }
});
