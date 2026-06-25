const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true
    },

    author: {
      type: String,
      required: true
    },

    category: {
      type: String,
      required: true
    },

    isbn: {
      type: String,
      unique: true,
      required: true
    },

    quantity: {
      type: Number,
      required: true
    },

    available: {
      type: Number,
      required: true
    },
    image: {
      type: String,
      default: ""
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Book", bookSchema);