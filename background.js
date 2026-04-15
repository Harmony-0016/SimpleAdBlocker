let blockCount = 0;

chrome.declarativeNetRequest.onRuleMatchedDebug.addListener((e) => {
  blockCount++;
  // Updates the small text over your extension icon
  chrome.action.setBadgeText({ text: blockCount.toString() });
  chrome.action.setBadgeBackgroundColor({ color: "#FF0000" });
  console.log("Blocked:", e.request.url);
});