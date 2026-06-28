import { useContext } from "react";
import ResumeContext from "../context/ResumeContext";

function DeveloperTemplate() {
  const { resumeData } = useContext(ResumeContext);

  return (
    <div className="bg-gray-900 text-white shadow-2xl rounded-xl p-10 min-h-[1100px] font-mono">

      {/* Header */}

      <div className="border-b border-green-500 pb-6">

        <h1 className="text-4xl font-bold text-green-400">
          {resumeData.personal.fullName || "Your Name"}
        </h1>

        <p className="mt-2 text-gray-300">
          {resumeData.personal.email}
        </p>

        <p className="text-gray-300">
          {resumeData.personal.phone}
        </p>

        <p className="text-gray-300">
          {resumeData.personal.github}
        </p>

      </div>

      {/* Summary */}

      {resumeData.personal.summary && (

        <section className="mt-8">

          <h2 className="text-xl text-green-400 font-bold mb-3">
            &lt; Summary /&gt;
          </h2>

          <p>{resumeData.personal.summary}</p>

        </section>

      )}

      {/* Skills */}

      {resumeData.skills.length > 0 && (

        <section className="mt-8">

          <h2 className="text-xl text-green-400 font-bold mb-3">
            &lt; Skills /&gt;
          </h2>

          <div className="flex flex-wrap gap-2">

            {resumeData.skills.map((skill, index) => (

              <span
                key={index}
                className="bg-green-600 px-3 py-1 rounded"
              >
                {skill}
              </span>

            ))}

          </div>

        </section>

      )}

      {/* Projects */}

      {resumeData.projects.length > 0 && (

        <section className="mt-8">

          <h2 className="text-xl text-green-400 font-bold mb-3">
            &lt; Projects /&gt;
          </h2>

          {resumeData.projects.map((project) => (

            <div
              key={project.id}
              className="mb-6 border border-green-700 rounded-lg p-4"
            >

              <h3 className="font-bold text-green-300">
                {project.title}
              </h3>

              <p className="mt-2">
                {project.description}
              </p>

              <p className="mt-2 text-gray-300">
                <strong>Tech Stack:</strong>{" "}
                {project.technologies}
              </p>

            </div>

          ))}

        </section>

      )}

      {/* Experience */}

      {resumeData.experience.length > 0 && (

        <section className="mt-8">

          <h2 className="text-xl text-green-400 font-bold mb-3">
            &lt; Experience /&gt;
          </h2>

          {resumeData.experience.map((exp) => (

            <div key={exp.id} className="mb-5">

              <h3 className="font-bold text-green-300">
                {exp.role}
              </h3>

              <p>{exp.company}</p>

              <p>{exp.duration}</p>

              <p>{exp.description}</p>

            </div>

          ))}

        </section>

      )}

      {/* Education */}

      {resumeData.education.length > 0 && (

        <section className="mt-8">

          <h2 className="text-xl text-green-400 font-bold mb-3">
            &lt; Education /&gt;
          </h2>

          {resumeData.education.map((edu) => (

            <div key={edu.id} className="mb-5">

              <h3 className="font-bold">
                {edu.degree}
              </h3>

              <p>{edu.college}</p>

              <p>{edu.branch}</p>

              <p>
                {edu.startYear} - {edu.endYear}
              </p>

            </div>

          ))}

        </section>

      )}

    </div>
  );
}

export default DeveloperTemplate;