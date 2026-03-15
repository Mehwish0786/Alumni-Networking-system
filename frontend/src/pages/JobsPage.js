import React, { useState } from "react";

const JobsPage = () => {

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const jobs = [
    {
      id: 1,
      title: "Software Engineer",
      company: "Google",
      logo: "https://logo.clearbit.com/google.com",
      location: "Hyderabad, India",
      package: "₹18 LPA",
      type: "Hybrid",
      shift: "Day Shift"
    },
    {
      id: 2,
      title: "Frontend Developer",
      company: "Amazon",
      logo: "https://logo.clearbit.com/amazon.com",
      location: "Bangalore, India",
      package: "₹15 LPA",
      type: "Work From Home",
      shift: "Day Shift"
    },
    {
      id: 3,
      title: "Backend Developer",
      company: "Microsoft",
      logo: "https://logo.clearbit.com/microsoft.com",
      location: "Hyderabad, India",
      package: "₹20 LPA",
      type: "In Office",
      shift: "Day Shift"
    },
    {
      id: 4,
      title: "DevOps Engineer",
      company: "Infosys",
      logo: "https://logo.clearbit.com/infosys.com",
      location: "Pune, India",
      package: "₹10 LPA",
      type: "Hybrid",
      shift: "Night Shift"
    },
    {
      id: 5,
      title: "Data Analyst",
      company: "TCS",
      logo: "https://logo.clearbit.com/tcs.com",
      location: "Chennai, India",
      package: "₹8 LPA",
      type: "In Office",
      shift: "Day Shift"
    }
  ];

  const filteredJobs = jobs.filter((job) => {
    return (
      job.title.toLowerCase().includes(search.toLowerCase()) &&
      (filter === "All" || job.type === filter)
    );
  });

  return (
    <div className="bg-gray-50 min-h-screen">

      {/* HERO */}

      <div className="bg-blue-900 text-white py-16 text-center">

        <h1 className="text-4xl font-bold mb-3">
          Alumni Job Portal
        </h1>

        <p className="text-blue-100">
          Explore career opportunities shared by alumni and partner companies
        </p>

      </div>


      {/* SEARCH + FILTER */}

      <div className="max-w-6xl mx-auto p-10">

        <div className="flex flex-col md:flex-row gap-4 mb-8">

          <input
            type="text"
            placeholder="Search jobs..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border p-3 rounded w-full"
          />

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="border p-3 rounded"
          >

            <option value="All">All</option>
            <option value="In Office">In Office</option>
            <option value="Work From Home">Work From Home</option>
            <option value="Hybrid">Hybrid</option>

          </select>

        </div>


        {/* JOB LIST */}

        <div className="grid md:grid-cols-2 gap-6">

          {filteredJobs.map((job) => (

            <div
              key={job.id}
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg"
            >

              <div className="flex items-center gap-4 mb-4">

                <img
                  src={job.logo}
                  alt={job.company}
                  className="w-12 h-12"
                />

                <div>

                  <h3 className="text-lg font-bold">
                    {job.title}
                  </h3>

                  <p className="text-gray-600">
                    {job.company}
                  </p>

                </div>

              </div>


              <p className="text-gray-600 mb-1">
                📍 Location: {job.location}
              </p>

              <p className="text-gray-600 mb-1">
                💰 Package: {job.package}
              </p>

              <p className="text-gray-600 mb-1">
                🏢 Work Type: {job.type}
              </p>

              <p className="text-gray-600 mb-4">
                ⏰ Shift: {job.shift}
              </p>


              <button className="bg-blue-700 text-white px-5 py-2 rounded hover:bg-blue-800">
                Apply Now
              </button>

            </div>

          ))}

        </div>

      </div>


      {/* FOOTER */}

      <div className="bg-blue-900 text-white text-center py-6">

        <p>
          © {new Date().getFullYear()} Vignan University | Alumni Job Portal
        </p>

      </div>

    </div>
  );
};

export default JobsPage;