import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { LogOut, User } from "lucide-react";
import { AuthContext } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <motion.nav
      className="bg-black text-white px-6 py-4 flex justify-between items-center shadow-lg"
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 80 }}
    >
      <Link
        to="/"
        className="text-2xl font-bold text-red-500 tracking-wide hover:text-red-400 transition"
      >
        DoBu Martial Arts
      </Link>

      <div className="flex gap-6 items-center text-lg">
        {!user ? (
          <>
            <Link to="/" className="hover:text-red-400 transition">
              Home
            </Link>
            <Link to="/generalinfo" className="hover:text-red-400 transition">
              General Info
            </Link>
            <Link
              to="/login"
              className="bg-red-600 px-4 py-2 rounded-xl hover:bg-red-700 transition"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="bg-gray-700 px-4 py-2 rounded-xl hover:bg-gray-600 transition"
            >
              Register
            </Link>
          </>
        ) : (
          <>
            <Link to="/" className="hover:text-red-400 transition">
              Home
            </Link>
            <Link to="/generalinfo" className="hover:text-red-400 transition">
              General Info
            </Link>
            <Link
              to="/dashboard"
              className="hover:text-red-400 transition flex items-center gap-1"
            >
              <User size={18} /> Dashboard
            </Link>
            <button
              onClick={handleLogout}
              className="bg-red-600 px-4 py-2 rounded-xl hover:bg-red-700 transition flex items-center gap-1"
            >
              <LogOut size={18} /> Logout
            </button>
          </>
        )}
      </div>
    </motion.nav>
  );
}
