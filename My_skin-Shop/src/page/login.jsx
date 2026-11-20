import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function UserLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);

    fetch(
      "http://localhost/my_skincare/Web_skincare/my_skincare_api/user_login.php",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, pwd: password }),
      },
    )
      .then((res) => res.json())
      .then((data) => {
        setIsLoading(false);
        if (data.status === "success") {
          // ១. រក្សាទុកព័ត៌មាន User ក្នុង LocalStorage
          localStorage.setItem("user", JSON.stringify(data.user));
          localStorage.setItem("userRole", "user");

          // ២. ហៅ Function Login ពី AuthContext (ដើម្បី Update State ទាំងប្រព័ន្ធ)
          login(data.user);

          // ៣. បង្ហាញសារជោគជ័យ និងប្តូរទំព័រ
          alert("Login successful!");

          // បើអ្នកចង់ឱ្យវាទៅទំព័រ Wishlist ឬទំព័រដើម សូមកែទីនេះ
          navigate("/");
          // ឬ navigate("/wishlist"); ប្រសិនបើចង់ទៅ Wishlist ភ្លាម
        } else {
          alert(data.message || "Login failed!");
        }
      })
      .catch((err) => {
        setIsLoading(false);
        alert("Something went wrong!");
      });
  };

  return (
    <div className="min-h-screen bg-[#7656B8] flex items-center justify-center p-4 mt-[-9%]">
      <div className="w-full max-w-4xl flex flex-col md:flex-row bg-[#7656B8] rounded-xl overflow-hidden shadow-2xl">
        <div className="w-full md:w-1/2 h-[500px]">
          <img
            src="https://i.pinimg.com/736x/4b/25/1a/4b251a4acb0bb3c1469059d5b5366720.jpg"
            alt="User Login"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="w-full md:w-1/2 p-6 flex items-center">
          <div className="w-full bg-[#7656B8] border-2 border-[#8C4382] rounded-3xl p-8">
            <h2 className="text-2xl font-bold text-white text-center mb-6">
              User Login
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
                className="w-full bg-[#6B4AA8] border border-[#A14B8E] rounded-xl py-3 px-4 text-white"
                required
              />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                className="w-full bg-[#6B4AA8] border border-[#A14B8E] rounded-xl py-3 px-4 text-white"
                required
              />
              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-[#7D296C] hover:bg-[#6c235d] text-white font-semibold py-3 rounded-xl transition"
              >
                {isLoading ? "Loading..." : "Login"}
              </button>
            </form>
            <p className="text-center text-xs text-gray-300 mt-4">
              Don't have an account?{" "}
              <Link to="/register" className="text-blue-300 underline">
                Register
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
