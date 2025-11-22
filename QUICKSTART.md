# Quick Start Guide

Get FlowState AI up and running in 5 minutes!

## Step 1: Start MongoDB

Make sure MongoDB is running on your system:
```bash
# Windows (if installed as service, it should auto-start)
# Or run: mongod

# macOS (with Homebrew)
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```

## Step 2: Backend Setup

```bash
cd backend
npm install
# Create .env file with:
# PORT=5000
# MONGODB_URI=mongodb://localhost:27017/flowstate-ai
# JWT_SECRET=your-secret-key-here
npm run dev
```

Backend should be running on `http://localhost:5000`

## Step 3: Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend should be running on `http://localhost:3000`

## Step 4: (Optional) Python Focus Detector

**Note**: Python 3.8+ must be installed first. Download from [python.org](https://www.python.org/downloads/)

```bash
cd focus_detector
# On Windows, use one of these:
python -m pip install -r requirements.txt
# OR
py -m pip install -r requirements.txt
python focus_detector.py
```

## Step 5: (Optional) Chrome Extension

1. Open Chrome → `chrome://extensions/`
2. Enable "Developer mode"
3. Click "Load unpacked"
4. Select the `browser_extension` folder

## Step 6: Access the App

1. Open `http://localhost:3000`
2. Register a new account or login
3. View your dashboard!

## Demo Mode

If you want to test without authentication:
- Use the demo endpoint: `GET /api/focus/stats/demo?userId=demo`
- The Python script uses `userId: "demo"` by default

## Troubleshooting

- **Backend won't start**: Check MongoDB is running
- **Frontend can't connect**: Verify backend is on port 5000
- **Python script errors**: Run as administrator (Windows) or check permissions
- **Extension not blocking**: Reload the extension and check console

That's it! You're ready to track your focus! 🚀

