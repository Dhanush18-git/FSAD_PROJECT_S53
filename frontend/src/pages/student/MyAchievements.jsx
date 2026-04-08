import { useState, useEffect } from 'react';
import api from '../../api/axios';
import { formatDate } from '../../utils/helpers';
import { LEVEL_COLORS } from '../../utils/constants';
import Loader from '../../components/ui/Loader';
import { HiDownload } from 'react-icons/hi';

export default function MyAchievements() {
  const [achievements, setAchievements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => { fetchAchievements(); }, []);

  const fetchAchievements = async () => {
    try {
      const res = await api.get('/achievements', { params: { limit: 100 } });
      setAchievements(res.data.data);
    } catch {} finally { setLoading(false); }
  };

  const downloadCert = async (certId, fileName) => {
    try {
      const res = await api.get(`/certificates/download/${certId}`, { responseType: 'blob' });
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', fileName);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch {}
  };

  if (loading) return <Loader fullScreen />;

  const filtered = filter ? achievements.filter((a) => a.level === filter) : achievements;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="page-header">My Achievements</h1>
          <p className="text-dark-500 dark:text-dark-400 mt-1">Your achievement timeline</p>
        </div>
        <select value={filter} onChange={(e) => setFilter(e.target.value)} className="input-field w-auto">
          <option value="">All Levels</option>
          {Object.keys(LEVEL_COLORS).map((l) => <option key={l} value={l}>{l}</option>)}
        </select>
      </div>

      {/* Timeline */}
      <div className="relative">
        <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-500 via-accent-500 to-primary-500 hidden sm:block" />
        <div className="space-y-6">
          {filtered.map((a, idx) => (
            <div key={a.id} className="relative flex gap-6 animate-slide-up" style={{ animationDelay: `${idx * 0.1}s` }}>
              <div className="hidden sm:flex flex-col items-center">
                <div className="w-12 h-12 rounded-full flex items-center justify-center text-white text-sm font-bold z-10 shadow-lg"
                  style={{ backgroundColor: a.category?.color || '#6366f1' }}>
                  {a.category?.name?.charAt(0)}
                </div>
              </div>
              <div className="flex-1 glass-card">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 flex-wrap mb-2">
                      <span className={`badge-${a.status === 'APPROVED' ? 'success' : a.status === 'PENDING' ? 'warning' : 'danger'}`}>{a.status}</span>
                      <span className="badge" style={{ backgroundColor: LEVEL_COLORS[a.level] + '20', color: LEVEL_COLORS[a.level] }}>{a.level}</span>
                      <span className="badge" style={{ backgroundColor: a.category?.color + '20', color: a.category?.color }}>{a.category?.name}</span>
                    </div>
                    <h3 className="text-lg font-semibold text-dark-800 dark:text-white">{a.title}</h3>
                    {a.description && <p className="text-sm text-dark-500 dark:text-dark-400 mt-1">{a.description}</p>}
                    <p className="text-xs text-dark-400 mt-2">{formatDate(a.achievementDate)}</p>
                  </div>
                </div>
                {a.certificates?.length > 0 && (
                  <div className="mt-3 pt-3 border-t border-dark-100 dark:border-dark-700 flex gap-2 flex-wrap">
                    {a.certificates.map((cert) => (
                      <button key={cert.id} onClick={() => downloadCert(cert.id, cert.fileName)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 text-xs font-medium hover:bg-primary-100 dark:hover:bg-primary-900/30 transition-colors">
                        <HiDownload className="w-3.5 h-3.5" /> {cert.fileName}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
          {filtered.length === 0 && (
            <div className="text-center py-12 text-dark-400">
              <p className="text-lg">No achievements found</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
