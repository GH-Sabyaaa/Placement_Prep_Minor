import React from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  const isActiveRoute = (path) => {
    return location.pathname === path;
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm border-bottom">
      <div className="container">
        {/* Brand Logo */}
        <Link className="navbar-brand fw-bold text-primary" to={token ? "/dashboard" : "/"}>
          <div className="d-flex align-items-center">
            <div className="bg-primary rounded-circle d-flex align-items-center justify-content-center me-2" 
                 style={{width: '32px', height: '32px'}}>
              <i className="bi bi-briefcase text-white"></i>
            </div>
            <span>PlacementPortal</span>
          </div>
        </Link>

        {/* Mobile Toggle */}
        <button 
          className="navbar-toggler border-0"
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navigation Items */}
        <div className="collapse navbar-collapse" id="navbarNav">
          {/* Main Navigation - Only show when logged in */}
          {token && (
            <ul className="navbar-nav me-auto">
              <li className="nav-item mx-1">
                <Link 
                  className={`nav-link rounded-pill px-3 ${isActiveRoute("/dashboard") ? "bg-primary text-white" : "text-dark"}`}
                  to="/dashboard"
                >
                  <i className="bi bi-house me-1"></i>
                  Dashboard
                </Link>
              </li>
              <li className="nav-item mx-1">
                <Link 
                  className={`nav-link rounded-pill px-3 ${isActiveRoute("/companies") ? "bg-primary text-white" : "text-dark"}`}
                  to="/companies"
                >
                  <i className="bi bi-building me-1"></i>
                  Companies
                </Link>
              </li>
              <li className="nav-item mx-1">
                <Link 
                  className={`nav-link rounded-pill px-3 ${isActiveRoute("/questions") ? "bg-primary text-white" : "text-dark"}`}
                  to="/questions"
                >
                  <i className="bi bi-code-square me-1"></i>
                  DSA Questions
                </Link>
              </li>
              <li className="nav-item mx-1">
                <Link 
                  className={`nav-link rounded-pill px-3 ${isActiveRoute("/interviews") ? "bg-primary text-white" : "text-dark"}`}
                  to="/interviews"
                >
                  <i className="bi bi-chat-left-text me-1"></i>
                  Interviews
                </Link>
              </li>
            </ul>
          )}

          {/* Auth Navigation */}
          <ul className="navbar-nav">
            {token ? (
              <li className="nav-item">
                <button 
                  className="btn btn-outline-primary btn-sm rounded-pill px-3"
                  onClick={handleLogout}
                >
                  <i className="bi bi-box-arrow-right me-1"></i>
                  Logout
                </button>
              </li>
            ) : (
              <div className="d-flex gap-2">
                <li className="nav-item">
                  <Link 
                    className={`btn btn-outline-primary btn-sm rounded-pill px-3 ${isActiveRoute("/") ? "active" : ""}`}
                    to="/login"
                  >
                    <i className="bi bi-box-arrow-in-right me-1"></i>
                    Login
                  </Link>
                </li>
                <li className="nav-item">
                  <Link 
                    className={`btn btn-primary btn-sm rounded-pill px-3 ${isActiveRoute("/register") ? "active" : ""}`}
                    to="/register"
                  >
                    <i className="bi bi-person-plus me-1"></i>
                    Register
                  </Link>
                </li>
              </div>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;