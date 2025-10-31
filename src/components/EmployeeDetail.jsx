import React from "react";
import { useNavigate } from "react-router-dom";

export default function EmployeeDetail({ employee }) {
  const navigate = useNavigate();

  if (!employee) {
    return (
      <div className="container mt-5 text-center">
        <h4 className="text-danger">No employee selected!</h4>
        <button className="btn btn-secondary mt-3" onClick={() => navigate("/employee")}>
          Back to Employee List
        </button>
      </div>
    );
  }

  return (
    <div className="container mt-5 p-4 bg-white shadow rounded" style={{ maxWidth: "400px" }}>
      <h3 className="text-center text-primary mb-4">Employee Detail</h3>
      <p><strong>ID:</strong> {employee.id}</p>
      <p><strong>Name:</strong> {employee.name}</p>
      <p><strong>Age:</strong> {employee.age}</p>

      <button className="btn btn-outline-primary w-100 mt-3" onClick={() => navigate("/employee")}>
        Back to List
      </button>
    </div>
  );
}
