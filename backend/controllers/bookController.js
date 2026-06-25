const Book = require("../models/Book");

exports.addBook = async (req, res) => {
  try {
    const book = await Book.create({
      title: req.body.title,
      author: req.body.author,
      category: req.body.category,
      isbn: req.body.isbn,
      quantity: req.body.quantity,
      available: req.body.quantity,
      image: req.file
        ? req.file.filename
        : ""
    });

    res.status(201).json(book);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

exports.getBooks = async (req, res) => {
  const books = await Book.find();

  res.json(books);
};

exports.getBook = async (req, res) => {
  const book =
    await Book.findById(req.params.id);

  res.json(book);
};

exports.updateBook = async (req, res) => {
  try {
    console.log(req.body);
    console.log(req.file);

    const data = {
      title: req.body.title,
      author: req.body.author,
      category: req.body.category,
      isbn: req.body.isbn,
      quantity: req.body.quantity,
      available: req.body.available
    };

    if (req.file) {
      data.image = req.file.filename;
    }

    const book = await Book.findByIdAndUpdate(
      req.params.id,
      data,
      { new: true }
    );

    res.json(book);
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: error.message
    });
  }
};

exports.deleteBook = async (req, res) => {

  await Book.findByIdAndDelete(
    req.params.id
  );

  res.json({
    message: "Book deleted"
  });
};