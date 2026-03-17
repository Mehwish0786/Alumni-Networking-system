import React, { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import { Link } from "react-router-dom";

function StudentProfile() {
  const { user } = useContext(AuthContext);

  return (
    <div className="max-w-4xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6">Student Profile</h1>

      <div className="bg-white shadow rounded-lg p-6">
        <h2 className="text-xl font-bold">{user.name}</h2>

        <p className="text-gray-500">Department: {user.department}</p>

        <p className="text-gray-500">Year: {user.year}</p>

        <div className="mt-6 flex gap-4">
          <Link to="/directory" className="bg-blue-600 text-white px-4 py-2 rounded text-center">
            Find Alumni Mentors
          </Link>

          <Link to="/jobs" className="border px-4 py-2 rounded text-center">
            View Opportunities
          </Link>
        </div>
      </div>
    </div>
  );
}

export default StudentProfile;
