import { useContext } from "react";
import ResumeContext from "../context/ResumeContext";
import ThemeContext from "../context/ThemeContext";

function Projects() {

  const { resumeData, setResumeData } = useContext(ResumeContext);

  const { theme } = useContext(ThemeContext);

  const {
    title,
    description,
    github,
    liveDemo,
    technologies,
  } = resumeData.projectForm;

  function handleChange(e) {

    const { name, value } = e.target;

    setResumeData({
      ...resumeData,

      projectForm: {
        ...resumeData.projectForm,
        [name]: value,
      },

    });

  }

  function addProject() {

    if (
      title.trim() === "" ||
      description.trim() === ""
    ) {

      alert("Project Title and Description are required.");

      return;

    }

    const newProject = {

      id: Date.now(),

      title,

      description,

      github,

      liveDemo,

      technologies,

    };

    setResumeData({

      ...resumeData,

      projects: [

        ...resumeData.projects,

        newProject,

      ],

      projectForm: {

        title: "",

        description: "",

        github: "",

        liveDemo: "",

        technologies: "",

      },

    });

  }

  function deleteProject(id) {

    setResumeData({

      ...resumeData,

      projects: resumeData.projects.filter(
        (project) => project.id !== id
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
        Projects
      </h2>

      {/* Project Title */}

      <div className="mb-5">

        <label
          className={`block font-semibold mb-2 ${
            theme === "light"
              ? "text-gray-800"
              : "text-gray-200"
          }`}
        >
          Project Title *
        </label>

        <input
          type="text"
          name="title"
          value={title}
          onChange={handleChange}
          placeholder="AI Resume Builder"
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
          Description *
        </label>

        <textarea
          rows="4"
          name="description"
          value={description}
          onChange={handleChange}
          placeholder="Describe your project..."
          className={`w-full border rounded-lg p-3 outline-none ${
            theme === "light"
              ? "bg-white border-gray-300 text-gray-800"
              : "bg-gray-800 border-gray-700 text-white placeholder-gray-400"
          }`}
        />

      </div>

      {/* Technologies */}

      <div className="mb-5">

        <label
          className={`block font-semibold mb-2 ${
            theme === "light"
              ? "text-gray-800"
              : "text-gray-200"
          }`}
        >
          Technologies Used
        </label>

        <input
          type="text"
          name="technologies"
          value={technologies}
          onChange={handleChange}
          placeholder="React, Tailwind CSS, Node.js"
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
            theme === "light"
              ? "text-gray-800"
              : "text-gray-200"
          }`}
        >
          GitHub Link
        </label>

        <input
          type="url"
          name="github"
          value={github}
          onChange={handleChange}
          placeholder="https://github.com/username/project"
          className={`w-full border rounded-lg p-3 outline-none ${
            theme === "light"
              ? "bg-white border-gray-300 text-gray-800"
              : "bg-gray-800 border-gray-700 text-white placeholder-gray-400"
          }`}
        />

      </div>

      {/* Live Demo */}

      <div className="mb-5">

        <label
          className={`block font-semibold mb-2 ${
            theme === "light"
              ? "text-gray-800"
              : "text-gray-200"
          }`}
        >
          Live Demo
        </label>

        <input
          type="url"
          name="liveDemo"
          value={liveDemo}
          onChange={handleChange}
          placeholder="https://yourproject.vercel.app"
          className={`w-full border rounded-lg p-3 outline-none ${
            theme === "light"
              ? "bg-white border-gray-300 text-gray-800"
              : "bg-gray-800 border-gray-700 text-white placeholder-gray-400"
          }`}
        />
              </div>

      {/* Add Project */}

      <button
        onClick={addProject}
        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition"
      >
        Add Project
      </button>

      {/* Project List */}

      <div className="mt-10">

        <h3
          className={`text-2xl font-bold mb-5 ${
            theme === "light"
              ? "text-gray-900"
              : "text-white"
          }`}
        >
          Added Projects
        </h3>

        {resumeData.projects.length === 0 ? (

          <p
            className={
              theme === "light"
                ? "text-gray-500"
                : "text-gray-400"
            }
          >
            No projects added yet.
          </p>

        ) : (

          resumeData.projects.map((project) => (

            <div
              key={project.id}
              className={`border rounded-xl shadow-sm p-6 mb-6 ${
                theme === "light"
                  ? "bg-gray-50 border-gray-300"
                  : "bg-gray-800 border-gray-700"
              }`}
            >

              <h3 className="text-2xl font-bold text-blue-500">
                {project.title}
              </h3>

              <p
                className={`mt-3 ${
                  theme === "light"
                    ? "text-gray-700"
                    : "text-gray-300"
                }`}
              >
                {project.description}
              </p>

              <p
                className={`mt-3 ${
                  theme === "light"
                    ? "text-gray-700"
                    : "text-gray-300"
                }`}
              >
                <strong>Technologies:</strong>{" "}
                {project.technologies}
              </p>

              {project.github && (

                <p
                  className={`mt-2 ${
                    theme === "light"
                      ? "text-gray-700"
                      : "text-gray-300"
                  }`}
                >
                  <strong>GitHub:</strong>{" "}

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="text-blue-500 hover:text-blue-400 underline"
                  >
                    View Repository
                  </a>

                </p>

              )}

              {project.liveDemo && (

                <p
                  className={`mt-2 ${
                    theme === "light"
                      ? "text-gray-700"
                      : "text-gray-300"
                  }`}
                >
                  <strong>Live Demo:</strong>{" "}

                  <a
                    href={project.liveDemo}
                    target="_blank"
                    rel="noreferrer"
                    className="text-blue-500 hover:text-blue-400 underline"
                  >
                    Visit Website
                  </a>

                </p>

              )}

              <button
                onClick={() => deleteProject(project.id)}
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

export default Projects;