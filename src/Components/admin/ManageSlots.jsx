import React, { useState, useEffect } from "react";
import axios from "axios"; // 👈 Clean, standard Axios import
import { FaCalendarAlt, FaPlus, FaTrashAlt, FaClock, FaBriefcase, FaUserCircle, FaArrowRight, FaLongArrowAltRight } from "react-icons/fa";
import toast, { Toaster } from "react-hot-toast";
import API_URL from "../../api";

const ManageSlots = () => {
  const [selectedDate, setSelectedDate] = useState("");
  const [timeInput, setTimeInput] = useState("");
  const [slots, setSlots] = useState([]);
  const [bookedMeetings, setBookedMeetings] = useState([]);

  /**
   * Helper function to dynamically add 15 minutes to an AM/PM time string for UI display only
   */
  const get15MinTimeOut = (timeStr) => {
    if (!timeStr) return "--:--";
    const timeMatch = timeStr.match(/(\d+):(\d+)\s*(AM|PM)/i);
    if (!timeMatch) return timeStr;

    let [, hours, minutes, modifier] = timeMatch;
    hours = parseInt(hours, 10);
    minutes = parseInt(minutes, 10);

    minutes += 15;
    if (minutes >= 60) {
      minutes -= 60;
      hours += 1;
    }

    if (hours > 12) {
      hours = hours % 12 || 12;
    }

    if (hours === 12 && parseInt(timeMatch[1]) === 11) {
      modifier = modifier.toUpperCase() === 'AM' ? 'PM' : 'AM';
    }

    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')} ${modifier.toUpperCase()}`;
  };

  /**
   * Utility helper to safely convert API date + AM/PM timeIn string into a solid JS Date object
   */
  const convertToDateTime = (dateStr, timeStr) => {
    if (!dateStr) return 0;
    const [fullDate] = dateStr.split('T'); 
    const timeMatch = timeStr ? timeStr.match(/(\d+):(\d+)\s*(AM|PM)/i) : null;
    
    if (!timeMatch) return new Date(fullDate).getTime();

    let [ , hours, minutes, modifier] = timeMatch;
    hours = parseInt(hours, 10);
    minutes = parseInt(minutes, 10);

    if (modifier.toUpperCase() === 'PM' && hours < 12) hours += 12;
    if (modifier.toUpperCase() === 'AM' && hours === 12) hours = 0;

    const dateObj = new Date(fullDate);
    dateObj.setHours(hours, minutes, 0, 0);
    return dateObj.getTime();
  };

  /**
   * Robust sorting function using our conversion utility
   */
  const sortByDateTime = (data) => {
    return [...data].sort((a, b) => {
      return convertToDateTime(a.date, a.timeIn) - convertToDateTime(b.date, b.timeIn);
    });
  };

  // --- FIXED EFFECT: FETCH & FILTER OUT EXPIRED INTERVIEWS ---
  const fetchInterviews = async () => {
    try {
      const res = await axios.get(`${API_URL}/api/appointments/interviews`);
      const now = new Date().getTime();

      // Filter out any interview where the date/time is older than right now
      const activeInterviews = res.data.filter(m => {
        const interviewExpiry = convertToDateTime(m.date, m.timeIn);
        return interviewExpiry >= now; 
      });
      
      const cleanInterviews = activeInterviews.map(m => ({
        ...m,
        id: m.id || m._id,
        visitorName: m.visitorName || "Anonymous Candidate"
      }));

      setBookedMeetings(sortByDateTime(cleanInterviews));
    } catch (err) {
      console.error("Error fetching interviews:", err);
    }
  };

  // --- FIXED EFFECT: FETCH & FILTER OUT EXPIRED AVAILABLE SLOTS ---
  const fetchSlots = async () => {
    try {
      const res = await axios.get(`${API_URL}/api/appointments/available`);
      const now = new Date().getTime();

      // Filter out slots that have already passed their scheduled date and time
      const activeSlots = res.data.filter(s => {
        const slotExpiry = convertToDateTime(s.date, s.timeIn);
        return slotExpiry >= now;
      });

      setSlots(sortByDateTime(activeSlots)); 
    } catch (err) {
      console.error("Fetch failed", err);
    }
  };

  useEffect(() => {
    fetchInterviews();
    fetchSlots();
    
    // Optional: Polling cleanup cycle every 60 seconds to automatically clear past data if dashboard stays open
    const interval = setInterval(() => {
      fetchInterviews();
      fetchSlots();
    }, 60000);

    return () => clearInterval(interval);
  }, []);

  const handleAddSlot = async (e) => {
    e.preventDefault();
    const [hours, minutes] = timeInput.split(':');
    const period = hours >= 12 ? 'PM' : 'AM';
    const hours12 = hours % 12 || 12;
    const formattedTime = `${String(hours12).padStart(2, '0')}:${minutes} ${period}`;

    // Check for duplicate: same date + same time already exists as available slot
    const duplicate = slots.find(
      (s) => s.date?.split('T')[0] === selectedDate && s.timeIn === formattedTime
    );
    if (duplicate) {
      toast.error(`Slot at ${formattedTime} on ${selectedDate} already exists.`, { duration: 2000 });
      return;
    }

    const loadingToast = toast.loading("Creating your slot...");

    try {
      await axios.post(`${API_URL}/api/appointments/slots`, {
        date: selectedDate,
        timeIn: formattedTime 
      });
      toast.success("Slot created successfully!", { id: loadingToast, duration: 2000 });
      setTimeInput("");
      fetchSlots(); 
    } catch (err) {
      toast.error("Failed to add slot. Please try again.", { id: loadingToast, duration: 2000 });
    }
  };

  const handleDeleteSlot = (slotId) => {
    toast((t) => {
      let confirmed = false;
      return (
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
              onClick={() => {
                if (confirmed) return;
                confirmed = true;
                toast.dismiss(t.id);
                executeDelete(slotId);
              }}
              className="px-3 py-1 bg-red-500 text-[10px] uppercase font-bold text-white rounded-lg hover:bg-red-600 transition-colors"
            >
              Delete
            </button>
          </div>
        </div>
      );
    }, {
      duration: 6000,
      position: 'top-center',
      style: {
        background: '#0F172A',
        minWidth: '300px',
      },
    });
  };

  const deletingRef = React.useRef(new Set());

  const executeDelete = async (slotId) => {
    if (deletingRef.current.has(slotId)) return;
    deletingRef.current.add(slotId);
    const deletingToast = toast.loading("Deleting slot...");
    try {
      await axios.delete(`${API_URL}/api/appointments/${slotId}`);
      setSlots((prev) => prev.filter((s) => s.id !== slotId && s._id !== slotId));
      toast.success("Slot removed successfully.", { id: deletingToast, duration: 2000 });
    } catch (error) {
      toast.error("Error deleting slot.", { id: deletingToast, duration: 2000 });
      console.error("Delete error:", error);
    } finally {
      deletingRef.current.delete(slotId);
    }
  };

  return (
    <div className="space-y-6 md:space-y-8 animate-fadeIn px-2 md:px-0" style={{ fontFamily: "'Montserrat', sans-serif" }}>
      <Toaster
        position="top-right"
        reverseOrder={false}
        gutter={12}
        toastOptions={{ duration: 2000 }}
      />
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-[#0F172A]">
          Manage <span className="text-[#E25A45]">Availability</span>
        </h1>
        <p className="text-slate-500 text-xs md:text-sm font-medium mt-1">Add or remove time slots for user appointments.</p>
      </div>

      {/* --- INTERVIEW INFO SECTION --- */}
      <div className="bg-slate-50/50 p-5 md:p-8 rounded-[1.5rem] md:rounded-[2.5rem] border border-slate-100 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-base md:text-lg font-bold text-[#0F172A] flex items-center gap-3">
            <FaBriefcase className="text-[#E25A45]" /> User Interview Info
          </h3>
          <span className="bg-[#E25A45] text-white text-[9px] md:text-[10px] font-bold px-3 py-1 rounded-full">
            {bookedMeetings.length} Scheduled
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {bookedMeetings.length === 0 ? (
            <p className="text-slate-400 text-xs font-semibold col-span-full py-4 text-center">No active interview requests found.</p>
          ) : (
            bookedMeetings.map((interview) => (
              <div key={interview.id || interview._id} className="bg-white p-5 md:p-6 rounded-2xl shadow-sm border border-slate-100 hover:border-[#E25A45] transition-all group">
                <div className="flex justify-between items-start mb-4">
                  <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center text-slate-400 group-hover:bg-[#E25A45]/10 group-hover:text-[#E25A45] transition-colors">
                    <FaUserCircle size={20} />
                  </div>
                  <div className="text-right">
                    <p className="text-[9px] md:text-[10px] font-bold text-slate-400 uppercase">{interview.date}</p>
                    <p className="text-xs md:text-sm font-black text-[#0F172A]">
                      {interview.timeIn} - {get15MinTimeOut(interview.timeIn)}
                    </p>
                  </div>
                </div>
                <div>
                  <h4 className="font-bold text-[#0F172A] text-sm">{interview.visitorName}</h4>
                  <p className="text-[11px] md:text-xs text-slate-500 font-medium truncate mt-1">
                    {interview.purpose?.split(":")[1] || "Interview Request"}
                  </p>
                </div>
              </div>
            ))
          )}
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
                  <FaClock className="absolute left-4 top-1/2 -translate-y-1/2 text-[#0F172A]/40" />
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
            <div className="p-6 md:p-8 border-b border-slate-100 bg-slate-50/30 flex items-center justify-between">
              <h3 className="text-base md:text-lg font-bold text-[#0F172A]">Active Slots</h3>
              <span className="text-[11px] font-bold text-slate-400 bg-slate-100 px-3 py-1 rounded-lg">Total: {slots.length}</span>
            </div>
            
            {/* Desktop Table View */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50/70 border-b border-slate-100 text-[11px] font-black text-slate-400 uppercase tracking-widest">
                    <th className="px-8 py-4.5">Date / Day</th>
                    <th className="px-8 py-4.5">Time Duration (15 Min Slot)</th>
                    <th className="px-8 py-4.5 text-center">Status</th>
                    <th className="px-8 py-4.5 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100/70">
                  {slots.map((slot) => (
                    <tr key={slot.id || slot._id} className="hover:bg-slate-50/60 hover:shadow-[inset_0_1px_0_0_rgba(0,0,0,0.02),_inset_0_-1px_0_0_rgba(0,0,0,0.02)] transition-all duration-200 group">
                      <td className="px-8 py-5.5 vertical-middle">
                        <span className="font-bold text-[#0F172A] text-sm tracking-tight">{slot.date}</span><br/>
                        <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider mt-0.5 inline-block">{slot.day || "Weekday"}</span>
                      </td>

                      <td className="px-8 py-5.5 vertical-middle">
                        <div className="inline-flex items-center bg-slate-50 border border-slate-200/80 rounded-xl p-1.5 shadow-inner group-hover:border-[#E25A45]/30 group-hover:bg-white transition-all duration-300">
                          <div className="px-3 py-1 bg-white text-xs font-black text-[#E25A45] rounded-lg shadow-sm border border-orange-100 uppercase tracking-tight">
                            {slot.timeIn}
                          </div>
                          
                          <div className="px-3 text-slate-400 group-hover:text-[#E25A45] transition-colors duration-300">
                            <FaLongArrowAltRight size={14} className="animate-pulse" />
                          </div>
                          
                          <div className="px-3 py-1 bg-slate-100/80 text-xs font-bold text-slate-600 rounded-lg uppercase tracking-tight group-hover:bg-slate-50 transition-colors">
                            {get15MinTimeOut(slot.timeIn)}
                          </div>
                        </div>
                      </td>

                      <td className="px-8 py-5.5 text-center vertical-middle">
                        <span className="inline-flex items-center gap-1.5 text-[10px] font-black text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-100/60 uppercase tracking-wide">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
                          Available
                        </span>
                      </td>

                      <td className="px-8 py-5.5 text-right vertical-middle">
                        <button 
                          onClick={() => handleDeleteSlot(slot.id || slot._id)} 
                          className="p-2.5 text-slate-300 hover:text-red-500 hover:bg-red-50 hover:border-red-100 border border-transparent rounded-xl transition-all duration-200 transform active:scale-95"
                          title="Delete Slot"
                        >
                          <FaTrashAlt size={14} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Card View */}
            <div className="md:hidden divide-y divide-slate-100">
              {slots.map((slot) => (
                <div key={slot.id || slot._id} className="p-5 flex items-center justify-between hover:bg-slate-50/50 transition-colors">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <p className="text-xs font-bold text-[#0F172A]">{slot.date}</p>
                      <span className="text-[9px] font-extrabold text-slate-400 uppercase bg-slate-100 px-1.5 py-0.5 rounded">{slot.day || "Slot"}</span>
                    </div>
                    <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200/60 rounded-lg p-1">
                      <span className="text-[10px] font-black text-[#E25A45] bg-white px-2 py-0.5 rounded shadow-sm border border-orange-50 uppercase">
                        {slot.timeIn}
                      </span>
                      <FaArrowRight size={8} className="text-slate-400" />
                      <span className="text-[10px] font-bold text-slate-600 bg-slate-100 px-2 py-0.5 rounded uppercase">
                        {get15MinTimeOut(slot.timeIn)}
                      </span>
                    </div>
                  </div>
                  <button onClick={() => handleDeleteSlot(slot.id || slot._id)} className="p-3 text-red-500 bg-red-50 hover:bg-red-100 border border-red-100/40 rounded-xl transition-all active:scale-95">
                    <FaTrashAlt size={13} />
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