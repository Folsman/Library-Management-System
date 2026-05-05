const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Book title is required"],
    },
    isbn: {
      type: String,
      unique: true,
    },
    // A book can have multiple authors — array of references to Author
    authors: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Author",
      },
    ],
    // Status tells us if the book is on the shelf ("IN") or borrowed ("OUT")
    status: {
      type: String,
      enum: ["IN", "OUT"],
      default: "IN",
    },
    // Who currently has the book? (null if available)
    borrowedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Student",
      default: null,
    },
    // Which attendant issued the book?
    issuedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "LibraryAttendant",
      default: null,
    },
    // When should the book be returned?
    returnDate: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Book", bookSchema);
