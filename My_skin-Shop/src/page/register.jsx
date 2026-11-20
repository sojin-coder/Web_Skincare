import React, { useState } from 'react';
import { useNavigate, Link } from "react-router-dom"; 

export default function Register() { 
  const [name, setName] = useState(''); 
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);


    fetch(
      "http://localhost/my_skincare/Web_skincare/my_skincare_api/register.php",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: name,
          email: email,
          password: password,
          role: "user",
        }),
      },
    )
      .then((res) => res.json())
      .then((data) => {
        setIsLoading(false);
        if (data.status === "success") {
          alert("Register Successful!");
          navigate("/login");
        } else {
          alert(data.message || "Registration failed!");
        }
      })
      .catch((err) => {
        console.error("ERROR:", err);
        setIsLoading(false);
        alert("Something went wrong!");
      });
  };

  return (
    <div className="min-h-screen bg-[#7656B8] flex items-center justify-center p-4 mt-[-9%]">
      <div className="w-full max-w-4xl flex flex-col md:flex-row bg-[#7656B8] rounded-xl overflow-hidden shadow-2xl">
        
        {/* Left Image */}
        <div className="w-full md:w-1/2 min-h-[400px]">
          <img
            src="https://i.pinimg.com/1200x/35/6e/83/356e831432071a51d648ab065d30c1da.jpg"
            alt="Beauty Store"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Right Form */}
        <div className="w-full md:w-1/2 p-6 flex items-center">
          <div className="w-full bg-[#7656B8] border-2 border-[#8C4382] rounded-3xl p-8">

            <h2 className="text-2xl font-bold text-white text-center mb-6">Register</h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* ៤. កែសម្រួល Name Input */}
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Name"
                className="w-full bg-[#6B4AA8] border border-[#A14B8E] rounded-xl py-3 px-4 text-white placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400"
                required
              />

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
                className="w-full bg-[#6B4AA8] border border-[#A14B8E] rounded-xl py-3 px-4 text-white placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400"
                required
              />
              
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                className="w-full bg-[#6B4AA8] border border-[#A14B8E] rounded-xl py-3 px-4 text-white placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400"
                required
              />

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-[#7D296C] hover:bg-[#6c235d] text-white font-semibold py-3 rounded-xl transition disabled:opacity-50"
              >
                {isLoading ? "Registering..." : "Register"}
              </button>
            </form>

            {/* Social */}
            <div className="mt-6 text-center">
              <p className="text-[10px] text-gray-300 mb-3">Or Continue With</p>
              <div className="flex justify-center gap-3">
                <button className="w-10 h-10 rounded-full bg-[#1877F2] flex items-center justify-center hover:opacity-80">
                  <span className="text-white font-bold text-lg">f</span>
                </button>
                <button className="w-10 h-10 rounded-full bg-white flex items-center justify-center hover:bg-gray-100">
                  <svg className="w-5 h-5" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
                  </svg>
                </button>
              </div>
            </div>

            <p className="text-center text-[11px] text-gray-300 mt-6">
              Already have an Acc?{' '}
           
              <Link to="/login" className="text-blue-400 font-semibold hover:underline">
                Log in
              </Link>
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}