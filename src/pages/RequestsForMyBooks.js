import React, { useEffect, useState } from "react";
import API from "../api";

export default function RequestsForMyBooks() {
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    API.get("/requests/for-my-books").then(res => setRequests(res.data));
  }, []);

  const updateStatus = async (id, status) => {
    await API.put(`/requests/${id}/status`, { status });
    setRequests(prev => prev.map(r => r._id === id ? { ...r, status } : r));
  };

  return (
    <div>
      <h2>Requests For My Books</h2>
      {requests.map(req => (
        <div key={req._id}>
          <p>{req.book?.title} - Requested by {req.requester?.username} - Status: {req.status}</p>
          <button onClick={() => updateStatus(req._id, "accepted")}>Accept</button>
          <button onClick={() => updateStatus(req._id, "declined")}>Decline</button>
        </div>
      ))}
    </div>
  );
}
