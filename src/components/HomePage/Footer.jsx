import {
  FaFileAlt,
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
} from "react-icons/fa";

function Footer() {
  return (
    <footer
      id="contact"
      className="bg-gray-900 text-gray-300 pt-20 pb-8"
    >
      <div className="max-w-7xl mx-auto px-8">

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Company */}

          <div>

            <div className="flex items-center gap-3">

              <div className="w-12 h-12 rounded-xl bg-blue-600 flex justify-center items-center">

                <FaFileAlt className="text-white text-xl" />

              </div>

              <div>

                <h2 className="text-2xl font-bold text-white">

                  AI Resume Builder

                </h2>

                <p className="text-gray-400 text-sm">

                  ATS Friendly Resume Creator

                </p>

              </div>

            </div>

            <p className="mt-6 leading-8">

              Build beautiful ATS-friendly resumes using
              AI-powered suggestions, live preview,
              modern templates and one-click PDF export.

            </p>

            {/* Social Icons */}

            <div className="flex gap-4 mt-8">

              <a
                href="https://github.com/manvendrasingh8085-blip"
                target="_blank"
                rel="noreferrer"
                className="w-12 h-12 rounded-full bg-gray-800 hover:bg-blue-600 flex justify-center items-center transition"
              >
                <FaGithub className="text-xl"/>
              </a>

              <a
                href="https://www.linkedin.com/in/manvendra-singh-bhadouria-b0b9372a1/"
                target="_blank"
                rel="noreferrer"
                className="w-12 h-12 rounded-full bg-gray-800 hover:bg-blue-600 flex justify-center items-center transition"
              >
                <FaLinkedin className="text-xl"/>
              </a>

              <a
                href="https://www.instagram.com/manvendra_singh_bhadouria/"
                target="_blank"
                rel="noreferrer"
                className="w-12 h-12 rounded-full bg-gray-800 hover:bg-pink-600 flex justify-center items-center transition"
              >
                <FaInstagram className="text-xl"/>
              </a>

            </div>

          </div>

          {/* Quick Links */}

          <div>

            <h3 className="text-2xl font-bold text-white mb-6">

              Quick Links

            </h3>

            <ul className="space-y-4">

              <li>
                <a
                  href="#"
                  className="hover:text-blue-400 transition"
                >
                  Home
                </a>
              </li>

              <li>
                <a
                  href="#features"
                  className="hover:text-blue-400 transition"
                >
                  Features
                </a>
              </li>

              <li>
                <a
                  href="#how"
                  className="hover:text-blue-400 transition"
                >
                  How It Works
                </a>
              </li>

              <li>
                <a
                  href="#testimonials"
                  className="hover:text-blue-400 transition"
                >
                  Testimonials
                </a>
              </li>

            </ul>

          </div>

          {/* Services */}

          <div>

            <h3 className="text-2xl font-bold text-white mb-6">

              Services

            </h3>

            <ul className="space-y-4">

              <li>AI Resume Builder</li>

              <li>ATS Resume Checker</li>

              <li>Resume Templates</li>

              <li>PDF Download</li>

              <li>Live Preview</li>

            </ul>

          </div>

          {/* Contact */}

          <div>

            <h3 className="text-2xl font-bold text-white mb-6">

              Contact

            </h3>

            <div className="space-y-5">

              <div className="flex gap-4">

                <FaEnvelope className="mt-1 text-blue-400"/>

                <span>

                  manvendrasingh8085@gmail.com

                </span>

              </div>

              <div className="flex gap-4">

                <FaPhone className="mt-1 text-blue-400"/>

                <span>

                  +91 89625 92850

                </span>

              </div>

              <div className="flex gap-4">

                <FaMapMarkerAlt className="mt-1 text-blue-400"/>

                <span>

                  Gwalior, Madhya Pradesh, India

                </span>

              </div>

            </div>

          </div>

        </div>

        {/* Bottom */}

        <div className="border-t border-gray-700 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center">

          <p className="text-gray-400">

            © {new Date().getFullYear()} AI Resume Builder.
            All Rights Reserved.

          </p>

          <div className="flex gap-8 mt-5 md:mt-0">

            <a
              href="#"
              className="hover:text-blue-400 transition"
            >
              Privacy Policy
            </a>

            <a
              href="#"
              className="hover:text-blue-400 transition"
            >
              Terms & Conditions
            </a>

            <a
              href="#"
              className="hover:text-blue-400 transition"
            >
              Cookie Policy
            </a>

          </div>

        </div>

      </div>
    </footer>
  );
}

export default Footer;