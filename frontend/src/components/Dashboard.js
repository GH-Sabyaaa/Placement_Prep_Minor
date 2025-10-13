import React from "react";
import { Link } from "react-router-dom";

function Dashboard() {
  return (
    <div className="container mt-5">
      <h2>Welcome to Placement Dashboard </h2>
      <p>Select a module to continue:</p>
      <div className="d-flex flex-column mt-4">
        <Link to="/companies" className="btn btn-outline-primary my-2"> Company List</Link>
        <Link to="/questions" className="btn btn-outline-success my-2"> DSA Question Bank</Link>
        <Link to="/interviews" className="btn btn-outline-warning my-2"> Interview Experiences</Link>
      </div>
    </div>
  );
}

export default Dashboard;
