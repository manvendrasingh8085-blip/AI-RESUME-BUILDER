import { useState, useContext, useRef } from "react";
import { useNavigate } from "react-router-dom";

import html2canvas from "html2canvas-pro";
import jsPDF from "jspdf";

import {
  FaChartLine,
  FaCheckCircle,
  FaExclamationTriangle,
  FaDownload,
  FaArrowLeft,
  FaRobot,
} from "react-icons/fa";

import ResumeContext from "../context/ResumeContext";
import ThemeContext from "../context/ThemeContext";
import { askAi } from "../api/gemini";

function ATSChecker() {

  const navigate = useNavigate();

  const reportRef = useRef(null);

  const { resumeData } = useContext(ResumeContext);

  const { theme } = useContext(ThemeContext);

  // ============================
  // AI States
  // ============================

  const [jobRole, setJobRole] = useState("");

  const [loading, setLoading] = useState(false);

  const [aiAnalysis, setAIAnalysis] = useState("");

  // ============================
  // Rule Based ATS
  // ============================

  let score = 0;

  const suggestions = [];

  if (resumeData.personal.fullName) {
    score += 10;
  } else {
    suggestions.push("Add your Full Name.");
  }

  if (resumeData.personal.email) {
    score += 10;
  } else {
    suggestions.push("Add your Email.");
  }

  if (resumeData.personal.phone) {
    score += 10;
  } else {
    suggestions.push("Add your Phone Number.");
  }

  if (resumeData.personal.summary) {
    score += 10;
  } else {
    suggestions.push("Write a Professional Summary.");
  }

  if (resumeData.education.length > 0) {
    score += 10;
  } else {
    suggestions.push("Add Education.");
  }

  if (resumeData.experience.length > 0) {
    score += 15;
  } else {
    suggestions.push("Add Work Experience.");
  }

  if (resumeData.skills.length >= 5) {
    score += 15;
  } else {
    suggestions.push("Add at least 5 technical skills.");
  }

  if (resumeData.projects.length > 0) {
    score += 10;
  } else {
    suggestions.push("Add at least one project.");
  }

  if (resumeData.certificates.length > 0) {
    score += 5;
  }

  if (resumeData.languages.length > 0) {
    score += 3;
  }

  if (resumeData.interests.length > 0) {
    score += 2;
  }

  if (score > 100) {
    score = 100;
  }

  // ============================
  // AI Resume Analysis
  // ============================

  async function analyzeWithAI() {

    if (jobRole.trim() === "") {
      alert("Please enter the Job Role.");
      return;
    }

    try {

      setLoading(true);

      const prompt = `
You are an ATS Resume Expert.

Job Role:
${jobRole}

Resume Details

Name:
${resumeData.personal.fullName}

Summary:
${resumeData.personal.summary}

Skills:
${resumeData.skills.join(", ")}

Education:
${resumeData.education
  .map(
    (item) =>
      `${item.degree} in ${item.branch}`
  )
  .join(", ")}

Experience:
${resumeData.experience
  .map(
    (item) =>
      `${item.role} at ${item.company}`
  )
  .join(", ")}

Projects:
${resumeData.projects
  .map((item) => item.title)
  .join(", ")}

Certificates:
${resumeData.certificates
  .map((item) => item.name)
  .join(", ")}

Languages:
${resumeData.languages
  .map((item) => item.language)
  .join(", ")}

Analyze this resume.

Return exactly in this format:

ATS Match Score:

Strengths:

Missing Skills:

Weaknesses:

Suggestions:

Overall Rating:
`;

      const result = await askAi(prompt);

      setAIAnalysis(result);

    } catch (error) {

      console.log(error);

      alert("AI analysis failed.");

    } finally {

      setLoading(false);

    }

  }

  // ============================
  // Export PDF
  // ============================

  async function exportReport() {

    const canvas = await html2canvas(
      reportRef.current,
      {
        scale: 2,
      }
    );

    const img = canvas.toDataURL("image/png");

    const pdf = new jsPDF(
      "p",
      "mm",
      "a4"
    );

    const pageWidth =
      pdf.internal.pageSize.getWidth();

    const pageHeight =
      (canvas.height * pageWidth) /
      canvas.width;

    pdf.addImage(
      img,
      "PNG",
      0,
      0,
      pageWidth,
      pageHeight
    );

    pdf.save("ATS_Report.pdf");

  }

  return (

    <div
      className={
        theme === "light"
          ? "min-h-screen bg-gray-100"
          : "min-h-screen bg-gray-950"
      }
    >

      <div ref={reportRef}>
                {/* Header */}

        <div
          className={`sticky top-0 z-50 shadow-lg ${
            theme === "light"
              ? "bg-white"
              : "bg-gray-900 border-b border-gray-700"
          }`}
        >
          <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-5">

            <div className="flex items-center gap-5">

              <button
                onClick={() => navigate(-1)}
                className="bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-xl transition"
              >
                <FaArrowLeft />
              </button>

              <div>

                <h1
                  className={`text-3xl font-bold ${
                    theme === "light"
                      ? "text-gray-900"
                      : "text-white"
                  }`}
                >
                  AI ATS Resume Checker
                </h1>

                <p
                  className={
                    theme === "light"
                      ? "text-gray-500"
                      : "text-gray-400"
                  }
                >
                  Analyze your resume using AI and ATS rules.
                </p>

              </div>

            </div>

            <button
              onClick={exportReport}
              className="flex items-center gap-3 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl transition"
            >

              <FaDownload />

              Export Report

            </button>

          </div>

        </div>

        {/* Main Container */}

        <div className="max-w-7xl mx-auto px-8 py-10">

          {/* AI Checker */}

          <div
            className={`rounded-3xl shadow-xl p-8 mb-10 ${
              theme === "light"
                ? "bg-white"
                : "bg-gray-900 border border-gray-700"
            }`}
          >

            <div className="flex items-center gap-4 mb-8">

              <FaRobot className="text-5xl text-purple-600" />

              <div>

                <h2
                  className={`text-3xl font-bold ${
                    theme === "light"
                      ? "text-gray-900"
                      : "text-white"
                  }`}
                >
                  AI Resume Analysis
                </h2>

                <p
                  className={
                    theme === "light"
                      ? "text-gray-500"
                      : "text-gray-400"
                  }
                >
                  Compare your resume with your target job role.
                </p>

              </div>

            </div>

            <div className="flex flex-col md:flex-row gap-5">

              <input
                type="text"
                placeholder="Example: Frontend Developer"
                value={jobRole}
                onChange={(e) =>
                  setJobRole(e.target.value)
                }
                className={`flex-1 rounded-xl border p-4 outline-none focus:ring-2 focus:ring-purple-500 ${
                  theme === "light"
                    ? "bg-white border-gray-300 text-gray-900"
                    : "bg-gray-800 border-gray-700 text-white"
                }`}
              />

              <button
                onClick={analyzeWithAI}
                disabled={loading}
                className="bg-purple-600 hover:bg-purple-700 text-white px-8 rounded-xl transition disabled:bg-gray-500"
              >
                {loading
                  ? "Analyzing..."
                  : "Analyze Resume"}
              </button>

            </div>

          </div>

          {/* ATS Score Card */}

          <div
            className={`rounded-3xl shadow-xl p-10 ${
              theme === "light"
                ? "bg-white"
                : "bg-gray-900 border border-gray-700"
            }`}
          >

            <div className="flex flex-col lg:flex-row justify-between items-center gap-10">

              <div>

                <div className="flex items-center gap-4">

                  <FaChartLine className="text-5xl text-blue-600" />

                  <div>

                    <h2
                      className={`text-4xl font-bold ${
                        theme === "light"
                          ? "text-gray-900"
                          : "text-white"
                      }`}
                    >
                      ATS Score
                    </h2>

                    <p
                      className={
                        theme === "light"
                          ? "text-gray-500"
                          : "text-gray-400"
                      }
                    >
                      Rule-based Resume Analysis
                    </p>

                  </div>

                </div>

              </div>

              <div className="text-center">

                <h1
                  className={`text-7xl font-bold ${
                    score >= 80
                      ? "text-green-600"
                      : score >= 60
                      ? "text-yellow-500"
                      : "text-red-600"
                  }`}
                >
                  {score}%
                </h1>

                <p
                  className={
                    theme === "light"
                      ? "text-gray-500 mt-3"
                      : "text-gray-400 mt-3"
                  }
                >
                  Resume Score
                </p>

              </div>

            </div>

            {/* Progress Bar */}

            <div className="mt-10">

              <div
                className={`h-5 rounded-full overflow-hidden ${
                  theme === "light"
                    ? "bg-gray-200"
                    : "bg-gray-700"
                }`}
              >

                <div
                  className={`h-full transition-all duration-700 ${
                    score >= 80
                      ? "bg-green-500"
                      : score >= 60
                      ? "bg-yellow-500"
                      : "bg-red-500"
                  }`}
                  style={{
                    width: `${score}%`,
                  }}
                ></div>

              </div>

            </div>

            {/* Statistics */}

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">

              {[
                {
                  title: "Education",
                  value: resumeData.education.length,
                  color: "text-blue-600",
                },
                {
                  title: "Experience",
                  value: resumeData.experience.length,
                  color: "text-green-600",
                },
                {
                  title: "Projects",
                  value: resumeData.projects.length,
                  color: "text-purple-600",
                },
                {
                  title: "Skills",
                  value: resumeData.skills.length,
                  color: "text-red-500",
                },
              ].map((item, index) => (

                <div
                  key={index}
                  className={`rounded-2xl shadow-lg p-6 text-center ${
                    theme === "light"
                      ? "bg-gray-50"
                      : "bg-gray-800"
                  }`}
                >

                  <h2
                    className={`text-5xl font-bold ${item.color}`}
                  >
                    {item.value}
                  </h2>

                  <p
                    className={`mt-3 ${
                      theme === "light"
                        ? "text-gray-600"
                        : "text-gray-300"
                    }`}
                  >
                    {item.title}
                  </p>

                </div>

              ))}

            </div>

          </div>
                    {/* Passed Checks & Suggestions */}

          <div className="grid lg:grid-cols-2 gap-8 mt-10">

            {/* Passed Checks */}

            <div
              className={`rounded-3xl shadow-xl p-8 ${
                theme === "light"
                  ? "bg-green-50"
                  : "bg-gray-900 border border-gray-700"
              }`}
            >

              <h2 className="text-2xl font-bold text-green-600 mb-6">
                ✅ Passed Checks
              </h2>

              <div className="space-y-4">

                {resumeData.personal.fullName && (
                  <div className="flex items-center gap-3 text-green-600">
                    <FaCheckCircle />
                    Full Name Added
                  </div>
                )}

                {resumeData.personal.email && (
                  <div className="flex items-center gap-3 text-green-600">
                    <FaCheckCircle />
                    Email Added
                  </div>
                )}

                {resumeData.personal.phone && (
                  <div className="flex items-center gap-3 text-green-600">
                    <FaCheckCircle />
                    Phone Number Added
                  </div>
                )}

                {resumeData.personal.summary && (
                  <div className="flex items-center gap-3 text-green-600">
                    <FaCheckCircle />
                    Professional Summary Added
                  </div>
                )}

                {resumeData.education.length > 0 && (
                  <div className="flex items-center gap-3 text-green-600">
                    <FaCheckCircle />
                    Education Added
                  </div>
                )}

                {resumeData.experience.length > 0 && (
                  <div className="flex items-center gap-3 text-green-600">
                    <FaCheckCircle />
                    Experience Added
                  </div>
                )}

                {resumeData.projects.length > 0 && (
                  <div className="flex items-center gap-3 text-green-600">
                    <FaCheckCircle />
                    Projects Added
                  </div>
                )}

                {resumeData.skills.length >= 5 && (
                  <div className="flex items-center gap-3 text-green-600">
                    <FaCheckCircle />
                    5+ Skills Added
                  </div>
                )}

                {resumeData.certificates.length > 0 && (
                  <div className="flex items-center gap-3 text-green-600">
                    <FaCheckCircle />
                    Certificates Added
                  </div>
                )}

                {resumeData.languages.length > 0 && (
                  <div className="flex items-center gap-3 text-green-600">
                    <FaCheckCircle />
                    Languages Added
                  </div>
                )}

              </div>

            </div>

            {/* Suggestions */}

            <div
              className={`rounded-3xl shadow-xl p-8 ${
                theme === "light"
                  ? "bg-yellow-50"
                  : "bg-gray-900 border border-gray-700"
              }`}
            >

              <h2 className="text-2xl font-bold text-yellow-500 mb-6">
                ⚠ Suggestions
              </h2>

              {suggestions.length === 0 ? (

                <div className="text-green-600 text-xl font-semibold">
                  🎉 Excellent! Your resume is ATS Friendly.
                </div>

              ) : (

                <div className="space-y-4">

                  {suggestions.map((item, index) => (

                    <div
                      key={index}
                      className="flex items-center gap-3 text-yellow-600"
                    >
                      <FaExclamationTriangle />
                      {item}
                    </div>

                  ))}

                </div>

              )}

            </div>

          </div>

          {/* AI Analysis */}

          {aiAnalysis && (

            <div
              className={`mt-10 rounded-3xl shadow-xl p-8 ${
                theme === "light"
                  ? "bg-white"
                  : "bg-gray-900 border border-gray-700"
              }`}
            >

              <div className="flex items-center gap-4 mb-8">

                <FaRobot className="text-5xl text-purple-600" />

                <div>

                  <h2
                    className={`text-3xl font-bold ${
                      theme === "light"
                        ? "text-gray-900"
                        : "text-white"
                    }`}
                  >
                    AI Resume Analysis
                  </h2>

                  <p
                    className={
                      theme === "light"
                        ? "text-gray-500"
                        : "text-gray-400"
                    }
                  >
                    AI-powered ATS feedback
                  </p>

                </div>

              </div>

              <div
                className={`rounded-xl p-6 whitespace-pre-wrap leading-8 ${
                  theme === "light"
                    ? "bg-gray-50 text-gray-700"
                    : "bg-gray-800 text-gray-200"
                }`}
              >
                {aiAnalysis}
              </div>

            </div>

          )}
                    {/* Overall Resume Rating */}

          <div
            className={`mt-10 rounded-3xl shadow-xl p-8 ${
              theme === "light"
                ? "bg-white"
                : "bg-gray-900 border border-gray-700"
            }`}
          >

            <h2
              className={`text-3xl font-bold mb-8 ${
                theme === "light"
                  ? "text-gray-900"
                  : "text-white"
              }`}
            >
              Overall Resume Rating
            </h2>

            <div className="grid lg:grid-cols-2 gap-10">

              <div>

                <h2
                  className={`text-6xl font-bold ${
                    score >= 90
                      ? "text-green-600"
                      : score >= 75
                      ? "text-blue-600"
                      : score >= 60
                      ? "text-yellow-500"
                      : "text-red-500"
                  }`}
                >
                  {score >= 90
                    ? "Excellent"
                    : score >= 75
                    ? "Very Good"
                    : score >= 60
                    ? "Good"
                    : "Needs Improvement"}
                </h2>

                <p
                  className={`mt-6 leading-8 ${
                    theme === "light"
                      ? "text-gray-600"
                      : "text-gray-300"
                  }`}
                >
                  {score >= 90 &&
                    "Your resume is highly optimized for ATS systems and is ready for most job applications."}

                  {score >= 75 &&
                    score < 90 &&
                    "Your resume is strong. Small improvements can significantly increase your chances."}

                  {score >= 60 &&
                    score < 75 &&
                    "Your resume has a solid foundation, but important sections still need improvement."}

                  {score < 60 &&
                    "Your resume is missing important sections. Complete all major sections before applying."}

                </p>

              </div>

              <div
                className={`rounded-2xl p-6 ${
                  theme === "light"
                    ? "bg-blue-50"
                    : "bg-gray-800"
                }`}
              >

                <h3
                  className={`text-2xl font-bold mb-5 ${
                    theme === "light"
                      ? "text-gray-900"
                      : "text-white"
                  }`}
                >
                  Resume Improvement Tips
                </h3>

                <ul
                  className={`space-y-4 ${
                    theme === "light"
                      ? "text-gray-700"
                      : "text-gray-300"
                  }`}
                >

                  <li>✔ Use ATS-friendly keywords.</li>

                  <li>✔ Add measurable achievements.</li>

                  <li>✔ Mention technologies clearly.</li>

                  <li>✔ Keep formatting clean.</li>

                  <li>✔ Use action verbs.</li>

                  <li>✔ Add GitHub & LinkedIn links.</li>

                  <li>✔ Include relevant projects.</li>

                  <li>✔ Proofread for spelling mistakes.</li>

                </ul>

              </div>

            </div>

          </div>

          {/* Footer */}

          <div
            className={`mt-10 rounded-3xl text-center p-8 ${
              theme === "light"
                ? "bg-gray-50"
                : "bg-gray-900 border border-gray-700"
            }`}
          >

            <h2
              className={`text-3xl font-bold ${
                theme === "light"
                  ? "text-gray-900"
                  : "text-white"
              }`}
            >
              🚀 Keep Improving Your Resume
            </h2>

            <p
              className={`mt-5 max-w-4xl mx-auto leading-8 ${
                theme === "light"
                  ? "text-gray-600"
                  : "text-gray-400"
              }`}
            >
              A higher ATS score increases the chances of your resume
              getting shortlisted. Keep updating your resume with
              projects, certifications, internships, achievements,
              technical skills, and professional experience to improve
              your profile.
            </p>

          </div>

        </div>

      </div>

    </div>

  );

}

export default ATSChecker;