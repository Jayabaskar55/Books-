// backend/controllers/booksController.js
const Book = require("../models/Book");
const fs = require("fs");

// Add Book
const addBook = async (req, res) => {
  try {
    const { title, author, description, amount } = req.body;

    // Get file paths
    const pdfFile = req.files.pdfFile ? req.files.pdfFile[0].path : null;
    const coverImage = req.files.coverImage ? req.files.coverImage[0].path : null;

    if (!title || !author || !pdfFile) {
      return res.status(400).json({ message: "Title, author and PDF required" });
    }

    const book = new Book({
      title,
      author,
      description,
      amount,
      pdfFile: pdfFile.replace(/\\/g, "/"), // Windows path fix
      coverImage: coverImage ? coverImage.replace(/\\/g, "/") : null,
    });

    await book.save();
    res.status(201).json(book);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server Error" });
  }
};

// Get all books
const getBooks = async (req, res) => {
  try {
    const books = await Book.find();
    res.json(books);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server Error" });
  }
};

// Download PDF
const getBookPDF = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book || !book.pdfFile) return res.status(404).json({ message: "PDF not found" });
    res.download(book.pdfFile);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server Error" });
  }
};

// Delete Book
const deleteBook = async (req, res) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);
    if (!book) return res.status(404).json({ message: "Book not found" });

    // Delete files
    if (book.pdfFile) fs.unlinkSync(book.pdfFile);
    if (book.coverImage) fs.unlinkSync(book.coverImage);

    res.json({ message: "Book deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server Error" });
  }
};

module.exports = { addBook, getBooks, getBookPDF, deleteBook };
