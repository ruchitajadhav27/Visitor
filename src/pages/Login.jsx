import React, { useState } from "react";
import { FaEye, FaEyeSlash, FaChevronLeft } from "react-icons/fa"; // Added FaEye

function Login({ onBack }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false); // 1. New state for visibility

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const response = await fetch("http://localhost:8080/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await response.json();
      if (response.ok) {
        alert("Welcome back!");
      } else {
        setError(data.message || "Invalid credentials");
      }
    } catch (err) {
      setError("Server connection failed.");
    }
  };

  return (
    <div className="min-h-screen bg-[#0F172A] text-white flex flex-col font-Montserrat relative overflow-hidden">
      <div className="hidden lg:block absolute -top-24 -right-24 w-96 h-96 bg-[#E25A45] opacity-10 blur-[100px] rounded-full"></div>
      <div className="hidden lg:block absolute -bottom-24 -left-24 w-96 h-96 bg-blue-600 opacity-10 blur-[100px] rounded-full"></div>

      <div className="flex-grow flex items-center justify-center px-6">
        <div className="w-full max-w-md bg-slate-900/50 p-8 md:p-12 rounded-3xl border border-slate-800 backdrop-blur-sm shadow-2xl">
          
          <div className="flex items-center gap-4 mb-2">
            <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-white/10 text-[#E25A45] transition-all active:scale-90">
              <FaChevronLeft className="text-2xl md:text-3xl" />
            </button>
            <h1 className="text-3xl md:text-4xl font-bold text-[#E25A45]">Log In</h1>
          </div>
          
          <p className="text-slate-400 mb-10 text-sm md:text-base ml-1">Please enter your details to continue.</p>

          {error && <p className="text-red-500 bg-red-500/10 p-3 rounded-xl mb-4 text-sm">{error}</p>}

          <div className="space-y-6">
            <div className="flex flex-col space-y-2">
              <label className="text-slate-300 font-medium ml-1">Username</label>
              <input 
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter your username"
                className="bg-slate-800/50 border border-slate-700 rounded-2xl p-4 focus:border-[#E25A45] outline-none transition"
              />
            </div>

            <div className="flex flex-col space-y-2">
              <label className="text-slate-300 font-medium ml-1">Password</label>
              <div className="relative">
                <input 
                  type={showPassword ? "text" : "password"} // 2. Dynamic type switch
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-slate-800/50 border border-slate-700 rounded-2xl p-4 focus:border-[#E25A45] outline-none transition"
                />
                
                {/* 3. Clickable Icon Toggle */}
                <div 
                  className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white cursor-pointer transition p-1"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <FaEye /> : <FaEyeSlash />}
                </div>
              </div>
            </div>

            <button onClick={handleLogin} className="w-full bg-[#E25A45] hover:bg-[#d14d3a] py-4 rounded-2xl font-bold text-lg shadow-lg active:scale-[0.98] transition-all mt-4">
              Log in
            </button>

            <p className="text-center text-slate-500 text-sm mt-6">
              Don't have an account? <span className="text-white font-semibold cursor-pointer hover:underline">Sign up</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;