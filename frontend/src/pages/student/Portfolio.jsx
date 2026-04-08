import { useState, useEffect } from 'react';
import api from '../../api/axios';
import Loader from '../../components/ui/Loader';
import { formatDate, getInitials } from '../../utils/helpers';
import { LEVEL_COLORS } from '../../utils/constants';
import { useAuth } from '../../context/AuthContext';
import { HiAcademicCap, HiStar, HiMail, HiOfficeBuilding } from 'react-icons/hi';

export default function Portfolio() {
  const { user } = useAuth();
  const [achievements, setAchievements] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchData(); }, []);

  const fetchData = async () => {
    try {
      const res = await api.get('/achievements', { params: { limit: 100 } });
      setAchievements(res.data.data.filter(a => a.status === 'APPROVED'));
    } catch {} finally { setLoading(false); }
  };

  if (loading) return <Loader fullScreen />;

  const levelOrder = ['INTERNATIONAL', 'NATIONAL', 'STATE', 'DISTRICT', 'SCHOOL'];
  const sorted = [...achievements].sort((a, b) => levelOrder.indexOf(a.level) - levelOrder.indexOf(b.level));

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-600 via-primary-700 to-accent-700 p-8 md:p-12">
        <div className="absolute inset-0">
          <div className="absolute top-10 right-10 w-48 h-48 bg-white/5 rounded-full blur-2xl" />
          <div className="absolute bottom-10 left-10 w-64 h-64 bg-accent-400/10 rounded-full blur-3xl" />
        </div>
        <div className="relative z-10 flex flex-col md:flex-row items-center gap-6">
          <div className="w-24 h-24 rounded-3xl bg-white/10 backdrop-blur-xl flex items-center justify-center text-white text-4xl font-bold shadow-2xl">
            {getInitials(user?.name)}
          </div>
          <div className="text-center md:text-left">
            <h1 className="text-3xl font-bold text-white">{user?.name}</h1>
            <div className="flex flex-wrap gap-3 mt-2 justify-center md:justify-start">
              <span className="flex items-center gap-1 text-white/70 text-sm"><HiMail className="w-4 h-4" /> {user?.email}</span>
              <span className="flex items-center gap-1 text-white/70 text-sm"><HiOfficeBuilding className="w-4 h-4" /> {user?.student?.department}</span>
            </div>
            {user?.student?.bio && <p className="text-white/60 mt-3 max-w-lg">{user.student.bio}</p>}
          </div>
          <div className="md:ml-auto flex gap-6 text-center">
            <div>
              <p className="text-3xl font-bold text-white">{achievements.length}</p>
              <p className="text-sm text-white/60">Achievements</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-white">{new Set(achievements.map(a => a.categoryId)).size}</p>
              <p className="text-sm text-white/60">Categories</p>
            </div>
          </div>
        </div>
      </div>

      {/* Achievement Grid */}
      <div>
        <h2 className="text-xl font-bold text-dark-800 dark:text-white mb-4 flex items-center gap-2">
          <HiAcademicCap className="w-6 h-6 text-primary-500" /> Achievements Portfolio
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {sorted.map((a, idx) => (
            <div key={a.id} className="glass-card animate-slide-up group" style={{ animationDelay: `${idx * 0.05}s` }}>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white text-sm font-bold flex-shrink-0 shadow-md"
                  style={{ backgroundColor: a.category?.color || '#6366f1' }}>
                  <HiStar className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-dark-800 dark:text-white text-sm leading-tight">{a.title}</h3>
                  <div className="flex gap-2 mt-2">
                    <span className="badge" style={{ backgroundColor: LEVEL_COLORS[a.level] + '20', color: LEVEL_COLORS[a.level] }}>{a.level}</span>
                    <span className="badge" style={{ backgroundColor: a.category?.color + '20', color: a.category?.color }}>{a.category?.name}</span>
                  </div>
                </div>
              </div>
              {a.description && <p className="text-xs text-dark-500 dark:text-dark-400 mt-3 line-clamp-2">{a.description}</p>}
              <p className="text-xs text-dark-400 mt-2">{formatDate(a.achievementDate)}</p>
            </div>
          ))}
        </div>
        {sorted.length === 0 && (
          <div className="text-center py-16 text-dark-400">
            <HiAcademicCap className="w-16 h-16 mx-auto mb-4 opacity-30" />
            <p className="text-lg">No approved achievements yet</p>
            <p className="text-sm mt-1">Your approved achievements will appear here</p>
          </div>
        )}
      </div>
    </div>
  );
}
