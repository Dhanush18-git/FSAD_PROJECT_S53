import { useState, useEffect } from 'react';
import { HiMenuAlt2, HiBell } from 'react-icons/hi';
import { useAuth } from '../../context/AuthContext';
import ThemeToggle from '../ui/ThemeToggle';
import api from '../../api/axios';

export default function Navbar({ onMenuClick }) {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState([]);
  const [showNotifs, setShowNotifs] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    try {
      const res = await api.get('/admin/notifications');
      setNotifications(res.data.data.notifications || []);
      setUnreadCount(res.data.data.unreadCount || 0);
    } catch {}
  };

  const markAllRead = async () => {
    try {
      await api.put('/admin/notifications/read-all');
      setUnreadCount(0);
      setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
    } catch {}
  };

  return (
    <header className="sticky top-0 z-30 bg-white/80 dark:bg-dark-900/80 backdrop-blur-xl border-b border-dark-100 dark:border-dark-800">
      <div className="flex items-center justify-between h-16 px-4 lg:px-6">
        <div className="flex items-center gap-4">
          <button
            onClick={onMenuClick}
            className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-dark-700 lg:hidden transition-colors"
          >
            <HiMenuAlt2 className="w-6 h-6 text-dark-600 dark:text-dark-300" />
          </button>
          <div>
            <h2 className="text-lg font-semibold text-dark-800 dark:text-dark-100">
              Welcome back, <span className="text-gradient">{user?.name?.split(' ')[0]}</span>
            </h2>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />

          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => setShowNotifs(!showNotifs)}
              className="relative p-2.5 rounded-xl bg-gray-100 dark:bg-dark-700 hover:bg-gray-200 dark:hover:bg-dark-600 transition-colors"
            >
              <HiBell className="w-5 h-5 text-dark-600 dark:text-dark-300" />
              {unreadCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {unreadCount > 9 ? '9+' : unreadCount}
                </span>
              )}
            </button>

            {showNotifs && (
              <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-dark-800 rounded-2xl shadow-2xl border border-dark-100 dark:border-dark-700 overflow-hidden animate-scale-in">
                <div className="flex items-center justify-between p-4 border-b border-dark-100 dark:border-dark-700">
                  <h3 className="font-semibold text-dark-800 dark:text-dark-100">Notifications</h3>
                  {unreadCount > 0 && (
                    <button onClick={markAllRead} className="text-xs text-primary-500 hover:text-primary-600 font-medium">
                      Mark all read
                    </button>
                  )}
                </div>
                <div className="max-h-64 overflow-y-auto">
                  {notifications.length === 0 ? (
                    <p className="p-4 text-center text-sm text-dark-400">No notifications</p>
                  ) : (
                    notifications.slice(0, 5).map((n) => (
                      <div key={n.id} className={`p-4 border-b border-dark-50 dark:border-dark-700/50 ${!n.isRead ? 'bg-primary-50/50 dark:bg-primary-900/10' : ''}`}>
                        <p className="text-sm font-medium text-dark-700 dark:text-dark-200">{n.title}</p>
                        <p className="text-xs text-dark-400 mt-1">{n.message}</p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
