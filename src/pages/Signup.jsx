import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";

import ThemeContext from "../context/ThemeContext";

import {
  FaUser,
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaFileAlt,
} from "react-icons/fa";

function Signup() {

  const { theme } = useContext(ThemeContext);

  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const [showPassword, setShowPassword] = useState(false);

  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({
    fullName: "",
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  function handleChange(e) {

    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });

    setErrors({
      ...errors,
      [name]: "",
    });

  }

  return (

    <div
      className={`min-h-screen flex transition-all duration-500 ${
        theme === "light"
          ? "bg-gray-100"
          : "bg-gray-950"
      }`}
    >

      {/* LEFT SIDE */}

      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-purple-700 via-blue-700 to-indigo-700 text-white justify-center items-center p-16">

        <div className="max-w-lg">

          <div className="flex items-center gap-4 mb-10">

            <div className="w-16 h-16 rounded-2xl bg-white flex justify-center items-center shadow-xl">

              <FaFileAlt className="text-blue-600 text-3xl" />

            </div>

            <div>

              <h2 className="text-4xl font-bold">

                AI Resume Builder

              </h2>

              <p className="text-blue-100">

                ATS Friendly Resume Creator

              </p>

            </div>

          </div>

          <h1 className="text-6xl font-extrabold leading-tight">

            Join

            <br />

            AI Resume Builder

          </h1>

          <p className="mt-8 text-xl leading-9 text-blue-100">

            Create ATS-friendly resumes,
            explore modern templates,
            improve your ATS score,
            preview instantly,
            and download professional PDFs.

          </p>

          <div className="space-y-5 mt-12">

            <div>✅ AI Powered Resume Builder</div>

            <div>✅ Professional Templates</div>

            <div>✅ Live Resume Preview</div>

            <div>✅ One Click PDF Export</div>

          </div>

        </div>

      </div>

      {/* RIGHT SIDE */}

      <div className="flex-1 flex justify-center items-center px-6">

        <div
          className={`w-full max-w-lg rounded-3xl shadow-2xl p-10 transition-all duration-500 ${
            theme === "light"
              ? "bg-white"
              : "bg-gray-900 border border-gray-700"
          }`}
        >

          <div className="text-center">

            <div className="w-20 h-20 rounded-full bg-blue-600 flex justify-center items-center mx-auto mb-6">

              <FaUser className="text-white text-3xl" />

            </div>

            <h1
              className={`text-4xl font-bold ${
                theme === "light"
                  ? "text-gray-900"
                  : "text-white"
              }`}
            >

              Create Account

            </h1>

            <p
              className={`mt-4 ${
                theme === "light"
                  ? "text-gray-500"
                  : "text-gray-400"
              }`}
            >

              Start building your professional resume today.

            </p>

          </div>

          {/* Full Name */}

          <div className="mt-8">

            <label
              className={`font-semibold ${
                theme === "light"
                  ? "text-gray-700"
                  : "text-gray-200"
              }`}
            >
              Full Name
            </label>

            <div
              className={`flex items-center mt-3 rounded-xl border px-4 py-3 transition-all duration-300 focus-within:ring-2 focus-within:ring-blue-500 ${
                theme === "light"
                  ? "bg-white border-gray-300"
                  : "bg-gray-800 border-gray-700"
              }`}
            >

              <FaUser className="text-gray-400 mr-3" />

              <input
                type="text"
                name="fullName"
                placeholder="John Doe"
                value={formData.fullName}
                onChange={handleChange}
                className={`w-full bg-transparent outline-none ${
                  theme === "light"
                    ? "text-gray-800 placeholder-gray-400"
                    : "text-white placeholder-gray-500"
                }`}
              />

            </div>

            {errors.fullName && (
              <p className="text-red-500 text-sm mt-2">
                {errors.fullName}
              </p>
            )}

          </div>

          {/* Username */}

          <div className="mt-6">

            <label
              className={`font-semibold ${
                theme === "light"
                  ? "text-gray-700"
                  : "text-gray-200"
              }`}
            >
              Username
            </label>

            <div
              className={`flex items-center mt-3 rounded-xl border px-4 py-3 transition-all duration-300 focus-within:ring-2 focus-within:ring-blue-500 ${
                theme === "light"
                  ? "bg-white border-gray-300"
                  : "bg-gray-800 border-gray-700"
              }`}
            >

              <FaUser className="text-gray-400 mr-3" />

              <input
                type="text"
                name="username"
                placeholder="manvendra123"
                value={formData.username}
                onChange={handleChange}
                className={`w-full bg-transparent outline-none ${
                  theme === "light"
                    ? "text-gray-800 placeholder-gray-400"
                    : "text-white placeholder-gray-500"
                }`}
              />

            </div>

            {errors.username && (
              <p className="text-red-500 text-sm mt-2">
                {errors.username}
              </p>
            )}

          </div>

          {/* Email */}

          <div className="mt-6">

            <label
              className={`font-semibold ${
                theme === "light"
                  ? "text-gray-700"
                  : "text-gray-200"
              }`}
            >
              Email Address
            </label>

            <div
              className={`flex items-center mt-3 rounded-xl border px-4 py-3 transition-all duration-300 focus-within:ring-2 focus-within:ring-blue-500 ${
                theme === "light"
                  ? "bg-white border-gray-300"
                  : "bg-gray-800 border-gray-700"
              }`}
            >

              <FaEnvelope className="text-gray-400 mr-3" />

              <input
                type="email"
                name="email"
                placeholder="john@gmail.com"
                value={formData.email}
                onChange={handleChange}
                className={`w-full bg-transparent outline-none ${
                  theme === "light"
                    ? "text-gray-800 placeholder-gray-400"
                    : "text-white placeholder-gray-500"
                }`}
              />

            </div>

            {errors.email && (
              <p className="text-red-500 text-sm mt-2">
                {errors.email}
              </p>
            )}

          </div>

          {/* Password */}

          <div className="mt-6">

            <label
              className={`font-semibold ${
                theme === "light"
                  ? "text-gray-700"
                  : "text-gray-200"
              }`}
            >
              Password
            </label>

            <div
              className={`flex items-center mt-3 rounded-xl border px-4 py-3 transition-all duration-300 focus-within:ring-2 focus-within:ring-blue-500 ${
                theme === "light"
                  ? "bg-white border-gray-300"
                  : "bg-gray-800 border-gray-700"
              }`}
            >

              <FaLock className="text-gray-400 mr-3" />

              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Enter password"
                value={formData.password}
                onChange={handleChange}
                className={`w-full bg-transparent outline-none ${
                  theme === "light"
                    ? "text-gray-800 placeholder-gray-400"
                    : "text-white placeholder-gray-500"
                }`}
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-gray-400 hover:text-blue-600 transition"
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>

            </div>

            {errors.password && (
              <p className="text-red-500 text-sm mt-2">
                {errors.password}
              </p>
            )}

          </div>

          {/* Confirm Password */}

          <div className="mt-6">

            <label
              className={`font-semibold ${
                theme === "light"
                  ? "text-gray-700"
                  : "text-gray-200"
              }`}
            >
              Confirm Password
            </label>

            <div
              className={`flex items-center mt-3 rounded-xl border px-4 py-3 transition-all duration-300 focus-within:ring-2 focus-within:ring-blue-500 ${
                theme === "light"
                  ? "bg-white border-gray-300"
                  : "bg-gray-800 border-gray-700"
              }`}
            >

              <FaLock className="text-gray-400 mr-3" />

              <input
                type={showConfirmPassword ? "text" : "password"}
                name="confirmPassword"
                placeholder="Confirm password"
                value={formData.confirmPassword}
                onChange={handleChange}
                className={`w-full bg-transparent outline-none ${
                  theme === "light"
                    ? "text-gray-800 placeholder-gray-400"
                    : "text-white placeholder-gray-500"
                }`}
              />

              <button
                type="button"
                onClick={() =>
                  setShowConfirmPassword(!showConfirmPassword)
                }
                className="text-gray-400 hover:text-blue-600 transition"
              >
                {showConfirmPassword ? (
                  <FaEyeSlash />
                ) : (
                  <FaEye />
                )}
              </button>

            </div>

            {errors.confirmPassword && (
              <p className="text-red-500 text-sm mt-2">
                {errors.confirmPassword}
              </p>
            )}

          </div>

          {/* Create Account */}

          <button
            onClick={registerUser}
            disabled={loading}
            className="w-full mt-8 py-4 rounded-xl bg-blue-600 hover:bg-blue-700 hover:scale-[1.02] text-white text-lg font-semibold shadow-lg transition-all duration-300 disabled:bg-gray-400 disabled:hover:scale-100"
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>

          {/* Divider */}

          <div className="flex items-center my-8">

            <div className="flex-1 h-px bg-gray-300"></div>

            <span
              className={`px-4 ${
                theme === "light"
                  ? "text-gray-500"
                  : "text-gray-400"
              }`}
            >
              OR
            </span>

            <div className="flex-1 h-px bg-gray-300"></div>

          </div>

          {/* Login */}

          <p
            className={`text-center ${
              theme === "light"
                ? "text-gray-600"
                : "text-gray-300"
            }`}
          >

            Already have an account?

            <Link
              to="/login"
              className="ml-2 text-blue-600 font-semibold hover:underline"
            >
              Login
            </Link>

          </p>

        </div>

      </div>

    </div>
  )
      
    function registerUser() {

    let valid = true;

    const newErrors = {
      fullName: "",
      username: "",
      email: "",
      password: "",
      confirmPassword: "",
    };

    // Full Name

    if (formData.fullName.trim() === "") {

      newErrors.fullName = "Full name is required.";

      valid = false;

    }

    // Username

    if (formData.username.trim() === "") {

      newErrors.username = "Username is required.";

      valid = false;

    }

    // Email

    if (formData.email.trim() === "") {

      newErrors.email = "Email is required.";

      valid = false;

    }
    else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {

      newErrors.email = "Enter a valid email.";

      valid = false;

    }

    // Password

    if (formData.password.length < 6) {

      newErrors.password =
        "Password must contain at least 6 characters.";

      valid = false;

    }

    // Confirm Password

    if (formData.confirmPassword === "") {

      newErrors.confirmPassword =
        "Please confirm your password.";

      valid = false;

    }
    else if (
      formData.password !== formData.confirmPassword
    ) {

      newErrors.confirmPassword =
        "Passwords do not match.";

      valid = false;

    }

    setErrors(newErrors);

    if (!valid) return;

    setLoading(true);

    setTimeout(() => {

      const existingUser = JSON.parse(
        localStorage.getItem("user")
      );

      // Prevent duplicate registration

      if (
        existingUser &&
        existingUser.email === formData.email
      ) {

        alert("An account with this email already exists.");

        setLoading(false);

        return;

      }

      const user = {
        fullName: formData.fullName,
        username: formData.username,
        email: formData.email,
        password: formData.password,
      };

      localStorage.setItem(
        "user",
        JSON.stringify(user)
      );

      localStorage.setItem(
        "isLoggedIn",
        "false"
      );

      alert("🎉 Account Created Successfully!");

      navigate("/login");

      setLoading(false);

    }, 1200);

  }

}

export default Signup;