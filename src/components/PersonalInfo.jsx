import { useContext, useState } from "react";
import ResumeContext from "../context/ResumeContext";
import ThemeContext from "../context/ThemeContext";
import { askAi } from "../api/gemini";

function PersonalInfo() {
  const [loading, setLoading] = useState(false);

  async function generateAISummary() {
    try {
      setLoading(true);

      const education = resumeData.education
        .map((edu) => `${edu.degree} in ${edu.branch} from ${edu.college}`)
        .join(", ");

      const experience = resumeData.experience
        .map((exp) => `${exp.role} at ${exp.company} (${exp.duration})`)
        .join(", ");

      const projects = resumeData.projects
        .map((project) => project.title)
        .join(", ");

      const skills = resumeData.skills.join(", ");

      const prompt = `
Generate a professional ATS-friendly resume summary.

Candidate Name:
${resumeData.personal.fullName}

Skills:
${skills}

Experience:
${experience}

Education:
${education}

Projects:
${projects}

Requirements:
- Keep it under 80 words.
- Use professional language.
- Make it ATS friendly.
- Do not use bullet points.
- Write only the summary.
`;

      const summary = await askAi(prompt);

      setResumeData({
        ...resumeData,
        personal: {
          ...resumeData.personal,
          summary: summary,
        },
      });
    } catch (error) {
      console.error(error);
      alert("Failed to generate AI summary.");
    } finally {
      setLoading(false);
    }
  }

  const { resumeData, setResumeData } = useContext(ResumeContext);

  const { theme } = useContext(ThemeContext);

  function handleChange(e) {
    const { name, value } = e.target;

    setResumeData({
      ...resumeData,
      personal: {
        ...resumeData.personal,
        [name]: value,
      },
    });
  }

  function savePersonalInfo() {
    if (
      resumeData.personal.fullName.trim() === "" ||
      resumeData.personal.email.trim() === "" ||
      resumeData.personal.phone.trim() === ""
    ) {
      alert("Please fill all required fields.");

      return;
    }

    localStorage.setItem("resumeData", JSON.stringify(resumeData));

    alert("Personal Information Saved Successfully!");
  }

  return (
    <div
      className={`shadow-lg rounded-xl p-8 mt-8 ${
        theme === "light" ? "bg-white" : "bg-gray-900 border border-gray-700"
      }`}
    >
      <h2
        className={`text-3xl font-bold mb-8 ${
          theme === "light" ? "text-gray-900" : "text-white"
        }`}
      >
        Personal Information
      </h2>

      {/* Full Name */}

      <div className="mb-5">
        <label
          className={`block font-semibold mb-2 ${
            theme === "light" ? "text-gray-800" : "text-gray-200"
          }`}
        >
          Full Name *
        </label>

        <input
          type="text"
          name="fullName"
          value={resumeData.personal.fullName}
          onChange={handleChange}
          placeholder="John Doe"
          className={`w-full border rounded-lg p-3 outline-none ${
            theme === "light"
              ? "bg-white border-gray-300 text-gray-800"
              : "bg-gray-800 border-gray-700 text-white placeholder-gray-400"
          }`}
        />
      </div>

      {/* Email */}

      <div className="mb-5">
        <label
          className={`block font-semibold mb-2 ${
            theme === "light" ? "text-gray-800" : "text-gray-200"
          }`}
        >
          Email *
        </label>

        <input
          type="email"
          name="email"
          value={resumeData.personal.email}
          onChange={handleChange}
          placeholder="john@gmail.com"
          className={`w-full border rounded-lg p-3 outline-none ${
            theme === "light"
              ? "bg-white border-gray-300 text-gray-800"
              : "bg-gray-800 border-gray-700 text-white placeholder-gray-400"
          }`}
        />
      </div>

      {/* Phone */}

      <div className="mb-5">
        <label
          className={`block font-semibold mb-2 ${
            theme === "light" ? "text-gray-800" : "text-gray-200"
          }`}
        >
          Phone Number *
        </label>

        <input
          type="text"
          name="phone"
          value={resumeData.personal.phone}
          onChange={handleChange}
          placeholder="+91 9876543210"
          className={`w-full border rounded-lg p-3 outline-none ${
            theme === "light"
              ? "bg-white border-gray-300 text-gray-800"
              : "bg-gray-800 border-gray-700 text-white placeholder-gray-400"
          }`}
        />
      </div>

      {/* Address */}

      <div className="mb-5">
        <label
          className={`block font-semibold mb-2 ${
            theme === "light" ? "text-gray-800" : "text-gray-200"
          }`}
        >
          Address
        </label>

        <input
          type="text"
          name="address"
          value={resumeData.personal.address}
          onChange={handleChange}
          placeholder="City, State"
          className={`w-full border rounded-lg p-3 outline-none ${
            theme === "light"
              ? "bg-white border-gray-300 text-gray-800"
              : "bg-gray-800 border-gray-700 text-white placeholder-gray-400"
          }`}
        />
      </div>

      {/* LinkedIn */}

      <div className="mb-5">
        <label
          className={`block font-semibold mb-2 ${
            theme === "light" ? "text-gray-800" : "text-gray-200"
          }`}
        >
          LinkedIn
        </label>

        <input
          type="url"
          name="linkedin"
          value={resumeData.personal.linkedin}
          onChange={handleChange}
          placeholder="https://linkedin.com/in/username"
          className={`w-full border rounded-lg p-3 outline-none ${
            theme === "light"
              ? "bg-white border-gray-300 text-gray-800"
              : "bg-gray-800 border-gray-700 text-white placeholder-gray-400"
          }`}
        />
      </div>

      {/* GitHub */}

      <div className="mb-5">
        <label
          className={`block font-semibold mb-2 ${
            theme === "light" ? "text-gray-800" : "text-gray-200"
          }`}
        >
          GitHub
        </label>

        <input
          type="url"
          name="github"
          value={resumeData.personal.github}
          onChange={handleChange}
          placeholder="https://github.com/username"
          className={`w-full border rounded-lg p-3 outline-none ${
            theme === "light"
              ? "bg-white border-gray-300 text-gray-800"
              : "bg-gray-800 border-gray-700 text-white placeholder-gray-400"
          }`}
        />
      </div>
      {/* Portfolio */}

      <div className="mb-5">
        <label
          className={`block font-semibold mb-2 ${
            theme === "light" ? "text-gray-800" : "text-gray-200"
          }`}
        >
          Portfolio
        </label>

        <input
          type="url"
          name="portfolio"
          value={resumeData.personal.portfolio}
          onChange={handleChange}
          placeholder="https://yourportfolio.com"
          className={`w-full border rounded-lg p-3 outline-none ${
            theme === "light"
              ? "bg-white border-gray-300 text-gray-800"
              : "bg-gray-800 border-gray-700 text-white placeholder-gray-400"
          }`}
        />
      </div>

      {/* Summary */}

      <div className="mb-5">
        <label
          className={`block font-semibold mb-2 ${
            theme === "light" ? "text-gray-800" : "text-gray-200"
          }`}
        >
          Professional Summary
        </label>

        <textarea
          rows="5"
          name="summary"
          value={resumeData.personal.summary}
          onChange={handleChange}
          placeholder="Write a short professional summary..."
          className={`w-full border rounded-lg p-3 outline-none ${
            theme === "light"
              ? "bg-white border-gray-300 text-gray-800"
              : "bg-gray-800 border-gray-700 text-white placeholder-gray-400"
          }`}
        />
      </div>

      <div className="flex gap-4 mt-4">
        <button
          type="button"
          onClick={generateAISummary}
          disabled={loading}
          className="bg-purple-600 hover:bg-purple-700 disabled:bg-gray-500 text-white px-6 py-3 rounded-lg transition"
        >
          {loading ? "Generating..." : "✨ Generate AI Summary"}
        </button>
      </div>

      <br />
      <br />

      {/* Save Button */}

      <button
        onClick={savePersonalInfo}
        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition"
      >
        Save Personal Information
      </button>
    </div>
  );
}

export default PersonalInfo;
