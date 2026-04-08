import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  HiHome, HiAcademicCap, HiUserGroup, HiTag, HiDocumentReport,
  HiClipboardList, HiLogout, HiUser, HiUpload, HiCollection, HiStar,
} from 'react-icons/hi';

const adminLinks = [
  { to: '/admin', icon: HiHome, label: 'Dashboard', end: true },
  { to: '/admin/students', icon: HiUserGroup, label: 'Students' },
  { to: '/admin/achievements', icon: HiAcademicCap, label: 'Achievements' },
  { to: '/admin/categories', icon: HiTag, label: 'Categories' },
  { to: '/admin/reports', icon: HiDocumentReport, label: 'Reports' },
  { to: '/admin/activity-log', icon: HiClipboardList, label: 'Activity Log' },
];

const studentLinks = [
  { to: '/student', icon: HiHome, label: 'Dashboard', end: true },
  { to: '/student/achievements', icon: HiAcademicCap, label: 'My Achievements' },
  { to: '/student/upload', icon: HiUpload, label: 'Upload Proof' },
  { to: '/student/portfolio', icon: HiCollection, label: 'Portfolio' },
  { to: '/student/profile', icon: HiUser, label: 'Profile' },
];

export default function Sidebar({ isOpen, onClose }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const links = user?.role === 'ADMIN' ? adminLinks : studentLinks;

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/40 z-40 lg:hidden backdrop-blur-sm" onClick={onClose} />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 z-50 h-full w-72 bg-white dark:bg-dark-900 border-r border-dark-100 dark:border-dark-800 
        transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:z-0
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="p-6 border-b border-dark-100 dark:border-dark-800">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center shadow-lg">
                <HiStar className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-dark-800 dark:text-white">EAMS</h1>
                <p className="text-xs text-dark-400 dark:text-dark-500">Achievement Portal</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
            <p className="px-4 py-2 text-xs font-semibold text-dark-400 dark:text-dark-500 uppercase tracking-wider">
              {user?.role === 'ADMIN' ? 'Administration' : 'My Space'}
            </p>
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                onClick={onClose}
                className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
              >
                <link.icon className="w-5 h-5" />
                <span>{link.label}</span>
              </NavLink>
            ))}
          </nav>

          {/* User section */}
          <div className="p-4 border-t border-dark-100 dark:border-dark-800">
            <div className="flex items-center gap-3 mb-3 px-2">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary-400 to-accent-400 flex items-center justify-center text-white text-sm font-bold">
                {user?.name?.charAt(0)?.toUpperCase()}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-dark-800 dark:text-dark-100 truncate">{user?.name}</p>
                <p className="text-xs text-dark-400 dark:text-dark-500">{user?.role}</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="sidebar-link w-full text-red-500 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-600"
            >
              <HiLogout className="w-5 h-5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
