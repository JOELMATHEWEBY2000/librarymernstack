const express = require("express");

const router = express.Router();

const {
  issueBook,
  returnBook,
  getIssues,
  deleteIssue
} = require("../controllers/issueController");

router.post("/", issueBook);

router.put("/return/:id", returnBook);

router.get("/", getIssues);

router.delete("/:id", deleteIssue);

module.exports = router;