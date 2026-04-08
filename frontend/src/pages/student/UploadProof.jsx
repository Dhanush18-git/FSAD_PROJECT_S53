import { useState, useEffect } from 'react';
import api from '../../api/axios';
import FileUpload from '../../components/common/FileUpload';
import Loader from '../../components/ui/Loader';
import { LEVELS } from '../../utils/constants';
import toast, { Toaster } from 'react-hot-toast';

export default function UploadProof() {
  const [categories, setCategories] = useState([]);
  const [achievements, setAchievements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [file, setFile] = useState(null);
  const [mode, setMode] = useState('achievement'); // 'achievement' or 'certificate'
  const [form, setForm] = useState({ title: '', description: '', level: 'SCHOOL', categoryId: '', achievementDate: '' });
  const [certForm, setCertForm] = useState({ achievementId: '' });

  useEffect(() => { fetchData(); }, []);

  const fetchData = async () => {
    try {
      const [catRes, achRes] = await Promise.all([
        api.get('/categories'),
        api.get('/achievements', { params: { limit: 100 } }),
      ]);
      setCategories(catRes.data.data);
      setAchievements(achRes.data.data);
      if (catRes.data.data.length > 0) setForm(f => ({ ...f, categoryId: catRes.data.data[0].id }));
    } catch {} finally { setLoading(false); }
  };

  const handleAchievementSubmit = async (e) => {
    e.preventDefault();
    if (!form.title || !form.categoryId || !form.achievementDate) return toast.error('Fill all required fields');
    setSubmitting(true);
    try {
      const meRes = await api.get('/auth/me');
      const studentId = meRes.data.data.student?.id;
      if (!studentId) return toast.error('Student profile not found');
      
      const res = await api.post('/achievements', { ...form, studentId });
      toast.success('Achievement submitted for approval!');
      
      // If file is attached, upload as certificate
      if (file && res.data.data?.id) {
        const formData = new FormData();
        formData.append('certificate', file);
        await api.post(`/certificates/${res.data.data.id}/upload`, formData, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
        toast.success('Certificate uploaded!');
      }
      
      setForm({ title: '', description: '', level: 'SCHOOL', categoryId: categories[0]?.id || '', achievementDate: '' });
      setFile(null);
      fetchData();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Submission failed');
    } finally { setSubmitting(false); }
  };

  const handleCertUpload = async (e) => {
    e.preventDefault();
    if (!file || !certForm.achievementId) return toast.error('Select achievement and file');
    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append('certificate', file);
      await api.post(`/certificates/${certForm.achievementId}/upload`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      toast.success('Certificate uploaded!');
      setFile(null);
      setCertForm({ achievementId: '' });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Upload failed');
    } finally { setSubmitting(false); }
  };

  if (loading) return <Loader fullScreen />;

  return (
    <div className="space-y-6 max-w-2xl">
      <Toaster position="top-right" />
      <div>
        <h1 className="page-header">Upload Proof</h1>
        <p className="text-dark-500 dark:text-dark-400 mt-1">Submit achievements or upload certificates</p>
      </div>

      {/* Toggle */}
      <div className="flex rounded-xl bg-gray-100 dark:bg-dark-800 p-1">
        <button onClick={() => setMode('achievement')} className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all ${mode === 'achievement' ? 'bg-white dark:bg-dark-700 shadow-sm text-primary-600' : 'text-dark-500'}`}>
          New Achievement
        </button>
        <button onClick={() => setMode('certificate')} className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all ${mode === 'certificate' ? 'bg-white dark:bg-dark-700 shadow-sm text-primary-600' : 'text-dark-500'}`}>
          Upload Certificate
        </button>
      </div>

      {mode === 'achievement' ? (
        <form onSubmit={handleAchievementSubmit} className="glass-card space-y-4">
          <div>
            <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-1">Achievement Title *</label>
            <input type="text" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="input-field" placeholder="E.g., First Place in Coding Contest" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-1">Description</label>
            <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="input-field min-h-[80px]" placeholder="Describe your achievement..." />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-1">Category *</label>
              <select value={form.categoryId} onChange={(e) => setForm({ ...form, categoryId: e.target.value })} className="input-field" required>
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
          <div>
            <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-1">Date *</label>
            <input type="date" value={form.achievementDate} onChange={(e) => setForm({ ...form, achievementDate: e.target.value })} className="input-field" required />
          </div>
          <FileUpload file={file} onChange={setFile} label="Attach Certificate (optional)" />
          <button type="submit" disabled={submitting} className="btn-primary w-full py-3">
            {submitting ? 'Submitting...' : 'Submit Achievement'}
          </button>
        </form>
      ) : (
        <form onSubmit={handleCertUpload} className="glass-card space-y-4">
          <div>
            <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-1">Select Achievement *</label>
            <select value={certForm.achievementId} onChange={(e) => setCertForm({ achievementId: e.target.value })} className="input-field" required>
              <option value="">Select an achievement</option>
              {achievements.map((a) => <option key={a.id} value={a.id}>{a.title}</option>)}
            </select>
          </div>
          <FileUpload file={file} onChange={setFile} />
          <button type="submit" disabled={submitting} className="btn-primary w-full py-3">
            {submitting ? 'Uploading...' : 'Upload Certificate'}
          </button>
        </form>
      )}
    </div>
  );
}
