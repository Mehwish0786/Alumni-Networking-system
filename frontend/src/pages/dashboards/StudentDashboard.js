import React, { useState, useEffect, useContext } from "react";
import { Link } from "react-router-dom";
import { Users, Calendar, Briefcase, UserCircle } from "lucide-react";
import { AuthContext } from "../../context/AuthContext";
import api from "../../services/api";

function StudentDashboard() {

  const { user } = useContext(AuthContext);

  const [jobs, setJobs] = useState([]);
  const [events, setEvents] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [jobsRes, eventsRes] = await Promise.all([
          api.get('/jobs'),
          api.get('/events')
        ]);
        setJobs(jobsRes.data.jobs.slice(0, 3)); // Only show top 3 latest
        setEvents(eventsRes.data.slice(0, 2)); // Only show top 2
      } catch (err) {
        console.error("Failed to fetch dashboard data:", err);
      }
    };
    fetchData();
  }, []);

  return (

    <div className="p-6 md:p-8 max-w-7xl mx-auto space-y-10">

      {/* Header */}

      <header>

        <h1 className="text-3xl font-bold text-gray-900">
          Student Dashboard
        </h1>

        <p className="text-gray-500 mt-1">
          Connect with alumni, explore jobs and attend events.
        </p>

      </header>


      {/* Stats Cards */}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        <div className="bg-white shadow-sm border p-6 rounded-2xl flex items-center gap-4 hover:shadow-md transition">

          <div className="w-12 h-12 bg-blue-50 text-blue-600 flex items-center justify-center rounded-full">
            <Users size={22}/>
          </div>

          <div>
            <p className="text-gray-500 text-sm">Alumni Network</p>
            <p className="text-2xl font-bold">850+</p>
          </div>

        </div>


        <div className="bg-white shadow-sm border p-6 rounded-2xl flex items-center gap-4 hover:shadow-md transition">

          <div className="w-12 h-12 bg-green-50 text-green-600 flex items-center justify-center rounded-full">
            <Briefcase size={22}/>
          </div>

          <div>
            <p className="text-gray-500 text-sm">Job Opportunities</p>
            <p className="text-2xl font-bold">42</p>
          </div>

        </div>


        <div className="bg-white shadow-sm border p-6 rounded-2xl flex items-center gap-4 hover:shadow-md transition">

          <div className="w-12 h-12 bg-orange-50 text-orange-600 flex items-center justify-center rounded-full">
            <Calendar size={22}/>
          </div>

          <div>
            <p className="text-gray-500 text-sm">Upcoming Events</p>
            <p className="text-2xl font-bold">5</p>
          </div>

        </div>

      </div>


      {/* Main Content */}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">


        {/* Profile Card */}

        <div className="bg-white border rounded-2xl shadow-sm p-6">

          <div className="flex flex-col items-center text-center">

            <UserCircle size={70} className="text-gray-400" />

            <h2 className="mt-4 text-lg font-semibold">
              {user?.name || "Student Name"}
            </h2>

            <p className="text-gray-500 text-sm">
              Information Technology
            </p>

            <Link to="/profile" className="mt-4 bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition">
              View Profile
            </Link>

          </div>

        </div>


        {/* Events Card */}

        <div className="bg-white border rounded-2xl shadow-sm p-6">

          <h2 className="text-lg font-semibold mb-4">
            Upcoming Events
          </h2>

          <div className="space-y-4">

            {events.map((event) => (

              <div
                key={event.id}
                className="border p-3 rounded-lg hover:bg-gray-50 transition"
              >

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


        {/* Jobs Card */}

        <div className="bg-white border rounded-2xl shadow-sm p-6">

          <h2 className="text-lg font-semibold mb-4">
            Latest Jobs
          </h2>

          <div className="space-y-4">

            {jobs.map((job) => (

              <div
                key={job.id}
                className="border p-3 rounded-lg hover:bg-gray-50 transition"
              >

                <p className="font-semibold">
                  {job.company}
                </p>

                <p className="text-sm">
                  {job.role}
                </p>

                <p className="text-xs text-gray-500">
                  {job.location}
                </p>

              </div>

            ))}

          </div>

        </div>

      </div>

    </div>

  );

}

export default StudentDashboard;