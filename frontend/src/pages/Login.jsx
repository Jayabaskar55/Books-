import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../api/api";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  
const handleLogin = async (e) => {
  e.preventDefault();
  try {
    const res = await api.post("/login", { email, password });

    // ✅ Store token, user, and role
    localStorage.setItem("token", res.data.token);
    localStorage.setItem("user", JSON.stringify(res.data.user));
    localStorage.setItem("role", res.data.user.role.toLowerCase()); // <-- lowercase

    toast.success(res.data.message || "Login successful!");
    navigate("/dashboard/home");
  } catch (err) {
    toast.error(err.response?.data?.message || "Login failed");
  }
};




  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-black text-white">
      <form
        onSubmit={handleLogin}
        className="bg-white/10 backdrop-blur-md shadow-xl rounded-xl p-8 w-full max-w-md space-y-5 border border-white/20"
      >
        <h2 className="text-2xl font-bold text-center text-pink-400">Login</h2>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full p-3 rounded bg-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-pink-500"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="w-full p-3 rounded bg-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-pink-500"
        />

        <button
          type="submit"
          className="w-full bg-pink-600 hover:bg-pink-700 transition-all p-3 rounded font-semibold text-black"
        >
          Login
        </button>

        <p className="text-sm text-center text-gray-300">
          Don’t have an account?{" "}
          <Link to="/register" className="text-green-400 underline">
            Register
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Login;
