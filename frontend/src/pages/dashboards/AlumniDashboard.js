import React, { useState, useEffect, useContext } from "react";
import { Briefcase, Users, Calendar, UserCircle, MessageSquare } from "lucide-react";
import { AuthContext } from "../../context/AuthContext";
import api from "../../services/api";

function AlumniDashboard() {

  const { user } = useContext(AuthContext);

  const [jobsPosted, setJobsPosted] = useState([]);
  const [upcomingEvents, setUpcomingEvents] = useState([]);
  
  const mentorshipRequests = [
    { id: 1, name: "Rahul Kumar", branch: "IT", message: "Need guidance for placements." },
    { id: 2, name: "Sneha Reddy", branch: "CSE", message: "Interested in cloud career path." }
  ];

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [jobsRes, eventsRes] = await Promise.all([
          api.get('/jobs'),
          api.get('/events')
        ]);
        // Filter jobs posted by this alumni (if postedBy is available)
        const myJobs = jobsRes.data.jobs.filter(j => j.postedBy?._id === user?._id || j.postedBy === user?._id);
        // If not populated yet or demo, just show some jobs
        setJobsPosted(myJobs.length > 0 ? myJobs : jobsRes.data.jobs.slice(0, 2));
        setUpcomingEvents(eventsRes.data.slice(0, 2));
      } catch (err) {
        console.error("Failed to fetch dashboard data:", err);
      }
    };
    if (user) {
      fetchData();
    }
  }, [user]);

  return (

    <div className="p-6 md:p-8 max-w-7xl mx-auto space-y-8">

      {/* Header */}

      <header>

        <h1 className="text-3xl font-bold text-gray-900">
          Alumni Dashboard
        </h1>

        <p className="text-gray-500">
          Stay connected with students, share opportunities and participate in events.
        </p>

      </header>

      {/* Stats Cards */}

      <div className="grid md:grid-cols-3 gap-6">

        <div className="bg-white border shadow-sm p-6 rounded-2xl flex items-center gap-4">

          <div className="w-12 h-12 bg-blue-50 text-blue-600 flex items-center justify-center rounded-full">
            <Users />
          </div>

          <div>
            <p className="text-gray-500 text-sm">Connected Students</p>
            <p className="text-2xl font-bold">120</p>
          </div>

        </div>


        <div className="bg-white border shadow-sm p-6 rounded-2xl flex items-center gap-4">

          <div className="w-12 h-12 bg-green-50 text-green-600 flex items-center justify-center rounded-full">
            <Briefcase />
          </div>

          <div>
            <p className="text-gray-500 text-sm">Jobs Posted</p>
            <p className="text-2xl font-bold">{jobsPosted.length}</p>
          </div>

        </div>


        <div className="bg-white border shadow-sm p-6 rounded-2xl flex items-center gap-4">

          <div className="w-12 h-12 bg-orange-50 text-orange-600 flex items-center justify-center rounded-full">
            <Calendar />
          </div>

          <div>
            <p className="text-gray-500 text-sm">Upcoming Events</p>
            <p className="text-2xl font-bold">{upcomingEvents.length}</p>
          </div>

        </div>

      </div>


      {/* Main Grid */}

      <div className="grid md:grid-cols-3 gap-6">


        {/* Alumni Profile */}

        <div className="bg-white border rounded-2xl shadow-sm p-6">

          <div className="flex flex-col items-center text-center">

            <UserCircle size={70} className="text-gray-400" />

            <h2 className="mt-4 text-lg font-bold">
              {user?.name || "Alumni Name"}
            </h2>

            <p className="text-gray-500 text-sm">
              Software Engineer
            </p>

            <p className="text-gray-400 text-xs">
              Batch 2022
            </p>

            <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
              Edit Profile
            </button>

          </div>

        </div>


        {/* Jobs Posted */}

        <div className="bg-white border rounded-2xl shadow-sm p-6">

          <h2 className="text-lg font-bold mb-4">
            Jobs Posted
          </h2>

          <div className="space-y-4">

            {jobsPosted.map((job) => (

              <div key={job.id} className="border p-3 rounded-lg">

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


        {/* Mentorship Requests */}

        <div className="bg-white border rounded-2xl shadow-sm p-6">

          <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
            <MessageSquare size={18} />
            Mentorship Requests
          </h2>

          <div className="space-y-4">

            {mentorshipRequests.map((req) => (

              <div key={req.id} className="border p-3 rounded-lg">

                <p className="font-semibold">
                  {req.name}
                </p>

                <p className="text-sm text-gray-500">
                  {req.branch}
                </p>

                <p className="text-xs text-gray-400">
                  {req.message}
                </p>

              </div>

            ))}

          </div>

        </div>

      </div>


      {/* Events Section */}

      <div className="bg-white border rounded-2xl shadow-sm p-6">

        <h2 className="text-lg font-bold mb-4">
          Upcoming Alumni Events
        </h2>

        <div className="grid md:grid-cols-2 gap-4">

          {upcomingEvents.map((event) => (

            <div key={event.id} className="border p-4 rounded-lg">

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

  );

}

export default AlumniDashboard;