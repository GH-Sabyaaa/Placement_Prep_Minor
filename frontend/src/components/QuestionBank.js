import React, { useState, useEffect } from "react";
import API from "../services/api";

function QuestionBank() {
  const [questions, setQuestions] = useState([]);
  const [form, setForm] = useState({ topic: "", status: "unsolved" });
  const [isLoading, setIsLoading] = useState(false);

  const fetchQuestions = async () => {
    try {
      const res = await API.get("/questions");
      setQuestions(res.data);
    } catch (error) {
      console.error("Error fetching questions:", error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await API.post("/questions", form);
      setForm({ topic: "", status: "unsolved" });
      fetchQuestions();
    } catch (error) {
      console.error("Error adding question:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleStatus = async (id, currentStatus) => {
    const newStatus = currentStatus === "solved" ? "unsolved" : "solved";
    try {
      await API.put(`/questions/${id}`, { status: newStatus });
      fetchQuestions();
    } catch (error) {
      console.error("Error updating question status:", error);
    }
  };

  useEffect(() => {
    fetchQuestions();
  }, []);

  const solvedCount = questions.filter(q => q.status === "solved").length;
  const totalCount = questions.length;

  return (
    <div className="min-vh-100 bg-light py-4">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            {/* Header */}
            <div className="text-center mb-5">
              <h1 className="display-6 fw-bold text-primary mb-3">DSA Question Bank</h1>
              <p className="lead text-muted">Track your Data Structures and Algorithms progress</p>
              
              {/* Progress Stats */}
              <div className="row mt-4">
                <div className="col-md-6">
                  <div className="card border-0 bg-success bg-opacity-10">
                    <div className="card-body py-3">
                      <h4 className="fw-bold text-success">{solvedCount}</h4>
                      <p className="text-muted mb-0">Solved Questions</p>
                    </div>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="card border-0 bg-primary bg-opacity-10">
                    <div className="card-body py-3">
                      <h4 className="fw-bold text-primary">{totalCount}</h4>
                      <p className="text-muted mb-0">Total Questions</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Add Question Form */}
            <div className="card shadow-sm border-0 mb-5">
              <div className="card-header bg-success text-white py-3">
                <h5 className="card-title mb-0">
                  <i className="bi bi-plus-circle me-2"></i>
                  Add New Question
                </h5>
              </div>
              <div className="card-body p-4">
                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label htmlFor="questionTopic" className="form-label fw-semibold">Question Topic</label>
                    <input 
                      type="text" 
                      id="questionTopic"
                      placeholder="Enter question topic or problem name"
                      className="form-control form-control-lg"
                      value={form.topic} 
                      onChange={(e) => setForm({ ...form, topic: e.target.value })} 
                      required 
                    />
                  </div>
                  <button 
                    type="submit" 
                    className="btn btn-success btn-lg w-100 py-2 fw-semibold"
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                        Adding Question...
                      </>
                    ) : (
                      <>
                        <i className="bi bi-journal-plus me-2"></i>
                        Add Question
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>

            {/* Questions List */}
            <div className="card shadow-sm border-0">
              <div className="card-header bg-primary text-white py-3">
                <h5 className="card-title mb-0">
                  <i className="bi bi-list-task me-2"></i>
                  Questions List ({totalCount})
                </h5>
              </div>
              <div className="card-body p-0">
                {questions.length === 0 ? (
                  <div className="text-center py-5">
                    <i className="bi bi-journal-x display-1 text-muted"></i>
                    <p className="text-muted mt-3">No questions added yet. Add your first question above.</p>
                  </div>
                ) : (
                  <div className="list-group list-group-flush">
                    {questions.map((question) => (
                      <div key={question._id} className="list-group-item py-3">
                        <div className="row align-items-center">
                          <div className="col-md-8">
                            <h6 className="fw-bold mb-1">{question.topic}</h6>
                            <small className="text-muted">
                              Added: {new Date(question.createdAt).toLocaleDateString()}
                            </small>
                          </div>
                          <div className="col-md-4 text-end">
                            <button
                              className={`btn ${question.status === "solved" ? "btn-success" : "btn-outline-secondary"} btn-sm px-3`}
                              onClick={() => toggleStatus(question._id, question.status)}
                            >
                              <i className={`bi ${question.status === "solved" ? "bi-check-circle" : "bi-circle"} me-2`}></i>
                              {question.status === "solved" ? "Solved" : "Unsolved"}
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default QuestionBank;