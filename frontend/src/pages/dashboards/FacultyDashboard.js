import React, { useState, useEffect, useContext } from "react";
import { Users, GraduationCap, Calendar, Briefcase } from "lucide-react";
import { AuthContext } from "../../context/AuthContext";
import api from "../../services/api";

function FacultyDashboard() {

  const { user } = useContext(AuthContext);

  const [stats, setStats] = useState({ totalStudents: 0, totalAlumni: 0, totalFaculty: 0 });
  const [alumni, setAlumni] = useState([]);
  const [events, setEvents] = useState([]);
  const [students, setStudents] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [statsRes, alumniRes, eventsRes, studentsRes] = await Promise.all([
          api.get('/users/stats'),
          api.get('/alumni/all'),
          api.get('/events'),
          api.get('/users/students')
        ]);
        setStats(statsRes.data);
        setAlumni(alumniRes.data.alumni.slice(0, 3));
        setEvents(eventsRes.data.slice(0, 3));
        setStudents(studentsRes.data.slice(0, 5));
      } catch (err) {
        console.error("Failed to fetch dashboard data:", err);
      }
    };
    fetchData();
  }, []);

  return (

    <div className="p-6 md:p-8 max-w-7xl mx-auto space-y-8">

      {/* Header */}

      <header>

        <h1 className="text-3xl font-bold text-gray-900">
          Welcome, {user?.name || "Faculty Member"}
        </h1>

        <p className="text-gray-500 mt-2">
          Monitor students, connect with alumni and manage events.
        </p>

      </header>


      {/* Stats Cards */}

      <div className="grid md:grid-cols-3 gap-6">

        <div className="bg-white shadow-sm border p-6 rounded-2xl flex items-center gap-4">

          <div className="w-12 h-12 bg-blue-50 text-blue-600 flex items-center justify-center rounded-full">
            <GraduationCap />
          </div>

          <div>
            <p className="text-gray-500 text-sm">Total Students</p>
            <p className="text-2xl font-bold">{stats.totalStudents}</p>
          </div>

        </div>


        <div className="bg-white shadow-sm border p-6 rounded-2xl flex items-center gap-4">

          <div className="w-12 h-12 bg-green-50 text-green-600 flex items-center justify-center rounded-full">
            <Users />
          </div>

          <div>
            <p className="text-gray-500 text-sm">Connected Alumni</p>
            <p className="text-2xl font-bold">{stats.totalAlumni}</p>
          </div>

        </div>


        <div className="bg-white shadow-sm border p-6 rounded-2xl flex items-center gap-4">

          <div className="w-12 h-12 bg-orange-50 text-orange-600 flex items-center justify-center rounded-full">
            <Calendar />
          </div>

          <div>
            <p className="text-gray-500 text-sm">Upcoming Events</p>
            <p className="text-2xl font-bold">{events.length}</p>
          </div>

        </div>

      </div>


      {/* Main Grid */}

      <div className="grid md:grid-cols-3 gap-6">


        {/* Student List */}

        <div className="bg-white border rounded-2xl shadow-sm p-6">

          <h2 className="text-lg font-bold mb-4">
            Student List
          </h2>

          <div className="space-y-3">

            {students.length > 0 ? students.map((student) => (

              <div key={student._id || student.id} className="border p-3 rounded-lg">

                <p className="font-semibold text-gray-900">
                  {student.name}
                </p>

                <p className="text-sm text-gray-500">
                  {student.department || 'IT'} • {student.allocatedClass || 'Unassigned'}
                </p>

              </div>

            )) : (
              <p className="text-gray-500 text-sm italic">No students found for this class allocation.</p>
            )}

          </div>

        </div>


        {/* Alumni Network */}

        <div className="bg-white border rounded-2xl shadow-sm p-6">

          <h2 className="text-lg font-bold mb-4">
            Alumni Network
          </h2>

          <div className="space-y-3">

            {alumni.map((person) => (

              <div key={person._id || person.id} className="border p-3 rounded-lg">

                <p className="font-semibold">
                  {person.name}
                </p>

                <p className="text-sm text-gray-500">
                  {person.company}
                </p>

                <p className="text-xs text-gray-400">
                  {person.jobTitle || person.role}
                </p>

              </div>

            ))}

          </div>

        </div>


        {/* Events */}

        <div className="bg-white border rounded-2xl shadow-sm p-6">

          <h2 className="text-lg font-bold mb-4">
            Department Events
          </h2>

          <div className="space-y-3">

            {events.map((event) => (

              <div key={event._id || event.id} className="border p-3 rounded-lg">

                <p className="font-semibold">
                  {event.title}
                </p>

                <p className="text-sm text-gray-500">
                  {event.date}
                </p>

              </div>

            ))}

          </div>

        </div>

      </div>

    </div>

  );

}

export default FacultyDashboard;