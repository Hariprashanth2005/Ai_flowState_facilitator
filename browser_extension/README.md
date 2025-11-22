# Chrome Extension Setup

## Icon Files

The extension references icon files (`icon16.png`, `icon48.png`, `icon128.png`) in `manifest.json`. 

If you don't have icons:
1. Create simple 16x16, 48x48, and 128x128 PNG icons, OR
2. Remove the icon references from `manifest.json` (the extension will still work)

## Loading the Extension

1. Open Chrome
2. Go to `chrome://extensions/`
3. Enable "Developer mode" (top right toggle)
4. Click "Load unpacked"
5. Select this `browser_extension` folder

## Customization

- **Blocked Sites**: Edit the `BLOCKED_SITES` array in `background.js`
- **Backend URL**: Change `BACKEND_URL` in `background.js` if your backend runs on a different port
- **User ID**: Change `USER_ID` in `background.js` to match your user ID

## Testing

1. Try visiting a blocked site (e.g., youtube.com)
2. You should be redirected to the "Stay Focused!" page
3. Check the browser console for any errors
4. Verify events are being sent to the backend

