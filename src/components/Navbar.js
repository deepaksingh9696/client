import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav style={{ padding: "10px", background: "#eee" }}>
      <Link to="/">All Books</Link> |{" "}
      {token && (
        <>
          <Link to="/my-books">My Books</Link> |{" "}
          <Link to="/my-requests">My Requests</Link> |{" "}
          <Link to="/requests-for-my-books">Requests for My Books</Link> |{" "}
          <button onClick={handleLogout}>Logout</button>
        </>
      )}
      {!token && (
        <>
          <Link to="/login">Login</Link> | <Link to="/signup">Signup</Link>
        </>
      )}
    </nav>
  );
}
