import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import API from "../services/api";

function AddBook() {
const navigate = useNavigate();

const [book, setBook] = useState({
title: "",
author: "",
category: "",
isbn: "",
quantity: "",
available: ""
});

const [image, setImage] = useState(null);

const handleChange = (e) => {
setBook({
...book,
[e.target.name]: e.target.value
});
};

const submit = async (e) => {
e.preventDefault();


try {
  const formData = new FormData();

  Object.keys(book).forEach((key) => {
    formData.append(key, book[key]);
  });

  if (image) {
    formData.append("image", image);
  }

  await API.post(
    "/books",
    formData,
    {
      headers: {
        "Content-Type":
          "multipart/form-data"
      }
    }
  );

  alert("Book Added Successfully");
  navigate("/books");

} catch (error) {
  console.log(error);

  alert(
    error.response?.data?.message ||
    "Failed to add book"
  );
}


};

return (
<> <Navbar />


  <div className="container mt-4">

    <div className="card shadow p-4">

      <h2 className="mb-4">
        Add New Book
      </h2>

      <form onSubmit={submit}>

        <div className="mb-3">
          <label className="form-label">
            Book Title
          </label>

          <input
            type="text"
            name="title"
            value={book.title}
            onChange={handleChange}
            className="form-control"
            placeholder="Enter book title"
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">
            Author
          </label>

          <input
            type="text"
            name="author"
            value={book.author}
            onChange={handleChange}
            className="form-control"
            placeholder="Enter author name"
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">
            Category
          </label>

          <input
            type="text"
            name="category"
            value={book.category}
            onChange={handleChange}
            className="form-control"
            placeholder="Enter category"
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">
            ISBN
          </label>

          <input
            type="text"
            name="isbn"
            value={book.isbn}
            onChange={handleChange}
            className="form-control"
            placeholder="Enter ISBN number"
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">
            Quantity
          </label>

          <input
            type="number"
            name="quantity"
            value={book.quantity}
            onChange={handleChange}
            className="form-control"
            placeholder="Enter quantity"
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">
            Available Copies
          </label>

          <input
            type="number"
            name="available"
            value={book.available}
            onChange={handleChange}
            className="form-control"
            placeholder="Enter available copies"
            required
          />
        </div>

        <div className="mb-4">
          <label className="form-label">
            Book Cover Image
          </label>

          <input
            type="file"
            accept="image/*"
            className="form-control"
            onChange={(e) =>
              setImage(
                e.target.files[0]
              )
            }
          />
        </div>

        <button
          type="submit"
          className="btn btn-primary"
        >
          Save Book
        </button>

      </form>

    </div>

  </div>
</>

);
}

export default AddBook;
