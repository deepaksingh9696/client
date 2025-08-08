import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Books from "./pages/Books";
import MyBooks from "./pages/MyBooks";
import MyRequests from "./pages/MyRequests";
import RequestsForMyBooks from "./pages/RequestsForMyBooks";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <div className="min-h-screen bg-gray-50 py-8 px-4 md:px-16">
        <Routes>
          <Route path="/" element={<Books />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route path="/my-books" element={<MyBooks />} />
          <Route path="/my-requests" element={<MyRequests />} />
          <Route path="/requests-for-my-books" element={<RequestsForMyBooks />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
