import { useState, useEffect } from 'react';
import api from '../../api/axios';
import SearchBar from '../../components/common/SearchBar';
import { useDebounce } from '../../hooks/useDebounce';
import { HiTrash, HiEye } from 'react-icons/hi';
import { formatDate, getInitials } from '../../utils/helpers';
import Loader from '../../components/ui/Loader';
import Modal from '../../components/ui/Modal';
import toast, { Toaster } from 'react-hot-toast';

export default function Students() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({});
  const [selectedStudent, setSelectedStudent] = useState(null);
  const debouncedSearch = useDebounce(search, 400);

  useEffect(() => {
    fetchStudents();
  }, [page, debouncedSearch]);

  const fetchStudents = async () => {
    try {
      const res = await api.get('/users', { params: { page, limit: 10, search: debouncedSearch, role: 'STUDENT' } });
      setStudents(res.data.data);
      setPagination(res.data.pagination);
    } catch (err) {
      toast.error('Failed to load students');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this student?')) return;
    try {
      await api.delete(`/users/${id}`);
      toast.success('Student deleted');
      fetchStudents();
    } catch (err) {
      toast.error('Failed to delete student');
    }
  };

  if (loading) return <Loader fullScreen />;

  return (
    <div className="space-y-6">
      <Toaster position="top-right" />
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="page-header">Students</h1>
          <p className="text-dark-500 dark:text-dark-400 mt-1">Manage student accounts</p>
        </div>
        <div className="w-full sm:w-72">
          <SearchBar value={search} onChange={setSearch} placeholder="Search students..." />
        </div>
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Student</th>
              <th>Roll Number</th>
              <th>Department</th>
              <th>Year</th>
              <th>Joined</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map((u) => (
              <tr key={u.id}>
                <td>
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary-400 to-accent-400 flex items-center justify-center text-white text-sm font-bold">
                      {getInitials(u.name)}
                    </div>
                    <div>
                      <p className="font-medium text-dark-800 dark:text-dark-100">{u.name}</p>
                      <p className="text-xs text-dark-400">{u.email}</p>
                    </div>
                  </div>
                </td>
                <td><span className="badge-info">{u.student?.rollNumber}</span></td>
                <td>{u.student?.department}</td>
                <td>{u.student?.year}</td>
                <td>{formatDate(u.createdAt)}</td>
                <td>
                  <div className="flex items-center gap-2">
                    <button onClick={() => setSelectedStudent(u)} className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-dark-700 text-primary-500">
                      <HiEye className="w-4 h-4" />
                    </button>
                    <button onClick={() => handleDelete(u.id)} className="p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-red-500">
                      <HiTrash className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {pagination.pages > 1 && (
        <div className="flex items-center justify-center gap-2">
          <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="btn-secondary px-4 py-2 text-sm">Previous</button>
          <span className="text-sm text-dark-500 dark:text-dark-400">Page {page} of {pagination.pages}</span>
          <button onClick={() => setPage(p => Math.min(pagination.pages, p + 1))} disabled={page === pagination.pages} className="btn-secondary px-4 py-2 text-sm">Next</button>
        </div>
      )}

      {/* View Modal */}
      <Modal isOpen={!!selectedStudent} onClose={() => setSelectedStudent(null)} title="Student Details">
        {selectedStudent && (
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-400 to-accent-400 flex items-center justify-center text-white text-xl font-bold">
                {getInitials(selectedStudent.name)}
              </div>
              <div>
                <h3 className="text-xl font-bold text-dark-800 dark:text-white">{selectedStudent.name}</h3>
                <p className="text-dark-400">{selectedStudent.email}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 mt-4">
              <div className="p-3 rounded-xl bg-gray-50 dark:bg-dark-700">
                <p className="text-xs text-dark-400 mb-1">Roll Number</p>
                <p className="font-semibold text-dark-800 dark:text-white">{selectedStudent.student?.rollNumber}</p>
              </div>
              <div className="p-3 rounded-xl bg-gray-50 dark:bg-dark-700">
                <p className="text-xs text-dark-400 mb-1">Department</p>
                <p className="font-semibold text-dark-800 dark:text-white">{selectedStudent.student?.department}</p>
              </div>
              <div className="p-3 rounded-xl bg-gray-50 dark:bg-dark-700">
                <p className="text-xs text-dark-400 mb-1">Year</p>
                <p className="font-semibold text-dark-800 dark:text-white">{selectedStudent.student?.year}</p>
              </div>
              <div className="p-3 rounded-xl bg-gray-50 dark:bg-dark-700">
                <p className="text-xs text-dark-400 mb-1">Joined</p>
                <p className="font-semibold text-dark-800 dark:text-white">{formatDate(selectedStudent.createdAt)}</p>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
