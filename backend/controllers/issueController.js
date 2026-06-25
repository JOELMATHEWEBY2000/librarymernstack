const Issue = require("../models/Issue");
const Book = require("../models/Book");

exports.issueBook = async (req, res) => {

  const { memberId, bookId } = req.body;

  const book =
    await Book.findById(bookId);

  if (!book || book.available <= 0) {
    return res.status(400).json({
      message: "Book unavailable"
    });
  }

  book.available--;

  await book.save();

  const issue =
    await Issue.create({
      member: memberId,
      book: bookId
    });

  res.status(201).json(issue);
};

exports.returnBook = async (req, res) => {

  const issue =
    await Issue.findById(req.params.id);

  if (!issue) {
    return res.status(404).json({
      message: "Issue record not found"
    });
  }

  issue.status = "Returned";

  issue.returnDate = new Date();

  await issue.save();

  const book =
    await Book.findById(issue.book);

  book.available++;

  await book.save();

  res.json({
    message: "Book returned"
  });
};

exports.getIssues = async (req, res) => {

  const issues =
    await Issue.find()
      .populate("member")
      .populate("book");

  res.json(issues);
};

exports.deleteIssue = async (req, res) => {
  try {
    const issue = await Issue.findById(req.params.id);

    if (!issue) {
      return res.status(404).json({
        message: "Issue not found"
      });
    }

    await Issue.findByIdAndDelete(req.params.id);

    res.json({
      message: "Issue deleted successfully"
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};