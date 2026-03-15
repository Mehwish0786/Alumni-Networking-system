import React from "react";
import AlumniProfile from "./profiles/AlumniProfile";
import StudentProfile from "./profiles/StudentProfile";
import FacultyProfile from "./profiles/FacultyProfile";
import AdminProfile from "./profiles/AdminProfile";

function ProfileRouter() {

  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) {
    return <h2>Please login</h2>;
  }

  switch (user.role) {

    case "alumni":
      return <AlumniProfile />;

    case "student":
      return <StudentProfile />;

    case "faculty":
      return <FacultyProfile />;

    case "admin":
      return <AdminProfile />;

    default:
      return <h2>Invalid Role</h2>;
  }
}

export default ProfileRouter;