import React, { useState, useEffect } from 'react';
import { Users, UserCheck, Calendar, Check, X, AlertCircle } from 'lucide-react';
import api from '../../services/api';

const AdminDashboard = () => {

  const [stats, setStats] = useState({
    totalStudents: 0,
    totalAlumni: 0,
    totalFaculty: 0
  });

  const [pendingAlumni, setPendingAlumni] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAdminData = async () => {
      try {
        const statsRes = await api.get('/users/stats');
        setStats(statsRes.data);

        const pendingRes = await api.get('/users/pending');
        setPendingAlumni(pendingRes.data);
      } catch (err) {
        console.error("Failed to fetch admin data", err);
      } finally {
        setLoading(false);
      }
    };
    fetchAdminData();
  }, []);

  const approveUser = async (id) => {
    try {
      await api.put(`/users/approve/${id}`);
      setPendingAlumni(pendingAlumni.filter((user) => user._id !== id));
    } catch (err) {
      console.error("Failed to approve user", err);
    }
  };

  const rejectUser = async (id) => {
    try {
      await api.delete(`/users/reject/${id}`);
      setPendingAlumni(pendingAlumni.filter((user) => user._id !== id));
    } catch (err) {
      console.error("Failed to reject user", err);
    }
  };

  if (loading) return <div className="p-8">Loading Dashboard...</div>;

  return (

    <div className="p-4 md:p-8 max-w-7xl mx-auto space-y-8">

      <header>

        <h1 className="text-3xl font-bold text-gray-900">
          Admin Command Center
        </h1>

        <p className="text-gray-500">
          Manage Vignan Alumni Portal users and approvals.
        </p>

      </header>

      {/* Stats */}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        <div className="bg-white p-6 rounded-2xl shadow-sm border flex items-center gap-4">

          <div className="w-12 h-12 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center">
            <Users />
          </div>

          <div>
            <p className="text-sm text-gray-500">Students</p>
            <p className="text-2xl font-bold">{stats.totalStudents}</p>
          </div>

        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border flex items-center gap-4">

          <div className="w-12 h-12 rounded-full bg-green-50 text-green-600 flex items-center justify-center">
            <UserCheck />
          </div>

          <div>
            <p className="text-sm text-gray-500">Alumni</p>
            <p className="text-2xl font-bold">{stats.totalAlumni}</p>
          </div>

        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border flex items-center gap-4">

          <div className="w-12 h-12 rounded-full bg-orange-50 text-orange-600 flex items-center justify-center">
            <Calendar />
          </div>

          <div>
            <p className="text-sm text-gray-500">Faculty</p>
            <p className="text-2xl font-bold">{stats.totalFaculty}</p>
          </div>

        </div>

      </div>

      {/* Pending Alumni */}

      <section className="bg-white rounded-2xl shadow-sm border overflow-hidden">

        <div className="p-6 border-b flex items-center justify-between">

          <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">

            <AlertCircle className="text-orange-500" size={20} />

            Pending Alumni Approvals

          </h2>

          <span className="bg-orange-50 text-orange-600 text-xs font-bold px-2 py-1 rounded-full">

            {pendingAlumni.length} Pending

          </span>

        </div>

        <div className="overflow-x-auto">

          <table className="w-full">

            <thead className="bg-gray-50">

              <tr>

                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase">

                  Alumni Details

                </th>

                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase">

                  Company & Batch

                </th>

                <th className="px-6 py-4 text-center text-xs font-bold text-gray-500 uppercase">

                  Actions

                </th>

              </tr>

            </thead>

            <tbody className="divide-y">

              {pendingAlumni.length === 0 ? (

                <tr>

                  <td colSpan="3" className="px-6 py-10 text-center text-gray-400">

                    No pending requests at the moment.

                  </td>

                </tr>

              ) : (

                pendingAlumni.map((alumnus) => (

                  <tr key={alumnus._id}>

                    <td className="px-6 py-4">

                      <div className="font-bold text-gray-900">

                        {alumnus.name}

                      </div>

                      <div className="text-sm text-gray-500">

                        {alumnus.email}

                      </div>

                      <div className="text-xs text-gray-400">

                        ID: {alumnus.uniqueId}

                      </div>

                    </td>

                    <td className="px-6 py-4">

                      <div className="text-gray-900 font-medium">

                        {alumnus.company}

                      </div>

                      <div className="text-sm text-gray-500">

                        {alumnus.jobTitle} • Batch {alumnus.batch}

                      </div>

                    </td>

                    <td className="px-6 py-4">

                      <div className="flex items-center justify-center gap-2">

                        <button
                          onClick={() => approveUser(alumnus._id)}
                          className="p-2 bg-green-50 text-green-600 rounded-lg hover:bg-green-100"
                        >

                          <Check size={20} />

                        </button>

                        <button
                          onClick={() => rejectUser(alumnus._id)}
                          className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100"
                        >

                          <X size={20} />

                        </button>

                      </div>

                    </td>

                  </tr>

                ))

              )}

            </tbody>

          </table>

        </div>

      </section>

    </div>

  );

};

export default AdminDashboard;