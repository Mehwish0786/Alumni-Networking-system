import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../services/api';
import { GraduationCap, Users, UserCheck, Shield, ChevronRight } from 'lucide-react';

const RegisterPage = () => {
  const [step, setStep] = useState(1);
  const [role, setRole] = useState('');
  const [formData, setFormData] = useState({
    name: '', email: '', password: '', uniqueId: '',
    batch: '', company: '', jobTitle: '', linkedin: '', academicYear: '', allocatedClass: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleRoleSelect = (selectedRole) => {
    setRole(selectedRole);
    setStep(2);
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/auth/register', { ...formData, role });
      alert(role === 'Alumni' ? 'Registration successful! Please wait for admin approval.' : 'Registration successful!');
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  const roleOptions = [
    { name: 'Student', icon: <GraduationCap size={32} />, desc: 'Current Vignan IT student looking to network.' },
    { name: 'Alumni', icon: <Users size={32} />, desc: 'Vignan IT graduate wanting to give back to the community.' },
    { name: 'Faculty', icon: <UserCheck size={32} />, desc: 'Department faculty managing academic relations.' },
    { name: 'Admin', icon: <Shield size={32} />, desc: 'System administrator for management.' }
  ];

  return (
    <div className="min-h-[calc(100vh-64px)] bg-gray-50 flex flex-col items-center justify-center py-12 px-4">
      <div className="max-w-4xl w-full">
        {step === 1 ? (
          <div className="space-y-8">
            <div className="text-center">
              <h2 className="text-4xl font-extrabold text-gray-900">Join Vignan Network</h2>
              <p className="mt-4 text-xl text-gray-600">Choose your role to get started</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {roleOptions.map((opt) => (
                <button
                  key={opt.name}
                  onClick={() => handleRoleSelect(opt.name)}
                  className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center card-hover group"
                >
                  <div className="w-16 h-16 rounded-full bg-primary/5 text-primary flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-all">
                    {opt.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{opt.name}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{opt.desc}</p>
                  <ChevronRight className="mt-6 text-primary opacity-0 group-hover:opacity-100 transition-all" />
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="max-w-2xl mx-auto bg-white p-10 rounded-2xl shadow-xl">
            <button onClick={() => setStep(1)} className="text-sm text-primary font-medium mb-6 hover:underline flex items-center gap-1">
              ← Back to role selection
            </button>
            <h2 className="text-2xl font-bold text-gray-900 mb-8">Register as {role}</h2>
            {error && <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm mb-6">{error}</div>}
            
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="col-span-2 md:col-span-1">
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                <input required name="name" value={formData.name} onChange={handleInputChange} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary" />
              </div>
              <div className="col-span-2 md:col-span-1">
                <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                <input required type="email" name="email" value={formData.email} onChange={handleInputChange} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary" />
              </div>
              <div className="col-span-2 md:col-span-1">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {role === 'Student' || role === 'Alumni' ? 'Registration Number' : role === 'Faculty' ? 'Faculty ID' : 'Admin ID'}
                </label>
                <input required name="uniqueId" value={formData.uniqueId} onChange={handleInputChange} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary" />
              </div>
              <div className="col-span-2 md:col-span-1">
                <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                <input required type="password" name="password" value={formData.password} onChange={handleInputChange} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary" />
              </div>

              {role === 'Student' && (
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Current Academic Year (e.g., 3rd Year)</label>
                  <input required name="academicYear" value={formData.academicYear} onChange={handleInputChange} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary" />
                </div>
              )}

              {(role === 'Student' || role === 'Faculty' || role === 'Alumni') && (
                <div className="col-span-2 md:col-span-1">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    {role === 'Faculty' ? 'Allocated Class / Section' : 'Class / Section'} (e.g., CSE-A)
                  </label>
                  <input name="allocatedClass" value={formData.allocatedClass} onChange={handleInputChange} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary" />
                </div>
              )}

              {role === 'Alumni' && (
                <>
                  <div className="col-span-2 md:col-span-1">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Batch (e.g., 2018-2022)</label>
                    <input required name="batch" value={formData.batch} onChange={handleInputChange} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary" />
                  </div>
                  <div className="col-span-2 md:col-span-1">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Current Company</label>
                    <input required name="company" value={formData.company} onChange={handleInputChange} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary" />
                  </div>
                  <div className="col-span-2 md:col-span-1">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Job Title</label>
                    <input required name="jobTitle" value={formData.jobTitle} onChange={handleInputChange} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary" />
                  </div>
                  <div className="col-span-2 md:col-span-1">
                    <label className="block text-sm font-medium text-gray-700 mb-1">LinkedIn Profile Link</label>
                    <input required name="linkedin" value={formData.linkedin} onChange={handleInputChange} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary" />
                  </div>
                </>
              )}

              <button
                type="submit"
                disabled={loading}
                className="col-span-2 bg-primary text-white font-bold py-4 rounded-lg hover:bg-primary-light transition-all shadow-lg mt-4 disabled:opacity-50"
              >
                {loading ? 'Creating Account...' : 'Complete Registration'}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default RegisterPage;
