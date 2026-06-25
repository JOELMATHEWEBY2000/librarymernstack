const mongoose = require("mongoose");

const issueSchema = new mongoose.Schema(
  {
    member: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Member"
    },

    book: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Book"
    },

    issueDate: {
      type: Date,
      default: Date.now
    },

    returnDate: {
      type: Date
    },

    status: {
      type: String,
      enum: ["Issued", "Returned"],
      default: "Issued"
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Issue", issueSchema);
