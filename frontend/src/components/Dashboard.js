import React from "react";
import { Link } from "react-router-dom";

function Dashboard() {
  return (
    <div className="min-vh-100 bg-light">
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            {/* Header Section */}
            <div className="text-center mb-5">
              <h1 className="display-5 fw-bold text-primary mb-3">Welcome to Placement Dashboard</h1>
              <p className="lead text-muted">Your comprehensive platform for placement preparation and career growth</p>
            </div>

            {/* Cards Grid */}
            <div className="row g-4">
              <div className="col-md-4">
                <div className="card h-100 shadow-sm border-0 hover-shadow">
                  <div className="card-body text-center p-4">
                    <div className="bg-primary bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
                         style={{width: '80px', height: '80px'}}>
                      <i className="bi bi-building fs-3 text-primary"></i>
                    </div>
                    <h5 className="card-title fw-bold">Company List</h5>
                    <p className="card-text text-muted small">Explore companies and their recruitment details</p>
                    <Link to="/companies" className="btn btn-primary mt-3 px-4">Explore</Link>
                  </div>
                </div>
              </div>

              <div className="col-md-4">
                <div className="card h-100 shadow-sm border-0 hover-shadow">
                  <div className="card-body text-center p-4">
                    <div className="bg-success bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
                         style={{width: '80px', height: '80px'}}>
                      <i className="bi bi-code-square fs-3 text-success"></i>
                    </div>
                    <h5 className="card-title fw-bold">DSA Question Bank</h5>
                    <p className="card-text text-muted small">Practice Data Structures and Algorithms questions</p>
                    <Link to="/questions" className="btn btn-success mt-3 px-4">Practice</Link>
                  </div>
                </div>
              </div>

              <div className="col-md-4">
                <div className="card h-100 shadow-sm border-0 hover-shadow">
                  <div className="card-body text-center p-4">
                    <div className="bg-warning bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
                         style={{width: '80px', height: '80px'}}>
                      <i className="bi bi-chat-left-text fs-3 text-warning"></i>
                    </div>
                    <h5 className="card-title fw-bold">Interview Experiences</h5>
                    <p className="card-text text-muted small">Learn from previous interview experiences</p>
                    <Link to="/interviews" className="btn btn-warning mt-3 px-4">Learn More</Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Stats or Additional Info */}
            <div className="row mt-5">
              <div className="col-12">
                <div className="card bg-primary text-white">
                  <div className="card-body text-center py-4">
                    <h5 className="card-title mb-2">Ready to ace your placements?</h5>
                    <p className="card-text mb-0">Start exploring our comprehensive resources today!</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;