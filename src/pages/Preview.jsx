import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { useRef } from "react";
import html2canvas from "html2canvas-pro";
import jsPDF from "jspdf";

import { FaArrowLeft, FaDownload, FaFileAlt } from "react-icons/fa";

import ResumeContext from "../context/ResumeContext";
import ThemeContext from "../context/ThemeContext";

import ModernTemplate from "../templates/ModernTemplate";
import ProfessionalTemplate from "../templates/ProfessionalTemplate";
import MinimalTemplate from "../templates/MinimalTemplate";
import ClassicTemplate from "../templates/ClassicTemplate";
import DeveloperTemplate from "../templates/DeveloperTemplate";

function Preview() {
  const resumeRef = useRef(null);
  const { resumeData } = useContext(ResumeContext);
  const { theme } = useContext(ThemeContext);

  const navigate = useNavigate();

  function renderTemplate() {
    switch (resumeData.template) {
      case "professional":
        return <ProfessionalTemplate />;

      case "minimal":
        return <MinimalTemplate />;

      case "classic":
        return <ClassicTemplate />;

      case "developer":
        return <DeveloperTemplate />;

      case "modern":
      default:
        return <ModernTemplate />;
    }
  }

  async function downloadResume() {
    const canvas = await html2canvas(resumeRef.current, {
      scale: 3,
      useCORS: true,
      backgroundColor: "#ffffff",
    });

    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF({
      orientation: "portrait",
      unit: "mm",
      format: "a4",
    });

    const pdfWidth = pdf.internal.pageSize.getWidth();

    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);

    pdf.save("Resume.pdf");
  }

  return (
    <div
      className={`min-h-screen transition-all duration-500 ${
        theme === "light" ? "bg-gray-100" : "bg-gray-950"
      }`}
    >
      {/* Header */}

      <div
        className={`sticky top-0 z-50 border-b backdrop-blur-lg ${
          theme === "light"
            ? "bg-white/90 border-gray-200"
            : "bg-gray-900/90 border-gray-800"
        }`}
      >
        <div className="max-w-7xl mx-auto px-8 py-5 flex justify-between items-center">
          {/* Left */}

          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate(-1)}
              className="bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-xl transition"
            >
              <FaArrowLeft />
            </button>

            <div>
              <h1
                className={`text-3xl font-bold ${
                  theme === "light" ? "text-gray-900" : "text-white"
                }`}
              >
                Resume Preview
              </h1>

              <p
                className={
                  theme === "light" ? "text-gray-500" : "text-gray-400"
                }
              >
                {resumeData.template
                  ? resumeData.template.toUpperCase()
                  : "MODERN"}{" "}
                Template
              </p>
            </div>
          </div>

          {/* Right */}

          <button
            onClick={downloadResume}
            className="bg-green-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg"
          >
            Download Resume
          </button>
        </div>
      </div>

      {/* Resume */}

      <div className="py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <div
            className={`rounded-3xl shadow-2xl overflow-hidden ${
              theme === "light"
                ? "bg-white"
                : "bg-gray-900 border border-gray-700"
            }`}
          >
            <div
              className={`px-8 py-5 border-b flex items-center gap-3 ${
                theme === "light" ? "border-gray-200" : "border-gray-700"
              }`}
            >
              <FaFileAlt className="text-blue-600 text-2xl" />

              <h2
                className={`text-xl font-bold ${
                  theme === "light" ? "text-gray-800" : "text-white"
                }`}
              >
                Resume Document
              </h2>
            </div>

            <div
              ref={resumeRef}
              className="flex justify-center p-10 overflow-auto"
            >
              <div className="shadow-2xl bg-white w-[850px] min-h-[1100px]">
                {renderTemplate()}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Preview;
