import { useState, useEffect } from 'react';
import api from '../../api/axios';
import SearchBar from '../../components/common/SearchBar';
import Modal from '../../components/ui/Modal';
import Loader from '../../components/ui/Loader';
import { useDebounce } from '../../hooks/useDebounce';
import { HiPlus, HiPencil, HiTrash } from 'react-icons/hi';
import { formatDate } from '../../utils/helpers';
import { LEVELS } from '../../utils/constants';
import toast, { Toaster } from 'react-hot-toast';

export default function Achievements() {
  const [achievements, setAchievements] = useState([]);
  const [categories, setCategories] = useState([]);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filterLevel, setFilterLevel] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({});
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ title: '', description: '', level: 'SCHOOL', categoryId: '', studentId: '', achievementDate: '', status: 'PENDING' });
  const debouncedSearch = useDebounce(search, 400);

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    fetchAchievements();
  }, [page, debouncedSearch, filterLevel, filterStatus]);

  const fetchData = async () => {
    try {
      const [catRes, stuRes] = await Promise.all([
        api.get('/categories'),
        api.get('/users', { params: { role: 'STUDENT', limit: 100 } }),
      ]);
      setCategories(catRes.data.data);
      setStudents(stuRes.data.data);
    } catch {}
  };

  const fetchAchievements = async () => {
    try {
      const params = { page, limit: 10, search: debouncedSearch };
      if (filterLevel) params.level = filterLevel;
      if (filterStatus) params.status = filterStatus;
      const res = await api.get('/achievements', { params });
      setAchievements(res.data.data);
      setPagination(res.data.pagination);
    } catch {
      toast.error('Failed to load achievements');
    } finally {
      setLoading(false);
    }
  };

  const openCreate = () => {
    setEditing(null);
    setForm({ title: '', description: '', level: 'SCHOOL', categoryId: categories[0]?.id || '', studentId: '', achievementDate: '', status: 'PENDING' });
    setShowModal(true);
  };

  const openEdit = (a) => {
    setEditing(a);
    setForm({
      title: a.title,
      description: a.description || '',
      level: a.level,
      categoryId: a.categoryId,
      studentId: a.studentId,
      achievementDate: a.achievementDate?.split('T')[0] || '',
      status: a.status,
    });
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editing) {
        await api.put(`/achievements/${editing.id}`, form);
        toast.success('Achievement updated');
      } else {
        await api.post('/achievements', form);
        toast.success('Achievement created');
      }
      setShowModal(false);
      fetchAchievements();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Operation failed');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this achievement?')) return;
    try {
      await api.delete(`/achievements/${id}`);
      toast.success('Achievement deleted');
      fetchAchievements();
    } catch {
      toast.error('Failed to delete');
    }
  };

  if (loading) return <Loader fullScreen />;

  return (
    <div className="space-y-6">
      <Toaster position="top-right" />
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="page-header">Achievements</h1>
          <p className="text-dark-500 dark:text-dark-400 mt-1">Manage student achievements</p>
        </div>
        <button onClick={openCreate} className="btn-primary" id="add-achievement-btn">
          <HiPlus className="w-5 h-5 mr-2" /> Add Achievement
        </button>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1">
          <SearchBar value={search} onChange={setSearch} placeholder="Search achievements..." />
        </div>
        <select value={filterLevel} onChange={(e) => { setFilterLevel(e.target.value); setPage(1); }} className="input-field w-auto">
          <option value="">All Levels</option>
          {LEVELS.map((l) => <option key={l} value={l}>{l}</option>)}
        </select>
        <select value={filterStatus} onChange={(e) => { setFilterStatus(e.target.value); setPage(1); }} className="input-field w-auto">
          <option value="">All Status</option>
          <option value="PENDING">Pending</option>
          <option value="APPROVED">Approved</option>
          <option value="REJECTED">Rejected</option>
        </select>
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Student</th>
              <th>Category</th>
              <th>Level</th>
              <th>Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {achievements.map((a) => (
              <tr key={a.id}>
                <td className="font-medium text-dark-800 dark:text-dark-100 max-w-[200px] truncate">{a.title}</td>
                <td>{a.student?.user?.name}</td>
                <td>
                  <span className="badge" style={{ backgroundColor: a.category?.color + '20', color: a.category?.color }}>
                    {a.category?.name}
                  </span>
                </td>
                <td><span className="badge-info">{a.level}</span></td>
                <td>{formatDate(a.achievementDate)}</td>
                <td>
                  <span className={`badge-${a.status === 'APPROVED' ? 'success' : a.status === 'PENDING' ? 'warning' : 'danger'}`}>
                    {a.status}
                  </span>
                </td>
                <td>
                  <div className="flex items-center gap-1">
                    <button onClick={() => openEdit(a)} className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-dark-700 text-primary-500"><HiPencil className="w-4 h-4" /></button>
                    <button onClick={() => handleDelete(a.id)} className="p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-red-500"><HiTrash className="w-4 h-4" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {pagination.pages > 1 && (
        <div className="flex items-center justify-center gap-2">
          <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="btn-secondary px-4 py-2 text-sm">Previous</button>
          <span className="text-sm text-dark-500">Page {page} of {pagination.pages}</span>
          <button onClick={() => setPage(p => Math.min(pagination.pages, p + 1))} disabled={page === pagination.pages} className="btn-secondary px-4 py-2 text-sm">Next</button>
        </div>
      )}

      {/* Create/Edit Modal */}
      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title={editing ? 'Edit Achievement' : 'Add Achievement'} size="lg">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-1">Title *</label>
            <input type="text" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="input-field" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-1">Description</label>
            <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="input-field min-h-[80px]" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-1">Category *</label>
              <select value={form.categoryId} onChange={(e) => setForm({ ...form, categoryId: e.target.value })} className="input-field" required>
                <option value="">Select category</option>
                {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-1">Level *</label>
              <select value={form.level} onChange={(e) => setForm({ ...form, level: e.target.value })} className="input-field" required>
                {LEVELS.map((l) => <option key={l} value={l}>{l}</option>)}
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-1">Student *</label>
              <select value={form.studentId} onChange={(e) => setForm({ ...form, studentId: e.target.value })} className="input-field" required>
                <option value="">Select student</option>
                {students.map((s) => <option key={s.id} value={s.student?.id}>{s.name} ({s.student?.rollNumber})</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-1">Date *</label>
              <input type="date" value={form.achievementDate} onChange={(e) => setForm({ ...form, achievementDate: e.target.value })} className="input-field" required />
            </div>
          </div>
          {editing && (
            <div>
              <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-1">Status</label>
              <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} className="input-field">
                <option value="PENDING">Pending</option>
                <option value="APPROVED">Approved</option>
                <option value="REJECTED">Rejected</option>
              </select>
            </div>
          )}
          <div className="flex justify-end gap-3 pt-4">
            <button type="button" onClick={() => setShowModal(false)} className="btn-secondary">Cancel</button>
            <button type="submit" className="btn-primary">{editing ? 'Update' : 'Create'}</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
