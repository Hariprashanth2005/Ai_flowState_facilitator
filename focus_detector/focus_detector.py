"""
FlowState AI - Focus Detection Script
Tracks user activity to detect focus vs distraction
"""

import time
import json
import requests
from datetime import datetime
from collections import deque
from typing import Optional, Dict, Any

try:
    from pynput import keyboard, mouse
    from pynput.mouse import Listener as MouseListener
    from pynput.keyboard import Listener as KeyboardListener
except ImportError:
    print("⚠️  pynput not installed. Install with: pip install pynput")
    exit(1)

try:
    import psutil
except ImportError:
    print("⚠️  psutil not installed. Install with: pip install psutil")
    exit(1)

try:
    import win32gui
    import win32process
except ImportError:
    print("⚠️  pywin32 not installed. Install with: pip install pywin32")
    print("⚠️  Website detection will be limited")
    win32gui = None
    win32process = None

# Configuration
BACKEND_URL = "http://localhost:5000/api/focus/event"
USER_ID = "demo"  # Change this to your user ID
CHECK_INTERVAL = 10  # Send events every 10 seconds
APP_SWITCH_THRESHOLD = 3  # 3 switches in 10 seconds = distraction
IDLE_THRESHOLD = 30  # 30 seconds of no activity = distraction

# Distracting websites/apps (will be marked as distraction)
DISTRACTING_WEBSITES = [
    'youtube.com', 'instagram.com', 'facebook.com', 'twitter.com',
    'reddit.com', 'tiktok.com', 'whatsapp.com', 'snapchat.com'
]

# Productive/focused apps (will be marked as focus)
FOCUSED_APPS = [
    'code.exe', 'vscode.exe', 'notepad++.exe', 'sublime_text.exe',
    'chrome.exe', 'firefox.exe', 'edge.exe'  # Browsers for work
]

# State tracking
keyboard_events = deque(maxlen=100)
mouse_events = deque(maxlen=100)
app_switches = deque(maxlen=20)
last_activity_time = time.time()
current_app = None
current_website = None
is_focused = True


def get_active_window() -> Optional[str]:
    """Get the name of the currently active window/app (Windows only)"""
    if win32gui is None:
        return None
    
    try:
        hwnd = win32gui.GetForegroundWindow()
        _, pid = win32process.GetWindowThreadProcessId(hwnd)
        process = psutil.Process(pid)
        return process.name()
    except Exception:
        return None


def get_chrome_active_tab() -> Optional[str]:
    """Try to get the active Chrome tab URL (Windows only)"""
    if win32gui is None:
        return None
    
    try:
        # This is a simplified approach - in production, you'd use Chrome DevTools Protocol
        # For now, we'll just detect if Chrome is active
        app_name = get_active_window()
        if app_name and "chrome" in app_name.lower():
            # In a real implementation, you'd query Chrome's tabs
            # For demo purposes, we'll return a placeholder
            return "chrome://active-tab"
    except Exception:
        pass
    
    return None


def on_key_press(key):
    """Handle keyboard press events"""
    global last_activity_time
    keyboard_events.append(time.time())
    last_activity_time = time.time()


def on_mouse_move(x, y):
    """Handle mouse movement events"""
    global last_activity_time
    mouse_events.append(time.time())
    last_activity_time = time.time()


