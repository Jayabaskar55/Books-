/* eslint-disable no-unused-vars */
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import api from "../api/api";

function Dashboard() {
  const location = useLocation();
  const navigate = useNavigate();

const role = localStorage.getItem("role")?.trim().toLowerCase();
  const email = localStorage.getItem("userEmail"); // optional if needed

  const variants = {
    hidden: { x: -200, opacity: 0 },
    visible: { x: 0, opacity: 1, transition: { duration: 0.6 } },
  };

  const handleLogout = () => {
    localStorage.clear();
    toast.success("Logged out successfully");
    navigate("/");
  };

  const handleDeleteAccount = async () => {
    if (!email) {
      toast.error("User email not found");
      return;
    }

    const confirmDelete = window.confirm(
      "Are you sure you want to delete your account?"
    );
    if (!confirmDelete) return;

    try {
      await api.delete(`/delete-account/${email}`);
      toast.success("Account deleted successfully");
      localStorage.clear();
      navigate("/");
    } catch (error) {
      console.error(error);
      toast.error(error?.response?.data?.message || "Failed to delete account");
    }
  };

  // Menu links based on role
  const menuLinks =
    role === "admin"
      ? [
          { name: "Users List", to: "users" },
          { name: "Add Books", to: "add-books" },
          { name: "Messages", to: "messages" },
          
        ]
      : [
          { name: "Home", to: "home" },
          { name: "About", to: "about" },
          { name: "Search Books", to: "search" },
          { name: "Messages", to: "messages" },
          { name: "Contact", to: "contact" },
        ];

  return (
    <div className="flex min-h-screen w-full overflow-hidden">
      {/* Sidebar */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={variants}
        className="w-64 bg-gradient-to-b from-purple-800 via-indigo-800 to-blue-800 p-6 space-y-4 fixed h-full shadow-2xl"
      >
        <h2 className="text-2xl font-bold text-white mb-6 text-center tracking-wide">
          {role === "admin" ? "🛠 Admin " : "📚 Dashboard"}
        </h2>

        {/* Navigation Links */}
        <nav className="flex flex-col space-y-3">
          {menuLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`px-4 py-2 rounded transition-all ${
                location.pathname.includes(link.to)
                  ? "bg-white text-indigo-700 font-semibold"
                  : "text-white hover:bg-indigo-600"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Buttons */}
        <div className="mt-6 space-y-2">
          <button
            onClick={handleLogout}
            className="w-full px-4 py-2 bg-yellow-500 text-black rounded hover:bg-yellow-600 transition-all"
          >
            Logout
          </button>

          {role !== "admin" && (
            <button
              onClick={handleDeleteAccount}
              className="w-full px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition-all"
            >
              Delete Account
            </button>
          )}
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="flex-1 bg-gray-900 p-6 ml-64 overflow-y-auto">
        <Outlet />
      </div>
    </div>
  );
}

export default Dashboard;
