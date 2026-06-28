import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";

import ThemeContext from "../context/ThemeContext";

import {
  FaHome,
  FaFileAlt,
  FaPalette,
  FaUser,
  FaCog,
  FaSignOutAlt,
} from "react-icons/fa";

function Sidebar() {
  const { theme } = useContext(ThemeContext);

  const navigate = useNavigate();

  function logout() {
    localStorage.removeItem("isLoggedIn");
    navigate("/login");
  }

  return (
    <aside
      className={`w-72 min-h-screen p-6 shadow-xl transition-all duration-300 ${
        theme === "light"
          ? "bg-white text-gray-800"
          : "bg-gray-800 text-white"
      }`}
    >
      {/* Logo */}

      <h2 className="text-3xl font-bold mb-10 text-center border-b pb-4">
        Dashboard
      </h2>

      {/* Menu */}

      <nav className="space-y-3">

        <Link
          to="/dashboard"
          className="flex items-center gap-4 px-4 py-3 rounded-lg hover:bg-blue-600 hover:text-white transition"
        >
          <FaHome />
          <span>Dashboard</span>
        </Link>

        <Link
          to="/resume"
          className="flex items-center gap-4 px-4 py-3 rounded-lg hover:bg-blue-600 hover:text-white transition"
        >
          <FaFileAlt />
          <span>Create Resume</span>
        </Link>

        <Link
          to="/templates"
          className="flex items-center gap-4 px-4 py-3 rounded-lg hover:bg-blue-600 hover:text-white transition"
        >
          <FaPalette />
          <span>Templates</span>
        </Link>

        <Link
          to="/profile"
          className="flex items-center gap-4 px-4 py-3 rounded-lg hover:bg-blue-600 hover:text-white transition"
        >
          <FaUser />
          <span>Profile</span>
        </Link>

        <Link
          to="/settings"
          className="flex items-center gap-4 px-4 py-3 rounded-lg hover:bg-blue-600 hover:text-white transition"
        >
          <FaCog />
          <span>Settings</span>
        </Link>

      </nav>

      {/* Logout */}

      <div className="mt-10 border-t pt-6">

        <button
          onClick={logout}
          className="w-full flex items-center justify-center gap-3 bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg transition"
        >
          <FaSignOutAlt />
          Logout
        </button>

      </div>

    </aside>
  );
}

export default Sidebar;