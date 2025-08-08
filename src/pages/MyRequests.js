import React, { useEffect, useState } from "react";
import API from "../api";

export default function MyRequests() {
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    API.get("/requests/my").then(res => setRequests(res.data));
  }, []);

  return (
    <div>
      <h2>My Requests</h2>
      {requests.map(req => (
        <div key={req._id}>
          <p>{req.book?.title} - Status: {req.status}</p>
        </div>
      ))}
    </div>
  );
}
