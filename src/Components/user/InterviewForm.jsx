import React, { useState, useEffect } from "react";
import axios from "axios";
import { FaBriefcase, FaCalendarAlt, FaClock, FaPaperPlane, FaUser, FaEnvelope, FaPhone } from "react-icons/fa";

const InterviewForm = () => {
  const [formData, setFormData] = useState({
    visitorName: localStorage.getItem("userName") || "",
    email: localStorage.getItem("userEmail") || "",
    phone: "",
    date: "",
    time: "",
    position: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:8080/api/appointments/slots", {
        date: formData.date,
        timeIn: formData.time,
        visitorName: formData.visitorName,
        email: formData.email,
        phone: formData.phone,
        purpose: `INTERVIEW_REQUEST: ${formData.position}`,
        whomToMeet: "HR / Interview Panel",
        status: "Pending",
        available: false 
      });
      
      alert("Interview successfully scheduled! Admin has been notified.");
      setFormData({ ...formData, phone: "", date: "", time: "", position: "" });
    } catch (err) {
      alert("Failed to send interview notification.");
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white p-10 rounded-[2.5rem] shadow-xl border border-slate-100 mt-10">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-[#0F172A]">Schedule <span className="text-[#E25A45]">Interview</span></h2>
        <p className="text-slate-500 text-sm">Fill in your details to inform the administration.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Personal Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="relative">
            <FaUser className="absolute left-4 top-4 text-slate-300"/>
            <input type="text" placeholder="Full Name" required className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none"
              value={formData.visitorName} onChange={(e) => setFormData({...formData, visitorName: e.target.value})} />
          </div>
          <div className="relative">
            <FaPhone className="absolute left-4 top-4 text-slate-300"/>
            <input type="text" placeholder="Phone Number" required className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none"
              value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} />
          </div>
        </div>

        <div className="relative">
          <FaEnvelope className="absolute left-4 top-4 text-slate-300"/>
          <input type="email" placeholder="Email Address" required className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none"
            value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} />
        </div>

        {/* Schedule Details */}
        <div className="grid grid-cols-2 gap-4">
          <input type="date" required className="w-full px-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none"
            value={formData.date} onChange={(e) => setFormData({...formData, date: e.target.value})} />
          <input type="text" placeholder="10:00 AM" required className="w-full px-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none"
            value={formData.time} onChange={(e) => setFormData({...formData, time: e.target.value})} />
        </div>

        <div className="relative">
          <FaBriefcase className="absolute left-4 top-4 text-slate-300"/>
          <input type="text" placeholder="Position (e.g. testing)" required className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none"
            value={formData.position} onChange={(e) => setFormData({...formData, position: e.target.value})} />
        </div>

        <button type="submit" className="w-full py-4 bg-[#0F172A] text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-[#E25A45] transition-all">
          <FaPaperPlane /> Send Notification to Admin
        </button>
      </form>
    </div>
  );
};

export default InterviewForm;