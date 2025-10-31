import React from "react";

export default function Employee({ account, onSelectEmployee }) {
  const employees = [
    { id: 1, name: "Hoa", age: 20 },
    { id: 2, name: "Khánh", age: 25 },
    { id: 3, name: "Tú", age: 22 },
  ];

  return (
    <div className="container mt-5">
      <h2 className="text-center text-success mb-4">Employee List</h2>
      {account && (
        <p className="text-center text-muted">
          Logged in as: <strong>{account.email}</strong>
        </p>
      )}

      <table className="table table-bordered table-hover shadow-sm">
        <thead className="table-primary">
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Age</th>
            <th>Detail</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((emp) => (
            <tr key={emp.id}>
              <td>{emp.id}</td>
              <td>{emp.name}</td>
              <td>{emp.age}</td>
              <td>
                <button
                  className="btn btn-info btn-sm"
                  onClick={() => onSelectEmployee(emp)}
                >
                  Detail
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
