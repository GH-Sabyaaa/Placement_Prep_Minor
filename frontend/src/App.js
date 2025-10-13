import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./components/Login";
import Register from "./components/Register";
import Dashboard from "./components/Dashboard";
import CompanyList from "./components/CompanyList";
import QuestionBank from "./components/QuestionBank";
import InterviewExperience from "./components/InterviewExperience";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/companies" element={<CompanyList />} />
        <Route path="/questions" element={<QuestionBank />} />
        <Route path="/interviews" element={<InterviewExperience />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
