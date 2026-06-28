import { useContext } from "react";
import ResumeContext from "../context/ResumeContext";
import ThemeContext from "../context/ThemeContext";

function Interests() {
  const { resumeData, setResumeData } = useContext(ResumeContext);
  const { theme } = useContext(ThemeContext);

  const interest = resumeData.interestForm;
  const interests = resumeData.interests;

  function handleChange(e) {
    setResumeData({
      ...resumeData,
      interestForm: e.target.value,
    });
  }

  function addInterest() {
    const newInterest = interest.trim();

    if (newInterest === "") {
      alert("Please enter an interest.");
      return;
    }

    const exists = interests.some(
      (item) =>
        item.toLowerCase() === newInterest.toLowerCase()
    );

    if (exists) {
      alert("Interest already exists.");
      return;
    }

    setResumeData({
      ...resumeData,

      interests: [
        ...resumeData.interests,
        newInterest,
      ],

      interestForm: "",
    });
  }

  function deleteInterest(index) {
    const updatedInterests = interests.filter(
      (_, i) => i !== index
    );

    setResumeData({
      ...resumeData,
      interests: updatedInterests,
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
        Interests
      </h2>

      <div className="flex gap-4">

        <input
          type="text"
          placeholder="Example: Photography"
          value={interest}
          onChange={handleChange}
          className={`flex-1 border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 ${
            theme === "light"
              ? "bg-white border-gray-300 text-gray-800 placeholder-gray-400"
              : "bg-gray-800 border-gray-700 text-white placeholder-gray-500"
          }`}
        />

        <button
          onClick={addInterest}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 rounded-lg transition"
        >
          Add
        </button>

      </div>

      <div className="mt-10">

        <h3
          className={`text-2xl font-bold mb-5 ${
            theme === "light"
              ? "text-gray-900"
              : "text-white"
          }`}
        >
          Added Interests
        </h3>

        {interests.length === 0 ? (

          <p
            className={
              theme === "light"
                ? "text-gray-500"
                : "text-gray-400"
            }
          >
            No interests added yet.
          </p>

        ) : (

          <div className="flex flex-wrap gap-4">

            {interests.map((item, index) => (

              <div
                key={index}
                className={`px-5 py-2 rounded-full flex items-center gap-3 shadow ${
                  theme === "light"
                    ? "bg-green-100 text-green-700"
                    : "bg-green-900 text-green-300"
                }`}
              >
                <span className="font-medium">
                  {item}
                </span>

                <button
                  onClick={() => deleteInterest(index)}
                  className="text-red-500 font-bold hover:text-red-400"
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

export default Interests;