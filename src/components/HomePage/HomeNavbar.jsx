import { Link, useNavigate } from "react-router-dom";
import { useContext, useState } from "react";

import ThemeContext from "../../context/ThemeContext";
import ThemeToggle from "../ThemeToggle";

import {
  FaFileAlt,
  FaBars,
  FaTimes,
} from "react-icons/fa";

function HomeNavbar() {

  const navigate = useNavigate();

  const { theme } = useContext(ThemeContext);

  const [menuOpen, setMenuOpen] = useState(false);

  return (

    <nav
      className={`fixed top-0 left-0 right-0 z-50 backdrop-blur-xl transition-all duration-300 border-b ${
        theme === "light"
          ? "bg-white/90 border-gray-200"
          : "bg-gray-900/90 border-gray-800"
      }`}
    >

      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        <div className="h-20 flex justify-between items-center">

          {/* Logo */}

          <div
            onClick={() => navigate("/")}
            className="flex items-center gap-3 cursor-pointer group"
          >

            <div className="w-12 h-12 rounded-2xl bg-blue-600 flex justify-center items-center shadow-lg group-hover:rotate-12 transition duration-300">

              <FaFileAlt className="text-white text-xl"/>

            </div>

            <div>

              <h2
                className={`text-2xl font-bold ${
                  theme === "light"
                    ? "text-gray-900"
                    : "text-white"
                }`}
              >

                AI Resume Builder

              </h2>

              <p
                className={
                  theme === "light"
                    ? "text-gray-500 text-sm"
                    : "text-gray-400 text-sm"
                }
              >

                Build ATS Friendly Resumes

              </p>

            </div>

          </div>

          {/* Desktop Menu */}

          <div className="hidden lg:flex items-center gap-10">

            {[
              ["Features", "#features"],
              ["How It Works", "#how"],
              ["Testimonials", "#testimonials"],
              ["Contact", "#contact"],
            ].map(([name, link]) => (

              <a
                key={name}
                href={link}
                className={`font-medium transition hover:text-blue-600 ${
                  theme === "light"
                    ? "text-gray-700"
                    : "text-gray-300"
                }`}
              >

                {name}

              </a>

            ))}

          </div>

          {/* Right Side */}

          <div className="hidden lg:flex items-center gap-4">

            <ThemeToggle />

            <Link
              to="/login"
              className={`px-6 py-3 rounded-xl font-semibold border transition-all duration-300 ${
                theme === "light"
                  ? "border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white"
                  : "border-white text-white hover:bg-white hover:text-gray-900"
              }`}
            >

              Login

            </Link>

            <Link
              to="/signup"
              className="px-6 py-3 rounded-xl bg-blue-600 text-white font-semibold shadow-lg hover:bg-blue-700 hover:scale-105 transition-all duration-300"
            >

              Create Account

            </Link>

          </div>

          {/* Mobile Button */}

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className={`lg:hidden text-2xl ${
              theme === "light"
                ? "text-gray-800"
                : "text-white"
            }`}
          >

            {menuOpen ? <FaTimes /> : <FaBars />}

          </button>

        </div>

        {/* Mobile Menu */}

        {menuOpen && (

          <div
            className={`lg:hidden pb-8 ${
              theme === "light"
                ? "bg-white"
                : "bg-gray-900"
            }`}
          >

            <div className="flex flex-col gap-5">

              <a href="#features">Features</a>

              <a href="#how">How It Works</a>

              <a href="#testimonials">Testimonials</a>

              <a href="#contact">Contact</a>

              <ThemeToggle />

              <Link
                to="/login"
                className="border border-blue-600 rounded-xl py-3 text-center text-blue-600"
              >
                Login
              </Link>

              <Link
                to="/signup"
                className="bg-blue-600 rounded-xl py-3 text-center text-white"
              >
                Create Account
              </Link>

            </div>

          </div>

        )}

      </div>

    </nav>

  );

}

export default HomeNavbar;