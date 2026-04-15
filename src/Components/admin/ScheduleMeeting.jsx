import React from "react";
import { FaUserPlus, FaCalendarAlt, FaClock, FaEnvelope, FaPhone, FaUser, FaBriefcase } from "react-icons/fa";

const ScheduleMeeting = () => {
  return (
    <div className="max-w-4xl animate-fadeIn" style={{ fontFamily: "'Montserrat', sans-serif" }}>
      {/* Header Section */}
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-[#0F172A] tracking-tight">
          Schedule <span className="text-[#E25A45]">Meeting</span>
        </h1>
        <p className="text-slate-500 text-sm font-medium mt-1">Register a new visitor appointment in the system.</p>
      </div>

      {/* Form Container */}
      <form className="bg-white p-8 md:p-12 rounded-[2.5rem] border border-slate-100 shadow-2xl shadow-slate-200/50 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
        
        {/* Visitor Name */}
        <div className="space-y-2">
          <label className="flex items-center gap-2 text-xs font-bold text-slate-700 uppercase tracking-widest ml-1">
            <FaUser className="text-[#E25A45]" /> Visitor Name
          </label>
          <input 
            type="text" 
            placeholder="Enter full name" 
            className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-4 text-sm font-medium outline-none focus:bg-white focus:border-[#E25A45] focus:ring-4 focus:ring-[#E25A45]/5 transition-all" 
          />
        </div>

        {/* Email Address */}
        <div className="space-y-2">
          <label className="flex items-center gap-2 text-xs font-bold text-slate-700 uppercase tracking-widest ml-1">
            <FaEnvelope className="text-[#E25A45]" /> Email Address
          </label>
          <input 
            type="email" 
            placeholder="visitor@example.com" 
            className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-4 text-sm font-medium outline-none focus:bg-white focus:border-[#E25A45] focus:ring-4 focus:ring-[#E25A45]/5 transition-all" 
          />
        </div>

        {/* Phone Number */}
        <div className="space-y-2">
          <label className="flex items-center gap-2 text-xs font-bold text-slate-700 uppercase tracking-widest ml-1">
            <FaPhone className="text-[#E25A45]" /> Phone Number
          </label>
          <input 
            type="text" 
            placeholder="+91 00000 00000" 
            className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-4 text-sm font-medium outline-none focus:bg-white focus:border-[#E25A45] focus:ring-4 focus:ring-[#E25A45]/5 transition-all" 
          />
        </div>

        {/* Purpose */}
        <div className="space-y-2">
          <label className="flex items-center gap-2 text-xs font-bold text-slate-700 uppercase tracking-widest ml-1">
            <FaBriefcase className="text-[#E25A45]" /> Purpose of Meeting
          </label>
          <input 
            type="text" 
            placeholder="e.g. Interview, Business Meet" 
            className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-4 text-sm font-medium outline-none focus:bg-white focus:border-[#E25A45] focus:ring-4 focus:ring-[#E25A45]/5 transition-all" 
          />
        </div>

        {/* Meeting Date */}
        <div className="space-y-2">
          <label className="flex items-center gap-2 text-xs font-bold text-slate-700 uppercase tracking-widest ml-1">
            <FaCalendarAlt className="text-[#E25A45]" /> Meeting Date
          </label>
          <input 
            type="date" 
            className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-4 text-sm font-medium outline-none focus:bg-white focus:border-[#E25A45] focus:ring-4 focus:ring-[#E25A45]/5 transition-all" 
          />
        </div>

        {/* Time Inputs */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-xs font-bold text-slate-700 uppercase tracking-widest ml-1">
              <FaClock className="text-[#E25A45]" /> Time In
            </label>
            <input 
              type="time" 
              className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-4 text-sm font-medium outline-none focus:bg-white focus:border-[#E25A45] focus:ring-4 focus:ring-[#E25A45]/5 transition-all" 
            />
          </div>
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-xs font-bold text-slate-700 uppercase tracking-widest ml-1">
              <FaClock className="text-[#E25A45]" /> Time Out
            </label>
            <input 
              type="time" 
              className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-4 text-sm font-medium outline-none focus:bg-white focus:border-[#E25A45] focus:ring-4 focus:ring-[#E25A45]/5 transition-all" 
            />
          </div>
        </div>
        
        {/* Submit Button */}
        <div className="md:col-span-2 pt-4">
          <button 
            type="submit" 
            className="w-full bg-[#0F172A] text-white py-5 rounded-2xl font-bold text-base shadow-xl hover:bg-[#E25A45] transition-all duration-300 flex items-center justify-center gap-3 group"
          >
            <FaUserPlus className="group-hover:scale-110 transition-transform" /> 
            Confirm and Schedule Meeting
          </button>
        </div>
      </form>
    </div>
  );
};

export default ScheduleMeeting;