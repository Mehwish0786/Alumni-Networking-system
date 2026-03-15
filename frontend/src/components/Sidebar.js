import React from "react";
import { Link } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Calendar,
  Briefcase,
  User
} from "lucide-react";

function Sidebar({ role }) {

  const menus = {
    student: [
      { name: "Dashboard", icon: <LayoutDashboard size={18}/>, path: "/dashboard/student" },
      { name: "Alumni Directory", icon: <Users size={18}/>, path: "/directory" },
      { name: "Events", icon: <Calendar size={18}/>, path: "/events" },
      { name: "Jobs", icon: <Briefcase size={18}/>, path: "/jobs" }
    ],

    alumni: [
      { name: "Dashboard", icon: <LayoutDashboard size={18}/>, path: "/dashboard/alumni" },
      { name: "Post Job", icon: <Briefcase size={18}/>, path: "/jobs" },
      { name: "Create Event", icon: <Calendar size={18}/>, path: "/events" },
      { name: "Profile", icon: <User size={18}/>, path: "/profile" }
    ],

    admin: [
      { name: "Dashboard", icon: <LayoutDashboard size={18}/>, path: "/dashboard/admin" },
      { name: "Manage Alumni", icon: <Users size={18}/>, path: "/directory" },
      { name: "Manage Events", icon: <Calendar size={18}/>, path: "/events" },
      { name: "Manage Jobs", icon: <Briefcase size={18}/>, path: "/jobs" }
    ]
  };

  const menuItems = menus[role] || [];

  return (

    <div className="w-64 bg-white border-r min-h-screen p-6">

      <h2 className="text-xl font-bold mb-8">
        Alumni Portal
      </h2>

      <nav className="space-y-4">

        {menuItems.map((item,index)=>(
          <Link
            key={index}
            to={item.path}
            className="flex items-center gap-3 text-gray-600 hover:text-blue-600"
          >
            {item.icon}
            {item.name}
          </Link>
        ))}

      </nav>

    </div>

  );
}

export default Sidebar;