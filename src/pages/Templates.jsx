import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";

import ResumeContext from "../context/ResumeContext";
import ThemeContext from "../context/ThemeContext";

import {
  FaPalette,
  FaSearch,
  FaArrowLeft,
  FaCheckCircle,
} from "react-icons/fa";

function Templates() {

  const navigate = useNavigate();

  const { resumeData, setResumeData } = useContext(ResumeContext);

  const { theme } = useContext(ThemeContext);

  const [search, setSearch] = useState("");

  const templates = [

    {
      id: 1,
      name: "modern",
      title: "Modern",
      color: "from-blue-600 to-cyan-500",
      description: "Clean ATS-friendly resume with modern styling.",
    },

    {
      id: 2,
      name: "professional",
      title: "Professional",
      color: "from-indigo-600 to-blue-700",
      description: "Perfect for corporate and business jobs.",
    },

    {
      id: 3,
      name: "minimal",
      title: "Minimal",
      color: "from-gray-700 to-gray-900",
      description: "Simple layout focused on readability.",
    },

    {
      id: 4,
      name: "classic",
      title: "Classic",
      color: "from-orange-500 to-red-500",
      description: "Traditional resume preferred by recruiters.",
    },

    {
      id: 5,
      name: "developer",
      title: "Developer",
      color: "from-green-500 to-emerald-700",
      description: "Designed especially for software developers.",
    },

  ];

  function selectTemplate(name) {

    setResumeData({
      ...resumeData,
      template: name,
    });

    localStorage.setItem(
      "selectedTemplate",
      name
    );

  }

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
        className={`sticky top-0 z-50 backdrop-blur-lg border-b ${
          theme === "light"
            ? "bg-white/90 border-gray-200"
            : "bg-gray-900/90 border-gray-800"
        }`}
      >

        <div className="max-w-7xl mx-auto px-8 py-5 flex justify-between items-center">

          <div className="flex items-center gap-4">

            <button
              onClick={() => navigate(-1)}
              className="bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-xl transition"
            >
              <FaArrowLeft />
            </button>

            <div>

              <h1
                className={`text-4xl font-bold ${
                  theme === "light"
                    ? "text-gray-900"
                    : "text-white"
                }`}
              >
                Resume Templates
              </h1>

              <p
                className={
                  theme === "light"
                    ? "text-gray-500"
                    : "text-gray-400"
                }
              >
                Choose a professional template for your resume.
              </p>

            </div>

          </div>

          <div className="flex items-center gap-3">

            <FaPalette className="text-4xl text-blue-600"/>

          </div>

        </div>

      </div>

      {/* Main */}

      <div className="max-w-7xl mx-auto px-6 py-10">

        {/* Search */}

        <div
          className={`rounded-2xl shadow-lg p-5 ${
            theme === "light"
              ? "bg-white"
              : "bg-gray-900 border border-gray-700"
          }`}
        >

          <div className="flex items-center gap-4">

            <FaSearch className="text-gray-400"/>

            <input
              type="text"
              placeholder="Search templates..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              className={`w-full bg-transparent outline-none ${
                theme === "light"
                  ? "text-gray-800 placeholder-gray-400"
                  : "text-white placeholder-gray-500"
              }`}
            />

          </div>

        </div>

                <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8 mt-10">

          {templates
            .filter((template) =>
              template.title
                .toLowerCase()
                .includes(search.toLowerCase())
            )
            .map((template) => (

              <div
                key={template.id}
                className={`rounded-3xl overflow-hidden shadow-xl hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 ${
                  theme === "light"
                    ? "bg-white"
                    : "bg-gray-900 border border-gray-700"
                }`}
              >

                {/* Template Preview */}

                <div
                  className={`h-72 bg-gradient-to-br ${template.color} relative flex justify-center items-center`}
                >

                  {/* Selected Badge */}

                  {resumeData.template === template.name && (

                    <div className="absolute top-4 right-4 bg-green-500 text-white px-4 py-2 rounded-full flex items-center gap-2 font-semibold shadow-lg">

                      <FaCheckCircle />

                      Selected

                    </div>

                  )}

                  {/* Fake Resume */}

                  <div className="bg-white rounded-xl shadow-2xl w-52 h-60 p-5">

                    <div className="w-16 h-16 rounded-full bg-gray-300 mx-auto"></div>

                    <div className="h-3 bg-gray-300 rounded mt-5"></div>

                    <div className="h-3 bg-gray-300 rounded mt-3"></div>

                    <div className="h-3 bg-gray-300 rounded mt-3 w-3/4"></div>

                    <div className="h-2 bg-gray-200 rounded mt-6"></div>

                    <div className="h-2 bg-gray-200 rounded mt-3"></div>

                    <div className="h-2 bg-gray-200 rounded mt-3 w-5/6"></div>

                    <div className="h-2 bg-gray-200 rounded mt-5"></div>

                    <div className="h-2 bg-gray-200 rounded mt-3"></div>

                  </div>

                </div>

                {/* Card Body */}

                <div className="p-7">

                  <h2
                    className={`text-2xl font-bold ${
                      theme === "light"
                        ? "text-gray-900"
                        : "text-white"
                    }`}
                  >

                    {template.title}

                  </h2>

                  <p
                    className={`mt-4 leading-7 ${
                      theme === "light"
                        ? "text-gray-600"
                        : "text-gray-400"
                    }`}
                  >

                    {template.description}

                  </p>

                  {/* Buttons */}

                  <div className="grid grid-cols-2 gap-4 mt-8">

                    <button
                      onClick={() =>
                        navigate("/preview")
                      }
                      className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white py-3 rounded-xl font-semibold transition"
                    >

                      Preview

                    </button>

                    <button
                      onClick={() =>
                        selectTemplate(template.name)
                      }
                      className={`py-3 rounded-xl font-semibold transition ${
                        resumeData.template === template.name
                          ? "bg-green-600 text-white"
                          : "bg-blue-600 hover:bg-blue-700 text-white"
                      }`}
                    >

                      {resumeData.template === template.name
                        ? "Selected"
                        : "Use Template"}

                    </button>

                  </div>

                </div>

              </div>

            ))}

        </div>
                {/* Selected Template Summary */}

        {resumeData.template && (

          <div
            className={`mt-12 rounded-3xl shadow-xl p-8 ${
              theme === "light"
                ? "bg-white"
                : "bg-gray-900 border border-gray-700"
            }`}
          >

            <div className="flex flex-col lg:flex-row justify-between items-center gap-8">

              <div>

                <h2
                  className={`text-3xl font-bold ${
                    theme === "light"
                      ? "text-gray-900"
                      : "text-white"
                  }`}
                >
                  Selected Template
                </h2>

                <p
                  className={`mt-4 text-lg ${
                    theme === "light"
                      ? "text-gray-600"
                      : "text-gray-400"
                  }`}
                >
                  You have selected the
                  <span className="font-bold text-blue-600">
                    {" "}
                    {resumeData.template.toUpperCase()}{" "}
                  </span>
                  template.
                </p>

                <p
                  className={`mt-3 ${
                    theme === "light"
                      ? "text-gray-500"
                      : "text-gray-500"
                  }`}
                >
                  Click Continue to start editing your resume.
                </p>

              </div>

              <button
                onClick={() => navigate("/resume")}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl text-lg font-semibold shadow-lg transition hover:scale-105"
              >
                Continue →
              </button>

            </div>

          </div>

        )}

        {/* Footer */}

        <div
          className={`mt-16 rounded-3xl text-center p-10 ${
            theme === "light"
              ? "bg-white"
              : "bg-gray-900 border border-gray-700"
          }`}
        >

          <FaPalette className="text-6xl text-blue-600 mx-auto mb-6" />

          <h2
            className={`text-3xl font-bold ${
              theme === "light"
                ? "text-gray-900"
                : "text-white"
            }`}
          >
            Build Your Professional Resume
          </h2>

          <p
            className={`mt-5 max-w-3xl mx-auto leading-8 ${
              theme === "light"
                ? "text-gray-600"
                : "text-gray-400"
            }`}
          >
            Every template is optimized for Applicant Tracking Systems (ATS),
            professionally designed, mobile-friendly, and ready for PDF export.
            Choose the one that best represents your professional profile.
          </p>

          <button
            onClick={() => navigate("/resume")}
            className="mt-8 bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 text-white px-10 py-4 rounded-xl text-lg font-semibold shadow-xl transition hover:scale-105"
          >
            Start Building Resume
          </button>

        </div>

      </div>

    </div>

  );

}

export default Templates;