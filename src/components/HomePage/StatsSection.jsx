import { useContext } from "react";
import ThemeContext from "../../context/ThemeContext";

import {
  FaUsers,
  FaFileAlt,
  FaChartLine,
  FaDownload,
} from "react-icons/fa";

function StatsSection() {

  const { theme } = useContext(ThemeContext);

  const stats = [
    {
      icon: <FaUsers className="text-5xl text-blue-600" />,
      number: "15,000+",
      title: "Active Users",
    },
    {
      icon: <FaFileAlt className="text-5xl text-green-600" />,
      number: "50,000+",
      title: "Resumes Created",
    },
    {
      icon: <FaChartLine className="text-5xl text-purple-600" />,
      number: "98%",
      title: "ATS Success Rate",
    },
    {
      icon: <FaDownload className="text-5xl text-red-500" />,
      number: "30,000+",
      title: "PDF Downloads",
    },
  ];

  return (
    <section
      className={`py-24 transition-all duration-500 ${
        theme === "light"
          ? "bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-700"
          : "bg-gradient-to-r from-gray-950 via-slate-900 to-gray-950"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Heading */}

        <div className="text-center">

          <span className="inline-block bg-white/20 backdrop-blur-md px-5 py-2 rounded-full text-white font-semibold">

            📊 Our Achievements

          </span>

          <h2 className="text-5xl lg:text-6xl font-bold text-white mt-8">

            Trusted by Thousands

          </h2>

          <p className="mt-6 text-xl text-blue-100 max-w-3xl mx-auto leading-9">

            Helping students and professionals build
            ATS-friendly resumes every day with AI-powered
            resume creation.

          </p>

        </div>

        {/* Stats Cards */}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-20">

          {stats.map((item, index) => (

            <div
              key={index}
              className={`rounded-3xl p-8 text-center border backdrop-blur-xl shadow-xl hover:-translate-y-3 hover:scale-105 hover:shadow-2xl transition-all duration-300 ${
                theme === "light"
                  ? "bg-white border-gray-200"
                  : "bg-gray-800/80 border-gray-700"
              }`}
            >

              {/* Icon */}

              <div className="flex justify-center mb-6">

                <div className="w-20 h-20 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center shadow-lg hover:rotate-12 transition-all duration-300">

                  {item.icon}

                </div>

              </div>

              {/* Number */}

              <h3
                className={`text-5xl font-extrabold ${
                  theme === "light"
                    ? "text-gray-900"
                    : "text-white"
                }`}
              >
                {item.number}
              </h3>

              {/* Title */}

              <p
                className={`mt-5 text-lg font-medium ${
                  theme === "light"
                    ? "text-gray-600"
                    : "text-gray-300"
                }`}
              >
                {item.title}
              </p>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default StatsSection;