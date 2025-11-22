# FlowState AI - Focus & Distraction Tracker

A full-stack application that helps users stay focused by detecting distractions, blocking distracting websites/apps, and showing comprehensive stats on a dashboard.

## 🚀 Features

- **Real-time Focus Detection**: Python script tracks keyboard, mouse, and app switching activity
- **Website Blocking**: Chrome extension blocks distracting sites automatically
- **Dashboard Analytics**: Beautiful charts showing focus time, distractions, and patterns
- **User Authentication**: JWT-based auth system
- **Timeline Visualization**: See your focus patterns throughout the day

## 📁 Project Structure

```
flowstate-ai/
├── backend/              # Node.js + Express + TypeScript backend
│   ├── src/
│   │   ├── controllers/  # Business logic
│   │   ├── models/       # MongoDB models
│   │   ├── routes/       # API routes
│   │   └── server.ts     # Express server
│   ├── package.json
│   └── tsconfig.json
├── frontend/             # React + Vite + TailwindCSS
│   ├── src/
│   │   ├── components/   # React components
│   │   ├── pages/        # Page components
│   │   ├── context/      # React context
│   │   └── App.tsx
│   ├── package.json
│   └── vite.config.ts
├── focus_detector/       # Python focus detection script
│   ├── focus_detector.py
│   └── requirements.txt
├── browser_extension/    # Chrome extension
│   ├── manifest.json
│   ├── background.js
│   ├── popup.html
│   └── blocked.html
└── README.md
```

## 🛠️ Technology Stack

- **Backend**: Node.js + Express + TypeScript
- **Database**: MongoDB (Mongoose)
- **Frontend**: React + Vite + TailwindCSS
- **Charts**: Recharts
- **Desktop Script**: Python (pynput, psutil, pywin32)
- **Browser Extension**: Chrome Extension Manifest V3

## 📦 Prerequisites

- Node.js (v16 or higher)
- MongoDB (running locally or MongoDB Atlas)
- Python 3.8+
- Chrome browser (for extension)
- npm or yarn

## 🚀 Setup Instructions

### 1. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file (copy from .env.example)
# Edit .env and set your MongoDB URI and JWT secret
cp .env.example .env

# Start the development server
npm run dev
```

The backend will run on `http://localhost:5000`

**Environment Variables (.env):**
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/flowstate-ai
JWT_SECRET=your-secret-key-change-in-production
NODE_ENV=development
```

### 2. Frontend Setup

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start the development server
npm run dev
```

The frontend will run on `http://localhost:3000`

### 3. Python Focus Detector Setup

**Prerequisites**: Python 3.8+ must be installed. Download from [python.org](https://www.python.org/downloads/) if needed.

```bash
# Navigate to focus_detector directory
cd focus_detector

# Install Python dependencies
# On Windows, try one of these:
python -m pip install -r requirements.txt
# OR
py -m pip install -r requirements.txt
# OR if Python 3 is explicitly installed:
python3 -m pip install -r requirements.txt

# Run the focus detector script
python focus_detector.py
# OR
py focus_detector.py
```

**Note**: 
- On Windows, you may need to run as administrator for some features to work properly
- If `pip` is not recognized, use `python -m pip` instead
- Make sure Python is added to your system PATH during installation

**Configuration**: Edit `focus_detector.py` to change:
- `BACKEND_URL`: Backend API endpoint (default: `http://localhost:5000/api/focus/event`)
- `USER_ID`: Your user ID (default: `"demo"`)
- `CHECK_INTERVAL`: How often to send events (default: 10 seconds)

### 4. Chrome Extension Setup

1. Open Chrome and navigate to `chrome://extensions/`
2. Enable "Developer mode" (toggle in top right)
3. Click "Load unpacked"
4. Select the `browser_extension` folder
5. The extension is now active!

**Note**: You may need to create icon files (`icon16.png`, `icon48.png`, `icon128.png`) or remove the icon references from `manifest.json` if you don't have icons.

**To customize blocked sites**: Edit `browser_extension/background.js` and modify the `BLOCKED_SITES` array.

## 📖 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Focus Events
- `POST /api/focus/event` - Create focus/distraction event
- `GET /api/focus/events` - Get focus events (requires auth)
- `GET /api/focus/stats` - Get dashboard stats (requires auth)
- `GET /api/focus/stats/demo?userId=demo` - Get demo stats (no auth)

## 🎯 Usage

1. **Start Backend**: Run `npm run dev` in the `backend` directory
2. **Start Frontend**: Run `npm run dev` in the `frontend` directory
3. **Start Python Detector** (optional): Run `python focus_detector.py` in the `focus_detector` directory
4. **Load Chrome Extension** (optional): Load the extension in Chrome
5. **Access Dashboard**: Open `http://localhost:3000` in your browser
6. **Login/Register**: Create an account or login
7. **View Stats**: Check the dashboard for your focus analytics

## 🔧 Configuration

### Python Detector Rules

The Python script detects distractions based on:
- **Rapid App Switching**: 3+ app switches in 10 seconds = distraction
- **Idle Detection**: 30+ seconds of no activity = distraction
- **Typing Activity**: Consistent typing = focused

### Chrome Extension

Blocked sites by default:
- youtube.com
- instagram.com
- whatsapp.com
- facebook.com
- twitter.com
- reddit.com
- tiktok.com

## 🐛 Troubleshooting

### Backend Issues
- **MongoDB Connection Error**: Make sure MongoDB is running (`mongod` or MongoDB service)
- **Port Already in Use**: Change `PORT` in `.env` file

### Frontend Issues
- **CORS Errors**: Backend CORS is enabled, but check if backend is running
- **API Errors**: Verify backend is running on port 5000

### Python Script Issues
- **Permission Errors**: Run as administrator (Windows) or use `sudo` (Linux/Mac)
- **Module Not Found**: Run `pip install -r requirements.txt`
- **Windows-specific**: `pywin32` may require additional setup

### Chrome Extension Issues
- **Not Blocking Sites**: Check that extension is enabled and reload it
- **CORS Errors**: Backend must allow requests from extension origin

## 📝 Development

### Backend Development
```bash
cd backend
npm run dev  # Uses ts-node-dev for hot reload
```

### Frontend Development
```bash
cd frontend
npm run dev  # Vite dev server with HMR
```

### Building for Production

**Backend:**
```bash
cd backend
npm run build
npm start
```

**Frontend:**
```bash
cd frontend
npm run build
# Serve the dist/ folder with a static server
```

## 🎨 Features Overview

### Dashboard
- Total focus time today
- Total distractions today
- Focus-to-distraction ratio
- Timeline charts
- Top distracting apps/websites

### Stats Page
- Detailed event timeline
- Date range filtering
- Event history table

### Settings Page
- User profile
- Focus goals
- Notification preferences
- Website blocking settings

## 📄 License

This project is open source and available for educational purposes.

## 🤝 Contributing

Feel free to fork, modify, and use this project for your own purposes!

## 📧 Support

For issues or questions, please check the troubleshooting section or create an issue in the repository.

---

**Built with ❤️ for better focus and productivity**

