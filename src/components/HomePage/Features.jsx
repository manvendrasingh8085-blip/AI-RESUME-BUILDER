import { useContext } from "react";
import ThemeContext from "../../context/ThemeContext";

import {
  FaRobot,
  FaFileAlt,
  FaChartLine,
  FaEye,
  FaDownload,
  FaMoon,
} from "react-icons/fa";

function Features() {
  const { theme } = useContext(ThemeContext);

  const features = [
    {
      icon: <FaRobot className="text-5xl text-blue-600" />,
      title: "AI Resume Builder",
      description:
        "Create professional resumes quickly using smart AI-powered suggestions.",
    },
    {
      icon: <FaFileAlt className="text-5xl text-green-600" />,
      title: "Modern Templates",
      description:
        "Choose from beautifully designed ATS-friendly resume templates.",
    },
    {
      icon: <FaChartLine className="text-5xl text-purple-600" />,
      title: "ATS Score Checker",
      description:
        "Analyze your resume and improve ATS compatibility instantly.",
    },
    {
      icon: <FaEye className="text-5xl text-orange-500" />,
      title: "Live Preview",
      description:
        "Preview your resume in real time while editing every section.",
    },
    {
      icon: <FaDownload className="text-5xl text-red-500" />,
      title: "PDF Export",
      description:
        "Download high-quality resumes in PDF format with one click.",
    },
    {
      icon: <FaMoon className="text-5xl text-indigo-600" />,
      title: "Dark Mode",
      description:
        "Switch between beautiful light and dark themes anytime.",
    },
  ];

  return (
    <section
      id="features"
      className={`py-24 transition-all duration-500 ${
        theme === "light"
          ? "bg-gray-50"
          : "bg-gray-950"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Heading */}

        <div className="text-center">

          <h2
            className={`text-5xl lg:text-6xl font-bold ${
              theme === "light"
                ? "text-gray-900"
                : "text-white"
            }`}
          >
            Powerful Features
          </h2>

          <p
            className={`mt-6 text-xl max-w-3xl mx-auto leading-9 ${
              theme === "light"
                ? "text-gray-600"
                : "text-gray-300"
            }`}
          >
            Everything you need to build a professional,
            ATS-friendly resume that helps you stand out.
          </p>

        </div>

        {/* Feature Cards */}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-20">

          {features.map((feature, index) => (

            <div
              key={index}
              className={`rounded-3xl p-8 shadow-xl hover:shadow-2xl hover:-translate-y-3 hover:scale-105 transition-all duration-300 border ${
                theme === "light"
                  ? "bg-white border-gray-200"
                  : "bg-gray-800 border-gray-700"
              }`}
            >

              <div className="mb-8">

                {feature.icon}

              </div>

              <h3
                className={`text-2xl font-bold ${
                  theme === "light"
                    ? "text-gray-900"
                    : "text-white"
                }`}
              >
                {feature.title}
              </h3>

              <p
                className={`mt-5 leading-8 ${
                  theme === "light"
                    ? "text-gray-600"
                    : "text-gray-300"
                }`}
              >
                {feature.description}
              </p>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default Features;