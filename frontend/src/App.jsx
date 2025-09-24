import { Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import AssessmentPage from "./pages/AssessmentPage";
import CollaborationPage from "./pages/CollaborationPage";
import ReflectionPage from "./pages/ReflectionPage";
import ReportPage from "./pages/ReportPage";
import Login from "./modules/Auth/Login";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/assessment" element={<AssessmentPage />} />
      <Route path="/collaboration" element={<CollaborationPage />} />
      <Route path="/reflection" element={<ReflectionPage />} />
      <Route path="/report" element={<ReportPage />} />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}

export default App;
