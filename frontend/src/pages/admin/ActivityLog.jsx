import { useState, useEffect } from 'react';
import api from '../../api/axios';
import Loader from '../../components/ui/Loader';
import { formatDateTime } from '../../utils/helpers';

export default function ActivityLog() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({});

  useEffect(() => { fetchLogs(); }, [page]);

  const fetchLogs = async () => {
    try {
      const res = await api.get('/admin/activity-logs', { params: { page, limit: 20 } });
      setLogs(res.data.data);
      setPagination(res.data.pagination);
    } catch {} finally { setLoading(false); }
  };

  const actionColors = {
    CREATE: 'badge-success',
    UPDATE: 'badge-warning',
    DELETE: 'badge-danger',
  };

  if (loading) return <Loader fullScreen />;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="page-header">Activity Log</h1>
        <p className="text-dark-500 dark:text-dark-400 mt-1">Track admin actions and changes</p>
      </div>

      <div className="space-y-3">
        {logs.map((log) => (
          <div key={log.id} className="glass-card !p-4 flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-400 to-accent-400 flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
              {log.user?.name?.charAt(0)}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-medium text-dark-800 dark:text-dark-100">{log.user?.name}</span>
                <span className={actionColors[log.action] || 'badge-info'}>{log.action}</span>
                <span className="text-sm text-dark-500 dark:text-dark-400">{log.entity} #{log.entityId}</span>
              </div>
              {log.details && <p className="text-sm text-dark-500 dark:text-dark-400 mt-1">{log.details}</p>}
              <p className="text-xs text-dark-400 mt-1">{formatDateTime(log.createdAt)}</p>
            </div>
          </div>
        ))}
        {logs.length === 0 && (
          <div className="text-center py-12 text-dark-400">
            <p className="text-lg">No activity logs yet</p>
          </div>
        )}
      </div>

      {pagination.pages > 1 && (
        <div className="flex items-center justify-center gap-2">
          <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="btn-secondary px-4 py-2 text-sm">Previous</button>
          <span className="text-sm text-dark-500">Page {page} of {pagination.pages}</span>
          <button onClick={() => setPage(p => Math.min(pagination.pages, p + 1))} disabled={page === pagination.pages} className="btn-secondary px-4 py-2 text-sm">Next</button>
        </div>
      )}
    </div>
  );
}
