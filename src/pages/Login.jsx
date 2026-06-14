import React, { useState } from "react";
import { FaEye, FaEyeSlash, FaChevronLeft } from "react-icons/fa";
import adminVisual from "../assets/admin.png";
import API_URL from "../api";  

function Login({ onBack, onLoginSuccess }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const response = await fetch(`${API_URL}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await response.json();
      
      if (response.ok) {
        onLoginSuccess(); 
      } else {
        setError(data.message || "Invalid credentials");
      }
    } catch (err) {
      setError("Server connection failed.");
    }
  };

  return (
    <div className="min-h-screen bg-[#0F172A] text-white flex flex-col font-Montserrat relative overflow-hidden">

      {/* Background */}
      <div className="hidden lg:block absolute -top-24 -right-24 w-96 h-96 bg-[#E25A45] opacity-10 blur-[100px] rounded-full"></div>
      <div className="hidden lg:block absolute -bottom-24 -left-24 w-96 h-96 bg-blue-600 opacity-10 blur-[100px] rounded-full"></div>

      <div className="flex-grow flex items-center justify-center px-4 md:px-6">

        {/* CARD */}
        <div className="w-full max-w-md bg-slate-900/50 
                        pt-4 pb-4 px-5 
                        md:pt-6 md:pb-4 md:px-12 
                        rounded-[40px] md:rounded-[60px] 
                        border border-slate-600 backdrop-blur-sm shadow-2xl 
                        relative overflow-hidden flex flex-col items-center">

          <div className="w-full">

            {/* HEADER */}
            <div className="flex items-center gap-3 mb-2">
              <button 
                onClick={onBack} 
                className="p-2 -ml-2 rounded-full hover:bg-white/10 text-[#E25A45]"
              >
                <FaChevronLeft className="text-xl md:text-3xl" />
              </button>

              <h1 className="text-2xl md:text-4xl font-bold text-[#E25A45]">
                Log In
              </h1>
            </div>

            <p className="text-slate-400 mb-6 md:mb-10 text-xs md:text-base ml-1">
              Please enter your details to continue.
            </p>

            {error && (
              <p className="text-red-500 bg-red-500/10 p-2 md:p-3 rounded-xl mb-3 text-xs md:text-sm">
                {error}
              </p>
            )}

            {/* FORM */}
            <form onSubmit={handleLogin} className="space-y-4 md:space-y-6">

              {/* USERNAME */}
              <div className="flex flex-col space-y-1 md:space-y-2">
                <label className="text-slate-300 text-xs md:text-sm font-medium ml-1">
                  Username
                </label>

                <input 
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter your username"
                  autoComplete="username"
                  className="bg-slate-800/50 border border-slate-700 
                             rounded-xl md:rounded-2xl 
                             p-3 md:p-4 
                             text-sm md:text-base
                             focus:border-[#E25A45] outline-none"
                />
              </div>

              {/* PASSWORD */}
              <div className="flex flex-col space-y-1 md:space-y-2">
                <label className="text-slate-300 text-xs md:text-sm font-medium ml-1">
                  Password
                </label>

                <div className="relative">
                  <input 
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    autoComplete="current-password"
                    className="w-full bg-slate-800/50 border border-slate-700 
                               rounded-xl md:rounded-2xl 
                               p-3 md:p-4 
                               text-sm md:text-base
                               focus:border-[#E25A45] outline-none"
                  />

                  <div 
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 cursor-pointer"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <FaEye /> : <FaEyeSlash />}
                  </div>
                </div>
              </div>

              {/* BUTTON */}
              <button 
                type="submit" 
                className="w-full bg-[#E25A45] hover:bg-[#d14d3a] 
                           py-3 md:py-4 
                           rounded-xl md:rounded-2xl 
                           font-bold text-sm md:text-lg 
                           mt-2 md:mt-4"
              >
                Log in
              </button>
            </form>
          </div>

          {/* IMAGE */}
          <div className="w-full mt-4 md:mt-8 flex flex-col items-center">

            <img 
              src={adminVisual} 
              alt="Admin Visual" 
              className="w-[75%] md:w-full max-w-[260px] md:max-w-[390px] 
                         h-auto object-contain"
            />

            <div className="w-24 md:w-40 h-2 bg-[#E25A45]/30 blur-xl rounded-full mt-1 md:mt-2"></div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Login;