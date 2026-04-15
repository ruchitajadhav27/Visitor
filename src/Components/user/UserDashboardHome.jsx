import React from "react";
import { FaCalendarPlus, FaHistory, FaVideo, FaUserCircle, FaArrowRight, FaClock, FaCheckCircle } from "react-icons/fa";

const UserDashboardHome = ({ setActiveTab }) => {
  const stats = [
    { id: 1, label: "Scheduled Meetings", value: "02", icon: <FaVideo />, color: "bg-blue-500" },
    { id: 2, label: "Past Visits", value: "12", icon: <FaHistory />, color: "bg-[#E25A45]" },
  ];

  return (
    <div className="space-y-8 animate-fadeIn pb-10" style={{ fontFamily: "'Montserrat', sans-serif" }}>
      
      {/* Welcome Header - White Background */}
      <div className="bg-white rounded-[2.5rem] p-10 border border-slate-100 shadow-2xl shadow-slate-200/50 relative overflow-hidden group">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div>
            <div className="inline-flex items-center gap-2 bg-orange-50 text-[#E25A45] px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border border-orange-100 mb-4">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E25A45] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#E25A45]"></span>
              </span>
              User Dashboard
            </div>
            <h1 className="text-4xl font-black text-[#0F172A] mb-2 tracking-tight">
              Welcome Back! 👋
            </h1>
            <p className="text-slate-500 font-medium max-w-md leading-relaxed">
              Manage your appointments and view your visit history in one clean, organized place.
            </p>
          </div>

          <button 
            onClick={() => setActiveTab("book")}
            className="shrink-0 bg-[#E25A45] hover:bg-[#0F172A] text-white px-8 py-4 rounded-2xl font-black text-sm transition-all duration-300 flex items-center gap-3 shadow-lg shadow-orange-200 hover:-translate-y-1"
          >
            <FaCalendarPlus size={18} /> Book New Meeting
          </button>
        </div>

        {/* Decorative Element */}
        <div className="absolute top-[-20%] right-[-10%] w-64 h-64 bg-orange-50/50 rounded-full blur-3xl group-hover:bg-blue-50/50 transition-colors duration-700"></div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.id} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/30 flex items-center gap-5 hover:border-[#E25A45]/20 transition-all">
            <div className={`${stat.color} w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-lg`}>
              {stat.icon}
            </div>
            <div>
              <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest">{stat.label}</p>
              <h2 className="text-2xl font-black text-[#0F172A]">{stat.value}</h2>
            </div>
          </div>
        ))}
        
        {/* Next Appointment Card */}
        <div className="md:col-span-2 bg-white p-6 rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/30 flex items-center justify-between border-l-4 border-l-emerald-500">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center border border-emerald-100">
              <FaUserCircle size={24} />
            </div>
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Upcoming Meeting</p>
              <h3 className="font-black text-[#0F172A]">John Doe (Admin)</h3>
            </div>
          </div>
          <div className="text-right">
            <div className="flex items-center gap-2 text-[#0F172A] font-black text-sm justify-end">
              <FaClock className="text-[#E25A45]" size={12} /> 10:00 AM
            </div>
            <p className="text-[10px] text-slate-400 font-black uppercase mt-1">14 April 2026</p>
          </div>
        </div>
      </div>

      {/* Quick Action Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div 
          className="bg-white p-8 rounded-[2.5rem] border border-slate-100 group hover:border-[#E25A45] transition-all duration-500 cursor-pointer shadow-xl shadow-slate-200/40 relative overflow-hidden" 
          onClick={() => setActiveTab("book")}
        >
          <div className="relative z-10">
            <div className="bg-orange-50 w-14 h-14 rounded-2xl flex items-center justify-center text-[#E25A45] mb-5 border border-orange-100 group-hover:scale-110 transition-transform shadow-inner">
              <FaCalendarPlus size={24} />
            </div>
            <h3 className="text-2xl font-black text-[#0F172A] group-hover:text-[#E25A45] transition-colors tracking-tight">Book Appointment</h3>
            <p className="text-slate-500 text-sm mt-2 leading-relaxed font-medium">Select a host and a time slot to schedule your visit instantly.</p>
            <div className="mt-6 flex items-center gap-2 text-[#E25A45] font-black text-[10px] uppercase tracking-[0.2em] opacity-0 group-hover:opacity-100 transition-all translate-x-[-10px] group-hover:translate-x-0">
              Book Now <FaArrowRight />
            </div>
          </div>
        </div>

        <div 
          className="bg-white p-8 rounded-[2.5rem] border border-slate-100 group hover:border-[#0F172A] transition-all duration-500 cursor-pointer shadow-xl shadow-slate-200/40 relative overflow-hidden" 
          onClick={() => setActiveTab("history")}
        >
          <div className="relative z-10">
            <div className="bg-slate-50 w-14 h-14 rounded-2xl flex items-center justify-center text-[#0F172A] mb-5 border border-slate-200 group-hover:scale-110 transition-transform shadow-inner">
              <FaHistory size={24} />
            </div>
            <h3 className="text-2xl font-black text-[#0F172A] group-hover:text-[#0F172A] transition-colors tracking-tight">Meeting History</h3>
            <p className="text-slate-500 text-sm mt-2 leading-relaxed font-medium">Check the status and logs of your previous or pending requests.</p>
            <div className="mt-6 flex items-center gap-2 text-slate-400 font-black text-[10px] uppercase tracking-[0.2em] opacity-0 group-hover:opacity-100 transition-all translate-x-[-10px] group-hover:translate-x-0">
              View History <FaArrowRight />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDashboardHome;