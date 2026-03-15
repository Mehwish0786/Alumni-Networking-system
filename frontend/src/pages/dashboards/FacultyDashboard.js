import React from "react";
import { Users, GraduationCap, Calendar, Briefcase } from "lucide-react";

function FacultyDashboard() {

  const students = [
    { id: 1, name: "Rahul Kumar", branch: "IT", year: "4th Year" },
    { id: 2, name: "Sneha Reddy", branch: "CSE", year: "3rd Year" },
    { id: 3, name: "Arjun Patel", branch: "IT", year: "4th Year" }
  ];

  const alumni = [
    { id: 1, name: "Vikram Singh", company: "Google", role: "Software Engineer" },
    { id: 2, name: "Priya Sharma", company: "Amazon", role: "Cloud Engineer" }
  ];

  const events = [
    { id: 1, title: "Faculty-Alumni Interaction", date: "18 April 2026" },
    { id: 2, title: "Tech Seminar", date: "30 April 2026" }
  ];

  return (

    <div className="p-6 md:p-8 max-w-7xl mx-auto space-y-8">

      {/* Header */}

      <header>

        <h1 className="text-3xl font-bold text-gray-900">
          Faculty Dashboard
        </h1>

        <p className="text-gray-500">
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
            <p className="text-2xl font-bold">320</p>
          </div>

        </div>


        <div className="bg-white shadow-sm border p-6 rounded-2xl flex items-center gap-4">

          <div className="w-12 h-12 bg-green-50 text-green-600 flex items-center justify-center rounded-full">
            <Users />
          </div>

          <div>
            <p className="text-gray-500 text-sm">Connected Alumni</p>
            <p className="text-2xl font-bold">150</p>
          </div>

        </div>


        <div className="bg-white shadow-sm border p-6 rounded-2xl flex items-center gap-4">

          <div className="w-12 h-12 bg-orange-50 text-orange-600 flex items-center justify-center rounded-full">
            <Calendar />
          </div>

          <div>
            <p className="text-gray-500 text-sm">Upcoming Events</p>
            <p className="text-2xl font-bold">4</p>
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

            {students.map((student) => (

              <div key={student.id} className="border p-3 rounded-lg">

                <p className="font-semibold">
                  {student.name}
                </p>

                <p className="text-sm text-gray-500">
                  {student.branch} • {student.year}
                </p>

              </div>

            ))}

          </div>

        </div>


        {/* Alumni Network */}

        <div className="bg-white border rounded-2xl shadow-sm p-6">

          <h2 className="text-lg font-bold mb-4">
            Alumni Network
          </h2>

          <div className="space-y-3">

            {alumni.map((person) => (

              <div key={person.id} className="border p-3 rounded-lg">

                <p className="font-semibold">
                  {person.name}
                </p>

                <p className="text-sm text-gray-500">
                  {person.company}
                </p>

                <p className="text-xs text-gray-400">
                  {person.role}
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

              <div key={event.id} className="border p-3 rounded-lg">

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