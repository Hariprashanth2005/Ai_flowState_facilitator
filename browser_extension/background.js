// Blocked websites list
const BLOCKED_SITES = [
  'youtube.com',
  'instagram.com',
  'whatsapp.com',
  'facebook.com',
  'twitter.com',
  'reddit.com',
  'tiktok.com',
];

// Backend API URL
const BACKEND_URL = 'http://localhost:5000/api/focus/event';
const USER_ID = 'demo'; // Change this to match your user ID

// Check if URL should be blocked
function shouldBlock(url) {
  try {
    const urlObj = new URL(url);
    const hostname = urlObj.hostname.toLowerCase();
    
    return BLOCKED_SITES.some(blockedSite => 
      hostname.includes(blockedSite.toLowerCase())
    );
  } catch (e) {
    return false;
  }
}

// Send distraction event to backend
async function sendDistractionEvent(url) {
  try {
    const response = await fetch(BACKEND_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        userId: USER_ID,
        type: 'distract',
        website: url,
        timestamp: new Date().toISOString(),
      }),
    });
    
    if (response.ok) {
      console.log('Distraction event sent to backend');
    }
  } catch (error) {
    console.error('Failed to send distraction event:', error);
  }
}

// Block requests to distracting sites
chrome.webRequest.onBeforeRequest.addListener(
  function(details) {
    if (shouldBlock(details.url)) {
      // Send distraction event
      sendDistractionEvent(details.url);
      
      // Redirect to block page
      return {
        redirectUrl: chrome.runtime.getURL('blocked.html')
      };
    }
  },
  {
    urls: ['<all_urls>'],
    types: ['main_frame']
  },
  ['blocking']
);

// Listen for tab updates to detect navigation
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status === 'complete' && tab.url) {
    if (shouldBlock(tab.url)) {
      // Send distraction event
      sendDistractionEvent(tab.url);
      
      // Redirect to block page
      chrome.tabs.update(tabId, {
        url: chrome.runtime.getURL('blocked.html')
      });
    }
  }
});

console.log('FlowState AI extension loaded');

