import { useState } from 'react';
import Navbar from '../components/Navbar';
import { useAuth } from '../context/AuthContext';

const Settings = () => {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState(true);
  const [blockSites, setBlockSites] = useState(true);
  const [focusGoal, setFocusGoal] = useState(4); // hours

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
            <p className="mt-2 text-gray-600">Manage your FlowState AI preferences</p>
          </div>

          {/* User Profile */}
          <div className="bg-white rounded-lg shadow p-6 mb-6">
            <h2 className="text-xl font-semibold mb-4">Profile</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Username
                </label>
                <input
                  type="text"
                  value={user?.username || ''}
                  disabled
                  className="w-full border border-gray-300 rounded-md px-3 py-2 bg-gray-50"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  value={user?.email || ''}
                  disabled
                  className="w-full border border-gray-300 rounded-md px-3 py-2 bg-gray-50"
                />
              </div>
            </div>
          </div>

          {/* Focus Settings */}
          <div className="bg-white rounded-lg shadow p-6 mb-6">
            <h2 className="text-xl font-semibold mb-4">Focus Settings</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Daily Focus Goal (hours)
                </label>
                <input
                  type="number"
                  min="1"
                  max="12"
                  value={focusGoal}
                  onChange={(e) => setFocusGoal(parseInt(e.target.value))}
                  className="w-full border border-gray-300 rounded-md px-3 py-2"
                />
              </div>
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="notifications"
                  checked={notifications}
                  onChange={(e) => setNotifications(e.target.checked)}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <label htmlFor="notifications" className="ml-2 block text-sm text-gray-900">
                  Enable notifications for distractions
                </label>
              </div>
            </div>
          </div>

          {/* Blocking Settings */}
          <div className="bg-white rounded-lg shadow p-6 mb-6">
            <h2 className="text-xl font-semibold mb-4">Website Blocking</h2>
            <div className="space-y-4">
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="blockSites"
                  checked={blockSites}
                  onChange={(e) => setBlockSites(e.target.checked)}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <label htmlFor="blockSites" className="ml-2 block text-sm text-gray-900">
                  Enable website blocking (requires Chrome extension)
                </label>
              </div>
              <div className="mt-4">
                <p className="text-sm text-gray-600 mb-2">
                  Blocked sites: youtube.com, instagram.com, whatsapp.com, facebook.com
                </p>
                <p className="text-xs text-gray-500">
                  To add more sites, edit the Chrome extension manifest.json
                </p>
              </div>
            </div>
          </div>

          {/* Python Script Info */}
          <div className="bg-white rounded-lg shadow p-6 mb-6">
            <h2 className="text-xl font-semibold mb-4">Focus Detection</h2>
            <div className="space-y-2 text-sm text-gray-600">
              <p>
                To enable automatic focus detection, run the Python script:
              </p>
              <code className="block bg-gray-100 p-2 rounded mt-2">
                python focus_detector/focus_detector.py
              </code>
              <p className="mt-4">
                The script will track your activity and send events to the backend
                automatically.
              </p>
            </div>
          </div>

          {/* Save Button */}
          <div className="flex justify-end">
            <button className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700">
              Save Settings
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Settings;

