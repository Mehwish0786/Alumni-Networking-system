import React from "react";

function FacultyProfile() {

  const user = JSON.parse(localStorage.getItem("user"));

  return (

    <div className="max-w-4xl mx-auto p-8">

      <h1 className="text-3xl font-bold mb-6">
        Faculty Profile
      </h1>

      <div className="bg-white shadow rounded-lg p-6">

        <h2 className="text-xl font-bold">
          {user.name}
        </h2>

        <p className="text-gray-500">
          Department: {user.department}
        </p>

        <p className="text-gray-500">
          Position: {user.position}
        </p>

        <div className="mt-6 flex gap-4">

          <button className="bg-blue-600 text-white px-4 py-2 rounded">
            View Alumni List
          </button>

          <button className="border px-4 py-2 rounded">
            Manage Events
          </button>

        </div>

      </div>

    </div>

  );
}

export default FacultyProfile;