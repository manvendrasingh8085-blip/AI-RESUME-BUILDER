import { useContext } from "react";
import ResumeContext from "../context/ResumeContext";

function MinimalTemplate() {
  const { resumeData } = useContext(ResumeContext);

  return (
    <div className="bg-white p-12 shadow-lg min-h-[1100px]">

      {/* Header */}

      <div>

        <h1 className="text-5xl font-light">
          {resumeData.personal.fullName || "Your Name"}
        </h1>

        <p className="text-gray-500 mt-2">
          {resumeData.personal.email}
        </p>

        <p className="text-gray-500">
          {resumeData.personal.phone}
        </p>

      </div>

      {/* Summary */}

      {resumeData.personal.summary && (

        <section className="mt-10">

          <h2 className="text-lg font-semibold">
            Summary
          </h2>

          <hr className="my-2"/>

          <p>{resumeData.personal.summary}</p>

        </section>

      )}

      {/* Education */}

      {resumeData.education.length > 0 && (

        <section className="mt-10">

          <h2 className="text-lg font-semibold">
            Education
          </h2>

          <hr className="my-2"/>

          {resumeData.education.map((edu) => (

            <div key={edu.id} className="mb-4">

              <strong>{edu.degree}</strong>

              <p>{edu.college}</p>

              <small>
                {edu.startYear} - {edu.endYear}
              </small>

            </div>

          ))}

        </section>

      )}

      {/* Experience */}

      {resumeData.experience.length > 0 && (

        <section className="mt-10">

          <h2 className="text-lg font-semibold">
            Experience
          </h2>

          <hr className="my-2"/>

          {resumeData.experience.map((exp) => (

            <div key={exp.id} className="mb-5">

              <strong>
                {exp.role}
              </strong>

              <p>{exp.company}</p>

              <small>{exp.duration}</small>

              <p className="mt-2">
                {exp.description}
              </p>

            </div>

          ))}

        </section>

      )}

      {/* Skills */}

      {resumeData.skills.length > 0 && (

        <section className="mt-10">

          <h2 className="text-lg font-semibold">
            Skills
          </h2>

          <hr className="my-2"/>

          <div className="flex flex-wrap gap-2">

            {resumeData.skills.map((skill, index) => (

              <span
                key={index}
                className="border px-3 py-1 rounded"
              >
                {skill}
              </span>

            ))}

          </div>

        </section>

      )}

      {/* Projects */}

      {resumeData.projects.length > 0 && (

        <section className="mt-10">

          <h2 className="text-lg font-semibold">
            Projects
          </h2>

          <hr className="my-2"/>

          {resumeData.projects.map((project) => (

            <div key={project.id} className="mb-5">

              <strong>
                {project.title}
              </strong>

              <p>{project.description}</p>

              <small>
                {project.technologies}
              </small>

            </div>

          ))}

        </section>

      )}

    </div>
  );
}

export default MinimalTemplate;