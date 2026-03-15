import React, { useContext, useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { User, LogOut, Menu } from "lucide-react";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener("click", handleClickOutside);

    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, []);

  const role = user?.role?.toLowerCase();

  // Dashboard redirect
  const goToDashboard = () => {
    if (!role) return;

    setDropdownOpen(false);

    navigate(`/dashboard/${role}`);
  };

  // Profile redirect
  const goToProfile = () => {
    if (!role) return;

    setDropdownOpen(false);

    navigate(`/profile/${role}`);
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-[999]">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 font-bold text-lg">
            <div className="bg-blue-600 text-white w-8 h-8 flex items-center justify-center rounded">
              V
            </div>
            <span className="hidden md:block">Vignan Alumni</span>
          </Link>

          {/* Center Menu */}
          <div className="hidden md:flex gap-6 text-gray-600 font-medium">
            <Link to="/" className="hover:text-blue-600">Home</Link>
            <Link to="/about" className="hover:text-blue-600">About</Link>
            <Link to="/directory" className="hover:text-blue-600">Directory</Link>
            <Link to="/events" className="hover:text-blue-600">Events</Link>
            <Link to="/jobs" className="hover:text-blue-600">Jobs</Link>
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-4">

            {user ? (
              <div className="relative" ref={dropdownRef}>

                {/* Profile Button */}
                <button
                  onClick={() => setDropdownOpen((prev) => !prev)}
                  className="flex items-center gap-2 bg-gray-100 px-3 py-1.5 rounded-full hover:bg-gray-200"
                >
                  <User size={18} />
                  <span className="text-sm font-medium">
                    {user?.name || "User"}
                  </span>
                </button>

                {/* Dropdown */}
                {dropdownOpen && (
                  <div className="absolute right-0 mt-2 w-52 bg-white border rounded-lg shadow-lg z-[999]">

                    <button
                      onClick={goToDashboard}
                      className="w-full text-left px-4 py-2 hover:bg-gray-100 cursor-pointer"
                    >
                      Dashboard
                    </button>

                    <button
                      onClick={goToProfile}
                      className="w-full text-left px-4 py-2 hover:bg-gray-100 cursor-pointer"
                    >
                      Edit Profile
                    </button>

                    <Link
                      to="/settings"
                      onClick={() => setDropdownOpen(false)}
                      className="block px-4 py-2 hover:bg-gray-100"
                    >
                      Settings
                    </Link>

                    <Link
                      to="/contact"
                      onClick={() => setDropdownOpen(false)}
                      className="block px-4 py-2 hover:bg-gray-100"
                    >
                      Contact Us
                    </Link>

                    <Link
                      to="/change-password"
                      onClick={() => setDropdownOpen(false)}
                      className="block px-4 py-2 hover:bg-gray-100"
                    >
                      Change Password
                    </Link>

                    <button
                      onClick={handleLogout}
                      className="flex items-center gap-2 w-full text-left px-4 py-2 hover:bg-gray-100 cursor-pointer"
                    >
                      <LogOut size={16} />
                      Logout
                    </button>

                  </div>
                )}

              </div>
            ) : (
              <div className="flex gap-3">
                <Link to="/login" className="hover:text-blue-600">Login</Link>
                <Link to="/register" className="hover:text-blue-600">Register</Link>
              </div>
            )}

            <Menu className="md:hidden" size={22} />

          </div>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;