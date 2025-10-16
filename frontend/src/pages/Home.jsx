/* eslint-disable no-unused-vars */
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import BackgroundCanvas from "../components/BackgroundCanvas"; // Make sure this path is correct

const cardData = [
  {
    title: "React Guide",
    desc: "Learn the essentials of React. A must-read for developers.",
    link: "/book/1", // Link to BookDetails route
  },
  {
    title: "Node.js Handbook",
    desc: "Master backend development with Node.js fundamentals.",
    link: "/book/2",
  },
  {
    title: "MongoDB Tricks",
    desc: "Deep dive into MongoDB queries and schema design.",
    link: "/book/3",
  },
];

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0 },
};

function Home() {
  return (
    <div className="min-h-screen w-full relative overflow-hidden bg-black text-white">
      {/* Three.js Background */}
      <BackgroundCanvas />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-start pt-20 px-4 text-center">
        {/* Hero Text */}
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="w-full max-w-4xl"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-pink-400">
            Welcome to Baskar Books
          </h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="mt-4 text-gray-300 text-lg"
          >
            Explore tutorials, guides, and the best programming books.
          </motion.p>
        </motion.div>

        {/* Cards */}
        <motion.div
          className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-6xl px-4"
          variants={containerVariants}
          initial="hidden"
          animate="show"
        >
          {cardData.map((book, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-pink-400 transition-all"
            >
              <h3 className="text-xl font-semibold text-pink-300">{book.title}</h3>
              <p className="mt-2 text-gray-400 text-sm">{book.desc}</p>
              <Link
                to={book.link}
                className="mt-4 inline-block text-sm text-pink-400 hover:underline"
              >
                Read More →
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

export default Home;
