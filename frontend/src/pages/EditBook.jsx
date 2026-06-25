import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import API from "../services/api";

function EditBook() {
const { id } = useParams();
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

useEffect(() => {
loadBook();
}, []);

const loadBook = async () => {
try {
const res = await API.get(`/books/${id}`);
setBook(res.data);
} catch (error) {
console.log(error);
}
};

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

  await API.put(
    `/books/${id}`,
    formData,
    {
      headers: {
        "Content-Type":
          "multipart/form-data"
      }
    }
  );

  alert("Book Updated");
  navigate("/books");

} catch (error) {
  console.log(error);
}


};

return (
<> <Navbar />


  <div className="container mt-4">

    <div className="card p-4">

      <h2>Edit Book</h2>

      <form onSubmit={submit}>

        <input
          type="text"
          name="title"
          value={book.title}
          className="form-control mb-3"
          placeholder="Title"
          onChange={handleChange}
        />

        <input
          type="text"
          name="author"
          value={book.author}
          className="form-control mb-3"
          placeholder="Author"
          onChange={handleChange}
        />

        <input
          type="text"
          name="category"
          value={book.category}
          className="form-control mb-3"
          placeholder="Category"
          onChange={handleChange}
        />

        <input
          type="text"
          name="isbn"
          value={book.isbn}
          className="form-control mb-3"
          placeholder="ISBN"
          onChange={handleChange}
        />

        <input
          type="number"
          name="quantity"
          value={book.quantity}
          className="form-control mb-3"
          placeholder="Quantity"
          onChange={handleChange}
        />

        <input
          type="number"
          name="available"
          value={book.available}
          className="form-control mb-3"
          placeholder="Available"
          onChange={handleChange}
        />

        {book.image && (
          <img
            src={`http://localhost:5000/uploads/books/${book.image}`}
            alt={book.title}
            width="150"
            className="mb-3 d-block"
          />
        )}

        <input
          type="file"
          className="form-control mb-3"
          accept="image/*"
          onChange={(e) =>
            setImage(
              e.target.files[0]
            )
          }
        />

        <button
          className="btn btn-warning"
        >
          Update Book
        </button>

      </form>

    </div>

  </div>
</>


);
}

export default EditBook;
