import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { User, Mail, Lock, Calendar, UserCircle2, Crown } from "lucide-react";

export default function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    gender: "",
    dateOfBirth: "",
    membershipType: "",
  });

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (!storedUser) {
      navigate("/login");
      return;
    }

    const userData = JSON.parse(storedUser);
    setUser(userData);
    setFormData({
      name: userData.name || "",
      email: userData.email || "",
      password: "",
      gender: userData.gender || "",
      dateOfBirth: userData.dateOfBirth || "",
      membershipType: userData.membershipType || "basic",
    });
    setLoading(false);
  }, [navigate]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const res = await fetch("http://localhost:5000/api/users/update", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${user.token}`,
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to update profile");

      localStorage.setItem("user", JSON.stringify(data));
      setUser(data);
      setMessage("✅ Profile updated successfully!");
    } catch (err) {
      setMessage("❌ " + err.message);
    }
  };

  if (loading) return <div className="text-white text-center mt-20">Loading...</div>;

  const calculateAge = (dob) => {
    if (!dob) return "";
    const birthDate = new Date(dob);
    const age = new Date().getFullYear() - birthDate.getFullYear();
    return age;
  };

  return (
    <div className="flex flex-col items-center min-h-screen bg-gradient-to-br from-gray-900 via-black to-red-800 p-8">
      <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-2xl w-full max-w-2xl border border-red-500/30">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold text-white tracking-wide">
            Welcome, <span className="text-red-500">{user.name}</span>
          </h2>
        </div>

        {message && (
          <p
            className={`text-center mb-4 ${
              message.includes("✅") ? "text-green-400" : "text-red-400"
            }`}
          >
            {message}
          </p>
        )}

        <form onSubmit={handleUpdate} className="space-y-4 text-white">
          {/* Name */}
          <div>
            <label className="block mb-1 text-sm text-gray-300">Full Name</label>
            <div className="flex items-center bg-white/10 border border-gray-600 rounded-lg px-3">
              <User size={18} className="text-red-400 mr-2" />
              <input
                type="text"
                name="name"
                className="w-full bg-transparent p-2 outline-none placeholder-gray-400"
                value={formData.name}
                onChange={handleChange}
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
                name="email"
                className="w-full bg-transparent p-2 outline-none placeholder-gray-400"
                value={formData.email}
                onChange={handleChange}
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
                name="password"
                className="w-full bg-transparent p-2 outline-none placeholder-gray-400"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter new password (optional)"
              />
            </div>
          </div>

          {/* Gender */}
          <div>
            <label className="block mb-1 text-sm text-gray-300">Gender</label>
            <div className="flex items-center bg-white/10 border border-gray-600 rounded-lg px-3">
              <UserCircle2 size={18} className="text-red-400 mr-2" />
              <select
                name="gender"
                className="w-full bg-gray-800 text-white p-2 rounded-lg outline-none focus:ring-2 focus:ring-red-500"
                value={formData.gender}
                onChange={handleChange}
              >
                <option className="bg-gray-800 text-white" value="">
                  Select gender
                </option>
                <option className="bg-gray-800 text-white" value="male">
                  Male
                </option>
                <option className="bg-gray-800 text-white" value="female">
                  Female
                </option>
              </select>
            </div>
          </div>

          {/* Date of Birth */}
          <div>
            <label className="block mb-1 text-sm text-gray-300">Date of Birth</label>
            <div className="flex items-center bg-white/10 border border-gray-600 rounded-lg px-3">
              <Calendar size={18} className="text-red-400 mr-2" />
              <input
                type="date"
                name="dateOfBirth"
                className="w-full bg-transparent p-2 outline-none text-white"
                value={formData.dateOfBirth}
                onChange={handleChange}
              />
            </div>
            {formData.dateOfBirth && (
              <p className="text-sm text-gray-400 mt-1">
                Age: {calculateAge(formData.dateOfBirth)} years
              </p>
            )}
          </div>

          {/* Membership */}
          <div>
            <label className="block mb-1 text-sm text-gray-300">Membership Type</label>
            <div className="flex items-center bg-white/10 border border-gray-600 rounded-lg px-3">
              <Crown size={18} className="text-red-400 mr-2" />
              <select
                name="membershipType"
                className="w-full bg-gray-800 text-white p-2 rounded-lg outline-none focus:ring-2 focus:ring-red-500"
                value={formData.membershipType}
                onChange={handleChange}
              >
                <option className="bg-gray-800 text-white" value="basic">
                  Basic (£25/month)
                </option>
                <option className="bg-gray-800 text-white" value="intermediate">
                  Intermediate (£35/month)
                </option>
                <option className="bg-gray-800 text-white" value="advanced">
                  Advanced (£45/month)
                </option>
                <option className="bg-gray-800 text-white" value="elite">
                  Elite (£60/month)
                </option>
                <option className="bg-gray-800 text-white" value="private">
                  Private Tuition (£15/hour)
                </option>
                <option className="bg-gray-800 text-white" value="junior">
                  Junior (£25/month)
                </option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-red-600 hover:bg-red-700 py-3 rounded-lg font-semibold text-lg tracking-wide transition transform hover:scale-[1.02]"
          >
            Update Profile
          </button>
        </form>
      </div>
    </div>
  );
}
