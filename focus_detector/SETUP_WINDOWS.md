# Python Setup for Windows

## Python is Not Installed

The `pip` command is not available because Python is not installed on your system.

## Option 1: Install Python (Recommended)

1. **Download Python**:
   - Go to https://www.python.org/downloads/
   - Download Python 3.8 or higher (latest version recommended)

2. **Install Python**:
   - Run the installer
   - ⚠️ **IMPORTANT**: Check the box "Add Python to PATH" during installation
   - Click "Install Now"

3. **Verify Installation**:
   - Close and reopen your terminal/command prompt
   - Run: `python --version`
   - You should see something like: `Python 3.11.x`

4. **Install Dependencies**:
   ```cmd
   cd focus_detector
   # Try one of these:
   py -m pip install -r requirements.txt
   # OR
   python -m pip install -r requirements.txt
   ```

5. **Run the Script**:
   ```cmd
   py focus_detector.py
   # OR
   python focus_detector.py
   ```

**Note**: If you see a warning about `pywin32_postinstall.exe`, you may need to run it once:
```cmd
py -m pywin32_postinstall -install
```

## Option 2: Use Microsoft Store Python

1. Open Microsoft Store
2. Search for "Python 3.11" or "Python 3.12"
3. Click "Install"
4. After installation, use: `python -m pip install -r requirements.txt`

## Option 3: Skip Python Script (App Still Works!)

The Python focus detector is **optional**. The FlowState AI app works perfectly without it:

- ✅ Backend API works
- ✅ Frontend dashboard works
- ✅ Chrome extension works
- ✅ You can manually test the API

The Python script only provides automatic desktop activity tracking. You can always add it later!

## Troubleshooting

**If `python` still doesn't work after installation:**
1. Restart your terminal/command prompt
2. Restart your computer (sometimes needed for PATH changes)
3. Check if Python is in PATH: `echo %PATH%` (should contain Python directory)
4. Try using full path: `C:\Python3x\python.exe -m pip install -r requirements.txt`

**If you get permission errors:**
- Run Command Prompt as Administrator
- Or use: `python -m pip install --user -r requirements.txt`

