import React, { useContext } from "react";
import { Briefcase, MapPin, Mail } from "lucide-react";
import { AuthContext } from "../../context/AuthContext";

function AlumniProfile() {
  const { user } = useContext(AuthContext);

  return (
    <div className="max-w-5xl mx-auto p-8">
      {/* Cover */}

      <div className="bg-blue-600 h-40 rounded-t-xl"></div>

      <div className="bg-white shadow rounded-b-xl p-6">
        {/* Avatar */}

        <div className="flex items-center gap-6">
          <div className="w-24 h-24 rounded-full bg-blue-100 flex items-center justify-center text-3xl font-bold">
            {user.name?.charAt(0)}
          </div>

          <div>
            <h1 className="text-2xl font-bold">{user.name}</h1>

            <p className="text-gray-500">Batch {user.batch}</p>
          </div>
        </div>

        {/* Details */}

        <div className="mt-6 space-y-3">
          <div className="flex items-center gap-2 text-gray-700">
            <Briefcase size={18} />
            {user.company || "Company not added"}
          </div>

          <div className="flex items-center gap-2 text-gray-700">
            <MapPin size={18} />
            {user.location || "Location not added"}
          </div>

          <div className="flex items-center gap-2 text-gray-700">
            <Mail size={18} />
            {user.email}
          </div>
        </div>

        {/* Actions */}

        <div className="mt-6 flex gap-4">
          <button className="bg-blue-600 text-white px-5 py-2 rounded-lg">
            Edit Profile
          </button>

          <button className="border px-5 py-2 rounded-lg">Message</button>
        </div>
      </div>
    </div>
  );
}

export default AlumniProfile;
