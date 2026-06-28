import { useContext } from "react";
import ThemeContext from "../../context/ThemeContext";

import {
  FaUserPlus,
  FaUserEdit,
  FaPalette,
  FaChartLine,
  FaDownload,
} from "react-icons/fa";

function HowItWorks() {
  const { theme } = useContext(ThemeContext);

  const steps = [
    {
      number: "01",
      icon: <FaUserPlus className="text-4xl text-blue-600" />,
      title: "Create Account",
      description:
        "Sign up in seconds and securely save your resume progress.",
    },
    {
      number: "02",
      icon: <FaUserEdit className="text-4xl text-green-600" />,
      title: "Fill Resume Details",
      description:
        "Add your education, skills, experience, projects and certificates.",
    },
    {
      number: "03",
      icon: <FaPalette className="text-4xl text-purple-600" />,
      title: "Choose Template",
      description:
        "Select from modern ATS-friendly templates with live preview.",
    },
    {
      number: "04",
      icon: <FaChartLine className="text-4xl text-orange-500" />,
      title: "Check ATS Score",
      description:
        "Improve your resume with AI-powered ATS suggestions.",
    },
    {
      number: "05",
      icon: <FaDownload className="text-4xl text-red-500" />,
      title: "Download PDF",
      description:
        "Export your resume instantly as a professional PDF.",
    },
  ];

  return (
    <section
      id="how"
      className={`py-24 transition-all duration-500 ${
        theme === "light"
          ? "bg-white"
          : "bg-gray-950"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Heading */}

        <div className="text-center">

          <span className="bg-blue-100 text-blue-700 px-5 py-2 rounded-full font-semibold">

            🚀 Easy Process

          </span>

          <h2
            className={`mt-8 text-5xl lg:text-6xl font-bold ${
              theme === "light"
                ? "text-gray-900"
                : "text-white"
            }`}
          >
            How It Works
          </h2>

          <p
            className={`mt-6 text-xl max-w-3xl mx-auto leading-9 ${
              theme === "light"
                ? "text-gray-600"
                : "text-gray-300"
            }`}
          >
            Create your professional ATS-friendly resume
            in just five simple steps.
          </p>

        </div>

        {/* Timeline */}

        <div className="relative mt-24">

          {/* Vertical Line */}

          <div className="hidden lg:block absolute left-1/2 top-0 h-full w-1 bg-gradient-to-b from-blue-500 via-purple-500 to-pink-500 -translate-x-1/2"></div>

          <div className="space-y-16">

            {steps.map((step, index) => (

              <div
                key={index}
                className={`flex flex-col lg:flex-row items-center ${
                  index % 2
                    ? "lg:flex-row-reverse"
                    : ""
                }`}
              >

                {/* Card */}

                <div
                  className={`lg:w-5/12 rounded-3xl p-8 shadow-xl border hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 ${
                    theme === "light"
                      ? "bg-gray-50 border-gray-200"
                      : "bg-gray-800 border-gray-700"
                  }`}
                >

                  <div className="flex items-center gap-5">

                    <div className="w-16 h-16 rounded-full bg-white shadow-lg flex justify-center items-center hover:rotate-12 transition">

                      {step.icon}

                    </div>

                    <div>

                      <p className="text-blue-600 font-bold">

                        STEP {step.number}

                      </p>

                      <h3
                        className={`text-2xl font-bold mt-1 ${
                          theme === "light"
                            ? "text-gray-900"
                            : "text-white"
                        }`}
                      >
                        {step.title}
                      </h3>

                    </div>

                  </div>

                  <p
                    className={`mt-6 leading-8 ${
                      theme === "light"
                        ? "text-gray-600"
                        : "text-gray-300"
                    }`}
                  >
                    {step.description}
                  </p>

                </div>

                {/* Timeline Circle */}

                <div className="hidden lg:flex w-2/12 justify-center">

                  <div className="w-8 h-8 rounded-full bg-blue-600 border-[6px] border-white shadow-2xl"></div>

                </div>

                {/* Empty Space */}

                <div className="lg:w-5/12"></div>

              </div>

            ))}

          </div>

        </div>

      </div>
    </section>
  );
}

export default HowItWorks;