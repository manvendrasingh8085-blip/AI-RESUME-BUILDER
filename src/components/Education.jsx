import { useContext } from "react";
import ResumeContext from "../context/ResumeContext";
import ThemeContext from "../context/ThemeContext";

function Education() {

  const { resumeData, setResumeData } = useContext(ResumeContext);

  const { theme } = useContext(ThemeContext);

  function handleChange(index, e) {

    const { name, value } = e.target;

    const updatedEducation = [...resumeData.education];

    updatedEducation[index][name] = value;

    setResumeData({
      ...resumeData,
      education: updatedEducation,
    });

  }

  function addEducation() {

    setResumeData({
      ...resumeData,

      education: [

        ...resumeData.education,

        {
          id: Date.now(),
          college: "",
          degree: "",
          branch: "",
          cgpa: "",
          startYear: "",
          endYear: "",
        },

      ],

    });

  }

  function deleteEducation(id) {

    const updatedEducation = resumeData.education.filter(
      (edu) => edu.id !== id
    );

    setResumeData({
      ...resumeData,
      education: updatedEducation,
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
        Education
      </h2>

      {resumeData.education.map((edu, index) => (

        <div
          key={edu.id}
          className={`border rounded-xl p-6 mb-8 ${
            theme === "light"
              ? "border-gray-300 bg-white"
              : "border-gray-700 bg-gray-800"
          }`}
        >

          {/* College */}

          <div className="mb-4">

            <label
              className={`block font-semibold mb-2 ${
                theme === "light"
                  ? "text-gray-800"
                  : "text-gray-200"
              }`}
            >
              College
            </label>

            <input
              type="text"
              name="college"
              value={edu.college}
              onChange={(e) => handleChange(index, e)}
              placeholder="XYZ University"
              className={`w-full border rounded-lg p-3 outline-none ${
                theme === "light"
                  ? "bg-white border-gray-300 text-gray-800"
                  : "bg-gray-900 border-gray-700 text-white placeholder-gray-400"
              }`}
            />

          </div>

          {/* Degree */}

          <div className="mb-4">

            <label
              className={`block font-semibold mb-2 ${
                theme === "light"
                  ? "text-gray-800"
                  : "text-gray-200"
              }`}
            >
              Degree
            </label>

            <input
              type="text"
              name="degree"
              value={edu.degree}
              onChange={(e) => handleChange(index, e)}
              placeholder="Bachelor of Technology"
              className={`w-full border rounded-lg p-3 outline-none ${
                theme === "light"
                  ? "bg-white border-gray-300 text-gray-800"
                  : "bg-gray-900 border-gray-700 text-white placeholder-gray-400"
              }`}
            />

          </div>

          {/* Branch */}

          <div className="mb-4">

            <label
              className={`block font-semibold mb-2 ${
                theme === "light"
                  ? "text-gray-800"
                  : "text-gray-200"
              }`}
            >
              Branch
            </label>

            <input
              type="text"
              name="branch"
              value={edu.branch}
              onChange={(e) => handleChange(index, e)}
              placeholder="Electrical Engineering"
              className={`w-full border rounded-lg p-3 outline-none ${
                theme === "light"
                  ? "bg-white border-gray-300 text-gray-800"
                  : "bg-gray-900 border-gray-700 text-white placeholder-gray-400"
              }`}
            />

          </div>

          {/* CGPA */}

          <div className="mb-4">

            <label
              className={`block font-semibold mb-2 ${
                theme === "light"
                  ? "text-gray-800"
                  : "text-gray-200"
              }`}
            >
              CGPA
            </label>

            <input
              type="number"
              step="0.01"
              name="cgpa"
              value={edu.cgpa}
              onChange={(e) => handleChange(index, e)}
              placeholder="8.50"
              className={`w-full border rounded-lg p-3 outline-none ${
                theme === "light"
                  ? "bg-white border-gray-300 text-gray-800"
                  : "bg-gray-900 border-gray-700 text-white placeholder-gray-400"
              }`}
            />

          </div>
                    {/* Start Year */}

          <div className="mb-4">

            <label
              className={`block font-semibold mb-2 ${
                theme === "light"
                  ? "text-gray-800"
                  : "text-gray-200"
              }`}
            >
              Start Year
            </label>

            <input
              type="number"
              name="startYear"
              value={edu.startYear}
              onChange={(e) => handleChange(index, e)}
              placeholder="2022"
              className={`w-full border rounded-lg p-3 outline-none ${
                theme === "light"
                  ? "bg-white border-gray-300 text-gray-800"
                  : "bg-gray-900 border-gray-700 text-white placeholder-gray-400"
              }`}
            />

          </div>

          {/* End Year */}

          <div className="mb-4">

            <label
              className={`block font-semibold mb-2 ${
                theme === "light"
                  ? "text-gray-800"
                  : "text-gray-200"
              }`}
            >
              End Year
            </label>

            <input
              type="number"
              name="endYear"
              value={edu.endYear}
              onChange={(e) => handleChange(index, e)}
              placeholder="2026"
              className={`w-full border rounded-lg p-3 outline-none ${
                theme === "light"
                  ? "bg-white border-gray-300 text-gray-800"
                  : "bg-gray-900 border-gray-700 text-white placeholder-gray-400"
              }`}
            />

          </div>

          {/* Delete Button */}

          <button
            onClick={() => deleteEducation(edu.id)}
            className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-lg transition"
          >
            Delete
          </button>

        </div>

      ))}

      {/* Add Education */}

      <button
        onClick={addEducation}
        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition"
      >
        Add Education
      </button>

    </div>

  );

}

export default Education;