import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";

import ThemeContext from "../context/ThemeContext";

import {
  FaFileAlt,
  FaPlus,
  FaSearch,
  FaFolderOpen,
} from "react-icons/fa";

function SavedResumes() {

  const navigate = useNavigate();

  const { theme } = useContext(ThemeContext);

  const [search, setSearch] = useState("");

  const resumes = JSON.parse(localStorage.getItem("savedResumes")) || [];

  return (

    <div
      className={`min-h-screen transition-all duration-500 ${
        theme === "light"
          ? "bg-gray-100"
          : "bg-gray-950"
      }`}
    >

      {/* Header */}

      <div
        className={`sticky top-0 z-40 backdrop-blur-lg border-b ${
          theme === "light"
            ? "bg-white/90 border-gray-200"
            : "bg-gray-900/90 border-gray-800"
        }`}
      >

        <div className="max-w-7xl mx-auto px-8 py-5 flex justify-between items-center">

          <div className="flex items-center gap-4">

            <div className="w-14 h-14 rounded-2xl bg-blue-600 flex justify-center items-center">

              <FaFolderOpen className="text-white text-2xl"/>

            </div>

            <div>

              <h1
                className={`text-4xl font-bold ${
                  theme === "light"
                    ? "text-gray-900"
                    : "text-white"
                }`}
              >

                Saved Resumes

              </h1>

              <p
                className={
                  theme === "light"
                    ? "text-gray-500"
                    : "text-gray-400"
                }
              >

                Manage all your resumes in one place.

              </p>

            </div>

          </div>

          <button
            onClick={() => navigate("/resume")}
            className="flex items-center gap-3 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl shadow-lg transition"
          >

            <FaPlus />

            Create Resume

          </button>

        </div>

      </div>

      {/* Main */}

      <div className="max-w-7xl mx-auto px-6 py-10">

        {/* Statistics */}

        <div className="grid md:grid-cols-3 gap-6">

          <div
            className={`rounded-3xl shadow-xl p-8 ${
              theme === "light"
                ? "bg-white"
                : "bg-gray-900 border border-gray-700"
            }`}
          >

            <FaFileAlt className="text-4xl text-blue-600 mb-5"/>

            <h2
              className={`text-4xl font-bold ${
                theme === "light"
                  ? "text-gray-900"
                  : "text-white"
              }`}
            >

              {resumes.length}

            </h2>

            <p
              className={
                theme === "light"
                  ? "text-gray-500 mt-3"
                  : "text-gray-400 mt-3"
              }
            >

              Total Resumes

            </p>

          </div>

          <div
            className={`rounded-3xl shadow-xl p-8 ${
              theme === "light"
                ? "bg-white"
                : "bg-gray-900 border border-gray-700"
            }`}
          >

            <h2 className="text-4xl font-bold text-green-600">

              {resumes.filter(r => r.template).length}

            </h2>

            <p
              className={
                theme === "light"
                  ? "text-gray-500 mt-3"
                  : "text-gray-400 mt-3"
              }
            >

              Templates Used

            </p>

          </div>

          <div
            className={`rounded-3xl shadow-xl p-8 ${
              theme === "light"
                ? "bg-white"
                : "bg-gray-900 border border-gray-700"
            }`}
          >

            <h2 className="text-4xl font-bold text-purple-600">

              {new Date().getFullYear()}

            </h2>

            <p
              className={
                theme === "light"
                  ? "text-gray-500 mt-3"
                  : "text-gray-400 mt-3"
              }
            >

              Current Year

            </p>

          </div>

        </div>

        {/* Search */}

        <div
          className={`mt-10 rounded-2xl shadow-xl p-5 ${
            theme === "light"
              ? "bg-white"
              : "bg-gray-900 border border-gray-700"
          }`}
        >

          <div className="flex items-center gap-4">

            <FaSearch className="text-gray-400 text-xl"/>

            <input
              type="text"
              placeholder="Search resumes..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className={`w-full bg-transparent outline-none ${
                theme === "light"
                  ? "text-gray-800 placeholder-gray-400"
                  : "text-white placeholder-gray-500"
              }`}
            />

          </div>

        </div>
                {/* Resume Cards */}

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8 mt-10">

          {resumes
            .filter((resume) =>
              (resume.personal?.fullName || "")
                .toLowerCase()
                .includes(search.toLowerCase())
            )
            .map((resume, index) => (

              <div
                key={index}
                className={`rounded-3xl shadow-xl overflow-hidden hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 ${
                  theme === "light"
                    ? "bg-white"
                    : "bg-gray-900 border border-gray-700"
                }`}
              >

                {/* Card Header */}

                <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-700 p-6 text-white">

                  <FaFileAlt className="text-4xl mb-4" />

                  <h2 className="text-2xl font-bold">

                    {resume.personal?.fullName || "Untitled Resume"}

                  </h2>

                  <p className="text-blue-100 mt-2">

                    {resume.template || "Modern"} Template

                  </p>

                </div>

                {/* Body */}

                <div className="p-6">

                  <div className="space-y-3">

                    <p
                      className={
                        theme === "light"
                          ? "text-gray-600"
                          : "text-gray-300"
                      }
                    >

                      📧 {resume.personal?.email || "No Email"}

                    </p>

                    <p
                      className={
                        theme === "light"
                          ? "text-gray-600"
                          : "text-gray-300"
                      }
                    >

                      📞 {resume.personal?.phone || "No Phone"}

                    </p>

                    <p
                      className={
                        theme === "light"
                          ? "text-gray-600"
                          : "text-gray-300"
                      }
                    >

                      🎓 {resume.education?.length || 0} Education Entries

                    </p>

                    <p
                      className={
                        theme === "light"
                          ? "text-gray-600"
                          : "text-gray-300"
                      }
                    >

                      💼 {resume.experience?.length || 0} Experience Entries

                    </p>

                  </div>

                  {/* Buttons */}

                  <div className="grid grid-cols-2 gap-3 mt-8">

                    <button
                      onClick={() => navigate("/resume")}
                      className="bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl transition"
                    >

                      Edit

                    </button>

                    <button
                      className="bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl transition"
                    >

                      Download

                    </button>

                    <button
                      className="bg-yellow-500 hover:bg-yellow-600 text-white py-3 rounded-xl transition"
                    >

                      Duplicate

                    </button>

                    <button
                      className="bg-red-600 hover:bg-red-700 text-white py-3 rounded-xl transition"
                    >

                      Delete

                    </button>

                  </div>

                </div>

              </div>

            ))}

        </div>
                {/* Empty State */}

        {resumes.length === 0 && (

          <div
            className={`mt-12 rounded-3xl shadow-xl p-16 text-center ${
              theme === "light"
                ? "bg-white"
                : "bg-gray-900 border border-gray-700"
            }`}
          >

            <FaFolderOpen className="text-7xl text-blue-500 mx-auto mb-8" />

            <h2
              className={`text-4xl font-bold ${
                theme === "light"
                  ? "text-gray-900"
                  : "text-white"
              }`}
            >
              No Saved Resumes
            </h2>

            <p
              className={`mt-5 text-lg ${
                theme === "light"
                  ? "text-gray-500"
                  : "text-gray-400"
              }`}
            >
              Create your first ATS-friendly resume and it will
              appear here.
            </p>

            <button
              onClick={() => navigate("/resume")}
              className="mt-10 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-semibold shadow-lg transition"
            >
              Create Resume
            </button>

          </div>

        )}

      </div>

      {/* Footer */}

      <footer
        className={`mt-16 border-t ${
          theme === "light"
            ? "border-gray-300 bg-white"
            : "border-gray-700 bg-gray-900"
        }`}
      >

        <div className="max-w-7xl mx-auto px-8 py-8 flex flex-col md:flex-row justify-between items-center">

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
                  ? "text-gray-500 mt-2"
                  : "text-gray-400 mt-2"
              }
            >
              Manage all your resumes from one place.
            </p>

          </div>

          <div
            className={`mt-6 md:mt-0 ${
              theme === "light"
                ? "text-gray-500"
                : "text-gray-400"
            }`}
          >
            © {new Date().getFullYear()} AI Resume Builder
          </div>

        </div>

      </footer>

    </div>

  );

}

export default SavedResumes;