import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, AuthContext } from "./context/AuthContext";

import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

/* Public Pages */
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import AboutPage from "./pages/AboutPage";

/* Dashboards */
import AdminDashboard from "./pages/dashboards/AdminDashboard";
import StudentDashboard from "./pages/dashboards/StudentDashboard";
import FacultyDashboard from "./pages/dashboards/FacultyDashboard";
import AlumniDashboard from "./pages/dashboards/AlumniDashboard";

/* Directory */
import AlumniDirectory from "./pages/directory/AlumniDirectory";

/* Role Profiles */
import AdminProfile from "./pages/profiles/AdminProfile";
import StudentProfile from "./pages/profiles/StudentProfile";
import FacultyProfile from "./pages/profiles/FacultyProfile";
import AlumniProfile from "./pages/profiles/AlumniProfile";

/* Extra Pages */
/* Extra Pages */
import ChatPage from "./pages/ChatPage";
import EventsPage from "./pages/EventsPage";
import JobsPage from "./pages/JobsPage";
import SearchPage from "./pages/SearchPage";
import SettingsPage from "./pages/SettingsPage";

/* Role Mapping for Dashboards */
const dashboardRoutes = {
  admin: AdminDashboard,
  student: StudentDashboard,
  faculty: FacultyDashboard,
  alumni: AlumniDashboard,
};

/* Role Mapping for Profiles */
const profileRoutes = {
  admin: AdminProfile,
  student: StudentProfile,
  faculty: FacultyProfile,
  alumni: AlumniProfile,
};

const App = () => {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-gray-50">
          {/* Navbar */}
          <Navbar />

          <Routes>
            {/* PUBLIC ROUTES */}
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/about" element={<AboutPage />} />

            {/* DASHBOARDS - ROLE BASED */}
            {Object.entries(dashboardRoutes).map(([role, Component]) => (
              <Route
                key={role}
                path={`/dashboard/${role}`}
                element={
                  <ProtectedRoute role={capitalize(role)}>
                    <Component />
                  </ProtectedRoute>
                }
              />
            ))}

            {/* PROFILES - ROLE BASED */}
            {Object.entries(profileRoutes).map(([role, Component]) => (
              <Route
                key={role}
                path={`/profile/${role}`}
                element={
                  <ProtectedRoute role={capitalize(role)}>
                    <Component />
                  </ProtectedRoute>
                }
              />
            ))}

            {/* DIRECTORY */}
            <Route
              path="/directory"
              element={
                <ProtectedRoute>
                  <AlumniDirectory />
                </ProtectedRoute>
              }
            />

            {/* CHAT */}
            <Route
              path="/chat"
              element={
                <ProtectedRoute>
                  <ChatPage />
                </ProtectedRoute>
              }
            />

            {/* EVENTS */}
            <Route
              path="/events"
              element={
                <ProtectedRoute>
                  <EventsPage />
                </ProtectedRoute>
              }
            />

            {/* JOBS */}
            <Route
              path="/jobs"
              element={
                <ProtectedRoute>
                  <JobsPage />
                </ProtectedRoute>
              }
            />

            {/* SEARCH */}
            <Route
              path="/search"
              element={
                <ProtectedRoute>
                  <SearchPage />
                </ProtectedRoute>
              }
            />

            {/* SETTINGS */}
            <Route
              path="/settings"
              element={
                <ProtectedRoute>
                  <SettingsPage />
                </ProtectedRoute>
              }
            />

            {/* DEFAULT ROLE-BASED DASHBOARD REDIRECT */}
            <Route
              path="/dashboard"
              element={
                <AuthContext.Consumer>
                  {({ user }) =>
                    user ? (
                      <Navigate to={`/dashboard/${user.role.toLowerCase()}`} replace />
                    ) : (
                      <Navigate to="/login" replace />
                    )
                  }
                </AuthContext.Consumer>
              }
            />

            {/* DEFAULT PROFILE REDIRECT */}
            <Route
              path="/profile"
              element={
                <AuthContext.Consumer>
                  {({ user }) =>
                    user ? (
                      <Navigate to={`/profile/${user.role.toLowerCase()}`} replace />
                    ) : (
                      <Navigate to="/login" replace />
                    )
                  }
                </AuthContext.Consumer>
              }
            />

            {/* CATCH ALL */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
};

// Helper to capitalize first letter (for role comparison)
function capitalize(str) {
  if (!str) return "";
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

export default App;