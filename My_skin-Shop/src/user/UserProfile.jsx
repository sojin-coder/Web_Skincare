import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom"; // បន្ថែម Link សម្រាប់ប៊ូតុង
import { Heart, Home, LogOut } from "lucide-react"; // បន្ថែម Icon សម្រាប់ភាពស្រស់ស្អាត

export default function UserProfile() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    } else {
      navigate("/login");
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("userRole"); // លុប Role ផងដែរ ដើម្បីសុវត្ថិភាព
    alert("Logged out successfully!");
    navigate("/login");
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-[#7656B8] flex items-center justify-center p-4 mt-[-2%]">
      <div className="w-full max-w-2xl bg-[#7656B8] border-2 border-[#8C4382] rounded-3xl p-8 shadow-2xl">
        {/* Header / Avatar */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-24 h-24 rounded-full bg-[#6B4AA8] border-4 border-[#A14B8E] flex items-center justify-center text-white text-3xl font-bold shadow-lg mb-4">
            {user.name ? user.name.charAt(0).toUpperCase() : "U"}
          </div>
          <h2 className="text-2xl font-bold text-white">
            {user.name || "User Name"}
          </h2>
          <span className="px-3 py-1 bg-[#6B4AA8] text-purple-200 text-xs rounded-full mt-2 capitalize border border-[#A14B8E]">
            Role: {user.role || "user"}
          </span>
        </div>

        {/* Profile Information */}
        <div className="space-y-4 mb-8">
          <div className="bg-[#6B4AA8] border border-[#A14B8E] rounded-xl p-4">
            <label className="text-xs text-gray-300 block mb-1">
              Full Name
            </label>
            <p className="text-white font-medium">{user.name || "N/A"}</p>
          </div>

          <div className="bg-[#6B4AA8] border border-[#A14B8E] rounded-xl p-4">
            <label className="text-xs text-gray-300 block mb-1">
              Email Address
            </label>
            <p className="text-white font-medium">{user.email || "N/A"}</p>
          </div>

          <div className="bg-[#6B4AA8] border border-[#A14B8E] rounded-xl p-4">
            <label className="text-xs text-gray-300 block mb-1">
              Account ID
            </label>
            <p className="text-white font-medium">#{user.id || "000"}</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {/* ប៊ូតុងទៅកាន់ Wishlist */}
          <Link
            to="/wishlist"
            className="flex items-center justify-center gap-2 bg-[#A14B8E] hover:bg-[#8C4382] text-white font-semibold py-3 rounded-xl transition border border-[#C06C9E]"
          >
            <Heart size={18} /> My Wishlist
          </Link>

          {/* ប៊ូតុងត្រឡប់ទៅទំព័រដើម */}
          <button
            onClick={() => navigate("/")}
            className="flex items-center justify-center gap-2 bg-[#6B4AA8] hover:bg-[#5a3e91] text-white font-semibold py-3 rounded-xl transition border border-[#A14B8E]"
          >
            <Home size={18} /> Back to Home
          </button>

          {/* ប៊ូតុងចាកចេញ */}
          <button
            onClick={handleLogout}
            className="flex items-center justify-center gap-2 bg-[#7D296C] hover:bg-[#6c235d] text-white font-semibold py-3 rounded-xl transition"
          >
            <LogOut size={18} /> Logout
          </button>
        </div>
      </div>
    </div>
  );
}
