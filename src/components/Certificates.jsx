import { useContext } from "react";
import ResumeContext from "../context/ResumeContext";
import ThemeContext from "../context/ThemeContext";

function Certificates() {

  const { resumeData, setResumeData } = useContext(ResumeContext);

  const { theme } = useContext(ThemeContext);

  const certificate = resumeData.certificateForm;

  const certificates = resumeData.certificates;

  function handleChange(e) {

    const { name, value } = e.target;

    setResumeData({
      ...resumeData,

      certificateForm: {
        ...resumeData.certificateForm,
        [name]: value,
      },

    });

  }

  function addCertificate() {

    if (
      certificate.name.trim() === "" ||
      certificate.organization.trim() === ""
    ) {

      alert("Certificate Name and Organization are required.");

      return;

    }

    const newCertificate = {

      id: Date.now(),

      ...certificate,

    };

    setResumeData({

      ...resumeData,

      certificates: [

        ...resumeData.certificates,

        newCertificate,

      ],

      certificateForm: {

        name: "",

        organization: "",

        issueDate: "",

        credentialId: "",

        certificateUrl: "",

        description: "",

      },

    });

  }

  function deleteCertificate(id) {

    setResumeData({

      ...resumeData,

      certificates: resumeData.certificates.filter(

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
        Certificates
      </h2>

      {/* Certificate Name */}

      <div className="mb-5">

        <label
          className={`block font-semibold mb-2 ${
            theme === "light"
              ? "text-gray-800"
              : "text-gray-200"
          }`}
        >
          Certificate Name *
        </label>

        <input
          type="text"
          name="name"
          value={certificate.name}
          onChange={handleChange}
          placeholder="React Developer Certification"
          className={`w-full border rounded-lg p-3 outline-none ${
            theme === "light"
              ? "bg-white border-gray-300 text-gray-800"
              : "bg-gray-800 border-gray-700 text-white placeholder-gray-400"
          }`}
        />

      </div>

      {/* Organization */}

      <div className="mb-5">

        <label
          className={`block font-semibold mb-2 ${
            theme === "light"
              ? "text-gray-800"
              : "text-gray-200"
          }`}
        >
          Issuing Organization *
        </label>

        <input
          type="text"
          name="organization"
          value={certificate.organization}
          onChange={handleChange}
          placeholder="Coursera"
          className={`w-full border rounded-lg p-3 outline-none ${
            theme === "light"
              ? "bg-white border-gray-300 text-gray-800"
              : "bg-gray-800 border-gray-700 text-white placeholder-gray-400"
          }`}
        />

      </div>

      {/* Issue Date */}

      <div className="mb-5">

        <label
          className={`block font-semibold mb-2 ${
            theme === "light"
              ? "text-gray-800"
              : "text-gray-200"
          }`}
        >
          Issue Date
        </label>

        <input
          type="date"
          name="issueDate"
          value={certificate.issueDate}
          onChange={handleChange}
          className={`w-full border rounded-lg p-3 outline-none ${
            theme === "light"
              ? "bg-white border-gray-300 text-gray-800"
              : "bg-gray-800 border-gray-700 text-white"
          }`}
        />

      </div>

      {/* Credential ID */}

      <div className="mb-5">

        <label
          className={`block font-semibold mb-2 ${
            theme === "light"
              ? "text-gray-800"
              : "text-gray-200"
          }`}
        >
          Credential ID
        </label>

        <input
          type="text"
          name="credentialId"
          value={certificate.credentialId}
          onChange={handleChange}
          placeholder="ABC123XYZ"
          className={`w-full border rounded-lg p-3 outline-none ${
            theme === "light"
              ? "bg-white border-gray-300 text-gray-800"
              : "bg-gray-800 border-gray-700 text-white placeholder-gray-400"
          }`}
        />

      </div>

      {/* Certificate URL */}

      <div className="mb-5">

        <label
          className={`block font-semibold mb-2 ${
            theme === "light"
              ? "text-gray-800"
              : "text-gray-200"
          }`}
        >
          Certificate URL
        </label>

        <input
          type="url"
          name="certificateUrl"
          value={certificate.certificateUrl}
          onChange={handleChange}
          placeholder="https://example.com/certificate"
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
          value={certificate.description}
          onChange={handleChange}
          placeholder="Describe what you learned..."
          className={`w-full border rounded-lg p-3 outline-none ${
            theme === "light"
              ? "bg-white border-gray-300 text-gray-800"
              : "bg-gray-800 border-gray-700 text-white placeholder-gray-400"
          }`}
        />

      </div>

      {/* Add Button */}

      <button
        onClick={addCertificate}
        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition"
      >
        Add Certificate
      </button>

      {/* Certificate List */}

      <div className="mt-10">

        <h3
          className={`text-2xl font-bold mb-5 ${
            theme === "light"
              ? "text-gray-900"
              : "text-white"
          }`}
        >
          Added Certificates
        </h3>

        {certificates.length === 0 ? (

          <p
            className={
              theme === "light"
                ? "text-gray-500"
                : "text-gray-400"
            }
          >
            No certificates added yet.
          </p>

        ) : (

          certificates.map((item) => (

            <div
              key={item.id}
              className={`border rounded-xl p-6 mb-6 shadow-sm ${
                theme === "light"
                  ? "bg-gray-50 border-gray-300"
                  : "bg-gray-800 border-gray-700"
              }`}
            >

              <h3 className="text-xl font-bold text-blue-500">
                {item.name}
              </h3>

              <p
                className={`font-semibold ${
                  theme === "light"
                    ? "text-gray-900"
                    : "text-white"
                }`}
              >
                {item.organization}
              </p>

              <p
                className={`mt-1 ${
                  theme === "light"
                    ? "text-gray-600"
                    : "text-gray-300"
                }`}
              >
                <strong>Issue Date:</strong> {item.issueDate}
              </p>

              {item.credentialId && (

                <p
                  className={
                    theme === "light"
                      ? "text-gray-700 mt-2"
                      : "text-gray-300 mt-2"
                  }
                >
                  <strong>Credential ID:</strong> {item.credentialId}
                </p>

              )}

              {item.certificateUrl && (

                <p
                  className={
                    theme === "light"
                      ? "mt-2 text-gray-700"
                      : "mt-2 text-gray-300"
                  }
                >
                  <strong>Certificate:</strong>{" "}

                  <a
                    href={item.certificateUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-blue-500 hover:text-blue-600 underline"
                  >
                    View Certificate
                  </a>

                </p>

              )}

              {item.description && (

                <p
                  className={`mt-3 ${
                    theme === "light"
                      ? "text-gray-700"
                      : "text-gray-300"
                  }`}
                >
                  {item.description}
                </p>

              )}

              <button
                onClick={() => deleteCertificate(item.id)}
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

export default Certificates;