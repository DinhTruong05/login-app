import React, { useState } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import Login from "./components/Login";
import Employee from "./components/Employee";
import EmployeeDetail from "./components/EmployeeDetail";
import "bootstrap/dist/css/bootstrap.min.css";

export default function App() {
  const [account, setAccount] = useState(null);
  const [selectedEmployee, setSelectedEmployee] = useState(null);

  const navigate = useNavigate();

  // Hàm xử lý khi login thành công
  const handleLogin = (email, password) => {
    if (email === "admin@gmail.com" && password === "letmein") {
      setAccount({ email });
      navigate("/employee");
    } else {
      alert("Sai tài khoản hoặc mật khẩu!");
    }
  };

  return (
    <Routes>
      <Route path="/" element={<Login onLogin={handleLogin} />} />
      <Route
        path="/employee"
        element={
          <Employee
            account={account}
            onSelectEmployee={(emp) => {
              setSelectedEmployee(emp);
              navigate("/employee-detail");
            }}
          />
        }
      />
      <Route
        path="/employee-detail"
        element={<EmployeeDetail employee={selectedEmployee} />}
      />
    </Routes>
  );
}
