import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import api from "../api/api";

function ManageBooks() {
  const [form, setForm] = useState({
    title: "",
    author: "",
    description: "",
    amount: "",
  });
  const [pdfFile, setPdfFile] = useState(null);
  const [coverFile, setCoverFile] = useState(null);
  const [books, setBooks] = useState([]);
  const [user, setUser] = useState(null);

  const navigate = useNavigate();

  // Check admin access
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      setUser(parsedUser);
      if (parsedUser.role !== "admin") {
        toast.error("Access denied. Admins only.");
        navigate("/dashboard/home");
      }
    } else {
      toast.error("Please login first");
      navigate("/");
    }
  }, [navigate]);

  // Fetch all books
  const fetchBooks = async () => {
    try {
      const res = await api.get("/books/all");
      setBooks(res.data);
    } catch (err) {
      console.error("Failed to fetch books:", err);
      toast.error("Failed to fetch books");
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Add new book
  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    if (!token) return toast.error("Please login again");
    if (!pdfFile) return toast.error("Please select a PDF file");

    try {
      const formData = new FormData();
      formData.append("title", form.title);
      formData.append("author", form.author);
      formData.append("description", form.description);
      formData.append("amount", form.amount);
      formData.append("pdfFile", pdfFile);
      if (coverFile) formData.append("coverImage", coverFile);

      await api.post("/books/add", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          // Remove Content-Type; Axios sets it automatically for FormData
        },
      });

      toast.success("Book added successfully!");
      setForm({ title: "", author: "", description: "", amount: "" });
      setPdfFile(null);
      setCoverFile(null);
      fetchBooks();
    } catch (err) {
      console.error("AddBook Error:", err);
      toast.error(err.response?.data?.message || "Failed to add book");
    }
  };

  // Delete a book
  const handleDelete = async (bookId) => {
    const token = localStorage.getItem("token");
    if (!window.confirm("Are you sure you want to delete this book?")) return;

    try {
      await api.delete(`/books/${bookId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      toast.success("Book deleted successfully!");
      fetchBooks();
    } catch (err) {
      console.error("DeleteBook Error:", err);
      toast.error(err.response?.data?.message || "Failed to delete book");
    }
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-950 text-green-500 p-6">
      {/* Add Book Form */}
      <div className="max-w-lg mx-auto bg-gray-800 p-6 rounded-lg shadow-lg mb-10">
        <h2 className="text-2xl font-bold text-pink-500 mb-4 text-center">
          ➕ Add New Book
        </h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="title"
            placeholder="Book Title"
            value={form.title}
            onChange={handleChange}
            className="w-full p-3 mb-3 rounded bg-gray-700 text-white border border-gray-600"
            required
          />

          <input
            type="text"
            name="author"
            placeholder="Author"
            value={form.author}
            onChange={handleChange}
            className="w-full p-3 mb-3 rounded bg-gray-700 text-white border border-gray-600"
            required
          />

          <textarea
            name="description"
            placeholder="Description"
            value={form.description}
            onChange={handleChange}
            className="w-full p-3 mb-3 rounded bg-gray-700 text-white border border-gray-600"
            rows="4"
          />

          <input
            type="number"
            name="amount"
            placeholder="Price / Amount"
            value={form.amount}
            onChange={handleChange}
            className="w-full p-3 mb-3 rounded bg-gray-700 text-white border border-gray-600"
            required
          />

          {/* PDF Upload */}
          <div className="mb-4">
            <label className="text-gray-400 mb-1 block">Upload PDF</label>
            <div className="flex items-center gap-2">
              <label className="bg-pink-600 hover:bg-pink-700 text-green-500 px-4 py-2 rounded cursor-pointer transition">
                Choose PDF
                <input
                  type="file"
                  accept=".pdf"
                  onChange={(e) => setPdfFile(e.target.files[0])}
                  className="hidden"
                  required
                />
              </label>
              <span className="text-gray-300">
                {pdfFile ? pdfFile.name : "No file chosen"}
              </span>
            </div>
          </div>

          {/* Cover Image Upload */}
          <div className="mb-4">
            <label className="text-gray-400 mb-1 block">Cover Image</label>
            <div className="flex items-center gap-2">
              <label className="bg-pink-600 hover:bg-pink-700 text-green-500 px-4 py-2 rounded cursor-pointer transition">
                Choose Image
                <input
                  type="file"
                  accept=".jpg,.png"
                  onChange={(e) => setCoverFile(e.target.files[0])}
                  className="hidden"
                />
              </label>
              <span className="text-gray-300">
                {coverFile ? coverFile.name : "No file chosen"}
              </span>
            </div>

            {/* Optional Cover Preview */}
            {coverFile && (
              <img
                src={URL.createObjectURL(coverFile)}
                alt="Preview"
                className="w-32 h-32 object-cover rounded mt-2"
              />
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-pink-600 hover:bg-pink-700 text-green-500 py-3 rounded font-semibold"
          >
            Add Book
          </button>
        </form>
      </div>

      {/* All Books */}
      <h2 className="text-2xl text-center text-pink-500 mb-6">📚 All Books</h2>
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
        {books.length === 0 && (
          <p className="text-center text-gray-400 col-span-full">
            No books available.
          </p>
        )}

        {books.map((book) => {
          const hasCoverImage =
            book.coverImage && book.coverImage.startsWith("data:image");

          book.pdfFile && book.pdfFile.startsWith("data:application/pdf");
          return (
            <div
              key={book._id}
              className="bg-gray-800 p-4 rounded-lg border border-gray-700 shadow-lg"
            >
              <img
                src={
                  hasCoverImage
                    ? book.coverImage
                    : "https://via.placeholder.com/300x200?text=Book+Cover"
                }
                alt={book.title}
                className="w-full h-48 object-cover rounded mb-4"
              />
              <h2 className="text-xl font-semibold text-yellow-400">
                {book.title}
              </h2>
              <p className="text-gray-300 mb-2">Author: {book.author}</p>
              <p className="text-gray-300 mb-2">Price: ${book.amount}</p>

              <button
                onClick={() => handleDelete(book._id)}
                className="mt-2 bg-red-600 px-4 py-2 rounded text-green-500 hover:bg-red-700 block w-full"
              >
                Delete Book
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default ManageBooks;
