import { useContext } from "react";
import ThemeContext from "../context/ThemeContext";

import {
  FaFileAlt,
  FaUserEdit,
  FaPalette,
  FaChartLine,
} from "react-icons/fa";

function RecentActivity() {
  const { theme } = useContext(ThemeContext);

  const activities = [
    {
      id: 1,
      icon: <FaFileAlt className="text-blue-600 text-xl" />,
      title: "Resume Created",
      time: "Today • 10:45 AM",
    },
    {
      id: 2,
      icon: <FaUserEdit className="text-green-600 text-xl" />,
      title: "Profile Updated",
      time: "Yesterday • 5:20 PM",
    },
    {
      id: 3,
      icon: <FaPalette className="text-purple-600 text-xl" />,
      title: "Template Changed",
      time: "2 Days Ago",
    },
    {
      id: 4,
      icon: <FaChartLine className="text-orange-500 text-xl" />,
      title: "ATS Score Checked",
      time: "3 Days Ago",
    },
  ];

  return (
    <div
      className={`rounded-2xl shadow-lg p-6 transition-all duration-300 ${
        theme === "light"
          ? "bg-white text-gray-800"
          : "bg-gray-800 text-white"
      }`}
    >
      <h2 className="text-2xl font-bold mb-6">
        Recent Activity
      </h2>

      <div className="space-y-5">

        {activities.map((activity) => (

          <div
            key={activity.id}
            className={`flex items-center gap-4 p-4 rounded-xl transition ${
              theme === "light"
                ? "hover:bg-gray-100"
                : "hover:bg-gray-700"
            }`}
          >
            <div className="w-12 h-12 rounded-full bg-gray-100 flex justify-center items-center">
              {activity.icon}
            </div>

            <div className="flex-1">

              <h3 className="font-semibold text-lg">
                {activity.title}
              </h3>

              <p
                className={
                  theme === "light"
                    ? "text-gray-500 text-sm"
                    : "text-gray-400 text-sm"
                }
              >
                {activity.time}
              </p>

            </div>

          </div>

        ))}

      </div>
    </div>
  );
}

export default RecentActivity;