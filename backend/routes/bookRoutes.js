const express = require("express");
const router = express.Router();

const upload = require("../middleware/uploadMiddleware");

const {
  addBook,
  getBooks,
  getBook,
  updateBook,
  deleteBook
} = require("../controllers/bookController");

router.post(
  "/",
  upload.single("image"),
  addBook
);

router.get("/", getBooks);

router.get("/:id", getBook);

router.put(
  "/:id",
  upload.single("image"),
  updateBook
);

router.delete("/:id", deleteBook);

module.exports = router;