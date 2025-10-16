import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../api/api";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/register", { name, email, password });

      toast.success(res.data.message || "Registration successful!");
      navigate("/"); // Redirect to login after successful registration
    } catch (err) {
      toast.error(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-black text-white">
      <form
        onSubmit={handleRegister}
        className="bg-white/10 backdrop-blur-md shadow-xl rounded-xl p-8 w-[90%] max-w-md space-y-5 border border-white/20"
      >
        <h2 className="text-2xl font-bold text-center text-green-400">
          Create a New Account
        </h2>

        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="w-full p-3 rounded bg-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full p-3 rounded bg-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="w-full p-3 rounded bg-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
        />

        <button
          type="submit"
          className="w-full bg-green-600 hover:bg-green-700 transition-all p-3 rounded font-semibold text-black"
        >
          Register
        </button>

        <p className="text-sm text-center text-gray-300">
          Already have an account?{" "}
          <Link to="/" className="text-green-500 underline hover:text-yellow-400">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Register;
