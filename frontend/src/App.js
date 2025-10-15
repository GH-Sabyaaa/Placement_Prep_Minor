import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import LandingPage from "./components/LandingPage";
import Login from "./components/Login";
import Register from "./components/Register";
import Dashboard from "./components/Dashboard";
import CompanyList from "./components/CompanyList";
import QuestionBank from "./components/QuestionBank";
import InterviewExperience from "./components/InterviewExperience";

function App() {
  return (
    <Router>
      <div className="d-flex flex-column min-vh-100">
        <Navbar />
        <main className="flex-grow-1">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/companies" element={<CompanyList />} />
            <Route path="/questions" element={<QuestionBank />} />
            <Route path="/interviews" element={<InterviewExperience />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;