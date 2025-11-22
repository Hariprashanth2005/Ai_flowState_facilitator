# How Focus Detection Works

## Overview

The focus detector uses **multiple signals** to determine if you're focused or distracted. It doesn't just track which website you're on - it analyzes your **behavior patterns**.

## Detection Logic (Priority Order)

### 1. **Website-Based Detection** (NEW - Highest Priority)
- **Distracting Websites**: If you visit YouTube, Instagram, Facebook, Twitter, Reddit, TikTok, WhatsApp, or Snapchat → **DISTRACTION**
- **Productive Apps**: If you're in VS Code, Notepad++, Chrome (for work), etc. AND actively typing → **FOCUSED**

### 2. **Rapid App Switching** (Distraction)
- If you switch between apps **3+ times in 10 seconds** → **DISTRACTION**
- Example: Chrome → VS Code → Chrome → WhatsApp → Chrome (in 10 seconds)

### 3. **Idle Detection** (Distraction)
- If you have **no keyboard/mouse activity for 30+ seconds** → **DISTRACTION**
- Even if you're on a "productive" app, being idle suggests distraction

### 4. **Typing Activity** (Focus)
- If you type **5+ keystrokes in 10 seconds** → **FOCUSED**
- Consistent typing = productive work

### 5. **General Activity** (Focus)
- If you have **any keyboard or mouse activity** → **FOCUSED** (default)
- Assumes you're working unless proven otherwise

### 6. **No Activity** (Distraction)
- If there's **no recent activity** → **DISTRACTION**

## Example Scenarios

### Scenario 1: Working on Code
- **App**: VS Code
- **Activity**: Typing consistently
- **Result**: ✅ **FOCUSED** (focused_app_activity)

### Scenario 2: Watching YouTube
- **Website**: youtube.com
- **Activity**: Watching video (no typing)
- **Result**: ❌ **DISTRACTION** (distracting_website)

### Scenario 3: Reading Documentation
- **App**: Chrome
- **Website**: docs.python.org (not in distracting list)
- **Activity**: Scrolling, occasional clicks
- **Result**: ✅ **FOCUSED** (active - has mouse movement)

### Scenario 4: Rapidly Switching Apps
- **Activity**: Chrome → WhatsApp → Instagram → Chrome (in 8 seconds)
- **Result**: ❌ **DISTRACTION** (rapid_app_switching)

### Scenario 5: Idle on Productive App
- **App**: VS Code
- **Activity**: No typing/mouse for 35 seconds
- **Result**: ❌ **DISTRACTION** (idle)

## Configuration

You can customize the detection in `focus_detector.py`:

```python
# Distracting websites (automatically marked as distraction)
DISTRACTING_WEBSITES = [
    'youtube.com', 'instagram.com', 'facebook.com', ...
]

# Productive apps (marked as focus when active)
FOCUSED_APPS = [
    'code.exe', 'vscode.exe', 'notepad++.exe', ...
]

# Thresholds
APP_SWITCH_THRESHOLD = 3  # switches in 10 seconds
IDLE_THRESHOLD = 30  # seconds of inactivity
CHECK_INTERVAL = 10  # seconds between checks
```

## How Events Are Sent

Every **10 seconds**, the script:
1. Analyzes your current activity
2. Determines focus state using the logic above
3. Sends an event to the backend:
   ```json
   {
     "userId": "demo",
     "type": "focus" or "distract",
     "appName": "chrome.exe",
     "website": "youtube.com"
   }
   ```

## Notes

- **Website detection is limited**: The script can detect if Chrome is active, but getting the exact URL requires Chrome DevTools Protocol (advanced)
- **App detection works well**: It can detect which application is in focus
- **Behavior > Location**: The system prioritizes what you're DOING over where you are
- **Customizable**: You can add/remove distracting websites and focused apps

## Improving Detection

To get better website detection, you could:
1. Use Chrome DevTools Protocol to get exact URLs
2. Add a browser extension that reports active tabs
3. Use Windows API to read window titles (which often contain page titles)

