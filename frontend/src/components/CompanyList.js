import React, { useState, useEffect } from "react";
import API from "../services/api";

function CompanyList() {
  const [companies, setCompanies] = useState([]);
  const [form, setForm] = useState({ name: "", role: "", package: "", eligibility: "" });

  const fetchCompanies = async () => {
    const res = await API.get("/companies");
    setCompanies(res.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await API.post("/companies", form);
    setForm({ name: "", role: "", package: "", eligibility: "" });
    fetchCompanies();
  };

  useEffect(() => {
    fetchCompanies();
  }, []);

  return (
    <div className="container mt-5">
      <h2> Company List</h2>
      <form onSubmit={handleSubmit} className="my-3">
        <input type="text" placeholder="Company Name" className="form-control my-1"
          value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
        <input type="text" placeholder="Role" className="form-control my-1"
          value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} required />
        <input type="text" placeholder="Package" className="form-control my-1"
          value={form.package} onChange={(e) => setForm({ ...form, package: e.target.value })} required />
        <input type="text" placeholder="Eligibility" className="form-control my-1"
          value={form.eligibility} onChange={(e) => setForm({ ...form, eligibility: e.target.value })} required />
        <button className="btn btn-primary w-100">Add Company</button>
      </form>

      <ul className="list-group">
        {companies.map((c) => (
          <li key={c._id} className="list-group-item">
            <strong>{c.name}</strong> — {c.role} — {c.package} LPA — Eligibility: {c.eligibility}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default CompanyList;
