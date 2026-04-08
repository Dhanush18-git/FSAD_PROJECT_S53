import { useState, useEffect } from 'react';
import api from '../../api/axios';
import { HiUserGroup, HiAcademicCap, HiClipboardCheck, HiClock } from 'react-icons/hi';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import { formatDate } from '../../utils/helpers';
import Loader from '../../components/ui/Loader';

const COLORS = ['#6366f1', '#ec4899', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await api.get('/admin/dashboard');
      setStats(res.data.data);
    } catch (err) {
      console.error('Failed to load dashboard:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loader fullScreen />;

  const statCards = [
    { label: 'Total Students', value: stats?.totalStudents || 0, icon: HiUserGroup, color: 'from-blue-500 to-blue-600' },
    { label: 'Achievements', value: stats?.totalAchievements || 0, icon: HiAcademicCap, color: 'from-emerald-500 to-emerald-600' },
    { label: 'Participations', value: stats?.totalParticipations || 0, icon: HiClipboardCheck, color: 'from-amber-500 to-amber-600' },
    { label: 'Pending Approvals', value: stats?.pendingApprovals || 0, icon: HiClock, color: 'from-rose-500 to-rose-600' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="page-header">Admin Dashboard</h1>
        <p className="text-dark-500 dark:text-dark-400 mt-1">Overview of the extracurricular achievement system</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card) => (
          <div key={card.label} className="glass-card flex items-center gap-4">
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${card.color} flex items-center justify-center shadow-lg`}>
              <card.icon className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold text-dark-800 dark:text-white">{card.value}</p>
              <p className="text-sm text-dark-500 dark:text-dark-400">{card.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Category Distribution */}
        <div className="glass-card">
          <h3 className="text-lg font-semibold text-dark-800 dark:text-white mb-4">Category Distribution</h3>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={stats?.categoryData || []}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                dataKey="count"
                nameKey="name"
                paddingAngle={3}
              >
                {(stats?.categoryData || []).map((entry, i) => (
                  <Cell key={i} fill={entry.color || COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  background: 'rgba(255,255,255,0.95)',
                  border: 'none',
                  borderRadius: '12px',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-wrap gap-3 mt-2 justify-center">
            {(stats?.categoryData || []).map((c, i) => (
              <div key={i} className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: c.color || COLORS[i % COLORS.length] }} />
                <span className="text-xs text-dark-500 dark:text-dark-400">{c.name} ({c.count})</span>
              </div>
            ))}
          </div>
        </div>

        {/* Level Distribution */}
        <div className="glass-card">
          <h3 className="text-lg font-semibold text-dark-800 dark:text-white mb-4">Achievement Levels</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={stats?.levelData || []}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="level" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip
                contentStyle={{
                  background: 'rgba(255,255,255,0.95)',
                  border: 'none',
                  borderRadius: '12px',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                }}
              />
              <Bar dataKey="count" fill="#6366f1" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Monthly Trend */}
      <div className="glass-card">
        <h3 className="text-lg font-semibold text-dark-800 dark:text-white mb-4">Monthly Achievement Trend</h3>
        <ResponsiveContainer width="100%" height={280}>
          <LineChart data={stats?.monthlyStats || []}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="month" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip
              contentStyle={{
                background: 'rgba(255,255,255,0.95)',
                border: 'none',
                borderRadius: '12px',
                boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
              }}
            />
            <Line type="monotone" dataKey="count" stroke="#6366f1" strokeWidth={3} dot={{ fill: '#6366f1', r: 5 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Recent Achievements */}
      <div className="glass-card">
        <h3 className="text-lg font-semibold text-dark-800 dark:text-white mb-4">Recent Achievements</h3>
        <div className="space-y-3">
          {(stats?.recentAchievements || []).map((a) => (
            <div key={a.id} className="flex items-center gap-4 p-3 rounded-xl bg-gray-50 dark:bg-dark-700/50">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center text-white text-sm font-bold"
                style={{ backgroundColor: a.category?.color || '#6366f1' }}>
                {a.category?.name?.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-dark-800 dark:text-dark-100 truncate">{a.title}</p>
                <p className="text-xs text-dark-400">{a.student?.user?.name} • {a.level}</p>
              </div>
              <span className={`badge-${a.status === 'APPROVED' ? 'success' : a.status === 'PENDING' ? 'warning' : 'danger'}`}>
                {a.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
