import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-primary text-white py-5 mt-5">
      <div className="container">
        <div className="row">
          <div className="col-lg-4 col-md-6 mb-4">
            <h5 className="fw-bold mb-3">
              <span className="bg-white text-primary rounded-circle d-inline-flex align-items-center justify-content-center me-2" 
                    style={{width: '32px', height: '32px'}}>
                📊
              </span>
              Placement Portal
            </h5>
            <p className="mb-3 text-light">
              Your comprehensive platform for placement preparation and career growth. 
              Master DSA, explore companies, and learn from real interview experiences.
            </p>
            <div className="d-flex gap-3">
              <span className="bg-white bg-opacity-20 rounded-circle d-flex align-items-center justify-content-center" 
                    style={{width: '40px', height: '40px'}}>
                📧
              </span>
              <span className="bg-white bg-opacity-20 rounded-circle d-flex align-items-center justify-content-center" 
                    style={{width: '40px', height: '40px'}}>
                🐦
              </span>
              <span className="bg-white bg-opacity-20 rounded-circle d-flex align-items-center justify-content-center" 
                    style={{width: '40px', height: '40px'}}>
                💼
              </span>
            </div>
          </div>
          
          <div className="col-lg-2 col-md-6 mb-4">
            <h6 className="fw-semibold mb-3">Quick Links</h6>
            <ul className="list-unstyled">
              <li className="mb-2">
                <Link to="/dashboard" className="text-light text-decoration-none hover-underline">
                  Dashboard
                </Link>
              </li>
              <li className="mb-2">
                <Link to="/companies" className="text-light text-decoration-none hover-underline">
                  Companies
                </Link>
              </li>
              <li className="mb-2">
                <Link to="/questions" className="text-light text-decoration-none hover-underline">
                  DSA Questions
                </Link>
              </li>
              <li className="mb-2">
                <Link to="/interviews" className="text-light text-decoration-none hover-underline">
                  Interviews
                </Link>
              </li>
            </ul>
          </div>
          
          <div className="col-lg-3 col-md-6 mb-4">
            <h6 className="fw-semibold mb-3">Resources</h6>
            <ul className="list-unstyled">
              <li className="mb-2">
                <a href="#" className="text-light text-decoration-none hover-underline">
                  Placement Guide
                </a>
              </li>
              <li className="mb-2">
                <a href="#" className="text-light text-decoration-none hover-underline">
                  Resume Templates
                </a>
              </li>
              <li className="mb-2">
                <a href="#" className="text-light text-decoration-none hover-underline">
                  Coding Tips
                </a>
              </li>
              <li className="mb-2">
                <a href="#" className="text-light text-decoration-none hover-underline">
                  Interview Tips
                </a>
              </li>
            </ul>
          </div>
          
          <div className="col-lg-3 col-md-6 mb-4">
            <h6 className="fw-semibold mb-3">Contact Info</h6>
            <ul className="list-unstyled text-light">
              <li className="mb-2">
                <span className="d-flex align-items-center">
                  <span className="me-2">📧</span>
                  support@placementportal.com
                </span>
              </li>
              <li className="mb-2">
                <span className="d-flex align-items-center">
                  <span className="me-2">📱</span>
                  +1 (555) 123-4567
                </span>
              </li>
              <li className="mb-2">
                <span className="d-flex align-items-center">
                  <span className="me-2">🏢</span>
                  Campus Placement Cell
                </span>
              </li>
            </ul>
          </div>
        </div>
        
        <hr className="my-4 bg-white bg-opacity-25"/>
        
        <div className="row align-items-center">
          <div className="col-md-6 text-center text-md-start">
            <p className="mb-0 text-light">
              &copy; {new Date().getFullYear()} Placement Portal. All rights reserved.
            </p>
          </div>
          <div className="col-md-6 text-center text-md-end">
            <div className="d-flex justify-content-center justify-content-md-end gap-4">
              <a href="#" className="text-light text-decoration-none hover-underline">Privacy Policy</a>
              <a href="#" className="text-light text-decoration-none hover-underline">Terms of Service</a>
              <a href="#" className="text-light text-decoration-none hover-underline">Contact Us</a>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .hover-underline:hover {
          text-decoration: underline !important;
        }
      `}</style>
    </footer>
  );
}

export default Footer;