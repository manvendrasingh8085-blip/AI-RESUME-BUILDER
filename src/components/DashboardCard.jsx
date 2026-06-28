import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import ThemeContext from "../context/ThemeContext";

function DashboardCard({ icon, title, description, route }) {
  const navigate = useNavigate();
  const { theme } = useContext(ThemeContext);

  return (
    <div
      onClick={() => navigate(route)}
      className={`cursor-pointer rounded-2xl p-6 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 ${
        theme === "light"
          ? "bg-white text-gray-800"
          : "bg-gray-800 text-white"
      }`}
    >
      {/* Icon */}

      <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center text-3xl text-blue-600 mb-6">
        {icon}
      </div>

      {/* Title */}

      <h2 className="text-2xl font-bold mb-3">
        {title}
      </h2>

      {/* Description */}

      <p
        className={
          theme === "light"
            ? "text-gray-600"
            : "text-gray-300"
        }
      >
        {description}
      </p>

      {/* Button */}

      <button
        className="mt-6 w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition"
      >
        Open
      </button>
    </div>
  );
}

export default DashboardCard;