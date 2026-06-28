import { useContext } from "react";
import ThemeContext from "../context/ThemeContext";

import {
  FaMoon,
  FaSun,
} from "react-icons/fa";

function ThemeToggle() {

  const {
    theme,
    toggleTheme,
  } = useContext(ThemeContext);

  return (

    <button
      onClick={toggleTheme}
      className="w-12 h-12 rounded-full bg-blue-600 text-white flex justify-center items-center hover:bg-blue-700 transition"
    >

      {theme === "light"
        ? <FaMoon />
        : <FaSun />}

    </button>

  );

}

export default ThemeToggle;

