import React, { useState } from 'react';
import { useNavigate } from "react-router-dom";
import { ShieldCheck } from "lucide-react";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

 const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);

    fetch("http://localhost/my_skincare/admin_login.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: email, pwd: password })
    })
      .then(async (res) => {
        const text = await res.text(); // ទាញយក raw response
        try {
          return JSON.parse(text); // ព្យាយាម បំប្លែងជា JSON
        } catch (err) {
          throw new Error("Server Response មិនមែនជា JSON ទេ: " + text);
        }
      })
      .then((data) => {
        setIsLoading(false);
        if (data.status === "success") {
          localStorage.setItem("user", JSON.stringify(data.user));
          localStorage.setItem("userRole", "admin");
          alert("Login Success!");
          navigate("/dashboard");
        } else {
          alert(data.message || "Admin login failed!");
        }
      })
      .catch((err) => {
        setIsLoading(false);
        console.error("Detail Error:", err);
        alert(err.message); // បង្ហាញ Error ពិតប្រាកដមកលើ Screen តែម្តង
      });
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-slate-800 border border-slate-700 rounded-2xl p-8 shadow-xl">
        <div className="flex justify-center mb-4 text-indigo-500">
          <ShieldCheck size={48} />
        </div>
        <h2 className="text-2xl font-bold text-white text-center mb-2">Admin Portal</h2>
        <p className="text-slate-400 text-sm text-center mb-6">Restricted access for authorized personnel only.</p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Admin Email" className="w-full bg-slate-700 border border-slate-600 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-indigo-500" required />
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" className="w-full bg-slate-700 border border-slate-600 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-indigo-500" required />
          <button type="submit" disabled={isLoading} className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-xl transition">
            {isLoading ? "Authenticating..." : "Access Dashboard"}
          </button>
        </form>
      </div>
    </div>
  );
}