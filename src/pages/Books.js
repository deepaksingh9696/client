import React, { useEffect, useState } from "react";
import API from "../api";

export default function Books() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    API.get("/books").then(res => setBooks(res.data));
  }, []);

  const requestBook = async (id) => {
    await API.post(`/requests/${id}`);
    alert("Request sent");
  };

  return (
    <div className="max-w-4xl mx-auto p-4">
      <h2 className="text-3xl font-semibold mb-6 text-center text-gray-800">All Books</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {books.map(book => (
          <div 
            key={book._id} 
            className="bg-white p-4 rounded shadow hover:shadow-lg transition-shadow"
          >
            <h3 className="text-xl font-bold text-gray-900">{book.title} <span className="text-gray-600 font-normal">- {book.author}</span></h3>
            <p className="text-gray-700 my-2">Condition: <span className="font-medium">{book.condition}</span></p>
            {book.image && (
              <img 
                src={`http://localhost:5000/${book.image}`} 
                alt={book.title} 
                className="w-full h-48 object-cover rounded mb-3"
              />
            )}
            <button
              onClick={() => requestBook(book._id)}
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
            >
              Request
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
