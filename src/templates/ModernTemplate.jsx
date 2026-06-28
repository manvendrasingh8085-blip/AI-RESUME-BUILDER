import { useContext } from "react";
import ResumeContext from "../context/ResumeContext";

function ModernTemplate() {
  const { resumeData } = useContext(ResumeContext);

  return (
    <div className="bg-white shadow-2xl rounded-xl p-10 min-h-[1100px]">

      {/* Header */}

      <div className="text-center border-b-4 border-blue-600 pb-6">

        <h1 className="text-4xl font-bold text-blue-700">
          {resumeData.personal.fullName || "Your Name"}
        </h1>

        <p className="text-gray-600 mt-2">
          {resumeData.personal.email}
        </p>

        <p className="text-gray-600">
          {resumeData.personal.phone}
        </p>

      </div>

      {/* Summary */}

      {resumeData.personal.summary && (

        <div className="mt-8">

          <h2 className="text-2xl font-bold text-blue-700 border-b mb-3">
            Professional Summary
          </h2>

          <p>
            {resumeData.personal.summary}
          </p>

        </div>

      )}

      {/* Education */}

      {resumeData.education.length > 0 && (

        <div className="mt-8">

          <h2 className="text-2xl font-bold text-blue-700 border-b mb-3">
            Education
          </h2>

          {resumeData.education.map((edu) => (

            <div
              key={edu.id}
              className="mb-4 bg-blue-50 rounded-lg p-4"
            >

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

        </div>

      )}

      {/* Experience */}

      {resumeData.experience.length > 0 && (

        <div className="mt-8">

          <h2 className="text-2xl font-bold text-blue-700 border-b mb-3">
            Experience
          </h2>

          {resumeData.experience.map((exp) => (

            <div
              key={exp.id}
              className="mb-4 bg-gray-50 rounded-lg p-4"
            >

              <h3 className="font-bold">
                {exp.company}
              </h3>

              <p>{exp.role}</p>

              <p>{exp.duration}</p>

              <p>{exp.description}</p>

            </div>

          ))}

        </div>

      )}

      {/* Skills */}

      {resumeData.skills.length > 0 && (

        <div className="mt-8">

          <h2 className="text-2xl font-bold text-blue-700 border-b mb-3">
            Skills
          </h2>

          <div className="flex flex-wrap gap-2">

            {resumeData.skills.map((skill, index) => (

              <span
                key={index}
                className="bg-blue-600 text-white px-4 py-2 rounded-full"
              >
                {skill}
              </span>

            ))}

          </div>

        </div>

      )}

      {/* Projects */}

      {resumeData.projects.length > 0 && (

        <div className="mt-8">

          <h2 className="text-2xl font-bold text-blue-700 border-b mb-3">
            Projects
          </h2>

          {resumeData.projects.map((project) => (

            <div
              key={project.id}
              className="mb-4 border rounded-lg p-4"
            >

              <h3 className="font-bold">
                {project.title}
              </h3>

              <p>{project.description}</p>

              <p>
                <strong>Tech:</strong>{" "}
                {project.technologies}
              </p>

            </div>

          ))}

        </div>

      )}

    </div>
  );
}

export default ModernTemplate;