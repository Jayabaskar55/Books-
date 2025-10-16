import { motion } from "framer-motion";

function About() {
  return (
    <div className="min-h-screen bg-gray-900 text-white p-6 space-y-10">
      {/* About Info */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-center"
      >
        <h2 className="text-3xl font-bold text-pink-500">
          I'm Jaya Baskar — MCA Graduate with 20+ Years of Experience
        </h2>
        <p className="mt-2 text-gray-300">
          Passionate about teaching and guiding learners in software development and IT fields. Making a difference in society through knowledge.
        </p>
      </motion.div>

      {/* Dynamic Discount */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
        className="bg-gradient-to-r from-pink-600 to-purple-700 p-6 rounded-xl text-center shadow-lg"
      >
        <h3 className="text-xl font-bold text-white animate-pulse">
          🎉 Special Offer: Get 50% OFF on Programming eBooks Today!
        </h3>
        <p className="mt-2 text-sm text-gray-100">
          Offer valid for limited time. Start your learning journey now!
        </p>
      </motion.div>

      {/* Important Notes */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 1 }}
        className="bg-gray-800 p-6 rounded-lg shadow-md"
      >
        <h3 className="text-2xl font-semibold text-yellow-400 mb-4">
          📚 Important Notes:
        </h3>
        <ul className="list-disc list-inside space-y-2 text-gray-200">
          <li>JavaScript is the foundation of modern web development.</li>
          <li>React.js is highly in-demand in the job market.</li>
          <li>Always practice coding challenges daily.</li>
          <li>Understand data structures & algorithms to excel.</li>
          <li>Stay updated with tech trends and new tools.</li>
        </ul>
      </motion.div>
    </div>
  );
}

export default About;
