const Book = require("../models/Book");
const Student = require("../models/Student");
const LibraryAttendant = require("../models/LibraryAttendant");

// POST /books — Create a new book
const createBook = async (req, res) => {
  try {
    const book = await Book.create(req.body);
    res.status(201).json({ success: true, data: book });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// GET /books — Get all books (with author details populated)
const getAllBooks = async (req, res) => {
  try {
    const books = await Book.find()
      .populate("authors")       // fills in full author objects
      .populate("borrowedBy")    // fills in student details
      .populate("issuedBy");     // fills in attendant details
    res.status(200).json({ success: true, count: books.length, data: books });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET /books/:id — Get a single book
// IMPORTANT: If book is "OUT", response MUST include student, attendant, and returnDate
const getBookById = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id)
      .populate("authors")
      .populate("borrowedBy")
      .populate("issuedBy");

    if (!book) {
      return res.status(404).json({ success: false, message: "Book not found" });
    }

    // Check if the book is overdue (bonus feature)
    let isOverdue = false;
    if (book.status === "OUT" && book.returnDate) {
      isOverdue = new Date() > new Date(book.returnDate);
    }

    res.status(200).json({
      success: true,
      data: book,
      isOverdue, // bonus: tells if book is past due date
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// PUT /books/:id — Update a book
const updateBook = async (req, res) => {
  try {
    const book = await Book.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!book) {
      return res.status(404).json({ success: false, message: "Book not found" });
    }
    res.status(200).json({ success: true, data: book });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// DELETE /books/:id — Delete a book
const deleteBook = async (req, res) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);
    if (!book) {
      return res.status(404).json({ success: false, message: "Book not found" });
    }
    res.status(200).json({ success: true, message: "Book deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// POST /books/:id/borrow — Borrow a book
const borrowBook = async (req, res) => {
  try {
    const { studentId, attendantId, returnDate } = req.body;

    // Step 1: Find the book
    const book = await Book.findById(req.params.id);
    if (!book) {
      return res.status(404).json({ success: false, message: "Book not found" });
    }

    // Step 2: Check if the book is available
    if (book.status === "OUT") {
      return res.status(400).json({ success: false, message: "Book is already borrowed" });
    }

    // Step 3: Check that the student and attendant exist
    const student = await Student.findById(studentId);
    if (!student) {
      return res.status(404).json({ success: false, message: "Student not found" });
    }

    const attendant = await LibraryAttendant.findById(attendantId);
    if (!attendant) {
      return res.status(404).json({ success: false, message: "Attendant not found" });
    }

    // Step 4: Update the book record
    book.status = "OUT";
    book.borrowedBy = studentId;
    book.issuedBy = attendantId;
    book.returnDate = returnDate;
    await book.save();

    // Step 5: Return the updated book with full details
    const updatedBook = await Book.findById(book._id)
      .populate("authors")
      .populate("borrowedBy")
      .populate("issuedBy");

    res.status(200).json({ success: true, message: "Book borrowed successfully", data: updatedBook });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// POST /books/:id/return — Return a book
const returnBook = async (req, res) => {
  try {
    // Step 1: Find the book
    const book = await Book.findById(req.params.id);
    if (!book) {
      return res.status(404).json({ success: false, message: "Book not found" });
    }

    // Step 2: Check if the book is actually borrowed
    if (book.status === "IN") {
      return res.status(400).json({ success: false, message: "Book is not currently borrowed" });
    }

    // Step 3: Reset all borrow-related fields
    book.status = "IN";
    book.borrowedBy = null;
    book.issuedBy = null;
    book.returnDate = null;
    await book.save();

    res.status(200).json({ success: true, message: "Book returned successfully", data: book });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { createBook, getAllBooks, getBookById, updateBook, deleteBook, borrowBook, returnBook };
