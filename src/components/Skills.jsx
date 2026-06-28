import { useState, useContext } from "react";
import ResumeContext from "../context/ResumeContext";
import ThemeContext from "../context/ThemeContext";
import { askAi } from "../api/gemini";

function Skills() {

  const { resumeData, setResumeData } = useContext(ResumeContext);
  const { theme } = useContext(ThemeContext);

  const skill = resumeData.skillForm;
  const skills = resumeData.skills;

  const [jobRole, setJobRole] = useState("");
  const [suggestedSkills, setSuggestedSkills] = useState([]);
  const [loading, setLoading] = useState(false);

  function handleChange(e) {

    setResumeData({
      ...resumeData,
      skillForm: e.target.value,
    });

  }

  async function generateAISkills() {

    if (jobRole.trim() === "") {
      alert("Please enter a Job Role.");
      return;
    }

    try {

      setLoading(true);

      const prompt = `
You are an ATS Resume Expert.

Suggest the top 10 technical skills for a ${jobRole}.

Rules:

- Only technical skills.
- No numbering.
- No explanation.
- Return comma separated values only.

Example:

React, JavaScript, TypeScript, Redux, Git
`;

      const response = await askAi(prompt);

      const aiSkills = response
        .split(",")
        .map((skill) => skill.trim())
        .filter((skill) => skill !== "");

      setSuggestedSkills(aiSkills);

    } catch (error) {

      console.log(error);

      alert("Failed to generate skills.");

    } finally {

      setLoading(false);

    }

  }

  function addSkill() {

    const newSkill = skill.trim();

    if (newSkill === "") {
      alert("Please enter a skill.");
      return;
    }

    const exists = skills.some(
      (item) =>
        item.toLowerCase() ===
        newSkill.toLowerCase()
    );

    if (exists) {
      alert("Skill already exists.");
      return;
    }

    setResumeData({

      ...resumeData,

      skills: [
        ...resumeData.skills,
        newSkill,
      ],

      skillForm: "",

    });

  }

  function addSuggestedSkill(skill) {

    const exists = resumeData.skills.some(
      (item) =>
        item.toLowerCase() ===
        skill.toLowerCase()
    );

    if (exists) return;

    setResumeData({

      ...resumeData,

      skills: [
        ...resumeData.skills,
        skill,
      ],

    });

  }

  function addAllSuggestedSkills() {

    const updatedSkills = [...resumeData.skills];

    suggestedSkills.forEach((skill) => {

      if (
        !updatedSkills.some(
          (item) =>
            item.toLowerCase() ===
            skill.toLowerCase()
        )
      ) {
        updatedSkills.push(skill);
      }

    });

    setResumeData({

      ...resumeData,

      skills: updatedSkills,

    });

  }

  function deleteSkill(index) {

    const updatedSkills =
      resumeData.skills.filter(
        (_, i) => i !== index
      );

    setResumeData({

      ...resumeData,

      skills: updatedSkills,

    });

  }
    return (

    <div
      className={`shadow-lg rounded-xl p-8 mt-8 ${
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
        Skills
      </h2>

      {/* AI Skill Generator */}

      <div
        className={`rounded-xl p-6 mb-8 ${
          theme === "light"
            ? "bg-blue-50"
            : "bg-gray-800"
        }`}
      >

        <h3
          className={`text-xl font-bold mb-4 ${
            theme === "light"
              ? "text-gray-900"
              : "text-white"
          }`}
        >
          ✨ AI Skill Generator
        </h3>

        <div className="flex flex-col md:flex-row gap-4">

          <input
            type="text"
            placeholder="Example: Frontend Developer"
            value={jobRole}
            onChange={(e) => setJobRole(e.target.value)}
            className={`flex-1 border rounded-lg p-3 outline-none focus:ring-2 focus:ring-purple-500 ${
              theme === "light"
                ? "bg-white border-gray-300 text-gray-800 placeholder-gray-400"
                : "bg-gray-900 border-gray-700 text-white placeholder-gray-500"
            }`}
          />

          <button
            onClick={generateAISkills}
            disabled={loading}
            className="bg-purple-600 hover:bg-purple-700 disabled:bg-gray-500 text-white px-6 rounded-lg transition"
          >
            {loading ? "Generating..." : "✨ Generate Skills"}
          </button>

        </div>

      </div>

      {/* Suggested Skills */}

      {suggestedSkills.length > 0 && (

        <div className="mb-10">

          <div className="flex justify-between items-center mb-5">

            <h3
              className={`text-2xl font-bold ${
                theme === "light"
                  ? "text-gray-900"
                  : "text-white"
              }`}
            >
              Suggested Skills
            </h3>

            <button
              onClick={addAllSuggestedSkills}
              className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg transition"
            >
              Add All
            </button>

          </div>

          <div className="flex flex-wrap gap-4">

            {suggestedSkills.map((item, index) => (

              <button
                key={index}
                onClick={() => addSuggestedSkill(item)}
                className={`px-5 py-2 rounded-full transition ${
                  theme === "light"
                    ? "bg-green-100 text-green-700 hover:bg-green-200"
                    : "bg-green-900 text-green-300 hover:bg-green-800"
                }`}
              >
                + {item}
              </button>

            ))}

          </div>

        </div>

      )}

      {/* Manual Skill Input */}

      <div className="flex gap-4">

        <input
          type="text"
          placeholder="Example: React"
          value={skill}
          onChange={handleChange}
          className={`flex-1 border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 ${
            theme === "light"
              ? "bg-white border-gray-300 text-gray-800 placeholder-gray-400"
              : "bg-gray-800 border-gray-700 text-white placeholder-gray-500"
          }`}
        />

        <button
          onClick={addSkill}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 rounded-lg transition"
        >
          Add
        </button>

      </div>

      {/* Added Skills */}

      <div className="mt-10">

        <h3
          className={`text-2xl font-bold mb-5 ${
            theme === "light"
              ? "text-gray-900"
              : "text-white"
          }`}
        >
          Added Skills
        </h3>
                {skills.length === 0 ? (

          <p
            className={
              theme === "light"
                ? "text-gray-500"
                : "text-gray-400"
            }
          >
            No skills added yet.
          </p>

        ) : (

          <div className="flex flex-wrap gap-4">

            {skills.map((item, index) => (

              <div
                key={index}
                className={`px-5 py-2 rounded-full flex items-center gap-3 shadow ${
                  theme === "light"
                    ? "bg-blue-100 text-blue-700"
                    : "bg-blue-900 text-blue-300"
                }`}
              >

                <span className="font-medium">
                  {item}
                </span>

                <button
                  onClick={() => deleteSkill(index)}
                  className="text-red-500 font-bold hover:text-red-400 transition"
                >
                  ✕
                </button>

              </div>

            ))}

          </div>

        )}

      </div>

    </div>

  );

}

export default Skills;