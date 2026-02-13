import { useState, useContext } from "react";
import axios from "axios";
import RippleButton from "../components/RippleButton";
import { AuthContext } from "../context/AuthContext";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useContext(AuthContext);

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    try {
      const res = await axios.post("/api/login", { email, password });
      login(res.data.access_token, res.data.role);
    } catch (err) {
      const detail = err?.response?.data?.detail;
      const message = typeof detail === "string" ? detail : "Login failed";
      alert(message);
    }
  };

  return (
    <div className="flex h-screen items-center justify-center">
      <div className="bg-slate-800 p-8 rounded-2xl shadow-2xl w-96 border border-slate-700">
        <h2 className="text-3xl font-bold text-yellow-400 mb-6 text-center">Bus Tracker</h2>
        <input
          className="w-full p-3 mb-4 rounded bg-slate-700 text-white focus:ring-2 focus:ring-yellow-400 outline-none"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          className="w-full p-3 mb-6 rounded bg-slate-700 text-white focus:ring-2 focus:ring-yellow-400 outline-none"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />
        <RippleButton
          onClick={handleLogin}
          className="w-full bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-3 rounded transition-all transform hover:scale-105"
        >
          Login
        </RippleButton>
      </div>
    </div>
  );
}
