// backend/routes/booksRoutes.js
const express = require("express");
const router = express.Router();
const upload = require("../middleware/upload");
const { addBook, getBooks, getBookPDF, deleteBook } = require("../controllers/booksController");

// Add book (PDF + cover)
router.post("/add", upload.fields([
  { name: "pdfFile", maxCount: 1 },
  { name: "coverImage", maxCount: 1 }
]), addBook);

// Get all books
router.get("/all", getBooks);

// Download PDF
router.get("/pdf/:id", getBookPDF);

// Delete book
router.delete("/:id", deleteBook);

module.exports = router;
