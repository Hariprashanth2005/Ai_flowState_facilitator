# Chrome Extension Installation Guide

## Step-by-Step Installation

### 1. Open Chrome Extensions Page
- Open Google Chrome
- Go to: `chrome://extensions/`
- OR: Click the three dots (⋮) → More tools → Extensions

### 2. Enable Developer Mode
- Toggle the **"Developer mode"** switch in the top-right corner
- It should turn blue/on

### 3. Load the Extension
- Click the **"Load unpacked"** button (top-left)
- Navigate to: `C:\Users\harip\Downloads\Hackathon_project\browser_extension`
- Select the `browser_extension` folder
- Click "Select Folder"

### 4. Verify Installation
- You should see "FlowState AI - Focus Blocker" in your extensions list
- Make sure it's **enabled** (toggle should be on/blue)

### 5. Test the Extension
1. Try visiting: `https://youtube.com`
2. You should be redirected to a "Stay Focused!" page
3. The extension icon should appear in your Chrome toolbar

## How It Works

### Automatic Blocking
- The extension **automatically blocks** these sites:
  - youtube.com
  - instagram.com
  - whatsapp.com
  - facebook.com
  - twitter.com
  - reddit.com
  - tiktok.com

### Backend Integration
- When a blocked site is accessed, it:
  1. Blocks the page (shows "Stay Focused!" message)
  2. Sends a distraction event to your backend at `http://localhost:5000/api/focus/event`

### Extension Popup
- Click the extension icon in the toolbar
- See which sites are blocked
- Check extension status

## Troubleshooting

### Extension Not Blocking Sites?
1. **Check if extension is enabled**: Go to `chrome://extensions/` and verify the toggle is ON
2. **Reload the extension**: Click the reload icon (🔄) on the extension card
3. **Check backend is running**: The extension needs the backend at `http://localhost:5000`
4. **Check browser console**: Press F12 → Console tab to see any errors

### Backend Connection Issues?
- Make sure your backend is running: `cd backend && npm run dev`
- Verify backend URL in `background.js` matches your setup
- Check CORS settings in backend (should allow extension origin)

### Extension Icon Not Showing?
- The extension works without icons
- You can still access it via `chrome://extensions/`
- To add icons later, create 16x16, 48x48, and 128x128 PNG files

## Customization

### Add More Blocked Sites
Edit `browser_extension/background.js`:
```javascript
const BLOCKED_SITES = [
  'youtube.com',
  'instagram.com',
  // Add more sites here:
  'netflix.com',
  'discord.com',
];
```

### Change User ID
Edit `browser_extension/background.js`:
```javascript
const USER_ID = 'your-user-id'; // Change from 'demo'
```

### Change Backend URL
Edit `browser_extension/background.js`:
```javascript
const BACKEND_URL = 'http://your-backend-url:5000/api/focus/event';
```

## Disable/Remove Extension

### Temporarily Disable
- Go to `chrome://extensions/`
- Toggle OFF the extension

### Remove Extension
- Go to `chrome://extensions/`
- Click "Remove" on the extension card

## Status Check

✅ **Extension is working if:**
- Blocked sites show "Stay Focused!" page
- Extension appears in Chrome toolbar
- No errors in browser console (F12)
- Backend receives distraction events

❌ **Extension is NOT working if:**
- You can access blocked sites normally
- Extension doesn't appear in extensions list
- Errors in browser console

