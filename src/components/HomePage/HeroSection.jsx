import { Link } from "react-router-dom";
import { useContext } from "react";

import ThemeContext from "../../context/ThemeContext";

import {
  FaArrowRight,
  FaCheckCircle,
} from "react-icons/fa";

function HeroSection() {

  const { theme } = useContext(ThemeContext);

  return (

    <section
      className={`pt-36 pb-28 transition-all duration-500 ${
        theme === "light"
          ? "bg-gradient-to-br from-blue-50 via-white to-indigo-100"
          : "bg-gradient-to-br from-slate-950 via-gray-900 to-slate-800"
      }`}
    >

      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT */}

          <div>

            <span className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-5 py-2 rounded-full font-semibold shadow">

              🚀 Trusted by 15,000+ Professionals

            </span>

            <h1
              className={`mt-8 text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight transition-all duration-300 ${
                theme === "light"
                  ? "text-gray-900"
                  : "text-white"
              }`}
            >

              Build

              <span className="text-blue-600">

                {" "}ATS-Friendly{" "}

              </span>

              Resumes

              <br />

              In Minutes

            </h1>

            <p
              className={`mt-8 text-lg md:text-xl leading-9 max-w-xl transition-all duration-300 ${
                theme === "light"
                  ? "text-gray-600"
                  : "text-gray-300"
              }`}
            >

              Create beautiful professional resumes using AI,
              choose modern templates, preview in real-time,
              improve ATS score and download PDF instantly.

            </p>

            {/* Buttons */}

            <div className="flex flex-wrap gap-5 mt-12">

              <Link
                to="/register"
                className="flex items-center gap-3 bg-blue-600 hover:bg-blue-700 hover:scale-105 text-white px-8 py-4 rounded-xl text-lg font-semibold shadow-xl transition-all duration-300"
              >

                Get Started

                <FaArrowRight />

              </Link>

              <Link
                to="/login"
                className={`px-8 py-4 rounded-xl text-lg font-semibold border-2 transition-all duration-300 ${
                  theme === "light"
                    ? "border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white"
                    : "border-white text-white hover:bg-white hover:text-gray-900"
                }`}
              >

                Login

              </Link>

            </div>

            {/* Features */}

            <div className="grid grid-cols-2 gap-6 mt-16">

              <div className="flex items-center gap-3">

                <FaCheckCircle className="text-green-500 text-xl"/>

                <span
                  className={
                    theme === "light"
                      ? "text-gray-700"
                      : "text-gray-300"
                  }
                >

                  ATS Friendly

                </span>

              </div>

              <div className="flex items-center gap-3">

                <FaCheckCircle className="text-green-500 text-xl"/>

                <span
                  className={
                    theme === "light"
                      ? "text-gray-700"
                      : "text-gray-300"
                  }
                >

                  AI Suggestions

                </span>

              </div>

              <div className="flex items-center gap-3">

                <FaCheckCircle className="text-green-500 text-xl"/>

                <span
                  className={
                    theme === "light"
                      ? "text-gray-700"
                      : "text-gray-300"
                  }
                >

                  Live Preview

                </span>

              </div>

              <div className="flex items-center gap-3">

                <FaCheckCircle className="text-green-500 text-xl"/>

                <span
                  className={
                    theme === "light"
                      ? "text-gray-700"
                      : "text-gray-300"
                  }
                >

                  PDF Download

                </span>

              </div>

            </div>

          </div>

          {/* RIGHT */}

          <div className="relative">

            {/* Background Blur */}

            <div className="absolute inset-0 bg-blue-500 opacity-20 blur-[120px] rounded-full"></div>
                        {/* Resume Card */}

            <div
              className={`relative rounded-3xl p-8 shadow-2xl backdrop-blur-md hover:scale-105 transition-all duration-500 border ${
                theme === "light"
                  ? "bg-white border-gray-200"
                  : "bg-gray-800 border-gray-700"
              }`}
            >

              {/* Header */}

              <div className="flex items-center gap-4 mb-8">

                <div className="w-16 h-16 rounded-full bg-blue-600 flex items-center justify-center text-white text-2xl font-bold">

                  M

                </div>

                <div>

                  <h2
                    className={`text-2xl font-bold ${
                      theme === "light"
                        ? "text-gray-800"
                        : "text-white"
                    }`}
                  >
                    Manvendra Singh
                  </h2>

                  <p
                    className={
                      theme === "light"
                        ? "text-gray-500"
                        : "text-gray-300"
                    }
                  >
                    Frontend Developer
                  </p>

                </div>

              </div>

              {/* Resume Content */}

              <div className="space-y-4">

                <div className="h-4 rounded-full bg-blue-200 w-full"></div>

                <div className="h-4 rounded-full bg-gray-300 w-4/5"></div>

                <div className="h-4 rounded-full bg-gray-300 w-5/6"></div>

                <div className="h-4 rounded-full bg-blue-200 w-full"></div>

                <div className="h-4 rounded-full bg-gray-300 w-3/4"></div>

                <div className="h-4 rounded-full bg-gray-300 w-2/3"></div>

                <div className="h-4 rounded-full bg-blue-200 w-5/6"></div>

                <div className="h-4 rounded-full bg-gray-300 w-full"></div>

              </div>

            </div>

            {/* ATS Score Card */}

            <div
              className={`absolute -left-10 top-16 rounded-2xl shadow-2xl p-6 w-52 hover:scale-105 transition-all duration-300 ${
                theme === "light"
                  ? "bg-white"
                  : "bg-gray-800 border border-gray-700"
              }`}
            >

              <h3
                className={`text-lg font-bold ${
                  theme === "light"
                    ? "text-gray-800"
                    : "text-white"
                }`}
              >
                ATS Score
              </h3>

              <h1 className="text-5xl font-bold text-green-600 mt-3">

                96%

              </h1>

              <div className="w-full h-3 bg-gray-200 rounded-full mt-5">

                <div className="w-[96%] h-3 bg-green-500 rounded-full"></div>

              </div>

              <p className="text-green-600 mt-3 font-medium">

                Excellent Resume

              </p>

            </div>

            {/* PDF Card */}

            <div
              className={`absolute -right-8 bottom-10 rounded-2xl shadow-2xl p-6 w-52 hover:scale-105 transition-all duration-300 ${
                theme === "light"
                  ? "bg-white"
                  : "bg-gray-800 border border-gray-700"
              }`}
            >

              <h3
                className={`text-lg font-bold ${
                  theme === "light"
                    ? "text-gray-800"
                    : "text-white"
                }`}
              >
                Export
              </h3>

              <p
                className={`mt-2 ${
                  theme === "light"
                    ? "text-gray-500"
                    : "text-gray-300"
                }`}
              >
                Download Resume as PDF
              </p>

              <button className="mt-5 w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition">

                Download PDF

              </button>

            </div>

          </div>

        </div>

      </div>

    </section>

  );

}

export default HeroSection;