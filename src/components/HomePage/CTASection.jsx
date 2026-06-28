import { Link } from "react-router-dom";
import { useContext } from "react";
import ThemeContext from "../../context/ThemeContext";

import {
  FaArrowRight,
  FaCheckCircle,
} from "react-icons/fa";

function CTASection() {
  const { theme } = useContext(ThemeContext);

  return (
    <section className="py-24 bg-gradient-to-r from-blue-700 via-indigo-700 to-purple-700">

      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        <div
          className={`rounded-3xl shadow-2xl p-10 lg:p-14 transition-all duration-500 ${
            theme === "light"
              ? "bg-white"
              : "bg-gray-900 border border-gray-700"
          }`}
        >

          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* Left */}

            <div>

              <span className="inline-block bg-blue-100 text-blue-700 px-5 py-2 rounded-full font-semibold">

                🚀 Get Started Today

              </span>

              <h2
                className={`mt-8 text-5xl lg:text-6xl font-bold leading-tight ${
                  theme === "light"
                    ? "text-gray-900"
                    : "text-white"
                }`}
              >
                Ready to Build Your Dream Resume?
              </h2>

              <p
                className={`mt-8 text-lg leading-9 ${
                  theme === "light"
                    ? "text-gray-600"
                    : "text-gray-300"
                }`}
              >
                Join thousands of students and professionals
                building ATS-friendly resumes with AI-powered
                suggestions, modern templates, live preview,
                ATS score checking and one-click PDF downloads.
              </p>

              {/* Features */}

              <div className="grid sm:grid-cols-2 gap-5 mt-10">

                {[
                  "AI Resume Builder",
                  "ATS Friendly",
                  "Modern Templates",
                  "PDF Download",
                ].map((item) => (

                  <div
                    key={item}
                    className="flex items-center gap-3"
                  >

                    <FaCheckCircle className="text-green-500 text-xl" />

                    <span
                      className={
                        theme === "light"
                          ? "text-gray-700"
                          : "text-gray-300"
                      }
                    >
                      {item}
                    </span>

                  </div>

                ))}

              </div>

            </div>

            {/* Right Card */}

            <div>

              <div className="rounded-3xl bg-gradient-to-br from-blue-600 to-purple-700 text-white p-10 shadow-2xl hover:scale-105 transition-all duration-300">

                <h3 className="text-4xl font-bold">

                  Start Free

                </h3>

                <p className="mt-4 text-blue-100 text-lg">

                  No Credit Card Required

                </p>

                <Link
                  to="/signup"
                  className="mt-10 inline-flex items-center justify-center gap-3 bg-white text-blue-700 px-8 py-4 rounded-xl font-bold text-lg hover:bg-gray-100 transition-all duration-300"
                >

                  Create Account

                  <FaArrowRight />

                </Link>

                <div className="mt-10 space-y-3 text-left">

                  <p className="text-blue-100">

                    ✔ Free Forever

                  </p>

                  <p className="text-blue-100">

                    ✔ Unlimited Resume Editing

                  </p>

                  <p className="text-blue-100">

                    ✔ ATS Friendly Templates

                  </p>

                  <p className="text-blue-100">

                    ✔ Instant PDF Download

                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default CTASection;