import { useContext } from "react";
import ResumeContext from "../context/ResumeContext";
import ThemeContext from "../context/ThemeContext";

function Languages() {
  const { resumeData, setResumeData } = useContext(ResumeContext);
  const { theme } = useContext(ThemeContext);

  const language = resumeData.languageForm.language;
  const level = resumeData.languageForm.level;
  const languages = resumeData.languages;

  function handleChange(e) {
    const { name, value } = e.target;

    setResumeData({
      ...resumeData,
      languageForm: {
        ...resumeData.languageForm,
        [name]: value,
      },
    });
  }

  function addLanguage() {
    const newLanguage = language.trim();

    if (newLanguage === "") {
      alert("Please enter a language.");
      return;
    }

    const exists = languages.some(
      (item) =>
        item.language.toLowerCase() ===
        newLanguage.toLowerCase()
    );

    if (exists) {
      alert("Language already added.");
      return;
    }

    const newItem = {
      id: Date.now(),
      language: newLanguage,
      level,
    };

    setResumeData({
      ...resumeData,

      languages: [
        ...resumeData.languages,
        newItem,
      ],

      languageForm: {
        language: "",
        level: "Beginner",
      },
    });
  }

  function deleteLanguage(id) {
    setResumeData({
      ...resumeData,

      languages: resumeData.languages.filter(
        (item) => item.id !== id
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
        Languages
      </h2>

      {/* Language */}

      <div className="mb-5">

        <label
          className={`block font-semibold mb-2 ${
            theme === "light"
              ? "text-gray-800"
              : "text-gray-200"
          }`}
        >
          Language
        </label>

        <input
          type="text"
          name="language"
          placeholder="Example: English"
          value={language}
          onChange={handleChange}
          className={`w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 ${
            theme === "light"
              ? "bg-white border-gray-300 text-gray-800 placeholder-gray-400"
              : "bg-gray-800 border-gray-700 text-white placeholder-gray-500"
          }`}
        />

      </div>

      {/* Proficiency */}

      <div className="mb-6">

        <label
          className={`block font-semibold mb-2 ${
            theme === "light"
              ? "text-gray-800"
              : "text-gray-200"
          }`}
        >
          Proficiency
        </label>

        <select
          name="level"
          value={level}
          onChange={handleChange}
          className={`w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 ${
            theme === "light"
              ? "bg-white border-gray-300 text-gray-800"
              : "bg-gray-800 border-gray-700 text-white"
          }`}
        >
          <option>Beginner</option>
          <option>Intermediate</option>
          <option>Advanced</option>
          <option>Native</option>
        </select>

      </div>

      <button
        onClick={addLanguage}
        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition"
      >
        Add Language
      </button>

      {/* Language List */}

      <div className="mt-10">

        <h3
          className={`text-2xl font-bold mb-5 ${
            theme === "light"
              ? "text-gray-900"
              : "text-white"
          }`}
        >
          Added Languages
        </h3>

        {languages.length === 0 ? (

          <p
            className={
              theme === "light"
                ? "text-gray-500"
                : "text-gray-400"
            }
          >
            No languages added yet.
          </p>

        ) : (

          <div className="space-y-4">

            {languages.map((item) => (

              <div
                key={item.id}
                className={`border rounded-xl p-5 flex justify-between items-center shadow-sm ${
                  theme === "light"
                    ? "bg-gray-50 border-gray-300"
                    : "bg-gray-800 border-gray-700"
                }`}
              >

                <div>

                  <h3
                    className={`text-lg font-bold ${
                      theme === "light"
                        ? "text-gray-900"
                        : "text-white"
                    }`}
                  >
                    {item.language}
                  </h3>

                  <p
                    className={
                      theme === "light"
                        ? "text-gray-600"
                        : "text-gray-400"
                    }
                  >
                    {item.level}
                  </p>

                </div>

                <button
                  onClick={() => deleteLanguage(item.id)}
                  className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-lg transition"
                >
                  Delete
                </button>

              </div>

            ))}

          </div>

        )}

      </div>

    </div>
  );
}

export default Languages;