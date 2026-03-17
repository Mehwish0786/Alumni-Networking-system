import React, { useContext, useState, useRef, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { User, LogOut, Menu, Search, MessageCircle } from "lucide-react";
import socket from "../services/socket";
import api from "../services/api";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const [unreadCount, setUnreadCount] = useState(0);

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

  // Global socket setup for notifications
  useEffect(() => {
    if (user?._id) {
      socket.emit("register_user", user._id);
      socket.emit("join_room", user._id);

      const handleReceive = (data) => {
        // Only notify if we are not currently active in chat
        if (!location.pathname.startsWith("/chat")) {
          setUnreadCount((prev) => prev + 1);
        }
      };

      socket.on("receive_message", handleReceive);

      // Fetch initial offline unread metrics from DB
      api.get(`/chat/unread/${user._id}`)
        .then(res => setUnreadCount(res.data.unreadCount))
        .catch(err => console.error(err));

      return () => {
        socket.off("receive_message", handleReceive);
      };
    }
  }, [user?._id, location.pathname]);

  // Reset unread when entering chat pages
  useEffect(() => {
    if (location.pathname.startsWith("/chat")) {
      setUnreadCount(0);
    }
  }, [location.pathname]);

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
          <div className="hidden md:flex gap-6 text-gray-600 font-medium items-center">
            <Link to="/" className="hover:text-blue-600">Home</Link>
            <Link to="/directory" className="hover:text-blue-600">Directory</Link>
            <Link to="/events" className="hover:text-blue-600">Events</Link>
            <Link to="/jobs" className="hover:text-blue-600">Jobs</Link>
            <Link to="/search" className="hover:text-blue-600 text-gray-400"><Search size={20}/></Link>
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-4">

            {user ? (
              <>
                <Link to="/chat" className="relative hover:text-blue-600 text-gray-500 mr-3 flex items-center">
                  <MessageCircle size={22} />
                  {unreadCount > 0 && (
                    <span className="absolute -top-1.5 -right-1.5 bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full flex items-center justify-center min-w-[16px] min-h-[16px]">
                      {unreadCount}
                    </span>
                  )}
                </Link>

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
              </>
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