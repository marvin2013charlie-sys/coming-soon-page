import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Users, MapPin, Mail, Download, RefreshCw, FileText, LogOut } from 'lucide-react';
import ChatbotWidget from './ChatbotWidget';
import { useAuth } from '../context/AuthContext';
import { authFetch } from '../context/AuthContext';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [waitlistData, setWaitlistData] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    
    try {
      // Fetch stats
      const statsResponse = await authFetch(`${process.env.REACT_APP_BACKEND_URL}/api/waitlist/stats`);
      const statsData = await statsResponse.json();
      setStats(statsData);

      // Fetch all waitlist entries
      const waitlistResponse = await authFetch(`${process.env.REACT_APP_BACKEND_URL}/api/admin/waitlist`);
      const waitlistJson = await waitlistResponse.json();
      setWaitlistData(waitlistJson);
      
      setLoading(false);
    } catch (err) {
      console.error('Error fetching data:', err);
      setError('Failed to load data. Please try again.');
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const downloadCSV = () => {
    const headers = ['Email', 'First Name', 'Role', 'Postcode', 'Council Name', 'Council Area', 'Issue', 'Urgency', 'Email Sent', 'Created At'];
    const rows = waitlistData.map(entry => [
      entry.email,
      entry.first_name || '',
      entry.role,
      entry.postcode,
      entry.council_name || 'N/A',
      entry.council_area || 'N/A',
      (entry.issue || '').replace(/"/g, "'"),
      entry.urgency || '',
      entry.email_sent ? 'Yes' : 'No',
      new Date(entry.created_at).toLocaleString()
    ]);
    
    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `civicbot-waitlist-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  return (
    <div className="min-h-screen bg-stone-50 font-body">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <img 
              src="/civicbot-logo.jpeg" 
              alt="CivicBot Logo" 
              className="h-12 w-auto cursor-pointer"
              onClick={() => navigate('/')}
            />
            <div>
              <h1 className="font-display text-xl font-bold text-stone-900">Admin Dashboard</h1>
              <p className="text-sm text-stone-500">Waitlist Management</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/admin/blogs')}
              data-testid="admin-to-blogs-btn"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 bg-white border border-stone-200 rounded-full text-sm font-medium text-stone-700 hover:bg-stone-50 transition-colors"
            >
              <FileText className="w-4 h-4" />
              Blog Manager
            </button>
            <span className="hidden md:inline text-xs text-stone-500">{user?.email}</span>
            <button
              onClick={handleLogout}
              data-testid="admin-logout-btn"
              className="flex items-center gap-2 px-4 py-2 bg-white border border-stone-200 rounded-full text-sm font-medium text-stone-700 hover:bg-stone-50 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="pt-32 pb-24 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          {/* Stats Cards */}
          {stats && (
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <div className="bg-white border border-stone-200 rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-2">
                  <Users className="w-5 h-5 text-[#8B5CF6]" />
                  <p className="text-sm font-medium text-stone-600">Total Signups</p>
                </div>
                <p className="text-3xl font-bold text-stone-900">{stats.total_signups}</p>
              </div>
              
              <div className="bg-white border border-stone-200 rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-2">
                  <Users className="w-5 h-5 text-[#8B5CF6]" />
                  <p className="text-sm font-medium text-stone-600">Residents</p>
                </div>
                <p className="text-3xl font-bold text-stone-900">{stats.by_role.resident || 0}</p>
              </div>
              
              <div className="bg-white border border-stone-200 rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-2">
                  <Users className="w-5 h-5 text-[#8B5CF6]" />
                  <p className="text-sm font-medium text-stone-600">Council</p>
                </div>
                <p className="text-3xl font-bold text-stone-900">{stats.by_role.council || 0}</p>
              </div>
              
              <div className="bg-white border border-stone-200 rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-2">
                  <Mail className="w-5 h-5 text-[#8B5CF6]" />
                  <p className="text-sm font-medium text-stone-600">Emails Sent</p>
                </div>
                <p className="text-3xl font-bold text-stone-900">{stats.emails_sent}</p>
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex justify-between items-center mb-6">
            <h2 className="font-display text-2xl font-bold text-stone-900">All Signups</h2>
            <div className="flex gap-3">
              <button
                onClick={fetchData}
                disabled={loading}
                className="flex items-center gap-2 px-4 py-2 bg-white border border-stone-200 rounded-full hover:bg-stone-50 transition-colors text-sm font-medium text-stone-700"
              >
                <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                Refresh
              </button>
              <button
                onClick={downloadCSV}
                disabled={waitlistData.length === 0}
                className="flex items-center gap-2 px-4 py-2 bg-[#8B5CF6] hover:bg-[#7C3AED] text-white rounded-full transition-colors text-sm font-medium disabled:opacity-50"
              >
                <Download className="w-4 h-4" />
                Download CSV
              </button>
            </div>
          </div>

          {/* Table */}
          <div className="bg-white border border-stone-200 rounded-2xl overflow-hidden">
            {loading ? (
              <div className="p-12 text-center">
                <RefreshCw className="w-8 h-8 text-[#8B5CF6] animate-spin mx-auto mb-3" />
                <p className="text-stone-600">Loading waitlist data...</p>
              </div>
            ) : error ? (
              <div className="p-12 text-center">
                <p className="text-red-600 mb-4">{error}</p>
                <button
                  onClick={fetchData}
                  className="text-[#8B5CF6] hover:underline font-medium"
                >
                  Try Again
                </button>
              </div>
            ) : waitlistData.length === 0 ? (
              <div className="p-12 text-center">
                <Users className="w-12 h-12 text-stone-300 mx-auto mb-3" />
                <p className="text-stone-600">No signups yet</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-stone-50 border-b border-stone-200">
                    <tr>
                      <th className="text-left px-6 py-4 text-xs font-bold text-stone-600 uppercase tracking-wider">Email</th>
                      <th className="text-left px-6 py-4 text-xs font-bold text-stone-600 uppercase tracking-wider">Name</th>
                      <th className="text-left px-6 py-4 text-xs font-bold text-stone-600 uppercase tracking-wider">Role</th>
                      <th className="text-left px-6 py-4 text-xs font-bold text-stone-600 uppercase tracking-wider">Postcode</th>
                      <th className="text-left px-6 py-4 text-xs font-bold text-stone-600 uppercase tracking-wider">Council</th>
                      <th className="text-left px-6 py-4 text-xs font-bold text-stone-600 uppercase tracking-wider">Issue</th>
                      <th className="text-left px-6 py-4 text-xs font-bold text-stone-600 uppercase tracking-wider">Urgency</th>
                      <th className="text-left px-6 py-4 text-xs font-bold text-stone-600 uppercase tracking-wider">Email Sent</th>
                      <th className="text-left px-6 py-4 text-xs font-bold text-stone-600 uppercase tracking-wider">Joined</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-200">
                    {waitlistData.map((entry, index) => (
                      <tr key={index} className="hover:bg-stone-50 transition-colors">
                        <td className="px-6 py-4 text-sm text-stone-900">{entry.email}</td>
                        <td className="px-6 py-4 text-sm text-stone-700">{entry.first_name || '-'}</td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium ${
                            entry.role === 'resident' ? 'bg-blue-100 text-blue-700' :
                            entry.role === 'council' ? 'bg-green-100 text-green-700' :
                            'bg-purple-100 text-purple-700'
                          }`}>
                            {entry.role}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm text-stone-900 font-mono">{entry.postcode}</td>
                        <td className="px-6 py-4 text-sm text-stone-900">{entry.council_name || '-'}</td>
                        <td className="px-6 py-4 text-sm text-stone-600 max-w-xs">
                          <div className="line-clamp-2" title={entry.issue || ''}>{entry.issue || '-'}</div>
                        </td>
                        <td className="px-6 py-4">
                          {entry.urgency ? (
                            <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${
                              entry.urgency === 'high' ? 'bg-red-100 text-red-700' :
                              entry.urgency === 'medium' ? 'bg-amber-100 text-amber-700' :
                              'bg-stone-100 text-stone-700'
                            }`}>
                              {entry.urgency}
                            </span>
                          ) : <span className="text-stone-400 text-sm">-</span>}
                        </td>
                        <td className="px-6 py-4">
                          {entry.email_sent ? (
                            <span className="text-green-600 text-sm font-medium">✓ Sent</span>
                          ) : (
                            <span className="text-stone-400 text-sm">Pending</span>
                          )}
                        </td>
                        <td className="px-6 py-4 text-sm text-stone-600">
                          {new Date(entry.created_at).toLocaleDateString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Summary */}
          {waitlistData.length > 0 && (
            <div className="mt-4 text-sm text-stone-600 text-center">
              Showing {waitlistData.length} {waitlistData.length === 1 ? 'entry' : 'entries'}
            </div>
          )}
        </div>
      </div>

      {/* Chatbot Widget */}
      <ChatbotWidget />
    </div>
  );
};

export default AdminDashboard;