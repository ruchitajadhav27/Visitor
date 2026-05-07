import React, { useState } from "react";
import { FaEnvelope, FaLock, FaChevronLeft, FaCheckCircle, FaArrowRight } from "react-icons/fa";
import inquiryImg from "../assets/inqurie.png";
import API_URL from "../api"; 

const UserLogin = ({ onBack , onLoginSuccess}) => {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleRequestOtp = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/user/send-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (res.ok) setStep(2);
    } catch (err) {
      console.error("Connection error");
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API_URL}/api/user/verify-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, otp }),
      });

      const data = await res.json();

      if (data.success || res.ok) {
        localStorage.setItem("userEmail", email);
        setShowSuccess(true);
        setTimeout(() => onLoginSuccess(), 2000);
      } else {
        alert("Invalid OTP, please try again.");
      }
    } catch (err) {
      console.error("Login error:", err);
    }
  };

  return (
    <div className="min-h-screen bg-[#020617] flex items-center justify-center p-4 md:p-6 font-Montserrat relative overflow-hidden">

      {/* BG EFFECT */}
      <div className="absolute top-[-10%] right-[-10%] w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-blue-600/10 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-[#E25A45]/10 blur-[120px] rounded-full"></div>

      {/* SUCCESS */}
      {showSuccess && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md">
          <div className="bg-white/5 border border-emerald-500/30 p-8 md:p-12 rounded-[30px] md:rounded-[40px] text-center shadow-2xl">
            <div className="w-16 h-16 md:w-20 md:h-20 bg-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4 md:mb-6">
              <FaCheckCircle className="text-white text-3xl md:text-4xl" />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-white">Login Verified</h2>
            <p className="text-slate-400 text-sm md:text-base">Welcome to Modern Enquiry System</p>
          </div>
        </div>
      )}

      {/* MAIN */}
      <div className="w-full max-w-6xl flex flex-col lg:flex-row bg-white/[0.03] backdrop-blur-2xl rounded-[30px] md:rounded-[50px] border border-white/10 shadow-[0_40px_100px_rgba(0,0,0,0.4)] overflow-hidden relative z-10">

        {/* LEFT (DESKTOP ONLY - NO CHANGE) */}
        <div className="hidden lg:flex w-[45%] bg-gradient-to-br from-white/[0.05] to-transparent p-16 flex-col justify-between border-r border-white/5 relative">
          <div>
            <div className="flex items-center space-x-3 mb-10">
              <div className="w-12 h-12 bg-[#E25A45] rounded-2xl flex items-center justify-center">
                <span className="text-white font-black text-2xl italic">M</span>
              </div>
              <span className="text-2xl font-bold text-white italic">Modern Enquiry</span>
            </div>

            <h1 className="text-5xl font-bold text-white leading-tight">
              Manage <br/> <span className="text-[#E25A45]">Visitors</span> with <br/> Confidence.
            </h1>

            <p className="text-slate-400 mt-6 text-lg max-w-xs">
              A smarter way to handle enquiries and security in real-time.
            </p>
          </div>

          <div className="flex justify-center">
            <img src={inquiryImg} className="w-full max-w-sm" />
          </div>
        </div>

        {/* 🔥 MOBILE IMAGE SECTION (NEW) */}
        <div className="lg:hidden w-full flex flex-col items-center justify-center py-6 relative">

          {/* Glow */}
          <div className="absolute w-40 h-40 bg-[#E25A45]/20 blur-3xl rounded-full"></div>

          {/* Logo */}
          <div className="flex items-center gap-2 mb-3 z-10">
            <div className="w-10 h-10 bg-[#E25A45] rounded-xl flex items-center justify-center">
              <span className="text-white font-black text-lg italic">M</span>
            </div>
            <span className="text-white font-bold text-lg italic">Modern Enquiry</span>
          </div>

          {/* Image */}
          <img 
            src={inquiryImg} 
            className="w-58 drop-shadow-[0_10px_30px_rgba(0,0,0,0.5)] "
          />

          
        </div>

        {/* RIGHT */}
        <div className="flex-1 p-6 sm:p-10 md:p-16 flex flex-col justify-center relative bg-slate-900/40">

          {/* BACK */}
          <button 
            onClick={onBack} 
            className="absolute top-4 right-4 md:top-12 md:right-12 text-slate-500 hover:text-white flex items-center text-[10px] md:text-xs font-bold uppercase tracking-[2px] md:tracking-[4px]"
          >
            <FaChevronLeft className="mr-1 md:mr-2" /> Back
          </button>

          <div className="max-w-md mx-auto w-full">

            {/* TITLE */}
            <div className="mb-8 md:mb-12">
              <h2 className="text-2xl md:text-4xl font-bold text-white mb-2 md:mb-3">
                {step === 1 ? "Secure Login" : "Check Email"}
              </h2>
              <p className="text-slate-400 text-sm md:text-lg">
                {step === 1 ? "Enter your email to access the portal." : `Code sent to ${email}`}
              </p>
            </div>

            {/* FORM */}
            <form onSubmit={step === 1 ? handleRequestOtp : handleLogin} className="space-y-5 md:space-y-6">

              <div>
                <label className="text-[9px] md:text-[10px] font-black text-slate-500 uppercase tracking-[2px] md:tracking-[3px] ml-1">
                  {step === 1 ? "Email" : "OTP"}
                </label>

                <div className="bg-slate-950/50 border border-white/10 rounded-[16px] md:rounded-[24px] flex items-center px-4 md:px-6 py-4 md:py-5 mt-1">

                  {step === 1 ? (
                    <>
                      <FaEnvelope className="text-slate-500 mr-3 md:mr-5" />
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e)=>setEmail(e.target.value)}
                        className="bg-transparent w-full text-white outline-none text-base md:text-xl"
                        placeholder="yourname@example.com"
                      />
                    </>
                  ) : (
                    <>
                      <FaLock className="text-slate-500 mr-3 md:mr-5" />
                      <input
                        required
                        value={otp}
                        onChange={(e)=>setOtp(e.target.value)}
                        maxLength={6}
                        className="bg-transparent w-full text-white outline-none text-2xl md:text-3xl text-center tracking-[8px] md:tracking-[15px] font-black"
                        placeholder="000000"
                      />
                    </>
                  )}
                </div>
              </div>

              {/* BUTTON */}
              <button 
                type="submit"
                disabled={loading}
                className="w-full h-14 md:h-20 bg-gradient-to-r from-[#E25A45] to-orange-500 rounded-[16px] md:rounded-[24px] text-white font-bold md:font-black text-base md:text-xl flex items-center justify-center gap-2"
              >
                {loading ? (
                  <div className="w-6 h-6 border-4 border-white/20 border-t-white rounded-full animate-spin"></div>
                ) : (
                  <>
                    {step === 1 ? "Send Code" : "Verify"}
                    <FaArrowRight />
                  </>
                )}
              </button>
            </form>

            {/* CHANGE EMAIL */}
            {step === 2 && (
              <button 
                onClick={() => setStep(1)} 
                className="w-full mt-6 text-slate-500 hover:text-white text-[10px] md:text-xs font-bold uppercase tracking-[2px] md:tracking-[3px]"
              >
                Change Email
              </button>
            )}

          </div>
        </div>
      </div>
    </div>
  );
};

export default UserLogin;