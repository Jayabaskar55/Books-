const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const authRoutes = require('./routes/authRoutes');
const userRoutes = require("./routes/user");
const booksRoutes = require("./routes/booksRoutes");
const path = require("path");
const messagesRoute = require("./routes/messages");



dotenv.config();

const app = express();

// Enable CORS for your frontend (Vite dev server)
app.use(cors({
  origin: "http://localhost:5173", // frontend URL
  credentials: true,               // if you send cookies or auth headers
}));

// Support large JSON and URL-encoded payloads (for Base64 files)
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use("/uploads", express.static("uploads"));



// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected'))
.catch(err => console.error('MongoDB connection error:', err));

// Routes
app.use('/api', authRoutes);
app.use("/api", userRoutes);
app.use("/api/books", require("./routes/booksRoutes"));
app.use("/api/messages", messagesRoute);

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
