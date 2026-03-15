import React from "react";

function StudentProfile() {

  const user = JSON.parse(localStorage.getItem("user"));

  return (

    <div className="max-w-4xl mx-auto p-8">

      <h1 className="text-3xl font-bold mb-6">
        Student Profile
      </h1>

      <div className="bg-white shadow rounded-lg p-6">

        <h2 className="text-xl font-bold">
          {user.name}
        </h2>

        <p className="text-gray-500">
          Department: {user.department}
        </p>

        <p className="text-gray-500">
          Year: {user.year}
        </p>

        <div className="mt-6 flex gap-4">

          <button className="bg-blue-600 text-white px-4 py-2 rounded">
            Find Alumni Mentors
          </button>

          <button className="border px-4 py-2 rounded">
            View Opportunities
          </button>

        </div>

      </div>

    </div>

  );
}

export default StudentProfile;