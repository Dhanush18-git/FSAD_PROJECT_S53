import { useState, useEffect } from 'react';
import api from '../../api/axios';
import Loader from '../../components/ui/Loader';
import { HiDownload, HiDocumentReport } from 'react-icons/hi';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import toast, { Toaster } from 'react-hot-toast';

const COLORS = ['#ef4444', '#f59e0b', '#3b82f6', '#10b981', '#8b5cf6', '#ec4899'];

export default function Reports() {
  const [categoryReport, setCategoryReport] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchReports(); }, []);

  const fetchReports = async () => {
    try {
      const res = await api.get('/reports/categories');
      setCategoryReport(res.data.data);
    } catch { toast.error('Failed to load reports'); }
    finally { setLoading(false); }
  };

  const exportCSV = async () => {
    try {
      const res = await api.get('/reports/export/csv', { responseType: 'blob' });
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'achievements_report.csv');
      document.body.appendChild(link);
      link.click();
      link.remove();
      toast.success('CSV exported');
    } catch { toast.error('Export failed'); }
  };

  const exportPDF = async () => {
    try {
      const res = await api.get('/reports/export/pdf', { responseType: 'blob' });
      const url = window.URL.createObjectURL(new Blob([res.data], { type: 'application/pdf' }));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'achievements_report.pdf');
      document.body.appendChild(link);
      link.click();
      link.remove();
      toast.success('PDF exported');
    } catch { toast.error('Export failed'); }
  };

  if (loading) return <Loader fullScreen />;

  const chartData = categoryReport.map((c) => ({
    name: c.name,
    achievements: c._count?.achievements || 0,
    participations: c._count?.participations || 0,
    color: c.color,
  }));

  return (
    <div className="space-y-6">
      <Toaster position="top-right" />
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="page-header">Reports</h1>
          <p className="text-dark-500 dark:text-dark-400 mt-1">Category analysis and export</p>
        </div>
        <div className="flex gap-3">
          <button onClick={exportCSV} className="btn-secondary text-sm">
            <HiDownload className="w-4 h-4 mr-2" /> Export CSV
          </button>
          <button onClick={exportPDF} className="btn-primary text-sm">
            <HiDocumentReport className="w-4 h-4 mr-2" /> Export PDF
          </button>
        </div>
      </div>

      <div className="glass-card">
        <h3 className="text-lg font-semibold text-dark-800 dark:text-white mb-4">Category-wise Analysis</h3>
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="name" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip contentStyle={{ background: 'rgba(255,255,255,0.95)', border: 'none', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }} />
            <Bar dataKey="achievements" name="Achievements" radius={[8, 8, 0, 0]}>
              {chartData.map((entry, i) => <Cell key={i} fill={entry.color || COLORS[i % COLORS.length]} />)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {categoryReport.map((c, i) => (
          <div key={c.id} className="glass-card">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold" style={{ backgroundColor: c.color || COLORS[i % COLORS.length] }}>
                {c.name.charAt(0)}
              </div>
              <h3 className="font-semibold text-dark-800 dark:text-white">{c.name}</h3>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-xl bg-gray-50 dark:bg-dark-700 text-center">
                <p className="text-2xl font-bold text-dark-800 dark:text-white">{c._count?.achievements || 0}</p>
                <p className="text-xs text-dark-400">Achievements</p>
              </div>
              <div className="p-3 rounded-xl bg-gray-50 dark:bg-dark-700 text-center">
                <p className="text-2xl font-bold text-dark-800 dark:text-white">{c._count?.participations || 0}</p>
                <p className="text-xs text-dark-400">Participations</p>
              </div>
            </div>
            {c.achievements?.length > 0 && (
              <div className="mt-3 pt-3 border-t border-dark-100 dark:border-dark-700">
                <p className="text-xs text-dark-400 mb-2">Top Students:</p>
                {c.achievements.slice(0, 3).map((a) => (
                  <p key={a.id} className="text-xs text-dark-600 dark:text-dark-300">• {a.student?.user?.name}: {a.title}</p>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
