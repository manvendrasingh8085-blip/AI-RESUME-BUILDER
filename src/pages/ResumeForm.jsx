import { useContext } from "react";
import ThemeContext from "../context/ThemeContext";

import PersonalInfo from "../components/PersonalInfo";
import Education from "../components/Education";
import Experience from "../components/Experience";
import Skills from "../components/Skills";
import Projects from "../components/Projects";
import Certificates from "../components/Certificates";
import Languages from "../components/Languages";
import Interests from "../components/Interests";
import Preview from "./Preview";

function ResumeForm() {

  const { theme } = useContext(ThemeContext);

  return (
    <div
  className={
    theme === "light"
      ? "min-h-screen bg-gray-100 p-6 text-black"
      : "min-h-screen bg-gray-900 p-6 text-white"
  }
>

      <h1 className="text-4xl font-bold text-center mb-8">
        Resume Builder
      </h1>

      <div className="flex flex-col lg:flex-row gap-8">

        {/* ==========================
             LEFT SIDE
        ========================== */}

        <div className="lg:w-1/2 space-y-8">

          <PersonalInfo />

          <Education />

          <Experience />

          <Skills />

          <Projects />

          <Certificates />

          <Languages />

          <Interests />

        </div>

        {/* ==========================
             RIGHT SIDE
        ========================== */}

        <div className="lg:w-1/2">

          <div className="sticky top-6">

            <Preview />

          </div>

        </div>

      </div>

    </div>
  );
}

export default ResumeForm;