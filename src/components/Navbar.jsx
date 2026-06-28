import { FaUserCircle } from "react-icons/fa";
import { useEffect, useState, useContext } from "react";

import ThemeContext from "../context/ThemeContext";
import ThemeToggle from "./ThemeToggle";

function Navbar() {
  const { theme } = useContext(ThemeContext);
  const [user, setUser] = useState({});

  useEffect(() => {

  const storedUser = JSON.parse(localStorage.getItem("user"));

  if (storedUser) {
    setUser(storedUser);
  }

}, []);

  return (
    <nav
      className={`px-10 py-5 flex justify-between items-center shadow ${
        theme === "light"
          ? "bg-white text-black"
          : "bg-gray-800 text-white"
      }`}
    >
      {/* Logo */}

      <h1 className="text-3xl font-bold tracking-wide">
        AI Resume Builder
      </h1>

      {/* Right Section */}

      <div className="flex items-center gap-6">

        <ThemeToggle />

        <div className="w-11 h-11 rounded-full bg-gray-600 flex justify-center items-center text-white font-bold text-lg">

{user.username?.charAt(0).toUpperCase() || "G"}

</div>

      </div>

    </nav>
  );
}

export default Navbar;