import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Camera, Save } from 'lucide-react';
import api from '../services/api';

const SettingsPage = () => {
  const { user, login } = useContext(AuthContext); // login function updates the global state

  const [formData, setFormData] = useState({
    name: user?.name || '',
    bio: user?.bio || '',
    company: user?.company || '',
    jobTitle: user?.jobTitle || '',
    linkedin: user?.linkedin || '',
    profileImage: user?.profileImage || '',
    password: ''
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, profileImage: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      const { data } = await api.put('/users/profile', formData);
      login(data); // update global context with new user info
      setMessage({ type: 'success', text: 'Profile updated successfully!' });
      setFormData(prev => ({ ...prev, password: '' })); // clear password field
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Failed to update profile' });
    } finally {
      setLoading(false);
    }
  };

  if (!user) return <div className="p-8 text-center">Loading...</div>;

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-8">
      <div className="bg-white rounded-2xl shadow-sm border p-6 md:p-8">
        <h1 className="text-2xl font-bold mb-6">Profile Settings</h1>

        {message.text && (
          <div className={`p-4 rounded-lg mb-6 ${message.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
            {message.text}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Profile Image */}
          <div className="flex flex-col items-center sm:flex-row gap-6 mb-8">
            <div className="w-24 h-24 rounded-full bg-gray-100 flex items-center justify-center overflow-hidden border">
              {formData.profileImage ? (
                <img src={formData.profileImage} alt="Profile" className="w-full h-full object-cover" />
              ) : (
                <span className="text-3xl text-gray-400 font-bold">{user.name?.charAt(0)}</span>
              )}
            </div>
            <div>
              <label htmlFor="photo-upload" className="cursor-pointer bg-white border border-gray-300 text-gray-700 font-medium py-2 px-4 rounded-lg hover:bg-gray-50 flex items-center gap-2 transition-colors">
                <Camera size={18} />
                Change Photo
              </label>
              <input id="photo-upload" type="file" accept="image/*" className="hidden" onChange={handleImageChange} />
              <p className="text-xs text-gray-500 mt-2">Recommended: Square image under 2MB</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="col-span-1">
              <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
              <input type="text" name="name" value={formData.name} onChange={handleChange} className="w-full px-4 py-2 border rounded-lg focus:ring-primary focus:border-primary outline-none" required />
            </div>

            <div className="col-span-1">
              <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <input type="password" name="password" value={formData.password} onChange={handleChange} placeholder="Leave blank to keep same" className="w-full px-4 py-2 border rounded-lg focus:ring-primary focus:border-primary outline-none" />
            </div>

            {user.role === 'Alumni' && (
              <>
                <div className="col-span-1">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Company</label>
                  <input type="text" name="company" value={formData.company} onChange={handleChange} className="w-full px-4 py-2 border rounded-lg focus:ring-primary focus:border-primary outline-none" />
                </div>
                <div className="col-span-1">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Job Title</label>
                  <input type="text" name="jobTitle" value={formData.jobTitle} onChange={handleChange} className="w-full px-4 py-2 border rounded-lg focus:ring-primary focus:border-primary outline-none" />
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">LinkedIn Profile</label>
                  <input type="url" name="linkedin" value={formData.linkedin} onChange={handleChange} className="w-full px-4 py-2 border rounded-lg focus:ring-primary focus:border-primary outline-none" />
                </div>
              </>
            )}

            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Bio / About Me</label>
              <textarea name="bio" value={formData.bio} onChange={handleChange} rows="4" className="w-full px-4 py-2 border rounded-lg focus:ring-primary focus:border-primary outline-none resize-none" placeholder="Tell us a little bit about yourself..."></textarea>
            </div>
          </div>

          <div className="flex justify-end pt-4 border-t">
            <button type="submit" disabled={loading} className="bg-primary text-white font-medium py-2 px-6 rounded-lg hover:bg-primary/90 flex items-center gap-2 transition-colors">
              <Save size={18} />
              {loading ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SettingsPage;
