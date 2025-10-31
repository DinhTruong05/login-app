import React from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  if (!user) {
    return (
      <div className="container mt-5 text-center">
        <h3>Bạn chưa đăng nhập!</h3>
        <button className="btn btn-warning mt-3" onClick={() => navigate("/")}>
          Quay lại trang Login
        </button>
      </div>
    );
  }

  return (
    <div className="container mt-5 text-center">
      <h2>Chào mừng, {user.email} </h2>
      <p>Đăng nhập thành công!</p>
      <button className="btn btn-danger mt-3" onClick={handleLogout}>
        Đăng xuất
      </button>
    </div>
  );
}
