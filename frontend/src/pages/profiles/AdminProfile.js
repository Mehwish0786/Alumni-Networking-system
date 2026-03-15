import React from "react";

function AdminProfile() {

  return (

    <div className="max-w-6xl mx-auto p-8">

      <h1 className="text-3xl font-bold mb-8">
        Admin Dashboard
      </h1>

      <div className="grid md:grid-cols-3 gap-6">

        <div className="bg-white shadow p-6 rounded">

          <h2 className="text-xl font-bold">
            Manage Alumni
          </h2>

          <p className="text-gray-500">
            View and approve alumni registrations
          </p>

        </div>

        <div className="bg-white shadow p-6 rounded">

          <h2 className="text-xl font-bold">
            Manage Events
          </h2>

          <p className="text-gray-500">
            Create and manage alumni events
          </p>

        </div>

        <div className="bg-white shadow p-6 rounded">

          <h2 className="text-xl font-bold">
            Reports
          </h2>

          <p className="text-gray-500">
            Analytics and alumni statistics
          </p>

        </div>

      </div>

    </div>

  );
}

export default AdminProfile;