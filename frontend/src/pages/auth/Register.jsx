import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { HiStar, HiMail, HiLockClosed, HiUser, HiIdentification, HiOfficeBuilding, HiEye, HiEyeOff } from 'react-icons/hi';
import toast, { Toaster } from 'react-hot-toast';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: '', email: '', password: '', rollNumber: '', department: '', year: '1st Year',
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.password || !form.rollNumber || !form.department) {
      return toast.error('Please fill in all required fields');
    }
    setLoading(true);
    try {
      await register({ ...form, role: 'STUDENT' });
      toast.success('Registration successful!');
      setTimeout(() => navigate('/student'), 500);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  return (
    <div className="min-h-screen flex">
      <Toaster position="top-right" />
      {/* Left Panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-accent-600 via-primary-700 to-primary-800 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-32 right-20 w-80 h-80 bg-white/10 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-32 left-10 w-64 h-64 bg-primary-300/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
        </div>
        <div className="relative z-10 flex flex-col justify-center items-center text-center p-12">
          <div className="w-24 h-24 rounded-3xl bg-white/10 backdrop-blur-xl flex items-center justify-center mb-8 shadow-2xl">
            <HiStar className="w-14 h-14 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-white mb-4">Join EAMS</h1>
          <p className="text-lg text-white/80 max-w-md">
            Create your account and start building your achievement portfolio today.
          </p>
        </div>
      </div>

      {/* Right Panel */}
      <div className="flex-1 flex items-center justify-center p-8 bg-gray-50 dark:bg-dark-950 overflow-y-auto">
        <div className="w-full max-w-md animate-slide-up">
          <h2 className="text-3xl font-bold text-dark-800 dark:text-white mb-2">Create Account</h2>
          <p className="text-dark-400 dark:text-dark-500 mb-8">Fill in your details to get started</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-1.5">Full Name *</label>
              <div className="relative">
                <HiUser className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-400" />
                <input type="text" value={form.name} onChange={update('name')} placeholder="John Doe" className="input-field pl-11" id="register-name" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-1.5">Email *</label>
              <div className="relative">
                <HiMail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-400" />
                <input type="email" value={form.email} onChange={update('email')} placeholder="you@example.com" className="input-field pl-11" id="register-email" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-1.5">Password *</label>
              <div className="relative">
                <HiLockClosed className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-400" />
                <input type={showPassword ? 'text' : 'password'} value={form.password} onChange={update('password')} placeholder="Min 6 characters" className="input-field pl-11 pr-11" id="register-password" />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-dark-400 hover:text-dark-600">
                  {showPassword ? <HiEyeOff className="w-5 h-5" /> : <HiEye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-1.5">Roll Number *</label>
                <div className="relative">
                  <HiIdentification className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-400" />
                  <input type="text" value={form.rollNumber} onChange={update('rollNumber')} placeholder="CS2024001" className="input-field pl-11" id="register-roll" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-1.5">Year</label>
                <select value={form.year} onChange={update('year')} className="input-field" id="register-year">
                  {['1st Year', '2nd Year', '3rd Year', '4th Year'].map((y) => (
                    <option key={y} value={y}>{y}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-1.5">Department *</label>
              <div className="relative">
                <HiOfficeBuilding className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-400" />
                <input type="text" value={form.department} onChange={update('department')} placeholder="Computer Science" className="input-field pl-11" id="register-dept" />
              </div>
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full py-3" id="register-submit">
              {loading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : 'Create Account'}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-dark-500 dark:text-dark-400">
            Already have an account?{' '}
            <Link to="/login" className="font-semibold text-primary-500 hover:text-primary-600">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
