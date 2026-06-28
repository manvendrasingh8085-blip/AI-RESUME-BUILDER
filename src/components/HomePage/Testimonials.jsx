import { useContext } from "react";
import ThemeContext from "../../context/ThemeContext";

import {
  FaStar,
  FaQuoteLeft,
  FaUserCircle,
} from "react-icons/fa";

function Testimonials() {
  const { theme } = useContext(ThemeContext);

  const testimonials = [
    {
      name: "Rahul Sharma",
      role: "Software Engineer",
      company: "Infosys",
      review:
        "This AI Resume Builder helped me create a professional ATS-friendly resume. I received interview calls within a week!",
    },
    {
      name: "Priya Singh",
      role: "UI/UX Designer",
      company: "TCS",
      review:
        "The templates are beautiful, easy to customize, and the ATS checker gave me useful suggestions to improve my resume.",
    },
    {
      name: "Amit Verma",
      role: "Frontend Developer",
      company: "Accenture",
      review:
        "The live preview and PDF export are amazing. It feels like using a premium resume builder.",
    },
  ];

  return (
    <section
      id="testimonials"
      className={`py-24 transition-all duration-500 ${
        theme === "light"
          ? "bg-gray-50"
          : "bg-gray-900"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Heading */}

        <div className="text-center">

          <h2
            className={`text-5xl lg:text-6xl font-bold ${
              theme === "light"
                ? "text-gray-900"
                : "text-white"
            }`}
          >
            What Our Users Say
          </h2>

          <p
            className={`mt-6 text-xl max-w-3xl mx-auto leading-9 ${
              theme === "light"
                ? "text-gray-600"
                : "text-gray-300"
            }`}
          >
            Thousands of students and professionals trust AI Resume Builder
            to create resumes that stand out.
          </p>

        </div>

        {/* Cards */}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-20">

          {testimonials.map((item, index) => (

            <div
              key={index}
              className={`rounded-3xl p-8 shadow-xl border hover:shadow-2xl hover:-translate-y-3 hover:scale-105 transition-all duration-300 ${
                theme === "light"
                  ? "bg-white border-gray-200"
                  : "bg-gray-800 border-gray-700"
              }`}
            >

              {/* Quote */}

              <FaQuoteLeft className="text-4xl text-blue-600 mb-6" />

              {/* Stars */}

              <div className="flex gap-1 text-yellow-400 text-lg mb-6">

                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />

              </div>

              {/* Review */}

              <p
                className={`leading-8 italic ${
                  theme === "light"
                    ? "text-gray-600"
                    : "text-gray-300"
                }`}
              >
                "{item.review}"
              </p>

              {/* User */}

              <div className="flex items-center gap-4 mt-10">

                <div className="w-16 h-16 rounded-full bg-blue-600 flex items-center justify-center">

                  <FaUserCircle className="text-white text-4xl" />

                </div>

                <div>

                  <h3
                    className={`text-xl font-bold ${
                      theme === "light"
                        ? "text-gray-900"
                        : "text-white"
                    }`}
                  >
                    {item.name}
                  </h3>

                  <p
                    className={
                      theme === "light"
                        ? "text-gray-500"
                        : "text-gray-400"
                    }
                  >
                    {item.role}
                  </p>

                  <p className="text-blue-600 font-semibold mt-1">
                    {item.company}
                  </p>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default Testimonials;