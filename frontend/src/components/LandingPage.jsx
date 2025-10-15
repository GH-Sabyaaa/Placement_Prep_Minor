import React from "react";
import { Link } from "react-router-dom";

function LandingPage() {
  return (
    <div className="min-vh-100">
      {/* Hero Section */}
      <div className="bg-primary text-white">
        <div className="container">
          <div className="row align-items-center min-vh-100 py-5">
            <div className="col-lg-6">
              <h1 className="display-4 fw-bold mb-4">
                Ace Your Dream Job with 
                <span className="text-warning"> PlacementPortal</span>
              </h1>
              <p className="lead mb-4">
                Your all-in-one platform for placement preparation. Master DSA, explore company insights, 
                and learn from real interview experiences to land your dream job.
              </p>
              <div className="d-flex gap-3 flex-wrap">
                <Link to="/register" className="btn btn-warning btn-lg px-4 py-2 fw-semibold">
                  Get Started Free
                </Link>
                <Link to="/" className="btn btn-outline-light btn-lg px-4 py-2 fw-semibold">
                  Sign In
                </Link>
              </div>
            </div>
            <div className="col-lg-6 text-center">
              <div className="position-relative">
                <div className="bg-warning rounded-circle position-absolute top-0 start-0" 
                     style={{width: '200px', height: '200px', opacity: '0.1', transform: 'translate(-50px, -50px)'}}></div>
                <div className="bg-info rounded-circle position-absolute bottom-0 end-0" 
                     style={{width: '150px', height: '150px', opacity: '0.1', transform: 'translate(50px, 50px)'}}></div>
                <div className="bg-white rounded-3 p-5 shadow-lg">
                  <h3 className="text-primary fw-bold mb-3">Your Career Journey Starts Here</h3>
                  <div className="row text-center">
                    <div className="col-4">
                      <div className="text-primary fw-bold display-6">100+</div>
                      <small>Companies</small>
                    </div>
                    <div className="col-4">
                      <div className="text-success fw-bold display-6">500+</div>
                      <small>Questions</small>
                    </div>
                    <div className="col-4">
                      <div className="text-warning fw-bold display-6">200+</div>
                      <small>Experiences</small>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-5 bg-white">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="display-5 fw-bold text-primary mb-3">Everything You Need to Succeed</h2>
            <p className="lead text-muted">Comprehensive tools and resources for your placement journey</p>
          </div>

          <div className="row g-4">
            <div className="col-md-4">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body text-center p-4">
                  <div className="bg-primary bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
                       style={{width: '80px', height: '80px'}}>
                    <span className="text-primary fw-bold fs-4">🏢</span>
                  </div>
                  <h4 className="fw-bold text-primary">Company Insights</h4>
                  <p className="text-muted">
                    Explore detailed company profiles, packages, and eligibility criteria from top tech companies.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body text-center p-4">
                  <div className="bg-success bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
                       style={{width: '80px', height: '80px'}}>
                    <span className="text-success fw-bold fs-4">💻</span>
                  </div>
                  <h4 className="fw-bold text-success">DSA Practice</h4>
                  <p className="text-muted">
                    Master Data Structures and Algorithms with our curated question bank and progress tracking.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body text-center p-4">
                  <div className="bg-warning bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
                       style={{width: '80px', height: '80px'}}>
                    <span className="text-warning fw-bold fs-4">📝</span>
                  </div>
                  <h4 className="fw-bold text-warning">Interview Prep</h4>
                  <p className="text-muted">
                    Learn from real interview experiences and get insights into company hiring processes.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-5 bg-light">
        <div className="container">
          <div className="row justify-content-center text-center">
            <div className="col-lg-8">
              <h2 className="display-6 fw-bold text-primary mb-3">Ready to Start Your Journey?</h2>
              <p className="lead text-muted mb-4">
                Join thousands of students who have already accelerated their placement preparation with us.
              </p>
              <Link to="/register" className="btn btn-primary btn-lg px-5 py-3 fw-semibold">
                Start Your Free Account Today
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LandingPage;