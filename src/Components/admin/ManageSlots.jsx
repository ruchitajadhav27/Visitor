import React, { useState, useEffect } from "react";
import axios from "axios";
import { FaCalendarAlt, FaPlus, FaTrashAlt, FaClock, FaCheckCircle,FaBriefcase ,FaUserCircle   } from "react-icons/fa";

const ManageSlots = () => {
  const [selectedDate, setSelectedDate] = useState("");
  const [timeInput, setTimeInput] = useState("");
  const [slots, setSlots] = useState([]);
  const [bookedMeetings, setBookedMeetings] = useState([]);

  useEffect(() => {
  const fetchBooked = async () => {
    try {
      const res = await axios.get("http://localhost:8080/api/appointments/booked");
      const now = new Date();

      // Only keep interviews that haven't happened yet
      const upcomingInterviews = res.data.filter(m => {
        const meetingDateTime = new Date(`${m.date} ${m.timeIn}`);
        return meetingDateTime > now;
      });

      setBookedMeetings(upcomingInterviews);
    } catch (err) {
      console.error("Error fetching booked meetings", err);
    }
  };
  fetchBooked();
}, []);

  useEffect(() => {
    fetchSlots();
  }, []);

 const fetchSlots = async () => {
  try {
    const res = await axios.get("http://localhost:8080/api/appointments/available");
    
    // 1. Log the data to the console to see exactly what the backend is sending
    console.log("Backend Slots:", res.data);

    // 2. Temporarily comment out the filter to verify display
    setSlots(res.data); 
    
    /* // Uncomment this only once you verify the date string format is correct
    const now = new Date();
    const upcomingSlots = res.data.filter(slot => {
      const slotDateTime = new Date(`${slot.date} ${slot.timeIn}`);
      return slotDateTime > now;
    });
    setSlots(upcomingSlots);
    */
  } catch (err) {
    console.error("Fetch failed", err);
  }
};

  // Temporarily change this in your useEffect to see if data exists at all
const fetchBooked = async () => {
  try {
    const res = await axios.get("http://localhost:8080/api/appointments/booked");
    // Just set all for now to verify the connection works
    setBookedMeetings(res.data); 
  } catch (err) {
    console.error(err);
  }
};

  const handleAddSlot = async (e) => {
  e.preventDefault();
  
  const [hours, minutes] = timeInput.split(':');
  const period = hours >= 12 ? 'PM' : 'AM';
  const hours12 = hours % 12 || 12;
  
  // Use padStart to ensure it's always 01:00 PM instead of 1:00 PM
  // This matches the "hh:mm a" format perfectly
  const formattedTime = `${String(hours12).padStart(2, '0')}:${minutes} ${period}`;

  try {
    await axios.post("http://localhost:8080/api/appointments/slots", {
      date: selectedDate,
      timeIn: formattedTime 
    });
    alert("Slot created successfully!");
    setTimeInput("");
    fetchSlots(); // This refreshes the list
  } catch (err) {
    alert("Error adding slot.");
  }
};

  const handleDeleteSlot = async (slotId) => {
  if (window.confirm("Delete this time slot?")) {
    try {
      await axios.delete(`http://localhost:8080/api/appointments/${slotId}`);
      
      // Update UI: Check for both id and _id
      setSlots(prev => prev.filter(s => s.id !== slotId && s._id !== slotId));
    } catch (error) {
      console.error("Delete error:", error);
    }
  }
};

  return (
    <div className="space-y-8 animate-fadeIn" style={{ fontFamily: "'Montserrat', sans-serif" }}>
      <div>
        <h1 className="text-3xl font-bold text-[#0F172A]">
          Manage <span className="text-[#E25A45]">Availability</span>
        </h1>
        <p className="text-slate-500 text-sm font-medium mt-1">Add or remove time slots for user appointments.</p>
      </div>

      {/* --- SEPARATE INTERVIEW SCHEDULED SECTION --- */}
      <div className="bg-slate-50/50 p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
        <div className="flex items-center justify-between mb-6">
           <h3 className="text-sm font-black text-[#0F172A] uppercase tracking-widest flex items-center gap-2">
            <FaBriefcase className="text-[#E25A45]" /> User Interview Info
          </h3>
          <span className="bg-[#E25A45] text-white text-[10px] font-bold px-3 py-1 rounded-full">
            {bookedMeetings.filter(m => m.purpose?.includes("INTERVIEW_REQUEST")).length} Scheduled
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {bookedMeetings
            .filter(m => m.purpose?.includes("INTERVIEW_REQUEST"))
            .map((interview) => (
              <div key={interview.id} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:border-[#E25A45] transition-all group">
                <div className="flex justify-between items-start mb-4">
                  <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center text-slate-400 group-hover:bg-[#E25A45]/10 group-hover:text-[#E25A45] transition-colors">
                    <FaUserCircle size={20} />
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-bold text-slate-400 uppercase">{interview.date}</p>
                    <p className="text-sm font-black text-[#0F172A]">{interview.timeIn}</p>
                  </div>
                </div>
                <div>
                  <h4 className="font-bold text-[#0F172A] text-sm">{interview.visitorName}</h4>
                  <p className="text-xs text-slate-500 font-medium truncate mt-1">
                    {interview.purpose.split(":")[1]}
                  </p>
                </div>
              </div>
            ))}
          
          {bookedMeetings.filter(m => m.purpose?.includes("INTERVIEW_REQUEST")).length === 0 && (
            <div className="col-span-full py-10 text-center text-slate-400 text-sm italic">
              No interview notifications currently found.
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-xl sticky top-8">
            <h3 className="text-lg font-bold text-[#0F172A] mb-6 flex items-center gap-2">
              <FaPlus className="text-[#E25A45]" /> Add New Slot
            </h3>
            <form onSubmit={handleAddSlot} className="space-y-5">
              <div>
                <label className="block text-xs font-black uppercase text-slate-400 mb-2 ml-1">Select Date</label>
                <div className="relative">
                  <FaCalendarAlt className="absolute left-4 top-1/2 -translate-y-1/2 text-[#0F172A]/40" />
                  <input type="date" required value={selectedDate} onChange={(e) => setSelectedDate(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none font-semibold" />
                </div>
              </div>

              <div>
  <label className="block text-xs font-black uppercase text-slate-400 mb-2 ml-1">
    Select Time
  </label>
  <div className="relative group">
    {/* Icon */}
    <FaClock className="absolute left-4 top-1/2 -translate-y-1/2 text-[#0F172A]/40 group-focus-within:text-[#E25A45] transition-colors z-10" />
    
    {/* The Input */}
    <input 
      type="time" 
      required 
      value={timeInput} 
      onChange={(e) => setTimeInput(e.target.value)}
      className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none font-semibold cursor-pointer hover:bg-white hover:border-[#E25A45] transition-all appearance-none"
    />

    {/* Custom overlay to show "--:-- --" if empty, matching your screenshot */}
    {!timeInput && (
      <div className="absolute left-12 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none text-sm font-semibold">
        
      </div>
    )}
  </div>
</div>

              <button type="submit" className="w-full py-4 rounded-xl bg-[#E25A45] text-white font-bold shadow-lg shadow-[#E25A45]/30 hover:scale-[1.02] transition-all">
                Create Slot
              </button>
            </form>
          </div>
        </div>

        <div className="lg:col-span-2">
  <div className="bg-white rounded-[2rem] border border-slate-100 shadow-xl overflow-hidden">
    <div className="p-8 border-b border-slate-50 bg-slate-50/50">
      <h3 className="text-lg font-bold text-[#0F172A]">Active Slots</h3>
    </div>
    <div className="overflow-x-auto">
      <table className="w-full text-left">
        <thead>
          <tr className="bg-white border-b border-slate-100 text-[12px] font-black text-slate-500 uppercase tracking-widest">
            <th className="px-8 py-5">Date / Day</th>
            <th className="px-8 py-5">Time Slot</th>
            <th className="px-8 py-5 text-center">Status</th>
            {/* Added Action Header */}
            <th className="px-8 py-5 text-right">Action</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-50">
          {slots.map((slot) => (
            <tr key={slot.id} className="hover:bg-slate-50/50 transition-colors group">
              <td className="px-8 py-6">
                <span className="font-bold text-[#0F172A] text-sm">{slot.date}</span><br/>
                <span className="text-[10px] text-slate-400 font-bold uppercase">{slot.day}</span>
              </td>
              <td className="px-8 py-6">
                <span className="text-xs font-black text-[#E25A45] bg-orange-50 px-3 py-1.5 rounded-lg border border-orange-100 uppercase">
                  {slot.timeIn} - {slot.timeOut}
                </span>
              </td>
              <td className="px-8 py-6 text-center">
                <span className="flex items-center justify-center gap-1.5 text-[10px] font-black text-emerald-600 uppercase">
                  <FaCheckCircle /> Available
                </span>
              </td>
              {/* Added Delete Action Button */}
              <td className="px-8 py-6 text-right">
                <button 
                  onClick={() => handleDeleteSlot(slot.id)}
                  className="p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                  title="Delete Slot"
                >
                  <FaTrashAlt size={16} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
</div>
      </div>
    </div>
  );
};

export default ManageSlots;