def detect_focus_state() -> Dict[str, Any]:
    """Analyze activity to determine if user is focused or distracted"""
    global current_app, current_website, app_switches
    
    current_time = time.time()
    new_app = get_active_window()
    current_website = get_chrome_active_tab()
    
    # Track app switches
    if new_app and new_app != current_app:
        if current_app is not None:
            app_switches.append(current_time)
        current_app = new_app
    
    # NEW: Check if current website is distracting
    if current_website:
        for distracting_site in DISTRACTING_WEBSITES:
            if distracting_site.lower() in current_website.lower():
                return {
                    "type": "distract",
                    "reason": "distracting_website",
                    "appName": current_app,
                    "website": current_website,
                }
    
    # NEW: Check if current app is in focused apps list (and user is active)
    if current_app:
        app_lower = current_app.lower()
        for focused_app in FOCUSED_APPS:
            if focused_app.lower() in app_lower:
                # If in a focused app AND actively typing, mark as focused
                recent_keyboard_events = [
                    event_time
                    for event_time in keyboard_events
                    if current_time - event_time < CHECK_INTERVAL
                ]
                if len(recent_keyboard_events) > 0:
                    return {
                        "type": "focus",
                        "reason": "focused_app_activity",
                        "appName": current_app,
                        "website": current_website,
                    }
    
    # Check for rapid app switching (distraction)
    recent_switches = [
        switch_time
        for switch_time in app_switches
        if current_time - switch_time < CHECK_INTERVAL
    ]
    
    if len(recent_switches) >= APP_SWITCH_THRESHOLD:
        return {
            "type": "distract",
            "reason": "rapid_app_switching",
            "appName": current_app,
            "website": current_website,
        }
    
    # Check for idle state (distraction)
    time_since_activity = current_time - last_activity_time
    if time_since_activity > IDLE_THRESHOLD:
        return {
            "type": "distract",
            "reason": "idle",
            "appName": current_app,
            "website": current_website,
        }
    
    # Check typing consistency (focus indicator)
    recent_keyboard_events = [
        event_time
        for event_time in keyboard_events
        if current_time - event_time < CHECK_INTERVAL
    ]
    
    # If there's consistent typing activity, user is likely focused
    if len(recent_keyboard_events) > 5:
        return {
            "type": "focus",
            "reason": "consistent_typing",
            "appName": current_app,
            "website": current_website,
        }
    
    # Default: assume focused if there's any recent activity
    if len(recent_keyboard_events) > 0 or len(mouse_events) > 0:
        return {
            "type": "focus",
            "reason": "active",
            "appName": current_app,
            "website": current_website,
        }
    
    # No recent activity - could be idle
    return {
        "type": "distract",
        "reason": "no_recent_activity",
        "appName": current_app,
        "website": current_website,
    }


def send_event_to_backend(event_data: Dict[str, Any]):
    """Send focus/distraction event to backend API"""
    payload = {
        "userId": USER_ID,
        "type": event_data["type"],
        "appName": event_data.get("appName"),
        "website": event_data.get("website"),
    }
    
    try:
        response = requests.post(BACKEND_URL, json=payload, timeout=5)
        if response.status_code in [200, 201]:
            print(f"✅ [{datetime.now().strftime('%H:%M:%S')}] Sent {event_data['type']} event - {event_data.get('appName', 'Unknown app')}")
        else:
            print(f"⚠️  Backend returned status {response.status_code}")
    except requests.exceptions.RequestException as e:
        print(f"❌ Failed to send event to backend: {e}")


def main():
    """Main detection loop"""
    print("🚀 FlowState AI Focus Detector Starting...")
    print(f"📡 Backend URL: {BACKEND_URL}")
    print(f"👤 User ID: {USER_ID}")
    print(f"⏱️  Check interval: {CHECK_INTERVAL} seconds")
    print("Press Ctrl+C to stop\n")
    
    # Start keyboard listener
    keyboard_listener = KeyboardListener(on_press=on_key_press)
    keyboard_listener.start()
    
    # Start mouse listener
    mouse_listener = MouseListener(on_move=on_mouse_move)
    mouse_listener.start()
    
    try:
        while True:
            # Detect focus state
            event_data = detect_focus_state()
            
            # Send to backend
            send_event_to_backend(event_data)
            
            # Wait before next check
            time.sleep(CHECK_INTERVAL)
    
    except KeyboardInterrupt:
        print("\n\n🛑 Stopping focus detector...")
        keyboard_listener.stop()
        mouse_listener.stop()
        print("✅ Focus detector stopped")


if __name__ == "__main__":
    main()

