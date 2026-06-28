import { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";

import ThemeContext from "../context/ThemeContext";

import {
  FaFileAlt,
  FaFolderOpen,
  FaPalette,
  FaChartBar,
  FaAward,
  FaTools,
} from "react-icons/fa";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import WelcomeCard from "../components/WelcomeCard";
import DashboardCard from "../components/DashboardCard";
import RecentActivity from "../components/RecentActivity";
import ProgressCard from "../components/ProgressCard";

function Dashboard() {
  const navigate = useNavigate();

  const { theme } = useContext(ThemeContext);

  const [user, setUser] = useState({
    username: "User",
  });

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");

    if (isLoggedIn !== "true") {
      navigate("/login");
      return;
    }

    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (storedUser) {
      setUser(storedUser);
    }
  }, [navigate]);

  function logout() {
    localStorage.removeItem("isLoggedIn");
    navigate("/login");
  }

  return (
    <div
      className={`min-h-screen transition-all duration-300 ${
        theme === "light"
          ? "bg-gray-100 text-gray-800"
          : "bg-gray-900 text-white"
      }`}
    >
      <Navbar />

      <div className="flex">

        <Sidebar />

        <main className="flex-1 p-8 overflow-y-auto">

          {/* Welcome Card */}

          <WelcomeCard username={user.username} />

          {/* Header */}

          <div className="flex flex-col md:flex-row md:justify-between md:items-center mt-10 mb-8">

            <div>

              <h1
                className={`text-4xl font-bold ${
                  theme === "light"
                    ? "text-gray-800"
                    : "text-white"
                }`}
              >
                Dashboard
              </h1>

              <p
                className={`mt-2 ${
                  theme === "light"
                    ? "text-gray-500"
                    : "text-gray-300"
                }`}
              >
                Manage resumes, templates and ATS scores from one place.
              </p>

            </div>

            <button
              onClick={logout}
              className="mt-5 md:mt-0 bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-xl shadow-lg transition"
            >
              Logout
            </button>

          </div>

          {/* Statistics */}

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">

            {/* Resume */}

            <div
              className={`rounded-2xl shadow-lg p-6 hover:-translate-y-1 hover:shadow-2xl transition-all duration-300 ${
                theme === "light"
                  ? "bg-white"
                  : "bg-gray-800"
              }`}
            >

              <FaFileAlt className="text-4xl text-blue-600 mb-5" />

              <h2 className="text-4xl font-bold">
                1
              </h2>

              <p
                className={`mt-2 ${
                  theme === "light"
                    ? "text-gray-500"
                    : "text-gray-300"
                }`}
              >
                Resume Created
              </p>

            </div>

            {/* ATS */}

            <div
              className={`rounded-2xl shadow-lg p-6 hover:-translate-y-1 hover:shadow-2xl transition-all duration-300 ${
                theme === "light"
                  ? "bg-white"
                  : "bg-gray-800"
              }`}
            >

              <FaChartBar className="text-4xl text-green-600 mb-5" />

              <h2 className="text-4xl font-bold">
                92%
              </h2>

              <p
                className={`mt-2 ${
                  theme === "light"
                    ? "text-gray-500"
                    : "text-gray-300"
                }`}
              >
                ATS Score
              </p>

            </div>

            {/* Certificates */}

            <div
              className={`rounded-2xl shadow-lg p-6 hover:-translate-y-1 hover:shadow-2xl transition-all duration-300 ${
                theme === "light"
                  ? "bg-white"
                  : "bg-gray-800"
              }`}
            >

              <FaAward className="text-4xl text-yellow-500 mb-5" />

              <h2 className="text-4xl font-bold">
                4
              </h2>

              <p
                className={`mt-2 ${
                  theme === "light"
                    ? "text-gray-500"
                    : "text-gray-300"
                }`}
              >
                Certificates
              </p>

            </div>

            {/* Skills */}

            <div
              className={`rounded-2xl shadow-lg p-6 hover:-translate-y-1 hover:shadow-2xl transition-all duration-300 ${
                theme === "light"
                  ? "bg-white"
                  : "bg-gray-800"
              }`}
            >

              <FaTools className="text-4xl text-purple-600 mb-5" />

              <h2 className="text-4xl font-bold">
                15
              </h2>

              <p
                className={`mt-2 ${
                  theme === "light"
                    ? "text-gray-500"
                    : "text-gray-300"
                }`}
              >
                Skills Added
              </p>

            </div>

          </div>

          {/* Quick Actions */}

          <div className="mt-12">

            <h2
              className={`text-3xl font-bold mb-6 ${
                theme === "light"
                  ? "text-gray-800"
                  : "text-white"
              }`}
            >
              Quick Actions
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

              <DashboardCard
                icon={<FaFileAlt />}
                title="Create Resume"
                description="Create an ATS-friendly resume."
                route="/resume"
              />

              <DashboardCard
                icon={<FaFolderOpen />}
                title="Saved Resumes"
                description="Manage your saved resumes."
                route="/saved"
              />

              <DashboardCard
                icon={<FaPalette />}
                title="Templates"
                description="Choose professional templates."
                route="/templates"
              />

              <DashboardCard
                icon={<FaChartBar />}
                title="ATS Checker"
                description="Analyze ATS compatibility."
                route="/ats"
              />

            </div>

          </div>
                    {/* Progress & Activity */}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-12">

            <ProgressCard />

            <RecentActivity />

          </div>

          {/* Quick Overview */}

          <div
            className={`mt-12 rounded-2xl shadow-lg p-8 ${
              theme === "light"
                ? "bg-white"
                : "bg-gray-800"
            }`}
          >

            <h2
              className={`text-2xl font-bold mb-6 ${
                theme === "light"
                  ? "text-gray-800"
                  : "text-white"
              }`}
            >
              Resume Builder Overview
            </h2>

            <div className="grid md:grid-cols-3 gap-6">

              <div className="text-center">

                <div className="text-5xl font-bold text-blue-600">
                  5
                </div>

                <p
                  className={`mt-2 ${
                    theme === "light"
                      ? "text-gray-500"
                      : "text-gray-300"
                  }`}
                >
                  Templates Available
                </p>

              </div>

              <div className="text-center">

                <div className="text-5xl font-bold text-green-600">
                  92%
                </div>

                <p
                  className={`mt-2 ${
                    theme === "light"
                      ? "text-gray-500"
                      : "text-gray-300"
                  }`}
                >
                  ATS Optimization
                </p>

              </div>

              <div className="text-center">

                <div className="text-5xl font-bold text-purple-600">
                  PDF
                </div>

                <p
                  className={`mt-2 ${
                    theme === "light"
                      ? "text-gray-500"
                      : "text-gray-300"
                  }`}
                >
                  Download Ready
                </p>

              </div>

            </div>

          </div>

          {/* Tips */}

          <div
            className={`mt-10 rounded-2xl shadow-lg p-8 ${
              theme === "light"
                ? "bg-blue-50"
                : "bg-gray-800"
            }`}
          >

            <h2 className="text-2xl font-bold mb-4">
              💡 Resume Tips
            </h2>

            <ul className="space-y-3">

              <li>
                ✅ Keep your resume to one page if you're a fresher.
              </li>

              <li>
                ✅ Use ATS-friendly keywords from the job description.
              </li>

              <li>
                ✅ Highlight measurable achievements instead of responsibilities.
              </li>

              <li>
                ✅ Add GitHub, LinkedIn, and Portfolio links.
              </li>

            </ul>

          </div>

          {/* Footer */}

          <footer
            className={`mt-12 border-t pt-6 text-center ${
              theme === "light"
                ? "border-gray-300 text-gray-500"
                : "border-gray-700 text-gray-400"
            }`}
          >

            <p className="font-medium">
              AI Resume Builder
            </p>

            <p className="mt-2">
              Built with React, Tailwind CSS, Context API & React Router
            </p>

            <p className="mt-1">
              © {new Date().getFullYear()} All Rights Reserved
            </p>

          </footer>

        </main>

      </div>

    </div>
  );
}

export default Dashboard;