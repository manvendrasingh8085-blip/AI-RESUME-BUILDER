import { useContext } from "react";
import ResumeContext from "../context/ResumeContext";

function ProfessionalTemplate() {
  const { resumeData } = useContext(ResumeContext);

  return (
    <div className="bg-white shadow-xl p-10 min-h-[1100px] border">

      {/* Header */}

      <div className="text-center border-b-2 border-black pb-6">

        <h1 className="text-4xl font-bold uppercase">
          {resumeData.personal.fullName || "Your Name"}
        </h1>

        <p className="mt-2">
          {resumeData.personal.email}
        </p>

        <p>
          {resumeData.personal.phone}
        </p>

        <p>
          {resumeData.personal.address}
        </p>

      </div>

      {/* Summary */}

      {resumeData.personal.summary && (

        <section className="mt-8">

          <h2 className="text-xl font-bold uppercase border-b mb-3">
            Professional Summary
          </h2>

          <p>{resumeData.personal.summary}</p>

        </section>

      )}

      {/* Education */}

      {resumeData.education.length > 0 && (

        <section className="mt-8">

          <h2 className="text-xl font-bold uppercase border-b mb-3">
            Education
          </h2>

          {resumeData.education.map((edu) => (

            <div key={edu.id} className="mb-4">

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

      {/* Experience */}

      {resumeData.experience.length > 0 && (

        <section className="mt-8">

          <h2 className="text-xl font-bold uppercase border-b mb-3">
            Experience
          </h2>

          {resumeData.experience.map((exp) => (

            <div key={exp.id} className="mb-5">

              <h3 className="font-bold">
                {exp.role}
              </h3>

              <p className="font-semibold">
                {exp.company}
              </p>

              <p className="text-gray-600">
                {exp.duration}
              </p>

              <p className="mt-2">
                {exp.description}
              </p>

            </div>

          ))}

        </section>

      )}

      {/* Skills */}

      {resumeData.skills.length > 0 && (

        <section className="mt-8">

          <h2 className="text-xl font-bold uppercase border-b mb-3">
            Skills
          </h2>

          <ul className="list-disc ml-6">

            {resumeData.skills.map((skill, index) => (

              <li key={index}>
                {skill}
              </li>

            ))}

          </ul>

        </section>

      )}

      {/* Projects */}

      {resumeData.projects.length > 0 && (

        <section className="mt-8">

          <h2 className="text-xl font-bold uppercase border-b mb-3">
            Projects
          </h2>

          {resumeData.projects.map((project) => (

            <div key={project.id} className="mb-5">

              <h3 className="font-bold">
                {project.title}
              </h3>

              <p>{project.description}</p>

              <p>
                <strong>Technologies:</strong>{" "}
                {project.technologies}
              </p>

            </div>

          ))}

        </section>

      )}

    </div>
  );
}

export default ProfessionalTemplate;