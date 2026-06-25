import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import BookCard from "../components/BookCard";
import API from "../services/api";

function Books() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    loadBooks();
  }, []);

  const loadBooks = async () => {
    try {
      const res = await API.get("/books");
      setBooks(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const deleteBook = async (id) => {
    if (!window.confirm("Delete this book?")) {
      return;
    }

    await API.delete(`/books/${id}`);
    loadBooks();
  };

  return (
    <>
      <Navbar />

      <div className="container mt-4">

        <div className="d-flex justify-content-between mb-3">
          <h2>Books</h2>

          <a
            href="/books/add"
            className="btn btn-success"
          >
            Add Book
          </a>
        </div>

        <div className="row g-4">
          {books.map((book) => (
            <BookCard
              key={book._id}
              book={book}
              onDelete={deleteBook}
            />
          ))}
        </div>

      </div>
    </>
  );
}

export default Books;