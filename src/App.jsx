import { Routes, Route } from "react-router-dom";
import { useContext } from "react";
import ThemeContext from "./context/ThemeContext";

import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import ResumeForm from "./pages/ResumeForm";
import Preview from "./pages/Preview";
import Templates from "./pages/Templates";
import Settings from "./pages/Settings";
import NotFound from "./pages/NotFound";
import SavedResumes from "./pages/SavedResumes";
import ATSChecker from "./pages/ATSChecker";

function App() {
  const { theme } = useContext(ThemeContext);

  return (
    <div
      className={
        theme === "light"
          ? "bg-white text-black min-h-screen"
          : "bg-gray-900 text-white min-h-screen"
      }
    >
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />

        <Route path="/signup" element={<Signup />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route path="/profile" element={<Profile />} />

        <Route path="/resume" element={<ResumeForm />} />

        <Route path="/preview" element={<Preview />} />

        <Route path="/templates" element={<Templates />} />

        <Route path="/settings" element={<Settings />} />

        <Route path="/saved" element={<SavedResumes />} />

        <Route path="/ats" element={<ATSChecker />} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

export default App;
