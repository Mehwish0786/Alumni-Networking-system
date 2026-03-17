import React, { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import api from '../services/api';
import { Shield, Users, UserCheck, GraduationCap } from "lucide-react";

const LoginPage = () => {
  const [role, setRole] = useState("Student");
  const [uniqueId, setUniqueId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const { data } = await api.post("/auth/login", {
        uniqueId,
        password,
        role,
      });

      // Save user to context
      login(data);

      // redirect based on role
      if (data.role === "Admin") {
        navigate("/dashboard/admin");
      } else if (data.role === "Student") {
        navigate("/dashboard/student");
      } else if (data.role === "Faculty") {
        navigate("/dashboard/faculty");
      } else if (data.role === "Alumni") {
        navigate("/dashboard/alumni");
      }
    } catch (err) {
      setError(
        err.response?.data?.message || "Invalid ID or Password"
      );
    } finally {
      setLoading(false);
    }
  };

  const roles = [
    { name: "Student", icon: <GraduationCap size={18} /> },
    { name: "Faculty", icon: <UserCheck size={18} /> },
    { name: "Alumni", icon: <Users size={18} /> },
    { name: "Admin", icon: <Shield size={18} /> },
  ];

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      
      <div className="max-w-md w-full space-y-8 bg-white p-10 rounded-2xl shadow-xl">
        
        {/* Header */}
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-gray-900">
            Welcome Back
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            Please sign in to your account
          </p>
        </div>

        {/* Role Selector */}
        <div className="flex justify-between bg-gray-100 p-1 rounded-xl mb-6">
          {roles.map((r) => (
            <button
              key={r.name}
              onClick={() => setRole(r.name)}
              className={`flex-1 flex flex-col items-center py-2 px-1 rounded-lg text-xs font-medium transition-all ${
                role === r.name
                  ? "bg-white text-primary shadow-sm"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              {r.icon}
              <span className="mt-1">{r.name}</span>
            </button>
          ))}
        </div>

        {error && (
          <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm">
            {error}
          </div>
        )}

        {/* Login Form */}
        <form className="space-y-6" onSubmit={handleSubmit}>
          
          <div className="space-y-4">

            {/* Unique ID */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {role === "Student"
                  ? "Registration Number"
                  : role === "Faculty"
                  ? "Faculty ID"
                  : role === "Alumni"
                  ? "Registration Number"
                  : "Admin ID"}
              </label>

              <input
                type="text"
                required
                value={uniqueId}
                onChange={(e) => setUniqueId(e.target.value)}
                placeholder="Enter your ID"
                className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-primary focus:border-primary"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>

              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-primary focus:border-primary"
              />
            </div>

          </div>

          {/* Remember */}
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center">
              <input type="checkbox" className="h-4 w-4 border-gray-300 rounded" />
              <label className="ml-2 text-gray-700">Remember me</label>
            </div>

            <Link to="#" className="text-primary hover:text-primary-light font-medium">
              Forgot password?
            </Link>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 px-4 text-sm font-bold rounded-lg text-white bg-primary hover:bg-primary-light transition disabled:opacity-50"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>

          {/* Register */}
          <p className="text-center text-sm text-gray-600">
            Don't have an account?
            <Link
              to="/register"
              className="ml-1 font-medium text-primary hover:text-primary-light"
            >
              Register here
            </Link>
          </p>

        </form>

      </div>
    </div>
  );
};

export default LoginPage;