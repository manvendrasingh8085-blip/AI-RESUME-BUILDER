import { FaUserCircle, FaArrowRight } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import ThemeContext from "../context/ThemeContext";

function WelcomeCard({ username }) {
  const navigate = useNavigate();
  const { theme } = useContext(ThemeContext);

  return (
    <div
      className={`rounded-3xl shadow-xl p-8 flex flex-col lg:flex-row justify-between items-center transition-all duration-300 ${
        theme === "light"
          ? "bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-700 text-white"
          : "bg-gradient-to-r from-gray-800 via-gray-900 to-black text-white"
      }`}
    >
      {/* Left Section */}

      <div className="flex-1">

        <h1 className="text-4xl lg:text-5xl font-bold leading-tight">
          Welcome Back,
          <br />

          <span className="text-yellow-300">
            {username || "User"} 👋
          </span>
        </h1>

        <p className="mt-4 text-lg text-gray-200 max-w-xl">
          Build ATS-friendly resumes, explore modern templates,
          check ATS scores, and manage your career profile —
          all from one powerful dashboard.
        </p>

        <button
          onClick={() => navigate("/resume")}
          className="mt-8 flex items-center gap-3 bg-white text-blue-700 px-7 py-3 rounded-xl font-semibold shadow-lg hover:bg-gray-100 hover:scale-105 transition-all duration-300"
        >
          Create Resume

          <FaArrowRight />
        </button>

      </div>

      {/* Right Section */}

      <div className="mt-8 lg:mt-0">

        <div className="w-40 h-40 rounded-full bg-white/10 backdrop-blur-sm flex justify-center items-center shadow-2xl">

          <FaUserCircle className="text-8xl text-white" />

        </div>

      </div>
    </div>
  );
}

export default WelcomeCard;