import { useParams } from "react-router-dom";




function BookDetails() {
  const { id } = useParams();
  const bookId = parseInt(id);
  const book = dummyBooks.find((b) => b.id === bookId);

  if (!book) {
    return (
      <div className="min-h-screen bg-gray-950 text-white p-10 text-center">
        <h1 className="text-3xl text-red-400">Book not found ❌</h1>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white flex flex-col items-center p-8">
      <img
        src={book.image}
        alt={book.title}
        className="w-64 h-96 object-cover rounded shadow-md mb-6"
        onError={(e) => {
          e.target.src = "https://via.placeholder.com/150?text=Image+Not+Found";
        }}
      />
      <h1 className="text-4xl font-bold text-pink-500 mb-2">{book.title}</h1>
      <h2 className="text-xl text-yellow-400 mb-4">by {book.author}</h2>
      <p className="text-gray-300 text-lg max-w-2xl text-center">
        {book.description}
      </p>
      <button
        onClick={() => window.history.back()}
        className="mt-6 bg-pink-600 px-5 py-2 rounded hover:bg-pink-700 transition"
      >
        ← Go Back
      </button>
    </div>
  );
}

export default BookDetails;
