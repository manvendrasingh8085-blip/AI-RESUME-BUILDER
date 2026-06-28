import { createContext, useState, useEffect } from "react";

const ResumeContext = createContext();

export function ResumeProvider({ children }) {
  const [resumeData, setResumeData] = useState({

    template:"modern",

    // ==========================
    // Personal Information
    // ==========================
    personal: {
      fullName: "",
      email: "",
      phone: "",
      address: "",
      linkedin: "",
      github: "",
      portfolio: "",
      summary: "",
    },

    // ==========================
    // Education
    // ==========================
    education: [],

    // ==========================
    // Experience
    // ==========================
    experienceForm: {
      company: "",
      role: "",
      duration: "",
      description: "",
    },

    experience: [],

    // ==========================
    // Skills
    // ==========================
    skillForm: "",

    skills: [],

    // ==========================
    // Projects
    // ==========================
    projectForm: {
      title: "",
      description: "",
      technologies: "",
      github: "",
      liveDemo: "",
    },

    projects: [],

    // ==========================
    // Certificates
    // ==========================
    certificateForm: {
      name: "",
      organization: "",
      issueDate: "",
      credentialId: "",
      certificateUrl: "",
      description: "",
    },

    certificates: [],

    // ==========================
    // Languages
    // ==========================
    languageForm: {
      language: "",
      level: "Beginner",
    },

    languages: [],

    // ==========================
    // Interests
    // ==========================
    interestForm: "",

    interests: [],
  });

  // ==========================
  // Load Resume Data
  // Runs only once when app starts
  // ==========================

  useEffect(() => {
    const savedResume = localStorage.getItem("resumeData");

    if (savedResume) {
      setResumeData(JSON.parse(savedResume));
    }
  }, []);

  // useEffect(() => {
  //   console.log("Resume Changed");

  //   console.log(resumeData);

  //   localStorage.setItem("resumeData", JSON.stringify(resumeData));
  // }, [resumeData]);

  // ==========================
  // Auto Save Resume
  // Runs whenever resumeData changes
  // ==========================

  useEffect(() => {
    localStorage.setItem("resumeData", JSON.stringify(resumeData));
  }, [resumeData]);

  return (
    <ResumeContext.Provider
      value={{
        resumeData,
        setResumeData,
      }}
    >
      {children}
    </ResumeContext.Provider>
  );
}

export default ResumeContext;
