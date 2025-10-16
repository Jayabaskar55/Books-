// backend/models/Book.js
const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema({
  title: { type: String, required: true },
  author: { type: String, required: true },
  description: String,
  amount: Number,
  pdfFile: { type: String, required: true },      // store file path or base64
  coverImage: String,                             // store file path or base64
});

module.exports = mongoose.model("Book", bookSchema);
