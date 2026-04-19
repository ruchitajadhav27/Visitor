import React, { useState } from "react";
import { FaEnvelope, FaLock, FaChevronLeft, FaCheckCircle, FaArrowRight } from "react-icons/fa";
import inquiryImg from "../assets/inqurie.png"; // Path preserved

const UserLogin = ({ onBack , onLoginSuccess}) => {
  const [email, setEmail] = useState(""); // Changed from phone
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleRequestOtp = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("http://localhost:8080/api/user/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email }), // Keys updated for backend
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
      const res = await fetch("http://localhost:8080/api/user/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email, otp }),
      });
      
      const data = await res.json();
      
      // Check for data.success OR whatever your backend returns on success
      if (data.success || res.ok) { 
        
        // --- CRITICAL CHANGE START ---
        // This saves the email so "My Meetings" can find it later
        localStorage.setItem("userEmail", email); 
        // --- CRITICAL CHANGE END ---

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
    <div className="min-h-screen bg-[#020617] flex items-center justify-center p-6 font-Montserrat relative overflow-hidden">
      {/* Background Aesthetic Blurs - Kept exactly the same */}
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-blue-600/10 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-[#E25A45]/10 blur-[120px] rounded-full"></div>

      {/* Success Modal - Kept exactly the same */}
      {showSuccess && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md animate-fadeIn">
          <div className="bg-white/5 border border-emerald-500/30 p-12 rounded-[40px] text-center shadow-2xl">
            <div className="w-20 h-20 bg-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-emerald-500/40">
              <FaCheckCircle className="text-white text-4xl" />
            </div>
            <h2 className="text-3xl font-bold text-white mb-2">Login Verified</h2>
            <p className="text-slate-400">Welcome to Modern Enquiry System</p>
          </div>
        </div>
      )}

      {/* MAIN CARD CONTAINER */}
      <div className="w-full max-w-6xl h-[700px] flex bg-white/[0.03] backdrop-blur-2xl rounded-[50px] border border-white/10 shadow-[0_40px_100px_rgba(0,0,0,0.4)] overflow-hidden relative z-10">
        
        {/* LEFT SIDE: Branding & Your Image - Kept exactly the same */}
        <div className="hidden lg:flex w-[45%] bg-gradient-to-br from-white/[0.05] to-transparent p-16 flex-col justify-between border-r border-white/5 relative">
          <div className="relative z-10">
            <div className="flex items-center space-x-3 mb-10">
              <div className="w-12 h-12 bg-[#E25A45] rounded-2xl flex items-center justify-center shadow-lg shadow-[#E25A45]/30">
                <span className="text-white font-black text-2xl italic">M</span>
              </div>
              <span className="text-2xl font-bold text-white tracking-tighter italic">Modern Enquiry</span>
            </div>
            <h1 className="text-5xl font-bold text-white leading-tight">
              Manage <br/> <span className="text-[#E25A45]">Visitors</span> with <br/> Confidence.
            </h1>
            <p className="text-slate-400 mt-6 text-lg max-w-xs">
              A smarter way to handle enquiries and security in real-time.
            </p>
          </div>

          <div className="relative flex justify-center items-end h-full">
            <div className="absolute inset-0 bg-blue-500/10 blur-3xl rounded-full opacity-30 transform scale-75"></div>
            <img 
              src={inquiryImg} 
              alt="Inquiry Illustration" 
              className="w-full max-w-sm drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)] animate-float"
            />
          </div>
        </div>

        {/* RIGHT SIDE: Interactive Form */}
        <div className="flex-1 p-16 flex flex-col justify-center relative bg-slate-900/40">
          <button 
            onClick={onBack} 
            className="absolute top-12 right-12 text-slate-500 hover:text-white transition flex items-center font-bold text-xs uppercase tracking-[4px]"
          >
            <FaChevronLeft className="mr-2" /> Back
          </button>

          <div className="max-w-md mx-auto w-full">
            <div className="mb-12">
              <h2 className="text-4xl font-bold text-white mb-3">
                {step === 1 ? "Secure Login" : "Check Email"}
              </h2>
              <p className="text-slate-400 text-lg">
                {step === 1 ? "Enter your email to access the portal." : `We've sent a 6-digit code to ${email}`}
              </p>
            </div>

            <form onSubmit={step === 1 ? handleRequestOtp : handleLogin} className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-[3px] ml-1">
                  {step === 1 ? "Authenticated Email" : "Verification Code"}
                </label>
                <div className="relative group">
                  <div className="absolute -inset-1 bg-gradient-to-r from-[#E25A45] to-orange-600 rounded-[24px] blur opacity-0 group-focus-within:opacity-20 transition duration-500"></div>
                  <div className="relative bg-slate-950/50 border border-white/10 rounded-[24px] flex items-center px-6 py-5">
                    {step === 1 ? (
                      <>
                        <FaEnvelope className="text-slate-500 mr-5 group-focus-within:text-[#E25A45] transition-colors" />
                        <input 
                          type="email" required value={email} onChange={(e)=>setEmail(e.target.value)}
                          className="bg-transparent w-full text-white outline-none text-xl" 
                          placeholder="yourname@example.com" 
                        />
                      </>
                    ) : (
                      <>
                        <FaLock className="text-slate-500 mr-5 group-focus-within:text-[#E25A45] transition-colors" />
                        <input 
                          required value={otp} onChange={(e)=>setOtp(e.target.value)} maxLength={6}
                          className="bg-transparent w-full text-white outline-none text-3xl text-center tracking-[15px] font-black" 
                          placeholder="000000" 
                        />
                      </>
                    )}
                  </div>
                </div>
              </div>

              <button 
                type="submit" disabled={loading}
                className="w-full h-20 bg-gradient-to-r from-[#E25A45] to-orange-500 rounded-[24px] text-white font-black text-xl shadow-[0_20px_40px_rgba(226,90,69,0.3)] hover:shadow-[#E25A45]/50 hover:-translate-y-1 active:scale-[0.98] transition-all flex items-center justify-center group uppercase tracking-widest"
              >
                {loading ? (
                  <div className="w-8 h-8 border-4 border-white/20 border-t-white rounded-full animate-spin"></div>
                ) : (
                  <>
                    {step === 1 ? "Send Access Code" : "Verify & Enter"}
                    <FaArrowRight className="ml-3 group-hover:translate-x-2 transition-transform" />
                  </>
                )}
              </button>
            </form>

            {step === 2 && (
              <button 
                onClick={() => setStep(1)} 
                className="w-full mt-8 text-slate-500 hover:text-white transition-colors text-xs font-black uppercase tracking-[3px]"
              >
                Entered wrong email? <span className="text-[#E25A45]">Change</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserLogin;