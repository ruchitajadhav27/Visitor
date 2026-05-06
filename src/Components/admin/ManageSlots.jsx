import React, { useState, useEffect, useCallback } from "react";
import axios from "axios";
import { FaCalendarAlt, FaPlus, FaTrashAlt, FaClock, FaCheckCircle, FaBriefcase, FaUserCircle } from "react-icons/fa";
import toast, { Toaster } from "react-hot-toast";

const ManageSlots = () => {
  const [selectedDate, setSelectedDate] = useState("");
  const [timeInput, setTimeInput] = useState("");
  const [slots, setSlots] = useState([]);
  const [bookedMeetings, setBookedMeetings] = useState([]);

  /**
   * Robust sorting function
   * Handles "YYYY-MM-DD" and "hh:mm AM/PM" formats
   */
  const sortByDateTime = (data) => {
    return [...data].sort((a, b) => {
      const parseTime = (dateStr, timeStr) => {
        const [fullDate] = dateStr.split('T'); // Handles ISO strings if any
        const timeMatch = timeStr.match(/(\d+):(\d+)\s*(AM|PM)/i);
        
        if (!timeMatch) return new Date(dateStr).getTime();

        let [ , hours, minutes, modifier] = timeMatch;
        hours = parseInt(hours, 10);
        minutes = parseInt(minutes, 10);

        if (modifier.toUpperCase() === 'PM' && hours < 12) hours += 12;
        if (modifier.toUpperCase() === 'AM' && hours === 12) hours = 0;

        const dateObj = new Date(fullDate);
        dateObj.setHours(hours, minutes, 0, 0);
        return dateObj.getTime();
      };

      return parseTime(a.date, a.timeIn) - parseTime(b.date, b.timeIn);
    });
  };

  useEffect(() => {
    const fetchBookedInitial = async () => {
      try {
        const res = await axios.get("http://localhost:8080/api/appointments/booked");
        const now = new Date();

        const upcomingInterviews = res.data.filter(m => {
          // Robust filter logic
          const timeParts = m.timeIn.match(/(\d+):(\d+)\s*(AM|PM)/i);
          if(!timeParts) return true;
          let [ , hrs, mins, mod] = timeParts;
          hrs = parseInt(hrs);
          if (mod.toUpperCase() === 'PM' && hrs < 12) hrs += 12;
          if (mod.toUpperCase() === 'AM' && hrs === 12) hrs = 0;
          
          const d = new Date(m.date);
          d.setHours(hrs, parseInt(mins));
          return d > now;
        });

        setBookedMeetings(sortByDateTime(upcomingInterviews));
      } catch (err) {
        console.error("Error fetching booked meetings", err);
      }
    };
    fetchBookedInitial();
  }, []);

  useEffect(() => {
    fetchSlots();
  }, []);

  const fetchSlots = async () => {
    try {
      const res = await axios.get("http://localhost:8080/api/appointments/available");
      setSlots(sortByDateTime(res.data)); // SORTED: Earliest first
    } catch (err) {
      console.error("Fetch failed", err);
    }
  };

  const fetchBooked = async () => {
    try {
      const res = await axios.get("http://localhost:8080/api/appointments/booked");
      setBookedMeetings(sortByDateTime(res.data)); 
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddSlot = async (e) => {
    e.preventDefault();
    const [hours, minutes] = timeInput.split(':');
    const period = hours >= 12 ? 'PM' : 'AM';
    const hours12 = hours % 12 || 12;
    const formattedTime = `${String(hours12).padStart(2, '0')}:${minutes} ${period}`;

    const loadingToast = toast.loading("Creating your slot...");

    try {
      await axios.post("http://localhost:8080/api/appointments/slots", {
        date: selectedDate,
        timeIn: formattedTime 
      });
      toast.success("Slot created successfully!", { id: loadingToast });
      setTimeInput("");
      fetchSlots(); // Re-fetches and triggers the sort again
    } catch (err) {
      toast.error("Failed to add slot. Please try again.", { id: loadingToast });
    }
  };

  const handleDeleteSlot = (slotId) => {
  toast((t) => (
    <div className="flex flex-col gap-3">
      <p className="text-sm font-semibold text-white">
        Are you sure you want to delete this slot?
      </p>
      <div className="flex justify-end gap-2">
        <button
          onClick={() => toast.dismiss(t.id)}
          className="px-3 py-1 text-[10px] uppercase font-bold text-slate-400 hover:text-white transition-colors"
        >
          Cancel
        </button>
        <button
          onClick={async () => {
            toast.dismiss(t.id);
            executeDelete(slotId);
          }}
          className="px-3 py-1 bg-red-500 text-[10px] uppercase font-bold text-white rounded-lg hover:bg-red-600 transition-colors"
        >
          Delete
        </button>
      </div>
    </div>
  ), {
    duration: 6000, // Give them 6 seconds to decide
    position: 'top-center',
    style: {
      background: '#0F172A', // Matches your theme
      minWidth: '300px',
    },
  });
};

// Separate the actual API logic
const executeDelete = async (slotId) => {
  const deletingToast = toast.loading("Deleting slot...");
  try {
    await axios.delete(`http://localhost:8080/api/appointments/${slotId}`);
    setSlots((prev) => prev.filter((s) => s.id !== slotId && s._id !== slotId));
    toast.success("Slot removed successfully.", { id: deletingToast });
  } catch (error) {
    toast.error("Error deleting slot.", { id: deletingToast });
    console.error("Delete error:", error);
  }
};

  return (
    <div className="space-y-6 md:space-y-8 animate-fadeIn px-2 md:px-0" style={{ fontFamily: "'Montserrat', sans-serif" }}>
      {/* 5. Add the Toaster component at the top level */}
     <Toaster 
  position="top-right"
  reverseOrder={false}
  gutter={12}
  toastOptions={{
    style: {
      marginRight: '-10px', // Pulls it closer to the right edge
      fontFamily: "'Montserrat', sans-serif",
      fontWeight: '600',
      fontSize: '14px',
      borderRadius: '16px 0px 0px 16px', // Rounded only on the left side for a "drawer" look
      background: '#0F172A',
      color: '#fff',
      padding: '20px',
      boxShadow: '-10px 0px 30px rgba(0,0,0,0.2)', // Shadow cast to the left
      border: '1px solid rgba(255, 255, 255, 0.1)',
      borderRight: 'none', // Remove border on the edge touching the screen
    },
  }} 
/>

      {/* Header Section */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-[#0F172A]">
          Manage <span className="text-[#E25A45]">Availability</span>
        </h1>
        <p className="text-slate-500 text-xs md:text-sm font-medium mt-1">Add or remove time slots for user appointments.</p>
      </div>


      

      {/* --- INTERVIEW INFO SECTION --- */}
      <div className="bg-slate-50/50 p-5 md:p-8 rounded-[1.5rem] md:rounded-[2.5rem] border border-slate-100 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-base md:text-lg font-bold text-[#0F172A] mb-6 flex items-center gap-3">
            <FaBriefcase className="text-[#E25A45]" /> User Interview Info
          </h3>
          <span className="bg-[#E25A45] text-white text-[9px] md:text-[10px] font-bold px-3 py-1 rounded-full">
            {bookedMeetings.filter(m => m.purpose?.includes("INTERVIEW_REQUEST")).length} Scheduled
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {bookedMeetings
            .filter(m => m.purpose?.includes("INTERVIEW_REQUEST"))
            .map((interview) => (
              <div key={interview.id || interview._id} className="bg-white p-5 md:p-6 rounded-2xl shadow-sm border border-slate-100 hover:border-[#E25A45] transition-all group">
                <div className="flex justify-between items-start mb-4">
                  <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center text-slate-400 group-hover:bg-[#E25A45]/10 group-hover:text-[#E25A45] transition-colors">
                    <FaUserCircle size={20} />
                  </div>
                  <div className="text-right">
                    <p className="text-[9px] md:text-[10px] font-bold text-slate-400 uppercase">{interview.date}</p>
                    <p className="text-xs md:text-sm font-black text-[#0F172A]">{interview.timeIn}</p>
                  </div>
                </div>
                <div>
                  <h4 className="font-bold text-[#0F172A] text-sm">{interview.visitorName}</h4>
                  <p className="text-[11px] md:text-xs text-slate-500 font-medium truncate mt-1">
                    {interview.purpose?.split(":")[1] || "Interview"}
                  </p>
                </div>
              </div>
            ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
        {/* ADD SLOT FORM */}
        <div className="lg:col-span-1">
          <div className="bg-white p-6 md:p-8 rounded-[1.5rem] md:rounded-[2rem] border border-slate-100 shadow-xl sticky top-8">
            <h3 className="text-base md:text-lg font-bold text-[#0F172A] mb-6 flex items-center gap-2">
              <FaPlus className="text-[#E25A45]" /> Add New Slot
            </h3>
            <form onSubmit={handleAddSlot} className="space-y-4 md:space-y-5">
              <div>
                <label className="block text-[10px] md:text-xs font-black uppercase text-slate-400 mb-2 ml-1">Select Date</label>
                <div className="relative">
                  <FaCalendarAlt className="absolute left-4 top-1/2 -translate-y-1/2 text-[#0F172A]/40" />
                  <input type="date" required value={selectedDate} onChange={(e) => setSelectedDate(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 md:py-4 bg-slate-50 border border-slate-200 rounded-xl text-xs md:text-sm outline-none font-semibold" />
                </div>
              </div>
              <div>
                <label className="block text-[10px] md:text-xs font-black uppercase text-slate-400 mb-2 ml-1">Select Time</label>
                <div className="relative group">
                  <FaClock className="absolute left-4 top-1/2 -translate-y-1/2 text-[#0F172A]/40 group-focus-within:text-[#E25A45] transition-colors z-10" />
                  <input type="time" required value={timeInput} onChange={(e) => setTimeInput(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 md:py-4 bg-slate-50 border border-slate-200 rounded-xl text-xs md:text-sm outline-none font-semibold cursor-pointer hover:bg-white hover:border-[#E25A45] transition-all"
                  />
                </div>
              </div>
              <button type="submit" className="w-full py-3 md:py-4 rounded-xl bg-[#E25A45] text-white font-bold text-sm md:text-base shadow-lg shadow-[#E25A45]/30 hover:scale-[1.02] transition-all">
                Create Slot
              </button>
            </form>
          </div>
        </div>

        {/* ACTIVE SLOTS TABLE & MOBILE CARDS */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-[1.5rem] md:rounded-[2rem] border border-slate-100 shadow-xl overflow-hidden">
            <div className="p-6 md:p-8 border-b border-slate-50 bg-slate-50/50">
              <h3 className="text-base md:text-lg font-bold text-[#0F172A]">Active Slots</h3>
            </div>
            
            {/* Desktop Table View */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-white border-b border-slate-100 text-[12px] font-black text-slate-500 uppercase tracking-widest">
                    <th className="px-8 py-5">Date / Day</th>
                    <th className="px-8 py-5">Time Slot</th>
                    <th className="px-8 py-5 text-center">Status</th>
                    <th className="px-8 py-5 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {slots.map((slot) => (
                    <tr key={slot.id || slot._id} className="hover:bg-slate-50/50 transition-colors group">
                      <td className="px-8 py-6">
                        <span className="font-bold text-[#0F172A] text-sm">{slot.date}</span><br/>
                        <span className="text-[10px] text-slate-400 font-bold uppercase">{slot.day}</span>
                      </td>
                      <td className="px-8 py-6">
                        <span className="text-xs font-black text-[#E25A45] bg-orange-50 px-3 py-1.5 rounded-lg border border-orange-100 uppercase">
                          {slot.timeIn}
                        </span>
                      </td>
                      <td className="px-8 py-6 text-center">
                        <span className="flex items-center justify-center gap-1.5 text-[10px] font-black text-emerald-600 uppercase">
                          <FaCheckCircle /> Available
                        </span>
                      </td>
                      <td className="px-8 py-6 text-right">
                        <button onClick={() => handleDeleteSlot(slot.id || slot._id)} className="p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all">
                          <FaTrashAlt size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Card View */}
            <div className="md:hidden divide-y divide-slate-50">
              {slots.map((slot) => (
                <div key={slot.id || slot._id} className="p-4 flex items-center justify-between hover:bg-slate-50">
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-[#0F172A]">{slot.date}</p>
                    <div className="flex items-center gap-2">
                       <span className="text-[10px] font-black text-[#E25A45] bg-orange-50 px-2 py-0.5 rounded border border-orange-100 uppercase">
                        {slot.timeIn}
                      </span>
                    </div>
                  </div>
                  <button onClick={() => handleDeleteSlot(slot.id || slot._id)} className="p-3 text-red-500 bg-red-50 rounded-xl">
                    <FaTrashAlt size={14} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManageSlots;