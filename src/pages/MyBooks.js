import React, { useState, useEffect } from "react";
import API from "../api";

export default function MyBooks() {
  const [books, setBooks] = useState([]);
  const [form, setForm] = useState({ title: "", author: "", condition: "" });
  const [file, setFile] = useState(null);

  const loadBooks = () => API.get("/books/my").then(res => setBooks(res.data));

  useEffect(() => {
    loadBooks();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("title", form.title);
    formData.append("author", form.author);
    formData.append("condition", form.condition);
    if (file) formData.append("image", file);
    await API.post("/books", formData);
    loadBooks();
  };

  return (
    <div>
      <h2>My Books</h2>
      <form onSubmit={handleSubmit}>
        <input name="title" placeholder="Title" onChange={(e) => setForm({ ...form, title: e.target.value })} />
        <input name="author" placeholder="Author" onChange={(e) => setForm({ ...form, author: e.target.value })} />
        <input name="condition" placeholder="Condition" onChange={(e) => setForm({ ...form, condition: e.target.value })} />
        <input type="file" onChange={(e) => setFile(e.target.files[0])} />
        <button type="submit">Add Book</button>
      </form>
      {books.map(book => (
        <div key={book._id}>
          <h3>{book.title}</h3>
        </div>
      ))}
    </div>
  );
}
