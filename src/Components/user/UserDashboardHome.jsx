import React, { useState, useEffect } from "react";
import axios from "axios";
import { 
  FaCalendarPlus, FaHistory, FaVideo, FaUserCircle, 
  FaArrowRight, FaClock, FaSpinner, FaCheckCircle 
} from "react-icons/fa";
import API_URL from "../../api";

const UserDashboardHome = ({ setActiveTab, setSelectedSlot }) => {
  const [availableSlots, setAvailableSlots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    scheduledCount: "00",
    pastCount: "00",
    nextMeeting: null
  });

  const userEmail = localStorage.getItem("userEmail");

  useEffect(() => {
    // Inside useEffect -> fetchDashboardData
const fetchDashboardData = async () => {
  try {
    setLoading(true);
    
    // 1. Fetch and Filter Available Slots (Front-end safety check)
    const slotsRes = await axios.get(`${API_URL}/api/appointments/available`);
    
    const now = new Date();
    const filteredSlots = slotsRes.data.filter(slot => {
      const slotDateTime = new Date(`${slot.date} ${slot.timeIn}`);
      return slotDateTime > now; // Only show slots in the future
    });

    setAvailableSlots(filteredSlots.slice(0, 8));

    // 2. Fetch User Stats
    if (userEmail) {
      const statsRes = await axios.get(`${API_URL}/api/appointments/user-stats?email=${userEmail}`);
      
      setStats({
        scheduledCount: String(statsRes.data.scheduledCount || 0).padStart(2, '0'),
        pastCount: String(statsRes.data.pastCount || 0).padStart(2, '0'),
        nextMeeting: statsRes.data.nextAppointment 
      });
    }
  } catch (err) {
    console.error("Dashboard Data Error:", err);
  } finally {
    setLoading(false);
  }
};

    fetchDashboardData();
  }, [userEmail]);

  const handleSlotClick = (slot) => {
    if (setSelectedSlot) setSelectedSlot(slot);
    setActiveTab("book");
  };

  return (
    <div className="space-y-8 animate-fadeIn pb-10" style={{ fontFamily: "'Montserrat', sans-serif" }}>
      
      {/* 1. Welcome Header */}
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
            <h1 className="text-4xl font-black text-[#0F172A] mb-2 tracking-tight">Welcome Back! 👋</h1>
            <p className="text-slate-500 font-medium max-w-md leading-relaxed">Manage your appointments in one clean place.</p>
          </div>
          <button 
            onClick={() => setActiveTab("book")}
            className="shrink-0 bg-[#E25A45] hover:bg-[#0F172A] text-white px-8 py-4 rounded-2xl font-black text-sm transition-all duration-300 flex items-center gap-3 shadow-lg hover:-translate-y-1"
          >
            <FaCalendarPlus size={18} /> Book New Meeting
          </button>
        </div>
        <div className="absolute top-[-20%] right-[-10%] w-64 h-64 bg-orange-50/50 rounded-full blur-3xl group-hover:bg-blue-50/50 transition-colors duration-700"></div>
      </div>

      {/* 2. Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/30 flex items-center gap-5 hover:border-blue-200 transition-all">
          <div className="bg-blue-500 w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-lg">
            <FaVideo />
          </div>
          <div>
            <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest">Scheduled</p>
            <h2 className="text-2xl font-black text-[#0F172A]">{stats.scheduledCount}</h2>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/30 flex items-center gap-5 hover:border-orange-200 transition-all">
          <div className="bg-[#E25A45] w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-lg">
            <FaHistory />
          </div>
          <div>
            <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest">Past Visits</p>
            <h2 className="text-2xl font-black text-[#0F172A]">{stats.pastCount}</h2>
          </div>
        </div>
        
        {/* Dynamic Next Appointment Card */}
        <div className="md:col-span-2 bg-white p-6 rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/30 flex items-center justify-between border-l-4 border-l-emerald-500">
          {stats.nextMeeting ? (
            <>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center border border-emerald-100">
                  <FaUserCircle size={24} />
                </div>
                <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Next Host</p>
                  <h3 className="font-black text-[#0F172A] truncate w-32 md:w-auto">
                    {stats.nextMeeting.whomToMeet}
                  </h3>
                  <span className="inline-block mt-1 px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-600 text-[8px] font-black uppercase border border-emerald-100">
                    {stats.nextMeeting.status}
                  </span>
                </div>
              </div>
              <div className="text-right">
                <div className="flex items-center gap-2 text-[#0F172A] font-black text-sm justify-end">
                  <FaClock className="text-[#E25A45]" size={12} /> {stats.nextMeeting.timeIn}
                </div>
                <p className="text-[10px] text-[#E25A45] font-black uppercase mt-1 bg-orange-50 px-2 py-1 rounded-lg border border-orange-100 inline-block">
                   {stats.nextMeeting.date}
                </p>
              </div>
            </>
          ) : (
            <div className="flex items-center justify-center w-full">
              <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest italic">No upcoming meetings scheduled</p>
            </div>
          )}
        </div>
      </div>

      {/* 3. Action Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Booking Card */}
        <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 group hover:border-[#E25A45] transition-all duration-500 shadow-xl shadow-slate-200/40 relative overflow-hidden flex flex-col">
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-6">
              <div className="bg-gradient-to-br from-orange-50 to-orange-100 w-14 h-14 rounded-2xl flex items-center justify-center text-[#E25A45] border border-orange-200 group-hover:scale-110 transition-transform shadow-inner">
                <FaCalendarPlus size={24} />
              </div>
              <div className="bg-emerald-50 text-emerald-600 px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-tighter border border-emerald-100">
                Available Now
              </div>
            </div>
            <h3 className="text-2xl font-black text-[#0F172A] group-hover:text-[#E25A45] transition-colors tracking-tight">Book Appointment</h3>
            <p className="text-slate-500 text-sm mt-1 leading-relaxed font-medium">Quick select a slot to start.</p>
            
            <div className="mt-6 -mx-2">
              <div className="flex gap-3 overflow-x-auto pb-4 px-2 no-scrollbar scroll-smooth">
                {availableSlots.length > 0 ? (
                  availableSlots.map((slot) => (
                    <div 
                      key={slot.id || slot._id}
                      onClick={() => handleSlotClick(slot)}
                      className="flex-shrink-0 w-32 p-4 rounded-2xl bg-slate-50 border border-slate-100 hover:border-[#E25A45] hover:bg-white hover:shadow-lg hover:shadow-orange-100 transition-all cursor-pointer group/slot text-center"
                    >
                      <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1 group-hover/slot:text-[#E25A45]">{slot.day}</p>
                      <p className="text-sm font-black text-[#0F172A] mb-1">{slot.timeIn}</p>
                      <div className="text-[8px] font-bold text-[#E25A45] bg-white py-1 rounded-lg border border-orange-100 uppercase shadow-sm">
                        {slot.date}
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl w-full border border-dashed border-slate-200">
                    <FaSpinner className="animate-spin text-[#E25A45]" size={14}/>
                    <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest">Finding slots...</p>
                  </div>
                )}
              </div>
            </div>

            <div onClick={() => setActiveTab("book")} className="mt-4 flex items-center justify-between group/btn cursor-pointer">
              <span className="text-[#E25A45] font-black text-[10px] uppercase tracking-[0.2em]">Explore More</span>
              <div className="w-8 h-8 rounded-full bg-[#0F172A] flex items-center justify-center text-white group-hover/btn:bg-[#E25A45] group-hover/btn:translate-x-1 transition-all">
                <FaArrowRight size={12} />
              </div>
            </div>
          </div>
        </div>

        {/* History Card */}
        <div 
          className="bg-white p-8 rounded-[2.5rem] border border-slate-100 group hover:border-[#0F172A] transition-all duration-500 cursor-pointer shadow-xl shadow-slate-200/40 relative overflow-hidden flex flex-col justify-between" 
          onClick={() => setActiveTab("history")}
        >
          <div className="relative z-10">
            <div className="bg-slate-50 w-14 h-14 rounded-2xl flex items-center justify-center text-[#0F172A] mb-5 border border-slate-200 group-hover:scale-110 transition-transform shadow-inner">
              <FaHistory size={24} />
            </div>
            <h3 className="text-2xl font-black text-[#0F172A] tracking-tight">Meeting History</h3>
            <p className="text-slate-500 text-sm mt-2 leading-relaxed font-medium">Check the status and logs of your previous or pending requests.</p>
          </div>
          
          <div className="mt-6 flex -space-x-3 overflow-hidden">
             {[1, 2, 3].map((i) => (
                <div key={i} className="inline-block h-8 w-8 rounded-full ring-4 ring-white bg-slate-100 flex items-center justify-center text-slate-300">
                  <FaUserCircle size={16} />
                </div>
             ))}
             <div className="flex items-center justify-center h-8 w-8 rounded-full ring-4 ring-white bg-orange-50 text-[#E25A45] text-[8px] font-black">
                +{stats.pastCount}
             </div>
          </div>

          <div className="mt-8 flex items-center gap-2 text-slate-400 font-black text-[10px] uppercase tracking-[0.2em] group-hover:text-[#0F172A] transition-colors">
            View History <FaArrowRight className="group-hover:translate-x-1 transition-transform"/>
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}} />
    </div>
  );
};

export default UserDashboardHome;