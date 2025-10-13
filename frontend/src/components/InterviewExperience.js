import React, { useState, useEffect } from "react";
import API from "../services/api";

function InterviewExperience() {
  const [posts, setPosts] = useState([]);
  const [form, setForm] = useState({ company: "", experience: "" });

  const fetchPosts = async () => {
    const res = await API.get("/interviews");
    setPosts(res.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await API.post("/interviews", form);
    setForm({ company: "", experience: "" });
    fetchPosts();
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <div className="container mt-5">
      <h2> Interview Experiences:</h2>
      <form onSubmit={handleSubmit} className="my-3">
        <input type="text" placeholder="Company Name" className="form-control my-1"
          value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} required />
        <textarea placeholder="Share your experience..." className="form-control my-1"
          value={form.experience} onChange={(e) => setForm({ ...form, experience: e.target.value })} required />
        <button className="btn btn-warning w-100">Post Experience</button>
      </form>

      {posts.map((p) => (
        <div key={p._id} className="border p-3 my-2 rounded">
          <h5>{p.company}</h5>
          <p>{p.experience}</p>
        </div>
      ))}
    </div>
  );
}

export default InterviewExperience;
