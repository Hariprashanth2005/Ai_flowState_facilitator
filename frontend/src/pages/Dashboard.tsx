import { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from '../components/Navbar';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';

interface Stats {
  focusCount: number;
  distractCount: number;
  focusTimeSeconds: number;
  focusTimeMinutes: number;
  focusTimeHours: number;
  focusRatio: number;
  topDistractingApps: Array<{ appName: string; count: number }>;
  topDistractingWebsites: Array<{ website: string; count: number }>;
  timeline: Array<{ hour: number; focus: number; distract: number }>;
  totalEvents: number;
}

const Dashboard = () => {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);
  const [sessionActive, setSessionActive] = useState(false);

  const fetchStats = async () => {
    try {
      const response = await axios.get('/api/focus/stats');
      setStats(response.data);
    } catch (error) {
      console.error('Failed to fetch stats:', error);
      // Fallback to demo endpoint
      try {
        const response = await axios.get('/api/focus/stats/demo?userId=demo');
        setStats(response.data);
      } catch (err) {
        console.error('Failed to fetch demo stats:', err);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
    const interval = setInterval(fetchStats, 10000); // Refresh every 10 seconds
    return () => clearInterval(interval);
  }, []);

  const handleStartSession = () => {
    setSessionActive(true);
    // In a real implementation, this would trigger the Python script or extension
    alert('Focus session started! Make sure the Python detector is running.');
  };

  const COLORS = ['#10b981', '#ef4444', '#3b82f6', '#f59e0b', '#8b5cf6'];

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-xl">Loading dashboard...</div>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
            <p className="mt-2 text-gray-600">Your focus and distraction analytics</p>
          </div>

          {/* Start Focus Session Button */}
          <div className="mb-8">
            <button
              onClick={handleStartSession}
              className={`px-6 py-3 rounded-lg font-semibold text-white ${
                sessionActive
                  ? 'bg-green-600 hover:bg-green-700'
                  : 'bg-blue-600 hover:bg-blue-700'
              }`}
            >
              {sessionActive ? '✓ Focus Session Active' : 'Start Focus Session'}
            </button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow p-6">
              <div className="text-sm font-medium text-gray-500">Focus Time Today</div>
              <div className="mt-2 text-3xl font-bold text-green-600">
                {stats?.focusTimeHours || 0}h {stats?.focusTimeMinutes || 0}m
              </div>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <div className="text-sm font-medium text-gray-500">Distractions Today</div>
              <div className="mt-2 text-3xl font-bold text-red-600">
                {stats?.distractCount || 0}
              </div>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <div className="text-sm font-medium text-gray-500">Focus Ratio</div>
              <div className="mt-2 text-3xl font-bold text-blue-600">
                {stats ? Math.round(stats.focusRatio * 100) : 0}%
              </div>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <div className="text-sm font-medium text-gray-500">Total Events</div>
              <div className="mt-2 text-3xl font-bold text-gray-700">
                {stats?.totalEvents || 0}
              </div>
            </div>
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Timeline Chart */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-semibold mb-4">Timeline</h2>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={stats?.timeline || []}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="hour" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="focus"
                    stroke="#10b981"
                    name="Focus"
                  />
                  <Line
                    type="monotone"
                    dataKey="distract"
                    stroke="#ef4444"
                    name="Distraction"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Focus vs Distraction Pie Chart */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-semibold mb-4">Focus vs Distraction</h2>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={[
                      { name: 'Focus', value: stats?.focusCount || 0 },
                      { name: 'Distraction', value: stats?.distractCount || 0 },
                    ]}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) =>
                      `${name} ${(percent * 100).toFixed(0)}%`
                    }
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    <Cell fill="#10b981" />
                    <Cell fill="#ef4444" />
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Top Distracting Apps and Websites */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-semibold mb-4">Top Distracting Apps</h2>
              {stats?.topDistractingApps && stats.topDistractingApps.length > 0 ? (
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={stats.topDistractingApps}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="appName" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="count" fill="#ef4444" />
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <p className="text-gray-500">No distracting apps detected yet.</p>
              )}
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-semibold mb-4">Top Distracting Websites</h2>
              {stats?.topDistractingWebsites &&
              stats.topDistractingWebsites.length > 0 ? (
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={stats.topDistractingWebsites}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="website" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="count" fill="#f59e0b" />
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <p className="text-gray-500">No distracting websites detected yet.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Dashboard;

