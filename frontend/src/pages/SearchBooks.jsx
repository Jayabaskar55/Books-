import { useState, useEffect } from "react";
import api from "../api/api";

function SearchBooks() {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState([]);
  const [selectedBook, setSelectedBook] = useState(null);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [paymentType, setPaymentType] = useState("cash"); // cash or number
  const [paymentAmount, setPaymentAmount] = useState("");

  // Fetch all books on page load
  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const res = await api.get("/books/all");
        setBooks(res.data);
      } catch (err) {
        console.error("Failed to fetch books:", err);
      }
    };
    fetchBooks();
  }, []);

  const handleKeyDown = (e) => {
    if (e.key === "Enter") e.preventDefault();
  };

  const filteredBooks = books.filter((book) =>
    book.title.toLowerCase().includes(query.toLowerCase())
  );

  // Open payment modal for selected book
  const handleDownloadClick = (book) => {
    setSelectedBook(book);
    setPaymentAmount(book.amount);
    setShowPaymentModal(true);
  };

  // Confirm payment
  const handlePaymentConfirm = () => {
    // In a real app, integrate payment gateway here
    alert(`Payment successful: $${paymentAmount} via ${paymentType}`);
    setShowPaymentModal(false);

    // Trigger download
    const pdfUrl = `http://localhost:5000/${selectedBook.pdfFile}`;
    const link = document.createElement("a");
    link.href = pdfUrl;
    link.download = `${selectedBook.title}.pdf`;
    link.click();
    setSelectedBook(null);
  };

  return (
    <div className="min-h-screen bg-gray-950 text-green-500 relative overflow-hidden">
      {/* Background Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-10"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?auto=format&fit=crop&w=1470&q=80')",
        }}
      />
      <div className="relative z-10 p-6">
        <h1 className="text-3xl font-bold text-pink-500 mb-6 text-center">
          🔍 Explore Programming Books
        </h1>

        {/* Search Input */}
        <div className="flex justify-center gap-4 mb-8 flex-wrap">
          <input
            type="text"
            placeholder="Search by title..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            className="w-full md:w-1/2 p-3 rounded bg-gray-800 text-green-500 placeholder-gray-400 outline-none border border-gray-700 focus:ring-2 focus:ring-pink-500"
          />
        </div>

        {/* Book Cards */}
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
          {filteredBooks.length === 0 && (
            <p className="text-center text-gray-400 col-span-full">
              No books available.
            </p>
          )}

          {filteredBooks.map((book) => {
            const coverUrl = book.coverImage
              ? `http://localhost:5000/${book.coverImage}`
              : "https://via.placeholder.com/300x200?text=Book+Cover";

            return (
              <div
                key={book._id}
                className="bg-gray-800 p-4 rounded-lg border border-gray-700 shadow-lg"
              >
                {/* Cover Image */}
                <img
                  src={coverUrl}
                  alt={book.title}
                  className="w-full h-48 object-cover rounded mb-4"
                />

                {/* Book Info */}
                <h2 className="text-xl font-semibold text-yellow-400 mb-1">
                  {book.title}
                </h2>
                <p className="text-gray-300 mb-1">Author: {book.author}</p>
                <p className="text-gray-300 mb-2">Price: ${book.amount}</p>
                {book.description && (
                  <p className="text-gray-400 mb-2 line-clamp-3">
                    {book.description}
                  </p>
                )}

                {/* Download Button */}
                {book.pdfFile && (
                  <button
                    onClick={() => handleDownloadClick(book)}
                    className="mt-2 bg-blue-600 px-4 py-2 rounded text-green-500 hover:bg-blue-700 block w-full"
                  >
                    Download PDF
                  </button>
                )}
              </div>
            );
          })}
        </div>

        {/* Payment Modal */}
        {showPaymentModal && selectedBook && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
            <div className="bg-gray-800 p-6 rounded-lg shadow-lg w-80">
              <h2 className="text-xl text-pink-500 font-bold mb-4 text-center">
                Payment for "{selectedBook.title}"
              </h2>

              <p className="text-gray-300 mb-2">
                Amount: ${selectedBook.amount}
              </p>

              <div className="mb-4">
                <label className="text-gray-300 mb-1 block">Payment Type</label>
                <select
                  value={paymentType}
                  onChange={(e) => setPaymentType(e.target.value)}
                  className="w-full p-2 rounded bg-gray-700 text-green-500 border border-gray-600"
                >
                  <option value="cash">Cash</option>
                  <option value="number">UPI / Number</option>
                </select>
              </div>

              {paymentType === "number" && (
                <div className="mb-4">
                  <label className="text-gray-300 mb-1 block">Enter Number / UPI</label>
                  <input
                    type="text"
                    value={paymentAmount}
                    onChange={(e) => setPaymentAmount(e.target.value)}
                    className="w-full p-2 rounded bg-gray-700 text-green-500 border border-gray-600"
                  />
                </div>
              )}

              <div className="flex justify-between mt-4">
                <button
                  onClick={() => setShowPaymentModal(false)}
                  className="bg-red-600 px-4 py-2 rounded text-green-500 hover:bg-red-700"
                >
                  Cancel
                </button>
                <button
                  onClick={handlePaymentConfirm}
                  className="bg-green-600 px-4 py-2 rounded text-black hover:bg-green-700"
                >
                  Pay & Download
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default SearchBooks;
