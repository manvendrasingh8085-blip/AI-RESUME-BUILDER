import { useContext } from "react";
import ResumeContext from "../context/ResumeContext";
import ThemeContext from "../context/ThemeContext";

function Experience() {

  const { resumeData, setResumeData } = useContext(ResumeContext);

  const { theme } = useContext(ThemeContext);

  const {
    company,
    role,
    duration,
    description,
  } = resumeData.experienceForm;

  function handleChange(e) {

    const { name, value } = e.target;

    setResumeData({
      ...resumeData,

      experienceForm: {
        ...resumeData.experienceForm,
        [name]: value,
      },

    });

  }

  function addExperience() {

    if (
      company.trim() === "" ||
      role.trim() === "" ||
      duration.trim() === ""
    ) {

      alert("Please fill all required fields.");

      return;

    }

    const newExperience = {

      id: Date.now(),

      company,

      role,

      duration,

      description,

    };

    setResumeData({

      ...resumeData,

      experience: [

        ...resumeData.experience,

        newExperience,

      ],

      experienceForm: {

        company: "",

        role: "",

        duration: "",

        description: "",

      },

    });

  }

  function deleteExperience(id) {

    setResumeData({

      ...resumeData,

      experience: resumeData.experience.filter(
        (exp) => exp.id !== id
      ),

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
        Experience
      </h2>

      {/* Company */}

      <div className="mb-5">

        <label
          className={`block font-semibold mb-2 ${
            theme === "light"
              ? "text-gray-800"
              : "text-gray-200"
          }`}
        >
          Company *
        </label>

        <input
          type="text"
          name="company"
          value={company}
          onChange={handleChange}
          placeholder="Google"
          className={`w-full border rounded-lg p-3 outline-none ${
            theme === "light"
              ? "bg-white border-gray-300 text-gray-800"
              : "bg-gray-800 border-gray-700 text-white placeholder-gray-400"
          }`}
        />

      </div>

      {/* Role */}

      <div className="mb-5">

        <label
          className={`block font-semibold mb-2 ${
            theme === "light"
              ? "text-gray-800"
              : "text-gray-200"
          }`}
        >
          Role *
        </label>

        <input
          type="text"
          name="role"
          value={role}
          onChange={handleChange}
          placeholder="Frontend Developer"
          className={`w-full border rounded-lg p-3 outline-none ${
            theme === "light"
              ? "bg-white border-gray-300 text-gray-800"
              : "bg-gray-800 border-gray-700 text-white placeholder-gray-400"
          }`}
        />

      </div>

      {/* Duration */}

      <div className="mb-5">

        <label
          className={`block font-semibold mb-2 ${
            theme === "light"
              ? "text-gray-800"
              : "text-gray-200"
          }`}
        >
          Duration *
        </label>

        <input
          type="text"
          name="duration"
          value={duration}
          onChange={handleChange}
          placeholder="Jan 2024 - Dec 2024"
          className={`w-full border rounded-lg p-3 outline-none ${
            theme === "light"
              ? "bg-white border-gray-300 text-gray-800"
              : "bg-gray-800 border-gray-700 text-white placeholder-gray-400"
          }`}
        />

      </div>

      {/* Description */}

      <div className="mb-5">

        <label
          className={`block font-semibold mb-2 ${
            theme === "light"
              ? "text-gray-800"
              : "text-gray-200"
          }`}
        >
          Description
        </label>

        <textarea
          rows="4"
          name="description"
          value={description}
          onChange={handleChange}
          placeholder="Worked on React, Tailwind CSS, REST APIs..."
          className={`w-full border rounded-lg p-3 outline-none ${
            theme === "light"
              ? "bg-white border-gray-300 text-gray-800"
              : "bg-gray-800 border-gray-700 text-white placeholder-gray-400"
          }`}
        />
              </div>

      {/* Add Button */}

      <button
        onClick={addExperience}
        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition"
      >
        Add Experience
      </button>

      {/* Experience List */}

      <div className="mt-10">

        <h3
          className={`text-2xl font-bold mb-5 ${
            theme === "light"
              ? "text-gray-900"
              : "text-white"
          }`}
        >
          Added Experience
        </h3>

        {resumeData.experience.length === 0 ? (

          <p
            className={
              theme === "light"
                ? "text-gray-500"
                : "text-gray-400"
            }
          >
            No experience added yet.
          </p>

        ) : (

          resumeData.experience.map((exp) => (

            <div
              key={exp.id}
              className={`border rounded-xl shadow-sm p-5 mb-5 ${
                theme === "light"
                  ? "bg-gray-50 border-gray-300"
                  : "bg-gray-800 border-gray-700"
              }`}
            >

              <h2 className="text-xl font-bold text-blue-500">
                {exp.company}
              </h2>

              <p
                className={`font-semibold mt-1 ${
                  theme === "light"
                    ? "text-gray-900"
                    : "text-white"
                }`}
              >
                {exp.role}
              </p>

              <p
                className={`mt-1 ${
                  theme === "light"
                    ? "text-gray-500"
                    : "text-gray-400"
                }`}
              >
                {exp.duration}
              </p>

              <p
                className={`mt-3 ${
                  theme === "light"
                    ? "text-gray-700"
                    : "text-gray-300"
                }`}
              >
                {exp.description}
              </p>

              <button
                onClick={() => deleteExperience(exp.id)}
                className="mt-5 bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-lg transition"
              >
                Delete
              </button>

            </div>

          ))

        )}

      </div>

    </div>

  );

}

export default Experience;