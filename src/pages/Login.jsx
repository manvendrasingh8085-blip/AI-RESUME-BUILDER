import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";

import ThemeContext from "../context/ThemeContext";

import {
  FaUser,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaFileAlt,
} from "react-icons/fa";

function Login() {

  const { theme } = useContext(ThemeContext);

  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    remember: false,
  });

  const [errors, setErrors] = useState({
    email: "",
    password: "",
  });

  function handleChange(e) {

    const { name, value, checked, type } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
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

      {/* LEFT */}

      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-blue-700 via-indigo-700 to-purple-700 text-white justify-center items-center p-16">

        <div className="max-w-lg">

          <div className="flex items-center gap-4 mb-10">

            <div className="w-16 h-16 rounded-2xl bg-white flex justify-center items-center shadow-xl">

              <FaFileAlt className="text-blue-600 text-3xl"/>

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

            Build Your

            <br />

            Dream Resume

          </h1>

          <p className="mt-8 text-xl leading-9 text-blue-100">

            Create beautiful ATS-friendly resumes using AI,
            choose professional templates,
            improve ATS score,
            preview instantly,
            and download high-quality PDFs.

          </p>

          {/* Features */}

          <div className="space-y-5 mt-12">

            <div className="flex items-center gap-3">

              ✅ AI Resume Builder

            </div>

            <div className="flex items-center gap-3">

              ✅ ATS Friendly Templates

            </div>

            <div className="flex items-center gap-3">

              ✅ Live Resume Preview

            </div>

            <div className="flex items-center gap-3">

              ✅ One Click PDF Download

            </div>

          </div>

        </div>

      </div>

      {/* RIGHT */}

      <div className="flex-1 flex justify-center items-center px-6">

        <div
          className={`w-full max-w-md rounded-3xl shadow-2xl p-10 transition-all duration-500 ${
            theme === "light"
              ? "bg-white"
              : "bg-gray-900 border border-gray-700"
          }`}
        >

          <div className="text-center">

            <div className="w-20 h-20 rounded-full bg-blue-600 flex justify-center items-center mx-auto mb-6">

              <FaUser className="text-white text-3xl"/>

            </div>

            <h1
              className={`text-4xl font-bold ${
                theme === "light"
                  ? "text-gray-900"
                  : "text-white"
              }`}
            >

              Welcome Back 👋

            </h1>

            <p
              className={`mt-4 ${
                theme === "light"
                  ? "text-gray-500"
                  : "text-gray-400"
              }`}
            >

              Login to continue building your resume

            </p>

          </div>

          {/* Email Field Starts Here */}
                    {/* Email */}

          <div className="mt-10">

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

              <FaUser className="text-gray-400 mr-3" />

              <input
                type="email"
                name="email"
                placeholder="Enter your email"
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

          <div className="mt-7">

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
                placeholder="Enter your password"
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

                {showPassword ? (
                  <FaEyeSlash />
                ) : (
                  <FaEye />
                )}

              </button>

            </div>

            {errors.password && (

              <p className="text-red-500 text-sm mt-2">

                {errors.password}

              </p>

            )}

          </div>

          {/* Remember */}

          <div className="flex justify-between items-center mt-7">

            <label
              className={`flex items-center gap-2 cursor-pointer ${
                theme === "light"
                  ? "text-gray-700"
                  : "text-gray-300"
              }`}
            >

              <input
                type="checkbox"
                name="remember"
                checked={formData.remember}
                onChange={handleChange}
                className="w-4 h-4 accent-blue-600"
              />

              Remember Me

            </label>

            <Link
              to="/forgot-password"
              className="text-blue-600 hover:underline font-medium"
            >
              Forgot Password?
            </Link>

          </div>

          {/* Login Button */}

          <button
            onClick={loginUser}
            disabled={loading}
            className="w-full mt-8 py-4 rounded-xl bg-blue-600 hover:bg-blue-700 hover:scale-[1.02] text-white font-semibold text-lg shadow-lg transition-all duration-300 disabled:bg-gray-400 disabled:hover:scale-100"
          >

            {loading ? "Logging In..." : "Login"}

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

          {/* Register */}

          <p
            className={`text-center ${
              theme === "light"
                ? "text-gray-600"
                : "text-gray-300"
            }`}
          >

            Don't have an account?

            <Link
              to="/register"
              className="ml-2 text-blue-600 font-semibold hover:underline"
            >
              Create Account
            </Link>

          </p>

        </div>

      </div>

    </div>
  )

  function loginUser() {

    let valid = true;

    const newErrors = {
      email: "",
      password: "",
    };

    // Email Validation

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

    // Password Validation

    if (formData.password.trim() === "") {

      newErrors.password = "Password is required.";

      valid = false;

    }

    setErrors(newErrors);

    if (!valid) return;

    setLoading(true);

    setTimeout(() => {

      const storedUser = JSON.parse(
        localStorage.getItem("user")
      );

      if (
        storedUser &&
        storedUser.email === formData.email &&
        storedUser.password === formData.password
      ) {

        localStorage.setItem("isLoggedIn", "true");

        // Save Remember Me

        if (formData.remember) {

          localStorage.setItem(
            "rememberEmail",
            formData.email
          );

        } else {

          localStorage.removeItem("rememberEmail");

        }

        alert("Login Successful 🎉");

        navigate("/dashboard");

      } else {

        alert("Invalid Email or Password");

      }

      setLoading(false);

    }, 1200);

  }

  return null;
}

export default Login;