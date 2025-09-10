// ClearMind Chrome Extension Background Service Worker

chrome.runtime.onInstalled.addListener(() => {
  console.log('ClearMind extension installed');
  
  // Set default settings
  chrome.storage.local.set({
    cm_dyslexia: false,
    cm_adhd: false,
    cm_lowvision: false,
    cm_font: 16,
    cm_contrast: false,
    cm_webgazer_calibrated: false
  });
});

// Handle extension icon click
chrome.action.onClicked.addListener((tab) => {
  // Open popup or inject content script if needed
  if (tab.url.includes('geeksforgeeks.org')) {
    chrome.scripting.executeScript({
      target: { tabId: tab.id },
      files: ['scripts/content.js']
    });
  }
});

// Listen for messages from content script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  switch (request.action) {
    case 'updateCognitiveLoad':
      // Could store cognitive load data for analytics
      console.log('Cognitive load updated:', request.load);
      break;
      
    case 'calibrationComplete':
      console.log('Eye tracking calibration completed');
      break;
      
    case 'settingsChanged':
      console.log('Settings updated:', request.settings);
      break;
      
    default:
      console.log('Unknown message:', request);
  }
  
  sendResponse({ success: true });
});

// Handle tab updates to re-inject if needed
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status === 'complete' && tab.url?.includes('geeksforgeeks.org')) {
    // Content script will be automatically injected via manifest
    console.log('GeeksforGeeks page loaded, ClearMind ready');
  }
});