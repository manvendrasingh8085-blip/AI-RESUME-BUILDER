import { useContext } from "react";
import {
  FaCheckCircle,
  FaFileAlt,
  FaChartLine,
} from "react-icons/fa";

import ThemeContext from "../context/ThemeContext";

function ProgressCard() {
  const { theme } = useContext(ThemeContext);

  const progress = 80;

  return (
    <div
      className={`rounded-2xl shadow-lg p-6 transition-all duration-300 ${
        theme === "light"
          ? "bg-white text-gray-800"
          : "bg-gray-800 text-white"
      }`}
    >
      {/* Heading */}

      <div className="flex items-center gap-3 mb-6">
        <FaChartLine className="text-green-500 text-2xl" />

        <h2 className="text-2xl font-bold">
          Resume Progress
        </h2>
      </div>

      {/* Progress Bar */}

      <div className="w-full h-4 bg-gray-300 rounded-full overflow-hidden">

        <div
          className="h-4 bg-gradient-to-r from-green-400 to-green-600 rounded-full transition-all duration-700"
          style={{ width: `${progress}%` }}
        ></div>

      </div>

      {/* Percentage */}

      <div className="flex justify-between items-center mt-4">

        <p className="text-lg font-semibold">
          {progress}% Complete
        </p>

        <FaCheckCircle className="text-green-500 text-xl" />

      </div>

      {/* Divider */}

      <div className="border-t my-6 border-gray-300 dark:border-gray-600"></div>

      {/* Statistics */}

      <div className="space-y-4">

        <div className="flex justify-between items-center">

          <div className="flex items-center gap-3">
            <FaFileAlt className="text-blue-500" />

            <span>Personal Information</span>
          </div>

          <span className="font-semibold text-green-500">
            ✔ Completed
          </span>

        </div>

        <div className="flex justify-between items-center">

          <div className="flex items-center gap-3">
            <FaFileAlt className="text-blue-500" />

            <span>Education</span>
          </div>

          <span className="font-semibold text-green-500">
            ✔ Completed
          </span>

        </div>

        <div className="flex justify-between items-center">

          <div className="flex items-center gap-3">
            <FaFileAlt className="text-blue-500" />

            <span>Projects</span>
          </div>

          <span className="font-semibold text-yellow-500">
            In Progress
          </span>

        </div>

        <div className="flex justify-between items-center">

          <div className="flex items-center gap-3">
            <FaFileAlt className="text-blue-500" />

            <span>Certificates</span>
          </div>

          <span className="font-semibold text-red-500">
            Pending
          </span>

        </div>

      </div>

      {/* Bottom Message */}

      <div
        className={`mt-8 rounded-xl p-4 ${
          theme === "light"
            ? "bg-green-100"
            : "bg-green-900"
        }`}
      >
        <p className="font-medium">
          🎯 You're almost done! Add your certificates and
          final projects to reach <strong>100%</strong>.
        </p>
      </div>
    </div>
  );
}

export default ProgressCard;