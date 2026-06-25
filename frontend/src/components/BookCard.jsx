import { Link } from "react-router-dom";
import "./BookCard.css";

function BookCard({ book, onDelete }) {
return ( <div className="col-lg-4 col-md-6 col-sm-12 mb-4">


  <div className="card book-card h-100">

    {book.image && (
      <img
        src={`http://localhost:5000/uploads/books/${book.image}`}
        alt={book.title}
        className="book-image"
      />
    )}

    <div className="card-body">

      <h4 className="book-title">
        {book.title}
      </h4>

      <p className="book-info">
        <strong>Author:</strong> {book.author}
      </p>

      <p className="book-info">
        <strong>Category:</strong> {book.category}
      </p>

      <p className="book-info">
        <strong>Quantity:</strong> {book.quantity}
      </p>

      <p className="book-info">
        <strong>Available:</strong>

        <span
          className={
            book.available > 2
              ? "available-count"
              : "low-stock"
          }
        >
          {" "}
          {book.available}
        </span>
      </p>

      <p className="book-date">
        <strong>Added:</strong>{" "}
        {new Date(book.createdAt).toLocaleDateString()}
      </p>

      <div className="book-actions">

        <Link
          to={`/books/edit/${book._id}`}
          className="btn btn-warning"
        >
          Edit
        </Link>

        <button
          className="btn btn-danger"
          onClick={() => onDelete(book._id)}
        >
          Delete
        </button>

      </div>

    </div>

  </div>

</div>

);
}

export default BookCard;
