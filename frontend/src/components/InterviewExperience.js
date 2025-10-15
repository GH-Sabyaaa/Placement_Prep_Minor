import React, { useState, useEffect } from "react";
import API from "../services/api";

function InterviewExperience() {
  const [posts, setPosts] = useState([]);
  const [form, setForm] = useState({ company: "", experience: "" });
  const [isLoading, setIsLoading] = useState(false);

  const fetchPosts = async () => {
    try {
      const res = await API.get("/interviews");
      setPosts(res.data);
    } catch (error) {
      console.error("Error fetching interview experiences:", error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await API.post("/interviews", form);
      setForm({ company: "", experience: "" });
      fetchPosts();
    } catch (error) {
      console.error("Error posting experience:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <div className="min-vh-100 bg-light py-4">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-10">
            {/* Header */}
            <div className="text-center mb-5">
              <h1 className="display-6 fw-bold text-primary mb-3">Interview Experiences</h1>
              <p className="lead text-muted">Share and learn from real interview experiences</p>
            </div>

            {/* Share Experience Form */}
            <div className="card shadow-sm border-0 mb-5">
              <div className="card-header bg-warning text-dark py-3">
                <h5 className="card-title mb-0">
                  <i className="bi bi-pencil-square me-2"></i>
                  Share Your Experience
                </h5>
              </div>
              <div className="card-body p-4">
                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label htmlFor="companyName" className="form-label fw-semibold">Company Name</label>
                    <input 
                      type="text" 
                      id="companyName"
                      placeholder="Enter company name"
                      className="form-control form-control-lg"
                      value={form.company} 
                      onChange={(e) => setForm({ ...form, company: e.target.value })} 
                      required 
                    />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="experience" className="form-label fw-semibold">Interview Experience</label>
                    <textarea 
                      id="experience"
                      placeholder="Share your interview experience, questions asked, tips, and advice..."
                      className="form-control form-control-lg"
                      rows="5"
                      value={form.experience} 
                      onChange={(e) => setForm({ ...form, experience: e.target.value })} 
                      required 
                    />
                  </div>
                  <button 
                    type="submit" 
                    className="btn btn-warning btn-lg w-100 py-2 fw-semibold"
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                        Posting Experience...
                      </>
                    ) : (
                      <>
                        <i className="bi bi-send me-2"></i>
                        Post Experience
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>

            {/* Interview Experiences List */}
            <div className="card shadow-sm border-0">
              <div className="card-header bg-primary text-white py-3">
                <h5 className="card-title mb-0">
                  <i className="bi bi-chat-left-text me-2"></i>
                  Shared Experiences ({posts.length})
                </h5>
              </div>
              <div className="card-body p-0">
                {posts.length === 0 ? (
                  <div className="text-center py-5">
                    <i className="bi bi-chat-square-text display-1 text-muted"></i>
                    <p className="text-muted mt-3">No interview experiences shared yet. Be the first to share!</p>
                  </div>
                ) : (
                  <div className="p-3">
                    {posts.map((post) => (
                      <div key={post._id} className="card border-0 shadow-sm mb-4">
                        <div className="card-header bg-light border-0 py-3">
                          <div className="d-flex justify-content-between align-items-center">
                            <h5 className="card-title mb-0 text-primary">
                              <i className="bi bi-building me-2"></i>
                              {post.company}
                            </h5>
                            <small className="text-muted">
                              <i className="bi bi-calendar me-1"></i>
                              {new Date(post.createdAt).toLocaleDateString()}
                            </small>
                          </div>
                        </div>
                        <div className="card-body">
                          <p className="card-text mb-0" style={{ whiteSpace: 'pre-wrap' }}>
                            {post.experience}
                          </p>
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

export default InterviewExperience;