import React, { useState, useEffect } from "react";
import API from "../services/api";

function QuestionBank() {
  const [questions, setQuestions] = useState([]);
  const [form, setForm] = useState({ topic: "", status: "unsolved" });

  const fetchQuestions = async () => {
    const res = await API.get("/questions");
    setQuestions(res.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await API.post("/questions", form);
    setForm({ topic: "", status: "unsolved" });
    fetchQuestions();
  };

  const toggleStatus = async (id, currentStatus) => {
    const newStatus = currentStatus === "solved" ? "unsolved" : "solved";
    await API.put(`/questions/${id}`, { status: newStatus });
    fetchQuestions();
  };

  useEffect(() => {
    fetchQuestions();
  }, []);

  return (
    <div className="container mt-5">
      <h2> DSA Question Bank</h2>
      <form onSubmit={handleSubmit} className="my-3">
        <input type="text" placeholder="Question Topic" className="form-control my-1"
          value={form.topic} onChange={(e) => setForm({ ...form, topic: e.target.value })} required />
        <button className="btn btn-success w-100">Add Question</button>
      </form>

      <ul className="list-group">
        {questions.map((q) => (
          <li key={q._id} className="list-group-item d-flex justify-content-between">
            <span>{q.topic}</span>
            <button
              className={`btn btn-sm ${q.status === "solved" ? "btn-success" : "btn-secondary"}`}
              onClick={() => toggleStatus(q._id, q.status)}
            >
              {q.status}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default QuestionBank;
