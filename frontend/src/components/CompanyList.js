import React, { useState, useEffect } from "react";
import API from "../services/api";

function CompanyList() {
  const [companies, setCompanies] = useState([]);
  const [form, setForm] = useState({ name: "", role: "", package: "", eligibility: "" });
  const [isLoading, setIsLoading] = useState(false);

  const fetchCompanies = async () => {
    try {
      const res = await API.get("/companies");
      setCompanies(res.data);
    } catch (error) {
      console.error("Error fetching companies:", error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await API.post("/companies", form);
      setForm({ name: "", role: "", package: "", eligibility: "" });
      fetchCompanies();
    } catch (error) {
      console.error("Error adding company:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchCompanies();
  }, []);

  return (
    <div className="min-vh-100 bg-light py-4">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-10">
            {/* Header */}
            <div className="text-center mb-5">
              <h1 className="display-6 fw-bold text-primary mb-3">Company List</h1>
              <p className="lead text-muted">Manage and explore company recruitment details</p>
            </div>

            {/* Add Company Form */}
            <div className="card shadow-sm border-0 mb-5">
              <div className="card-header bg-primary text-white py-3">
                <h5 className="card-title mb-0">
                  <i className="bi bi-plus-circle me-2"></i>
                  Add New Company
                </h5>
              </div>
              <div className="card-body p-4">
                <form onSubmit={handleSubmit}>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label htmlFor="companyName" className="form-label fw-semibold">Company Name</label>
                      <input 
                        type="text" 
                        id="companyName"
                        placeholder="Enter company name"
                        className="form-control form-control-lg"
                        value={form.name} 
                        onChange={(e) => setForm({ ...form, name: e.target.value })} 
                        required 
                      />
                    </div>
                    <div className="col-md-6">
                      <label htmlFor="role" className="form-label fw-semibold">Role</label>
                      <input 
                        type="text" 
                        id="role"
                        placeholder="Enter job role"
                        className="form-control form-control-lg"
                        value={form.role} 
                        onChange={(e) => setForm({ ...form, role: e.target.value })} 
                        required 
                      />
                    </div>
                    <div className="col-md-6">
                      <label htmlFor="package" className="form-label fw-semibold">Package (LPA)</label>
                      <input 
                        type="text" 
                        id="package"
                        placeholder="Enter package in LPA"
                        className="form-control form-control-lg"
                        value={form.package} 
                        onChange={(e) => setForm({ ...form, package: e.target.value })} 
                        required 
                      />
                    </div>
                    <div className="col-md-6">
                      <label htmlFor="eligibility" className="form-label fw-semibold">Eligibility Criteria</label>
                      <input 
                        type="text" 
                        id="eligibility"
                        placeholder="Enter eligibility criteria"
                        className="form-control form-control-lg"
                        value={form.eligibility} 
                        onChange={(e) => setForm({ ...form, eligibility: e.target.value })} 
                        required 
                      />
                    </div>
                  </div>
                  <div className="mt-4">
                    <button 
                      type="submit" 
                      className="btn btn-primary btn-lg w-100 py-2 fw-semibold"
                      disabled={isLoading}
                    >
                      {isLoading ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                          Adding Company...
                        </>
                      ) : (
                        <>
                          <i className="bi bi-building me-2"></i>
                          Add Company
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </div>

            {/* Companies List */}
            <div className="card shadow-sm border-0">
              <div className="card-header bg-success text-white py-3">
                <h5 className="card-title mb-0">
                  <i className="bi bi-list-ul me-2"></i>
                  Companies ({companies.length})
                </h5>
              </div>
              <div className="card-body p-0">
                {companies.length === 0 ? (
                  <div className="text-center py-5">
                    <i className="bi bi-inbox display-1 text-muted"></i>
                    <p className="text-muted mt-3">No companies added yet. Add your first company above.</p>
                  </div>
                ) : (
                  <div className="list-group list-group-flush">
                    {companies.map((company) => (
                      <div key={company._id} className="list-group-item py-3">
                        <div className="row align-items-center">
                          <div className="col-md-3">
                            <h6 className="fw-bold text-primary mb-1">{company.name}</h6>
                            <small className="text-muted">{company.role}</small>
                          </div>
                          <div className="col-md-2">
                            <span className="badge bg-info fs-6">{company.package} LPA</span>
                          </div>
                          <div className="col-md-5">
                            <small className="text-muted">
                              <strong>Eligibility:</strong> {company.eligibility}
                            </small>
                          </div>
                          <div className="col-md-2 text-end">
                            <span className="badge bg-light text-dark">
                              <i className="bi bi-calendar me-1"></i>
                              {new Date(company.createdAt).toLocaleDateString()}
                            </span>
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

export default CompanyList;