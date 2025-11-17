import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { User, Mail, Lock, Crown } from "lucide-react";
import { AuthContext } from "../context/AuthContext";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [membershipType, setMembershipType] = useState("basic");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await fetch("http://localhost:5000/api/users/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password, membershipType }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Registration failed");

      login(data);
      navigate("/dashboard");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-gray-900 via-black to-red-800">
      <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-2xl w-full max-w-md border border-red-500/30">
        <h2 className="text-4xl font-bold mb-6 text-center text-white tracking-wide">
          Join <span className="text-red-500">DoBu Martial Arts</span>
        </h2>
        {error && <p className="text-red-300 text-center mb-4">{error}</p>}

        <form onSubmit={handleSubmit} className="space-y-4 text-white">
          {/* Full Name */}
          <div>
            <label className="block mb-1 text-sm text-gray-300">Full Name</label>
            <div className="flex items-center bg-white/10 border border-gray-600 rounded-lg px-3">
              <User size={18} className="text-red-400 mr-2" />
              <input
                type="text"
                className="w-full bg-transparent p-2 outline-none placeholder-gray-400"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="block mb-1 text-sm text-gray-300">Email</label>
            <div className="flex items-center bg-white/10 border border-gray-600 rounded-lg px-3">
              <Mail size={18} className="text-red-400 mr-2" />
              <input
                type="email"
                className="w-full bg-transparent p-2 outline-none placeholder-gray-400"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block mb-1 text-sm text-gray-300">Password</label>
            <div className="flex items-center bg-white/10 border border-gray-600 rounded-lg px-3">
              <Lock size={18} className="text-red-400 mr-2" />
              <input
                type="password"
                className="w-full bg-transparent p-2 outline-none placeholder-gray-400"
                placeholder="Create a password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          {/* Membership Type */}
          <div>
            <label className="block mb-1 text-sm text-gray-300">Membership Type</label>
            <div className="flex items-center bg-white/10 border border-gray-600 rounded-lg px-3">
              <Crown size={18} className="text-red-400 mr-2" />
              <select
                className="w-full bg-transparent p-2 outline-none text-white"
                value={membershipType}
                onChange={(e) => setMembershipType(e.target.value)}
                required
              >
                <option value="basic">Basic (£25/month)</option>
                <option value="intermediate">Intermediate (£35/month)</option>
                <option value="advanced">Advanced (£45/month)</option>
                <option value="elite">Elite (£60/month)</option>
                <option value="private">Private Tuition (£15/hour)</option>
                <option value="junior">Junior (£25/month)</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-red-600 hover:bg-red-700 py-3 rounded-lg font-semibold text-lg tracking-wide transition transform hover:scale-[1.02]"
          >
            Register Now
          </button>
        </form>

        <p className="text-center text-gray-400 text-sm mt-4">
          Already have an account?{" "}
          <a href="/login" className="text-red-400 hover:underline">
            Sign in
          </a>
        </p>
      </div>
    </div>
  );
}
