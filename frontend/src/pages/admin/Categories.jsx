import { useState, useEffect } from 'react';
import api from '../../api/axios';
import Modal from '../../components/ui/Modal';
import Loader from '../../components/ui/Loader';
import { HiPlus, HiPencil, HiTrash } from 'react-icons/hi';
import toast, { Toaster } from 'react-hot-toast';

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: '', description: '', color: '#6366f1', icon: 'trophy' });

  useEffect(() => { fetchCategories(); }, []);

  const fetchCategories = async () => {
    try {
      const res = await api.get('/categories');
      setCategories(res.data.data);
    } catch { toast.error('Failed to load categories'); }
    finally { setLoading(false); }
  };

  const openCreate = () => { setEditing(null); setForm({ name: '', description: '', color: '#6366f1', icon: 'trophy' }); setShowModal(true); };
  const openEdit = (c) => { setEditing(c); setForm({ name: c.name, description: c.description || '', color: c.color, icon: c.icon }); setShowModal(true); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editing) { await api.put(`/categories/${editing.id}`, form); toast.success('Category updated'); }
      else { await api.post('/categories', form); toast.success('Category created'); }
      setShowModal(false); fetchCategories();
    } catch (err) { toast.error(err.response?.data?.message || 'Failed'); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this category? This may fail if achievements are linked.')) return;
    try { await api.delete(`/categories/${id}`); toast.success('Category deleted'); fetchCategories(); }
    catch { toast.error('Cannot delete: has linked records'); }
  };

  if (loading) return <Loader fullScreen />;

  return (
    <div className="space-y-6">
      <Toaster position="top-right" />
      <div className="flex items-center justify-between">
        <div>
          <h1 className="page-header">Categories</h1>
          <p className="text-dark-500 dark:text-dark-400 mt-1">Manage achievement categories</p>
        </div>
        <button onClick={openCreate} className="btn-primary"><HiPlus className="w-5 h-5 mr-2" /> Add Category</button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {categories.map((c) => (
          <div key={c.id} className="glass-card group">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center text-white text-lg font-bold shadow-lg" style={{ backgroundColor: c.color }}>
                  {c.name.charAt(0)}
                </div>
                <div>
                  <h3 className="font-semibold text-dark-800 dark:text-white">{c.name}</h3>
                  <p className="text-xs text-dark-400 mt-0.5">{c.description || 'No description'}</p>
                </div>
              </div>
              <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button onClick={() => openEdit(c)} className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-dark-700 text-primary-500"><HiPencil className="w-4 h-4" /></button>
                <button onClick={() => handleDelete(c.id)} className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-red-500"><HiTrash className="w-4 h-4" /></button>
              </div>
            </div>
            <div className="flex gap-4 mt-4 pt-4 border-t border-dark-100 dark:border-dark-700">
              <div className="text-center">
                <p className="text-lg font-bold text-dark-800 dark:text-white">{c._count?.achievements || 0}</p>
                <p className="text-xs text-dark-400">Achievements</p>
              </div>
              <div className="text-center">
                <p className="text-lg font-bold text-dark-800 dark:text-white">{c._count?.participations || 0}</p>
                <p className="text-xs text-dark-400">Participations</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title={editing ? 'Edit Category' : 'Add Category'}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-1">Name *</label>
            <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input-field" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-1">Description</label>
            <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="input-field min-h-[60px]" />
          </div>
          <div>
            <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-1">Color</label>
            <div className="flex items-center gap-3">
              <input type="color" value={form.color} onChange={(e) => setForm({ ...form, color: e.target.value })} className="w-12 h-10 rounded-lg border-0 cursor-pointer" />
              <input type="text" value={form.color} onChange={(e) => setForm({ ...form, color: e.target.value })} className="input-field" />
            </div>
          </div>
          <div className="flex justify-end gap-3 pt-4">
            <button type="button" onClick={() => setShowModal(false)} className="btn-secondary">Cancel</button>
            <button type="submit" className="btn-primary">{editing ? 'Update' : 'Create'}</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
